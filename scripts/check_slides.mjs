import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'

// Resolve the browser from the presentation project, including when this script is in an installed theme.
const { chromium } = createRequire(resolve('package.json'))('playwright-chromium')
const [providedBase, providedOutput] = process.argv.slice(2).filter(arg => arg !== '--')
const base = (providedBase || process.env.SLIDEV_URL || 'http://127.0.0.1:3030').replace(/\/$/, '')
const output = providedOutput || 'exports/validation.json'
const report = { base, slides: [], checks: [] }
const errors = [], remote = []
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  await page.addInitScript(() => localStorage.setItem('slidev-wake-lock', 'false'))
  page.on('pageerror', error => errors.push(error.message))
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (['http:', 'https:'].includes(url.protocol) && url.origin !== new URL(base).origin) {
      remote.push(url.href)
      return route.abort()
    }
    return route.continue()
  })
  await page.goto(`${base}/export`, { waitUntil: 'networkidle' })
  await page.locator('.nn-slide, .nn-cover').first().waitFor()
  const exported = await page.locator('.nn-slide, .nn-cover').evaluateAll(roots => roots.map(root => ({
    number: Number(root.closest('[data-slidev-no]').getAttribute('data-slidev-no')),
    pageNumber: root.querySelector('.nn-page-number')?.textContent,
    activeSection: root.querySelector('.nn-navigation [aria-current]')?.textContent,
  })))
  assert(exported.length > 0, 'No nn Academic slides found')
  assert.equal(new Set(exported.map(slide => slide.number)).size, exported.length, 'Duplicate slide roots')
  let header, footer, navigation
  for (const exportedSlide of exported) {
    const { number } = exportedSlide
    await page.goto(`${base}/${number}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const slide = page.locator(`[data-slidev-no="${number}"] :is(.nn-slide, .nn-cover)`)
    const metrics = await slide.evaluate(root => {
      const box = el => {
        if (!el) return null
        const { x, y, width, height } = el.getBoundingClientRect()
        return { x, y, width, height }
      }
      const main = root.querySelector('.nn-content') ?? root
      const bounds = main.getBoundingClientRect(), style = getComputedStyle(main)
      const top = bounds.top + parseFloat(style.paddingTop)
      const bottom = bounds.bottom - parseFloat(style.paddingBottom)
      const selector = '.nn-scientific-figure, .nn-prose > *, .nn-result-panel, .nn-shared-caption, .nn-diagram-node, .nn-node-title, .nn-node-description, .nn-subsection-heading, .nn-cover-title-area, .nn-presenter-info, .nn-reference-list > li, .nn-conclusion-block, .nn-person-profile, .nn-institution-group, .nn-funder, .nn-outline-list > li, .nn-section-question > *'
      const overflow = [...root.querySelectorAll(selector)].filter(el => {
        const r = el.getBoundingClientRect()
        return r.height > 0 && (r.top < top - 1 || r.bottom > bottom + 1 || r.left < bounds.left - 1 || r.right > bounds.right + 1)
      }).map(el => ({ class: el.className, text: el.textContent.trim().slice(0, 100) }))
      const rule = root.querySelector('.nn-header')
      return {
        cover: root.classList.contains('nn-cover'),
        header: box(rule), footer: box(root.querySelector('.nn-footer')),
        navigation: [...root.querySelectorAll('.nn-navigation [data-label]')].map(el => ({ label: el.dataset.label, x: el.getBoundingClientRect().x })),
        pageNumber: root.querySelector('.nn-page-number')?.textContent,
        activeSection: root.querySelector('.nn-navigation [aria-current]')?.textContent,
        overflow, serifLoaded: document.fonts.check('700 44px "STIX Two Text"'),
        goldRule: rule ? getComputedStyle(rule).borderBottomWidth : null,
        brokenImages: [...root.querySelectorAll('img')].filter(img => !img.complete || !img.naturalWidth).map(img => img.src),
        mathCount: root.querySelectorAll('.katex').length,
        mathErrors: [...root.querySelectorAll('.katex-error')].map(el => el.textContent),
        rawMathDelimiters: /\$/.test(root.innerText),
        danglingArrows: [...root.querySelectorAll('[marker-end], [marker-start]')].filter(el => ['marker-end', 'marker-start'].some(attr => {
          const id = el.getAttribute(attr)?.match(/url\(#([^)]*)\)/)?.[1]
          return id && !document.getElementById(id)
        })).length,
      }
    })
    assert.deepEqual(metrics.overflow, [], `Slide ${number}: content overflow`)
    assert.deepEqual(metrics.brokenImages, [], `Slide ${number}: broken images`)
    assert(metrics.serifLoaded, 'Local serif font did not load')
    assert.deepEqual(metrics.mathErrors, [], `Slide ${number}: KaTeX errors`)
    assert.equal(metrics.rawMathDelimiters, false, `Slide ${number}: raw math delimiters`)
    assert.equal(metrics.danglingArrows, 0, `Slide ${number}: missing SVG marker`)
    if (metrics.header) {
      assert.equal(metrics.goldRule, '3px', 'Header rule must remain 2.25pt')
      header ??= metrics.header
      assert.deepEqual(metrics.header, header, 'Header moved')
    }
    if (metrics.footer) {
      assert.equal(metrics.pageNumber, String(number).padStart(2, '0'))
      footer ??= metrics.footer
      navigation ??= metrics.navigation
      assert.deepEqual(metrics.footer, footer, 'Footer moved')
      assert.deepEqual(metrics.navigation, navigation, 'Navigation moved')
    }
    assert.equal(metrics.pageNumber, exportedSlide.pageNumber, 'Export page number is not slide-local')
    assert.equal(metrics.activeSection, exportedSlide.activeSection, 'Export section state is not slide-local')
    report.slides.push({ number, ...metrics })
  }
  // Exercise actual chapter links instead of assuming fixed page numbers or section names.
  const body = report.slides.find(slide => slide.footer)
  if (body) {
    await page.goto(`${base}/${body.number}`, { waitUntil: 'networkidle' })
    const links = await page.locator('.slidev-page-active .nn-navigation a').evaluateAll(items => items.map(a => ({ label: a.textContent, href: a.href })))
    for (const link of links) {
      await page.goto(`${base}/${body.number}`, { waitUntil: 'networkidle' })
      await page.locator('.slidev-page-active .nn-navigation').getByRole('link', { name: link.label, exact: true }).click()
      await page.waitForURL(link.href)
    }
  }
  assert.deepEqual(errors, [], 'Browser errors')
  assert.deepEqual(remote, [], 'External runtime resources requested')
  report.checks = ['content bounds', 'local fonts and images', 'fixed header/footer and navigation', 'slide-local export state', 'KaTeX and SVG markers', 'chapter links', 'no browser errors or external resources']
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, `${JSON.stringify(report, null, 2)}\n`)
  console.log(`PASS: ${report.slides.length} slides; ${report.checks.join('; ')}`)
}
finally {
  await browser.close()
}

type Point = [number, number]

/** Convert a deterministic analytic toy curve into a standalone, labeled SVG data URL. */
export function toyFigure(kind: 'response' | 'phase' | 'residual') {
  const t = Array.from({ length: 101 }, (_, i) => i * 2 * Math.PI / 100)
  const path = (points: Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
  const points: Point[] = t.map(value => kind === 'phase'
    ? [55 + 345 * (Math.cos(value) + 1) / 2, 145 - 80 * Math.sin(value)]
    : [55 + 345 * value / (2 * Math.PI), kind === 'residual'
        ? 145 - 80 * 0.15 * Math.sin(5 * value)
        : 145 - 80 * (Math.sin(value) + 0.15 * Math.sin(5 * value))])
  const [xLabel, yLabel] = kind === 'phase' ? ['Channel 1', 'Channel 2'] : ['Time (arbitrary units)', kind === 'residual' ? 'Residual (a.u.)' : 'Response (a.u.)']
  const line = path(points)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 300" role="img">
<title>Analytic ${kind}; illustrative coordinates, not experimental observations</title>
<g font-family="Arial,sans-serif" font-size="15" fill="#0b203f">
<path d="M55 30V250H410" fill="none" stroke="#0b203f" stroke-width="1.4"/>
<path d="M55 145H410" fill="none" stroke="#b0b4ba" stroke-dasharray="4 4"/>
<text x="55" y="270" text-anchor="middle">${kind === 'phase' ? '−1' : '0'}</text><text x="400" y="270" text-anchor="middle">${kind === 'phase' ? '1' : '2π'}</text>
<text x="48" y="70" text-anchor="end">1</text><text x="48" y="150" text-anchor="end">0</text><text x="48" y="230" text-anchor="end">−1</text>
<text x="225" y="294" text-anchor="middle">${xLabel}</text>
<text x="18" y="145" text-anchor="middle" transform="rotate(-90 18 145)">${yLabel}</text>
<path d="${line}" fill="none" stroke="#2864e8" stroke-width="2.6"/>
<circle cx="${points[0][0]}" cy="${points[0][1]}" r="4" fill="#a67718"/>
</g></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const palette = { navy: '#0b203f', blue: '#2864e8', gold: '#a67718', gray: '#666666' }

/** Wrap an analytic SVG body in a self-contained image URL. */
function svgImage(title: string, body: string, width: number, height: number) {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img"><title>${title}</title><g font-family="Arial,sans-serif" font-size="18" fill="${palette.navy}">${body}</g></svg>`)}`
}

/** Project a circle in the x3=0 plane; one local coordinate, two-dimensional span, ambient R3. */
export function dimensionalityFigure() {
  const project = (x: number, y: number, z = 0) => [260 + 105 * x + 55 * y, 190 + 45 * x - 70 * y - 110 * z]
  const point = (v: number[]) => v.map(x => x.toFixed(2)).join(',')
  const plane = [[-1.25, -1.25], [1.25, -1.25], [1.25, 1.25], [-1.25, 1.25]].map(([x, y]) => point(project(x, y))).join(' ')
  const ring = Array.from({ length: 121 }, (_, i) => {
    const angle = 2 * Math.PI * i / 120
    return `${i ? 'L' : 'M'}${point(project(Math.cos(angle), Math.sin(angle)))}`
  }).join(' ')
  const axes = [[1.85, 0, 0], [0, 1.85, 0], [0, 0, 1.35]].map(v => `<path d="M260,190L${point(project(v[0], v[1], v[2]))}"/>`).join('')
  return svgImage('Analytic circle in a plane in three-dimensional space; not measured data', `
<polygon points="${plane}" fill="#edf3fc" stroke="#d5d5d5"/>
<g fill="none" stroke="${palette.navy}" stroke-width="1.5">${axes}</g>
<path d="${ring}Z" fill="none" stroke="${palette.blue}" stroke-width="3"/>
<circle cx="365" cy="235" r="5" fill="${palette.gold}"/>
<text x="463" y="288">x₁</text><text x="365" y="50">x₂</text><text x="250" y="25">x₃</text>
<text x="20" y="28" fill="${palette.blue}">Circle: 1 local coordinate</text>
<text x="45" y="350" fill="${palette.gray}">Plane: two-dimensional linear span</text>`, 520, 370)
}

/** Draw a=(1,0), b=(1,1), w=(1,-1) at an equal scale, including their exact right angle. */
export function linearReadoutFigure() {
  const arrow = (x: number, y: number, color: string) => {
    const length = Math.hypot(x - 160, y - 170)
    const ux = (x - 160) / length, uy = (y - 170) / length
    const bx = x - 12 * ux, by = y - 12 * uy
    return `<path d="M160 170L${x} ${y}" fill="none" stroke="${color}" stroke-width="3"/><polygon points="${x},${y} ${bx - 5 * uy},${by + 5 * ux} ${bx + 5 * uy},${by - 5 * ux}" fill="${color}"/>`
  }
  return svgImage('Nonorthogonal coding vectors a and b with readout w perpendicular to b; exact analytic directions', `
<path d="M70 170H415M160 310V20" fill="none" stroke="#d5d5d5"/>
${arrow(280, 170, palette.blue)}${arrow(280, 50, palette.gray)}${arrow(280, 290, palette.gold)}
<path d="M170.6 159.4L181.2 170L170.6 180.6" fill="none" stroke="${palette.navy}" stroke-width="1.5"/>
<text x="295" y="168" fill="${palette.blue}">a = (1, 0)</text>
<text x="295" y="48" fill="${palette.gray}">b = (1, 1)</text>
<text x="295" y="303" fill="${palette.gold}">w = (1, −1)</text>
<text x="420" y="187">x₁</text><text x="144" y="16">x₂</text><text x="140" y="192">0</text>
<text x="80" y="350">w · b = 0; a · b = 1</text>`, 520, 370)
}

/** Draw independent Gaussian estimation errors and their optimal unbiased linear combination on shared axes. */
export function gaussianErrorFigure() {
  const variances = [4, 1]
  const precision = variances.map(v => 1 / v)
  const combinedVariance = 1 / (precision[0] + precision[1])
  const curves = [
    { variance: variances[0], color: palette.blue, label: 'Source 1: σ = 2', x: 65 },
    { variance: variances[1], color: palette.gray, label: 'Source 2: σ = 1', x: 250 },
    { variance: combinedVariance, color: palette.gold, label: `Combined: σ = ${Math.sqrt(combinedVariance).toFixed(2)}`, x: 435 },
  ]
  const paths = curves.map(curve => {
    const points = Array.from({ length: 241 }, (_, i) => {
      const error = -6 + i / 20
      const density = Math.exp(-error * error / (2 * curve.variance)) / Math.sqrt(2 * Math.PI * curve.variance)
      return `${i ? 'L' : 'M'}${(85 + (error + 6) * 43).toFixed(2)},${(330 - density * 520).toFixed(2)}`
    }).join(' ')
    return `<path d="${points}" fill="none" stroke="${curve.color}" stroke-width="2.5"/><text x="${curve.x}" y="25" fill="${curve.color}" font-size="16">${curve.label}</text>`
  }).join('')
  const ticks = [-6, -3, 0, 3, 6].map(value => `<text x="${85 + (value + 6) * 43}" y="355" text-anchor="middle">${value}</text>`).join('')
  return svgImage('Analytic error densities: independent unbiased Gaussian sources with variances 4 and 1; combined variance 0.8', `
<path d="M85 55V330H610" fill="none" stroke="${palette.navy}" stroke-width="1.4"/>
<path d="M343 55V330" fill="none" stroke="#d5d5d5" stroke-dasharray="4 4"/>
${paths}${ticks}
<text x="75" y="335" text-anchor="end">0</text><text x="75" y="205" text-anchor="end">0.25</text><text x="75" y="75" text-anchor="end">0.50</text>
<text x="343" y="395" text-anchor="middle">Estimation error (a.u.)</text>
<text x="22" y="195" text-anchor="middle" transform="rotate(-90 22 195)">Density</text>`, 640, 410)
}

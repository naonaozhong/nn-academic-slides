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

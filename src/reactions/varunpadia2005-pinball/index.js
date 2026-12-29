function render(t) {
  const pads = [[170, 92], [378, 358], [586, 92]]
  const path = [[0, 225], [170, 144], [378, 306], [586, 144], [800, 225]]
  const time = t * 4
  const point = seconds => {
    const i = Math.min(3, Math.floor(seconds))
    const u = seconds - i
    const [x, y] = path[i]
    const [endX, endY] = path[i + 1]
    return [x + (endX - x) * u, y + (endY - y) * u - 42 * u * (1 - u)]
  }
  const score = Math.min(3, Math.floor(time)) * 100
  const bumpers = pads.map(([x, y], i) => {
    const age = time - i - 1
    const pulse = age < 0 ? 0 : Math.max(0, 1 - age * 2.5)
    const color = age < 0 ? '#ff773d' : '#c6ff00'
    return `<g transform="translate(${x} ${y})">
      <circle r="${42 + 40 * (1 - pulse)}" stroke="${color}" stroke-width="3" fill="none" opacity="${pulse}"/>
      <circle r="40" fill="#22262a" stroke="${color}" stroke-width="4"/>
      <circle r="31" fill="${color}" opacity="${0.15 + pulse * 0.75}"/>
      <text y="7" fill="white" font-size="20">+100</text>
    </g>`
  }).join('')
  const trail = Array.from({length: 10}, (_, i) => {
    const [x, y] = point(Math.max(0, time - (10 - i) * 0.019))
    return `<circle cx="${x}" cy="${y}" r="${i + 1}" fill="#c6ff00" opacity="${(i + 1) / 16}"/>`
  }).join('')
  const [x, y] = point(time)
  return `<g font-family="monospace" text-anchor="middle" font-weight="bold">
    <path d="M0 225 170 144 378 306 586 144 800 225" stroke="#59616a" stroke-dasharray="4 9" fill="none"/>
    <text x="378" y="64" font-size="15" letter-spacing="3" fill="#abb1b8">PINBALL RELAY</text>
    <text x="378" y="106" font-size="36" fill="#c6ff00">${String(score).padStart(4, '0')}</text>
    ${bumpers}${trail}
    <circle cx="${x}" cy="${y}" r="10" fill="url(#chrome)" stroke="white"/>
  </g>`
}

function render(t, { clamp, repeat }) {
  const ease = x => clamp(x) ** 2 * (3 - 2 * clamp(x))
  const lift = ease((t - .28) / .36)
  const beam = ease((t - .17) / .11) - ease((t - .65) / .1)
  const x = 400 * (ease(t / .2) + ease((t - .76) / .24))
  const y = 225 - 102 * Math.sin(Math.PI * t)
  const cowY = 324 - 177 * lift
  const spin = 12 * Math.sin(t * 31) * beam
  const stars = repeat(46, i => `<circle cx="${(i * 197 + 800 - 65 * t) % 800}" cy="${(i * 97) % 330}" r="${1 + i % 3}" fill="#bfd5ff" opacity="${.4 + .3 * Math.sin(i + t * 15)}"/>`)

  // The outer SVG stays mounted while the engine replaces each frame.
  return `<g class="heist" pointer-events="none" text-anchor="middle" font-family="monospace" font-weight="bold">
    <style>
      .heist .scan, #world:active .heist .shell { display:none }
      #world:active .heist .scan { display:inline }
    </style>
    <rect width="800" height="450" rx="28" fill="#10112a"/>
    <rect class="scan" width="800" height="450" rx="28" fill="#062f37"/>
    ${stars}
    <circle cx="690" cy="90" r="38" fill="#ffe6a3"/>
    <circle cx="677" cy="80" r="8" fill="#e8c980"/>
    <path d="M0 344Q150 255 400 355Q650 260 800 345V450H0Z" fill="#24434a"/>
    <path d="M0 370Q190 345 400 362T800 370V450H0Z" fill="#142930"/>
    <g opacity="${beam}" fill="#86ffda">
      <path d="M359 147H441L520 359H280Z" opacity=".22"/>
      ${repeat(5, i => {
        const u = (i + 5 - (t * 15) % 5) % 5 / 5
        return `<ellipse cx="400" cy="${148 + 205 * u}" rx="${42 + 72 * u}" ry="9" fill="none" stroke="#acffed" stroke-width="2" opacity="${1 - u}"/>`
      })}
    </g>
    <g transform="translate(400 ${cowY}) rotate(${spin}) scale(${1 - ease((t - .54) / .12)})">
      <g class="shell" fill="#fff4d9" stroke="#21192a" stroke-width="4">
        <path d="M-42 0Q-75-38-69 5" fill="none"/>
        <path d="M-30 10v24h12V10M15 10v24h12V10"/>
        <rect x="-48" y="-23" width="94" height="45" rx="19"/>
        <path d="M-29-21Q-27 11-5 3T5-21Z" fill="#28243b"/>
        <path d="M30-23l-9-19 21 12m12 0 17-12-6 20" fill="#ffd964"/>
        <rect x="24" y="-31" width="46" height="43" rx="14"/>
        <ellipse cx="48" cy="6" rx="24" ry="12" fill="#fc9ca2"/>
        <path d="M37-19v7m21-7v7M41 4v5m14-5v5"/>
      </g>
      <g class="scan" fill="none" stroke="#82fff7" stroke-width="5">
        <path d="M-65 4l12-16 15 9h76M-29 1v30h10M16 1v30h10"/>
        ${repeat(4, i => `<rect x="${i*15-35}" y="-18" width="10" height="32" rx="5"/>`)}
        <rect x="30" y="-28" width="38" height="32" rx="5"/>
        <path d="M48-28v-14m-9 30h20" stroke="#ff7549"/>
      </g>
    </g>
    <g transform="translate(${x} ${y})">
      <path d="M-57 0Q-52-89 0-89T57 0Z" fill="#183957" stroke="#85efff" stroke-width="4"/>
      <g class="scan" fill="#c6ff00">
        <path d="M-27-48C-27-82 27-82 27-48Q0 7-27-48Z"/>
        <path d="M-19-55q16 0 16 13-16 0-16-13m38 0Q3-55 3-42q16 0 16-13" fill="#17122b"/>
      </g>
      <path class="shell" d="M-42-19Q-35-71 0-74" stroke="white" stroke-width="7" opacity=".5" fill="none"/>
      <ellipse rx="100" ry="26" fill="url(#steel)" stroke="#17182a" stroke-width="5"/>
      <ellipse cy="9" rx="78" ry="14" fill="#202338"/>
      ${repeat(7, i => `<circle cx="${(i-3)*21}" cy="9" r="5" fill="${Math.floor(t*28)%7===i?'#ff7549':'#c6ff00'}"/>`)}
    </g>
    <g fill="#ecffff" font-size="24">
      <text class="shell" x="400" y="414">HOLD STAGE FOR X-RAY</text>
      <text class="scan" x="400" y="414" fill="#82fff7">DECOY DETECTED // MOO-9000</text>
    </g>
  </g>`
}

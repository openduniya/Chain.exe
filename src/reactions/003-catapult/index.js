function render(t, {clamp,repeat,beam,bolt,active}) {
const a=clamp(t*4),u=clamp((t-.25)/.75)
return `<path d="m651 248 26-54 26 54" fill="#565a60" stroke="#898e94"/>
<path d="M606 244l-10-6 20-6-20-6 20-6-20-6 20-6-10-6" fill="none" stroke="#a6adb0" stroke-width="4" transform="translate(0 244) scale(1 ${.42+1.7*a}) translate(0 -244)"/>
<g transform="rotate(${12+a*23} 677 218)">
<rect x="569" y="210" width="197" height="16" rx="5" fill="#ff6b35" stroke="#ffad74"/>
<path d="M565 180q26 55 72 18" stroke="#ff7037" stroke-width="9" fill="none"/>
<circle cx="677" cy="218" r="13" fill="#272a2d" stroke="#8a8d91" stroke-width="4"/>${bolt(677,218)}</g>
${active?`<use href="#orb" transform="translate(${599+15*a+226*u} ${194-39*a+40*u-418*u*(1-u)}) rotate(${430*u})"/>`:''}`
}

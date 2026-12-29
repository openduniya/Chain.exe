function render(t, {clamp,repeat,beam,bolt}) {
const r=clamp(t*4)
return `<g transform="translate(1120 117)">
<ellipse rx="105" ry="135" fill="url(#glow)"/>
<ellipse rx="42" ry="97" fill="#12180d" fill-opacity="${.5+.5*r}" stroke="#688900" stroke-width="9"/>
<ellipse rx="41" ry="96" stroke="#cdff25" stroke-width="4" fill="none"/>
${repeat(8,i=>`<ellipse rx="${36-i*3}" ry="${88-i*8}" transform="rotate(${i*4+t*360})" stroke="#c6ff00" opacity="${.85-i*.09}" stroke-dasharray="44 10 12 6" fill="none"/>`)}
${repeat(34,i=>`<circle transform="rotate(${i*137+t*270})" cx="${50+i%9*7}" r="${i%3+.5}" fill="#c6ff00" opacity="${.35+i%6*.1}"/>`)}
</g>${t>.6?`<circle cx="${1120+80*(t-.6)/.4}" cy="${117+40*(t-.6)/.4}" r="8" fill="#c6ff00"/>`:''}`
}

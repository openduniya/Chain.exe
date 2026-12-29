function render(t, {clamp,repeat,beam,bolt}) {
return beam(30,153,307,0)+`
<path d="M52 175v70m95-70L52 240m240-65v70m-95-70 95 65" stroke="#42464a" stroke-width="12"/>
<rect x="46" y="184" width="252" height="8" fill="#45494d"/>
`+repeat(7,i=>{
 const a=clamp(t*7.7-i)
 const angle=(i===6?66:53)*a**1.6
 return `<g transform="translate(${61+i*36} 153) rotate(${angle})">
 <path d="M-20 0h-6v-95l6-5Z" fill="#668000"/>
 <rect x="-20" y="-100" width="20" height="100" rx="3" fill="url(#green)" stroke="#e1ff6a"/>
 <path d="M-19-50h18" stroke="#657c12" stroke-width="2"/>
 ${repeat(2+i%3,j=>`<circle cx="-10" cy="${-89+j*10}" r="2.7" fill="#1a2309"/>`)}
 <circle cx="-10" cy="-24" r="3" fill="#1a2309"/></g>`
})
}

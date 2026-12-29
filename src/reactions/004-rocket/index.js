function render(t, {clamp,repeat,beam,bolt,exit}) {
const u=t*t
return `<rect x="804" y="226" width="174" height="19" rx="4" fill="#484c53"/><rect x="812" y="230" width="157" height="10" fill="url(#stripe)"/>
<rect x="816" y="${216+9*clamp(t*30)}" width="48" height="10" rx="4" fill="#ff6935"/>
<g transform="translate(${916+188*u} ${145-28*u-48*Math.sin(Math.PI*u)}) scale(${1-clamp(exit*4)}) rotate(${90*Math.sin(u*1.57)})">
${t>0?`<path d="M-14 60Q-19 86 0 ${104+12*Math.sin(130*t)}Q22 81 14 60" fill="#ff5e21"/><path d="M-8 60 0 93 8 60" fill="#ffe380"/>`:''}
<path d="M-18 15Q-48 34-43 76L-16 56M18 15Q48 34 43 76L16 56" fill="#ff6b35" stroke="#ff9660"/>
<path d="M-20 47h40l-4 19h-32Z" fill="#43474e"/>
<path d="M-19 53Q-39-34 0-87Q39-34 19 53Z" fill="url(#steel)"/>
<path d="M-20-44Q-15-68 0-87Q15-68 20-44Z" fill="#ff6b35"/>
<circle cy="-10" r="18" fill="#23272d" stroke="#737980" stroke-width="3"/><circle cy="-10" r="12" fill="url(#chrome)"/>
<path d="M-21 37h42" stroke="#ff6b35" stroke-width="9"/></g>`
}

function render(t, {clamp,repeat,beam,bolt}) {
const u=t*t
return `<path d="M391 190v55m0-8 60-32" stroke="#41454a" stroke-width="10"/>
`+beam(327,153,262,16)+`<use href="#orb" transform="translate(${333+266*u} ${121+73*u}) rotate(${490*u})"/>`
}

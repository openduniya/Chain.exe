const $=s=>document.querySelector(s)
const repo='https://github.com/openduniya/Chain.exe'
const clamp=x=>Math.max(0,Math.min(1,x))
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const bolt=(x,y)=>`<use href="#bolt" x="${x}" y="${y}"/>`
const beam=(x,y,w,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect width="${w}" height="22" rx="4" fill="#35393f" stroke="#686d73"/><path d="M2 1H${w-2}" stroke="#94999d" stroke-width="3"/><rect x="28" y="7" width="54" height="10" fill="url(#stripe)"/>${bolt(12,12)+bolt(w-12,12)}</g>`
const icons={
play:'M6 4v16l14-8Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',
prev:'M5 5v14M19 5v14L8 12Z',next:'M19 5v14M5 5v14l11-7Z',
reset:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',
full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6'}
const icon=k=>`<svg viewBox="0 0 24 24"><path fill="${['play','pause','prev','next'].includes(k)?'currentColor':'none'}" d="${icons[k]}"/></svg>`
const preview=new URLSearchParams(location.search).get('reaction')
scenes.forEach((s,j)=>s.order=j)
const selected=scenes.find(s=>s.id===preview)
if(selected)scenes.splice(0,scenes.length,selected)
let total=0,pos=0,running=false,speed=1,ctx,enabled=false,last=0,current=-1
const slider=$('input'),dialog=$('dialog'),authors=[...new Set(scenes.map(s=>s.author))]
const pad=n=>String(n).padStart(2,'0')
const clock=n=>pad(Math.floor(n/60))+':'+pad(Math.floor(n%60))
const centers=[166,445,665,906,1120]
scenes.forEach((s,i)=>{
 s.start=total;total+=s.duration
 s.x=centers[s.order]??1600+(s.order-5)*800
})
slider.max=total
$('#count').textContent=scenes.length
$('#authors').textContent=authors.length
function draw(){
 const i=scenes.findLastIndex(s=>pos>=s.start),s=scenes[i],t=(pos-s.start)/s.duration
 const mobile=innerWidth<=800
 const focus=s.x+((scenes[i+1]?.x??s.x)-s.x)*clamp((t-.5)*2)**2
 const z=mobile?540:1200-260*Math.min(1,pos,Math.max(0,15-pos))
 const x=s.order>=5?s.x-400:Math.max(0,Math.min(1200-z,focus-z/2))
 $('#world').setAttribute('viewBox',s.order>=5?[x,-68,800,450].join(' '):[x,0,z,315].join(' '))
 let art=beam(24,246,1152,0)
 scenes.forEach((a,j)=>{
   if((a.order>=5||s.order>=5)&&j!==i)return
   if(a.order===1&&s.order>=2)return
   const u=clamp((pos-a.start)/a.duration)
   let shape=a.render(u,{clamp,repeat,beam,bolt,active:s.order>=a.order,exit:s.order===4?t:0})
   if(a.order>=5)shape=`<g transform="translate(${x} -68)">${shape}</g>`
   art+=shape
   if(a.order<5)art+=`<text x="${a.x}" y="298" text-anchor="middle" fill="${j===i?'#c6ff00':'#999fa6'}" font-family="monospace" font-size="12" letter-spacing="1">${pad(j+1)} / ${a.id.split('-')[1].toUpperCase()}</text>`
 })
 $('#machine').innerHTML=art
 slider.value=pos;slider.style.setProperty('--p',100*pos/total+'%')
 $('time').textContent=clock(pos)+' / '+clock(total)
 if(i!==current){
  current=i
  $('#title').textContent=pad(i+1)+' / '+pad(scenes.length)+'   ·   '+s.name
  $('#credit').innerHTML='Built by <a target="_blank" href="https://github.com/'+s.author+'"><img alt="" onerror="this.hidden=true" src="https://github.com/'+s.author+'.png?size=40"> @'+s.author+'</a>'
 }
}
function update(){
 const done=pos>=total
 $('#status').textContent=done?'CHAIN COMPLETE':running?'CHAIN RUNNING':pos?'PAUSED':'SYSTEM READY'
 $('h1').textContent=done?'The chain ends here. For now.':'The Domino Effect'
 if(!done)$('h1').insertAdjacentHTML('beforeend','<em>.</em>')
 $('p').textContent=done?'Be the developer who continues it.':'One click. Infinite chaos. Built by everyone.'
 $('#start').innerHTML=done?'+ Add Your Reaction':icon(running?'pause':'play')+(running?'Pause Chain':pos?'Resume Chain':'Start Chain')
 $('#play').innerHTML=icon(running?'pause':'play')
 $('#play').title=running?'Pause':done?'Replay':'Play'
 draw()
}
function seek(n,go=running){
 pos=Math.max(0,Math.min(n,total));running=go&&pos<total;last=performance.now();update()
}
function toggle(){seek(pos===total?0:pos,!running)}
function clickSound(){
 if(!enabled)return
 const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime
 o.frequency.value=200+current*110;o.frequency.exponentialRampToValueAtTime(55,now+.09)
 g.gain.value=.12;g.gain.exponentialRampToValueAtTime(.001,now+.12)
 o.connect(g).connect(ctx.destination);o.start();o.stop(now+.13)
}
function tick(now){
 if(running){
  const old=pos
  pos=Math.min(total,pos+Math.max(0,now-last)*speed/1000)
  if(pos===total)seek(total,false)
  else draw()
  if(old<=scenes[current].start||(current===0&&Math.floor(pos*2.5)!==Math.floor(old*2.5)))clickSound()
 }
 last=now;requestAnimationFrame(tick)
}
for(const id of ['prev','next','reset','full'])$('#'+id).innerHTML=icon(id)
$('#play').onclick=toggle
$('#start').onclick=()=>pos===total?$('#add').click():toggle()
$('#reset').onclick=()=>seek(0)
$('#prev').onclick=()=>seek(scenes[Math.max(0,current-1)].start)
$('#next').onclick=()=>seek(scenes[current+1]?.start??total)
slider.oninput=()=>seek(+slider.value)
$('#speed').onclick=e=>{speed=speed===2?.5:speed*2;e.currentTarget.textContent=speed+'×'}
$('#sound').innerHTML=icon('mute')
$('#sound').onclick=()=>{
 ctx??=new AudioContext();ctx.resume();enabled=!enabled
 $('#sound').innerHTML=icon(enabled?'sound':'mute');clickSound()
}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
function modal(title,content){
 seek(pos,false);$('h2').textContent=title;$('article').innerHTML=content;dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
$('#add').onclick=()=>modal('Add your reaction','Fork Chain.exe and copy src/template into src/reactions/your-name-effect. Animate a 2–8 second handoff, test it locally and open a pull request.<a target="_blank" href="'+repo+'/blob/main/CONTRIBUTING.md">Contribution guide ↗</a><a target="_blank" href="'+repo+'">☆ Star on GitHub ↗</a>')
$('#people').onclick=()=>modal('Contributors',authors.map(a=>'<a href="https://github.com/'+a+'">@'+a+'</a>').join(''))
$('#gallery').onclick=()=>{
 modal('Reactions','')
 scenes.forEach((s,i)=>{
  const b=document.createElement('button')
  b.textContent=pad(i+1)+'   '+s.name+' · '+s.duration+'s'
  b.onclick=()=>{dialog.close();seek(s.start,true)}
  $('article').append(b)
 })
}
onresize=draw
document.addEventListener('keydown',e=>{
 if(e.code==='Space'&&!dialog.open&&!e.target.closest('button,input,a')){e.preventDefault();toggle()}
})
if(location.protocol!=='file:')fetch('https://api.github.com/repos/openduniya/Chain.exe').then(r=>r.json()).then(r=>{if(Number.isInteger(r.stargazers_count))$('#stars').textContent=r.stargazers_count}).catch(()=>{})
update();requestAnimationFrame(tick)

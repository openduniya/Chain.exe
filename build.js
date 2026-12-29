import fs from 'node:fs'
import http from 'node:http'
const read=p=>fs.readFileSync(p,'utf8')
function build(){
 const root='src/reactions/'
 const dirs=fs.readdirSync(root).sort().sort((a,b)=>Number(!/^00[1-5]-/.test(a))-Number(!/^00[1-5]-/.test(b)))
 const scenes=dirs.map(id=>{
   if(!/^[a-z0-9-]+$/.test(id)) throw Error(id)
   const path=root+id+'/'
   const meta=JSON.parse(read(path+'meta.json'))
   if(typeof meta.name!=="string" || /[<>]/.test(meta.name) || !meta.name || !/^[a-z0-9-]+$/i.test(meta.author)|| !Number.isFinite(meta.duration)||meta.duration<2||meta.duration>8)throw Error(id)
   const code=read(path+'index.js')
   if(/fetch\s*\(|https?:|XMLHttpRequest|WebSocket|<\/script/i.test(code))throw Error(id)
   new Function('return ('+code+')')
   return '{...'+JSON.stringify({...meta,id})+',render:('+code+')}'
 })
 const html=read('src/page.html').replace('/*css*/',()=>read('src/style.css')).replace('/*js*/',()=> 'const scenes=['+scenes.join(',')+'];\n'+read('src/main.js'))
 fs.writeFileSync('index.html',html)
 console.log('Built',dirs)
}
build()
if(process.argv.includes('serve'))http.createServer((req,res)=>{
 try{build();res.setHeader('Content-Type','text/html; charset=utf-8');res.end(read('index.html'))}
 catch(e){res.writeHead(500);res.end(String(e))}
}).listen(5173,'127.0.0.1',()=>console.log('http://127.0.0.1:5173'))

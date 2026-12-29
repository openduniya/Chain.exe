import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const html=fs.readFileSync('index.html','utf8')
const nodes={}
const querySelector=k=>nodes[k]??={style:{setProperty(){}},setAttribute(){},insertAdjacentHTML(){}}
const context=vm.createContext({document:{querySelector,addEventListener(){}},innerWidth:1280,performance:{now:()=>0},requestAnimationFrame(){},location:{protocol:'file:',search:''},URLSearchParams})
const run=s=>vm.runInContext(s,context,{timeout:3000})
run(html.split('<script>')[1].split('</script>')[0])
assert.equal(run('current'),0)
run("$('#start').onclick();tick(1000);toggle()")
assert.equal(run('pos'),1)
assert.equal(run('running'),false)
run("$('#next').onclick()")
assert.equal(run('current'),1)
run("$('#prev').onclick()")
assert.equal(run('current'),0)
run("$('#speed').onclick({currentTarget:{}});toggle();tick(1000)")
assert.equal(run('pos'),2)
for(const width of [390,1280]){
 context.innerWidth=width
 run('for(let n=0;n<total;n+=.05){seek(n);if(/NaN|undefined|Infinity/.test($("#machine").innerHTML))throw Error(n)}')
}
run('seek(0,true);tick(total*1000)')
assert.equal(nodes['#status'].textContent,'CHAIN COMPLETE')
run('toggle()')
assert.equal(run('pos'),0)
assert.equal(run('running'),true)
console.log('Passed timeline, controls, SVG numeric checks and replay')

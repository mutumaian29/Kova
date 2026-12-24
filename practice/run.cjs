// Node.js 20+. Run one day with node run.cjs 1 or all days with node run.cjs
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const src=html.split('<script id="engine">')[1].split('</script>')[0]
const simulate=Function(src+';return simulate')()
const days=process.argv[2]?[Number(process.argv[2])]:Array.from({length:21},(_,i)=>i+1)
for(const day of days){
 const r=simulate(day)
 console.log(JSON.stringify(r))
 if(r.passed!==8)process.exitCode=1
}

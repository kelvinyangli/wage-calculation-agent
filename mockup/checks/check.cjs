// Node-only behavior checks with a minimal DOM stub; not browser or visual QA.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
const elements=new Map();
function element(id){if(!elements.has(id))elements.set(id,{innerHTML:'',textContent:'',querySelectorAll(){return []},classList:{add(){},remove(){}},click(){}});return elements.get(id)}
const ctx=vm.createContext({document:{getElementById:element,addEventListener(){}},window:{addEventListener(){}},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},crypto:crypto.webcrypto,TextDecoder,Uint8Array,console});
vm.runInContext(fs.readFileSync(path.join(root,'mockup/index.html'),'utf8').split('<script>')[1].split('</script>')[0],ctx);
const run=s=>vm.runInContext(s,ctx);
const file=(name,bytes)=>({name,size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)});
(async()=>{
const dir=path.join(root,'test-data/payslips');ctx.samples=fs.readdirSync(dir).filter(n=>n.endsWith('.pdf')).sort().map(n=>file(n,fs.readFileSync(path.join(dir,n))));
await run('loadFiles(samples)');assert.equal(run('state.docs.length'),3);
assert.equal(run('state.docs.reduce((s,d)=>s+d.data.items.length,0)'),18);
assert.equal(run('state.docs[0].data.items[0].ai'),null);
run('classifyBatch()');assert.equal(run('state.docs[0].data.items[0].ai'),'Ordinary earnings');
assert.match(run('state.docs[0].data.items[0].context'),/3 份出现/);
run('state.active=2;render()');
let select={dataset:{item:'2'},value:'Allowance'},undo={dataset:{undo:'2'}};
element('review').querySelectorAll=s=>s==='[data-item]'?[select]:s==='[data-undo]'?[undo]:[];
run('renderReview()');select.onchange();
run("editSource(2,'amount','35.00')");assert.notEqual(run('state.revision'),run('state.classifiedRevision'));
assert.equal(run('active().data.items[2].original.amount'),'30.00');
run('classifyBatch()');assert.equal(run('active().data.items[2].override'),'Allowance');
run("editSource(0,'name','CHANGED SOURCE');classifyBatch()");assert.equal(run('active().data.items[0].ai'),'Unresolved');
assert.equal(run('active().data.items[0].original.name'),'NORMAL');
undo.onclick();assert.equal(run('active().data.items[2].override'),null);
run('state.active=1;render();state.active=2;render()');assert.equal(run('active().data.items[2].amount'),'35.00');
ctx.unknown=file('unknown.pdf',Buffer.from('%PDF-1.4\nunknown fixture test'));await run('loadFiles([unknown])');assert.equal(run('state.docs[3].data'),null);
assert.notEqual(run('state.revision'),run('state.classifiedRevision'));
run("state.paidWeeks='6';state.view='formula';render()");
assert.match(element('content').innerHTML,/PIWRI =/);
assert.equal(run('worksheetResult().total'),879499); // Original earnings plus $5 CM correction earlier.
run("moveAllocation('3:1','Excluded')");assert.equal(run('worksheetResult().total'),851422);
assert.equal(run('state.docs[2].data.items[1].amount'),'280.77');
run("moveAllocation('3:1','Included')");assert.equal(run('worksheetResult().total'),879499);
run("state.paidWeeks='0'");assert.equal(run('worksheetResult().rate'),null);
run("state.paidWeeks='6'");assert.equal(run('worksheetResult().rate'),8794.99/6);
run("state.view='batch';render()");
assert.match(element('content').innerHTML,/Batch classification/);
run("applyGroup(batchGroups().find(g=>g.name==='NORMAL').key,'Bonus')");
assert.equal(run("batchGroups().find(g=>g.name==='NORMAL').entries.every(e=>e.x.override==='Bonus')"),true);
run("batchGroups().find(g=>g.name==='NORMAL').entries[0].x.override='Overtime'");
assert.equal(run("groupLabel(batchGroups().find(g=>g.name==='NORMAL'))"),'Mixed');
run("state.docs[2].data.employmentId='another-employment'");
assert.equal(run("batchGroups().filter(g=>g.name==='NORMAL').length"),2);
run("classifyBatch()");assert.equal(run("state.docs[0].data.items[0].override"),'Overtime');
console.log('PASS: batch update, Mixed, employment isolation, reprocess preservation;  3 PDFs / 18 unified items, explicit batch classification, cross-document count, source correction provenance, stale state, override preservation / reset, unknown preview-only. DOM stub only; no browser visual QA.');
})().catch(e=>{console.error(e);process.exitCode=1});

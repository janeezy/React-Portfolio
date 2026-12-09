// Dependency-free smoke tests for the six separately runnable sample applications.
// Exercise the same click/submit handlers used by their browser interfaces.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.resolve(__dirname,'../public/apps');
const apps=['orbit','northstar','atlas','daybreak','pocket','form-field'];
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const moduleURL=src=>'data:text/javascript;base64,'+Buffer.from(src).toString('base64');
const data=new Map();
global.localStorage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
global.location={search:''};
global.window={scrollTo(){}};
global.HTMLFormElement=class {constructor(name,fields){this.dataset={form:name};this.fields=fields}};
global.FormData=class {constructor(form){this.fields=form.fields}get(key){return this.fields[key]??null}};
let root,toast;
global.document={documentElement:{classList:{add(){}}},querySelector:q=>q==='#app'?root:q==='#toast'?toast:null,title:''};
const sharedURL=moduleURL(read('shared.js'));
function click(dataset,reset=false){const button={dataset,hasAttribute:k=>reset&&k==='data-reset',closest:()=>button};root.listeners.click({target:button})}
function submit(name,fields){root.listeners.submit({preventDefault(){},target:new HTMLFormElement(name,fields)})}
function stored(id){return JSON.parse(data.get('jd-lab-v1-'+id))}
function expectText(needle){assert(root.innerHTML.includes(needle),'Expected visible HTML to contain '+needle)}
const workflows={
orbit(){expectText('Recorded revenue');click({view:'Orders'});click({action:'toggle'});expectText('New sample order');submit('order',{name:'Test customer',product:'Noma vessel',qty:'2'});assert.equal(stored('orbit').orders[0].name,'Test customer');assert.equal(stored('orbit').stock[0].count,40);click({view:'Inventory'});click({action:'stock',index:'0',delta:'1'});assert.equal(stored('orbit').stock[0].count,41)},
northstar(){click({view:'Board'});click({action:'toggle'});submit('create',{title:'Test delivery',project:'Launch website',owner:'Avery',priority:'High'});const task=stored('northstar').tasks[0];assert.equal(task.title,'Test delivery');submit('move',{id:task.id,status:'Done'});assert.equal(stored('northstar').tasks[0].status,'Done')},
atlas(){click({view:'Maintenance'});click({action:'toggle'});submit('ticket',{property:'The Courtyard',unit:'3A',issue:'Test repair',priority:'Normal'});const ticket=stored('atlas').tickets[0];assert.equal(ticket.issue,'Test repair');click({action:'advance',id:ticket.id});assert.equal(stored('atlas').tickets[0].status,'Assigned');click({action:'advance',id:ticket.id});assert.equal(stored('atlas').tickets[0].status,'Resolved')},
daybreak(){click({action:'choose',index:'0'});click({action:'day',index:'1'});click({action:'time',value:'10:00'});click({action:'reserve'});assert.equal(stored('daybreak').bookings.length,1);const id=stored('daybreak').bookings[0].id;click({action:'cancel',id});assert.equal(stored('daybreak').bookings.length,0)},
pocket(){click({view:'Activity'});click({action:'toggle'});submit('transaction',{name:'Test lunch',category:'Food',amount:'12.50',type:'Expense'});assert.equal(stored('pocket').tx[0].amount,-12.5);click({view:'Goals'});submit('save',{amount:'25'});assert.equal(stored('pocket').goal,445)},
'form-field'(){click({action:'add',index:'0'});click({action:'add',index:'1'});click({view:'Bag'});click({action:'checkout'});const state=stored('form-field');assert.equal(state.orders[0].qty,2);assert.equal(state.orders[0].total,64);assert.deepEqual(state.bag,{})}
};
(async()=>{
const shared=await import(sharedURL);
assert.equal(shared.escape('<script>'), '&lt;script&gt;');
const before=shared.store('isolation',{value:1});before.get().value=2;before.save();
location.search='?preview=1';const preview=shared.store('isolation',{value:1});assert.equal(preview.get().value,1);preview.get().value=7;preview.save();preview.reset();assert.equal(stored('isolation').value,2);location.search='';
for(const id of apps){
 const html=read(id+'/index.html');assert(html.includes('src="./app.js"'));assert(html.includes('href="../shared.css"'));
 root={innerHTML:'',listeners:{},addEventListener(name,fn){this.listeners[name]=fn}};
 toast={hidden:true,textContent:''};
 const code=read(id+'/app.js').replaceAll("'../shared.js'",JSON.stringify(sharedURL));
 await import(moduleURL(code));
 assert(root.innerHTML.length>100,'Application did not render: '+id);
 assert(stored(id),'Application did not initialize persistence: '+id);
 workflows[id]();
 click({},true);
 assert(root.innerHTML.length>100,'Reset did not render: '+id);
 console.log('PASS '+id+' — initial render, interactive workflow and reset');
}
console.log('PASS preview isolation and text escaping');
})().catch(err=>{console.error(err);process.exitCode=1});

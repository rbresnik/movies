import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';

const project='movies-brezboxnow';
const token=process.env.MOVIES_ACCESS_TOKEN || execFileSync('powershell.exe',['-NoProfile','-Command','gcloud.cmd auth print-access-token --account=brezboxnow@gmail.com'],{encoding:'utf8'}).trim();
async function api(url,method='GET',data,allowMissing=false){
  const upload=Buffer.isBuffer(data);
  const res=await fetch(url,{method,headers:{Authorization:'Bearer '+token,'x-goog-user-project':project,
    'Content-Type':upload?'application/octet-stream':'application/json'},
    body:upload?data:JSON.stringify(data)});
  if(allowMissing&&res.status===404)return null;
  const body=await res.text();
  if(!res.ok)throw Error(method+' '+new URL(url).pathname+' '+res.status+' '+body.slice(0,450));
  return body?JSON.parse(body):{};
}
const read=f=>readFileSync(f,'utf8');
const rules='https://firebaserules.googleapis.com/v1/projects/'+project;
const release='projects/'+project+'/releases/cloud.firestore';
const current=await api(rules+'/releases/cloud.firestore','GET',undefined,true);
const source=read('firestore.rules');
if(!current || (await api('https://firebaserules.googleapis.com/v1/'+current.rulesetName)).source.files[0].content!==source){
  const set=await api(rules+'/rulesets','POST',{source:{files:[{name:'firestore.rules',content:source}]}});
  const target={name:release,rulesetName:set.name};
  if(current)await api(rules+'/releases/cloud.firestore','PATCH',{release:target,updateMask:'rulesetName'});
  else await api(rules+'/releases','POST',target);
}
console.log('Firestore rules ready');
const base='projects/'+project+'/databases/(default)/documents';
const store='https://firestore.googleapis.com/v1/'+base;
function value(v){
  if(Array.isArray(v))return {arrayValue:{values:v.map(value)}};
  if(typeof v==='object')return {mapValue:{fields:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,value(x)]))}};
  if(typeof v==='number')return {integerValue:String(v)};
  return {stringValue:v};
}
const titles=JSON.parse(read('hidden_titles.json'));
if(!Array.isArray(titles)||titles.some(t=>typeof t!=='string')||
   !Array.isArray(titles))throw Error('Invalid hidden titles');
const stored=await api(store+'/library/catalog');
const decode=v=>v.stringValue??(v.integerValue!==undefined?Number(v.integerValue):v.doubleValue!==undefined?Number(v.doubleValue):v.booleanValue??(v.arrayValue?(v.arrayValue.values||[]).map(decode):v.mapValue?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,decode(x)])):v.nullValue!==undefined?null:undefined));
const catalog={shows:decode(stored.fields.shows),movies:decode(stored.fields.movies)};
if(!catalog.shows.length||!catalog.movies.length)throw Error('Firestore catalog is empty');
const writes=[{update:{name:base+'/library/hidden',fields:value({titles}).mapValue.fields}}];
await api(store+':commit','POST',{writes});
const saved=(await api(store+'/library/hidden')).fields.titles.arrayValue;
const savedTitles=(saved.values||[]).map(v=>v.stringValue);
if(JSON.stringify(titles)!==JSON.stringify(savedTitles))throw Error('Hidden titles mismatch');
const fields=(await api(store+'/library/catalog')).fields;
for(const k of ['shows','movies'])if(fields[k].arrayValue.values.length!==catalog[k].length)throw Error('Catalog mismatch');
console.log('Verified Firestore catalog and',savedTitles.length,'hidden titles');
// Publish only the active lineup. The personal archive stays private.
const visible=({t})=>!savedTitles.includes(t);
const lineup={
  shows:catalog.shows.filter(visible),
  movies:catalog.movies.filter(m=>visible(m)&&Number(m.r)>=6&&!/comed|romanc|romantic|rom[ -]?com|dramedy/i.test(m.g))
};
await api(store+'/public/library','PATCH',{fields:value(lineup).mapValue.fields});
console.log('Public lineup',lineup.shows.length,lineup.movies.length);
const config=await api('https://firebase.googleapis.com/v1beta1/projects/'+project+'/webApps/1:245108748549:web:1d680fe2a5205d4026476c/config');
if(config.projectId!==project || !config.apiKey)throw Error('Unexpected Firebase config');
const files={},buffers=new Map();
function add(path,content){
  const data=gzipSync(content),hash=createHash('sha256').update(data).digest('hex');
  files['/'+path]=hash;buffers.set(hash,data);
}
for(const path of ['theme.css','library.js','cloud.js','fonts/roboto.woff2','fonts/LICENSE'])add(path,readFileSync(path));
add('firebase-config.json',JSON.stringify(config));
for(const path of ['index.html','movies.html','hidden.html','hidden-movies.html']){
  const html=read(path);
  if(!html.includes('src="cloud.js"'))throw Error('Unexpected template without Firestore loader');
  add(path,html);
}
const hosting='https://firebasehosting.googleapis.com/v1beta1/';
const site='sites/'+project;
const version=await api(hosting+site+'/versions','POST',{config:{headers:[{glob:'**',headers:{'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}}]}});
const upload=await api(hosting+version.name+':populateFiles','POST',{files});
if(upload.uploadRequiredHashes?.length && new URL(upload.uploadUrl).origin!=='https://upload-firebasehosting.googleapis.com')throw Error('Unexpected upload host');
await Promise.all((upload.uploadRequiredHashes||[]).map(hash=>api(upload.uploadUrl+'/'+hash,'POST',buffers.get(hash))));
await api(hosting+version.name+'?updateMask=status','PATCH',{status:'FINALIZED'});
const result=await api(hosting+site+'/releases?versionName='+version.name,'POST',{message:process.env.GITHUB_SHA || 'Local deployment'});
console.log(result.name);

// Run with Node 24. No connection to customer records or external services.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
const read = name => readFileSync(new URL('../src/'+name, import.meta.url),'utf8');
const loadModule = source => import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(source)).toString('base64'));
const policy = read('lib/educationPolicy.ts');
const api = await loadModule(policy);
test('safe article URL and JSON embedding',()=>{
  assert.equal(api.articleUrl('a/b'),'https://cipherstracers.com/blog/a%2Fb');
  assert.equal(api.jsonForScript('<tag>').includes('<'),false);
  assert.equal(JSON.parse(api.jsonForScript('<tag>')),'<tag>');
});
test('published articles only, unknown article 404, fetch failures propagate', async()=>{
  const code = read('pages/blog/[slug].tsx').split('export const getServerSideProps')[1];
  const mod = await loadModule('let error=null; export function fail(){error=new Error("offline")} const supabase={from(){return this},select(){return this}, eq(key,value){if(key==="status" && value!=="published")throw Error("status");return this},maybeSingle(){return {data:null,error}}};export const getServerSideProps'+code);
  const check = () => mod.getServerSideProps({params:{slug:'unknown'},res:{setHeader(){}}});
  assert.deepEqual(await check(),{notFound:true});
  mod.fail();
  await assert.rejects(check,/offline/);
});
test('map paginates, deduplicates, rejects invalid slugs and respects review holds',async()=>{
  const code=read('pages/sitemap.xml.tsx').replace(/^import .*$/gm,'');
  const mock = `const scamTypes=[{slug:"example"}];
    const rows=[...Array.from({length:500},(_,i)=>({slug:"test-"+i})),{slug:"second-page"},{slug:"second-page"},{slug:"bad/path"},{slug:"coinbase-scam-investigation-recovery-guide"}];
    const supabase={from(){return this},select(){return this},eq(){return this},order(){return this},range(a,b){return {data:rows.slice(a,b+1)}}};`;
  const mod=await loadModule(policy+'\n'+mock+'\n'+code);
  let xml='';
  await mod.getServerSideProps({res:{setHeader(){},write(s){xml+=s},end(){}}});
  assert.equal((xml.match(/second-page/g)||[]).length,1);
  assert.doesNotMatch(xml,/bad.path|coinbase-scam|\/reviews|\/admin|track-case/);
  assert.match(xml,/test-499/);
});

test('metadata reader uses valid public records and rejects obsolete claims or failed reads',async()=>{
  const mock = `let row;
    export const set = value => row=value;
    const supabase={from(){return this},select(){return this},eq(){return this},maybeSingle(){
      if(row==="offline") throw Error("offline");
      return {data:row};
    }};`;
  const mod=await loadModule(mock+read('lib/safetyMetadata.ts').replace(/^import .*$/gm,''));
  mod.set({seo_title:'Safety',seo_description:'Direct reporting'});
  assert.deepEqual(await mod.readSafetyMeta('about'),{title:'Safety',description:'Direct reporting'});
  for (const value of [null,'offline',{seo_title:'A Mastercard Company',seo_description:'Old record'}]) {
    mod.set(value);
    assert.match((await mod.readSafetyMeta('about')).title,/transaction record/);
  }
});

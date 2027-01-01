const fs = require('fs'), ts = require('typescript'), assert = require('node:assert/strict');
const binary = require('@sparticuz/chromium');
const {chromium} = require('playwright-core');
const api = {};
new Function('exports',ts.transpileModule(fs.readFileSync('src/lib/articleRepairs.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText)(api);
(async()=>{
 const browser=await chromium.launch({args:binary.args,executablePath:await binary.executablePath(),headless:true});
 try {
 const page=await browser.newPage();
 const css=fs.readdirSync('.next/static/css').filter(f=>f.endsWith('.css')).map(f=>fs.readFileSync('.next/static/css/'+f,'utf8')).join('\n');
 for(const r of api.repairs){
 const card={slug:r.slug,title:r.title,updated_at:r.stamp};
 assert.equal(api.restoreArticle(card).seo_description,r.seo_description);
 assert.equal(api.restoreArticle({...card,updated_at:'later'}).seo_description,undefined);
 const post={...card,content:r.original,status:'published'};
 assert.equal(api.restoreArticle({...post,content:'new'}).content,'new');
 assert.equal(api.restoreArticle({...post,status:'draft'}).content,r.original);
 const body=api.restoreArticle(post).content;
 assert(!body.includes('...'));
 for(const width of [375,1440]){
 await page.setViewportSize({width,height:850});
 await page.setContent('<!doctype html><style>'+css+'</style><article class="blog-content prose prose-slate max-w-none">'+body+'</article>');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelectorAll('h2[id]').length===5 && [...document.links].length===4 && [...document.links].every(a=>a.innerText.trim() && a.getClientRects().length)));
 }
 console.log('PASS 375/1440',r.slug);
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
// Run after next build using isolated test-only Chromium and Playwright tools.
const {chromium} = require('playwright-core')
const binary = require('@sparticuz/chromium')
const fs = require('node:fs')
const dir = '.next/server/pages/scam-types/'
const css = '.next/static/css/'
const checks = JSON.parse(fs.readFileSync('src/data/consumerChecks.ts','utf8').split(' = {').at(-1).trim().replace(/;$/, '').replace(/^/, '{'))
const paths = ["/","/report-scam","/how-we-help-individuals","/services","/blog","/scam-help","/glossary","/scam-types","/resources","/guides/qr-code-scams","/faq","/about","/contact","/case-studies","/scam-types/fake-investment-platforms","/scam-types/pig-butchering-romance-baiting","/scam-types/telegram-whatsapp-social-media","/scam-types/crypto-task-job-scams","/scam-types/ai-deepfake-voice-cloning","/scam-types/wallet-drainers-seed-phrase-phishing","/scam-types/address-poisoning","/scam-types/usdt-stablecoin-fraud","/scam-types/defi-exploits-rug-pulls","/scam-types/sim-swap-account-takeover","/scam-types/recovery-scams-advance-fee","/scam-types/government-prize-inheritance","/scam-types/bank-payment-fraud","/scam-types/phishing-fake-websites","/scam-types/tech-support-fake-customer-service","/scam-types/social-media-marketplace-scams","/scam-types/job-recruitment-scams","/scam-types/business-fraud-email-compromise","/scam-types/identity-theft-synthetic-identities","/scam-types/online-shopping-delivery-scams","/scam-types/charity-rental-travel-prize-scams","/scam-types/mining-nft-airdrop-scams","/blog/ai-cryptocurrency-scams-emerging-threats-warning-signs","/blog/bitcoin-atm-caller-cash-deposit-scam","/blog/blockchain-forensics-explained","/blog/blockchain-investigation-complete-guide","/blog/can-cryptocurrency-be-traced-blockchain-forensics","/blog/can-stolen-bitcoin-be-recovered-expert-analysis","/blog/coinbase-scam-investigation-recovery-guide","/blog/crypto-wallet-draining-prevention-recovery-guide","/blog/cryptocurrency-consumer-protection-practical-guide","/blog/cryptocurrency-wallet-security-best-practices","/blog/cybersecurity-services-for-businesses-guide","/blog/digital-forensics-services-complete-guide","/blog/hardware-wallet-security-best-practices-guide","/blog/help-older-relative-after-scam","/blog/how-ai-voice-cloning-is-used-in-financial-fraud","/blog/how-to-identify-ai-deepfake-financial-fraud","/blog/how-to-recognize-cryptocurrency-recovery-scams","/blog/how-to-recover-money-from-crypto-scam","/blog/how-to-recover-stolen-crypto-complete-guide","/blog/how-to-recover-stolen-cryptocurrency-guide","/blog/how-to-spot-crypto-scams","/blog/how-to-verify-cryptocurrency-company-legitimacy","/blog/incident-response-services-emergency-guide","/blog/ledger-wallet-investigation-recovery-security-guide","/blog/metamask-security-guide-protect-wallet-hacks-scams","/blog/pig-butchering-scams-complete-guide","/blog/telegram-whatsapp-crypto-scam-awareness","/blog/trust-wallet-hacked-recovery-investigation-guide","/blog/understanding-ai-generated-financial-advertisements","/blog/usdt-stablecoin-scams-security","/blog/where-to-report-crypto-fraud-complete-guide","/blog/who-can-recover-stolen-crypto-legitimate-experts","/blog/why-blockchain-tracing-does-not-guarantee-fund-recovery"]
;(async()=>{
const browser = await chromium.launch({executablePath:await binary.executablePath(),args:binary.args,headless:true})
const results=[]
try {
for(let width of [375,1440]){
let page=await browser.newPage({viewport:{width,height:width===375?812:960},javaScriptEnabled:true})
await page.route('**/*',async r=>{let u=new URL(r.request().url()),p=u.pathname
if(u.origin!=='https://cipherstracers.com')return r.abort()
if(p.endsWith('.css'))return r.fulfill({path:css+p.split('/').pop(),contentType:'text/css'})
if(p.startsWith('/guides/check-'))return r.fulfill({path:'public'+p,contentType:'image/webp'})
if(p.startsWith('/scam-types/')&&r.request().resourceType()==='document')return r.fulfill({path:dir+p.slice(12)+'.html',contentType:'text/html'})
if(p.startsWith('/_next/static/') && p.endsWith('.js')) return r.fulfill({path:'.next/static/'+p.slice('/_next/static/'.length).replace(/%5B/gi,'[').replace(/%5D/gi,']'),contentType:'application/javascript'})
return r.abort()})
for(let [slug,d] of Object.entries(checks)){
let url='https://cipherstracers.com/scam-types/'+slug
await page.goto(url)
for(const image of await page.locator('img[src*="/guides/check-"]').all()){
  await image.scrollIntoViewIfNeeded({timeout:5000})
  await image.evaluate(el=>el.decode())
}
let r=await page.evaluate(({d,url,paths})=>{
let errors=[],ck=(b,msg)=>{if(!b)errors.push(msg)},q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
ck(document.title===d.title+' | Cipher Trace','title')
ck(q('meta[name=description]')?.content===d.description,'description')
ck(q('link[rel=canonical]')?.href===url,'canonical')
ck(!q('meta[name=robots]')?.content.includes('noindex'),'robots')
ck(q('meta[property="og:image"]')?.content==='https://cipherstracers.com'+d.blocks[0].image,'og')
ck(all('h1').length===1,'h1')
ck(document.documentElement.scrollWidth<=innerWidth,'overflow '+document.documentElement.scrollWidth)
let schema=all('script[type="application/ld+json"]').flatMap(e=>JSON.parse(e.textContent))
ck(schema.some(x=>x['@type']==='Article'&&x.url===url&&x.headline===q('h1').innerText&&x.description===d.description),'Article')
ck(schema.some(x=>x['@type']==='BreadcrumbList'&&x.itemListElement.at(-1).item===url),'breadcrumb')
for(let block of d.blocks){
let img=q('img[src="'+block.image+'"]')
ck(img?.naturalWidth===1080&&img.alt===block.alt&&img.loading==='lazy','image')
let box=img?.getBoundingClientRect()
ck(box?.width>225&&box.right<=innerWidth&&box.left>=0,'image bounds')
ck(all('h2').some(e=>e.textContent===block.heading),'heading')
for(let item of block.links)ck(all('main a').some(x=>x.getAttribute('href')===item.href&&x.textContent===item.label),'anchor '+item.label)
for(let p of block.paragraphs)ck(document.body.textContent.includes(p),'paragraph')
}
for(let a of all('main a'))if(a.origin===location.origin)ck(paths.includes(a.pathname),'missing '+a.pathname)
return errors
},{d,url,paths})
results.push([width,slug,r])
}
// A single-process test browser closes all contexts together.
}
}finally{await browser.close()}
console.log("EDUCATION_QA", JSON.stringify(results))
if(results.length!==18||results.some(row=>row[2].length))process.exitCode=1
})()

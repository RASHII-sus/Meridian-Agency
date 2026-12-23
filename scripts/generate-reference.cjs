const fs=require('fs'),path=require('path'),templates=path.join(__dirname,'../reference/templates'),output=path.join(__dirname,'../generated-review');fs.mkdirSync(output,{recursive:true});const read=p=>fs.readFileSync(path.join(templates,p),'utf8'),put=(p,s)=>fs.writeFileSync(path.join(output,p),s)
const old=read('index.html'),between=(a,b)=>old.slice(old.indexOf(a),old.indexOf(b,old.indexOf(a)))
const logo='<a class="brand" href="/"><svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2.6" transform="rotate(32 20 20)"><circle cx="20" cy="20" r="17"/><ellipse cx="20" cy="20" rx="8" ry="17"/><path d="M3 20h34"/></g><circle cx="34" cy="10" r="4.5" fill="currentColor" stroke="#0a0b19" stroke-width="2"/></svg><span>Meridian</span></a>'
put('icon.svg',logo.match(/<svg.*?<\/svg>/)[0].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replaceAll('currentColor','#8472ff'))
const mail='<a href="mailto:officialrashid.biz@gmail.com">officialrashid.biz@gmail.com</a>'
const header=`<a class="skip" href="#content">Skip to content</a><header><div class="wrap bar"><a class="brand wordmark" href="/">Meridian.</a><button class="menuToggle" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav">${['Services','Research','Pricing','Guides','FAQ'].map(t=>'<a href="/#'+t.toLowerCase()+'">'+t+'</a>').join('')}</nav><a class="cta" href="/#brief">Build a brief ↗</a></div></header>`
const foot=`</main><footer><div class="wrap"><div class="bar"><a class="brand wordmark" href="/">Meridian.</a>${mail}<a href="#content">Back to top ↑</a></div><div class="bar"><span>© Meridian Leads</span><a href="/#about">About Rashid</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></div></div></footer><script src="/studio.js"></script>`
const sectors=['Web development','Local SEO','B2B SaaS'],keys=['web-development','seo','saas'],guides=['web-design-prospects','local-seo-research','saas-buying-signals'],map=fn=>sectors.map(fn).join('')

const icons=['M3 5h18v14H3z M3 9h18 M10 12l-2 2 2 2 M14 12l2 2-2 2','M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 11l2-2 2 1 2-3','M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5']
const icon=i=>'<img src="/mark-'+i+'.svg" width="30" height="30" alt="">'
const world=read('world.fragment')
const faq=`Getting started|What comes with the free sample?|I’ll review your target market first. If there’s a fit, I’ll prepare three example accounts with source links, fit notes and one sample opening question.
Getting started|What do you need from me?|Describe your offer, one market, a must-have signal and any exclusions. One example of an ideal customer helps.
Getting started|Can we discuss the brief on a call?|Choose Request a discovery call and suggest a time in your time zone. I’ll confirm availability by email.
Getting started|Can you research another niche?|Choose Other in the brief and explain who you sell to. I’ll check whether the evidence is available before quoting.
Research|What counts as an account?|One business matching the agreed criteria. We decide up front whether branches or subsidiaries count separately.
Research|How do you check relevance?|I compare each company against the brief and link the page that supports the observation. Questions for outreach are labelled separately.
Research|Are the sample businesses your clients?|No. They illustrate the method. A public signal alone tells us little about budget or willingness to buy.
Research|Do you verify email addresses?|The standard package covers companies. We can agree on contact research separately. I flag unconfirmed details and never promise delivery.
Research|Can you exclude existing customers?|Yes. Once we agree on a project, we can arrange a domain-only exclusion list. Keep private CRM exports out of the form.
Research|Can I export the examples?|Select individual accounts across collections and download your picks as CSV. Your selection clears when you reload. Only examples you add to a submitted brief are shared.
Pricing|How much does each account cost?|Both fixed pilots work out to $5 per account in USD. Monthly batches are quoted separately.
Pricing|When do I pay?|Submitting a brief is free. We agree on scope, timing and payment terms in writing before paid work begins.
Pricing|What if an account misses the brief?|Send the row and the criterion it misses. We’ll check it against the agreed scope and resolve corrections under the project terms.
Delivery|How quickly can I get a list?|Timing depends on the market and how specific the criteria are. I confirm a delivery date after reviewing the brief.
Delivery|Can I use the file in my CRM?|Yes. Tell me your column names before work begins so we can agree on the spreadsheet layout.
Delivery|Do you send the outreach?|The standard service ends with research and opening questions. You control who receives a message and when.
Delivery|Do you guarantee appointments?|No. Meetings depend on your offer, timing and follow-up. Review the sample before deciding whether to pay.
Delivery|Can we work together every month?|Yes. We can agree on a batch size, delivery schedule and exclusions, then use your feedback to refine the next batch.`.split('\n').map(s=>s.split('|'))
let home=`<main id="content"><section class="hero"><div class="wrap duo"><div class="intro"><small><i></i>Independent B2B research</small><h1>Better leads.<br><em>Sharper pitch.</em></h1><p>I research companies for web agencies, SEO teams and SaaS founders. Each pick includes a source, a reason to reach out and a question to open with.</p><div class="actions"><a class="cta" href="#brief">Get 3 free samples ↗</a><a href="#research">Explore 60 accounts ↓</a></div><div class="author">Research by Rashid</div></div>${world}
<div class="wrap strip">${map((t,i)=>`<a href="/${keys[i]}.html">${icon(i)}${t}<span aria-hidden="true">↗</span></a>`)}</div></section>
${read("labs.fragment")}
<section class="wash" id="research"><div class="wrap pad"><small>Research library</small><h2>Build your own shortlist.</h2><p>Select companies across markets, then download a CSV or use your picks to start a brief. Your selection lasts until you reload.</p>
<div class="tools"><div class="tabs"><button>UK hotels</button><button>Australian clinics</button><button>US SaaS</button></div><input type="search" id="find" aria-label="Search accounts" placeholder="Search this collection"><select id="sort" aria-label="Order accounts"><option>Original order</option><option>Company A–Z</option></select></div>
<div class="selection" hidden><strong id="pickCount" role="status"></strong><button id="makeBrief">Build a brief →</button></div><div class="table"><div class="record head"><span>Company</span><span>Public signal</span><span>What to investigate</span><span>Evidence</span></div><div id="rows" role="list"></div><div class="tools"><span id="range" aria-live="polite"></span><button id="prev">← Previous</button><button id="next">Next →</button></div></div>
<div class="tools"><button id="reviewPicks" aria-pressed="false">Show picks</button><button id="picks" disabled>Download picks (0)</button><button id="clearPicks" hidden>Clear picks</button><button id="sheet">Export collection ↓</button><a href="#brief" id="adapt">Use this brief ↗</a></div><p class="fine">Illustrative examples only. These companies are not presented as clients or confirmed buyers.</p></div></section>
${read("process.fragment")}
<section class="dark" id="pricing"><div class="wrap pad">
<small>Pricing</small><h2>Start with one market.</h2>
<div class="grid">${['Sample','Pilot','Monthly'].map((t,i)=>`
<article>
<h3>${i===2?"Custom monthly":t}</h3>
<div class="amount"><strong id="price${i}" aria-live="polite">${['Free','$75','Custom'][i]}</strong>${i===1?'<span>USD</span>':''}</div>
<div class="volume">${i===1?'<select aria-label="Pilot size" id="sizeChoice"><option value="15">15 accounts</option><option value="40">40 accounts</option></select>':['3 example accounts','','Recurring batches'][i]}</div>
<p>${['Check the fit before you commit.','Get a focused list at $5 per account.','Refine your targeting after each batch.'][i]}</p>
<ul>${[['Source links and fit notes','One example opening question'],['Public sources and fit notes','Agreed targeting and exclusions','An opening question per account','Spreadsheet delivery'],['Everything in Pilot','Flexible monthly volume','Scheduled deliveries','Exclusions across batches','Custom CRM column mapping','Targeting review after each batch']][i].map(item=>'<li>'+item+'</li>').join('')}</ul>
<a class="cta" href="#brief" data-size="15" data-plan="${t}">${['Request samples','Discuss pilot','Get a quote'][i]} <span aria-hidden="true">↗</span></a>
</article>`).join('')}</div></div></section>`
home+=`<section id="guides" class="wrap pad"><small id="notes">Field guides</small><h2>Research you can repeat.</h2>${map((t,i)=>`<a class="guide" href="/${guides[i]}.html"><small>${t}</small><h3>${['Review a hotel booking journey','Compare two clinic locations','Read a hiring signal'][i]}</h3><span>↗</span></a>`)}</section>
<section id="faq" class="wash"><div class="wrap pad split"><div><small>FAQ</small><h2>Questions?</h2><input type="search" id="filter" placeholder="Search questions" aria-label="Search frequently asked questions"><div class="tools"><select id="topic" aria-label="FAQ category"><option>All topics</option>${[...new Set(faq.map(a=>a[0]))].map(t=>'<option>'+t+'</option>').join('')}</select><button id="expand">Expand all</button></div><p role="status" id="count"></p></div><div>${faq.map(([t,q,a])=>`<details data-topic="${t}"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<section class="dark" id="brief"><div class="wrap pad duo"><div><small>Start a brief</small><h2>Who do you want to reach?</h2><p>Tell me what you sell and what makes a good match. I’ll reply by email to confirm the next step.</p>${mail}</div><div class="panel">${between('<form','</section></div></section></main>').replace(/<label>Preferred language.*?<\/label>/,'')}</section></div></div></section>`
const clean=s=>s.replace(/ in English or Urdu/gi,'').replace(/<link[^>]+stylesheet[^>]*>/g,'').replace(/<\/head>.*$/s,'').replace(/<html lang="en">\s*(<head>)?/,'<html lang="en"><head>')
const wordmark='<a class="brand wordmark" href="/">Meridian.</a>'
const start=s=>clean(s)+'<link rel="stylesheet" href="/studio.css"></head><body>'+header
for(const file of fs.readdirSync(templates).filter(p=>p.endsWith('.html')&&p!=='index.html')){
if(file==='404.html'){put(file,'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page missing | Meridian</title><link rel="stylesheet" href="/studio.css"></head><body>'+header+'<main id="content" class="wrap pad"><small>404</small><h1>Page missing.</h1><a href="/">Return home ↗</a>'+foot+'</body></html>');continue}
const s=read(file),title=s.match(/<h1>(.*?)<\/h1>/)[1],slug=file.slice(0,-5),n=keys.indexOf(slug),g=guides.indexOf(slug),k=Math.max(n,g),toc=[]
if(n>=0){
 const rows=JSON.parse(read('research.js').split('const data=')[1].split(',$=')[0]).slice(n*20,n*20+3)
 put(file,start(s.split('<header')[0])+require('../reference/templates/services.cjs')(n,slug,guides[n],rows,read('labs.fragment').match(/<article[^]*?<\/article>/g)[n].replace(/<a href="\/[^"]+.html">[^<]+<\/a>/,'').replace('href="#brief"', 'href="/?service='+slug+'&amp;utm_source=demo-'+slug+'#brief"'))+foot+'<script src="/labs.js"></script><script src="/service.js"></script></body></html>')
 continue
}
let copy=s.replace("brief and preferred language","brief").split('</h1>')[1].split('</main>')[0].replace(/<h2>(.*?)<\/h2>/g,(_,t)=>{toc.push(t);return '<h2 id="part'+toc.length+'">'+t+'</h2>'}).replace(/ in English or Urdu/gi,'')
put(file,start(s.split('<header')[0])+`<main id="content"><section class="dark"><div class="wrap pageTitle"><div><small><a href="/">Meridian</a> / ${n>=0?'Services':g>=0?'Field guides':'Policies'}</small><h1>${title}</h1></div>${k>=0?'<img alt="" src="/service-'+k+'.svg">':''}</div></section><div class="wrap pad split reading"><aside><strong>${title}</strong>${n>=0?'<a href="/?project='+keys[n]+'#about">Explore a sample project ↗</a>':''}<small>On this page</small>${toc.map((t,i)=>'<a href="#part'+(i+1)+'">'+t+'</a>').join('')}<button id="share">Copy page link</button></aside><article class="copy">${copy}${g>=0?'<div class="guideBrief"><h2>Try this in your market</h2><p>Request three sample accounts with source links and one example question. Review the fit before choosing a paid pilot.</p><a class="cta" href="/?service='+keys[g]+'&amp;utm_source=guide-'+keys[g]+'#brief">Adapt this example ↗</a></div>':''}${k>=0?'<div class="related"><small>Next read</small><a href="/'+(n>=0?guides[k]:keys[k])+'.html">'+sectors[k]+(n>=0?' guide':' services')+' ↗</a></div>':''}</article></div>`+foot+'</body></html>')
}
let j=read('research.js').split('let example=')[0].replace(/const menuButton[^]*?const niches=/,'const niches=').replace("$('.sample').onclick=()=>collection(example);",'').replace('const rows=',"if($('#sort').selectedIndex)results.sort((a,b)=>a[1].localeCompare(b[1]));const rows=")
j=j.replace('const picks=new Set();',`const picks=new Set();
let reviewing=false;
function setReview(on){
 reviewing=on;
 $('#reviewPicks').textContent=on?'Back to collection':'Show picks';
 $('#reviewPicks').setAttribute('aria-pressed',on);
 $('#sheet').hidden=$('#adapt').hidden=on;
 $('#find').placeholder=on?'Search all picks':'Search this collection';
 $('#find').value='';start=0;show();
}
$('#reviewPicks').onclick=()=>setReview(!reviewing);
`).replace('const results=data.slice(group*20,group*20+20)','const results=(reviewing?data.filter(row=>picks.has(row[1])):data.slice(group*20,group*20+20))').replace('const rows=',"start=Math.min(start,Math.max(0,Math.floor((results.length-1)/5)*5));const rows=").replace('String(n===group)','String(!reviewing&&n===group)').replace('function collection(n){group=n;', 'function collection(n){group=n;if(reviewing){setReview(false);return}').replace("reflect()};","reflect();if(reviewing)show()};").replace('No accounts matched. Try a shorter search or choose another collection.',"No matches. Check the search or select accounts in a collection.")
j=j.replace('function reflect(){', 'function reflect(){document.querySelector(".selection").hidden=!picks.size;document.getElementById("pickCount").textContent=picks.size+(picks.size===1?" account":" accounts")+" selected";')
put('library.js',j+'\n'+read('world.js')+"\n$('#sort').onchange=()=>{start=0;show()};")
put('studio.css',read('main.css').match(/@font-face[^}]+}/)[0]+'\n'+read('style.css')+'\n'+read('motion.css')+'\n'+read('world.css')+'\n'+read('pricing.css')+'\n'+read('finish.css')+'\n'+read('process.css')+'\n'+read('services.css')+'\n'+read('labs.css')+'\n'+read('refine.css'))
home+=read("selection.fragment")
const landingHeader=header.replace(wordmark,'<a class="brand wordmark" href="#content">Meridian.</a>').replace('<nav id="nav">','<nav id="nav"><a href="#content">Home</a>').replace('>Research</a>','>Sample work</a><a href="#about">How it works</a>').replace('Start a brief','Build a brief')

put('index.html',start(old.split('<a href="#research" class="skip">')[0]).replace(header,landingHeader).replace('<body>','<body class="landing">')+home+foot+'<script src="/library.js"></script><script src="/earth.js"></script><script src="/labs.js"></script><script src="/globe.js"></script><script src="/walk.js"></script><script src="/inquiry.js"></script></body></html>')


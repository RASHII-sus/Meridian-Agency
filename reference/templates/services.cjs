module.exports=function service(i,key,guide,rows,demo){
 const [headline,accent,intro,market,checks,labels,questions,faq]=[
 ['Find hotels worth','a redesign pitch.','I trace the path from a hotel’s direct booking offer to checkout, so your first message can focus on one specific guest decision.','Independent hotels in London',
 [['Find the offer','Start with a hotel’s own rates or benefits page. Exclude chains and listings that only appear on travel directories.'],['Trace the booking path','Compare the offer with the room selector. Check what happens when a guest changes dates or moves to a booking engine.'],['Separate friction from preference','A third-party checkout can be intentional. Ask the team how they measure the handoff before proposing a redesign.']],
 ['The Rathbone','Central Park','The Academy'],
 ['Where do mobile guests first see the advantage of booking directly?','When a guest changes dates, how do they know their chosen benefit still applies?','Which room options make the included benefits easiest to compare before checkout?'],
 ['Can you identify lost bookings?','Public pages show the steps a guest can take. Measuring lost bookings would require the hotel’s own analytics.']],
 ['Find clinics with','a local search opportunity.','I compare treatment pages, location details and booking routes to help you start a useful conversation with a practice owner.','Dental implant clinics in Sydney',
 [['Define the search area','Choose the treatment and suburbs you serve. Exclude providers outside the area and directory pages with no clinic source.'],['Match treatment to location','Follow the route from a service page to a branch. Record where the clinic confirms treatment availability.'],['Check the patient’s next step','Compare the booking and referral paths. A referral-only practice may deliberately handle enquiries differently.']],
 ['Sydney Implant Institute','Care Implants','Sydney Perio'],
 ['How does a patient arriving on the treatment page choose the Sydney location?','How do you guide someone researching a specialist toward a first consultation?','Where can a referring dentist find the right implant referral instructions?'],
 ['Does this include ranking data?','The standard list covers public pages and local relevance. It makes no claims about rankings, traffic or patient enquiries.']],
 ['Find software teams','whose workflows fit your product.','I connect your product to a specific task inside a target company. You get evidence to check and a question that tests the fit.','US software teams with onboarding workflows',
 [['Start with a task','Define the workflow your software improves and who owns it. A job title alone is too broad to qualify an account.'],['Check the source','Use company pages and current roles to look for the responsibility. Exclude closed roles from hiring-based briefs.'],['Test the hypothesis','Separate what the company sells from the internal tools it might need. Confirm the workflow before pitching your product.']],
 ['Marble','Auctor','Ryvn'],
 ['How do you train kitchen teams to use the inventory workflow during a busy service?','Which parts of your implementation playbook change most from customer to customer?','How do developers practise a first deployment before working in a live environment?'],
 ['Does a hiring signal mean a company is ready to buy?','No. A role can point to a responsibility worth exploring. I flag uncertainty and leave budget and purchase timing open.']]
 ][i]
 const names=['Web development','Local SEO','B2B SaaS']
 const brief='/?service='+key+'&amp;utm_source=service-'+key
 const esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
 return `<main id="content" class="servicePage">
 <section class="dark serviceHero"><div class="wrap pageTitle"><div><small><a href="/#services">Services</a> / ${names[i]}</small><h1>${headline} <em>${accent}</em></h1><p>${intro}</p><div class="actions"><a class="cta" href="${brief}#brief">Get 3 free samples ↗</a><a href="#examples">View examples ↓</a></div></div><img src="/service-${i}.svg" alt=""></div></section>
 <div class="wrap serviceLayout">
 <aside><small>On this page</small><a href="#interactive">Interactive demo</a><a href="#examples">Example accounts</a><a href="#method">How I qualify a lead</a><a href="#scope">Choose a package</a><a href="/?project=${key}#about">Explore a sample project ↗</a><button id="share">Copy page link</button></aside>
 <div class="serviceContent">
 <section id="interactive" class="labStack">${demo}</section><section id="examples"><small>Research preview</small><h2>${market}</h2><p>Choose a company to compare the source, the research task and a possible opening question.</p>
 <div class="accountBook"><div class="accountChoices" role="group" aria-label="Example accounts">${labels.map((l,j)=>`<button aria-pressed="${j===0}" aria-controls="account${j}">${l}</button>`).join('')}</div>
 ${rows.map(([url,name,fact,review],j)=>`<article id="account${j}" ${j?'hidden':''}><div class="accountTop"><strong>${esc(name)}</strong><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${i===2?'YC directory':'View source'} ↗</a></div><dl><dt>Published signal</dt><dd>${esc(fact)}</dd><dt>What to investigate</dt><dd>${esc(review)}</dd></dl><div class="opening"><small>Opening question</small><blockquote>${questions[j]}</blockquote><button class="copyAsk">Copy question</button></div></article>`).join('')}</div>
 <p class="disclaimer">Public research examples only. These companies are not presented as clients or confirmed buyers.</p><a href="/?collection=${key}#research">Explore all 20 accounts →</a></section>
 <section id="method"><small>Research criteria</small><h2>How I qualify a lead</h2>${checks.map(([t,p],j)=>`<details ${j?'':'open'}><summary>${t}</summary><p>${p}</p></details>`).join('')}<details><summary>${faq[0]}</summary><p>${faq[1]}</p></details><a class="fieldLink" href="/${guide}.html">Read the field guide ↗</a></section>
 <section id="scope"><small>Delivery &amp; pricing</small><h2>Choose your first batch</h2><p>We’ll review three free examples before you commit. A paid pilot includes fit notes, public sources, contact verification status and an opening question per company in a spreadsheet. Outreach is separate.</p>
 <div class="quoteBox"><div class="sizes" role="group" aria-label="Pilot size"><button aria-pressed="true" data-size="15">15 accounts</button><button aria-pressed="false" data-size="40">40 accounts</button></div>
 <strong aria-live="polite" id="quotePrice">$75 USD</strong><p>One-time pilot · $5 per account</p><a class="cta" id="pilotLink" href="${brief}&amp;pilot=15#brief">Discuss this pilot ↗</a></div>
 <p>Need a recurring list? <a href="/#pricing">Compare all packages →</a></p></section></div></div>`
}


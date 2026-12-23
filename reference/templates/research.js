
const data=[["https://www.rathbonehotel.co.uk/the-rathbone-rate/","rathbonehotel.co.uk","London · Direct-only rate","Compare direct rate against standard checkout"],["https://centralparkcollection.co.uk/offers/book-direct-benefits/","centralparkcollection.co.uk","London · Choice of booking benefit","Check benefit choice survives date changes"],["https://www.theacademyhotel.co.uk/pages/accommodation.html","theacademyhotel.co.uk","London · Accommodation benefits","Test room-to-rate navigation"],["https://www.theclermont.co.uk/book-direct-benefits/","theclermont.co.uk","London · Ticket incentive","Trace ticket eligibility to checkout"],["https://www.landmarklondon.co.uk/why-book-direct/","landmarklondon.co.uk","London · Membership prompt","Compare member and guest journeys"],["https://www.mandeville.co.uk/offers/book-direct/51-10/","mandeville.co.uk","London · Direct offer","Check offer deep links"],["https://www.oliverplazahotel.co.uk/","oliverplazahotel.co.uk","London · Homepage promotion","Test mobile availability picker"],["https://www.middletonsyork.co.uk/rooms-suites/bedrooms","middletonsyork.co.uk","York · Room selection","Measure clicks from bedroom to booking"],["https://www.hotelclementine.co.uk/offers/","hotelclementine.co.uk","York · Offer page","Check promotion expiry messaging"],["https://www.yorkminsterhotel.co.uk/","yorkminsterhotel.co.uk","York · Parking incentive","Review parking terms on mobile"],["https://www.judgeslodgingyork.co.uk/?page_id=1274","judgeslodgingyork.co.uk","York · Exclusive rates","Check rate labels across devices"],["https://www.marketstreethotel.co.uk/","marketstreethotel.co.uk","Edinburgh · Booking perks","Compare incentives on room cards"],["https://www.haymarket-hotel.co.uk/offers/book-direct-benefits","haymarket-hotel.co.uk","Edinburgh · Benefit landing page","Audit path back to date selection"],["https://scotsmanhotel.co.uk/","scotsmanhotel.co.uk","Edinburgh · Online booking","Test return from external booking engine"],["https://themurrayfieldhotel.co.uk/","themurrayfieldhotel.co.uk","Edinburgh · Reasons to book","Check CTA placement after benefits"],["https://www.placehotels.co.uk/the-place","placehotels.co.uk","Edinburgh · Discount offer","Verify discount in price summary"],["https://parliamenthouse-hotel.co.uk/","parliamenthouse-hotel.co.uk","Edinburgh · Best rate message","Check rate comparison visibility"],["https://haringtonshotel.co.uk/","haringtonshotel.co.uk","Bath · Breakfast incentive","Test breakfast inclusion in confirmation"],["https://www.themidlandhotel.co.uk/rooms","themidlandhotel.co.uk","Manchester · Dining discount","Review dining terms before payment"],["https://www.fortysevenmanchester.co.uk/","fortysevenmanchester.co.uk","Manchester · Rate guarantee","Check guarantee wording across rates"],["https://sydneyimplantinstitute.com.au/locations/nsw/sydney/","sydneyimplantinstitute.com.au","Sydney · Implant location page","Check Sydney CBD location links"],["https://careimplants.com.au/","careimplants.com.au","Sydney · Implant specialist positioning","Compare specialist and consultation queries"],["https://sydneyperio.com.au/","sydneyperio.com.au","Sydney · Implant periodontics practice","Map referral search intent"],["https://dbimplantcentre.com.au/sydney-location/","dbimplantcentre.com.au","Sydney · Implant clinic page","Audit local business details"],["https://fixedteethaustralia.com.au/clinic-location/sydney/","fixedteethaustralia.com.au","Sydney · Implant full-mouth service","Check clinic vs treatment canonical URLs"],["https://www.macquariestreetdental.com.au/dental-implants","macquariestreetdental.com.au","Sydney · Implant service page","Review local service title"],["https://aboutsmiles.com.au/services/dental-implants/","aboutsmiles.com.au","Sydney · Implant multi-clinic service","Map branches to service pages"],["https://sydneyimplantstudio.com.au/","sydneyimplantstudio.com.au","Sydney · Implant multiple teeth topic","Check single vs multiple intent"],["https://sydneylifelongdental.com.au/dental-implants/","sydneylifelongdental.com.au","Sydney · Implant dentistry page","Review clinician profile links"],["https://www.sdai.com.au/","sdai.com.au","Sydney · Implant CBD clinic","Compare CBD and city search results"],["https://accentdental.com.au/dental-implants","accentdental.com.au","Perth · Implant single and multiple options","Check topic overlap"],["https://www.miadentalcentre.com.au/dental-implant-cost-perth/","miadentalcentre.com.au","Perth · Implant pricing guide","Review price page freshness"],["https://dentalosogentle.com.au/services/dental-implants/","dentalosogentle.com.au","Perth · Implant two locations","Inspect branch navigation"],["https://perthprimedental.com.au/","perthprimedental.com.au","Perth · Implant general services","Compare homepage and service intent"],["https://www.belmontdental.com.au/dental-implants-perth/","belmontdental.com.au","Perth · Implant price page","Check local price snippets"],["https://www.bentleyplazadental.com.au/dental-implants-perth-cost","bentleyplazadental.com.au","Perth · Implant cost and options","Review cost FAQ structure"],["https://www.perthdentalimplantcentre.com.au/","perthdentalimplantcentre.com.au","Perth · Implant Applecross clinic","Compare suburb and Perth terms"],["https://www.perthcitydental.com.au/service/dental-implants/","perthcitydental.com.au","Perth · Implant service page","Check city service breadcrumbs"],["https://www.dentalimplants-perth.com.au/process","dentalimplants-perth.com.au","Perth · Implant process guide","Map process guide to consultation page"],["https://www.mindariequinnsdental.com.au/dental-implants-perth/","mindariequinnsdental.com.au","Perth · Implant price positioning","Review suburb and pricing intent"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Marble","Restaurant inventory","Kitchen workflow training"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Auctor","Software implementation","Implementation playbooks"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Ryvn","Deployment tooling","Developer onboarding labs"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","PointOne","Automated time entry","Time capture adoption"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Greenboard","Financial compliance","Reviewer onboarding"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Trayd","Construction payroll","Field team setup"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Converge","Advertising automation","Campaign handoff training"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Clearest Health","Revenue recovery","Claim review onboarding"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Concourse","Enterprise finance","Analyst enablement"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Haven","Property management","Property setup guides"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Orchid","Health records","Practice onboarding"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Tennr","Healthcare administration","Referral workflow guides"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Metal","Proprietary data","Data source setup"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Clad","Utility project billing","Project handoff training"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Hadrius","Financial compliance","Policy rollout training"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Chariot","Donor infrastructure","Partner activation"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Arpari","Treasury management","Bank connection guides"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Cinder","Content moderation","Reviewer consistency"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Coast","Product demos","Sales demo certification"],["https://www.ycombinator.com/companies/industry/saas/new-york/hiring","Stardex","Recruiting CRM","Recruiter ramp time"]],$=s=>document.querySelector(s),tabs=[...document.querySelectorAll('.tabs button')];let group=0,start=0;
const picks=new Set();
function reflect(){
 $('#picks').disabled=!picks.size;
 $('#picks').textContent='Download picks ('+picks.size+')';
 $('#clearPicks').hidden=!picks.size;
}
$('#clearPicks').onclick=()=>{picks.clear();reflect();show()};
function show(){
  tabs.forEach((t,n)=>t.setAttribute('aria-pressed',String(n===group)));
  const query=$('#find').value.trim().toLowerCase();
  const results=data.slice(group*20,group*20+20).filter(row=>row.slice(1).join(' ').toLowerCase().includes(query));
  const rows=$('#rows'); rows.replaceChildren();
  if(!results.length){const empty=document.createElement('p');empty.className='emptyResults';empty.textContent='No accounts matched. Try a shorter search or choose another collection.';rows.append(empty)}
  for(const [url,name,fact,review] of results.slice(start,start+5)){
    const record=document.createElement('div');record.className='record';record.setAttribute('role','listitem');
    for(const [tag,value] of [['b',name],['span',fact],['span',review],['a','Source ↗']]){
      const el=document.createElement(tag);el.textContent=value;
      if(tag==='a'){el.href=url;el.target='_blank';el.rel='noopener noreferrer';el.setAttribute('aria-label','Source for '+name)}
      if(tag==='b'){
        const label=document.createElement('label'), check=document.createElement('input');
        check.type='checkbox';check.checked=picks.has(name);
        check.onchange=()=>{check.checked?picks.add(name):picks.delete(name);reflect()};
        label.append(check,el);record.append(label);
      }else record.append(el);
    }
    rows.append(record);
  }
  $('#range').textContent=results.length?(start+1)+'–'+Math.min(start+5,results.length)+' of '+results.length:'No matches. Try another term.';
  $('#prev').disabled=!start;$('#next').disabled=start+5>=results.length;
}
function collection(n){group=n;start=0;$('#find').value='';show()}
$('#find').oninput=()=>{start=0;show()};
tabs.forEach((t,n)=>t.onclick=()=>collection(n));$('#next').onclick=()=>{start+=5;show()};$('#prev').onclick=()=>{start-=5;show()};$('.sample').onclick=()=>collection(example);show();
document.querySelectorAll('[data-sector]').forEach(a=>a.onclick=()=>collection(Number(a.dataset.sector)));
const menuButton=document.querySelector('.menuToggle'),menu=document.querySelector('nav');
function toggle(open){menuButton.setAttribute('aria-expanded',String(open));menu.classList.toggle('expanded',open)}
menuButton.onclick=()=>toggle(!menu.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!menuButton.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('expanded')){toggle(false);menuButton.focus()}});
const links=[...document.querySelectorAll('nav a')];addEventListener('scroll',()=>{let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<160).pop();links.forEach(a=>a.classList.toggle('active',a===active))});
const niches=[["web-development","Website redesign leads for web agencies","Web development","Independent hotels in London","Find direct booking offers. Include the offer page and a mobile booking question. Exclude chain hotels."],["seo","Local SEO prospect research for agencies","SEO","Multi-location dental clinics in Australia","Compare service information across locations. Include a source for each observation and flag any uncertainty."],["saas","B2B SaaS account research and buying signals","B2B SaaS","US software companies hiring customer success leads","Look for recent roles that mention onboarding or implementation. Include a source and likely buyer role. Exclude closed positions."]];
const selected=niches.findIndex(n=>n[0]===new URLSearchParams(location.search).get('collection'));
if(selected>=0)collection(selected);
$('#sheet').onclick=()=>downloadRows(data.slice(group*20,group*20+20),niches[group][0]);
$('#picks').onclick=()=>downloadRows(data.filter(r=>picks.has(r[1])),'shortlist');
function downloadRows(list,title){
 const header=['Source','Account','Public observation','Question to investigate'];
 const fields=[header,...list];
 const quote=v=>'"'+String(v).replace(/^[=+@-]/,m=>"'"+m).replaceAll('"','""')+'"';
 const text=fields.map(row=>row.map(quote).join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}));a.download='Meridian-'+title+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
};

let example=0;
const cards=[
 ['London · UK','The Rathbone Hotel','The hotel advertises a rate exclusively for guests who book directly.','When guests compare rooms on mobile, where do they first see the direct booking rate?'],
 ['Sydney · Australia','Sydney Implant Institute','The clinic has a dedicated Sydney location page for dental implant patients.','How do patients choose the right location when they start on a treatment page?'],
 ['New York · US','Marble','A Y Combinator listing describes inventory software for restaurants.','How do kitchen teams learn a new inventory workflow during a busy service?']
];
const folders=[...document.querySelectorAll('.folders button')];
function selectExample(n){
 example=n;
 const [place,account,finding,opening]=cards[n];
 folders.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===n)));
 $('#counter').textContent='0'+(n+1)+' / 03';
 $('#place').textContent=place;$('#account').textContent=account;
 $('#finding').textContent=finding;$('#opening').textContent='“'+opening+'”';
 $('#evidence').href=data[n*20][0];$('#drawing').src='/study-'+n+'.svg';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   $('.paper').animate([{opacity:.7,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:190});
}
folders.forEach((btn,i)=>btn.onclick=()=>{selectExample(i);$("#inspector").showModal()});
$('#nextExample').onclick=()=>selectExample((example+1)%cards.length);

$('#closeExample').onclick=()=>$('#inspector').close();
$('.sample').addEventListener('click',()=>$('#inspector').close());
$('#inspector').onclick=e=>{if(e.target===$('#inspector'))e.target.close()};

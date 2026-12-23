(()=>{
const form=document.querySelector('#inquiry'), fields=form.elements, status=document.querySelector('#status'), send=document.querySelector('#send');
const endpoint='https://firestore.googleapis.com/v1/projects/meridian-518118/databases/(default)/documents/inquiries';
const preview=location.hostname==='127.0.0.1'||location.hostname==='localhost';
const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
const receipt=document.querySelector('#receipt');
const params=new URLSearchParams(location.search);
let busy=false,previous='',id='',template;
const pack=()=>fields.kind.value==='Pilot'?fields.size.value:'';
function update(){
 const kind=fields.kind.value,call=kind==='Call';
 $('#when').hidden=!call;$('#package').hidden=kind!=='Pilot';$('#volumeRow').hidden=kind!=='Monthly';
 fields.criteria.maxLength=kind==='Monthly'?560:600; // leaves room for the monthly volume line
 fields.slot.required=call;
 if(!call){fields.slot.value='';fields.slot.setCustomValidity('')}
 $('#zone').textContent=zone.replaceAll('_',' ')+' · I’ll confirm availability by email.';
 $('#formTitle').textContent=fields.kind.selectedOptions[0].text;
 $('#estimate').textContent={
  Sample:'Three accounts matched to your market, free.',
  Pilot:pack()==='40'?'40 accounts · $200 USD. Scope and delivery date confirmed before payment.':'15 accounts · $75 USD. Scope and delivery date confirmed before payment.',
  Monthly:{20:'$95 USD a month, $4.75 per account.',50:'$225 USD a month, $4.50 per account.',100:'$400 USD a month, $4.00 per account.','over-100':'I’ll reply with a price for your volume.'}[fields.volume.value]||'20 accounts for $95, 50 for $225 or 100 for $400 a month, in USD.',
  Call:'This proposes a time. You’ll receive a reply before anything is booked.'
 }[kind];
 send.textContent=(preview?'Test · ':'')+({Sample:'Get 3 free accounts',Pilot:'Request this pack',Monthly:'Request this plan',Call:'Request a call'})[kind]+' ↗';
 send.disabled=busy;
}
function step(second,focus=true){
 $('#stepOne').hidden=second;
 $('#stepTwo').hidden=!second;
 $('#stepText').textContent=second?'02 / 02':'01 / 02';
 form.classList.toggle('finalStep',second);
 update();
 if(second){
   $('#formTitle').textContent='How can I reach you?';
   const v=values();
   $('#recap').textContent=[v.kind,v.packageSize&&v.packageSize+' accounts',v.service,v.market,v.time].filter(Boolean).join(' · ')+'\n'+v.criteria;
 }
 if(focus)$('#formTitle').focus();
}
function advance(){
 const v=values();
 fields.market.setCustomValidity(v.market?'':'Enter your target market.');
 fields.criteria.setCustomValidity(fields.criteria.value.trim().length<4?'Describe the accounts you need.':v.criteria.length>600?'Shorten this to 560 characters.':'');
 fields.slot.setCustomValidity(v.kind==='Call'&&!(Date.parse(fields.slot.value)>Date.now())?'Choose a time in the future.':'');
 for(const input of $('#stepOne').querySelectorAll('input,textarea,select'))if(!input.reportValidity())return;
 step(true);
}
form.noValidate=true;
form.addEventListener('input',e=>e.target.setCustomValidity?.(''));
$('#advance').onclick=advance;
$('#backStep').onclick=()=>step(false);
function choose(kind,size){
 if(busy)return;
 receipt.hidden=true;form.hidden=false;
 fields.kind.value=kind;
 if(size)fields.size.value=size;step(false,false);
 update();
}
function adapt(n){
 if(!n||busy)return;
 choose('Sample');
 for(const [key,i] of [['market',3],['criteria',4]]){
   if(!fields[key].value.trim()||fields[key].value===template?.[i])fields[key].value=n[i];
 }
 fields.service.value=n[2];template=n;fields.criteria.dispatchEvent(new Event('input',{bubbles:true}));
}
fields.kind.onchange=fields.size.onchange=fields.volume.onchange=update;
fields.slot.oninput=()=>fields.slot.setCustomValidity('');
document.querySelectorAll('[data-plan],a[href="#brief"].cta').forEach(a=>a.onclick=()=>choose(a.dataset.plan||'Sample',a.dataset.size));
const dialog=$('#references'), refList=$('#refList'), apply=$('#applyRefs')
function draftWithReferences(){
 const selected=[...refList.querySelectorAll('input:checked')].map(box=>Number(box.value))
 const segments=[...new Set(selected.map(i=>Math.floor(i/20)))]
 const niche=segments.length===1?niches[segments[0]]:null
 const market=fields.market.value.trim()||segments.map(i=>['UK hotels','Australian dental clinics','US SaaS companies'][i]).join(', ')
 const criteria=fields.criteria.value.trim()
 const names=selected.map(i=>data[i][1]).filter(name=>!criteria.includes(name))
 const extra=names.length?'Find companies similar to '+names.join(', ')+'.':''
 const text=[criteria,extra].filter(Boolean).join('\n')
 const left=fields.criteria.maxLength-text.length
 $('#refPreview').textContent=text
 $('#refLimit').textContent=!selected.length?'Choose at least one company.':!names.length?'These names are already in the brief.':left<0?'Over by '+(-left)+' characters. Deselect some companies to fit.':left+' characters left. You can edit before sending.'
 apply.disabled=!names.length||left<0||busy
 return {market,text,niche,segments}
}
$('#makeBrief').onclick=()=>{
 if(busy)return
 refList.replaceChildren()
 data.forEach((row,i)=>{
  if(!picks.has(row[1]))return
  const label=document.createElement('label'),box=document.createElement('input')
  box.type='checkbox';box.value=i;box.checked=true
  label.append(box,document.createTextNode(row[1]))
  refList.append(label)
 })
 draftWithReferences()
 dialog.showModal()
 refList.scrollTop=0;dialog.scrollTop=0
}
refList.onchange=draftWithReferences
$('#dismissRefs').onclick=()=>dialog.close()
apply.onclick=()=>{
 const {market,text,niche}=draftWithReferences()
 if(apply.disabled)return
 if(!fields.market.value.trim()&&!fields.criteria.value.trim()&&fields.service.selectedIndex===0)fields.service.value=niche?.[2]||'Other'
 fields.market.value=market
 fields.criteria.value=text
 for(const field of [fields.market,fields.criteria])field.dispatchEvent(new Event('input',{bubbles:true}))
 dialog.close()
 choose(fields.kind.value)
 location.hash='brief'
 $('#brief').scrollIntoView({block:'start'})
 $('#formTitle').focus({preventScroll:true})
}

$('#hotelBrief').onclick=()=>adapt(niches[$('#projectChoice').selectedIndex]);
$('#adapt').onclick=()=>adapt(niches[group]);
receipt.querySelector('button').onclick=()=>{choose('Sample');fields.kind.focus()};
document.addEventListener('serviceChoice',e=>{
 if(!busy&&!fields.market.value.trim()&&!fields.criteria.value.trim())fields.service.value=niches[e.detail][2]
})
document.addEventListener('countryBrief',e=>{
 if(busy)return
 choose('Sample')
 if(!fields.market.value||fields.market.value===template?.[3]||confirm('Replace the target market with '+e.detail+'?')){
 fields.market.value=e.detail;fields.market.setCustomValidity('')
 if(fields.criteria.value===template?.[4])fields.criteria.value=''
 template=null
 }
})
function applyDemo(draft){
 const n=niches.find(item=>item[0]===draft.key)
 if(!n||busy||typeof draft.market!=='string'||typeof draft.criteria!=='string'||draft.market.length>120||draft.criteria.length>600)return false
 const changed=[['market',3],['criteria',4]].some(([key,i])=>fields[key].value.trim()&&fields[key].value!==template?.[i])
 if(changed&&!confirm('Replace your current market and criteria with the demo selections?'))return false
 fields.market.value='';fields.criteria.value=''
 adapt([...n.slice(0,3),draft.market,draft.criteria])
 fields.market.setCustomValidity('')
 return true
}
document.addEventListener('meridian:demo',e=>{if(!applyDemo(e.detail))e.preventDefault()})
update()
let carried=false
try{
 const draft=JSON.parse(sessionStorage.getItem('meridian-demo')||'null')
 sessionStorage.removeItem('meridian-demo')
 if(draft&&draft.key===params.get('service')&&draft.expires>Date.now())carried=applyDemo(draft)
}catch{}
if(!carried)adapt(niches.find(n=>n[0]===params.get('service')))

if([...fields.volume.options].some(o=>o.value===params.get('volume')))fields.volume.value=params.get('volume');
if(['15','40'].includes(params.get('pilot')))choose('Pilot',params.get('pilot'));
else if(params.get('plan')==='monthly')choose('Monthly');
else if(params.get('plan')==='call')choose('Call');
function values(){
 const v=Object.fromEntries(['name','email','company','kind','market','criteria','service'].map(k=>[k,fields.namedItem(k).value.trim()]));
 v.language="English";
 v.email=v.email.toLowerCase();
 v.time=v.kind==='Call'&&fields.slot.value?new Date(fields.slot.value).toISOString()+' '+zone:'';
 v.packageSize=pack();
 if(v.kind==='Monthly'&&fields.volume.value)v.criteria+='\nEach month: '+fields.volume.selectedOptions[0].textContent;
 v.source=('firebase-'+(params.get('utm_source')||'direct')).replace(/[^a-z0-9_-]/ig,'').slice(0,40);
 return v
}
function brief(){
 const v=values();return ['Meridian research brief',v.kind+(v.packageSize?' · '+v.packageSize+' accounts':''),v.name,v.company,v.email,v.language,v.time,v.service,v.market,v.criteria].filter(Boolean).join('\n');
}
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(brief());status.textContent='Copied. Nothing sent.'}catch{status.textContent='Use Download brief instead.'}};
$('#download').onclick=()=>{const a=document.createElement('a');a.download='Meridian-brief.txt';a.href=URL.createObjectURL(new Blob([brief()],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);status.textContent='Brief downloaded. Nothing sent.'};
form.onsubmit=async e=>{
 e.preventDefault();if(busy||fields.fax.value)return;
 if($('#stepTwo').hidden){advance();return}
 if(!form.reportValidity())return;
 const v=values();
 if(!v.name||!v.company||!v.market||v.criteria.length<4||!/^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/.test(v.email)){status.textContent='Check your email and fill in all required fields.';return}
 if(v.kind==='Call'&&!(Date.parse(fields.slot.value)>Date.now())){
   step(false);fields.slot.setCustomValidity('Choose a time in the future.');fields.slot.reportValidity();return
 }
 if(preview&&!endpoint.startsWith('http://127.0.0.1:18887/')){status.textContent='Test inbox unavailable.';return}
 const payload=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,{stringValue:x}]));
 payload.pending={booleanValue:true};payload.consent={booleanValue:true};
 const body=JSON.stringify({fields:payload});
 if(previous!==body){previous=body;id=crypto.randomUUID()}
 busy=true;form.setAttribute('aria-busy','true');for(const f of fields)f.disabled=true;status.textContent='Sending…';
 try{
  const r=await fetch(endpoint+'?documentId='+id,{method:'POST',headers:{'Content-Type':'application/json'},body,signal:AbortSignal.timeout(18000)});
  if(!r.ok&&r.status!==409)throw Error(); // 409 means an earlier attempt with this reference was already saved
  receipt.querySelector('h3').textContent=preview?'Test inquiry saved':v.kind==='Call'?'Call requested':'Thanks, '+v.name.split(/\s+/)[0]+'.';
  receipt.querySelector('p').textContent='Reference '+id.slice(0,8).toUpperCase()+' · '+(preview?'Local demo only. No email sent.':'Rashid will reply to '+v.email+'. '+(v.kind==='Call'?'Please wait for confirmation before adding the meeting to your calendar.':'Keep the reference for any follow-up.'));
  form.reset();$('#lengthHint').textContent='Up to 600 characters';form.hidden=true;receipt.hidden=false;receipt.focus();status.textContent='Please leave out confidential data.';previous='';template=null;
 }catch{status.textContent='Delivery could not be confirmed. Keep reference '+id.slice(0,8).toUpperCase()+' and email officialrashid.biz@gmail.com if needed.'}
 finally{busy=false;form.removeAttribute('aria-busy');for(const f of fields)f.disabled=false;if(!form.hidden)step(true,false);else step(false,false)}
};
})();
document.querySelector('[name=criteria]').addEventListener('input',e=>{
 document.querySelector('#lengthHint').textContent=(e.target.maxLength-e.target.value.length)+' characters remaining';
});




(()=>{
const get=s=>document.querySelector(s),menu=get('.menuToggle'),nav=get('nav')
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
document.addEventListener('click',e=>toggle(menu.contains(e.target)&&!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
const share=get('#share')
if(share)share.onclick=async()=>{try{await navigator.clipboard.writeText(location.href);share.textContent='Link copied'}catch{share.textContent='Copy the address from your browser'}}
if(!get('#faq'))return
const filter=get('#filter'),topics=[...document.querySelectorAll('#topics button')],expand=get('#expand'),items=[...document.querySelectorAll('#faq details')]
let topic=topics[0].textContent
function update(){
 const query=filter.value.toLowerCase().trim()
 for(const d of items)d.hidden=query?!d.textContent.toLowerCase().includes(query):d.dataset.topic!==topic
 topics.forEach(b=>b.setAttribute('aria-pressed',!query&&b.textContent===topic))
 const shown=items.filter(d=>!d.hidden)
 get('#count').textContent=shown.length?'':'No matches. Try another search term.'
 expand.disabled=!shown.length
 expand.textContent=shown.every(d=>d.open)&&shown.length?'Collapse all':'Expand all'
}
filter.oninput=update
topics.forEach(b=>b.onclick=()=>{topic=b.textContent;filter.value='';update()})
items.forEach(d=>d.ontoggle=update)
expand.onclick=()=>{const open=expand.textContent==='Expand all';items.filter(d=>!d.hidden).forEach(d=>d.open=open);update()}
update()
})()

// Anchor links stop below the header, whatever its height
;(()=>{
 const header=document.querySelector('header'),fit=()=>document.documentElement.style.setProperty('--nav-height',header.offsetHeight+'px')
 new ResizeObserver(fit).observe(header) // runs once on load too, after the first layout
})()

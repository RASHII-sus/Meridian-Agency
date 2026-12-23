(()=>{
 const buttons=[...document.querySelectorAll('.accountChoices button')]
 buttons.forEach(b=>b.onclick=()=>{
  for(const item of buttons){
   item.setAttribute('aria-pressed',item===b)
   document.getElementById(item.getAttribute('aria-controls')).hidden=item!==b
  }
 })
 for(const b of document.querySelectorAll('.copyAsk'))b.onclick=async()=>{
  try{await navigator.clipboard.writeText(b.previousElementSibling.textContent);b.textContent='Copied'}
  catch{b.textContent='Select the question to copy'}
 }
 const sizes=[...document.querySelectorAll('.sizes button')]
 for(const b of sizes)b.onclick=()=>{
  sizes.forEach(s=>s.setAttribute('aria-pressed',s===b))
  const url=new URL(document.querySelector('#pilotLink').href)
  url.searchParams.set('pilot',b.dataset.size)
  document.querySelector('#pilotLink').href=url.href
  document.querySelector('#quotePrice').textContent='$'+Number(b.dataset.size)*5+' USD'
 }
})()

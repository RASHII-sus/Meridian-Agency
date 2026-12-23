(()=>{
 const sizes=[...document.querySelectorAll('.pilotSize button')],go=document.querySelector('#pilotGo')
 for(const b of sizes)b.onclick=()=>{
  sizes.forEach(s=>s.setAttribute('aria-pressed',s===b))
  document.querySelector('#pilotPrice').textContent='$'+b.dataset.size*5
  go.href='/?pilot='+b.dataset.size+'#brief';go.textContent='Discuss '+b.dataset.size+' accounts'
 }
})()

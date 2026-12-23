/* How this visitor arrived, kept in this tab until they send a brief or close it.
   Gives "linkedin", or "google_find-seo-clients" when they landed on an inner page. */
window.meridianChannel=(()=>{
 const key='meridian-channel',clean=s=>s.toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'');
 const known=[[/(^|\.)google\./,'google'],[/(^|\.)bing\.com$/,'bing'],[/(^|\.)duckduckgo\.com$/,'duckduckgo'],[/(^|\.)yahoo\./,'yahoo'],[/(^|\.)linkedin\.com$|^lnkd\.in$/,'linkedin'],[/(^|\.)(facebook\.com|fb\.com)$/,'facebook'],[/(^|\.)instagram\.com$/,'instagram'],[/(^|\.)reddit\.com$/,'reddit'],[/(^|\.)(x\.com|twitter\.com)$|^t\.co$/,'x'],[/(^|\.)youtube\.com$/,'youtube'],[/(^|\.)(chatgpt|openai)\.com$/,'chatgpt'],[/(^|\.)perplexity\.ai$/,'perplexity']];
 const tag=clean(new URLSearchParams(location.search).get('utm_source')||'').slice(0,18);
 let from='';
 try{const u=new URL(document.referrer);if(u.host!==location.host)from=(known.find(([k])=>k.test(u.hostname))||[])[1]||clean(u.hostname.replace(/^www\./,'')).slice(0,18)}catch{}
 let saved='';try{saved=sessionStorage.getItem(key)||''}catch{}
 const page=clean(location.pathname.replace(/^\/|(index)?(\.html)?$/g,''));
 // A tagged link or another site is news. Moving between our own pages is not.
 const now=tag||from||!saved?(tag||from||'direct')+(page?'_'+page:''):saved;
 try{sessionStorage.setItem(key,now)}catch{}
 return ()=>now;
})();

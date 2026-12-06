(()=>{
 const params=new URLSearchParams(location.search);
 const campaign=params.get('utm_source')||'';
 const medium=params.get('utm_medium')||'';
 let referrer='';try{referrer=new URL(document.referrer).origin}catch{}
 const key='pelmenno-visit-v1',now=Date.now();
 let visit;try{visit=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
 const signature=campaign.toLowerCase()+'|'+medium.toLowerCase();
 if(!visit||!visit.id||now-visit.started>=30*60*1000||visit.signature!==signature){
  visit={id:crypto.randomUUID(),started:now,signature,source:campaign.slice(0,80),medium:medium.slice(0,80),referrer,sent:false};
 }
 const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(visit))}catch{}};
 save();
 if(!visit.sent)fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:visit.id,source:visit.source,medium:visit.medium,referrer:visit.referrer}),keepalive:true}).then(r=>{if(r.ok){visit.sent=true;save()}}).catch(()=>{});
 const share=document.getElementById('share-site'),status=document.getElementById('share-result');
 share?.addEventListener('click',async()=>{
  const url='https://pelmennobar.site/?utm_source=share&utm_medium=referral';
  try{if(navigator.share)await navigator.share({title:'Пельменно-бар · Ужгород',url});else{await navigator.clipboard.writeText(url);status.textContent='Посилання скопійовано — надішли друзям.'}}catch(e){if(e.name!=='AbortError'){status.textContent='Скопіюй посилання: '+url}}
 });
})();

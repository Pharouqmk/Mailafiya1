(() => {
 const button=document.querySelector('.menu-toggle');
 const nav=document.querySelector('#main-navigation');
 if(button&&nav){
  const close=()=>{button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open');};
  button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!open));button.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('is-open',!open);});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  window.addEventListener('resize',()=>{if(window.innerWidth>700)close();});
 }
 const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
 document.querySelectorAll('.wa-link[data-message]').forEach(a=>{a.href='https://wa.me/2349160230893?text='+encodeURIComponent(a.dataset.message);a.target='_blank';a.rel='noopener noreferrer';});
})();

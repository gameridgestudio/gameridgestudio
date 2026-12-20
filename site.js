const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open);menu.textContent=open?'Close ×':'Menu ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const slides=[...document.querySelectorAll('.slide')];let current=0;
document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:-1)+slides.length)%slides.length;
 slides.forEach((s,j)=>s.hidden=current!==j);
 document.querySelector('.count strong').textContent='0'+(1+current);
 document.querySelector('.count').classList.toggle('last',!!current)
});

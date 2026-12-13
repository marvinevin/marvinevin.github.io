const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const mb=$('#menuBtn'),mn=$('#menu');
mb.onclick=()=>mb.setAttribute('aria-expanded',mn.classList.toggle('open'));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{mn.classList.remove('open');mb.setAttribute('aria-expanded','false')}));
$$('[data-stagger]').forEach(p=>[...p.children].forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',i*90+'ms')}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
const links=$$('#menu a');
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.setAttribute('aria-current',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));
const shots=$$('.shot'),lb=$('#lb'),lbi=$('#lbi');let cur=0;
function show(i){cur=(i+shots.length)%shots.length;const m=$('img',shots[cur]);lbi.src=m.src;lbi.alt=m.alt;lb.hidden=false;document.body.style.overflow='hidden';$('#lbx').focus()}
function hide(){lb.hidden=true;document.body.style.overflow='';shots[cur].focus()}
shots.forEach((s,i)=>s.onclick=()=>show(i));
$('#lbx').onclick=hide;$('#lbp').onclick=()=>show(cur-1);$('#lbn').onclick=()=>show(cur+1);
lb.onclick=e=>{if(e.target===lb)hide()};
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

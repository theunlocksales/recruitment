// Talentaro — shared interactions
document.addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.nav');
  const burger=document.querySelector('.burger');
  const links=document.querySelector('.nav-links');
  window.addEventListener('scroll',()=>nav?.classList.toggle('scrolled',window.scrollY>20));
  burger?.addEventListener('click',()=>{
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    burger?.classList.remove('open');
    links.classList.remove('open');
  }));

  const io=new IntersectionObserver((es)=>{
    es.forEach(e=>e.isIntersecting&&e.target.classList.add('in'));
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
});

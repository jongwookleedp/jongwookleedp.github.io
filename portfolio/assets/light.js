(()=>{const sl=[...document.querySelectorAll('.sl')];if(sl.length){const t=document.querySelector('.ft-t'),m=document.querySelector('.ft-m'),n=document.querySelector('.ft-n');
let i=0;const show=k=>{sl.forEach((e,j)=>e.classList.toggle('on',j===k));const d=sl[k].dataset;t.textContent=d.t;m.textContent=d.m;
n.textContent=String(k+1).padStart(2,'0')+' / '+String(sl.length).padStart(2,'0')};
show(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{i=(i+1)%sl.length;show(i)},5000);}})();
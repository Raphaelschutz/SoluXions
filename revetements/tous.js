/* Le bonhomme marche vers le sol survolé */
{const m=document.querySelector('.ech bon-homme'),L=[...document.querySelectorAll('.ech li')],calme=matchMedia('(prefers-reduced-motion:reduce)').matches;let x=0,but=0,raf=0,n0=0,cible=null;
 const w=()=>m.offsetWidth,vise=()=>{if(!cible)return innerWidth-w()-innerWidth*.04;const r=cible.getBoundingClientRect();return r.left+r.width/2-w()*.45};
 const pose=()=>m.style.transform=`translateX(${x}px)`;
 const pas=n=>{but=vise();const dt=Math.min(n-n0,40);n0=n;const d=but-x,v=Math.min(Math.abs(d),dt*.62);if(Math.abs(d)<2&&n>fin){x=but;pose();m.removeAttribute('manuel');m.removeAttribute('miroir');m.setAttribute('pose','parler');m.go();raf=0;return}
  if(Math.abs(d)>=2){if(m.getAttribute('pose')!=='marcher')m.setAttribute('pose','marcher');if(Math.abs(d)>6)m.toggleAttribute('miroir',d<0);x+=Math.sign(d)*v;u=(u+v/(96*w()/300))%1;m.avance(u);pose()}raf=requestAnimationFrame(pas)};
 let u=0,fin=0;const va=c=>{cible=c;fin=performance.now()+650;if(calme){x=vise();pose();return}m.setAttribute('manuel','');if(!raf){n0=performance.now();raf=requestAnimationFrame(pas)}};
 x=calme?vise():-w();pose();va(null);
 if(innerWidth>=1000)L.forEach(l=>{l.addEventListener('pointerenter',()=>va(l));l.addEventListener('focusin',()=>va(l))});addEventListener('resize',()=>va(cible))}

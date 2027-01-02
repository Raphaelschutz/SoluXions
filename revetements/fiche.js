const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- Le bonhomme pose le sol, de droite à gauche ---------- */
{const man=$('#pose bon-homme'),img=$('#sol img'),W=()=>innerWidth,m=()=>man.offsetWidth,fin=()=>{const x=W()>820?W()*.04:W()*.02;return x};
 const outil=250/300; // endroit où l'outil touche le sol
 const repos=()=>{img.style.clipPath='none';man.removeAttribute('manuel');man.setAttribute('pose','parler');man.style.transform=`translateX(${W()-m()-W()*.04}px)`};
 if(calme)repos();else{const T=5200;let t0=0;const x0=W()-m()*.45,x1=-m()*1.05;
  const f=n=>{t0||=n;const p=Math.min((n-t0)/T,1),x=x0+(x1-x0)*p;man.style.transform=`translateX(${x}px)`;man.avance(((x0-x)/(96*m()/300))%1);img.style.clipPath=`inset(0 0 0 ${Math.max(0,x+m()*outil)}px)`;
   if(p<1)return requestAnimationFrame(f);
   // il revient content, sur le sol fini
   img.style.clipPath='none';man.setAttribute('pose','marcher');let a=0;const b0=-m(),b1=W()-m()-W()*.04,D=Math.min(4200,1400+(b1-b0)*2.2);
   const g=n=>{a||=n;const q=Math.min((n-a)/D,1),x=b0+(b1-b0)*q;man.style.transform=`translateX(${x}px)`;man.avance(((x-b0)/(96*m()/300))%1);q<1?requestAnimationFrame(g):repos2()};requestAnimationFrame(g)};
  const repos2=()=>{man.setAttribute('pose','parler');man.removeAttribute('manuel');man.go();addEventListener('resize',()=>man.style.transform=`translateX(${W()-m()-W()*.04}px)`)};
  customElements.whenDefined('bon-homme').then(()=>requestAnimationFrame(f))}}
/* ---------- Les couches ---------- */
{const svg=$('#pile'),L=$$('.etapes li').map(l=>l.dataset.c),NS=svg.namespaceURI,N=L.length,w=270,h=118,ec=Math.min(92,430/N);
 const el=(p,t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
 let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
 const S={beton:['#a9acab','#8d908f','#9b9e9d',34],egal:['#c3c6c5','#a5a8a7','#b4b7b6',12],quartz:['#3c3e40','#222','#2e2f31',14],flakes:['#1a1a1a','#000','#0d0d0d',14],clair:['#ffffff88','#ffffff66','#ffffff77',9],mat:['#f4f4f2aa','#dcdcdaaa','#e8e8e6aa',6],teinte:['#ff6b00','#c95400','#e36000',14],lisse:['#ff8b38','#d06a1f','#e67a2b',10],cuivre:['#4a4d50','#33363a','#3e4144',12],conduc:['#63676b','#4a4d50','#55595c',12],impreg:['#ff6b00bb','#c95400bb','#e36000bb',8]};
 const H=h*2+ec*(N-1)+60;svg.setAttribute('viewBox',`0 0 ${w*2+20} ${H+16}`);
 const G=L.map((c,i)=>{const[a,b,d,e]=S[c],g=el(svg,'g',{}),X=w+10,Y=h+8,o={stroke:'#000','stroke-width':3,'stroke-linejoin':'round'};
  el(g,'path',{d:`M${X-w} ${Y}V${Y+e}L${X} ${Y+h+e}V${Y+h}Z`,fill:b,...o});el(g,'path',{d:`M${X+w} ${Y}V${Y+e}L${X} ${Y+h+e}V${Y+h}Z`,fill:d,...o});el(g,'path',{d:`M${X} ${Y-h}L${X+w} ${Y}L${X} ${Y+h}L${X-w} ${Y}Z`,fill:a,...o});
  const pt=()=>{const u=r()*.94+.03,v=r()*.94+.03;return[X+(u-v)*w,Y-h+(u+v)*h]};
  const C={beton:['#8d908f','#c2c5c4'],quartz:['#e9ece9','#9da19f','#cfd6cb','#111','#747876'],flakes:['#fff','#ff6b00','#8f9493','#d9dcdb']}[c];
  if(C)for(let k=0;k<(c==='beton'?90:c==='quartz'?620:230);k++){const[x,y]=pt(),q=c==='flakes'?5+r()*4:c==='quartz'?1.8+r()*1.4:1.5+r()*3;c==='flakes'?el(g,'path',{d:`M${x-q} ${y}L${x} ${y-q*.5}L${x+q} ${y+1}L${x-1} ${y+q*.55}Z`,fill:C[k%C.length]}):el(g,'ellipse',{cx:x,cy:y,rx:q,ry:q*.6,fill:C[k%C.length]})}
  if(c==='cuivre')for(const t of[.2,.5,.8]){el(g,'path',{d:`M${X+t*w} ${Y-h+t*h}L${X-w+t*w} ${Y+t*h}`,stroke:'#d98a4b','stroke-width':7});el(g,'path',{d:`M${X-t*w} ${Y-h+t*h}L${X+w-t*w} ${Y+t*h}`,stroke:'#d98a4b','stroke-width':7})}
  if('clair lisse teinte impreg'.includes(c))for(const t of[.3,.42])el(g,'path',{d:`M${X-w*.55+t*w*.5} ${Y-t*h*.35}L${X-w*.05+t*w*.5} ${Y-h*.5-t*h*.35}`,stroke:'#fff','stroke-width':t<.4?7:3,'stroke-linecap':'round',opacity:.8});
  return g});
 const place=o=>{let z=0;G.forEach((g,i)=>{const e=S[L[i]][3];const bas=H-h*2-46-i*ec,colle=H-h*2-46-z-(i?e:0);if(i)z+=e;g.style.transform=`translateY(${o?bas:colle}px)`})};
 place(calme);if(!calme)new IntersectionObserver(e=>e[0].isIntersecting&&place(1),{threshold:.45}).observe(svg);
 $$('.etapes li').forEach((l,i)=>{l.onpointerenter=()=>{svg.classList.add('choix');G.forEach((g,k)=>g.classList.toggle('on',k===i))};l.onpointerleave=()=>svg.classList.remove('choix')})}
/* ---------- Mélange de quartz ---------- */
if($('#sable')){const c=$('#sable'),b=$$('.tei button'),dessine=()=>{const d=Math.min(devicePixelRatio,2),w=c.width=c.clientWidth*d,h=c.height=c.clientHeight*d,x=c.getContext('2d'),C=b.filter(q=>q.getAttribute('aria-pressed')==='true').map(q=>q.dataset.c);
  x.fillStyle='#77736c';x.fillRect(0,0,w,h);const g=6.2*d;for(let j=0;j*g*.78<h+g;j++)for(let i=0;i*g<w+g;i++){const X=(i+(j%2)/2+(Math.random()-.5)*.5)*g,Y=(j*.78+(Math.random()-.5)*.4)*g,k=g*(.5+Math.random()*.16);x.fillStyle=C[Math.random()*C.length|0];x.beginPath();x.arc(X,Y,k,0,7);x.fill();const l=Math.random();x.fillStyle=l>.5?`rgba(255,255,255,${(l-.5)*.7})`:`rgba(0,0,0,${(.5-l)*.6})`;x.fill();x.fillStyle='#ffffff55';x.fillRect(X-k*.4,Y-k*.45,k*.45,k*.3)}};
 b.forEach(q=>q.onclick=()=>{const on=q.getAttribute('aria-pressed')==='true';if(on&&b.filter(z=>z.getAttribute('aria-pressed')==='true').length<2)return;q.setAttribute('aria-pressed',!on);dessine()});dessine();let w=innerWidth;addEventListener('resize',()=>{if(w!==innerWidth){w=innerWidth;dessine()}})}
/* ---------- Le devis reprend le nom du revêtement ---------- */
$$('a[href*="#devis"]').forEach(a=>a.addEventListener('click',()=>{try{const k='sols-devis',v=JSON.parse(sessionStorage.getItem(k))||{};if(!v.Message||/^Revêtement souhaité : [^\n]*\n?$/.test(v.Message)){v.Message=`Revêtement souhaité : ${document.body.dataset.nom}\n`;sessionStorage.setItem(k,JSON.stringify(v))}}catch{}}));

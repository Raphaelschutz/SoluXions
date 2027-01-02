/* Le bonhomme : <bon-homme pose="poncer" couleur="#ff6b00"></bon-homme>   Aucune autre bibliothèque nécessaire. */
(()=>{if(customElements.get('bon-homme'))return;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const NS='http://www.w3.org/2000/svg',el=(p,t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const ik=(ax,ay,bx,by,l,m,s)=>{let d=Math.hypot(bx-ax,by-ay),a=Math.atan2(by-ay,bx-ax);d=clamp(d,Math.abs(l-m)+.1,l+m-.1);const c=Math.acos(clamp((l*l+d*d-m*m)/(2*l*d),-1,1));return[ax+Math.cos(a+s*c)*l,ay+Math.sin(a+s*c)*l,ax+Math.cos(a)*d,ay+Math.sin(a)*d]};
const G=300;
class Man{
 constructor(svg,tool,line='var(--bh-l)',skin='var(--bh-p)'){
  svg.setAttribute('viewBox','0 0 300 306');svg.setAttribute('aria-hidden','true');this.svg=svg;this.tool=tool;
  const L={fill:'none',stroke:line,'stroke-width':5.5,'stroke-linecap':'round','stroke-linejoin':'round'};
  const S={fill:skin,stroke:line,'stroke-width':5};
  this.back=el(svg,'g');this.lg=[el(svg,'path',L),el(svg,'path',L)];this.ft=[el(svg,'ellipse',{...S,rx:13,ry:5.5}),el(svg,'ellipse',{...S,rx:13,ry:5.5})];
  this.bd=el(svg,'path',L);this.tl=el(svg,'g');this.ar=[el(svg,'path',L),el(svg,'path',L)];this.hd=[el(svg,'ellipse',{...S,rx:6.5,ry:9}),el(svg,'ellipse',{...S,rx:6.5,ry:9})];
  this.hg=el(svg,'g');el(this.hg,'circle',{...S,r:36,cx:0,cy:0});
  // casque de chantier
  this.hel=el(this.hg,'g');el(this.hel,'path',{d:'M-37-10C-37-52 37-52 37-10Z',fill:'var(--bh-c)',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(this.hel,'path',{d:'M-43-10H50',...L});el(this.hel,'path',{d:'M-8-40V-24M8-40V-24',...L,'stroke-width':4});
  this.eye=[el(this.hg,'ellipse',{rx:4,ry:6,fill:line,cx:4,cy:3}),el(this.hg,'ellipse',{rx:4,ry:6,fill:line,cx:22,cy:3})];this.mo=el(this.hg,'path',{...L,'stroke-width':4.5});
  const T=this.tl,P={...L,'stroke-width':6};
  if(tool==='grind'){el(T,'path',{d:'M168 160L206 252',...P});el(T,'path',{d:'M188 252V218Q188 206 200 206H236Q250 206 254 220L262 262V280H184V262Z',fill:'var(--bh-c)',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(T,'path',{d:'M206 228H236M178 282H270',...L});this.wh=el(T,'g');for(const c of[202,248]){const g=el(this.wh,'g',{transform:`translate(${c} 289)`});const q=el(g,'g');el(q,'circle',{...S,r:9.5});el(q,'path',{d:'M-9 0H9',...L,'stroke-width':3})}}
  if(tool==='pour'){this.pl=el(T,'path',P);this.bl=el(T,'g');el(this.bl,'path',{d:'M-24 0H24L20 9L14 3L8 9L2 3L-4 9L-10 3L-16 9Z',fill:'var(--bh-c)',stroke:line,'stroke-width':4,'stroke-linejoin':'round'})}
  if(tool==='roll'){this.pl=el(T,'path',P);this.bl=el(T,'g');el(this.bl,'rect',{x:-24,y:-11,width:48,height:21,rx:9,fill:'var(--bh-c)',stroke:line,'stroke-width':5})}
  if(tool==='flakes'){this.bk=el(T,'g');el(this.bk,'path',{d:'M-20 0H20L15 36H-15Z',fill:'var(--bh-c)',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(this.bk,'path',{d:'M-18 0Q0-34 18 0',...L,'stroke-width':4});this.fl=Array.from({length:16},(_,i)=>el(T,'path',{d:'M-6-3L2-6L6 1L-1 6Z',fill:['#fff','#000','#8f9493','#d9dcdb'][i%4],stroke:line,'stroke-width':1.5}))}
 }
 mood(m){const M={smile:'M0 17Q13 28 26 15',joy:'M-2 13Q13 38 28 13Q13 17-2 13Z',flat:'M4 20L22 17',o:'M8 19Q13 13 18 19Q13 27 8 19Z',eff:'M2 20Q8 15 13 20T24 19'};this.mo.setAttribute('d',M[m]);this.mo.setAttribute('fill',m==='joy'||m==='o'?this.lg[0].getAttribute('stroke'):'none')}
 set({hip,neck,feet,hands,tilt=0,bend=-1,el:[e0,e1]=[1,1]}){
  feet.forEach((f,i)=>{const k=ik(...hip,f[0],f[1],54,54,bend);this.lg[i].setAttribute('d',`M${hip}Q${k[0]} ${k[1]} ${k[2]} ${k[3]}`.replace('Q','L').replace(/ (?=\S+ \S+$)/,'L'));this.ft[i].setAttribute('transform',`translate(${k[2]+7} ${k[3]+1}) rotate(${f[2]||0})`)});
  this.bd.setAttribute('d',`M${hip}Q${(hip[0]+neck[0])/2-4} ${(hip[1]+neck[1])/2} ${neck}`);
  const sh=[neck[0],neck[1]+12];hands.forEach((h,i)=>{const k=ik(...sh,h[0],h[1],43,43,i?e1:e0);this.ar[i].setAttribute('d',`M${sh}L${k[0]} ${k[1]}L${k[2]} ${k[3]}`);this.hd[i].setAttribute('transform',`translate(${k[2]} ${k[3]}) rotate(${h[2]||0})`)});
  this.hg.setAttribute('transform',`translate(${neck[0]+2} ${neck[1]-35}) rotate(${tilt})`)}
 walk(d,happy){ // d = distance dans le repère local, négatif en marche arrière
  const S=24,ph=d/(4*S),hx=118,bob=Math.abs(Math.sin(ph*6.283))*3.5,hip=[hx,198+bob],t=this.tool;
  const feet=[0,.5].map(o=>{const u=(((ph+o)%1)+1)%1;if(u<.5)return[hx+S*(1-4*u),G-7,0];const k=(u-.5)*2;return[hx-S+2*S*k,G-7-Math.sin(3.1416*k)*22,-12*Math.sin(6.283*k)]});
  const sw=Math.cos(ph*6.283)*30;let neck=[hx+8,120+bob],hands=[[hx+8-sw,186+bob-Math.abs(sw)*.25,0],[hx+12+sw,186+bob-Math.abs(sw)*.25,0]],tilt=Math.sin(ph*6.283)*3;
  if(t==='grind'){neck=[hx+16,122+bob];hands=[[168,160,60],[172,166,60]];const r=d*5.625;[...this.wh.children].forEach(g=>g.firstChild.setAttribute('transform',`rotate(${r})`))}
  if(t==='pour'||t==='roll'){const w=t==='roll'?Math.sin(ph*12.566)*14:Math.sin(ph*6.283)*5,bx=250+w,by=t==='roll'?288:289;neck=[hx+14,122+bob];const a=[138+w*.3,176+bob],b=[166+w*.4,196+bob];hands=[[...a,40],[...b,40]];const vx=bx-b[0],vy=by-b[1];this.pl.setAttribute('d',`M${a[0]-(b[0]-a[0])*.4} ${a[1]-(b[1]-a[1])*.4}L${a}L${b}L${bx} ${by-(t==='roll'?10:0)}`);this.bl.setAttribute('transform',`translate(${bx} ${by}) ${t==='roll'?'':''}`)}
  if(t==='flakes'){const a=Math.abs(d),u=(a/96)%1,s=Math.sin(u*6.283);hands=[[hx+30,180+bob,0],[mix(158,204,(s+1)/2),mix(178,112,(s+1)/2),-50]];this.bk.setAttribute('transform',`translate(${hx+31} ${188+bob})`);this.fl.forEach((f,i)=>{const v=(a/96+i/16)%1,x=200+(i%5-2)*11*v+58*v,y=110-90*v*(1-v)*1.4+182*v*v;f.setAttribute('transform',`translate(${x} ${y}) rotate(${v*900+i*40})`)})}
  this.mood(happy?'joy':t==='grind'?'eff':'smile');this.set({hip,neck,feet,hands,tilt})}
 pose(p,t=0){const w=Math.sin(t);
  if(p==='jump'){const y=-34-18*w;this.mood('joy');this.set({hip:[140,196+y],neck:[146,118+y],feet:[[88,262+y,-40],[206,226+y,-70]],hands:[[94,46+y+6*w,-30],[212,50+y-6*w,30]],tilt:4*w,el:[-1,1]})}
  if(p==='talk'){this.mood('joy');this.set({hip:[130,198],neck:[132,120],feet:[[104,G-7],[154,G-7]],hands:[[96,190,20],[200,112+10*w,-20]],el:[1,1],tilt:3*w,bend:-.2})}
  if(p==='study'){this.mood('flat');this.set({hip:[130,198],neck:[132,120],feet:[[104,G-7],[154,G-7]],hands:[[66,148+3*w,-70],[198,148-3*w,70]],el:[-1,1],tilt:-7,bend:-.2});if(!this.q){this.q=el(this.svg,'text',{x:184,y:62,'font-size':52,'font-family':'Inter,Helvetica,sans-serif','font-weight':600,'letter-spacing':-3,fill:'var(--bh-c)'});this.q.textContent='m²'}this.q.setAttribute('y',66+5*w)}
  if(p==='plan'){this.mood('smile');if(!this.b){this.b=el(this.tl,'g');el(this.b,'path',{d:'M0 0H112V74H0Z',fill:'#fff',stroke:'var(--bh-l)','stroke-width':5,'stroke-linejoin':'round'});el(this.b,'path',{d:'M14 14H98V60H14Z',fill:'none',stroke:'var(--bh-c)','stroke-width':4});el(this.b,'path',{d:'M52 14V38M52 48V60M52 38H78',fill:'none',stroke:'var(--bh-c)','stroke-width':4})}this.b.setAttribute('transform',`translate(150 ${132+2*w}) rotate(-8)`);this.set({hip:[122,198],neck:[126,120],feet:[[96,G-7],[146,G-7]],hands:[[158,196+2*w,30],[206,132+2*w,20]],el:[1,1],tilt:6+2*w,bend:-.2})}
  if(p==='supply'){this.mood('smile');const S=20,ph=t/6.2832,feet=[0,.5].map(o=>{const u=(ph+o)%1;if(u<.5)return[130+S*(1-4*u),G-7,0];const k=(u-.5)*2;return[130-S+2*S*k,G-7-Math.sin(3.1416*k)*18,0]}),b=Math.abs(Math.sin(ph*6.283))*3,h=[[88,186+b],[176,186+b]];if(!this.b)this.b=[0,1].map(()=>{const g=el(this.tl,'g');el(g,'path',{d:'M-24 22Q0-24 24 22',fill:'none',stroke:'var(--bh-l)','stroke-width':4});el(g,'path',{d:'M-27 22H27L21 72H-21Z',fill:'var(--bh-c)',stroke:'var(--bh-l)','stroke-width':5,'stroke-linejoin':'round'});return g});this.b.forEach((g,i)=>g.setAttribute('transform',`translate(${h[i][0]} ${h[i][1]}) rotate(${4*Math.sin(ph*6.283+i)})`));this.set({hip:[130,198+b],neck:[134,120+b],feet,hands:h,el:[1,-1],tilt:2*w})}
  if(p==='stand'){this.mood('smile');this.set({hip:[130,198],neck:[132,120+w],feet:[[104,G-7],[154,G-7]],hands:[[98,182+w,0],[166,182+w,0]],el:[1,-1],bend:-.2,tilt:1.5*w})}}
}
/* pose : [outil, type, sens, secondes par boucle] */
const P={debout:['','stand',0,3],marcher:['','walk',1,1.3],poncer:['grind','walk',1,1.8],couler:['pour','walk',-1,2.4],semer:['flakes','walk',-1,2],rouler:['roll','walk',-1,2.4],
 sauter:['','jump',0,1.2],parler:['','talk',0,1.6],mesurer:['','study',0,2.4],plan:['','plan',0,2.8],porter:['','supply',0,1.8]};
class BonHomme extends HTMLElement{
 static observedAttributes=['pose','couleur','trait','peau','casque','miroir'];
 connectedCallback(){this.maj();this.io=new IntersectionObserver(e=>{this.vu=e[e.length-1].isIntersecting;if(this.vu)this.go()});this.io.observe(this)}
 disconnectedCallback(){this.io.disconnect();cancelAnimationFrame(this.raf);this.raf=0}
 attributeChangedCallback(){if(this.isConnected)this.maj()}
 maj(){const a=(n,d)=>this.getAttribute(n)||d;this.p=P[a('pose')]||P.debout;
  if(!this.style.display)this.style.display='inline-block';this.replaceChildren();const s=el(this,'svg');
  s.style.cssText=`display:block;width:100%;height:auto;overflow:visible;--bh-c:${a('couleur','#ff6b00')};--bh-l:${a('trait','#000')};--bh-p:${a('peau','#fff')}`+(this.hasAttribute('miroir')?';transform:scaleX(-1)':'');
  this.m=new Man(s,this.p[0]);if(a('casque')==='non')this.m.hel.remove();this.avance(this.u||0)}
 /* avance(0 à 1) : place le bonhomme à un moment de sa boucle. Avec l'attribut « manuel », c'est toi qui l'appelles (au scroll par exemple). */
 avance(u){this.u=u;const[,k,d]=this.p;k==='walk'?this.m.walk(d*96*u,false):this.m.pose(k,u*6.283185);if(this.m.q&&this.hasAttribute('miroir'))this.m.q.setAttribute('transform','translate(438) scale(-1 1)')}
 go(){if(this.raf||this.hasAttribute('manuel')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let o=0;
  const f=n=>{if(!this.vu){this.raf=0;return}if(o)this.avance((this.u+(n-o)/1000*(+this.getAttribute('vitesse')||1)/this.p[3])%1);o=n;this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
}
customElements.define('bon-homme',BonHomme)})();

{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap;
if(calm)document.documentElement.classList.add('reduced');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- Textures de sol ---------- */
const tile=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c};
const grain=(x,n,q,cols,s)=>{for(let i=0;i<q;i++){x.fillStyle=cols[rnd()*cols.length|0];x.fillRect(rnd()*n,rnd()*n,s*(.5+rnd()),s*(.5+rnd()))}};
const chips=(x,n,q,cols,s)=>{for(let i=0;i<q;i++){const a=rnd()*n,b=rnd()*n;x.fillStyle=cols[rnd()*cols.length|0];x.beginPath();for(let k=0;k<5;k++){const t=k/5*6.283+rnd()*.7,r=s*(.4+rnd()*.8);x.lineTo(a+Math.cos(t)*r,b+Math.sin(t)*r)}x.fill()}};
const TEX={
 rough:tile(520,(x,n)=>{x.fillStyle='#85878a';x.fillRect(0,0,n,n);grain(x,n,9000,['#6d6f71','#9b9d9e','#585a5c'],3);chips(x,n,26,['#66686a','#737577'],22);x.strokeStyle='#4a4c4e';x.lineWidth=2;for(let i=0;i<5;i++){let a=rnd()*n,b=rnd()*n;x.beginPath();x.moveTo(a,b);for(let k=0;k<7;k++)x.lineTo(a+=rnd()*46-10,b+=rnd()*40-18);x.stroke()}}),
 clean:tile(520,(x,n)=>{x.fillStyle='#d9dcdb';x.fillRect(0,0,n,n);grain(x,n,2600,['#cdd1d0','#e3e6e5','#c4c8c7'],2)}),
 orange:tile(520,(x,n)=>{x.fillStyle='#ff6b00';x.fillRect(0,0,n,n)}),
 flakes:tile(520,(x,n)=>{x.fillStyle='#000';x.fillRect(0,0,n,n);chips(x,n,520,['#fff','#ff6b00','#8f9493','#d9dcdb','#3a3a3a'],7)}),
 white:tile(520,(x,n)=>{x.fillStyle='#fff';x.fillRect(0,0,n,n)})};
const FLAT={rough:'#85878a',clean:'#d9dcdb',orange:'#ff6b00',flakes:'#000',white:'#fff'};

/* ---------- Le bonhomme ---------- */
const NS='http://www.w3.org/2000/svg',el=(p,t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const ik=(ax,ay,bx,by,l,m,s)=>{let d=Math.hypot(bx-ax,by-ay),a=Math.atan2(by-ay,bx-ax);d=clamp(d,Math.abs(l-m)+.1,l+m-.1);const c=Math.acos(clamp((l*l+d*d-m*m)/(2*l*d),-1,1));return[ax+Math.cos(a+s*c)*l,ay+Math.sin(a+s*c)*l,ax+Math.cos(a)*d,ay+Math.sin(a)*d]};
const G=300;
class Man{
 constructor(svg,tool,line='var(--ln)',skin='var(--sk)'){
  svg.setAttribute('viewBox','0 0 300 306');svg.setAttribute('aria-hidden','true');this.svg=svg;this.tool=tool;
  const L={fill:'none',stroke:line,'stroke-width':5.5,'stroke-linecap':'round','stroke-linejoin':'round'};
  const S={fill:skin,stroke:line,'stroke-width':5};
  this.back=el(svg,'g');this.lg=[el(svg,'path',L),el(svg,'path',L)];this.ft=[el(svg,'ellipse',{...S,rx:13,ry:5.5}),el(svg,'ellipse',{...S,rx:13,ry:5.5})];
  this.bd=el(svg,'path',L);this.tl=el(svg,'g');this.ar=[el(svg,'path',L),el(svg,'path',L)];this.hd=[el(svg,'ellipse',{...S,rx:6.5,ry:9}),el(svg,'ellipse',{...S,rx:6.5,ry:9})];
  this.hg=el(svg,'g');el(this.hg,'circle',{...S,r:36,cx:0,cy:0});
  // casque de chantier
  el(this.hg,'path',{d:'M-37-10C-37-52 37-52 37-10Z',fill:'#ff6b00',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(this.hg,'path',{d:'M-43-10H50',...L});el(this.hg,'path',{d:'M-8-40V-24M8-40V-24',...L,'stroke-width':4});
  this.eye=[el(this.hg,'ellipse',{rx:4,ry:6,fill:line,cx:4,cy:3}),el(this.hg,'ellipse',{rx:4,ry:6,fill:line,cx:22,cy:3})];this.mo=el(this.hg,'path',{...L,'stroke-width':4.5});
  const T=this.tl,P={...L,'stroke-width':6};
  if(tool==='grind'){el(T,'path',{d:'M168 160L206 252',...P});el(T,'path',{d:'M188 252V218Q188 206 200 206H236Q250 206 254 220L262 262V280H184V262Z',fill:'#ff6b00',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(T,'path',{d:'M206 228H236M178 282H270',...L});this.wh=el(T,'g');for(const c of[202,248]){const g=el(this.wh,'g',{transform:`translate(${c} 289)`});const q=el(g,'g');el(q,'circle',{...S,r:9.5});el(q,'path',{d:'M-9 0H9',...L,'stroke-width':3})}}
  if(tool==='pour'){this.pl=el(T,'path',P);this.bl=el(T,'g');el(this.bl,'path',{d:'M-24 0H24L20 9L14 3L8 9L2 3L-4 9L-10 3L-16 9Z',fill:'#ff6b00',stroke:line,'stroke-width':4,'stroke-linejoin':'round'})}
  if(tool==='roll'){this.pl=el(T,'path',P);this.bl=el(T,'g');el(this.bl,'rect',{x:-24,y:-11,width:48,height:21,rx:9,fill:'#ff6b00',stroke:line,'stroke-width':5})}
  if(tool==='flakes'){this.bk=el(T,'g');el(this.bk,'path',{d:'M-20 0H20L15 36H-15Z',fill:'#ff6b00',stroke:line,'stroke-width':5,'stroke-linejoin':'round'});el(this.bk,'path',{d:'M-18 0Q0-34 18 0',...L,'stroke-width':4});this.fl=Array.from({length:16},(_,i)=>el(T,'path',{d:'M-6-3L2-6L6 1L-1 6Z',fill:['#fff','#000','#8f9493','#d9dcdb'][i%4],stroke:line,'stroke-width':1.5}))}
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
  let neck=[hx+8,120+bob],hands,tilt=Math.sin(ph*6.283)*3;
  if(t==='grind'){neck=[hx+16,122+bob];hands=[[168,160,60],[172,166,60]];const r=d*5.5;[...this.wh.children].forEach(g=>g.firstChild.setAttribute('transform',`rotate(${r})`))}
  if(t==='pour'||t==='roll'){const w=t==='roll'?Math.sin(ph*12.566)*14:Math.sin(ph*6.283)*5,bx=250+w,by=t==='roll'?288:289;neck=[hx+14,122+bob];const a=[138+w*.3,176+bob],b=[166+w*.4,196+bob];hands=[[...a,40],[...b,40]];const vx=bx-b[0],vy=by-b[1];this.pl.setAttribute('d',`M${a[0]-(b[0]-a[0])*.4} ${a[1]-(b[1]-a[1])*.4}L${a}L${b}L${bx} ${by-(t==='roll'?10:0)}`);this.bl.setAttribute('transform',`translate(${bx} ${by}) ${t==='roll'?'':''}`)}
  if(t==='flakes'){const u=((d/70%1)+1)%1,s=Math.sin(u*6.283);hands=[[hx+30,180+bob,0],[mix(158,204,(s+1)/2),mix(178,112,(s+1)/2),-50]];this.bk.setAttribute('transform',`translate(${hx+31} ${188+bob})`);this.fl.forEach((f,i)=>{const v=((d/110+i/16)%1+1)%1,x=200+(i%5-2)*11*v+58*v,y=110-90*v*(1-v)*1.4+182*v*v;f.setAttribute('transform',`translate(${x} ${y}) rotate(${v*900+i*40})`)})}
  this.mood(happy?'joy':t==='grind'?'eff':'smile');this.set({hip,neck,feet,hands,tilt})}
 pose(p,t=0){const w=Math.sin(t);
  if(p==='jump'){const y=-34-18*w;this.mood('joy');this.set({hip:[140,196+y],neck:[146,118+y],feet:[[88,262+y,-40],[206,226+y,-70]],hands:[[94,46+y+6*w,-30],[212,50+y-6*w,30]],tilt:4*w,el:[-1,1]})}
  if(p==='talk'){this.mood('joy');this.set({hip:[130,198],neck:[132,120],feet:[[104,G-7],[154,G-7]],hands:[[96,190,20],[200,112+10*w,-20]],el:[1,1],tilt:3*w,bend:-.2})}
  if(p==='study'){this.mood('flat');this.set({hip:[130,198],neck:[132,120],feet:[[104,G-7],[154,G-7]],hands:[[66,148+3*w,-70],[198,148-3*w,70]],el:[-1,1],tilt:-7,bend:-.2});if(!this.q){this.q=el(this.svg,'text',{x:184,y:62,'font-size':52,'font-family':'Inter,Helvetica,sans-serif','font-weight':600,'letter-spacing':-3,fill:'#ff6b00'});this.q.textContent='m²'}this.q.setAttribute('y',66+5*w)}
  if(p==='plan'){this.mood('smile');if(!this.b){this.b=el(this.tl,'g');el(this.b,'path',{d:'M0 0H112V74H0Z',fill:'#fff',stroke:'var(--ln)','stroke-width':5,'stroke-linejoin':'round'});el(this.b,'path',{d:'M14 14H98V60H14Z',fill:'none',stroke:'#ff6b00','stroke-width':4});el(this.b,'path',{d:'M52 14V38M52 48V60M52 38H78',fill:'none',stroke:'#ff6b00','stroke-width':4})}this.b.setAttribute('transform',`translate(150 ${132+2*w}) rotate(-8)`);this.set({hip:[122,198],neck:[126,120],feet:[[96,G-7],[146,G-7]],hands:[[158,196+2*w,30],[206,132+2*w,20]],el:[1,1],tilt:6+2*w,bend:-.2})}
  if(p==='supply'){this.mood('smile');const S=20,ph=t*.16,feet=[0,.5].map(o=>{const u=(ph+o)%1;if(u<.5)return[130+S*(1-4*u),G-7,0];const k=(u-.5)*2;return[130-S+2*S*k,G-7-Math.sin(3.1416*k)*18,0]}),b=Math.abs(Math.sin(ph*6.283))*3,h=[[88,186+b],[176,186+b]];if(!this.b)this.b=[0,1].map(()=>{const g=el(this.tl,'g');el(g,'path',{d:'M-24 22Q0-24 24 22',fill:'none',stroke:'var(--ln)','stroke-width':4});el(g,'path',{d:'M-27 22H27L21 72H-21Z',fill:'#ff6b00',stroke:'var(--ln)','stroke-width':5,'stroke-linejoin':'round'});return g});this.b.forEach((g,i)=>g.setAttribute('transform',`translate(${h[i][0]} ${h[i][1]}) rotate(${4*Math.sin(ph*6.283+i)})`));this.set({hip:[130,198+b],neck:[134,120+b],feet,hands:h,el:[1,-1],tilt:2*w})}
  if(p==='grind')this.walk(t*9);
  if(p==='work')this.walk(t*9)}
}

/* ---------- Scène : il fait le sol ---------- */
class Scene{
 constructor(n){this.n=n;const d=this.o={...n.dataset};this.d=d;
  this.wa=n.appendChild(Object.assign(document.createElement('div'),{className:'word big',textContent:d.word}));
  this.wb=this.wa.cloneNode(true);this.wb.className='word big b';this.wb.style.color=d.ink;this.wb.setAttribute('aria-hidden','true');n.append(this.wb);
  this.c=n.appendChild(document.createElement('canvas'));this.x=this.c.getContext('2d');
  const s=document.createElementNS(NS,'svg');s.setAttribute('class','man');n.append(s);this.man=new Man(s,d.tool);this.p=0;this.theme();this.size()}
 theme(){const d=this.d;this.n.style.background=d.wall;this.wa.style.color=d.ghost;if(this.W)this.draw(this.p)}
 size(){const r=Math.min(devicePixelRatio||1,1.5);this.W=this.n.clientWidth;this.H=this.n.clientHeight;this.c.width=this.W*r;this.c.height=this.H*r;this.r=r;
  this.wa.style.setProperty('--fs','100px');const tw=(()=>{const q=document.createRange();q.selectNodeContents(this.wa);return q.getBoundingClientRect().width})()||600;
  const fs=Math.min(this.W*.92/tw*100,this.H*.5);this.fs=fs;for(const w of[this.wa,this.wb])w.style.setProperty('--fs',fs+'px');
  this.n.parentNode.style.setProperty('--ct',Math.max(this.wa.offsetTop+fs*(this.o.word==='Préparer'?-.05:.03),this.H<520?112:this.W<760?142:128)+'px');
  this.mh=Math.min(this.H*(this.W<760?.43:.5),this.W*.94,460);this.s=this.mh/306;this.man.svg.style.width=300*this.s+'px';this.man.svg.style.height=this.mh+'px';this.draw(this.p)}
 draw(p){this.p=p;const{W,H,x,d,s}=this,back=d.tool!=='grind',mw=300*s;
  const a=clamp(p/.72),base=H*.76,nt=this.next?this.nt??H:0,rise=this.next?clamp((H-nt)/(H-base)):ease(clamp((p-.8)/.2)),X=mix(-mw*1.05,W-mw*.86,a);
  const contact=back?X+(300-254)*s:X+214*s,edge=mix(contact,W+260,ease(clamp((p-.7)/.12)));
  const top=this.next?Math.min(base,nt):mix(base,-40,rise);
  x.setTransform(this.r,0,0,this.r,0,0);x.clearRect(0,0,W,H);
  const pat=(k,f)=>{x.fillStyle=TEX[k]?x.createPattern(TEX[k],'repeat'):f;};
  x.save();x.translate(0,base);pat(d.from);x.fillRect(0,0,W,H-base);x.fillStyle='#0002';x.fillRect(0,0,W,3);x.restore();
  if(d.from==='orange'||d.from==='white')this.shine(0,W,base,H,.0);
  // bord avant de la nouvelle couche
  const th=d.to==='clean'?0:9,wob=i=>Math.sin(i*1.9+p*16)*(d.to==='clean'?5:20)+Math.sin(i*.8-p*9)*(d.to==='clean'?3:26);
  x.save();x.beginPath();x.moveTo(-5,top-th);x.lineTo(edge-14,top-th);x.quadraticCurveTo(edge+6,top-th,edge+8,top+12);
  const N=7;let py=top+12,px=edge+8;for(let i=1;i<=N;i++){const y=top+12+(H-top)*i/N,nx=edge+wob(i)+(d.to==='orange'?i*9:0);x.bezierCurveTo(px,py+(y-py)*.5,nx,py+(y-py)*.5,nx,y);px=nx;py=y}
  x.lineTo(-5,H+9);x.closePath();x.shadowColor='#0006';x.shadowBlur=th?16:0;x.shadowOffsetX=th?4:0;pat(d.to);x.fill();x.shadowColor='transparent';x.clip();
  if(/orange|white/.test(d.to)){const gr=x.createLinearGradient(0,top,0,H);const o=d.to==='orange';gr.addColorStop(0,o?'#ffffff70':'#00000022');gr.addColorStop(.1,o?'#ffffff00':'#00000008');gr.addColorStop(1,o?'#00000018':'#00000014');x.globalAlpha=1-rise;x.fillStyle=gr;x.fillRect(0,top,W,H);
   x.fillStyle=o?'#ffffff':'#d9dcdb';for(let i=0;i<6;i++){const w=W*(.03+.02*(i%3)),cx=((i*.19+.05)*W+p*W*.12)%W;x.globalAlpha=(1-rise)*(o?.22:.6);x.beginPath();x.ellipse(cx,mix(top,H,.3+.12*(i%4)),w,4+i%3*2,0,0,7);x.fill()}x.globalAlpha=1}
  if(rise){x.globalAlpha=rise;x.fillStyle=FLAT[d.to];x.fillRect(-5,-40,W+10,H+60);x.globalAlpha=1}
  x.restore();
  // poussière du ponçage
  if(d.tool==='grind'&&a>0&&a<1){for(let i=0;i<26;i++){const u=(p*22+i*.37)%1;x.globalAlpha=.35*(1-u);x.fillStyle='#777';x.beginPath();x.arc(contact-20*s-u*120*s-(i%5)*8,base-u*(20+i%7*13)*s,(3+i%4*3)*s*(.5+u),0,7);x.fill()}x.globalAlpha=1}
  if(this.cap===undefined)this.cap=this.n.parentNode.querySelector('.cap');if(this.cap)this.cap.style.opacity=1-clamp((base-top)/H*2.2);
  const done=p>.72,hop=done?Math.abs(Math.sin((p-.72)*42))*34*s*(1-rise):0;
  this.man.walk((back?-1:1)*(X+mw)/s,done);
  this.man.svg.style.transform=`translate(${X}px,${(top-th*(rise?1:0))-H+6*s-hop}px) scaleX(${back?-1:1})`;
  this.wb.style.clipPath=`inset(-10% ${clamp(1-(contact+(back?0:0))/W,0,1)*100*(done?1-clamp((p-.72)/.06):1)}% -10% 0)`}
 // la section suivante pousse le sol et le bonhomme vers le haut
 ride(){const t=this.next.getBoundingClientRect().top-this.n.getBoundingClientRect().top;if(t!==this.nt){this.nt=t;this.draw(this.p)}}
 shine(){}
}
const intro=$('#intro'),scenes=$$('.stage').map(n=>new Scene(n)),sc0=scenes[0];

/* ---------- Finitions ---------- */
const RAL=[['#ff6b00','Orange'],['#2f6fb0','Bleu'],['#c5c7c4','Gris clair'],['#0e0e10','Noir'],['#a63a2b','Rouge oxyde'],['#d9c08a','Beige']];
const LAY=[['Quartz coloré','Des sables de quartz de plusieurs teintes, mélangés pour créer la couleur. Le toucher est rugueux et antidérapant.','Sols industriels décoratifs','quartz','sable-de-quartz-colore'],
['Flakes','Une résine époxy parsemée de flocons de vinyle : solide, multicolore, antidérapante et facile à nettoyer.','Locaux où l’hygiène compte','flk','flakes'],
['Autolissant','Une surface lisse teintée dans la masse, qui masque les inégalités. En époxy pour la dureté, en polyuréthane pour la souplesse et la tenue aux UV.','2 à 5 mm d’épaisseur','auto','epoxy-auto-lissant-ou-pu'],
['Époxy uni','Plus granuleux que l’autolissant, avec une adhérence réglable et la même résistance aux chocs. Teinte RAL ou NCS au choix.','2 à 4 mm, trafic léger à lourd','uni','revetement-epoxy-uni-ral-ncs-a-choix'],
['Antistatique','Une couche conductrice et des tresses métalliques reliées à la terre évitent l’accumulation d’électricité statique.','Protection des équipements','esd','revetements-de-sol-antistatique'],
['Filmogène','Un vernis en pellicule continue, posé sur le béton. Lisse, coloré et sans poussière.','Finition anti-poussière','film','revetements-filmogenes-en-resine']];
const fiche=l=>`revetements/${l[4]}/index.html`,FL='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M8 5H19V16"/></svg>';
$('#lays').innerHTML=LAY.map((l,i)=>`<article class="lay" style="--i:${i}"><img src="img/sol-${l[3]}.jpg" alt="Sol ${l[0].toLowerCase()}, vu de près"><canvas aria-hidden="true"></canvas><div class="tx"><h3>${l[0]}</h3><p>${l[1]}</p><b>${l[2]}</b>${l[3]==='auto'?`<p class="tap">Cliquez sur une couleur pour changer le sol</p><div class="ral" role="group" aria-label="Essayer une teinte">${RAL.map((r,k)=>`<button style="background:${r[0]}" aria-label="${r[1]}" aria-pressed="false" data-c="${r[0]}"></button>`).join('')}</div>`:''}<a class="btn voir" href="revetements/${l[4]}/index.html" aria-label="Voir la fiche ${l[0]}">Voir la fiche${FL}</a></div></article>`).join('');
let autoC=RAL[3][0];
// teinte choisie + reflets de la vraie photo
const paint=c=>{const w=c.width=c.clientWidth,h=c.height=c.clientHeight,x=c.getContext('2d'),im=$('img',c.parentNode),k=Math.max(w,h);x.fillStyle=autoC;x.fillRect(0,0,w,h);if(im.naturalWidth){x.globalCompositeOperation='screen';x.globalAlpha=.75;x.drawImage(im,(w-k)/2,(h-k)/2,k,k)}};
const lays=$$('.lay'),paintAll=()=>lays[2].classList.contains('peint')&&paint($('canvas',lays[2]));
$$('.ral button').forEach(b=>b.onclick=()=>{autoC=b.dataset.c;$$('.ral button').forEach(q=>q.setAttribute('aria-pressed',q===b));lays[2].classList.add('peint');paint($('canvas',lays[2]))});

/* ---------- Liste des sols : clic = fiche du revêtement, survol = petite photo ---------- */
const noms=$('#noms');noms.innerHTML=LAY.map((l,i)=>`<li><a href="${fiche(l)}"><img src="img/mini-${l[3]}.jpg" alt="">${l[0]}${FL}</a></li>`).join('');
const nb=$$('a',noms),mini=$('#mini');let ncur=-1;
const nset=i=>{if(i===ncur)return;ncur=i;nb.forEach((b,k)=>b.setAttribute('aria-current',k===i));if(noms.scrollWidth>noms.clientWidth)noms.scrollTo({left:nb[i].parentNode.offsetLeft-noms.clientWidth/2+nb[i].offsetWidth/2,behavior:calm?'auto':'smooth'})};nset(0);
const nscroll=()=>{let k=0;lays.forEach((l,i)=>{if(l.getBoundingClientRect().top<innerHeight*.5)k=i});nset(k)};addEventListener('scroll',nscroll,{passive:true});
nb.forEach((b,i)=>{
 if(!matchMedia('(hover:hover)').matches)return;
 const show=(x,y)=>{if(innerWidth<=900)return;$('img',mini).src=`img/mini-${LAY[i][3]}.jpg`;mini.style.visibility='visible';if(calm)mini.style.transform=`translate(${x}px,${y}px)`;else{gsap.set(mini,{x,y});gsap.fromTo(mini,{clipPath:'inset(100% 0 0 0 round 12px)',rotation:-8},{clipPath:'inset(0% 0 0 0 round 12px)',rotation:0,duration:.4,ease:'power3.out',overwrite:'auto'})}},hide=()=>mini.style.visibility='hidden';
 b.onpointerenter=e=>show(e.clientX,e.clientY);b.onpointermove=e=>calm?mini.style.transform=`translate(${e.clientX}px,${e.clientY}px)`:gsap.to(mini,{x:e.clientX,y:e.clientY,duration:.35,ease:'power3.out'});b.onpointerleave=hide;
 b.onfocus=()=>{if(b.matches(':focus-visible')){const q=b.getBoundingClientRect();show(q.right-60,q.top+q.height/2)}};b.onblur=hide});

/* ---------- Galerie en spirale ---------- */
const PH=[['noir','Sous-sol, résine noire brillante'],['piscine','Bassin, motif feuilles de palmier'],['couloir','Couloir technique en deux teintes'],['bassin','Bassin turquoise avec monogramme'],['parking','Parking, résine grise'],['bois','Coursive, effet pont en bois'],['escalier','Escalier en granulat gris et noir'],['miroir','Local technique, gris miroir'],['quartz','Granulat gris vu de près'],['pont','Lignes blanches sur effet bois'],['bleu','Couloir bleu nuit avec plinthes'],['halle','Grande surface en gris satiné'],['fourgon','Plancher de fourgon'],['echantillons','Échantillons de teintes bleues']];
const TALL={bassin:1,bois:1,escalier:1,miroir:1,pont:1,bleu:1,fourgon:1};
const sp=$('#sp');sp.innerHTML=PH.map(([f,t],i)=>`<button aria-label="Agrandir : ${t}" data-i="${i}"><img src="img/${f}.jpg" alt="${t}"><i></i></button>`).join('');
const cards=$$('button',sp),cp=$('#cp');let R=0,step=0,gp=0;
const gsize=()=>{const W=innerWidth,H=innerHeight,m=W<760;R=m?W*.6:Math.min(W*.42,760);step=H*(m?.17:.21);cards.forEach((c,i)=>{const t=TALL[PH[i][0]],w=m?(t?W*.5:W*.74):(t?Math.min(W*.25,430):Math.min(W*.4,680));c.style.setProperty('--cw',w+'px');c.style.setProperty('--ch',w*(t?1.28:.68)+'px')});spin(gp)};
const spin=p=>{gp=p;if(calm)return;const n=cards.length,f=mix(-.35,n-.6,p);let best=0,bz=-9;cards.forEach((c,i)=>{const a=(i-f)*54*Math.PI/180,z=Math.cos(a),y=(i-f)*step;c.style.transform=`translate3d(${Math.sin(a)*R}px,${y}px,${z*R-R*.55}px) rotateY(${a*180/Math.PI}deg)`;const vis=Math.abs(y)<innerHeight*1.2;c.style.visibility=vis?'':'hidden';c.lastChild.style.opacity=clamp(.42-z*.5,0,.82);c.style.pointerEvents=z>.2?'':'none';const q=z-Math.abs(y)/innerHeight*1.6;if(q>bz){bz=q;best=i}});
 cp.textContent=f>-1&&f<n?PH[best][1]:'';sp.style.transform=`rotateX(${mix(7,-7,p)}deg)`};
const dlg=$('#dlg');cards.forEach(c=>c.onclick=()=>{const[f,t]=PH[c.dataset.i];$('img',dlg).src=`img/${f}.jpg`;$('img',dlg).alt=t;$('span',dlg).textContent=t;dlg.showModal()});$('button',dlg).onclick=()=>dlg.close();dlg.onclick=e=>e.target===dlg&&dlg.close();
gsize();

/* ---------- Poses fixes ---------- */
const poses=$$('svg[data-pose]').map(s=>{const p=s.dataset.pose,m=new Man(s,({work:'roll',grind:'grind'})[p]||'');m.pose(p,.8);return{s,p,m,on:0}});
const seen=new IntersectionObserver(es=>es.forEach(e=>{const o=poses.find(o=>o.s===e.target);o.on=e.isIntersecting}));poses.forEach(o=>seen.observe(o.s));

$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('info@sols-soluxions-sa.ch');b.textContent='Adresse copiée'}catch{b.textContent='Copie bloquée, sélectionnez l’adresse'}};

/* ---------- Formulaire de devis ----------
   Mettre ici l'adresse qui reçoit les demandes (webhook n8n, Formspree...).
   Vide : le site prépare un e-mail que le visiteur envoie lui-même. */
const FORM_URL='';
const MAIL='info@sols-soluxions-sa.ch',form=$('#devis'),out=$('#out');
const bar=$('#bar'),roller=new Man($('svg',bar),'roll'),bp={v:0};
const KEYS=['Nom','email','Téléphone','Message'],fd=()=>new FormData(form),done=()=>KEYS.filter(k=>(fd().get(k)||'').trim()).length/KEYS.length;
const bdraw=joy=>{const W=bar.clientWidth,k=88/306,x=mix(-6,W-86,bp.v);roller.walk(-x/k,joy===true||bp.v>.99);$('svg',bar).style.transform=`translateX(${x}px) scaleX(-1)`;$('b',bar).style.transform=`scaleX(${bp.v?clamp((x+46*k)/W+(bp.v>.99?.4:0)):0})`};
const bgo=()=>{const v=done();calm?(bp.v=v,bdraw()):gsap.to(bp,{v,duration:.9,ease:'power2.inOut',overwrite:true,onUpdate:bdraw})};
const store={get:()=>{try{return JSON.parse(sessionStorage.getItem('sols-devis'))||{}}catch{return{}}},set:v=>{try{v?sessionStorage.setItem('sols-devis',JSON.stringify(v)):sessionStorage.removeItem('sols-devis')}catch{}}};
const old=store.get();for(const f of form.elements)if(f.name&&old[f.name])f.value=old[f.name];
form.addEventListener('input',e=>{store.set(Object.fromEntries(fd()));bgo();if(e.target.getAttribute('aria-invalid'))check(e.target)});bdraw();bgo();
const ERR={'f-nom':'Indiquez votre nom.','f-mail':'Indiquez un e-mail valide, par exemple nom@exemple.ch.','f-tel':'Indiquez un numéro de téléphone complet.','f-msg':'Décrivez votre projet en quelques mots.'};
const check=f=>{const v=f.value.trim(),ok=f.id==='f-mail'?/^\S+@\S+\.\S+$/.test(v):f.id==='f-tel'?v.replace(/\D/g,'').length>8:v!=='';ok?f.removeAttribute('aria-invalid'):f.setAttribute('aria-invalid','true');const e=$('#e-'+f.id.slice(2));if(e)e.textContent=ok?'':ERR[f.id];return ok};
form.onsubmit=async e=>{e.preventDefault();const bad=$$('[required]',form).filter(f=>!check(f));if(bad.length)return bad[0].focus();
 const d=fd(),go=$('.go',form);if(d.get('_gotcha'))return;d.delete('_gotcha');
 const txt=[...d].filter(([,v])=>v.trim()).map(([k,v])=>(k==='email'?'E-mail':k)+' : '+v.trim()).join('\n');
 const say=(t,copy)=>{out.hidden=false;out.replaceChildren(Object.assign(document.createElement('p'),{textContent:t}));if(copy){const b=Object.assign(document.createElement('button'),{type:'button',className:'btn',textContent:'Copier le message'});b.onclick=async()=>{try{await navigator.clipboard.writeText(txt);b.textContent='Message copié'}catch{b.textContent='Sélectionnez le texte pour le copier'}};out.append(Object.assign(document.createElement('pre'),{textContent:txt}),b)}};
 if(!FORM_URL){say(`Votre message est prêt. Il doit s’ouvrir dans votre messagerie : il reste à l’envoyer. Sinon, copiez-le et envoyez-le à ${MAIL}.`,1);location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Demande de devis, '+d.get('Nom'))}&body=${encodeURIComponent(txt)}`;return}
 go.disabled=true;go.textContent='Envoi en cours';
 try{const q=await fetch(FORM_URL,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!q.ok)throw 0;form.reset();store.set();say('Votre demande est envoyée. Nous vous répondrons par e-mail ou par téléphone.');bp.v=1;bdraw(true)}
 catch{say(`La demande n’est pas partie. Réessayez, ou envoyez ce message à ${MAIL}.`,1)}
 go.disabled=false;go.textContent='Envoyer la demande'};

/* ---------- Résine vivante (WebGL) ---------- */
const liquid=async()=>{const c=$('#haut canvas'),g=c.getContext('webgl',{alpha:true,antialias:false});if(!g)return;const im=await createImageBitmap(await(await fetch('img/hero.jpg')).blob());
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},pr=g.createProgram();
 g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}'));
 g.attachShader(pr,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform float T,A,S,F;uniform vec2 M;
 void main(){vec2 u=vec2(v.x,1.-v.y);float ia=${(im.width/im.height).toFixed(4)};if(A>ia)u.y=(u.y-.5)*ia/A+.5;else u.x=(u.x-F)*A/ia+F;
 vec2 q=u;for(int i=0;i<4;i++){float k=float(i)+1.;q+=vec2(sin(q.y*5.*k+T*.35+k),cos(q.x*4.*k-T*.28+k*1.7))*.0105/k*(1.+S*5.);}
 vec2 m=vec2(v.x,1.-v.y)-M;m.x*=A;float d=exp(-dot(m,m)*16.);q-=m*d*.16;q.y-=S*.12;
 vec3 c=texture2D(t,clamp(q,.002,.998)).rgb;c+=d*.07;gl_FragColor=vec4(c,1.);}`));
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return;g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(pr,0,'a');const loc=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(loc);g.vertexAttribPointer(loc,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
 const U=n=>g.getUniformLocation(pr,n),uT=U('T'),uA=U('A'),uS=U('S'),uM=U('M'),uF=U('F');let mx=.7,my=.4,tx=.7,ty=.4;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight});
 const fit=()=>{const r=Math.min(devicePixelRatio||1,1.5);c.width=c.clientWidth*r;c.height=c.clientHeight*r;g.viewport(0,0,c.width,c.height)};fit();addEventListener('resize',fit);
 gsap.ticker.add(t=>{const s=scrollY/innerHeight;if(s>1.05)return;mx+=(tx-mx)*.06;my+=(ty-my)*.06;g.uniform1f(uT,t);g.uniform1f(uA,c.width/c.height);g.uniform1f(uS,s);g.uniform1f(uF,innerWidth<700?.58:.5);g.uniform2f(uM,mx,my);g.drawArrays(g.TRIANGLES,0,3)})};

/* ---------- Menu : la résine coule du haut de l'écran ---------- */
const bg=$('#bg'),menu=$('#menu'),mt={v:0},rest=$$('body>section,body>footer');let open=false;
const pour=()=>{const W=innerWidth,H=innerHeight,v=mt.v;if(v>=1){menu.style.clipPath='none';return}
 const n=W<700?6:11,am=Math.sin(Math.PI*clamp(v))*H*.34,y=i=>v*(H+30)+am*(.5+.5*Math.sin(i*2.4+1))*((i%2)?1:.25)-am*.2;
 let d=`M0 0H${W}V${Math.max(0,y(0))}`;for(let i=0;i<n;i++){const a=W-W*i/n,b=W-W*(i+1)/n,m=(a+b)/2,p=Math.max(0,y(i)),q=Math.max(0,y(i+1));d+=`C${m} ${p} ${m} ${q} ${b} ${q}`}menu.style.clipPath=`path("${d}Z")`};
const toggle=(o,focus=true)=>{if(o===open)return;open=o;bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Fermer le menu':'Menu');rest.forEach(e=>e.inert=o);document.body.style.overflow=o?'hidden':'';if(o){menu.style.visibility='visible';menu.scrollTop=0}
 const fin=()=>{if(!open)menu.style.visibility='hidden'};
 if(calm){mt.v=o?1:0;menu.style.clipPath=o?'none':'inset(0 0 100% 0)';fin()}else{gsap.to(mt,{v:o?1:0,duration:o?.95:.6,ease:o?'power2.inOut':'power2.in',overwrite:true,onUpdate:pour,onComplete:fin});if(o)gsap.fromTo('#menu .l,#menu .btn',{y:-46,rotation:-3},{y:0,rotation:0,duration:.8,stagger:.07,delay:.25,ease:'back.out(1.8)'})}
 if(focus)(o?$('a',menu):bg).focus({preventScroll:true})};
bg.onclick=()=>toggle(!open);menu.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false,false)});
addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});matchMedia('(min-width:1121px)').addEventListener('change',e=>e.matches&&toggle(false,false));

/* ---------- Défilement ---------- */
if(calm){scenes.slice(1).forEach(s=>s.draw(.5));}
else{
 gsap.registerPlugin(ScrollTrigger);liquid().catch(()=>{});
 const root=document.documentElement;
 $$('.scene').forEach((n,i)=>{const s=scenes[i+1],o={p:0};let e=n.nextElementSibling;while(e.tagName!=='SECTION')e=e.nextElementSibling;s.next=e;
  gsap.to(o,{p:.82,ease:'none',onUpdate:()=>s.draw(o.p),scrollTrigger:{trigger:n,start:'top 60%',end:()=>`bottom-=${innerHeight*1.02} bottom`,invalidateOnRefresh:true,scrub:.3}});
  ScrollTrigger.create({trigger:n,start:'top bottom',end:'bottom top',onUpdate:()=>s.ride(),onRefresh:()=>s.ride()})});
 const o={p:0};gsap.to(o,{p:1,ease:'none',onUpdate:()=>spin(o.p),scrollTrigger:{trigger:'#realisations',start:'top 30%',end:'bottom bottom',scrub:.6}});
 lays.forEach((l,i)=>i<lays.length-1&&gsap.to(l,{scale:.9+i*.012,ease:'none',scrollTrigger:{trigger:lays[i+1],start:'top bottom',end:'top 15%',scrub:true}}));
 $$('.tec article').forEach((a,i)=>i&&ScrollTrigger.create({trigger:a,start:'top 62%',onEnter:()=>$$('.ph img')[i].classList.add('on'),onLeaveBack:()=>$$('.ph img')[i].classList.remove('on')}));
 $$('.sal img').forEach(m=>gsap.fromTo(m,{yPercent:-9},{yPercent:9,ease:'none',scrollTrigger:{trigger:m.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
 gsap.utils.toArray('#secteurs li').forEach((l,i)=>gsap.fromTo(l,{fontWeight:200,opacity:.35},{fontWeight:600,opacity:1,ease:'none',scrollTrigger:{trigger:l,start:'top 92%',end:'top 48%',scrub:true}}));
 gsap.fromTo('#mp',{rotationX:62,rotationZ:-24,scale:1.5},{rotationX:0,rotationZ:0,scale:1.25,ease:'none',scrollTrigger:{trigger:'#plan',start:'top bottom',end:'bottom bottom',scrub:.6}});
 gsap.fromTo('.rf .d',{yPercent:-40},{yPercent:0,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});
 gsap.ticker.add(t=>poses.forEach(o=>o.on&&o.m.pose(o.p,t*3)));
 // intro
 const q={p:0},body=document.body;let over=false;
 const end=()=>{if(over)return;over=true;tl.kill();body.style.overflow='';gsap.to(intro,{yPercent:-100,duration:.9,ease:'power4.inOut',onComplete:()=>intro.remove()});gsap.from('h1 i',{yPercent:110,duration:1.1,stagger:.12,delay:.45,ease:'power4.out'})};
 const tl=gsap.timeline({onComplete:end});if(location.hash||scrollY>50)intro.remove(),over=true,tl.kill();else{body.style.overflow='hidden';tl.to(q,{p:1,duration:4.2,ease:'none',onUpdate:()=>sc0.draw(q.p)}).to('#intro img',{opacity:1,duration:.35},3.9).fromTo('#intro img',{scale:.8},{scale:1,duration:.8,ease:'back.out(2)'},3.9).to({},{duration:.35});$('#skip').onclick=end;setTimeout(end,9000)}
}
let rw=innerWidth,rt;const redo=()=>{scenes.forEach(s=>s.n.isConnected&&s.size());paintAll();gsize();bdraw()};
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===rw&&matchMedia('(pointer:coarse)').matches)return;rw=innerWidth;redo()},150)});
document.fonts?.ready.then(()=>{scenes.forEach(s=>s.n.isConnected&&s.size());paintAll();gsize();window.ScrollTrigger?.refresh()});
}

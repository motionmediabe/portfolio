const $=id=>document.getElementById(id);document.body.prepend($('tpl').content.cloneNode(true));
/* teksten en foto's uit het CMS (content/content.js). Ontbreekt iets, dan blijft de tekst uit index.html staan. */
const SS=(window.SITE&&window.SITE.site)||{},MAIL=(SS.contact&&SS.contact.email)||'info@motion-media.be';
const LOGO=(SS.logo&&SS.logo.image)||'',LT=(SS.logo&&SS.logo.text)||'RS',LGH=()=>LOGO?`<img src="${LOGO.replace(/"/g,'')}" alt="${[(SS.hero||{}).first,(SS.hero||{}).last].filter(Boolean).join(' ').replace(/[<>"]/g,'')||'Logo'}">`:LT.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
(function(){
const g=p=>p.split('.').reduce((a,k)=>a==null?a:a[k],SS),X=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),rich=s=>X(s).replace(/\*([^*]+)\*/g,'<span class="e">$1</span>');
const q=s=>document.querySelectorAll(s);
q('.lgo').forEach(el=>{el.innerHTML=LGH()});
q('[data-c]').forEach(el=>{const v=g(el.dataset.c);if(v==null)return;
 if('rich' in el.dataset)el.innerHTML=rich(v);
 else if('paras' in el.dataset){const a=String(v).split(/\n\s*\n/).map(t=>t.trim()).filter(Boolean);el.textContent=a[0]||'';let last=el;a.slice(1).forEach(t=>{const p=document.createElement('p');p.textContent=t;last.after(p);last=p})}
 else el.textContent=v});
q('[data-href]').forEach(el=>{const u=g(el.dataset.href);if(u==null)return;if(u)el.href=u;else(el.closest('p')||el).hidden=true});
q('[data-src]').forEach(el=>{const v=g(el.dataset.src);if(v)el.src=v;const a=el.dataset.alt&&g(el.dataset.alt);if(a!=null)el.alt=a});
q('[data-m]').forEach(el=>{const v=g(el.dataset.m);if(v)el.dataset.t=v.split(',').map(t=>t.trim()).filter(Boolean).join(',')});
const sv=g('services.items');if(sv&&sv.length)document.getElementById('svc').innerHTML=sv.map(i=>`<li data-x="${X(i.x)}"><span class="sn">${X(i.n)}</span><span class="sd">${X(i.d)}</span></li>`).join('');
const sk=g('about.skills');if(sk)document.getElementById('skills').innerHTML=sk.map(i=>`<div><h3>${X(i.n)}</h3><p>${X(i.d)}</p></div>`).join('');
const fl=g('footer.links');if(fl){const ul=document.getElementById('flinks'),last=ul.lastElementChild;[...ul.children].forEach(li=>{if(li!==last)li.remove()});
 fl.filter(l=>l.l&&l.u).forEach(l=>{const li=document.createElement('li'),a=document.createElement('a');a.textContent=l.l;a.href=l.u;if(/^https?:/.test(l.u)){a.target='_blank';a.rel='noopener'}li.append(a);ul.insertBefore(li,last)})}
const ct=g('contact.text'),cm=document.getElementById('cmail');
cm.innerHTML=(ct!=null?ct:'Heb je een project, een idee of gewoon een vraag? Vul het formulier in of mail me rechtstreeks op {email}.').split('{email}').map(X).join(`<a href="mailto:${X(MAIL)}">${X(MAIL)}</a>`);
const so=g('contact.subjects');if(so){const o=String(so).split('\n').map(t=>t.trim()).filter(Boolean);if(o.length)document.getElementById('csub').innerHTML=o.map(t=>`<option>${X(t)}</option>`).join('')}
if(SS.meta){if(SS.meta.title)document.title=SS.meta.title;const d=document.querySelector('meta[name=description]');if(d&&SS.meta.description)d.content=SS.meta.description}
})();



const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* hero: een zacht oranje licht glijdt over je naam en volgt de cursor */
const hero=$('top'),nm=$('name'),gl=document.querySelector('.glow'),HI=document.querySelector('.hero-img');
let tx=.7,ty=.5,cx=.7,cy=.5,idle=true,wt;
addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();if(e.clientY>r.top&&e.clientY<r.bottom){tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;idle=false;clearTimeout(wt);wt=setTimeout(()=>{idle=true},3000)}});
function glow(t){if(idle){tx=.5+.3*Math.sin(t/5200);ty=.55+.2*Math.sin(t/3700+1)}cx+=(tx-cx)*.045;cy+=(ty-cy)*.045;
const r=hero.getBoundingClientRect(),n=nm.getBoundingClientRect();
gl.style.transform=`translate(${cx*r.width-gl.offsetWidth/2}px,${cy*r.height-gl.offsetHeight/2}px)`;
HI.style.setProperty('--ix',((cx-.5)*-34).toFixed(1)+'px');nm.style.setProperty('--mx',(cx*r.width-(n.left-r.left))+'px');nm.style.setProperty('--my',(cy*r.height-(n.top-r.top))+'px');
if(!RM)requestAnimationFrame(glow)}
let HB=1;
/* foto: gezicht altijd boven de naam, onder het menu */
function fit(){const im=HI.firstElementChild;if(!im)return;const W=HI.offsetWidth,H=HI.offsetHeight,sc=Math.max(W/1160,H/1449),ih=1449*sc,
nav=(document.querySelector('nav')||{offsetHeight:72}).offsetHeight,top=nav+14,chin=Math.max(top+120,nm.offsetTop-26),
s=Math.max(.55,Math.min(1.25,(chin-top)/(.28-.045)/ih));HB=s;const k=Math.min(s,1);im.style.transformOrigin=s<1?'100% 0':'47% 0';HI.style.setProperty('--by',(top-s*.045*ih).toFixed(1)+'px');HI.style.setProperty('--is',s.toFixed(3));
HI.style.setProperty('--fa',((1-k)*100).toFixed(1)+'%');HI.style.setProperty('--fb',((1-k)*100+42*k).toFixed(1)+'%');HI.style.setProperty('--fh',(Math.min(1,(top-s*.045*ih+s*ih)/H)*100).toFixed(1))}
fit();addEventListener('resize',fit);addEventListener('load',fit);setTimeout(fit,400);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
glow(0);
/* rustige onthulling bij het scrollen */
if(!RM&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.quote>.lab,.sec-head,.about-grid>div:last-child>*,.cta>*,.skills>div').forEach(el=>{const sb=[...el.parentNode.children],i=sb.indexOf(el);if(el.matches('.about-grid>div>*,.cta>*,.skills>div'))el.style.transitionDelay=(i*70)+'ms';el.classList.add('rv');io.observe(el)});
const sw=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const a=document.createElement('span'),b=document.createElement('span');a.className='wm';b.className='wi';b.textContent=t;a.append(b);f.append(a)}});c.replaceWith(f)}else if(c.nodeType===1)sw(c)});
document.querySelectorAll('.sec-head h2,.cta .big,#svc-h').forEach(h=>{sw(h);h.querySelectorAll('.wi').forEach((w,i)=>w.style.transitionDelay=(i*80+120)+'ms');h.classList.add('sp');io.observe(h)})}
/* projecten (uit het CMS) */
const S=window.SITE,P=S.projects;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const med=m=>m.v?`<video src="${E(m.u)}" muted autoplay loop playsinline></video>`:`<img src="${E(m.u)}" alt="" loading="lazy">`;
const tr=$('track'),hs=$('hs'),bar=$('hs-bar'),cnt=$('hs-n');let cards=[],tick=0;
const card=(p,i)=>`<a class="pc" href="#project-${E(p.id)}"><div class="tile ${E(p.k)}">${p.m[0]?med(p.m[0]):'<div class="t">'+E(p.t)+'</div>'}</div><div class="cap"><small>N° ${String(i+1).padStart(2,'0')}</small><b>${E(p.n)}</b><span>${E(p.c)} · ${E(p.y)}</span></div></a>`;
function size(){if(!RM)hs.style.height=Math.max(innerHeight,tr.scrollWidth-innerWidth+innerHeight)+'px'}
function upd(){tick=0;if(RM)return;const r=hs.getBoundingClientRect(),m=Math.max(1,hs.offsetHeight-innerHeight),p=Math.min(1,Math.max(0,-r.top/m)),n=P.length;
tr.style.transform=`translateX(${-p*Math.max(0,tr.scrollWidth-innerWidth)}px)`;bar.style.transform=`scaleX(${p})`;
cnt.textContent=String(Math.min(n,Math.round(p*(n-1))+1)).padStart(2,'0')+' / '+String(n).padStart(2,'0');
cards.forEach(c=>{const b=c.getBoundingClientRect();const q=Math.max(-1,Math.min(1,(b.left+b.width/2-innerWidth/2)/innerWidth));c.style.setProperty('--p',q.toFixed(3));c.style.setProperty('--a',Math.abs(q).toFixed(3))})}
function draw(){tr.innerHTML=P.map(card).join('');cards=[...tr.children];size();upd()}
const req=()=>{if(!tick)tick=requestAnimationFrame(()=>{upd();fx()})};
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{size();req()});addEventListener('load',()=>{size();upd();fx()});draw();
/* detailpagina via #project-naam */
const det=$('detail');
let curKey='home',busy=false,again=false;
const key=()=>{const m=location.hash.match(/^#project-([a-z0-9-]+)$/);return location.hash==='#contact'?'contact':(m&&P.some(p=>p.id===m[1])?'project-'+m[1]:'home')};
const lbl=()=>{const k=key();return k==='contact'?'Contact':k==='home'?'Rune Suys':(P.find(p=>'project-'+p.id===k)||{}).t||''};
function go(){const k=key();if(k===curKey&&!busy)return;if(RM){render();curKey=k;return}if(busy){again=true;return}busy=true;document.body.classList.add('cv');
const c=$('curtain'),l=$('cl');l.textContent=lbl();c.classList.add('on');c.style.transition='none';c.style.transform='translateY(101%)';c.offsetHeight;
c.style.transition='transform .6s cubic-bezier(.76,0,.24,1)';c.style.transform='translateY(0)';c.classList.add('lb');
setTimeout(()=>{render();curKey=key();fx();c.classList.remove('lb');c.style.transform='translateY(-101%)';
setTimeout(()=>{c.style.transition='none';c.style.transform='translateY(101%)';c.classList.remove('on');busy=false;document.body.classList.remove('cv');if(again){again=false;go()}},650)},900)}
function closeD(){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){location.hash='werk'}go()}
function render(){const cp=$('cpage');if(location.hash==='#contact'){det.hidden=true;cp.hidden=false;document.documentElement.classList.add('lock');cp.scrollTop=0;$('cx').focus();return}cp.hidden=true;
const m=location.hash.match(/^#project-([a-z0-9-]+)$/),i=m?P.findIndex(p=>p.id===m[1]):-1;
if(i<0){det.hidden=true;document.documentElement.classList.remove('lock');return}
const p=P[i],n=P[(i+1)%P.length],g=p.m.length?p.m.map(x=>`<div class="tile ${E(p.k)}">${med(x)}</div>`).join(''):`<div class="tile ${E(p.k)}"><div class="t">${E(p.t)}</div></div><div class="tile ${p.k=='t1'?'t3':'t1'}"></div><div class="tile t2"></div>`;
det.innerHTML=`<div class="d-top"><a class="lgo" href="#top" aria-label="Terug naar home">${LGH()}</a><button id="dx" type="button">Sluiten</button></div><h2 class="big d-title">${E(p.t)}</h2><div class="d-meta"><span>${E(p.c)}</span><span>${E(p.y)}</span><span>${E(p.r)}</span></div><p class="d-intro">${E(p.d)}</p><div class="d-grid">${g}</div><a class="d-next" href="#project-${E(n.id)}"><span>Volgend project</span><b>${E(n.n)}</b></a>`;
det.hidden=false;document.documentElement.classList.add('lock');det.scrollTop=0;const x=$('dx');x.onclick=closeD;x.focus()}
$('cx').onclick=closeD;addEventListener('hashchange',go);addEventListener('keydown',e=>{if(e.key==='Escape'&&(!det.hidden||!$('cpage').hidden))closeD()});
const SX={'Graphic Design':'Identiteit, logo’s, typografie, posters en print. Eén visuele taal die overal klopt.','Social Media':'Templates, campagnes en content die op elke feed herkenbaar zijn, van matchday tot lancering.','UX/UI Design':'Websites en apps die helder werken: structuur, wireframes en een interface met karakter.','Sport Design':'Kits, matchday-pakketten en campagnes voor clubs, bonden en atleten.','Photography':'Beeld dat bij het ontwerp past: portret, product en actie.','Motion Design':'Animatie voor scherm, LED en social, van korte loops tot een volledig matchday-pakket.'};
document.querySelectorAll('.svc li').forEach(li=>{const p=document.createElement('p');p.className='sx';p.textContent=li.dataset.x!=null?li.dataset.x:(SX[li.querySelector('.sn').textContent]||'');li.appendChild(p);li.tabIndex=0;li.setAttribute('role','button');li.setAttribute('aria-expanded','false');const t=()=>{li.setAttribute('aria-expanded',li.classList.toggle('open'))};li.onclick=t;li.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
document.getElementById('cf').onsubmit=e=>{e.preventDefault();const fm=e.target,f=new FormData(fm),act=(S.formAction||'').trim(),st=$('cs');
if(act){st.textContent='Even geduld…';fetch(act,{method:'POST',body:f,headers:{Accept:'application/json'}}).then(r=>{if(!r.ok)throw 0;fm.reset();st.textContent=(SS.contact&&SS.contact.thanks)||'Bedankt, je bericht is verstuurd. Ik antwoord je zo snel mogelijk.'}).catch(()=>{st.textContent='Versturen lukt niet. Mail me gerust op '+MAIL+'.'})}
else{location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(f.get('onderwerp')+' – '+f.get('naam'))+'&body='+encodeURIComponent(f.get('bericht')+'\n\n'+f.get('naam')+' ('+f.get('email')+')')}};
if(RM){const v=document.getElementById('hv');if(v){v.removeAttribute('autoplay');v.pause()}}
const LI=[...document.querySelectorAll('.svc li')],SC=document.querySelector('.scene'),SL=[...document.querySelectorAll('.sl')],prog=$('prog'),nav=document.querySelector('nav'),bq=document.querySelector('.quote blockquote'),por=document.querySelector('.portrait'),W=[],MT=[...document.querySelectorAll('.mt')];
MT.forEach(r=>{const a=r.dataset.t.split(',').map(t=>t+'<i>/</i>').join('');r.innerHTML=a+a+a});
if(!RM&&bq){const wr=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t))f.append(t);else{const x=document.createElement('span');x.className='w';x.textContent=t;W.push(x);f.append(x)}});c.replaceWith(f)}else if(c.nodeType===1)wr(c)});wr(bq)}
let ly=0,vs=0,ly2=scrollY,fr=0;const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
function fx(){if(RM)return;const y=scrollY,H=innerHeight,mx=document.documentElement.scrollHeight-H;
vs+=((y-ly2)-vs)*.25;ly2=y;const sk=cl(vs*-.15,-9,9),ct=document.querySelector('.cta').getBoundingClientRect().top;
document.body.classList.toggle('inv',$('cpage').hidden&&det.hidden&&ct<H*.6);
if(Math.abs(vs)>.2&&!fr){fr=1;requestAnimationFrame(()=>{fr=0;fx()})}
prog.style.transform='scaleX('+(mx>0?cl(y/mx,0,1):0)+')';
if(Math.abs(y-ly)>6){nav.classList.toggle('hide',y>ly&&y>160);ly=y}
const hp=cl(y/H,0,1);nm.style.setProperty('--ty',(-hp*6)+'vh');nm.style.setProperty('--sc',1+hp*.1);gl.style.opacity=1-hp*.9;HI.style.setProperty('--iy',(hp*9)+'vh');HI.style.setProperty('--is',HB+hp*.25);HI.firstElementChild.style.opacity=1-hp*.85;nm.style.setProperty('--ls',(hp*.07).toFixed(3)+'em');
LI.forEach(l=>{const r=l.getBoundingClientRect();l.style.setProperty('--s',(1-cl(Math.abs(r.top+r.height/2-H*.52)/(H*.42),0,1)).toFixed(2))});
if(SC){const r=SC.getBoundingClientRect(),p=cl(-r.top/(r.height-H),0,1);SL.forEach((l,i)=>{let d=p*3-(i+.5);if(i===0)d=Math.max(d,0);if(i===2)d=Math.min(d,0);const a=Math.abs(d);l.style.opacity=cl(1.5-a*2.6,0,1).toFixed(2);l.style.transform='translateY('+(-d*32).toFixed(1)+'vh) scale('+(1-a*.25).toFixed(3)+')';l.style.filter='blur('+(a*10).toFixed(1)+'px)'})}
if(W.length){const r=bq.getBoundingClientRect(),p=cl((H*.85-r.top)/(H*.5+r.height*.5),0,1),n=W.length;W.forEach((w,i)=>{w.style.opacity=(.16+.84*cl((p*(n+5)-i)/5,0,1)).toFixed(2)})}
if(por){const r=por.getBoundingClientRect();{const q=cl((H*.95-r.top)/(H*.55),0,1);por.style.setProperty('--cp',(q*q*(3-2*q)).toFixed(3))}por.style.setProperty('--py',(((r.top+r.height/2-H/2)/H)*-50).toFixed(1))}
MT.forEach((m,i)=>{const sec=m.parentNode.getBoundingClientRect(),t=cl((H-sec.top)/(H+sec.height),0,1),av=Math.min(m.scrollWidth-innerWidth,innerWidth*1.4);m.style.transform='translateX('+(-(i?1-t:t)*av).toFixed(1)+'px) skewX('+sk.toFixed(2)+'deg)'})}
let mag=null;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const m=e.target.closest&&e.target.closest('.btn,.d-top button');
if(m){const r=m.getBoundingClientRect();m.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px';mag=m}else if(mag){mag.style.translate='';mag=null}
const pc=e.target.closest&&e.target.closest('.pc');if(pc){const t=pc.querySelector('.tile').getBoundingClientRect();pc.style.setProperty('--ry',(((e.clientX-t.left)/t.width-.5)*10).toFixed(1)+'deg');pc.style.setProperty('--rx',((.5-(e.clientY-t.top)/t.height)*10).toFixed(1)+'deg')}});
tr.addEventListener('pointerout',e=>{const pc=e.target.closest('.pc');if(pc&&!pc.contains(e.relatedTarget)){pc.style.setProperty('--rx','0deg');pc.style.setProperty('--ry','0deg')}});
if(!RM&&matchMedia('(hover:hover) and (pointer:fine)').matches){const c=document.createElement('div');c.className='cur';c.setAttribute('aria-hidden','true');document.body.append(c);let x=-100,y=-100,tx=-100,ty=-100;
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;c.classList.add('on');const el=e.target.closest&&e.target.closest('a,button,input,select,textarea,.svc li'),pc=e.target.closest&&e.target.closest('.pc');c.classList.toggle('h',!!el&&!pc);c.classList.toggle('v',!!pc);const t=pc?'Bekijk':'';if(c.textContent!==t)c.textContent=t});
document.documentElement.addEventListener('pointerleave',()=>c.classList.remove('on'));
(function l(){x+=(tx-x)*.18;y+=(ty-y)*.18;c.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';requestAnimationFrame(l)})()}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.lgo');if(!a)return;e.preventDefault();if(!det.hidden||!$('cpage').hidden){closeD();setTimeout(()=>scrollTo(0,0),1000);return}scrollTo({top:0,behavior:RM?'auto':'smooth'})});
render();fx();

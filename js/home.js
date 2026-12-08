/* home.js : builds the home page from content.js */
(function(){
var B=document.body.getAttribute('data-base')||'';
function live(a){return a.filter(function(x){return x.visible}).sort(function(a,b){return a.order-b.order})}

/* project thumbnails */
document.getElementById('projects').innerHTML=live(PROJECTS).map(function(p){
return '<a class="card" href="'+B+'projects/'+p.slug+'.html"><div class="slot">'+(p.thumb?'<img src="'+B+p.thumb+'" alt="'+p.title+'">':'Cover image')+'</div><div class="cap">'+p.title+'<div class="tags">'+[].concat(p.cardTag||p.tag).map(function(t){return '<span>'+t+'</span>'}).join('')+'</div></div></a>'}).join('');

/* work carousel: the projects sit in a sideways row with the next card peeking in from the right. It stops at both ends: at the far end the last two cards fill the page and nothing can be pulled further. Drag it with the mouse or swipe on touch. It also slides across once by itself after 4 seconds (until you touch it). */
var wr=document.getElementById('projects'),wreduce=matchMedia('(prefers-reduced-motion:reduce)').matches,wraf=0,wgl=false,wdrag=null,wauto=0,whov=false,wuser=false,wov=0,wsp=0,wtgt=0,wspr=false;
function wmax(){return Math.max(0,wr.scrollWidth-wr.clientWidth)}
/* pulling past an end moves the cards by a few pixels (wov) without scrolling; letting go springs them back, with a soft spring that overshoots only a hair (stiffness 170, damping 19; the footer circle's shrink uses 60 and 6, which is much bouncier) */
function wset(x){wov=x;wr.style.setProperty('--ov',x.toFixed(2)+'px')}
/* the browser's own snapping only comes back once nothing is moving: while the cards are pulled out of place it would try to scroll to "fix" them, which made the row lurch */
function wsnap(){if(!wgl&&!wdrag&&!wov&&!wspr)wr.style.scrollSnapType=''}
function wspring(){cancelAnimationFrame(wsp);if(wreduce){wset(0);wsnap();return}wspr=true;var x=wov,v=0,t0=0;
function st(ts){var dt=t0?Math.min(.05,(ts-t0)/1000):.016;t0=ts;v+=(170*(0-x)-19*v)*dt;x+=v*dt;if(Math.abs(x)<.5&&Math.abs(v)<20){wset(0);wspr=false;wsnap();if(Math.abs(wr.scrollLeft-wtgt)>1)glide(wtgt,250);return}wset(x);wsp=requestAnimationFrame(st)}
wsp=requestAnimationFrame(st)}
/* the places the row can rest: the start of each card, but never further than the end stop */
function wtargets(){var t=[],f=wr.children[0].offsetLeft,m=wmax();[].forEach.call(wr.children,function(c){var x=Math.round(Math.min(c.offsetLeft-f,m));if(t.indexOf(x)<0)t.push(x)});return t}
function wnear(x){var t=wtargets(),b=0;t.forEach(function(v,i){if(Math.abs(v-x)<Math.abs(t[b]-x))b=i});return b}
/* a smooth, slow-in slow-out glide to a scroll position (the browser's own snapping is switched off while it runs) */
function glide(to,dur){cancelAnimationFrame(wraf);var from=wr.scrollLeft,t0=null;wr.style.scrollSnapType='none';
if(wreduce||Math.abs(to-from)<1){wr.scrollLeft=to;wgl=false;wsnap();return}
wgl=true;function tk(ts){if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/dur),e=.5-Math.cos(Math.PI*u)/2;wr.scrollLeft=from+(to-from)*e;
if(u<1)wraf=requestAnimationFrame(tk);else{wgl=false;wsnap()}}
wraf=requestAnimationFrame(tk)}
/* a glide that runs a little way past its resting place (O px) and then settles back with the same soft spring as after a drag. At the two ends the extra bit is shown by nudging the cards (the row can't scroll past its ends); in the middle of the row it is real scrolling. Used by the automatic slide and by the glide after you let go of a drag. */
function wgo(to,dur,O){if(wreduce){glide(to,dur);return}cancelAnimationFrame(wraf);cancelAnimationFrame(wsp);wspr=false;var from=wr.scrollLeft,m=wmax(),d=to>=from?1:-1,tot=to+d*O-from,t0=null;wr.style.scrollSnapType='none';wgl=true;wtgt=to;
function tk(ts){if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/dur),p=from+tot*(.5-Math.cos(Math.PI*u)/2);wr.scrollLeft=Math.max(0,Math.min(p,m));wset(p>m?m-p:(p<0?-p:0));
if(u<1)wraf=requestAnimationFrame(tk);else{wgl=false;if(wov)wspring();else wback(to,p-to)}}
wraf=requestAnimationFrame(tk)}
function wback(to,x){wspr=true;var v=0,t0=0;
function st(ts){var dt=t0?Math.min(.05,(ts-t0)/1000):.016;t0=ts;v+=(170*(0-x)-19*v)*dt;x+=v*dt;if(Math.abs(x)<.5&&Math.abs(v)<20){wr.scrollLeft=to;wspr=false;wsnap();return}wr.scrollLeft=to+x;wsp=requestAnimationFrame(st)}
wsp=requestAnimationFrame(st)}
/* the automatic slide: it runs to the end and carries on a little way past it (10px), then the cards spring back with the same soft bounce as after a drag */
function wslide(){wgo(wmax(),750,10)}
/* once the row has been on screen for 4 seconds it slides across to the end stop, once (the countdown does not start until the row is in view). It waits while the mouse is over the row, while the tab is hidden or the row is off screen, and gives up for good as soon as you drag, swipe or scroll it yourself. */
var wvis=!('IntersectionObserver' in window);   /* is the row on screen? the 4 second countdown only runs while it is, and starts fresh each time the row scrolls into view */
function wsched(){clearTimeout(wauto);if(wuser||wreduce||!wvis||wmax()<2)return;wauto=setTimeout(wtick,4000)}
if(!wvis)new IntersectionObserver(function(es){var on=es[es.length-1].isIntersecting;if(on===wvis)return;wvis=on;if(on)wsched();else clearTimeout(wauto)},{threshold:.35}).observe(wr);
function wtick(){if(wuser)return;var r=wr.getBoundingClientRect();if(whov||wdrag||wgl||document.hidden||r.bottom<0||r.top>innerHeight){wsched();return}
if(wr.scrollLeft>=wmax()-2)return;wslide()}
function wtake(){wuser=true;clearTimeout(wauto)}
/* the thin scroll bar under the carousel (large screens): its pink knob is as wide as the part of the row you can see (--w), and slides along as the row moves (--p), whether you drag it, swipe it or it slides by itself */
var wbarEl=document.querySelector('.wbar'),wthumb=wbarEl&&wbarEl.firstElementChild;
function wbarSync(){if(!wthumb)return;var m=wmax(),cw=wr.clientWidth,sw=wr.scrollWidth;
if(m<2||sw<=0){wbarEl.style.visibility='hidden';return}
wbarEl.style.visibility='';var w=Math.min(1,cw/sw),p=Math.max(0,Math.min(1,wr.scrollLeft/m));
wbarEl.style.setProperty('--w',w.toFixed(4));wbarEl.style.setProperty('--p',p.toFixed(4))}
/* the knob can be dragged (or the line clicked): the row follows the knob exactly while you hold it, and when you let go it glides to the nearest card position, with the same slight overshoot as the other carousel movements */
var wbd=null;
function wbarPlace(x){var r=wbarEl.getBoundingClientRect(),kd=wthumb.offsetWidth,travel=r.width-2-4-kd,p=(x-wbd.off-(r.left+1)-2-kd/2)/travel;
p=Math.max(0,Math.min(1,p));wr.scrollLeft=p*wmax()}
if(wthumb){
wbarEl.addEventListener('pointerdown',function(e){if(e.button||wmax()<2)return;e.preventDefault();wtake();
cancelAnimationFrame(wraf);cancelAnimationFrame(wsp);wspr=false;wset(0);wgl=false;wr.style.scrollSnapType='none';
var kr=wthumb.getBoundingClientRect(),onKnob=e.clientX>=kr.left&&e.clientX<=kr.right;
wbd={off:onKnob?e.clientX-(kr.left+kr.width/2):0};
try{wbarEl.setPointerCapture(e.pointerId)}catch(x){}
wbarEl.classList.add('drag');wbarPlace(e.clientX)});
wbarEl.addEventListener('pointermove',function(e){if(wbd)wbarPlace(e.clientX)});
function wbarEnd(){if(!wbd)return;wbd=null;wbarEl.classList.remove('drag');
var t=wtargets();wtgt=t[wnear(wr.scrollLeft)];
if(wreduce||Math.abs(wtgt-wr.scrollLeft)<4)glide(wtgt,340);else wgo(wtgt,340,10)}
wbarEl.addEventListener('pointerup',wbarEnd);wbarEl.addEventListener('pointercancel',wbarEnd)}
if(wthumb){wr.addEventListener('scroll',wbarSync,{passive:true});window.addEventListener('resize',wbarSync);window.addEventListener('load',wbarSync);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(wbarSync);wbarSync()}
wsched();window.addEventListener('load',wsched);
if(matchMedia('(hover:hover)').matches){wr.addEventListener('mouseenter',function(){whov=true});wr.addEventListener('mouseleave',function(){whov=false})}
wr.addEventListener('touchstart',wtake,{passive:true});wr.addEventListener('wheel',wtake,{passive:true});
/* click and drag with a mouse: the cards follow the pointer (and stop at the ends), then glide to the nearest resting place when you let go */
wr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button||wmax()<2)return;wtake();cancelAnimationFrame(wraf);cancelAnimationFrame(wsp);wspr=false;wset(0);wgl=false;wdrag={x:e.clientX,s:wr.scrollLeft,m:0};wr.style.scrollSnapType='none';wr.classList.add('drag')});
window.addEventListener('pointermove',function(e){if(!wdrag)return;var dx=e.clientX-wdrag.x;wdrag.m=Math.max(wdrag.m,Math.abs(dx));var w=wdrag.s-dx,m=wmax(),ex=w<0?-w:(w>m?w-m:0);wr.scrollLeft=Math.max(0,Math.min(m,w));wset(ex?(w<0?1:-1)*130*(1-Math.exp(-ex/320)):0)});   /* past an end it gets harder and harder to pull */
function wend(){if(!wdrag)return;var d=wdrag,t=wtargets(),s=t.length>1?t[1]-t[0]:wr.clientWidth,i=wnear(d.s),moved=(wr.scrollLeft-d.s)/s;wdrag=null;wr.classList.remove('drag');
if(Math.abs(moved)>.15)i+=(moved>0?1:-1)*Math.max(1,Math.round(Math.abs(moved)));
i=Math.max(0,Math.min(t.length-1,i));wtgt=t[i];if(wov||wreduce||Math.abs(wtgt-wr.scrollLeft)<4){glide(wtgt,340);if(wov)wspring()}else wgo(wtgt,340,10);   /* same 10px overshoot as the automatic slide */
if(d.m>5)wr.addEventListener('click',function k(e){e.stopPropagation();e.preventDefault();wr.removeEventListener('click',k,true)},true)}   /* a drag that ends over a card shouldn't also open it */
window.addEventListener('pointerup',wend);window.addEventListener('pointercancel',wend);
wr.addEventListener('dragstart',function(e){e.preventDefault()});

/* roles accordion */
document.getElementById('roles').innerHTML=live(ROLES).map(function(r,i){
return '<div class="role"><button class="rh" aria-expanded="false" aria-controls="rp'+i+'"><b>'+r.role+'</b><em>'+r.org.split(' | ').concat(r.years).join('<span class="sep" aria-hidden="true"></span>')+'</em></button><div class="rp" id="rp'+i+'" role="region"><div class="rpi"><p>'+r.desc+'</p></div></div></div>'}).join('');
/* about picture: each row can have its own picture (set img in content.js); it fades in while that row is open, and the default shows when all rows are closed */
var RS=live(ROLES),pw=document.querySelector('.pw'),pf=document.querySelector('.pf'),base=pf.querySelector('img.photo'),pl=document.querySelector('.plabel'),L0=pl.textContent;
var turn=RS.map(function(){return -1}),cnt=RS.map(function(){return 0});   /* a row can have one picture (img:"...") or several (img:["a","b"]); with several, they take turns each time the row is opened */
RS.forEach(function(r,i){[].concat(r.img||[]).forEach(function(src,k){var im=document.createElement('img');im.className='photo alt';im.src=B+src;im.alt=r.alt||'';im.setAttribute('data-i',i);im.setAttribute('data-k',k);pf.appendChild(im);cnt[i]++})});
/* switching pictures. Every extra picture sits stacked on top of the default one. The picture being shown fades IN (a short animation) on top of whatever was showing, which stays fully visible underneath until the new one is completely covering it, and is then switched off instantly. Closing a row fades the current picture OUT over the default. If you click again part-way through, the picture picks up from exactly how visible it is right now, so nothing ever jumps back to an earlier picture. */
var clr=0,topPic=null;
function picHide(im){im.classList.remove('show','fi','fo');im.style.zIndex=''}
function picOpacity(im){return im.classList.contains('show')?getComputedStyle(im).opacity:'0'}
function showPic(i){var all=[].slice.call(pf.querySelectorAll('img.alt')),t=null;if(i>-1&&cnt[i])turn[i]=(turn[i]+1)%cnt[i];
all.forEach(function(im){if(i>-1&&+im.getAttribute('data-i')===i&&+im.getAttribute('data-k')===turn[i])t=im});
clearTimeout(clr);
if(t){
 var from=picOpacity(t);
 all.forEach(function(im){if(im!==t&&im!==topPic)picHide(im)});
 if(topPic&&topPic!==t)topPic.classList.remove('fi','fo');   /* the picture that was showing is held fully visible underneath */
 t.classList.remove('fi','fo');t.style.setProperty('--o',from);void t.offsetWidth;
 t.classList.add('show','fi');topPic=t;
 var prev=all.filter(function(im){return im!==t&&im.classList.contains('show')});prev.forEach(function(im){im.style.zIndex='0'});t.style.zIndex='2';
 clr=setTimeout(function(){all.forEach(function(im){if(im!==t)picHide(im)});t.classList.remove('fi')},650)
}else if(topPic){
 var cur=topPic,o=picOpacity(cur);
 all.forEach(function(im){if(im!==cur)picHide(im)});
 cur.classList.remove('fi','fo');cur.style.setProperty('--o',o);void cur.offsetWidth;cur.classList.add('fo');
 clr=setTimeout(function(){picHide(cur);if(topPic===cur)topPic=null},650)}
pl.textContent=(i>-1&&RS[i].label)||L0}
var R=document.getElementById('roles'),rows=[].slice.call(R.children),n=rows.length,
rhs=rows.map(function(x){return x.querySelector('.rh')}),rps=rows.map(function(x){return x.querySelector('.rp')}),
reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var PAD=padNow(),GAP=gapNow();function padNow(){return parseFloat(getComputedStyle(R).getPropertyValue('--rp'))||24}function gapNow(){return parseFloat(getComputedStyle(R).getPropertyValue('--gap'))||18}
function bt(i){return i>0?PAD:0}function bb(i){return i<n-1?PAD:0}   /* the normal space above / below each row's title (set in the CSS, and smaller on phones) */
var cur={p:rows.map(function(){return 0}),t:rows.map(function(_,i){return bt(i)}),b:rows.map(function(_,i){return bb(i)}),s:rows.map(function(){return 1}),g:rows.map(function(){return 1})},openI=-1,raf=0;
/* where everything should end up for a given open row (o = -1 means all closed). The open row grows by E; the other rows give up exactly E of their spacing, so the whole list keeps one fixed height */
/* the height of each row's two text lines at full size (measured with the row's own spacing taken away) */
function textHeights(){return rhs.map(function(h){var sp=h.style.paddingTop,sb=h.style.paddingBottom,ss=h.style.getPropertyValue('--s'),sg=h.style.getPropertyValue('--g');h.style.paddingTop='0px';h.style.paddingBottom='0px';h.style.setProperty('--s','1');h.style.setProperty('--g','1');var v=h.getBoundingClientRect().height;h.style.paddingTop=sp;h.style.paddingBottom=sb;if(ss)h.style.setProperty('--s',ss);else h.style.removeProperty('--s');if(sg)h.style.setProperty('--g',sg);else h.style.removeProperty('--g');return v})}
/* while a row is open, every OTHER row gives up exactly the same number of pixels (d), however tall it is, so which row is open never changes the size of the shrunk rows or moves them. The text and the space between a row's two lines shrink by the SAME proportion (r) on every row (so they always look alike), and the spacing above and below each row takes up the rest of that row's d. */
var TH=[],lastD=0;
function targets(o,dd){var T={p:[],t:[],b:[],s:[],g:[]},i,E=0,d=0,H=0,m=0,f,r=1,fr=0;TH=textHeights();
for(i=0;i<n;i++)fr+=TH[i];fr=2*PAD+fr/n;   /* a typical full row, the same whichever row is open */
if(o>-1){H=rows[o].querySelector('.rpi').scrollHeight;E=H+GAP-bb(o);m=n-1;d=E/m;if(dd!==undefined)d=dd;
d=Math.max(0,Math.min(d,.6*fr));lastD=d;T.m=m;r=1-d/fr}
for(i=0;i<n;i++){var on=i===o||o<0,pr=1,pad=bt(i)+bb(i);if(!on&&pad>0)pr=Math.max(0,1-(d-(1-r)*TH[i])/pad);
T.p.push(i===o?H:0);T.t.push(i===o?bt(i):bt(i)*pr);T.b.push(i===o?GAP:bb(i)*pr);T.s.push(on?1:Math.pow(r,.4));T.g.push(on?1:r)}
return T}
function paint(S){for(var i=0;i<n;i++){rps[i].style.height=Math.max(0,S.p[i])+'px';rps[i].style.visibility=S.p[i]>.5?'visible':'hidden';rhs[i].style.paddingTop=Math.max(0,S.t[i])+'px';rhs[i].style.paddingBottom=Math.max(0,S.b[i])+'px';rhs[i].style.setProperty('--s',Math.max(0,S.s[i]).toFixed(4));rhs[i].style.setProperty('--g',Math.max(.05,S.g[i]).toFixed(4))}}
/* a final check: lay the finished state out for real, measure the whole list, and nudge the shrink amount so the list ends up exactly as tall as when every row is closed (unless the shrinking has hit its limit, e.g. a very long description on a phone) */
function fit(o,T,from){if(o<0)return T;var box=rows[0].parentNode,r,h0,h1,d=lastD;paint(targets(-1));h0=box.getBoundingClientRect().height;for(r=0;r<6;r++){paint(T);h1=box.getBoundingClientRect().height;if(Math.abs(h1-h0)<.04||!T.m)break;d=d+(h1-h0)/T.m;T=targets(o,d)}paint(from);return T}
/* one single animation moves every row together, so nothing moves out of step. */
function go(o,instant){var from={p:cur.p.slice(),t:cur.t.slice(),b:cur.b.slice(),s:cur.s.slice(),g:cur.g.slice()},to=targets(o),t0=null,dur=480;cancelAnimationFrame(raf);to=fit(o,to,from);
if(instant||reduce){cur=to;paint(cur);return}
function tick(ts){if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-u,4),k,i,c={p:[],t:[],b:[],s:[],g:[]};
for(i=0;i<n;i++){c.p.push(from.p[i]+(to.p[i]-from.p[i])*e);c.t.push(from.t[i]+(to.t[i]-from.t[i])*e);c.b.push(from.b[i]+(to.b[i]-from.b[i])*e);c.s.push(from.s[i]+(to.s[i]-from.s[i])*e);c.g.push(from.g[i]+(to.g[i]-from.g[i])*e)}
cur=c;paint(cur);if(u<1)raf=requestAnimationFrame(tick)}
raf=requestAnimationFrame(tick)}
function setOpen(r){var o=r?rows.indexOf(r):-1;openI=o;rows.forEach(function(x,i){var on=i===o;x.classList.toggle('is-open',on);rhs[i].setAttribute('aria-expanded',on)});showPic(o);go(o)}
window.addEventListener('resize',function(){PAD=padNow();GAP=gapNow();go(openI,true)});   /* text wraps differently at a new width, so re-fit straight away */
/* click anywhere on a row (the title line or the description) to open it; only one row is open at a time, and clicking the open row closes it */
R.addEventListener('click',function(e){var r=e.target.closest('.role');if(!r)return;setOpen(r.classList.contains('is-open')?null:r)});

/* keep the about picture and its caption where they are: the left column is held at the height of the list with every row closed, so opening a row no longer pushes the picture down */
var leftCol=document.querySelector('#about .left'),h2=leftCol.querySelector('h2'),bio=leftCol.querySelector('.bio');
/* on wide screens the picture keeps its 5:3 shape and is sized so that its bottom edge lands exactly level with the bottom of the last job row (the left side is made as tall as the right side) */
function pinPic(){if(!window.matchMedia('(min-width:761px)').matches){leftCol.style.minHeight='';pw.style.width='';pw.style.marginLeft='';pl.style.right='';pl.style.maxWidth='';return}
var h=0,i,cs,ps=bio.querySelectorAll('p'),txt,bw,Wi;
for(i=0;i<n;i++){cs=getComputedStyle(rhs[i]);h+=rhs[i].offsetHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)+bt(i)+bb(i)+(i<n-1?1:0)}
h+=parseFloat(getComputedStyle(R).paddingTop);   /* the right-hand column: its top space plus the closed list */
txt=h2.offsetHeight+18;for(i=0;i<ps.length;i++)txt+=ps[i].offsetHeight+18;   /* heading, the paragraphs, and the gaps between them */
bw=bio.clientWidth;Wi=Math.max(160,Math.min(bw,(h-txt)*5/3));
pw.style.width=Wi+'px';pw.style.marginLeft='auto';pl.style.right=(Wi+16)+'px';pl.style.maxWidth=Math.max(60,bw-Wi-16)+'px';
leftCol.style.minHeight=h+'px'}
pinPic();window.addEventListener('resize',pinPic);window.addEventListener('load',pinPic);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pinPic);
/* the big name is scaled so its longest line (RAVILIOUS) fills 4.5 of the 6 grid columns on larger screens, and the full page width on small screens */
var heroH1=document.querySelector('.hero h1'),heroW=document.querySelector('.hero .w');
function fitName(){if(!heroH1||!heroW)return;
if(!window.matchMedia('(max-width:760px)').matches){   /* larger screens: the word RAVILIOUS fills 4.5 of the 6 grid columns (4 full columns + half of the fifth, with the four 32px gutters before the halfway point) */
var cs2=getComputedStyle(heroW),av=heroW.clientWidth-parseFloat(cs2.paddingLeft)-parseFloat(cs2.paddingRight),tg=4.5*((av-160)/6)+128;
heroH1.style.fontSize='100px';var ln=heroH1.lastChild,rg=document.createRange();rg.selectNodeContents(ln);var w5=rg.getBoundingClientRect().width;
if(w5>0&&av>0)heroH1.style.fontSize=(100*tg/w5).toFixed(2)+'px';else heroH1.style.fontSize='';return}
var cs=getComputedStyle(heroW),avail=heroW.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),w;
heroH1.style.fontSize='100px';w=heroH1.scrollWidth;   /* how wide the longest line is at 100px */
if(w>0&&avail>0)heroH1.style.fontSize=(100*avail/w*.995).toFixed(2)+'px'}
fitName();window.addEventListener('resize',fitName);window.addEventListener('load',fitName);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitName);if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',fitName);


/* testimonials */
var qs=live(QUOTES),rail=document.getElementById('rail'),dots=document.getElementById('dots'),N=qs.length,loop=N>1;
/* the cards are laid out three times in a row (the middle set is the "real" one) so there is always a card before and after; the view quietly jumps back to the middle set when you drift out of it, so it loops forever */
function card(q,hide){return '<figure class="quote"'+(hide?' aria-hidden="true"':'')+'><q>'+q.text+'</q><figcaption class="who">'+q.name+'<span>'+q.role.split(/,[ \u00a0]+/).map(function(t){return t.replace(/[ \u00a0]+/g,'\u00a0')}).join(', ')+'</span></figcaption></figure>'}   /* the job title only ever wraps after a comma, so e.g. "Industrial Design Lead," stays together on one line */
rail.innerHTML=(loop?qs.map(function(q){return card(q,1)}).join(''):'')+qs.map(function(q){return card(q,0)}).join('')+(loop?qs.map(function(q){return card(q,1)}).join(''):'');
dots.innerHTML=qs.map(function(q,i){return '<button aria-label="Testimonial '+(i+1)+'" data-i="'+i+'"></button>'}).join('');
function step(){return rail.children.length>1?rail.children[1].offsetLeft-rail.children[0].offsetLeft:rail.children[0].offsetWidth+12}
function pos(){return Math.round(rail.scrollLeft/step())}
function which(){var n=pos();return loop?((n%N)+N)%N:Math.max(0,Math.min(N-1,n))}
/* the centre card is full strength; cards either side are dimmed (text and all) the further they are from the centre */
function upd(){var s=step(),n=which(),fade=window.matchMedia('(max-width:760px)').matches?.1:.2;   /* how much the side cards are dimmed: 20% on larger screens, a gentler 10% on small ones */
[].forEach.call(dots.children,function(b,i){b.setAttribute('aria-current',i===n)});
[].forEach.call(rail.children,function(c,i){c.style.opacity=(1-fade*Math.min(1,Math.abs(rail.scrollLeft/s-i))).toFixed(3)})}
/* jump by exactly one set of cards: the cards look identical either side of the jump, so nobody sees it */
function recentre(){if(!loop)return;var set=N*step();if(rail.scrollLeft<set*.5||rail.scrollLeft>=set*1.5){rail.style.scrollSnapType='none';rail.scrollLeft+=rail.scrollLeft<set*.5?set:-set;requestAnimationFrame(function(){rail.style.scrollSnapType='';upd()})}}
window.addEventListener('resize',function(){upd()});
var settle=0;rail.addEventListener('scroll',function(){upd();clearTimeout(settle);settle=setTimeout(recentre,140)});
window.addEventListener('resize',function(){if(loop){rail.style.scrollSnapType='none';rail.scrollLeft=(N+which())*step();requestAnimationFrame(function(){rail.style.scrollSnapType=''})}upd()});
if(loop){rail.style.scrollSnapType='none';rail.scrollLeft=N*step();requestAnimationFrame(function(){rail.style.scrollSnapType='';upd()})}
upd();
dots.addEventListener('click',function(e){var i=e.target.getAttribute&&e.target.getAttribute('data-i');if(i===null||i===undefined)return;i=+i;
var d=i-which();if(loop){if(d>N/2)d-=N;else if(d<-N/2)d+=N}   /* take the shortest way round */
tgo((pos()+d)*step(),340+60*(Math.abs(d)-1),6)});
/* gliding to a card: a quick slow-in slow-out glide that runs 6px past the card and then settles back with the same soft spring as the work carousel */
var drag=null,snapBack=0,tgl=0,tsp=0,treduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tstop(){cancelAnimationFrame(tgl);cancelAnimationFrame(tsp)}
function tgo(to,dur,O){tstop();clearTimeout(snapBack);tsched();var from=rail.scrollLeft;
if(treduce||Math.abs(to-from)<4||!loop){rail.scrollTo({left:to,behavior:treduce?'auto':'smooth'});snapBack=setTimeout(function(){rail.style.scrollSnapType=''},600);return}
rail.style.scrollSnapType='none';var d=to>=from?1:-1,tot=to+d*O-from,t0=null;
function tk(ts){if(t0===null)t0=ts;var u=Math.min(1,(ts-t0)/dur),p=from+tot*(.5-Math.cos(Math.PI*u)/2);rail.scrollLeft=p;if(u<1)tgl=requestAnimationFrame(tk);else back(to,p-to)}
function back(to,x){var v=0,t1=0;function st(ts){var dt=t1?Math.min(.05,(ts-t1)/1000):.016;t1=ts;v+=(170*(0-x)-19*v)*dt;x+=v*dt;if(Math.abs(x)<.5&&Math.abs(v)<20){rail.scrollLeft=to;rail.style.scrollSnapType='';return}rail.scrollLeft=to+x;tsp=requestAnimationFrame(st)}tsp=requestAnimationFrame(st)}
tgl=requestAnimationFrame(tk)}
rail.addEventListener('touchstart',function(){tsched();if(tgl||tsp){tstop();rail.style.scrollSnapType=''}},{passive:true});
/* every 8 seconds the testimonials move on by one card (and keep going round, since the row loops). It waits while the mouse is over the row, while the tab is hidden or the row is off screen, and the 8 seconds start again whenever you drag, swipe, scroll or click a dot. */
var tauto=0,thov=false;
function tsched(){clearTimeout(tauto);if(!loop||treduce)return;tauto=setTimeout(ttick,8000)}
function ttick(){var r=rail.getBoundingClientRect();if(thov||drag||document.hidden||r.bottom<0||r.top>innerHeight){tsched();return}tgo((pos()+1)*step(),340,6)}
if(matchMedia('(hover:hover)').matches){rail.addEventListener('mouseenter',function(){thov=true});rail.addEventListener('mouseleave',function(){thov=false;tsched()})}
rail.addEventListener('wheel',tsched,{passive:true});tsched();
/* click and drag with a mouse: the cards follow the pointer, then glide to the nearest card when you let go */
rail.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;tstop();clearTimeout(snapBack);drag={x:e.clientX,s:rail.scrollLeft,m:0};rail.style.scrollSnapType='none';rail.classList.add('drag')});
window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(dx));rail.scrollLeft=drag.s-dx});
function endDrag(){if(!drag)return;var d=drag,s=step(),start=Math.round(d.s/s),moved=(rail.scrollLeft-d.s)/s,to=start;drag=null;rail.classList.remove('drag');
if(Math.abs(moved)>.15)to=start+(moved>0?1:-1)*Math.max(1,Math.round(Math.abs(moved)));
tgo(to*s,340+60*(Math.abs(to-start)-1<0?0:Math.abs(to-start)-1),6);
if(d.m>5)rail.addEventListener('click',function k(e){e.stopPropagation();e.preventDefault();rail.removeEventListener('click',k,true)},true)}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
rail.addEventListener('dragstart',function(e){e.preventDefault()});

/* scroll reveal: each section fades up as it scrolls into view (the header block has its own drop-in, see home.css) */
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});
/* the project thumbnails are revealed one by one (so row by row as you scroll); everything else in the work section just fades up with the heading */
[].forEach.call(document.querySelectorAll('.sec:not(.hero):not(#work)>.w,.end>.w,#work h2,#work .sub,#projects>*'),function(el){el.classList.add('rv');
if(el.parentNode.id==='projects'&&el.offsetLeft>el.parentNode.firstElementChild.offsetLeft+4)el.style.transitionDelay='.12s';   /* the second card in a row follows a beat after the first */
io.observe(el)})}

/* hover zoom + cursor parallax on thumbnails and the about photo */
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
document.querySelectorAll('.card,.pw').forEach(function(c){var s=c.querySelector('.slot')||c;
function cl(v){return Math.max(-.5,Math.min(.5,v)).toFixed(3)}
c.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();c.style.setProperty('--px',cl((e.clientX-r.left)/r.width-.5));c.style.setProperty('--py',cl((e.clientY-r.top)/r.height-.5))});
c.addEventListener('mouseleave',function(){c.style.setProperty('--px',0);c.style.setProperty('--py',0)})})}
})();
/* work cards: when ANY card's title has to run onto two lines, the labels on ALL the cards move to a line underneath their titles (the same layout the cards use on small screens), so the cards always match */
(function(){function capFit(){var caps=[].slice.call(document.querySelectorAll('.card .cap')),flip=false;caps.forEach(function(c){c.classList.remove('stack')});
caps.forEach(function(c){var n=c.firstChild;if(!n||n.nodeType!==3)return;var r=document.createRange();r.selectNodeContents(n);var tops={};[].forEach.call(r.getClientRects(),function(q){tops[Math.round(q.top)]=1});if(Object.keys(tops).length>1)flip=true});
if(flip)caps.forEach(function(c){c.classList.add('stack')})}
capFit();window.addEventListener('resize',capFit);window.addEventListener('load',capFit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(capFit)})();

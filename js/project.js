/* project.js : builds EVERY project page from the same template + the project's entry in content.js.
   The page says which project it is with <body data-project="slug"> */
(function(){
var B=document.body.getAttribute('data-base')||'';
var slug=document.body.getAttribute('data-project');
function live(a){return a.filter(function(x){return x.visible}).sort(function(a,b){return a.order-b.order})}
var list=live(PROJECTS),P=null;
PROJECTS.forEach(function(p){if(p.slug===slug)P=p});
var main=document.getElementById('blocks');
if(!P){document.getElementById('title').textContent='Project not found';return}

document.title=P.title+' – Olly Ravilious';
document.getElementById('title').innerHTML=P.title.replace(': ',':<br>');

function img(src,alt,cls){return '<div class="slot'+(cls?' '+cls:'')+'">'+(src?'<img src="'+B+src+'" alt="'+(alt||'')+'">':'')+'</div>'}

/* 1. project header block: big picture + details */
var H=P.head,rows=[['Role',H.role],['Category',H.category],['Year',H.year]];
/* the Overview text (the first text block) lives in the header sidebar, under Year */
var blocks=P.blocks.slice(),ovb=null;if(blocks[0]&&blocks[0].type==='text')ovb=blocks.shift();
var out='<section class="hero"><div class="w"><div class="hero-in">'+img(H.src,P.title,'herop').replace(/<\/div>$/,'<div class="htags">'+[].concat(P.cardTag||P.tag||[]).map(function(t){return '<span>'+t+'</span>'}).join('')+'</div></div>')+
'<div class="side"><dl class="meta">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('')+(ovb?'<div class="ovw"><dd>'+ovb.text.split('|').map(function(t){return '<p>'+t+'</p>'}).join('')+'</dd></div>':'')+'</dl>'+
(H.caption?'<p class="hcap">'+H.caption+'</p>':'')+'</div></div></div></section>';

/* 2. content blocks */
out+=blocks.map(function(b,i){
var h='',c='sec';
if(b.type==='text'){c+=' ov';h='<div class="w"><div class="row one"><div class="txt"><h2>'+b.title+'</h2><p>'+b.text+'</p></div></div></div>'}
if(b.type==='split'){h='<div class="w"><div class="row"><div class="txt"><h2>'+b.title+'</h2><p>'+b.text+'</p></div><div class="media'+(b.tall?' tall':'')+'">'+img(b.src,b.title)+'</div></div></div>'}
if(b.type==='grid'){h='<div class="w"><div class="txt"><h2>'+b.title+'</h2>'+(b.sub?'<p>'+b.sub+'</p>':'')+'</div><div class="cards">'+b.items.map(function(it){return '<div class="card">'+img(it.src,it.t)+'<div class="ct"><h3>'+it.t+'</h3><p>'+it.d+'</p></div></div>'}).join('')+'</div></div>'}
return '<section class="'+c+'">'+h+'</section>'}).join('');
main.innerHTML=out;

/* 3. other projects: the rest of the work, in a row that scrolls sideways when there are more than two */
var others=list.filter(function(x){return x!==P}).concat(P?[P]:[]);   /* the other projects first, then the one you're on, last */
var nx=document.getElementById('next');
if(others.length){var oc=function(o,hide){return '<a class="next" href="'+B+'projects/'+o.slug+'.html"'+(hide?' aria-hidden="true" tabindex="-1"':'')+'>'+img(o.thumb,o.title)+'<div class="nt"><span class="tt">'+o.title.replace(/^([^:]+:)\s+(.+)$/,'<i>$1</i> <i>$2</i>')+'</span><div class="tags">'+[].concat(o.cardTag||o.tag).map(function(t){return '<span>'+t+'</span>'}).join('')+'</div></div></a>'},ol=others.length>1;
nx.innerHTML='<div class="w"><div class="row"><div class="txt"><h2>Other work</h2><p>A selection of projects across UX/UI, branding and advertising.</p></div><div><div class="rail" id="orail">'+(ol?others.map(function(o){return oc(o,1)}).join(''):'')+others.map(function(o){return oc(o,0)}).join('')+(ol?others.map(function(o){return oc(o,1)}).join(''):'')+'</div><div class="dots"><div id="odots">'+others.map(function(o,i){return '<button aria-label="'+o.title+'" data-i="'+i+'"></button>'}).join('')+'</div></div></div></div></div>'}else{nx.style.display='none'}
})();
/* the title is sized somewhere between the old project size and the home page name.
   On desktop every project page uses the SAME size: the biggest size at which the longest line of ANY project title still fits (so the titles never differ from page to page).
   On small screens each title is sized to fit its own page, never more than 2 lines. */
(function(){
var h=document.getElementById('title'),small=matchMedia('(max-width:760px)');
function w100(txt){var t=document.createElement('span'),cs=getComputedStyle(h);
t.textContent=txt;t.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-weight:800;font-size:100px;letter-spacing:-.04em;font-family:'+cs.fontFamily;
document.body.appendChild(t);var w=t.getBoundingClientRect().width;document.body.removeChild(t);return w}
function widest(title){var m=0;title.replace(': ',':\n').split('\n').forEach(function(l){m=Math.max(m,w100(l))});return m}
function fit(){h.style.fontSize='';var avail=h.clientWidth;if(!avail)return;
var fs;
if(!small.matches){fs=132;   /* the full size until the longest title line would no longer fit the screen width; only then does it scale down */
PROJECTS.filter(function(x){return x.visible}).forEach(function(p){var w=widest(p.title);if(w>0)fs=Math.min(fs,100*avail/w*.995)})}
else{fs=.63*100*avail/w100('RAVILIOUS')*.995;var mx=0;h.innerText.split(/\s+/).forEach(function(x){if(x)mx=Math.max(mx,w100(x))});
if(mx>0)fs=Math.min(fs,100*avail/mx*.995)}
h.style.fontSize=fs.toFixed(2)+'px';
for(var i=0;i<40&&h.getBoundingClientRect().height>fs*.92*2.05;i++){fs*=.96;h.style.fontSize=fs.toFixed(2)+'px'}}
fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)})();

/* if the header details column (Role, Category, Year, Overview + caption) would end up taller than the hero picture, the caption moves under the picture instead, left aligned */
(function(){
var box=document.querySelector('.hero-in');if(!box)return;
var pic=box.querySelector('.slot'),meta=box.querySelector('.meta'),cap=box.querySelector('.hcap');if(!pic||!meta||!cap)return;
function check(){box.classList.remove('capbelow');
var need=meta.offsetHeight+12+cap.offsetHeight;
if(innerWidth>820&&need>pic.offsetHeight)box.classList.add('capbelow')}
check();addEventListener('resize',check);addEventListener('load',check);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(check)})();


/* OTHER PROJECTS carousel behaviour: this is the testimonials carousel from the home page, working on the project cards */
(function(){
var rail=document.getElementById('orail'),dots=document.getElementById('odots');if(!rail||!dots)return;
var N=dots.children.length,loop=N>1;
function step(){return rail.children.length>1?rail.children[1].offsetLeft-rail.children[0].offsetLeft:rail.children[0].offsetWidth+12}
function pos(){return Math.round(rail.scrollLeft/step())}
function which(){var n=pos();return loop?((n%N)+N)%N:Math.max(0,Math.min(N-1,n))}
/* the centre card is full strength; cards either side are dimmed (text and all) the further they are from the centre */
function upd(){var s=step(),n=which();[].forEach.call(dots.children,function(b,i){b.setAttribute('aria-current',i===n)});
[].forEach.call(rail.children,function(c,i){c.style.setProperty('--d',Math.min(1,Math.abs(rail.scrollLeft/s-i)).toFixed(3))})}
/* jump by exactly one set of cards: the cards look identical either side of the jump, so nobody sees it */
function recentre(){if(!loop)return;var set=N*step();if(rail.scrollLeft<set*.5||rail.scrollLeft>=set*1.5){rail.style.scrollSnapType='none';rail.scrollLeft+=rail.scrollLeft<set*.5?set:-set;requestAnimationFrame(function(){rail.style.scrollSnapType='';upd()})}}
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
})();

/* hover zoom + cursor parallax on the pictures (same as the home page thumbnails): the picture shifts a little towards where the mouse is */
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
document.querySelectorAll('.card,.next,.media,.hero .slot').forEach(function(c){var s=c.classList.contains('slot')?c:c.querySelector('.slot')||c;
function cl(v){return Math.max(-.5,Math.min(.5,v)).toFixed(3)}
c.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();c.style.setProperty('--px',cl((e.clientX-r.left)/r.width-.5));c.style.setProperty('--py',cl((e.clientY-r.top)/r.height-.5))});
c.addEventListener('mouseleave',function(){c.style.setProperty('--px',0);c.style.setProperty('--py',0)})})}

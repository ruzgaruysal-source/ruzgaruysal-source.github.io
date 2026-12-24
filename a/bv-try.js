/* BeVibome "Try it" demos: one small hands-on illustration per product, placed under the buy buttons. */
(function(){
var H=(location.pathname.match(/\/products\/([^\/]+)/)||[])[1];if(!H)return;
var NAVY='#0c1734',ICE='#bcd6ff',CORAL='#ff8a65',W='#ffffff';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var css='.bvtry{margin:22px 0 6px;padding:18px 16px 16px;background:'+NAVY+';border-radius:18px;color:'+W+';text-align:center;font-family:inherit}'+
'.bvtry h3{margin:0 0 4px;font-size:19px;font-weight:800;color:'+W+';letter-spacing:.01em}'+
'.bvtry p.s{margin:0 0 14px;font-size:14px;color:'+ICE+'}'+
'.bvtry .st{position:relative;width:100%;max-width:440px;margin:0 auto;aspect-ratio:16/10;border-radius:12px;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:#f4f6f8}'+
'.bvtry .st svg{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.bvtry .tg{position:absolute;top:10px;font:700 11px ui-monospace,Menlo,monospace;letter-spacing:.06em;background:'+NAVY+';color:'+ICE+';padding:4px 9px;border-radius:99px;pointer-events:none}'+
'.bvtry .msg{min-height:22px;margin:12px 0 0;font-weight:700;font-size:15px;color:'+W+'}'+
'.bvtry .note{margin:6px 0 0;font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#7f93c0}'+
'.bvtry button.bt{margin-top:12px;font:800 14px inherit;font-family:inherit;padding:12px 22px;border-radius:12px;border:0;background:'+CORAL+';color:'+NAVY+';cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none}'+
'.bvtry button.bt:focus-visible,.bvtry .st:focus-visible{outline:3px solid '+ICE+';outline-offset:3px}'+
'@keyframes bvspin{to{transform:rotate(360deg)}}@keyframes bvdrip{0%{transform:translateY(-30px);opacity:0}30%{opacity:1}100%{transform:translateY(120px);opacity:0}}';
function box(t,s){var d=document.createElement('section');d.className='bvtry';d.setAttribute('aria-label',t);d.innerHTML='<style>'+css+'</style><h3>'+t+'</h3><p class="s">'+s+'</p><div class="st" tabindex="0"></div><div class="msg" aria-live="polite"></div><div class="note">ILLUSTRATION</div>';return d}
function place(d){var a=document.querySelector('.buy-buttons-block')||document.querySelector('product-form-component')||document.querySelector('h1');if(!a)return false;a.parentNode.insertBefore(d,a.nextSibling);return true}
function pt(el,e){var r=el.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}}
var NS='http://www.w3.org/2000/svg';

/* 1) Scrubber: before / after grout slider */
function scrub(){
var d=box('Swipe to scrub','Drag the line across the tiles.'),st=d.querySelector('.st'),msg=d.querySelector('.msg');
var grout='M0 100H640M0 200H640M0 300H640M160 0V100M480 0V100M0 100M320 100V200M160 200V300M480 200V300M320 300V400';
var spots='';var P=[[60,50,26],[250,150,34],[400,250,30],[560,60,22],[110,250,20],[520,350,26],[300,340,18],[200,60,16],[600,180,20]];P.forEach(function(p){spots+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="#8a7550"/>'});
st.innerHTML='<svg viewBox="0 0 640 400" preserveAspectRatio="none"><rect width="640" height="400" fill="#f4f6f8"/><path d="'+grout+'" stroke="#c9d1dc" stroke-width="6" fill="none"/><g fill="#ffffff" opacity="1"><circle cx="90" cy="40" r="5"/><circle cx="430" cy="140" r="4"/><circle cx="200" cy="240" r="5"/></g></svg>'+
'<div class="dirty" style="position:absolute;inset:0;clip-path:inset(0 50% 0 0)"><svg viewBox="0 0 640 400" preserveAspectRatio="none"><rect width="640" height="400" fill="#d6ccb8"/><path d="'+grout+'" stroke="#4f3d25" stroke-width="11" fill="none"/>'+spots+'</svg></div>'+
'<div class="ln" style="position:absolute;top:0;bottom:0;left:50%;width:4px;margin-left:-2px;background:'+W+'"><div style="position:absolute;top:50%;left:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:'+CORAL+';border:3px solid '+W+'"><svg viewBox="0 0 40 40" style="position:absolute;inset:0;width:100%;height:100%;'+(RM?'':'animation:bvspin .6s linear infinite')+'"><g stroke="'+NAVY+'" stroke-width="2.4" stroke-linecap="round"><path d="M20 8V32M8 20H32M11.5 11.5L28.5 28.5M28.5 11.5L11.5 28.5"/></g></svg></div></div>'+
'<span class="tg" style="left:10px">BEFORE</span><span class="tg" style="right:10px">AFTER</span>';
var dirty=st.querySelector('.dirty'),ln=st.querySelector('.ln'),p=50,done=false;
function set(v){p=Math.max(0,Math.min(100,v));dirty.style.clipPath='inset(0 '+(100-p)+'% 0 0)';ln.style.left=p+'%';st.setAttribute('aria-valuenow',Math.round(p));if(p<4&&!done){done=true;msg.textContent='Spotless. And you never knelt down.'}}
st.setAttribute('role','slider');st.setAttribute('aria-label','Before and after slider');st.setAttribute('aria-valuemin','0');st.setAttribute('aria-valuemax','100');
var dn=false;st.addEventListener('pointerdown',function(e){dn=true;st.setPointerCapture(e.pointerId);set(pt(st,e).x*100)});st.addEventListener('pointermove',function(e){if(dn)set(pt(st,e).x*100)});st.addEventListener('pointerup',function(){dn=false});
st.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){set(p-5);e.preventDefault()}if(e.key==='ArrowRight'){set(p+5);e.preventDefault()}});
set(50);return d}

/* 2) Lint roller: roll over the sweater to pick up the fuzz, then rinse and reuse */
function lint(){
var d=box('Roll the fuzz away','Drag the roller over the sweater.'),st=d.querySelector('.st'),msg=d.querySelector('.msg');
var knit='';for(var y=20;y<400;y+=26)for(var x=14;x<640;x+=26)knit+='<path d="M'+x+' '+y+'l6 8 6-8" stroke="#2d4a8a" stroke-width="2.4" fill="none"/>';
st.style.background='#1f3b75';
st.innerHTML='<svg viewBox="0 0 640 400" preserveAspectRatio="none"><rect width="640" height="400" fill="#1f3b75"/>'+knit+'<g class="fz"></g><g class="rl"><rect x="-70" y="-40" width="140" height="80" rx="14" fill="'+W+'" stroke="'+ICE+'" stroke-width="4"/><rect x="-6" y="34" width="12" height="70" rx="6" fill="'+CORAL+'"/><g class="hair" fill="#8f9aa8"></g></g></svg>';
var svg=st.querySelector('svg'),fz=st.querySelector('.fz'),rl=st.querySelector('.rl'),hair=st.querySelector('.hair'),F=[],N=36,got=0,rx=320,ry=200;
function seed(){fz.innerHTML='';hair.innerHTML='';F=[];got=0;for(var i=0;i<N;i++){var x=40+Math.random()*560,y=40+Math.random()*320,a=Math.random()*180,c=document.createElementNS(NS,'path');c.setAttribute('d','M'+(x-15)+' '+y+'q7 -12 15 -2q8 10 15 -4');c.setAttribute('stroke',i%3?'#e6eaf0':'#f3dfb4');c.setAttribute('stroke-width','5');c.setAttribute('fill','none');c.setAttribute('stroke-linecap','round');c.setAttribute('transform','rotate('+a+' '+x+' '+y+')');fz.appendChild(c);F.push({x:x,y:y,el:c,on:1})}msg.textContent='Fuzz picked up: 0 / '+N;btn.style.display='none';mv(320,200)}
function mv(x,y){rx=x;ry=y;rl.setAttribute('transform','translate('+x+' '+(y-10)+')');var hit=false;F.forEach(function(f){if(f.on&&Math.abs(f.x-x)<74&&Math.abs(f.y-y)<46){f.on=0;f.el.remove();got++;hit=true;var h=document.createElementNS(NS,'circle');h.setAttribute('cx',(Math.random()*96-48).toFixed(1));h.setAttribute('cy',(Math.random()*52-26).toFixed(1));h.setAttribute('r','3.4');hair.appendChild(h)}});if(hit){msg.textContent=got<N?'Fuzz picked up: '+got+' / '+N:'All fuzz gone. Now rinse it.';if(got>=N)btn.style.display='inline-block'}}
var btn=document.createElement('button');btn.className='bt';btn.type='button';btn.textContent='Rinse and reuse';d.insertBefore(btn,d.querySelector('.note'));
btn.onclick=function(){hair.innerHTML='';for(var i=0;i<14;i++){var dr=document.createElementNS(NS,'circle');dr.setAttribute('cx',(rx-50+Math.random()*100).toFixed(0));dr.setAttribute('cy',(ry-120).toFixed(0));dr.setAttribute('r','4');dr.setAttribute('fill',ICE);dr.style.animation=RM?'none':'bvdrip .9s ease-in '+(i*.05)+'s forwards';svg.appendChild(dr);setTimeout(function(dr){dr.remove()}.bind(null,dr),1700)}msg.textContent='Clean and sticky again. No refills, ever.';setTimeout(seed,1900)};
function toV(e){var q=pt(st,e);return[q.x*640,q.y*400]}
var dn=false;st.addEventListener('pointerdown',function(e){dn=true;st.setPointerCapture(e.pointerId);var v=toV(e);mv(v[0],v[1])});st.addEventListener('pointermove',function(e){if(dn){var v=toV(e);mv(v[0],v[1])}});st.addEventListener('pointerup',function(){dn=false});
st.setAttribute('aria-label','Sweater. Use arrow keys to move the roller');st.addEventListener('keydown',function(e){var k={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){e.preventDefault();mv(Math.max(0,Math.min(640,rx+k[0])),Math.max(0,Math.min(400,ry+k[1])))}});
seed();return d}

/* 3) Vacuum sealer: hold the button, the air leaves the bag, the seal closes */
function seal(){
var d=box('Hold to seal','Press and hold the button.'),st=d.querySelector('.st'),msg=d.querySelector('.msg');
st.style.background='#f4f6f8';
st.innerHTML='<svg viewBox="0 0 640 400"><rect width="640" height="400" fill="#f4f6f8"/>'+
'<rect x="150" y="316" width="340" height="44" rx="14" fill="'+NAVY+'"/><rect x="170" y="330" width="70" height="16" rx="8" fill="'+ICE+'"/><circle cx="460" cy="338" r="7" class="led" fill="#5a6b8f"/>'+
'<g class="steak"><path d="M250 170c20-40 120-46 150-10 26 30 6 90-50 100-60 10-120-40-100-90z" fill="#b3473a"/><path d="M272 178c20-24 92-28 112-4" stroke="#f0d5c6" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M286 222c26 12 66 12 84-4" stroke="#f0d5c6" stroke-width="6" fill="none" stroke-linecap="round"/></g>'+
'<path class="bag" fill="none" stroke="#7f93c0" stroke-width="5" stroke-linejoin="round"/>'+
'<rect class="sl" x="200" y="298" width="240" height="8" rx="4" fill="'+CORAL+'" opacity="0"/><g class="air"></g></svg>';
var bag=st.querySelector('.bag'),air=st.querySelector('.air'),sl=st.querySelector('.sl'),led=st.querySelector('.led'),t=0,hold=false,done=false,raf=0;
function path(k){var l=200+30*k,r=440-30*k,tp=70+50*k,b=300,cx=320,c1=(1-k)*0;
return 'M'+l+' '+b+'L'+l+' '+(tp+40)+'Q'+l+' '+tp+' '+(l+40)+' '+tp+'L'+(r-40)+' '+tp+'Q'+r+' '+tp+' '+r+' '+(tp+40)+'L'+r+' '+b+'Z'}
function draw(){bag.setAttribute('d',path(Math.min(1,t)));bag.setAttribute('stroke-width',(5+t*2).toFixed(1));led.setAttribute('fill',hold&&!done?CORAL:(done?'#6fd39b':'#5a6b8f'))}
function bub(){var c=document.createElementNS(NS,'circle'),x=230+Math.random()*180,y=110+Math.random()*150;c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',(3+Math.random()*4).toFixed(1));c.setAttribute('fill',ICE);air.appendChild(c);var s=0;(function f(){s+=.06;c.setAttribute('cx',(x+(320-x)*s).toFixed(1));c.setAttribute('cy',(y+(300-y)*s).toFixed(1));c.setAttribute('opacity',(1-s).toFixed(2));if(s<1)requestAnimationFrame(f);else c.remove()})()}
var lt=0;function loop(ts){var dt=lt?Math.min(50,ts-lt):16;lt=ts;if(hold&&!done){t+=dt/1800;if(!RM&&Math.random()<.5)bub();msg.textContent='Pulling the air out… '+Math.min(100,Math.round(t*100))+'%';if(t>=1){t=1;done=true;sl.setAttribute('opacity','1');msg.textContent='Sealed. Airtight, flat and freezer ready.';btn.textContent='Seal another one'}}
else if(!hold&&!done&&t>0){t=Math.max(0,t-dt/700);msg.textContent=t>0?'Keep holding…':''}
draw();if((hold&&!done)||(!done&&t>0))raf=requestAnimationFrame(loop);else{raf=0;lt=0}}
function go(){if(!raf)raf=requestAnimationFrame(loop)}
var btn=document.createElement('button');btn.className='bt';btn.type='button';btn.textContent='Hold to seal';d.insertBefore(btn,d.querySelector('.note'));
function down(e){e.preventDefault();if(done){done=false;t=0;sl.setAttribute('opacity','0');btn.textContent='Hold to seal';msg.textContent='';draw();return}hold=true;go()}
function up(){hold=false;go()}
btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);btn.addEventListener('pointercancel',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat){down(e)}});btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')up()});
st.setAttribute('role','img');st.setAttribute('aria-label','A steak in a vacuum bag on the sealer');st.removeAttribute('tabindex');
draw();return d}

var M={'electric-spin-scrubber':scrub,'reusable-lint-pet-hair-roller':lint,'vacuum-sealer':seal}[H];if(!M)return;
function run(){if(document.querySelector('.bvtry'))return;var d=M();if(!place(d))return}
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();

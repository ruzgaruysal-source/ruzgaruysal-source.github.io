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

/* 2) Lint roller: roll over the sweater, pet hair and fuzz stick to the roller; rinse it and it is sticky again */
function lint(){
var d=box('Roll it clean','Drag the roller over the sweater.'),st=d.querySelector('.st'),msg=d.querySelector('.msg');
st.style.background='#e9eef6';
var knit='';for(var y=96;y<392;y+=18)for(var x=176;x<466;x+=18)knit+='M'+x+' '+y+'l5 7 5-7';
st.innerHTML='<svg viewBox="0 0 640 400"><defs><clipPath id="bvsw"><path d="M250 70Q320 100 390 70L478 104L560 190L520 226L470 190L470 392L170 392L170 190L120 226L80 190L162 104Z"/></clipPath></defs>'+
'<rect width="640" height="400" fill="#e9eef6"/><path d="M250 70Q320 100 390 70L478 104L560 190L520 226L470 190L470 392L170 392L170 190L120 226L80 190L162 104Z" fill="#1f3b75"/>'+
'<g clip-path="url(#bvsw)"><path d="'+knit+'" stroke="#2c4c8f" stroke-width="2.6" fill="none"/></g>'+
'<path d="M250 70Q320 100 390 70" stroke="#16305f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M170 372H470" stroke="#16305f" stroke-width="16"/>'+
'<g class="fz"></g>'+
'<g class="rl"><rect x="-10" y="26" width="20" height="78" rx="9" fill="'+CORAL+'"/><rect x="-74" y="-36" width="148" height="72" rx="30" fill="'+W+'" stroke="'+ICE+'" stroke-width="4"/><path d="M-60 -36V36M-40 -36V36M-20 -36V36M0 -36V36M20 -36V36M40 -36V36M60 -36V36" stroke="#e3e9f3" stroke-width="2"/><g class="hair"></g></g></svg>'+
'<div class="bar" style="position:absolute;left:12px;right:12px;bottom:10px;height:8px;border-radius:4px;background:#c9d3e3"><div style="height:100%;width:0;border-radius:4px;background:'+CORAL+'"></div></div>';
var svg=st.querySelector('svg'),fz=st.querySelector('.fz'),rl=st.querySelector('.rl'),hair=st.querySelector('.hair'),bar=st.querySelector('.bar div'),F=[],N=34,got=0,rx=320,ry=230;
var inside=function(x,y){return y>100&&y<380&&x>182&&x<458||(y>110&&y<200&&x>110&&x<530&&Math.abs(x-320)<210-(y-110)*.4)};
function piece(x,y,k){var g=document.createElementNS(NS,'path'),a=Math.random()*360;if(k){g.setAttribute('d','M'+(x-22)+' '+y+'c10 -14 22 10 44 -6');g.setAttribute('stroke',k==1?'#f5f1e8':'#c9a36b');g.setAttribute('stroke-width','2.6')}else{g.setAttribute('d','M'+(x-5)+' '+y+'a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M'+(x+3)+' '+(y-4)+'a4 4 0 1 0 8 0a4 4 0 1 0 -8 0');g.setAttribute('fill','#d9dee6');g.setAttribute('stroke','#b8c0cc');g.setAttribute('stroke-width','1')}g.setAttribute('fill',k?'none':'#d9dee6');g.setAttribute('stroke-linecap','round');g.setAttribute('transform','rotate('+a.toFixed(0)+' '+x+' '+y+')');return g}
function seed(){fz.innerHTML='';hair.innerHTML='';F=[];got=0;var tries=0;while(F.length<N&&tries<2000){tries++;var x=110+Math.random()*420,y=100+Math.random()*270;if(!inside(x,y))continue;var k=F.length%3,g=piece(x,y,k);fz.appendChild(g);F.push({x:x,y:y,el:g,on:1,k:k})}upd();btn.style.display='none';rx=560;ry=330;rl.setAttribute('transform','translate(560 316)')}
function upd(){var p=Math.round(got/N*100);bar.style.width=p+'%';msg.textContent=got<N?(got?'Picked up: '+p+'%':''):'Spotless. Now rinse the roller.'}
function mv(x,y){x=Math.max(76,Math.min(564,x));y=Math.max(40,Math.min(372,y));rx=x;ry=y;rl.setAttribute('transform','translate('+x.toFixed(0)+' '+(y-14).toFixed(0)+')');var hit=false;F.forEach(function(f){if(f.on&&Math.abs(f.x-x)<80&&Math.abs(f.y-y)<46){f.on=0;f.el.remove();got++;hit=true;var g=piece(Math.random()*120-60,Math.random()*50-25,f.k);g.setAttribute('transform',g.getAttribute('transform').replace(/rotate\(([-\d.]+) [-\d.]+ [-\d.]+\)/,'rotate($1)'));hair.appendChild(g)}});if(hit){upd();if(got>=N)btn.style.display='inline-block'}}
var btn=document.createElement('button');btn.className='bt';btn.type='button';btn.textContent='Rinse and reuse';d.insertBefore(btn,d.querySelector('.note'));
btn.onclick=function(){btn.style.display='none';for(var i=0;i<18;i++){var dr=document.createElementNS(NS,'path'),x=rx-60+Math.random()*120;dr.setAttribute('d','M'+x.toFixed(0)+' '+(ry-130)+'q-6 10 0 14q6 -4 0 -14z');dr.setAttribute('fill','#7fb2ff');dr.style.animation=RM?'none':'bvdrip .8s ease-in '+(i*.04)+'s forwards';svg.appendChild(dr);setTimeout(function(dr){dr.remove()}.bind(null,dr),1700)}setTimeout(function(){hair.innerHTML='';msg.textContent='Sticky again. No refill sheets, ever.'},700);setTimeout(seed,2400)};
function toV(e){var q=pt(st,e);return[q.x*640,q.y*400]}
var dn=false;st.addEventListener('pointerdown',function(e){dn=true;st.setPointerCapture(e.pointerId);var v=toV(e);mv(v[0],v[1])});st.addEventListener('pointermove',function(e){if(dn){var v=toV(e);mv(v[0],v[1])}});st.addEventListener('pointerup',function(){dn=false});st.addEventListener('pointercancel',function(){dn=false});
st.setAttribute('aria-label','Sweater. Use the arrow keys to move the roller');st.addEventListener('keydown',function(e){var k={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(k){e.preventDefault();mv(Math.max(0,Math.min(640,rx+k[0])),Math.max(0,Math.min(400,ry+k[1])))}});
seed();return d}

/* 3) Vacuum sealer: hold the button, the air leaves the bag, the bag hugs the food, the seal closes */
function seal(){
var d=box('Hold to seal','Press and hold the button.'),st=d.querySelector('.st'),msg=d.querySelector('.msg');
st.style.background='#eef2f8';st.setAttribute('role','img');st.setAttribute('aria-label','A steak in a vacuum bag on the sealer');st.removeAttribute('tabindex');
st.innerHTML='<svg viewBox="0 0 640 400"><rect width="640" height="400" fill="#eef2f8"/>'+
'<path class="bagf" fill="#dde8f8"/>'+
'<g><ellipse cx="320" cy="176" rx="112" ry="66" fill="#a83c31"/><ellipse cx="320" cy="170" rx="104" ry="58" fill="#c2503f"/><path d="M240 160c30-26 120-30 158-4M252 196c40 18 100 18 136-4" stroke="#f2d9cb" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="292" cy="150" r="4" fill="#3a2a22"/><circle cx="350" cy="196" r="4" fill="#3a2a22"/><circle cx="378" cy="160" r="3" fill="#3a2a22"/></g>'+
'<path class="bag" fill="none" stroke="#6f86b8" stroke-width="5" stroke-linejoin="round"/><g class="wr" stroke="#8fa3cc" stroke-width="3" stroke-linecap="round" fill="none" opacity="0"><path d="M214 140l14 10M418 128l-12 14M230 226l16-6M404 222l-14-8M300 112l8 12M346 244l-6-12"/></g>'+
'<g class="air"></g>'+
'<rect x="140" y="300" width="360" height="62" rx="18" fill="'+NAVY+'"/><rect x="140" y="300" width="360" height="12" rx="6" fill="#20305a"/><rect class="sl" x="214" y="296" width="212" height="10" rx="5" fill="#3a4c7a"/>'+
'<rect x="176" y="326" width="86" height="18" rx="9" fill="#20305a"/><rect class="pb" x="176" y="326" width="0" height="18" rx="9" fill="'+CORAL+'"/><circle class="led" cx="458" cy="335" r="8" fill="#5a6b8f"/>'+
'<g class="frz" opacity="0"><rect x="246" y="20" width="148" height="34" rx="17" fill="'+NAVY+'"/><path d="M270 30v14M263 33l14 8M263 41l14-8" stroke="'+ICE+'" stroke-width="2.4" stroke-linecap="round"/><text x="333" y="43" text-anchor="middle" font-size="14" font-weight="800" fill="'+W+'" font-family="inherit">Freezer ready</text></g></svg>';
var bag=st.querySelector('.bag'),bagf=st.querySelector('.bagf'),air=st.querySelector('.air'),sl=st.querySelector('.sl'),led=st.querySelector('.led'),pb=st.querySelector('.pb'),wr=st.querySelector('.wr'),frz=st.querySelector('.frz'),t=0,hold=false,done=false,raf=0,lt=0;
function shape(k){var pts=[],n=40;for(var i=0;i<=n;i++){var a=Math.PI+i/n*Math.PI,cx=Math.cos(a),sy=Math.sin(a);
var px=320+cx*150,py=180+sy*130;var sq=Math.pow(Math.abs(cx),.35)*Math.sign(cx),sqy=Math.pow(Math.abs(sy),.35)*Math.sign(sy);px=320+sq*150+Math.sin(i*1.7)*2;py=200+sqy*150;
var tx=320+cx*120,ty=178+sy*74;pts.push([px+(tx-px)*k,py+(ty-py)*k])}
var lx=170+(206-170)*k,rx=470-(470-434)*k;return 'M'+lx.toFixed(1)+' 300L'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L').replace(/^/,'')+'L'+rx.toFixed(1)+' 300'}
function draw(){var k=t<1?1-Math.pow(1-t,2):1,s=shape(k);bag.setAttribute('d',s);bagf.setAttribute('d',s+'Z');wr.setAttribute('opacity',(Math.max(0,k-.5)*2).toFixed(2));pb.setAttribute('width',(86*Math.min(1,t)).toFixed(1));led.setAttribute('fill',done?'#6fd39b':(hold?CORAL:'#5a6b8f'));sl.setAttribute('fill',done?CORAL:'#3a4c7a');frz.setAttribute('opacity',done?'1':'0');btn.style.background=done?ICE:CORAL}
function bub(){var c=document.createElementNS(NS,'circle'),x=200+Math.random()*240,y=70+Math.random()*200;c.setAttribute('r',(3+Math.random()*4).toFixed(1));c.setAttribute('fill','#9fbfff');air.appendChild(c);var s=0;(function f(){s+=.05;var tx=320+(Math.random()-.5)*60;c.setAttribute('cx',(x+(tx-x)*s).toFixed(1));c.setAttribute('cy',(y+(318-y)*s).toFixed(1));c.setAttribute('r',Math.max(0,(1-s)*5).toFixed(1));if(s<1)requestAnimationFrame(f);else c.remove()})()}
function loop(ts){var dt=lt?Math.min(50,ts-lt):16;lt=ts;
if(hold&&!done){t+=dt/1800;if(!RM&&Math.random()<.6)bub();msg.textContent='Pulling the air out… '+Math.min(100,Math.round(t*100))+'%';if(t>=1){t=1;done=true;hold=false;msg.textContent='Sealed. Airtight, flat and freezer ready.';btn.textContent='Seal another one';if(navigator.vibrate)navigator.vibrate(40)}}
else if(!hold&&!done&&t>0){t=Math.max(0,t-dt/700);msg.textContent=t>0?'Keep holding…':''}
draw();if((hold&&!done)||(!done&&t>0))raf=requestAnimationFrame(loop);else{raf=0;lt=0}}
function go(){if(!raf)raf=requestAnimationFrame(loop)}
var btn=document.createElement('button');btn.className='bt';btn.type='button';btn.textContent='Hold to seal';d.insertBefore(btn,d.querySelector('.note'));
function down(e){e.preventDefault();if(done){done=false;t=0;btn.textContent='Hold to seal';msg.textContent='';draw();return}hold=true;go()}
function up(){if(hold){hold=false;go()}}
btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);btn.addEventListener('pointercancel',up);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
btn.addEventListener('keydown',function(e){if((e.key===' '||e.key==='Enter')&&!e.repeat)down(e)});btn.addEventListener('keyup',function(e){if(e.key===' '||e.key==='Enter')up()});
draw();return d}


var M={'electric-spin-scrubber':scrub,'reusable-lint-pet-hair-roller':lint,'vacuum-sealer':seal}[H];if(!M)return;
function run(){if(document.querySelector('.bvtry'))return;var d=M();if(!place(d))return}
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();

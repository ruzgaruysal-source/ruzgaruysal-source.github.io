/* December only: blinking string lights hanging under the header menu + a Christmas tree beside the logo */
(function(){
var d=new Date();if(d.getMonth()!==11)return;
var NS='http://www.w3.org/2000/svg',CL=['#ff3b3b','#ffd23f','#2fd27a','#4fb0ff','#ff7ad9'];
function css(){if(document.getElementById('bvxmcss'))return;var st=document.createElement('style');st.id='bvxmcss';
st.textContent='.bvxmg{position:absolute;left:0;right:0;top:100%;height:26px;margin-top:-6px;pointer-events:none;z-index:30;overflow:visible}body:has(header-drawer details[open]) .bvxmg,body:has(header-drawer details[open]) .bvxmt,body:has(.menu-drawer[open]) .bvxmg,body:has(details.menu-opening) .bvxmg{display:none!important}'+
'.bvxmg svg{width:100%;height:26px;display:block;overflow:visible}.bvxmg .w{fill:none;stroke:#9fb4d6;stroke-width:1.4}'+
'.bvxmg .b{animation:bvxmb 1.4s ease-in-out infinite}.bvxmg .b.o{animation-delay:.7s}.bvxmg .cap{fill:#2b3a55}'+
'@keyframes bvxmb{0%,100%{opacity:1;filter:drop-shadow(0 0 4px currentColor)}50%{opacity:.3;filter:none}}'+
'.bvxmt{position:absolute!important;right:100%!important;left:auto!important;top:auto!important;bottom:-1px!important;margin:0 4px 0 0!important;display:block!important;max-width:none!important;pointer-events:none;overflow:visible}'+
'.bvxmt .s{animation:bvxms 1.8s ease-in-out infinite;transform-origin:20px 6px}.bvxmt .o{animation:bvxmb 1.6s ease-in-out infinite}.bvxmt .o2{animation:bvxmb 1.6s ease-in-out .8s infinite}'+
'@keyframes bvxms{50%{transform:scale(1.25)}}'+
'@media(prefers-reduced-motion:reduce){.bvxmg .b,.bvxmt .s,.bvxmt .o,.bvxmt .o2{animation:none}}';
document.head.appendChild(st)}
function garland(){var row=document.querySelector('.header__row--top')||document.querySelector('header');if(!row||row.querySelector('.bvxmg'))return;
if(getComputedStyle(row).position==='static')row.style.position='relative';
var w=row.clientWidth||innerWidth,gap=innerWidth<760?34:42,n=Math.max(6,Math.round(w/gap)),seg=w/n,p='M0 2',b='';
for(var i=0;i<n;i++){var x0=i*seg,x1=x0+seg;p+=' Q'+(x0+seg/2).toFixed(1)+' 14 '+x1.toFixed(1)+' 2'}
for(var j=0;j<n;j++){var cx=j*seg+seg/2,col=CL[j%CL.length];b+='<g class="b'+(j%2?' o':'')+'" style="color:'+col+'"><rect class="cap" x="'+(cx-2.5).toFixed(1)+'" y="6.5" width="5" height="4" rx="1"/><ellipse cx="'+cx.toFixed(1)+'" cy="15.5" rx="4.2" ry="6" fill="'+col+'"/></g>'}
var g=document.createElement('div');g.className='bvxmg';g.setAttribute('aria-hidden','true');
g.innerHTML='<svg viewBox="0 0 '+w+' 26" preserveAspectRatio="none"><path class="w" d="'+p+'"/>'+b+'</svg>';row.appendChild(g)}
function tree(){var im=document.querySelector('.header-logo__image');if(!im)return;var box=im.parentElement;if(box.querySelector('.bvxmt'))return;
if(getComputedStyle(box).position==='static')box.style.position='relative';
var s=document.createElementNS(NS,'svg');s.setAttribute('class','bvxmt');s.setAttribute('viewBox','0 0 40 56');s.setAttribute('aria-hidden','true');
s.innerHTML='<rect x="17" y="47" width="6" height="7" rx="1" fill="#7a4a2a"/>'+
'<path d="M20 6 L33 24 H27 L36 36 H29 L38 48 H2 L11 36 H4 L13 24 H7 Z" fill="#1f9a55"/>'+
'<path d="M20 6 L33 24 H27 L36 36 H29 L38 48 H20 Z" fill="#17803f"/>'+
'<path d="M10 30 Q20 34 30 27 M7 42 Q20 46 33 39" fill="none" stroke="#ffd23f" stroke-width="1.4"/>'+
'<circle class="o" cx="14" cy="22" r="2.2" fill="#ff3b3b"/><circle class="o2" cx="25" cy="30" r="2.2" fill="#4fb0ff"/><circle class="o" cx="12" cy="38" r="2.2" fill="#ffd23f"/><circle class="o2" cx="28" cy="43" r="2.2" fill="#ff3b3b"/><circle class="o2" cx="20" cy="17" r="1.8" fill="#ff7ad9"/>'+
'<path class="s" d="M20 0 l1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" fill="#ffd23f"/>';
var h=Math.round((im.getBoundingClientRect().height||(innerWidth<990?24:40))*(innerWidth<990?1.5:1.15));s.style.setProperty('height',h+'px','important');s.style.setProperty('width',Math.round(h*40/56)+'px','important');box.appendChild(s)}
function go(){css();garland();tree()}
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var g=document.querySelector('.bvxmg');g&&g.remove();garland()},250)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

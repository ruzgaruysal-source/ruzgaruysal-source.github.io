/* December only: blinking string lights around the logo house + a tiny tree */
(function(){
var d=new Date();if(d.getMonth()!==11)return;
function go(){
var im=document.querySelector('.header-logo__image');if(!im||document.querySelector('.bvxl'))return;
var box=im.parentElement;box.style.position='relative';box.style.display=box.style.display||'inline-block';
var st=document.createElement('style');
st.textContent='.bvxl{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}'+
'.bvxl .w{fill:none;stroke:#1b2a44;stroke-width:.45}.bvxl .b{animation:bvxb 1.6s steps(1) infinite}'+
'.bvxl .b:nth-child(odd){animation-delay:.8s}.bvxl .r{fill:#ff4d4d}.bvxl .g{fill:#ffd447}.bvxl .n{fill:#38d27a}.bvxl .u{fill:#5fb4ff}'+
'.bvxl .t{fill:#2fae63}.bvxl .tk{fill:#7a4a2a}.bvxl .s{fill:#ffd447;animation:bvxs 2s ease-in-out infinite}'+
'@keyframes bvxb{0%{opacity:1}50%{opacity:.25}}@keyframes bvxs{50%{opacity:.4}}'+
'@media(prefers-reduced-motion:reduce){.bvxl .b,.bvxl .s{animation:none}}';
document.head.appendChild(st);
/* coordinates match the 159x40 logo image: house roof eaves (8,18) apex (18.7,8.7) eaves (32.7,18) */
var pts=[[8.3,18.3],[11.2,15.9],[14.15,13.45],[17.1,11],[20,8.6],[22.3,10.6],[29.4,16.4],[31.6,18.3]],cl=['r','g','n','u'];
var w='M8.3 18.3 Q9.9 17.6 11.2 15.9 Q12.8 15.2 14.15 13.45 Q15.7 12.7 17.1 11 Q18.6 10.3 20 8.6 Q21 10.1 22.3 10.6 M29.4 16.4 Q30.6 17.8 31.6 18.3';
var b='';pts.forEach(function(p,i){b+='<circle class="b '+cl[i%4]+'" cx="'+p[0]+'" cy="'+(p[1]-.2)+'" r="1.05"/>'});
var tr='<rect class="tk" x="5.15" y="34" width="1.3" height="1.8"/><path class="t" d="M5.8 26.2 L8.4 30.8 L7.2 30.8 L9 34.2 L2.6 34.2 L4.4 30.8 L3.2 30.8 Z"/>'+
'<path class="s" d="M5.8 24.5 l.5 1 1.1.1-.8.7.25 1.1-1.05-.6-1.05.6.25-1.1-.8-.7 1.1-.1z"/>'+
'<circle class="b r" cx="5" cy="30" r=".6"/><circle class="b g" cx="7.2" cy="32.8" r=".6"/><circle class="b u" cx="4.3" cy="33.3" r=".6"/>';
var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','bvxl');s.setAttribute('viewBox','0 0 159 40');s.setAttribute('preserveAspectRatio','none');s.setAttribute('aria-hidden','true');
s.innerHTML='<path class="w" d="'+w+'"/><g>'+b+'</g><g>'+tr+'</g>';
box.appendChild(s)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

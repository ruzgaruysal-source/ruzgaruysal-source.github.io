/* loader shooting star: alternate direction each page view (right->left, left->right, sometimes rising) */
(function(){var p=document.querySelector('.bvpt');if(!p)return;var n=0;try{n=+(sessionStorage.getItem('bv_dir')||0);sessionStorage.setItem('bv_dir',n+1)}catch(e){n=Math.random()*4|0}
var st=document.createElement('style');st.textContent='.bvpt.rx .stw,.bvpt.ry .stw,.bvpt.rxy .stw{transform-box:view-box;transform-origin:50% 50%}.bvpt.rx .stw{transform:scaleX(-1)}.bvpt.ry .stw{transform:scaleY(-1)}.bvpt.rxy .stw{transform:scale(-1,-1)}';document.head.appendChild(st);
p.classList.add(['r0','rx','ry','rxy'][n%4===0?0:n%4===1?1:Math.random()<.5?2:3])})();

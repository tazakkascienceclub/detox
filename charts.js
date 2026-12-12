const D={cls:["3B","3C","3D","3E"],n:[40,32,33,34],use:[[10,15,15],[7,13,12],[3,13,17],[4,10,20]],s:[[34,30,33,31],[40,31,33,33],[32,32,33,32],[40,32,33,34]],chi:["5.75","2.25","14.95","–"],p:["0.125","0.470","0.001*","–"],urge:[[7,8],[4,8],[3,7],[2,7]],theme:[28,30,30,30]};
const pct=(a,b)=>(100*a/b).toFixed(1);
function svg(h,body,rtl){return `<div class="chbox"><svg class="ch${rtl?' rtl':''}" viewBox="0 0 700 ${h}" role="img">${body}</svg></div>`}
/* rows: [label,[[value 0..1,color,tip,text]]]; mirrored for RTL */
function bars(rows,rtl,rh=30,gap=12){let o="",W=590,x0=100;
 rows.forEach((r,i)=>{let y=i*(rh+gap),a=0;o+=`<text x="${rtl?700:0}" y="${y+rh/2+5}" text-anchor="${rtl?'end':'start'}" direction="ltr">${r[0]}</text>`;
  r[1].forEach(([v,c,t,l])=>{const w=v*W,x=rtl?700-x0-a-w:x0+a;o+=`<rect class="b" x="${x}" y="${y}" width="${Math.max(w-2,0)}" height="${rh}" rx="4" fill="${c}" data-tip="${t}" tabindex="0"/>`;if(l&&w>34)o+=`<text x="${x+w/2}" y="${y+rh/2+5}" text-anchor="middle" style="fill:#fff;pointer-events:none;paint-order:stroke;stroke:#0007;stroke-width:3px">${l}</text>`;a+=w})});
 return svg(rows.length*(rh+gap),o,rtl)}
function gauge(v,label){const L=251.3;return `<svg viewBox="0 0 200 125" style="width:100%;max-width:280px;display:block;margin:auto;direction:ltr"><path d="M20 105A80 80 0 0 1 180 105" fill="none" stroke="var(--line)" stroke-width="18" stroke-linecap="round"/><path d="M20 105A80 80 0 0 1 180 105" fill="none" stroke="var(--g)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${L*Math.min(v,1)} ${L}" style="transition:.4s"/><text x="100" y="100" text-anchor="middle" style="fill:var(--ink);font-size:26px;font-weight:800">${label}</text></svg>`}

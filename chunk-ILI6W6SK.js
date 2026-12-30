import{$ as eg,G as $m,I as Zm,J as zy,K as Jm,L as jl,P as ed,Q as nd,R as Km,S as Qm,T as id,U as jm,V as rd,W as sd,X as tg,Y as od,Z as tc,_ as ad,a as Wm,aa as ng,b as so,ba as ig,ca as rg,d as By,da as sg,e as Ql,ea as og,f as Xm,fa as ag,g as td,ga as lg,h as qm,ha as cg,i as Ym,ia as ug,j as ky,ja as Hy,na as hg,pa as Gy}from"./chunk-JBRJXE2Y.js?v=v5b00553";import{H as Hm,I as Fy,a as Ay,k as Kl,m as zm,ma as Gm,oa as Qh,pa as Vm,ra as jh,sa as Oy}from"./chunk-7QTETJ5G.js?v=v5b00553";import"./chunk-VOZQV74O.js?v=v5b00553";import{$b as nm,$e as $l,$h as Zh,Aa as Yp,Ba as $p,Ca as Zp,Cd as Vh,Cg as Pm,Dd as Xl,Dg as ws,Di as no,Ed as am,Fd as lm,Fi as Bn,Gd as cm,Gg as Lm,Gi as di,Ha as Jp,Hd as ql,Hi as _a,I as Xp,Ia as Kp,Id as um,Ja as Iy,Jd as Wh,Kd as hm,Ld as Yl,Le as ym,Md as Ly,Nd as dm,Od as fm,Oi as io,Pd as pm,Qd as mm,Qe as Uy,Rd as gm,Ri as Kh,Si as ro,Ti as km,U as Bh,Ud as Dy,Vb as Qp,Ve as da,Wb as jp,Wc as ha,We as _m,Xb as tm,Xc as Ai,Y as Ry,Ye as fa,Yh as Nm,Ze as Gi,_b as em,_e as pa,_h as Um,a as Uh,af as vm,ai as Fm,bf as bm,bi as xa,cc as im,cf as Mm,dc as rm,de as Xh,df as Sm,di as Om,ec as Py,ef as Ms,ei as cr,ff as Ss,ga as kh,ge as qh,gf as wm,gi as eo,hc as Gh,hd as om,hf as Em,hh as Dm,ia as zh,ic as sm,if as Qs,ih as ga,jf as js,lf as Tm,ma as Hh,mf as Am,mg as Jl,ne as xm,nf as Yh,o as Fh,of as Zl,oi as Bm,p as Gp,pf as ma,pi as Jh,q as Vp,qe as Ny,qf as to,r as Oh,ra as Cy,rf as Rm,s as Wp,sg as Cm,ug as $h,wc as ua,xi as ya,za as qp,zg as Im}from"./chunk-AB6GH7MW.js?v=v5b00553";import{a as Ur,c as lr,d as De}from"./chunk-AZRONB6N.js?v=v5b00553";function dg(i,t,e){if(t==="match"){let r=e&&e.fronts||cr.fronts;return/^(tex|metal|glass|tng):/.test(r)?cr.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Oh(t,Vp,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Oh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Om(t))}function Vy({surface:i,c:t,finishes:e,style:n}){let r=(0,Qr.useRef)(null),[s,o]=(0,Qr.useState)(typeof IntersectionObserver>"u");return(0,Qr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(f=>f.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Rn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?dg(i,t,e):"#d9d5cc"}})}function Wy({surface:i,label:t,cur:e,onPick:n}){let r=_a(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!xa[i].some(m=>m.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Qr.useState)(o);(0,Qr.useEffect)(()=>{u(o)},[o]);let f=(m,d=s)=>{let g=ld(m);g&&n(i==="walls"&&d?"tng:"+g:g)};return(0,Rn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Rn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Rn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:m=>{u(m.target.value),f(m.target.value)},onChange:m=>{u(m.target.value),f(m.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Rn.jsx)("span",{children:"Pick any colour"})]}),(0,Rn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:m=>{let d=m.target.value;u(d);let g=ld(d);g&&f(g)},onBlur:()=>{let m=ld(c);m?(u(m),f(m)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Rn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>f(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function fg({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=_a(),o=((e||cr)[i]||cr[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,f=Kl(xa[i].filter(d=>!d.dup||d.c.toLowerCase()===o),d=>d.name),m=i==="walls"||i==="fronts";return(0,Rn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Rn.jsx)("div",{"data-control-title":"1",style:{margin:"0 0 4px",...di},children:t}),(0,Rn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:f.map(d=>{let g=d.c.toLowerCase()===o;return(0,Rn.jsxs)("button",{type:"button","data-swatch":i,"data-value":d.c,"aria-pressed":g,"aria-label":`${t}: ${d.name}`,onClick:()=>r(d.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Rn.jsx)(Vy,{surface:i,c:d.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Rn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:dg(i,d.c,e),border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Rn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:g?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:d.name})]},d.c)})}),m?(0,Rn.jsx)(Wy,{surface:i,label:t,cur:o,onPick:r}):null]})}var Qr,Rn,ld,pg=Ur(()=>{Qr=lr(Uh());zm();km();ya();Wp();Rn=lr(no());ld=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function ec(i){let t=(i&&i.worktop||"").toLowerCase(),e=xa.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:eo(i,"worktop")}}function cd(i){let t=ec(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Xy(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let f=(n.length>1,"Worktop: "+u),m=Math.ceil(i.measureText(f).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let d=Math.round(20*r),g=m+o*2,y=s+o*2,C=Math.round(8*r);i.beginPath(),i.moveTo(d+C,c),i.arcTo(d+g,c,d+g,c+y,C),i.arcTo(d+g,c+y,d,c+y,C),i.arcTo(d,c+y,d,c,C),i.arcTo(d,c,d+g,c,C),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(f,d+o,c+o),c+=y+l}),i.restore()}function mg(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),Xy(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var gg=Ur(()=>{ya()});function ud({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>Xh(R))),[s,o]=(0,va.useState)(-1);(0,va.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,va.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],f={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,_e.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let m=u.w,d=Math.max(1,m.length),g=Math.max(i.ceiling,1),y=640,C=40,x=16,_=26,P=Math.min((y-C-12)/d,300/g),I=x+g*P+_,b=h=>C+h*P,T=h=>x+(g-h)*P,E=(m.units||[]).filter(h=>Xh(h)).slice().sort((h,R)=>h.from-R.from);return(0,_e.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,_e.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,_e.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,_e.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...f,border:h===u.wi?"2px solid #b87333":f.border},children:["Wall ",ua(h)]},h)),(0,_e.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...f,marginLeft:"auto"},children:"Close"})]}),(0,_e.jsxs)("svg",{viewBox:"0 0 "+y+" "+I,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+ua(u.wi),children:[(0,_e.jsx)("line",{x1:b(0),y1:T(0),x2:b(d),y2:T(0),stroke:"#555",strokeWidth:1.5}),(0,_e.jsx)("line",{className:"ward-elev-scale",x1:b(0)-6,y1:T(0),x2:b(0)-6,y2:T(g),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(g/500)+1},(h,R)=>R*500).map(h=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("line",{x1:b(0)-10,y1:T(h),x2:b(0)-6,y2:T(h),stroke:"#1f4f7a"}),(0,_e.jsx)("text",{x:b(0)-12,y:T(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,_e.jsx)("line",{x1:b(0),y1:T(g),x2:b(d),y2:T(g),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),E.map(h=>{let R=ws(h,i.ceiling),G=R.bottom,N=R.bottom+R.height,H=18,X=h.from+H,z=h.from+h.width-H,q=G+H,w=N-H,rt=qh(h,i.ceiling),K=z-X;return(0,_e.jsxs)("g",{className:"ward-elev-bay","data-items":rt.length,children:[(0,_e.jsx)("rect",{x:b(h.from),y:T(N),width:h.width*P,height:R.height*P,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,_e.jsx)("rect",{x:b(X),y:T(w),width:K*P,height:(w-q)*P,fill:"#fbf8f2"}),rt.map(V=>{let $=X+(V.x??0),at=V.w!==void 0||V.x!==void 0?Math.min(z,$+(V.w??K)):z,wt=q+V.z;if(V.kind==="shelf")return(0,_e.jsx)("rect",{x:b($),y:T(wt+18),width:(at-$)*P,height:Math.max(1.5,18*P),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},V.id);if(V.kind==="rail")return(0,_e.jsxs)("g",{className:"ward-elev-rail",children:[(0,_e.jsx)("line",{x1:b($),y1:T(wt),x2:b(at),y2:T(wt),stroke:"#5d6770",strokeWidth:2.5}),(0,_e.jsx)("circle",{cx:b($),cy:T(wt),r:2.5,fill:"#5d6770"}),(0,_e.jsx)("circle",{cx:b(at),cy:T(wt),r:2.5,fill:"#5d6770"})]},V.id);if(V.kind==="drawer"){let Pt=V.n??3,Jt=(V.h??Pt*192)/Pt;return(0,_e.jsx)("g",{children:Array.from({length:Pt},(ct,At)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:b($+6),y:T(wt+(At+1)*Jt-8),width:(at-$-12)*P,height:(Jt-8)*P,fill:V.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,_e.jsx)("rect",{x:b(($+at)/2-40),y:T(wt+At*Jt+Jt*.6),width:80*P,height:Math.max(1,12*P),fill:"#7e858c"})]},At))},V.id)}if(V.kind==="shoe"){let Pt=V.n??3,Jt=(V.h??Pt*192)/Pt;return(0,_e.jsx)("g",{children:Array.from({length:Pt},(ct,At)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:b($),y:T(wt+At*Jt+16),width:(at-$)*P,height:Math.max(1.2,16*P),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((at-$)/150)))},(Xt,bt)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:b($+16+bt*150),y:T(wt+At*Jt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]}),(0,_e.jsx)("rect",{x:b($+74+bt*150),y:T(wt+At*Jt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]})]},bt))]},At))},V.id)}if(V.kind==="basket")return(0,_e.jsx)("rect",{x:b($+10),y:T(wt+(V.h??160)),width:(at-$-20)*P,height:(V.h??160)*P,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},V.id);if(V.kind==="trouser")return(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:b($+6),y:T(wt+18),width:(at-$-12)*P,height:18*P,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((at-$)/70)))},(Pt,Jt)=>(0,_e.jsx)("rect",{x:b($+24+Jt*((at-$-48)/Math.max(3,Math.min(8,Math.floor((at-$)/70))))),y:T(wt+10),width:24*P,height:Math.min(520,wt-q-30)*P,fill:["#2e3948","#4d5259","#9e8f77"][Jt%3]},Jt))]},V.id);if(V.kind==="divider"){let Pt=X+(V.x??K/2);return(0,_e.jsx)("rect",{x:b(Pt-9),y:T(wt+(V.h??960)),width:18*P,height:(V.h??960)*P,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},V.id)}return null}),rt.filter(V=>V.kind!=="divider").map(V=>(0,_e.jsx)("text",{className:"ward-elev-h",x:b(z)-3,y:T(q+V.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(q+V.z)},"h"+V.id)),(0,_e.jsx)("text",{x:b(h.from+h.width/2),y:T(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,_e.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:E.map(h=>h.width+" mm: "+qh(h,i.ceiling).map(R=>xm(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var va,_e,xg=Ur(()=>{va=lr(Uh());om();ya();Ny();_e=lr(no())});function qy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $y(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R0(){let i=Eo("canvas");return i.style.display="block",i}function xf(...i){let t="THREE."+i.shift();To?To("log",t,...i):console.log(t,...i)}function C0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=C0(i);let t="THREE."+i.shift();if(To)To("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=C0(i);let t="THREE."+i.shift();if(To)To("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ii(...i){let t=i.join(" ");t in yg||(yg[t]=!0,he(...i))}function I0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function dl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Zy(i,t){return(i%t+t)%t}function dd(i,t,e){return(1-e)*i+e*t}function Zu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ky(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Qy(){let i={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ke&&(r.r=Hr(r.r),r.g=Hr(r.g),r.b=Hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ca]:{primaries:t,whitePoint:n,transfer:Ia,toXYZ:vg,fromXYZ:bg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:vg,fromXYZ:bg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}function Hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}function vd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Rd(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){As.fromArray(i,s);let l=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),c=t.dot(As),u=e.dot(As),f=n.dot(As);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function m_(i,t,e,n,r,s,o,l){let c;if(t.side===In?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===yr,l),c===null)return null;vc.copy(l),vc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(vc);return u<e.near||u>e.far?null:{distance:u,point:vc.clone(),object:i}}function bc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,fc),i.getVertexAttribute("position",c,pc),i.getVertexAttribute("position",u,mc);let f=m_(i,t,e,n,fc,pc,mc,Ug);if(f){let m=new it;Da.getBarycoord(Ug,fc,pc,mc,m),r&&(i.getVertexAttribute("uv",l,gc),i.getVertexAttribute("uv",c,xc),i.getVertexAttribute("uv",u,yc),f.uv=new fe().addScaledVector(gc,m.x).addScaledVector(xc,m.y).addScaledVector(yc,m.z)),s&&(i.getVertexAttribute("uv1",l,gc),i.getVertexAttribute("uv1",c,xc),i.getVertexAttribute("uv1",u,yc),f.uv1=new fe().addScaledVector(gc,m.x).addScaledVector(xc,m.y).addScaledVector(yc,m.z)),o&&(i.getVertexAttribute("normal",l,Lg),i.getVertexAttribute("normal",c,Dg),i.getVertexAttribute("normal",u,Ng),f.normal=new it().addScaledVector(Lg,m.x).addScaledVector(Dg,m.y).addScaledVector(Ng,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:l,b:c,c:u,normal:new it,materialIndex:0};Da.getNormal(fc,pc,mc,d.normal),f.face=d,f.barycoord=m}return f}function y_(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=D0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=S_(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let f=l,m=c;for(let d=e;d<r;d+=e){let g=i[d],y=i[d+1];g<l&&(l=g),y<c&&(c=y),g>f&&(f=g),y>m&&(m=y)}u=Math.max(f-l,m-c),u=u!==0?32767/u:0}return Ga(s,o,e,l,c,u,0),o}function D0(i,t,e,n,r){let s;if(r===N_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=kg(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=kg(o/n|0,i[o],i[o+1],s);return s&&Co(s,s.next)&&(Wa(s),s=s.next),s}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||an(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ga(i,t,e,n,r,s,o){if(!i)return;!o&&s&&R_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?v_(i,n,r,s):__(i)){t.push(c.i,i.i,u.i),Wa(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=b_(Ps(i),t),Ga(i,t,e,n,r,s,2)):o===2&&M_(i,t,e,n,r,s):Ga(Ps(i),t,e,n,r,s,1);break}}}function __(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,s,o),m=Math.min(l,c,u),d=Math.max(r,s,o),g=Math.max(l,c,u),y=n.next;for(;y!==t;){if(y.x>=f&&y.x<=d&&y.y>=m&&y.y<=g&&Aa(r,l,s,c,o,u,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function v_(i,t,e,n){let r=i.prev,s=i,o=i.next;if(an(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,f=r.y,m=s.y,d=o.y,g=Math.min(l,c,u),y=Math.min(f,m,d),C=Math.max(l,c,u),x=Math.max(f,m,d),_=kd(g,y,t,e,n),P=kd(C,x,t,e,n),I=i.prevZ,b=i.nextZ;for(;I&&I.z>=_&&b&&b.z<=P;){if(I.x>=g&&I.x<=C&&I.y>=y&&I.y<=x&&I!==r&&I!==o&&Aa(l,f,c,m,u,d,I.x,I.y)&&an(I.prev,I,I.next)>=0||(I=I.prevZ,b.x>=g&&b.x<=C&&b.y>=y&&b.y<=x&&b!==r&&b!==o&&Aa(l,f,c,m,u,d,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;I&&I.z>=_;){if(I.x>=g&&I.x<=C&&I.y>=y&&I.y<=x&&I!==r&&I!==o&&Aa(l,f,c,m,u,d,I.x,I.y)&&an(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;b&&b.z<=P;){if(b.x>=g&&b.x<=C&&b.y>=y&&b.y<=x&&b!==r&&b!==o&&Aa(l,f,c,m,u,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function b_(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Co(n,r)&&U0(n,e,e.next,r)&&Va(n,r)&&Va(r,n)&&(t.push(n.i,e.i,r.i),Wa(e),Wa(e.next),e=i=r),e=e.next}while(e!==i);return Ps(e)}function M_(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&P_(o,l)){let c=F0(o,l);o=Ps(o,o.next),c=Ps(c,c.next),Ga(o,t,e,n,r,s,0),Ga(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function S_(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=D0(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(I_(u))}r.sort(w_);for(let s=0;s<r.length;s++)e=E_(r[s],e);return e}function w_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function E_(i,t){let e=T_(i,t);if(!e)return t;let n=F0(e,i);return Ps(n,n.next),Ps(e,e.next)}function T_(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Co(i,e))return e;do{if(Co(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&N0(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Va(e,i)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&A_(o,e)))&&(o=e,f=m)}e=e.next}while(e!==l);return o}function A_(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function R_(i,t,e,n){let r=i;do r.z===0&&(r.z=kd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,C_(r)}function C_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function kd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function I_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function N0(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function Aa(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&N0(i,t,e,n,r,s,o,l)}function P_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L_(i,t)&&(Va(i,t)&&Va(t,i)&&D_(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Co(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function U0(i,t,e,n){let r=Ec(an(i,t,e)),s=Ec(an(i,t,n)),o=Ec(an(e,n,i)),l=Ec(an(e,n,t));return!!(r!==s&&o!==l||r===0&&wc(i,e,t)||s===0&&wc(i,n,t)||o===0&&wc(e,i,n)||l===0&&wc(e,t,n))}function wc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ec(i){return i>0?1:i<0?-1:0}function L_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&U0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Va(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function D_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function F0(i,t){let e=zd(i.i,i.x,i.y),n=zd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function kg(i,t,e,n){let r=zd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function zg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Gg(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Gg(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let r in n)t[r]=n[r]}return t}function Gg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function U_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _f(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function yo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function B0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function B_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function k_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=B0(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=B_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Vg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Xg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Mf(i,t,e,n){let r=$_(n);switch(e){case hf:return i*t;case mu:return i*t/r.components*r.byteLength;case gu:return i*t/r.components*r.byteLength;case hs:return i*t*2/r.components*r.byteLength;case xu:return i*t*2/r.components*r.byteLength;case df:return i*t*3/r.components*r.byteLength;case Ki:return i*t*4/r.components*r.byteLength;case yu:return i*t*4/r.components*r.byteLength;case sl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vu:case Mu:return Math.max(i,16)*Math.max(t,8)/4;case _u:case bu:return Math.max(i,8)*Math.max(t,8)/2;case Su:case wu:case Tu:case Au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eu:case cl:case Ru:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vu:case Wu:case Xu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case Yu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ul:case $u:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $_(i){switch(i){case ai:case af:return{byteLength:1,components:1};case Fo:case lf:case Ji:return{byteLength:2,components:1};case fu:case pu:return{byteLength:2,components:4};case Zi:case du:case xi:return{byteLength:4,components:1};case cf:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Jg,qd,Kg,el,cu,No,yr,In,Pn,Ds,Uo,Yd,$d,Zd,Qg,Ns,jg,t0,e0,n0,i0,r0,s0,o0,Jd,Kd,a0,l0,c0,u0,h0,d0,f0,p0,m0,Dc,Nc,Uc,So,Fc,Oc,Bc,kc,uu,g0,x0,_r,Qd,jd,tf,nl,ef,nf,rf,sf,Xr,us,il,rl,Jn,Cn,zc,ln,hu,of,Kn,y0,Us,ai,af,lf,Fo,du,Zi,xi,Ji,fu,pu,Fs,cf,uf,hf,df,Ki,dr,vr,mu,gu,hs,xu,yu,sl,ol,al,ll,_u,vu,bu,Mu,Su,wu,Eu,Tu,Au,cl,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Gu,Vu,Wu,Xu,qu,Yu,ul,$u,Ra,Hc,Ic,Ud,Fd,Od,Bd,_0,hl,v0,Qi,dn,Ca,Ia,ke,Pc,b0,M0,S0,w0,ff,E0,T0,pf,mf,A0,gf,Ci,wo,Yy,yg,To,P0,fr,kn,hd,Gc,Sf,fe,pr,wf,it,fd,_g,Ef,pe,pd,vg,bg,Ee,oo,Vc,jy,Ao,t_,gd,Gn,Tf,Je,Wc,mi,Pa,Xc,lu,Xe,ao,Vi,e_,n_,jr,nc,fi,Mg,Sg,mr,La,i_,wg,lo,Fr,ic,ba,r_,s_,Eg,Tg,Ag,Rg,o_,co,xd,yd,_d,Vn,oi,a_,Ro,L0,Wi,Es,ne,zn,Is,Xi,Or,bd,Br,uo,ho,Cg,Md,Sd,wd,Ed,Td,Ad,Da,gr,kr,qi,rc,fo,po,mo,ts,es,Ts,Ma,sc,oc,As,l_,yn,ac,c_,$i,Na,Ua,_n,u_,Sa,Cd,is,h_,Ri,Id,go,pi,wa,ur,lc,cc,Pi,Pd,d_,f_,Yi,p_,Gr,zr,Ld,uc,hc,qc,rs,Ig,Rs,dc,Pg,fc,pc,mc,Lg,Dg,Ng,gc,xc,yc,Dd,_c,Ug,vc,cn,Fa,Oa,xo,Fg,Mc,Og,g_,Ea,Ta,Ba,Cs,x_,Sc,ss,Bg,Yc,ka,xr,Vr,za,Ha,os,Hd,Xa,qa,O0,F_,O_,Li,$c,Wr,Ya,$a,Zc,Jc,as,Kc,Qc,jc,tu,gi,ls,eu,nu,iu,Za,cs,ru,Lc,su,k0,Io,_o,ou,Ja,Po,Ka,Nd,qg,Yg,Qa,Ac,Rc,hr,ja,ns,$g,Zg,Hn,Gd,Ls,tl,Vd,Lo,vo,bo,Do,au,vf,z_,bf,H_,G_,V_,W_,X_,q_,Y_,Cc,Wd,je,f1,Af,Xd,Rf=Ur(()=>{Jg=0,qd=1,Kg=2,el=1,cu=2,No=3,yr=0,In=1,Pn=2,Ds=0,Uo=1,Yd=2,$d=3,Zd=4,Qg=5,Ns=100,jg=101,t0=102,e0=103,n0=104,i0=200,r0=201,s0=202,o0=203,Jd=204,Kd=205,a0=206,l0=207,c0=208,u0=209,h0=210,d0=211,f0=212,p0=213,m0=214,Dc=0,Nc=1,Uc=2,So=3,Fc=4,Oc=5,Bc=6,kc=7,uu=0,g0=1,x0=2,_r=0,Qd=1,jd=2,tf=3,nl=4,ef=5,nf=6,rf=7,sf=300,Xr=301,us=302,il=303,rl=304,Jn=1e3,Cn=1001,zc=1002,ln=1003,hu=1004,of=1005,Kn=1006,y0=1007,Us=1008,ai=1009,af=1010,lf=1011,Fo=1012,du=1013,Zi=1014,xi=1015,Ji=1016,fu=1017,pu=1018,Fs=1020,cf=35902,uf=35899,hf=1021,df=1022,Ki=1023,dr=1026,vr=1027,mu=1028,gu=1029,hs=1030,xu=1031,yu=1033,sl=33776,ol=33777,al=33778,ll=33779,_u=35840,vu=35841,bu=35842,Mu=35843,Su=36196,wu=37492,Eu=37496,Tu=37488,Au=37489,cl=37490,Ru=37491,Cu=37808,Iu=37809,Pu=37810,Lu=37811,Du=37812,Nu=37813,Uu=37814,Fu=37815,Ou=37816,Bu=37817,ku=37818,zu=37819,Hu=37820,Gu=37821,Vu=36492,Wu=36494,Xu=36495,qu=36283,Yu=36284,ul=36285,$u=36286,Ra=2300,Hc=2301,Ic=2302,Ud=2303,Fd=2400,Od=2401,Bd=2402,_0=3200,hl=0,v0=1,Qi="",dn="srgb",Ca="srgb-linear",Ia="linear",ke="srgb",Pc=7680,b0=519,M0=512,S0=513,w0=514,ff=515,E0=516,T0=517,pf=518,mf=519,A0=35044,gf="300 es",Ci=2e3,wo=2001;Yy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yy.Float16Array=Float16Array);yg={},To=null;P0={[Dc]:Dc,[Uc]:Bc,[Fc]:Fc,[So]:Oc,[Nc]:Nc,[Bc]:Uc,[kc]:kc,[Oc]:So},fr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=Math.PI/180,Gc=180/Math.PI;Sf=class Sf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sf.prototype.isVector2=!0;fe=Sf,pr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],f=n[r+2],m=n[r+3],d=s[o+0],g=s[o+1],y=s[o+2],C=s[o+3];if(m!==C||c!==d||u!==g||f!==y){let x=c*d+u*g+f*y+m*C;x<0&&(d=-d,g=-g,y=-y,C=-C,x=-x);let _=1-l;if(x<.9995){let P=Math.acos(x),I=Math.sin(P);_=Math.sin(_*P)/I,l=Math.sin(l*P)/I,c=c*_+d*l,u=u*_+g*l,f=f*_+y*l,m=m*_+C*l}else{c=c*_+d*l,u=u*_+g*l,f=f*_+y*l,m=m*_+C*l;let P=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=P,u*=P,f*=P,m*=P}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o],d=s[o+1],g=s[o+2],y=s[o+3];return t[e]=l*y+f*m+c*g-u*d,t[e+1]=c*y+f*d+u*m-l*g,t[e+2]=u*y+f*g+l*d-c*m,t[e+3]=f*y-l*m-c*d-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),m=l(s/2),d=c(n/2),g=c(r/2),y=c(s/2);switch(o){case"XYZ":this._x=d*f*m+u*g*y,this._y=u*g*m-d*f*y,this._z=u*f*y+d*g*m,this._w=u*f*m-d*g*y;break;case"YXZ":this._x=d*f*m+u*g*y,this._y=u*g*m-d*f*y,this._z=u*f*y-d*g*m,this._w=u*f*m+d*g*y;break;case"ZXY":this._x=d*f*m-u*g*y,this._y=u*g*m+d*f*y,this._z=u*f*y+d*g*m,this._w=u*f*m-d*g*y;break;case"ZYX":this._x=d*f*m-u*g*y,this._y=u*g*m+d*f*y,this._z=u*f*y-d*g*m,this._w=u*f*m+d*g*y;break;case"YZX":this._x=d*f*m+u*g*y,this._y=u*g*m+d*f*y,this._z=u*f*y-d*g*m,this._w=u*f*m-d*g*y;break;case"XZY":this._x=d*f*m-u*g*y,this._y=u*g*m-d*f*y,this._z=u*f*y+d*g*m,this._w=u*f*m+d*g*y;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],f=e[6],m=e[10],d=n+l+m;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(f-c)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(f-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-r*l,this._w=o*f-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wf=class wf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_g.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_g.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),f=2*(l*e-s*r),m=2*(s*n-o*e);return this.x=e+c*u+o*m-l*f,this.y=n+c*f+l*u-s*m,this.z=r+c*m+s*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fd.copy(this).projectOnVector(t),this.sub(fd)}reflect(t){return this.sub(fd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wf.prototype.isVector3=!0;it=wf,fd=new it,_g=new pr,Ef=class Ef{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],m=n[7],d=n[2],g=n[5],y=n[8],C=r[0],x=r[3],_=r[6],P=r[1],I=r[4],b=r[7],T=r[2],E=r[5],h=r[8];return s[0]=o*C+l*P+c*T,s[3]=o*x+l*I+c*E,s[6]=o*_+l*b+c*h,s[1]=u*C+f*P+m*T,s[4]=u*x+f*I+m*E,s[7]=u*_+f*b+m*h,s[2]=d*C+g*P+y*T,s[5]=d*x+g*I+y*E,s[8]=d*_+g*b+y*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*s*f+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=f*o-l*u,d=l*c-f*s,g=u*s-o*c,y=e*m+n*d+r*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/y;return t[0]=m*C,t[1]=(r*u-f*n)*C,t[2]=(l*n-r*o)*C,t[3]=d*C,t[4]=(f*e-r*c)*C,t[5]=(r*s-l*e)*C,t[6]=g*C,t[7]=(n*c-u*e)*C,t[8]=(o*e-n*s)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;pe=Ef,pd=new pe,vg=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=Qy();Vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{oo===void 0&&(oo=Eo("canvas")),oo.width=t.width,oo.height=t.height;let r=oo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=oo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Eo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hr(e[n]/255)*255):e[n]=Hr(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jy=0,Ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=dl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(md(r[o].image)):s.push(md(r[o]))}else s=md(r);n.url=s}return e||(t.images[this.uuid]=n),n}};t_=0,gd=new it,Gn=class i extends fr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Kn,o=Us,l=Ki,c=ai,u=i.DEFAULT_ANISOTROPY,f=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=dl(),this.name="",this.source=new Ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=sf;Gn.DEFAULT_ANISOTROPY=1;Tf=class Tf{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],f=c[4],m=c[8],d=c[1],g=c[5],y=c[9],C=c[2],x=c[6],_=c[10];if(Math.abs(f-d)<.01&&Math.abs(m-C)<.01&&Math.abs(y-x)<.01){if(Math.abs(f+d)<.1&&Math.abs(m+C)<.1&&Math.abs(y+x)<.1&&Math.abs(u+g+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(u+1)/2,b=(g+1)/2,T=(_+1)/2,E=(f+d)/4,h=(m+C)/4,R=(y+x)/4;return I>b&&I>T?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=E/n,s=h/n):b>T?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=E/r,s=R/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=h/s,r=R/s),this.set(n,r,s,e),this}let P=Math.sqrt((x-y)*(x-y)+(m-C)*(m-C)+(d-f)*(d-f));return Math.abs(P)<.001&&(P=1),this.x=(x-y)/P,this.y=(m-C)/P,this.z=(d-f)/P,this.w=Math.acos((u+g+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;Je=Tf,Wc=class extends fr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ao(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends Gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Xc=class extends Gn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},lu=class lu{constructor(t,e,n,r,s,o,l,c,u,f,m,d,g,y,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,f,m,d,g,y,C,x)}set(t,e,n,r,s,o,l,c,u,f,m,d,g,y,C,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=r,_[1]=s,_[5]=o,_[9]=l,_[13]=c,_[2]=u,_[6]=f,_[10]=m,_[14]=d,_[3]=g,_[7]=y,_[11]=C,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ao.setFromMatrixColumn(t,0).length(),s=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let d=o*f,g=o*m,y=l*f,C=l*m;e[0]=c*f,e[4]=-c*m,e[8]=u,e[1]=g+y*u,e[5]=d-C*u,e[9]=-l*c,e[2]=C-d*u,e[6]=y+g*u,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,g=c*m,y=u*f,C=u*m;e[0]=d+C*l,e[4]=y*l-g,e[8]=o*u,e[1]=o*m,e[5]=o*f,e[9]=-l,e[2]=g*l-y,e[6]=C+d*l,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,g=c*m,y=u*f,C=u*m;e[0]=d-C*l,e[4]=-o*m,e[8]=y+g*l,e[1]=g+y*l,e[5]=o*f,e[9]=C-d*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,g=o*m,y=l*f,C=l*m;e[0]=c*f,e[4]=y*u-g,e[8]=d*u+C,e[1]=c*m,e[5]=C*u+d,e[9]=g*u-y,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,g=o*u,y=l*c,C=l*u;e[0]=c*f,e[4]=C-d*m,e[8]=y*m+g,e[1]=m,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=g*m+y,e[10]=d-C*m}else if(t.order==="XZY"){let d=o*c,g=o*u,y=l*c,C=l*u;e[0]=c*f,e[4]=-m,e[8]=u*f,e[1]=d*m+C,e[5]=o*f,e[9]=g*m-y,e[2]=y*m-g,e[6]=l*f,e[10]=C*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e_,t,n_)}lookAt(t,e,n){let r=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),jr.crossVectors(n,fi),jr.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),jr.crossVectors(n,fi)),jr.normalize(),nc.crossVectors(fi,jr),r[0]=jr.x,r[4]=nc.x,r[8]=fi.x,r[1]=jr.y,r[5]=nc.y,r[9]=fi.y,r[2]=jr.z,r[6]=nc.z,r[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],m=n[5],d=n[9],g=n[13],y=n[2],C=n[6],x=n[10],_=n[14],P=n[3],I=n[7],b=n[11],T=n[15],E=r[0],h=r[4],R=r[8],G=r[12],N=r[1],H=r[5],X=r[9],z=r[13],q=r[2],w=r[6],rt=r[10],K=r[14],V=r[3],$=r[7],at=r[11],wt=r[15];return s[0]=o*E+l*N+c*q+u*V,s[4]=o*h+l*H+c*w+u*$,s[8]=o*R+l*X+c*rt+u*at,s[12]=o*G+l*z+c*K+u*wt,s[1]=f*E+m*N+d*q+g*V,s[5]=f*h+m*H+d*w+g*$,s[9]=f*R+m*X+d*rt+g*at,s[13]=f*G+m*z+d*K+g*wt,s[2]=y*E+C*N+x*q+_*V,s[6]=y*h+C*H+x*w+_*$,s[10]=y*R+C*X+x*rt+_*at,s[14]=y*G+C*z+x*K+_*wt,s[3]=P*E+I*N+b*q+T*V,s[7]=P*h+I*H+b*w+T*$,s[11]=P*R+I*X+b*rt+T*at,s[15]=P*G+I*z+b*K+T*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],f=t[2],m=t[6],d=t[10],g=t[14],y=t[3],C=t[7],x=t[11],_=t[15],P=c*g-u*d,I=l*g-u*m,b=l*d-c*m,T=o*g-u*f,E=o*d-c*f,h=o*m-l*f;return e*(C*P-x*I+_*b)-n*(y*P-x*T+_*E)+r*(y*I-C*T+_*h)-s*(y*b-C*E+x*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(s*f-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=t[9],d=t[10],g=t[11],y=t[12],C=t[13],x=t[14],_=t[15],P=e*l-n*o,I=e*c-r*o,b=e*u-s*o,T=n*c-r*l,E=n*u-s*l,h=r*u-s*c,R=f*C-m*y,G=f*x-d*y,N=f*_-g*y,H=m*x-d*C,X=m*_-g*C,z=d*_-g*x,q=P*z-I*X+b*H+T*N-E*G+h*R;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/q;return t[0]=(l*z-c*X+u*H)*w,t[1]=(r*X-n*z-s*H)*w,t[2]=(C*h-x*E+_*T)*w,t[3]=(d*E-m*h-g*T)*w,t[4]=(c*N-o*z-u*G)*w,t[5]=(e*z-r*N+s*G)*w,t[6]=(x*b-y*h-_*I)*w,t[7]=(f*h-d*b+g*I)*w,t[8]=(o*X-l*N+u*R)*w,t[9]=(n*N-e*X-s*R)*w,t[10]=(y*E-C*b+_*P)*w,t[11]=(m*b-f*E-g*P)*w,t[12]=(l*G-o*H-c*R)*w,t[13]=(e*H-n*G+r*R)*w,t[14]=(C*I-y*T-x*P)*w,t[15]=(f*T-m*I+d*P)*w,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,f=o+o,m=l+l,d=s*u,g=s*f,y=s*m,C=o*f,x=o*m,_=l*m,P=c*u,I=c*f,b=c*m,T=n.x,E=n.y,h=n.z;return r[0]=(1-(C+_))*T,r[1]=(g+b)*T,r[2]=(y-I)*T,r[3]=0,r[4]=(g-b)*E,r[5]=(1-(d+_))*E,r[6]=(x+P)*E,r[7]=0,r[8]=(y+I)*h,r[9]=(x-P)*h,r[10]=(1-(d+C))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ao.set(r[0],r[1],r[2]).length(),l=ao.set(r[4],r[5],r[6]).length(),c=ao.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Vi.copy(this);let u=1/o,f=1/l,m=1/c;return Vi.elements[0]*=u,Vi.elements[1]*=u,Vi.elements[2]*=u,Vi.elements[4]*=f,Vi.elements[5]*=f,Vi.elements[6]*=f,Vi.elements[8]*=m,Vi.elements[9]*=m,Vi.elements[10]*=m,e.setFromRotationMatrix(Vi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=Ci,c=!1){let u=this.elements,f=2*s/(e-t),m=2*s/(n-r),d=(e+t)/(e-t),g=(n+r)/(n-r),y,C;if(c)y=s/(o-s),C=o*s/(o-s);else if(l===Ci)y=-(o+s)/(o-s),C=-2*o*s/(o-s);else if(l===wo)y=-o/(o-s),C=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=C,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=Ci,c=!1){let u=this.elements,f=2/(e-t),m=2/(n-r),d=-(e+t)/(e-t),g=-(n+r)/(n-r),y,C;if(c)y=1/(o-s),C=o/(o-s);else if(l===Ci)y=-2/(o-s),C=-(o+s)/(o-s);else if(l===wo)y=-1/(o-s),C=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=y,u[14]=C,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lu.prototype.isMatrix4=!0;Xe=lu,ao=new it,Vi=new Xe,e_=new it(0,0,0),n_=new it(1,1,1),jr=new it,nc=new it,fi=new it,Mg=new Xe,Sg=new pr,mr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],m=r[2],d=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER="XYZ";La=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i_=0,wg=new it,lo=new pr,Fr=new Xe,ic=new it,ba=new it,r_=new it,s_=new pr,Eg=new it(1,0,0),Tg=new it(0,1,0),Ag=new it(0,0,1),Rg={type:"added"},o_={type:"removed"},co={type:"childadded",child:null},xd={type:"childremoved",child:null},yd=!0,_d=!0,Vn=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=dl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new mr,n=new pr,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new pe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=yd,this.matrixWorldAutoUpdate=_d,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Eg,t)}rotateY(t){return this.rotateOnAxis(Tg,t)}rotateZ(t){return this.rotateOnAxis(Ag,t)}translateOnAxis(t,e){return wg.copy(t).applyQuaternion(this.quaternion),this.position.add(wg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eg,t)}translateY(t){return this.translateOnAxis(Tg,t)}translateZ(t){return this.translateOnAxis(Ag,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ic.copy(t):ic.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(ba,ic,this.up):Fr.lookAt(ic,ba,this.up),this.quaternion.setFromRotationMatrix(Fr),r&&(Fr.extractRotation(r.matrixWorld),lo.setFromRotationMatrix(Fr),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rg),co.child=t,this.dispatchEvent(co),co.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o_),xd.child=t,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rg),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,r_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,s_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),f=o(t.images),m=o(t.shapes),d=o(t.skeletons),g=o(t.animations),y=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),y.length>0&&(n.nodes=y)}return n.object=r,n;function o(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_d=t}};Vn.DEFAULT_UP=new it(0,1,0);oi=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let C of t.hand.values()){let x=e.getJointPose(C,n),_=this._getHandJoint(u,C);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=f.position.distanceTo(m.position),g=.02,y=.005;u.inputState.pinching&&d>g+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=g-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Es={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ee.workingColorSpace){if(t=Zy(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=vd(o,s,t+1/3),this.g=vd(o,s,t),this.b=vd(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=L0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}copyLinearToSRGB(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Ee.workingToColorSpace(zn.copy(this),t),Math.round(we(zn.r*255,0,255))*65536+Math.round(we(zn.g*255,0,255))*256+Math.round(we(zn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(zn.copy(this),e);let n=zn.r,r=zn.g,s=zn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,f=(l+o)/2;if(l===o)c=0,u=0;else{let m=o-l;switch(u=f<=.5?m/(o+l):m/(2-o-l),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=dn){Ee.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,r=zn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Es),Wi.s===0&&(Wi.h=Es.h),Es.s===0&&(Es.h=Wi.h);let n=dd(Wi.h,Es.h,e),r=dd(Wi.s,Es.s,e),s=dd(Wi.l,Es.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ne;ne.NAMES=L0;Is=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new it,Or=new it,bd=new it,Br=new it,uo=new it,ho=new it,Cg=new it,Md=new it,Sd=new it,wd=new it,Ed=new Je,Td=new Je,Ad=new Je,Da=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Xi.subVectors(t,e),r.cross(Xi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Xi.subVectors(r,e),Or.subVectors(n,e),bd.subVectors(t,e);let o=Xi.dot(Xi),l=Xi.dot(Or),c=Xi.dot(bd),u=Or.dot(Or),f=Or.dot(bd),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;let d=1/m,g=(u*c-l*f)*d,y=(o*f-l*c)*d;return s.set(1-g-y,y,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Br)===null?!1:Br.x>=0&&Br.y>=0&&Br.x+Br.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Br)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Br.x),c.addScaledVector(o,Br.y),c.addScaledVector(l,Br.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ed.setScalar(0),Td.setScalar(0),Ad.setScalar(0),Ed.fromBufferAttribute(t,e),Td.fromBufferAttribute(t,n),Ad.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ed,s.x),o.addScaledVector(Td,s.y),o.addScaledVector(Ad,s.z),o}static isFrontFacing(t,e,n,r){return Xi.subVectors(n,e),Or.subVectors(t,e),Xi.cross(Or).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),Xi.cross(Or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;uo.subVectors(r,n),ho.subVectors(s,n),Md.subVectors(t,n);let c=uo.dot(Md),u=ho.dot(Md);if(c<=0&&u<=0)return e.copy(n);Sd.subVectors(t,r);let f=uo.dot(Sd),m=ho.dot(Sd);if(f>=0&&m<=f)return e.copy(r);let d=c*m-f*u;if(d<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(uo,o);wd.subVectors(t,s);let g=uo.dot(wd),y=ho.dot(wd);if(y>=0&&g<=y)return e.copy(s);let C=g*u-c*y;if(C<=0&&u>=0&&y<=0)return l=u/(u-y),e.copy(n).addScaledVector(ho,l);let x=f*y-g*m;if(x<=0&&m-f>=0&&g-y>=0)return Cg.subVectors(s,r),l=(m-f)/(m-f+(g-y)),e.copy(r).addScaledVector(Cg,l);let _=1/(x+C+d);return o=C*_,l=d*_,e.copy(n).addScaledVector(uo,o).addScaledVector(ho,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,qi):qi.fromBufferAttribute(s,o),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ma),sc.subVectors(this.max,Ma),fo.subVectors(t.a,Ma),po.subVectors(t.b,Ma),mo.subVectors(t.c,Ma),!Rd(l_,fo,po,mo,sc)))return!1;ts.subVectors(po,fo),es.subVectors(mo,po),Ts.subVectors(fo,mo);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ts.z,Ts.y,ts.z,0,-ts.x,es.z,0,-es.x,Ts.z,0,-Ts.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ts.y,Ts.x,0];return Rd(e,fo,po,mo,sc)?(oc.crossVectors(ts,es),e=[oc.x,oc.y,oc.z],Rd(e,fo,po,mo,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kr=[new it,new it,new it,new it,new it,new it,new it,new it],qi=new it,rc=new gr,fo=new it,po=new it,mo=new it,ts=new it,es=new it,Ts=new it,Ma=new it,sc=new it,oc=new it,As=new it,l_=[1,0,0,0,1,0,0,0,1];yn=new it,ac=new fe,c_=0,$i=class extends fr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=A0,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?yf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ky(t,this.array)}},Na=class extends $i{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ua=class extends $i{constructor(t,e,n){super(new Uint32Array(t),e,n)}},_n=class extends $i{constructor(t,e,n){super(new Float32Array(t),e,n)}},u_=new gr,Sa=new it,Cd=new it,is=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u_.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Sa,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(Cd)),this.expandByPoint(Sa.copy(t.center).sub(Cd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},h_=0,Ri=new Xe,Id=new Vn,go=new it,pi=new gr,wa=new gr,ur=new it,lc=new it,cc=new it,Pi=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=dl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qy(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return Id.lookAt(t),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,pi.min),cc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];wa.setFromBufferAttribute(l),this.morphTargetsRelative?(lc.addVectors(pi.min,wa.min),cc.addVectors(pi.max,wa.max),pi.expandByPoint(lc),pi.expandByPoint(cc)):(pi.expandByPoint(wa.min),pi.expandByPoint(wa.max))}pi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ur.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ur));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)ur.fromBufferAttribute(l,u),c&&(go.fromBufferAttribute(t,u),ur.add(go)),r=Math.max(r,n.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $i(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new it,c[G]=new it;let f=new it,m=new it,d=new it,g=new fe,y=new fe,C=new fe,x=new it,_=new it;function P(G,N,H){u[G]=u[N]=u[H]=1,f.fromBufferAttribute(n,G),m.fromBufferAttribute(n,N),d.fromBufferAttribute(n,H),g.fromBufferAttribute(s,G),y.fromBufferAttribute(s,N),C.fromBufferAttribute(s,H),m.sub(f),d.sub(f),y.sub(g),C.sub(g);let X=1/(y.x*C.y-C.x*y.y);isFinite(X)&&(x.copy(m).multiplyScalar(C.y).addScaledVector(d,-y.y).multiplyScalar(X),_.copy(d).multiplyScalar(y.x).addScaledVector(m,-C.x).multiplyScalar(X),l[G].add(x),l[N].add(x),l[H].add(x),c[G].add(_),c[N].add(_),c[H].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let G=0,N=I.length;G<N;++G){let H=I[G],X=H.start,z=H.count;for(let q=X,w=Math.min(t.count,X+z);q<w;q+=3)P(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new it,T=new it,E=new it,h=new it;function R(G){E.fromBufferAttribute(r,G),h.copy(E);let N=l[G];b.copy(N),b.sub(E.multiplyScalar(E.dot(N))).normalize(),b.lengthSq()===0&&(Math.abs(h.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(h,b).normalize()),T.crossVectors(h,N);let X=T.dot(c[G])<0?-1:1;o.setXYZW(G,b.x,b.y,b.z,X)}for(let G=0,N=n.count;G<N;++G)u[G]&&R(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $i(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,f=new it,m=new it;if(t)for(let d=0,g=t.count;d<g;d+=3){let y=t.getX(d+0),C=t.getX(d+1),x=t.getX(d+2);r.fromBufferAttribute(e,y),s.fromBufferAttribute(e,C),o.fromBufferAttribute(e,x),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,x),l.add(f),c.add(f),u.add(f),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let d=0,g=e.count;d<g;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ur.fromBufferAttribute(t,e),ur.normalize(),t.setXYZ(e,ur.x,ur.y,ur.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,m=l.normalized,d=new u.constructor(c.length*f),g=0,y=0;for(let C=0,x=c.length;C<x;C++){l.isInterleavedBufferAttribute?g=c[C]*l.data.stride+l.offset:g=c[C]*f;for(let _=0;_<f;_++)d[y++]=u[g++]}return new $i(d,f,m)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,m=u.length;f<m;f++){let d=u[f],g=t(d,n);c.push(g)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let m=0,d=u.length;m<d;m++){let g=u[m];f.push(g.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],m=s[u];for(let d=0,g=m.length;d<g;d++)f.push(m[d].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new it,d_=new it,f_=new pe,Yi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Pd.subVectors(n,e).cross(d_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Pd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f_.getNormalMatrix(t),r=this.coplanarPoint(Pd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p_=0,Gr=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=dl(),this.name="",this.type="Material",this.blending=Uo,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Kd,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zr=new it,Ld=new it,uc=new it,hc=new it,qc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zr.copy(this.origin).addScaledVector(this.direction,e),zr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ld.copy(t).add(e).multiplyScalar(.5),uc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(Ld);let s=t.distanceTo(e)*.5,o=-this.direction.dot(uc),l=hc.dot(this.direction),c=-hc.dot(uc),u=hc.lengthSq(),f=Math.abs(1-o*o),m,d,g,y;if(f>0)if(m=o*c-l,d=o*l-c,y=s*f,m>=0)if(d>=-y)if(d<=y){let C=1/f;m*=C,d*=C,g=m*(m+o*d+2*l)+d*(o*m+d+2*c)+u}else d=s,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*c)+u;else d=-s,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*c)+u;else d<=-y?(m=Math.max(0,-(-o*s+l)),d=m>0?-s:Math.min(Math.max(-s,-c),s),g=-m*m+d*(d+2*c)+u):d<=y?(m=0,d=Math.min(Math.max(-s,-c),s),g=d*(d+2*c)+u):(m=Math.max(0,-(o*s+l)),d=m>0?s:Math.min(Math.max(-s,-c),s),g=-m*m+d*(d+2*c)+u);else d=o>0?-s:s,m=Math.max(0,-(o*d+l)),g=-m*m+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Ld).addScaledVector(uc,d),g}intersectSphere(t,e){if(t.radius<0)return null;zr.subVectors(t.center,this.origin);let n=zr.dot(this.direction),r=zr.dot(zr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,r=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,r=(t.min.x-d.x)*u),f>=0?(s=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(t.min.z-d.z)*m,c=(t.max.z-d.z)*m):(l=(t.max.z-d.z)*m,c=(t.min.z-d.z)*m),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,zr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,m=t.x-o.x,d=t.y-o.y,g=t.z-o.z,y=e.x-o.x,C=e.y-o.y,x=e.z-o.z,_=n.x-o.x,P=n.y-o.y,I=n.z-o.z,b=Math.abs(c),T=Math.abs(u),E=Math.abs(f),h,R,G,N,H,X,z,q,w,rt,K,V;if(b>=T&&b>=E?(G=c,X=m,w=y,V=_,c>=0?(h=u,R=f,N=d,H=g,z=C,q=x,rt=P,K=I):(h=f,R=u,N=g,H=d,z=x,q=C,rt=I,K=P)):T>=E?(G=u,X=d,w=C,V=P,u>=0?(h=f,R=c,N=g,H=m,z=x,q=y,rt=I,K=_):(h=c,R=f,N=m,H=g,z=y,q=x,rt=_,K=I)):(G=f,X=g,w=x,V=I,f>=0?(h=c,R=u,N=m,H=d,z=y,q=C,rt=_,K=P):(h=u,R=c,N=d,H=m,z=C,q=y,rt=P,K=_)),G===0)return null;let $=h/G,at=R/G,wt=1/G,Pt=N-$*X,Jt=H-at*X,ct=z-$*w,At=q-at*w,Xt=rt-$*V,bt=K-at*V,Nt=Xt*At-bt*ct,ae=Pt*bt-Jt*Xt,rn=ct*Jt-At*Pt;if(r){if(Nt<0||ae<0||rn<0)return null}else if((Nt<0||ae<0||rn<0)&&(Nt>0||ae>0||rn>0))return null;let te=Nt+ae+rn;if(te===0)return null;let Ne=wt*(Nt*X+ae*w+rn*V);return(te>0?Ne<0:Ne>0)?null:this.at(Ne/te,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ig=new Xe,Rs=new qc,dc=new is,Pg=new it,fc=new it,pc=new it,mc=new it,Lg=new it,Dg=new it,Ng=new it,gc=new fe,xc=new fe,yc=new fe,Dd=new Je,_c=new Je,Ug=new it,vc=new it,cn=class extends Vn{constructor(t=new Pi,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){_c.setScalar(0);for(let u=0,f=o.length;u<f;u++){let m=c[u];m!==0&&(Dd.fromBufferAttribute(o[u],e),l?_c.addScaledVector(Dd,m):_c.addScaledVector(Dd.sub(n),m))}n.add(_c)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),Rs.copy(t.ray).recast(t.near),!(dc.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(dc,Pg)===null||Rs.origin.distanceToSquared(Pg)>(t.far-t.near)**2))&&(Ig.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(Ig),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,d=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,C=d.length;y<C;y++){let x=d[y],_=o[x.materialIndex],P=Math.max(x.start,g.start),I=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let b=P,T=I;b<T;b+=3){let E=l.getX(b),h=l.getX(b+1),R=l.getX(b+2);r=bc(this,_,t,n,u,f,m,E,h,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let y=Math.max(0,g.start),C=Math.min(l.count,g.start+g.count);for(let x=y,_=C;x<_;x+=3){let P=l.getX(x),I=l.getX(x+1),b=l.getX(x+2);r=bc(this,o,t,n,u,f,m,P,I,b),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let y=0,C=d.length;y<C;y++){let x=d[y],_=o[x.materialIndex],P=Math.max(x.start,g.start),I=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let b=P,T=I;b<T;b+=3){let E=b,h=b+1,R=b+2;r=bc(this,_,t,n,u,f,m,E,h,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let y=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let x=y,_=C;x<_;x+=3){let P=x,I=x+1,b=x+2;r=bc(this,o,t,n,u,f,m,P,I,b),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};Fa=class extends Gn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=ln,f=ln,m,d){super(null,o,l,c,u,f,r,s,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oa=class extends $i{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xo=new Xe,Fg=new Xe,Mc=[],Og=new gr,g_=new Xe,Ea=new cn,Ta=new is,Ba=class extends cn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,g_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xo),Og.copy(t.boundingBox).applyMatrix4(xo),this.boundingBox.union(Og)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xo),Ta.copy(t.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),t.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xo),Fg.multiplyMatrices(n,xo),Ea.matrixWorld=Fg,Ea.raycast(t,Mc);for(let o=0,l=Mc.length;o<l;o++){let c=Mc[o];c.instanceId=s,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(r*this.count),r,this.count,mu,xi));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new is,x_=new fe(.5,.5),Sc=new it,ss=class{constructor(t=new Yi,e=new Yi,n=new Yi,r=new Yi,s=new Yi,o=new Yi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],m=s[5],d=s[6],g=s[7],y=s[8],C=s[9],x=s[10],_=s[11],P=s[12],I=s[13],b=s[14],T=s[15];if(r[0].setComponents(u-o,g-f,_-y,T-P).normalize(),r[1].setComponents(u+o,g+f,_+y,T+P).normalize(),r[2].setComponents(u+l,g+m,_+C,T+I).normalize(),r[3].setComponents(u-l,g-m,_-C,T-I).normalize(),n)r[4].setComponents(c,d,x,b).normalize(),r[5].setComponents(u-c,g-d,_-x,T-b).normalize();else if(r[4].setComponents(u-c,g-d,_-x,T-b).normalize(),e===Ci)r[5].setComponents(u+c,g+d,_+x,T+b).normalize();else if(e===wo)r[5].setComponents(c,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=x_.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Sc.x=r.normal.x>0?t.max.x:t.min.x,Sc.y=r.normal.y>0?t.max.y:t.min.y,Sc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bg=new Xe,Yc=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Bg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ss),n[r].setFromProjectionMatrix(Bg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ss),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},ka=class extends Gn{constructor(t=[],e=Xr,n,r,s,o,l,c,u,f){super(t,e,n,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xr=class extends Gn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends Gn{constructor(t,e,n=Zi,r,s,o,l=ln,c=ln,u,f=dr,m=1){if(f!==dr&&f!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,r,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends Vr{constructor(t,e=Zi,n=Xr,r,s,o=ln,l=ln,c,u=dr){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class i extends Pi{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],m=[],d=0,g=0;y("z","y","x",-1,-1,n,e,t,o,s,0),y("z","y","x",1,-1,n,e,-t,o,s,1),y("x","z","y",1,1,t,n,e,r,o,2),y("x","z","y",1,-1,t,n,-e,r,o,3),y("x","y","z",1,-1,t,e,n,r,s,4),y("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _n(u,3)),this.setAttribute("normal",new _n(f,3)),this.setAttribute("uv",new _n(m,2));function y(C,x,_,P,I,b,T,E,h,R,G){let N=b/h,H=T/R,X=b/2,z=T/2,q=E/2,w=h+1,rt=R+1,K=0,V=0,$=new it;for(let at=0;at<rt;at++){let wt=at*H-z;for(let Pt=0;Pt<w;Pt++){let Jt=Pt*N-X;$[C]=Jt*P,$[x]=wt*I,$[_]=q,u.push($.x,$.y,$.z),$[C]=0,$[x]=0,$[_]=E>0?1:-1,f.push($.x,$.y,$.z),m.push(Pt/h),m.push(1-at/R),K+=1}}for(let at=0;at<R;at++)for(let wt=0;wt<h;wt++){let Pt=d+wt+w*at,Jt=d+wt+w*(at+1),ct=d+(wt+1)+w*(at+1),At=d+(wt+1)+w*at;c.push(Pt,Jt,At),c.push(Jt,ct,At),V+=6}l.addGroup(g,V,G),g+=V,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Hd=class{static triangulate(t,e,n=2){return y_(t,e,n)}},Xa=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];zg(t),Hg(n,t);let o=t.length;e.forEach(zg);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Hg(n,e[c]);let l=Hd.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};qa=class i extends Pi{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,m=t/l,d=e/c,g=[],y=[],C=[],x=[];for(let _=0;_<f;_++){let P=_*d-o;for(let I=0;I<u;I++){let b=I*m-s;y.push(b,-P,0),C.push(0,0,1),x.push(I/l),x.push(1-_/c)}}for(let _=0;_<c;_++)for(let P=0;P<l;P++){let I=P+u*_,b=P+u*(_+1),T=P+1+u*(_+1),E=P+1+u*_;g.push(I,b,E),g.push(b,T,E)}this.setIndex(g),this.setAttribute("position",new _n(y,3)),this.setAttribute("normal",new _n(C,3)),this.setAttribute("uv",new _n(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};O0={clone:Os,merge:Wn},F_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F_,this.fragmentShader=O_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=U_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(r.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$c=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wr=class extends Gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ya=class extends Wr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},$a=class extends Gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zc=class extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};as=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends as{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fd,endingEnd:Fd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Od:s=t,l=2*e-n;break;case Bd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Od:o=t,c=2*n-e;break;case Bd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(n-e)/(r-e),C=y*y,x=C*y,_=-d*x+2*d*C-d*y,P=(1+d)*x+(-1.5-2*d)*C+(-.5+d)*y+1,I=(-1-g)*x+(1.5+g)*C+.5*y,b=g*x-g*C;for(let T=0;T!==l;++T)s[T]=_*o[f+T]+P*o[u+T]+I*o[c+T]+b*o[m+T];return s}},Qc=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),m=1-f;for(let d=0;d!==l;++d)s[d]=o[u+d]*m+o[c+d]*f;return s}},jc=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},tu=class extends as{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,m=this.outTangents;if(!f||!m){let y=(n-e)/(r-e),C=1-y;for(let x=0;x!==l;++x)s[x]=o[u+x]*C+o[c+x]*y;return s}let d=l*2,g=t-1;for(let y=0;y!==l;++y){let C=o[u+y],x=o[c+y],_=g*d+y*2,P=m[_],I=m[_+1],b=t*d+y*2,T=f[b],E=f[b+1],h=k_(n,e,P,T,r);s[y]=B0(h,C,I,E,x)}return s}};gi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Tc(t.settings)&&(n.settings={inTangents:yo(t.settings.inTangents,Array),outTangents:yo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break;case Ud:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return Ud}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Tc(this.settings)&&(Vg(this.settings.inTangents,t),Vg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Tc(this.settings)&&(Wg(this.settings.inTangents,t),Wg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&$y(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ce("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ic,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let m=l*n,d=m-n,g=m+n;for(let y=0;y!==n;++y){let C=e[m+y];if(C!==e[d+y]||C!==e[g+y]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let m=l*n,d=o*n;for(let g=0;g!==n;++g)e[d+g]=e[m+g]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Tc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Hc;ls=class extends gi{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ra;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;eu=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};eu.prototype.ValueTypeName="color";nu=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};nu.prototype.ValueTypeName="number";iu=class extends as{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)pr.slerpFlat(s,0,o,u-l,o,u,c);return s}},Za=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;cs=class extends gi{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ra;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;ru=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};ru.prototype.ValueTypeName="vector";Lc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};su=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return u.push(f,m),this},this.removeHandler=function(f){let m=u.indexOf(f);return m!==-1&&u.splice(m,2),this},this.getHandler=function(f){for(let m=0,d=u.length;m<d;m+=2){let g=u[m],y=u[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k0=new su,Io=class{constructor(t){this.manager=t!==void 0?t:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";_o=new WeakMap,ou=class extends Io{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Lc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let m=_o.get(o);m===void 0&&(m=[],_o.set(o,m)),m.push({onLoad:e,onError:r})}return o}let l=Eo("img");function c(){f(),e&&e(this);let m=_o.get(this)||[];for(let d=0;d<m.length;d++){let g=m[d];g.onLoad&&g.onLoad(this)}_o.delete(this),s.manager.itemEnd(t)}function u(m){f(),r&&r(m),Lc.remove(`image:${t}`);let d=_o.get(this)||[];for(let g=0;g<d.length;g++){let y=d[g];y.onError&&y.onError(m)}_o.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Lc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Ja=class extends Io{constructor(t){super(t)}load(t,e,n,r){let s=new Gn,o=new ou(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Po=class extends Vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ka=class extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nd=new Xe,qg=new it,Yg=new it,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qg.setFromMatrixPosition(t.matrixWorld),e.position.copy(qg),Yg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Nd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===wo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Nd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new it,Rc=new pr,hr=new it,ja=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Rc,hr),hr.x===1&&hr.y===1&&hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,hr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ac,Rc,hr),hr.x===1&&hr.y===1&&hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,hr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ns=new it,$g=new fe,Zg=new fe,Hn=class extends ja{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gc*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,$g,Zg),e.subVectors(Zg,$g)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hd*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gd=class extends Qa{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ls=class extends Po{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Gd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},tl=class extends ja{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vd=class extends Qa{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lo=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new Vd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vo=-90,bo=1,Do=class extends Vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hn(vo,bo,t,e);r.layers=this.layers,this.add(r);let s=new Hn(vo,bo,t,e);s.layers=this.layers,this.add(s);let o=new Hn(vo,bo,t,e);o.layers=this.layers,this.add(o);let l=new Hn(vo,bo,t,e);l.layers=this.layers,this.add(l);let c=new Hn(vo,bo,t,e);c.layers=this.layers,this.add(c);let u=new Hn(vo,bo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,f]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,d,g),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},au=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},vf="\\[\\]\\.:\\/",z_=new RegExp("["+vf+"]","g"),bf="[^"+vf+"]",H_="[^"+vf.replace("\\.","")+"]",G_=/((?:WC+[\/:])*)/.source.replace("WC",bf),V_=/(WCOD+)?/.source.replace("WCOD",H_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),q_=new RegExp("^"+G_+V_+W_+X_+"$"),Y_=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Wd=class{constructor(t,e,n){let r=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Y_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(e.objectIndex)||Cc.includes(r)||Cc.includes(s)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=Wd;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];f1=new Float32Array(1),Af=class Af{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Af.prototype.isMatrix2=!0;Xd=Af;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function ax(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function J_(i){let t=new WeakMap;function e(c,u){let f=c.array,m=c.usage,d=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,m),c.onUploadCallback();let y;if(f instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)y=i.HALF_FLOAT;else if(f instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=i.SHORT;else if(f instanceof Uint32Array)y=i.UNSIGNED_INT;else if(f instanceof Int32Array)y=i.INT;else if(f instanceof Int8Array)y=i.BYTE;else if(f instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,u,f){let m=u.array,d=u.updateRanges;if(i.bindBuffer(f,c),d.length===0)i.bufferSubData(f,0,m);else{d.sort(r);let g=0;for(let y=1;y<d.length;y++){let C=d[g],x=d[y];x.start<=C.start+C.count+1?C.count=Math.max(C.count,x.start+x.count-C.start):(++g,d[g]=x)}d.length=g+1;for(let y=0,C=d.length;y<C;y++){let x=d[y];i.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}function ju(i,t,e){return new ml(i,{minFilter:Us,generateMipmaps:t,type:Ji,colorSpace:Ca,depthBuffer:e})}function ko(i,t,e){return new Li({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:In,blending:Ds,depthTest:!1,depthWrite:!1})}function z0(i){return ko(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function H0(i){return ko(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function LM(){return ko("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function NM(i,t,e,n,r,s){let o=new ne(0),l=r===!0?0:1,c,u,f=null,m=0,d=null,g=new WeakMap,y=null;function C(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let h=E.mapping;(h===Xr||h===us||h===il||h===rl)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(T):E=t.get(E)}return E}function x(T){let E=T.background,h=g.get(T);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(T,h));let R=T.backgroundBlurriness;if(h.texture!==E||h.version!==E.pmremVersion||h.blurriness!==R){let G=E.image;if(!(G&&(E.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;y===null&&(y=new Pf(i)),h.renderTarget=y.fromTexture(E,R,h.renderTarget),h.texture!==E&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),E.addEventListener("dispose",h.onTextureDispose),h.texture=E),h.version=E.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function _(T){let E=!1,h=C(T);h===null?I(o,l):h&&h.isColor&&(I(h,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(T,E){let h=C(E);h&&h.isCubeTexture?(u===void 0&&(u=new cn(new os(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Os(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,G,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(DM.makeRotationFromEuler(E.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(lx),u.material.toneMapped=Ee.getTransfer(h.colorSpace)!==ke,(f!==h||m!==h.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=h,m=h.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new cn(new qa(2,2),new Li({name:"BackgroundMaterial",uniforms:Os(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(h.colorSpace)!==ke,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||m!==h.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=h,m=h.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function I(T,E){T.getRGB(Ju,_f(i)),e.buffers.color.setClear(Ju.r,Ju.g,Ju.b,E,s)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,I(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,I(o,l)},render:_,addToRenderList:P,dispose:b}}function UM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function l(H,X,z,q,w){let rt=!1,K=m(H,q,z,X);s!==K&&(s=K,u(s.object)),rt=g(H,q,z,w),rt&&y(H,q,z,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,b(H,X,z,q),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function c(){return i.createVertexArray()}function u(H){return i.bindVertexArray(H)}function f(H){return i.deleteVertexArray(H)}function m(H,X,z,q){let w=q.wireframe===!0,rt=n[X.id];rt===void 0&&(rt={},n[X.id]=rt);let K=H.isInstancedMesh===!0?H.id:0,V=rt[K];V===void 0&&(V={},rt[K]=V);let $=V[z.id];$===void 0&&($={},V[z.id]=$);let at=$[w];return at===void 0&&(at=d(c()),$[w]=at),at}function d(H){let X=[],z=[],q=[];for(let w=0;w<e;w++)X[w]=0,z[w]=0,q[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:q,object:H,attributes:{},index:null}}function g(H,X,z,q){let w=s.attributes,rt=X.attributes,K=0,V=z.getAttributes();for(let $ in V)if(V[$].location>=0){let wt=w[$],Pt=rt[$];if(Pt===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Pt=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Pt=H.instanceColor)),wt===void 0||wt.attribute!==Pt||Pt&&wt.data!==Pt.data)return!0;K++}return s.attributesNum!==K||s.index!==q}function y(H,X,z,q){let w={},rt=X.attributes,K=0,V=z.getAttributes();for(let $ in V)if(V[$].location>=0){let wt=rt[$];wt===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(wt=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(wt=H.instanceColor));let Pt={};Pt.attribute=wt,wt&&wt.data&&(Pt.data=wt.data),w[$]=Pt,K++}s.attributes=w,s.attributesNum=K,s.index=q}function C(){let H=s.newAttributes;for(let X=0,z=H.length;X<z;X++)H[X]=0}function x(H){_(H,0)}function _(H,X){let z=s.newAttributes,q=s.enabledAttributes,w=s.attributeDivisors;z[H]=1,q[H]===0&&(i.enableVertexAttribArray(H),q[H]=1),w[H]!==X&&(i.vertexAttribDivisor(H,X),w[H]=X)}function P(){let H=s.newAttributes,X=s.enabledAttributes;for(let z=0,q=X.length;z<q;z++)X[z]!==H[z]&&(i.disableVertexAttribArray(z),X[z]=0)}function I(H,X,z,q,w,rt,K){K===!0?i.vertexAttribIPointer(H,X,z,w,rt):i.vertexAttribPointer(H,X,z,q,w,rt)}function b(H,X,z,q){C();let w=q.attributes,rt=z.getAttributes(),K=X.defaultAttributeValues;for(let V in rt){let $=rt[V];if($.location>=0){let at=w[V];if(at===void 0&&(V==="instanceMatrix"&&H.instanceMatrix&&(at=H.instanceMatrix),V==="instanceColor"&&H.instanceColor&&(at=H.instanceColor)),at!==void 0){let wt=at.normalized,Pt=at.itemSize,Jt=t.get(at);if(Jt===void 0)continue;let ct=Jt.buffer,At=Jt.type,Xt=Jt.bytesPerElement,bt=At===i.INT||At===i.UNSIGNED_INT||at.gpuType===du;if(at.isInterleavedBufferAttribute){let Nt=at.data,ae=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,rn=at.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let te=0;te<$.locationSize;te++)_($.location+te,Nt.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let te=0;te<$.locationSize;te++)x($.location+te);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let te=0;te<$.locationSize;te++)I($.location+te,Pt/$.locationSize,At,wt,ae*Xt,(rn+Pt/$.locationSize*te)*Xt,bt)}else{if(at.isInstancedBufferAttribute){for(let Nt=0;Nt<$.locationSize;Nt++)_($.location+Nt,at.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)x($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Nt=0;Nt<$.locationSize;Nt++)I($.location+Nt,Pt/$.locationSize,At,wt,Pt*Xt,Pt/$.locationSize*Nt*Xt,bt)}}else if(K!==void 0){let wt=K[V];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv($.location,wt);break;case 3:i.vertexAttrib3fv($.location,wt);break;case 4:i.vertexAttrib4fv($.location,wt);break;default:i.vertexAttrib1fv($.location,wt)}}}}P()}function T(){G();for(let H in n){let X=n[H];for(let z in X){let q=X[z];for(let w in q){let rt=q[w];for(let K in rt)f(rt[K].object),delete rt[K];delete q[w]}}delete n[H]}}function E(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let z in X){let q=X[z];for(let w in q){let rt=q[w];for(let K in rt)f(rt[K].object),delete rt[K];delete q[w]}}delete n[H.id]}function h(H){for(let X in n){let z=n[X];for(let q in z){let w=z[q];if(w[H.id]===void 0)continue;let rt=w[H.id];for(let K in rt)f(rt[K].object),delete rt[K];delete w[H.id]}}}function R(H){for(let X in n){let z=n[X],q=H.isInstancedMesh===!0?H.id:0,w=z[q];if(w!==void 0){for(let rt in w){let K=w[rt];for(let V in K)f(K[V].object),delete K[V];delete w[rt]}delete z[q],Object.keys(z).length===0&&delete n[X]}}}function G(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:C,enableAttribute:x,disableUnusedAttributes:P}}function FM(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function OM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Ki&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==ai&&h!==xi&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(he("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:y,maxTextureSize:C,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:P,maxVaryings:I,maxFragmentUniforms:b,maxSamples:T,samples:E}}function BM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Yi,l=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let g=m.length!==0||d||n!==0||r;return r=d,n=m.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,d){e=f(m,d,0)},this.setState=function(m,d,g){let y=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,_=i.get(m);if(!r||y===null||y.length===0||s&&!x)s?f(null):u();else{let P=s?0:n,I=P*4,b=_.clippingState||null;c.value=b,b=f(y,d,I,g);for(let T=0;T!==I;++T)b[T]=e[T];_.clippingState=b,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,d,g,y){let C=m!==null?m.length:0,x=null;if(C!==0){if(x=c.value,y!==!0||x===null){let _=g+C*4,P=d.matrixWorldInverse;l.getNormalMatrix(P),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,b=g;I!==C;++I,b+=4)o.copy(m[I]).applyMatrix4(P,l),o.normal.toArray(x,b),x[b+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,x}}function WM(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function XM(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ux}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qM(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function YM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(d,g=!1){return d==null?null:g?o(d):s(d)}function s(d){if(d&&d.isTexture){let g=d.mapping;if(g===il||g===rl)if(t.has(d)){let y=t.get(d).texture;return l(y,d.mapping)}else{let y=d.image;if(y&&y.height>0){let C=new ml(y.height);return C.fromEquirectangularTexture(i,d),t.set(d,C),d.addEventListener("dispose",u),l(C.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,y=g===il||g===rl,C=g===Xr||g===us;if(y||C){let x=e.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return n===null&&(n=new Bo(i)),x=y?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let P=d.image;return y&&P&&P.height>0||C&&P&&c(P)?(n===null&&(n=new Bo(i)),x=y?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",f),x.texture):null}}}return d}function l(d,g){return g===il?d.mapping=Xr:g===rl&&(d.mapping=us),d}function c(d){let g=0,y=6;for(let C=0;C<y;C++)d[C]!==void 0&&g++;return g===y}function u(d){let g=d.target;g.removeEventListener("dispose",u);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function f(d){let g=d.target;g.removeEventListener("dispose",f);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function $M(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ii("WebGLRenderer: "+n+" extension not supported."),r}}}function ZM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(y=>delete r[y]);function l(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let x in y.attributes)t.remove(y.attributes[x]);y.removeEventListener("dispose",l),delete r[y.id],o.unregister(y);let C=s.get(y);C&&(t.remove(C),s.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,C){return r[C.id]!==void 0||(C.addEventListener("dispose",l),r[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function f(y){let C=y.attributes;for(let x in C)t.update(C[x],i.ARRAY_BUFFER)}function m(y){let C=y.index,x=y.attributes.position,_=0;if(x===void 0)return;let P=C!==null?C.count:x.count-1,I=x.count>=65535?Ua:Na,b=new I(Math.ceil(P/3)*6,1),T=b.array;if(C!==null){let h=C.array;_=C.version;for(let R=0,G=0;R<P;R+=3){let N=h[R+0],H=h[R+1],X=h[R+2];T[G++]=N,T[G++]=H,T[G++]=H,T[G++]=X,T[G++]=X,T[G++]=N}}else{_=x.version;for(let h=0,R=0;h<P;h+=3){let G=h+0,N=h+1,H=h+2;T[R++]=G,T[R++]=N,T[R++]=N,T[R++]=H,T[R++]=H,T[R++]=G}}b.version=_;let E=s.get(y);E&&t.remove(E),s.set(y,b)}function d(y){let C=s.get(y);if(C){let x=y.index;x!==null&&C.version<x.version&&m(y)}else m(y);return s.get(y)}function g(){for(let y in r){let C=r[y].deref();C!==void 0&&c(C)}}return{get:u,update:f,getWireframeAttribute:d,dispose:g}}function JM(i,t,e){let n;function r(m){n=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,d){i.drawElements(n,d,s,m*o),e.update(d,n,1)}function u(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,m*o,g),e.update(d,n,g))}function f(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,m,0,g);let C=0;for(let x=0;x<g;x++)C+=d[x];e.update(C,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function KM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function QM(i,t,e){let n=new WeakMap,r=new Je;function s(o,l,c){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=f!==void 0?f.length:0,d=n.get(l);if(d===void 0||d.count!==m){let G=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",G)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],I=0;g===!0&&(I=1),y===!0&&(I=2),C===!0&&(I=3);let b=l.attributes.position.count*I,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*T*4*m),h=new Pa(E,b,T,m);h.type=xi,h.needsUpdate=!0;let R=I*4;for(let N=0;N<m;N++){let H=x[N],X=_[N],z=P[N],q=b*T*4*N;for(let w=0;w<H.count;w++){let rt=w*R;g===!0&&(r.fromBufferAttribute(H,w),E[q+rt+0]=r.x,E[q+rt+1]=r.y,E[q+rt+2]=r.z,E[q+rt+3]=0),y===!0&&(r.fromBufferAttribute(X,w),E[q+rt+4]=r.x,E[q+rt+5]=r.y,E[q+rt+6]=r.z,E[q+rt+7]=0),C===!0&&(r.fromBufferAttribute(z,w),E[q+rt+8]=r.x,E[q+rt+9]=r.y,E[q+rt+10]=r.z,E[q+rt+11]=z.itemSize===4?r.w:1)}}d={count:m,texture:h,size:new fe(b,T)},n.set(l,d),l.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let C=0;C<u.length;C++)g+=u[C];let y=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function jM(i,t,e,n,r){let s=new WeakMap;function o(u){let f=r.render.frame,m=u.geometry,d=t.get(u,m);if(s.get(d)!==f&&(t.update(d),s.set(d,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return d}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}function eS(i,t,e,n,r,s){let o=new mi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new Pi;f.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _n([0,2,0,0,2,0],2));let m=new $c({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new cn(f,m),g=new tl(-1,1,1,-1,0,1),y=null,C=null,x=!1,_,P=null,I=[],b=!1,T=performance.now();this.setSize=function(E,h){o.setSize(E,h),l!==null&&l.setSize(E,h),c!==null&&c.setSize(E,h);for(let R=0;R<I.length;R++){let G=I[R];G.setSize&&G.setSize(E,h)}},this.setEffects=function(E){I=E,b=I.length>0&&I[0].isRenderPass===!0;let h=o.width,R=o.height;I.length>0&&l===null&&(l=new mi(h,R,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),c=new mi(h,R,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&I.some(N=>N.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&u===null&&(u=new Vr(h,R),s===!0&&(u.format=vr,u.type=Fs)),o.dispose(),o.depthTexture=G?u:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let N=0;N<I.length;N++){let H=I[N];H.setSize&&H.setSize(h,R),G&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(u)}},this.begin=function(E,h){if(x||E.toneMapping===_r&&I.length===0)return!1;if(P=h,h!==null){let R=h.width,G=h.height;(o.width!==R||o.height!==G)&&this.setSize(R,G)}return b===!1&&E.setRenderTarget(o),_=E.toneMapping,E.toneMapping=_r,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=_,x=!0;let h=performance.now(),R=(h-T)/1e3;T=h;let G=o,N=l;for(let H=0;H<I.length;H++){let X=I[H];X.enabled!==!1&&(X.render(E,N,G,R),X.needsSwap!==!1&&(G=N,N=N===l?c:l))}if(y!==E.outputColorSpace||C!==E.toneMapping){y=E.outputColorSpace,C=E.toneMapping,m.defines={},Ee.getTransfer(y)===ke&&(m.defines.SRGB_TRANSFER="");let H=tS[C];H&&(m.defines[H]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=G.texture,E.setRenderTarget(P),E.render(d,g),P=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),m.dispose()}}function zo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=W0[r];if(s===void 0&&(s=new Float32Array(r),W0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=X0[t];e===void 0&&(e=new Int32Array(t),X0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function rS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function sS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function oS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(vn(e,n))return;$0.set(n),i.uniformMatrix2fv(this.addr,!1,$0),bn(e,n)}}function aS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(vn(e,n))return;Y0.set(n),i.uniformMatrix3fv(this.addr,!1,Y0),bn(e,n)}}function lS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(vn(e,n))return;q0.set(n),i.uniformMatrix4fv(this.addr,!1,q0),bn(e,n)}}function cS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function hS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function dS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function fS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function mS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function gS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function nh(i){return i.version===0&&(i.compareFunction=mf,i.needsUpdate=!0),i}function xS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=nh(dx):s=hx,e.setTexture2D(t||s,r)}function yS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||mx,r)}function _S(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=nh(fx):s=gx,e.setTextureCube(t||s,r)}function vS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||px,r)}function bS(i){switch(i){case 5126:return nS;case 35664:return iS;case 35665:return rS;case 35666:return sS;case 35674:return oS;case 35675:return aS;case 35676:return lS;case 5124:case 35670:return cS;case 35667:case 35671:return uS;case 35668:case 35672:return hS;case 35669:case 35673:return dS;case 5125:return fS;case 36294:return pS;case 36295:return mS;case 36296:return gS;case 35678:case 36198:case 36298:case 36306:case 35682:return xS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}function MS(i,t){i.uniform1fv(this.addr,t)}function SS(i,t){let e=zo(t,this.size,2);i.uniform2fv(this.addr,e)}function wS(i,t){let e=zo(t,this.size,3);i.uniform3fv(this.addr,e)}function ES(i,t){let e=zo(t,this.size,4);i.uniform4fv(this.addr,e)}function TS(i,t){let e=zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function AS(i,t){let e=zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function RS(i,t){let e=zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function CS(i,t){i.uniform1iv(this.addr,t)}function IS(i,t){i.uniform2iv(this.addr,t)}function PS(i,t){i.uniform3iv(this.addr,t)}function LS(i,t){i.uniform4iv(this.addr,t)}function DS(i,t){i.uniform1uiv(this.addr,t)}function NS(i,t){i.uniform2uiv(this.addr,t)}function US(i,t){i.uniform3uiv(this.addr,t)}function FS(i,t){i.uniform4uiv(this.addr,t)}function OS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=nh(dx):o=hx;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function BS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||mx,s[o])}function kS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nh(fx):o=gx;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function zS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);vn(n,s)||(i.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||px,s[o])}function HS(i){switch(i){case 5126:return MS;case 35664:return SS;case 35665:return wS;case 35666:return ES;case 35674:return TS;case 35675:return AS;case 35676:return RS;case 5124:case 35670:return CS;case 35667:case 35671:return IS;case 35668:case 35672:return PS;case 35669:case 35673:return LS;case 5125:return DS;case 36294:return NS;case 36295:return US;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return OS;case 35679:case 36299:case 36307:return BS;case 35680:case 36300:case 36308:case 36293:return kS;case 36289:case 36303:case 36311:case 36292:return zS}}function Z0(i,t){i.seq.push(t),i.map[t.id]=t}function GS(i,t,e){let n=i.name,r=n.length;for(Cf.lastIndex=0;;){let s=Cf.exec(n),o=Cf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){Z0(e,u===void 0?new Lf(l,i,t):new Df(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Nf(l),Z0(e,m)),e=m}}}function J0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function XS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function qS(i){Ee._getMatrix(K0,Ee.workingColorSpace,i);let t=`mat3( ${K0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Ia:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+XS(i.getShaderSource(t),l)}else return s}function YS(i,t){let e=qS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ZS(i,t){let e=$S[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function JS(){Ee.getLuminanceCoefficients(Ku);let i=Ku.x.toFixed(4),t=Ku.y.toFixed(4),e=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function QS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function pl(i){return i!==""}function j0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tx(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Uf(i){return i.replace(tw,ew)}function ew(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uf(e)}function ex(i){return i.replace(nw,iw)}function iw(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nx(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sw(i){return rw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function aw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ow[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function cw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lw[i.combine]||"ENVMAP_BLENDING_NONE"}function uw(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=sw(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=aw(e),m=cw(e),d=KS(e),g=QS(s),y=r.createProgram(),C,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pl).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pl).join(`
`),x.length>0&&(x+=`
`)):(C=[nx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),x=[nx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_r?"#define TONE_MAPPING":"",e.toneMapping!==_r?ve.tonemapping_pars_fragment:"",e.toneMapping!==_r?ZS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,YS("linearToOutputTexel",e.outputColorSpace),JS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pl).join(`
`)),o=Uf(o),o=j0(o,e),o=tx(o,e),l=Uf(l),l=j0(l,e),l=tx(l,e),o=ex(o),l=ex(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,C=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let P=_+C+o,I=_+x+l,b=J0(r,r.VERTEX_SHADER,P),T=J0(r,r.FRAGMENT_SHADER,I);r.attachShader(y,b),r.attachShader(y,T),e.index0AttributeName!==void 0?r.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(N){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(y)||"",X=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(T)||"",q=H.trim(),w=X.trim(),rt=z.trim(),K=!0,V=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,b,T);else{let $=Q0(r,b,"vertex"),at=Q0(r,T,"fragment");ce("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+$+`
`+at)}else q!==""?he("WebGLProgram: Program Info Log:",q):(w===""||rt==="")&&(V=!1);V&&(N.diagnostics={runnable:K,programLog:q,vertexShader:{log:w,prefix:C},fragmentShader:{log:rt,prefix:x}})}r.deleteShader(b),r.deleteShader(T),h=new Oo(r,y),R=jS(r,y)}let h;this.getUniforms=function(){return h===void 0&&E(this),h};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(y,VS)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WS++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=T,this}function dw(i){return i===hs||i===cl||i===ul}function fw(i,t,e,n,r,s){let o=new La,l=new Ff,c=new Set,u=[],f=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return c.add(h),h===0?"uv":`uv${h}`}function y(h,R,G,N,H,X){let z=N.fog,q=H.geometry,w=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,rt=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,K=t.get(h.envMap||w,rt),V=d[h.type],$=n.precision;h.precision!==null&&($=n.getMaxPrecision(h.precision),$!==h.precision&&he("WebGLProgram.getParameters:",h.precision,"not supported, using",$,"instead."));let at=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=at!==void 0?at.length:0,Pt=0;q.morphAttributes.position!==void 0&&(Pt=1),q.morphAttributes.normal!==void 0&&(Pt=2),q.morphAttributes.color!==void 0&&(Pt=3);let Jt,ct,At,Xt;if(V){let Ct=Mr[V];Jt=Ct.vertexShader,ct=Ct.fragmentShader}else{Jt=h.vertexShader,ct=h.fragmentShader;let Ct=l.getVertexShaderStage(h),ye=l.getFragmentShaderStage(h);l.update(h,Ct,ye),At=Ct.id,Xt=ye.id}let bt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),ae=H.isInstancedMesh===!0,rn=H.isBatchedMesh===!0,te=!!h.map,Ne=!!h.matcap,zt=!!K,Me=zt&&K.isPMREMTexture===!0,Pe=!!h.aoMap,Ue=!!h.lightMap,Ln=!!h.bumpMap&&h.wireframe===!1,ze=!!h.normalMap,Dn=!!h.displacementMap,fn=!!h.emissiveMap,Xn=!!h.metalnessMap,qn=!!h.roughnessMap,Qn=h.anisotropy>0,W=h.clearcoat>0,An=h.diffuseRoughness>0,qe=h.dispersion>0,Fe=h.retroreflectivity>0,Tt=h.iridescence>0,Ye=h.sheen>0,ee=h.transmission>0,le=Qn&&!!h.anisotropyMap,L=W&&!!h.clearcoatMap,M=W&&!!h.clearcoatNormalMap,Z=W&&!!h.clearcoatRoughnessMap,gt=An&&!!h.diffuseRoughnessMap,ft=Tt&&!!h.iridescenceMap,xt=Tt&&!!h.iridescenceThicknessMap,Rt=Ye&&!!h.sheenColorMap,st=Ye&&!!h.sheenRoughnessMap,lt=!!h.specularMap,Et=!!h.specularColorMap,qt=!!h.specularIntensityMap,U=ee&&!!h.transmissionMap,ot=ee&&!!h.thicknessMap,_t=!!h.gradientMap,Mt=!!h.alphaMap,Lt=h.alphaTest>0,Dt=!!h.alphaHash,ie=!!h.extensions,ut=_r;h.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let xe=Me?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Vt={shaderID:V,shaderType:h.type,shaderName:h.name,vertexShader:Jt,fragmentShader:ct,defines:h.defines,customVertexShaderID:At,customFragmentShaderID:Xt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:$,batching:rn,batchingColor:rn&&H._colorsTexture!==null,instancing:ae,instancingColor:ae&&H.instanceColor!==null,instancingMorph:ae&&H.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:te,matcap:Ne,envMap:zt,envMapMode:zt&&K.mapping,envMapPMREM:Me,envMapMaxLod:Me?xe.length-1:null,envMapSize:Me?xe[0].width:null,aoMap:Pe,lightMap:Ue,bumpMap:Ln,normalMap:ze,displacementMap:Dn,emissiveMap:fn,normalMapObjectSpace:ze&&h.normalMapType===v0,normalMapTangentSpace:ze&&h.normalMapType===hl,packedNormalMap:ze&&h.normalMapType===hl&&dw(h.normalMap.format),metalnessMap:Xn,roughnessMap:qn,anisotropy:Qn,anisotropyMap:le,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:An,diffuseRoughnessMap:gt,dispersion:qe,retroreflection:Fe,iridescence:Tt,iridescenceMap:ft,iridescenceThicknessMap:xt,sheen:Ye,sheenColorMap:Rt,sheenRoughnessMap:st,specularMap:lt,specularColorMap:Et,specularIntensityMap:qt,transmission:ee,transmissionMap:U,thicknessMap:ot,gradientMap:_t,opaque:h.transparent===!1&&h.blending===Uo&&h.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:Dt,combine:h.combine,mapUv:te&&g(h.map.channel),aoMapUv:Pe&&g(h.aoMap.channel),lightMapUv:Ue&&g(h.lightMap.channel),bumpMapUv:Ln&&g(h.bumpMap.channel),normalMapUv:ze&&g(h.normalMap.channel),displacementMapUv:Dn&&g(h.displacementMap.channel),emissiveMapUv:fn&&g(h.emissiveMap.channel),metalnessMapUv:Xn&&g(h.metalnessMap.channel),roughnessMapUv:qn&&g(h.roughnessMap.channel),anisotropyMapUv:le&&g(h.anisotropyMap.channel),clearcoatMapUv:L&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(h.sheenRoughnessMap.channel),specularMapUv:lt&&g(h.specularMap.channel),specularColorMapUv:Et&&g(h.specularColorMap.channel),specularIntensityMapUv:qt&&g(h.specularIntensityMap.channel),transmissionMapUv:U&&g(h.transmissionMap.channel),thicknessMapUv:ot&&g(h.thicknessMap.channel),alphaMapUv:Mt&&g(h.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ze||Qn),vertexNormals:!!q.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(te||Mt),fog:!!z,useFog:h.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||q.attributes.normal===void 0&&ze===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Nt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&h.map.isVideoTexture===!0&&Ee.getTransfer(h.map.colorSpace)===ke,decodeVideoTextureEmissive:fn&&h.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(h.emissiveMap.colorSpace)===ke,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Pn,flipSided:h.side===In,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ie&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&h.extensions.multiDraw===!0||rn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function C(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let G in h.defines)R.push(G),R.push(h.defines[G]);return h.isRawShaderMaterial===!1&&(x(R,h),_(R,h)),R.push(h.customProgramCacheKey),R.join()}function x(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function _(h,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function P(h){let R=d[h.type],G;if(R){let N=Mr[R];G=O0.clone(N.uniforms)}else G=h.uniforms;return G}function I(h,R){let G=f.get(R);return G!==void 0?++G.usedTimes:(G=new uw(i,R,h,r),u.push(G),f.set(R,G)),G}function b(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),f.delete(h.cacheKey),h.destroy()}}function T(h){l.remove(h)}function E(){l.dispose()}return{getParameters:y,getProgramCacheKey:C,getUniforms:P,acquireProgram:I,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:E}}function pw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function mw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rx(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,y,C,x,_){let P=i[t];return P===void 0?(P={id:d.id,object:d,geometry:g,material:y,materialVariant:o(d),groupOrder:C,renderOrder:d.renderOrder,z:x,group:_},i[t]=P):(P.id=d.id,P.object=d,P.geometry=g,P.material=y,P.materialVariant=o(d),P.groupOrder=C,P.renderOrder=d.renderOrder,P.z=x,P.group=_),t++,P}function c(d,g,y,C,x,_,P){P.reversedDepth===!0&&(x=-x);let I=l(d,g,y,C,x,_);y.transmission>0?n.push(I):y.transparent===!0?r.push(I):e.push(I)}function u(d,g,y,C,x,_){let P=l(d,g,y,C,x,_);y.transmission>0?n.unshift(P):y.transparent===!0?r.unshift(P):e.unshift(P)}function f(d,g){e.length>1&&e.sort(d||mw),n.length>1&&n.sort(g||ix),r.length>1&&r.sort(g||ix)}function m(){for(let d=t,g=i.length;d<g;d++){let y=i[d];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:m,sort:f}}function gw(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new rx,i.set(n,[o])):r>=s.length?(o=new rx,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new ne};break;case"SpotLight":e={position:new it,direction:new it,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function yw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function vw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bw(i){let t=new xw,e=yw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new Xe,o=new Xe;function l(u){let f=0,m=0,d=0,g=0,y=0,C=0,x=0,_=0,P=0,I=0,b=0,T=0,E=0,h=0,R=0,G=0;u.sort(vw);for(let H=0,X=u.length;H<X;H++){let z=u[H],q=z.color,w=z.intensity,rt=z.distance,K=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===hs?K=z.shadow.map.texture:K=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*w,m+=q.g*w,d+=q.b*w;else if(z.isSunLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,at=e.get(z);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[y]=at,n.sunShadowMap[y]=K;let wt=$.getViewportCount();for(let Pt=0;Pt<wt;Pt++)n.sunShadowMatrix[C+Pt]=$.getMatrix(Pt),n.sunShadowCascade[C+Pt]=$._cascadeData[Pt];C+=wt,y++}n.sun[g]=V,g++}else if(z.isDirectionalLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,at=e.get(z);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,n.directionalShadow[x]=at,n.directionalShadowMap[x]=K,n.directionalShadowMatrix[x]=z.shadow.matrix,T++}n.directional[x]=V,x++}else if(z.isSpotLight){let V=t.get(z);V.position.setFromMatrixPosition(z.matrixWorld),V.color.copy(q).multiplyScalar(w),V.distance=rt,V.coneCos=Math.cos(z.angle),V.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),V.decay=z.decay,n.spot[P]=V;let $=z.shadow;if(z.map&&(n.spotLightMap[R]=z.map,R++,$.updateMatrices(z),z.castShadow&&G++),n.spotLightMatrix[P]=$.matrix,z.castShadow){let at=e.get(z);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,n.spotShadow[P]=at,n.spotShadowMap[P]=K,h++}P++}else if(z.isRectAreaLight){let V=t.get(z);V.color.copy(q).multiplyScalar(w),V.halfWidth.set(z.width*.5,0,0),V.halfHeight.set(0,z.height*.5,0),n.rectArea[I]=V,I++}else if(z.isPointLight){let V=t.get(z);if(V.color.copy(z.color).multiplyScalar(z.intensity),V.distance=z.distance,V.decay=z.decay,z.castShadow){let $=z.shadow,at=e.get(z);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,at.shadowCameraNear=$.camera.near,at.shadowCameraFar=$.camera.far,n.pointShadow[_]=at,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=z.shadow.matrix,E++}n.point[_]=V,_++}else if(z.isHemisphereLight){let V=t.get(z);V.skyColor.copy(z.color).multiplyScalar(w),V.groundColor.copy(z.groundColor).multiplyScalar(w),n.hemi[b]=V,b++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=d;let N=n.hash;(N.sunLength!==g||N.directionalLength!==x||N.pointLength!==_||N.spotLength!==P||N.rectAreaLength!==I||N.hemiLength!==b||N.numSunShadows!==y||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==h||N.numSpotMaps!==R)&&(n.sun.length=g,n.directional.length=x,n.spot.length=P,n.rectArea.length=I,n.point.length=_,n.hemi.length=b,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,N.sunLength=g,N.directionalLength=x,N.pointLength=_,N.spotLength=P,N.rectAreaLength=I,N.hemiLength=b,N.numSunShadows=y,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=h,N.numSpotMaps=R,n.version=_w++)}function c(u,f){let m=0,d=0,g=0,y=0,C=0,x=0,_=f.matrixWorldInverse;for(let P=0,I=u.length;P<I;P++){let b=u[P];if(b.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),m++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(_),d++}else if(b.isSpotLight){let T=n.spot[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(_),y++}else if(b.isRectAreaLight){let T=n.rectArea[C];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),o.identity(),s.copy(b.matrixWorld),s.premultiply(_),o.extractRotation(s),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),C++}else if(b.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(_),g++}else if(b.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(_),x++}}}return{setup:l,setupView:c,state:n}}function sx(i){let t=new bw(i),e=[],n=[],r=[];function s(m){f.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function l(m){n.push(m)}function c(){t.setup(e),r.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Mw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new sx(i),t.set(r,[l])):s>=o.length?(l=new sx(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function Aw(i,t,e){let n=new ss,r=new fe,s=new fe,o=new Je,l=new Zc,c=new Jc,u={},f=e.maxTextureSize,m={[yr]:In,[In]:yr,[Pn]:Pn},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Sw,fragmentShader:ww}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new Pi;y.setAttribute("position",new $i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new cn(y,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let _=this.type;this.render=function(E,h,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===cu&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=el);let G=i.getRenderTarget(),N=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ds),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=_!==this.type;z&&h.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(w=>w.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,w=E.length;q<w;q++){let rt=E[q],K=rt.shadow;if(K===void 0){he("WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let V=K.getFrameExtents();r.multiply(V),s.copy(K.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/V.x),r.x=s.x*V.x,K.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/V.y),r.y=s.y*V.y,K.mapSize.y=s.y));let $=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=$,K.map===null||z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===No){if(rt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new mi(r.x,r.y,{format:hs,type:Ji,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),K.map.texture.name=rt.name+".shadowMap",K.map.depthTexture=new Vr(r.x,r.y,xi),K.map.depthTexture.name=rt.name+".shadowMapDepth",K.map.depthTexture.format=dr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln}else rt.isPointLight?(K.map=new ml(r.x),K.map.depthTexture=new za(r.x,Zi)):(K.map=new mi(r.x,r.y),K.map.depthTexture=new Vr(r.x,r.y,Zi)),K.map.depthTexture.name=rt.name+".shadowMap",K.map.depthTexture.format=dr,this.type===el?(K.map.depthTexture.compareFunction=$?pf:ff,K.map.depthTexture.minFilter=Kn,K.map.depthTexture.magFilter=Kn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let at=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();rt.isPointLight!==!0&&K.updateMatrices(rt,R);let wt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let Pt=0;Pt<at;Pt++){let Jt=K.getCamera(Pt);if(rt.isPointLight){let ct=K.camera,At=K.matrix,Xt=rt.distance||ct.far;Xt!==ct.far&&(ct.far=Xt,ct.updateProjectionMatrix()),fl.setFromMatrixPosition(rt.matrixWorld),ct.position.copy(fl),If.copy(ct.position),If.add(Ew[Pt]),ct.up.copy(Tw[Pt]),ct.lookAt(If),ct.updateMatrixWorld(),At.makeTranslation(-fl.x,-fl.y,-fl.z),ox.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),K._frustum.setFromProjectionMatrix(ox,ct.coordinateSystem,ct.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(K.map),i.clear());let ct=K.getViewport(Pt);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),X.viewport(o)}n=K.getFrustum(Pt),b(h,R,Jt,rt,wt,this.type)}K.isPointLightShadow!==!0&&this.type===No&&P(K,R),K.needsUpdate=!1}_=this.type,x.needsUpdate=!1,i.setRenderTarget(G,N,H)};function P(E,h){let R=t.update(C);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new mi(r.x,r.y,{format:hs,type:Ji}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(h,null,R,d,C,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(h,null,R,g,C,null)}function I(E,h,R,G){let N=null,H=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)N=H;else if(N=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let X=N.uuid,z=h.uuid,q=u[X];q===void 0&&(q={},u[X]=q);let w=q[z];w===void 0&&(w=N.clone(),q[z]=w,h.addEventListener("dispose",T)),N=w}if(N.visible=h.visible,N.wireframe=h.wireframe,G===No?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:m[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let X=i.properties.get(N);X.light=R}return N}function b(E,h,R,G,N,H){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&H===No)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let q=t.update(E),w=E.material;if(Array.isArray(w)){let rt=q.groups;for(let K=0,V=rt.length;K<V;K++){let $=rt[K],at=w[$.materialIndex];if(at&&at.visible){let wt=I(E,at,G,H);E.onBeforeShadow(i,E,h,R,q,wt,$),i.renderBufferDirect(R,null,q,wt,E,$),E.onAfterShadow(i,E,h,R,q,wt,$)}}}else if(w.visible){let rt=I(E,w,G,H);E.onBeforeShadow(i,E,h,R,q,rt,null),i.renderBufferDirect(R,null,q,rt,E,null),E.onAfterShadow(i,E,h,R,q,rt,null)}}let z=E.children;for(let q=0,w=z.length;q<w;q++)b(z[q],h,R,G,N,H)}function T(E){E.target.removeEventListener("dispose",T);for(let R in u){let G=u[R],N=E.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function Rw(i,t){function e(){let U=!1,ot=new Je,_t=null,Mt=new Je(0,0,0,0);return{setMask:function(Lt){_t!==Lt&&!U&&(i.colorMask(Lt,Lt,Lt,Lt),_t=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Dt,ie,ut,xe){xe===!0&&(Lt*=ut,Dt*=ut,ie*=ut),ot.set(Lt,Dt,ie,ut),Mt.equals(ot)===!1&&(i.clearColor(Lt,Dt,ie,ut),Mt.copy(ot))},reset:function(){U=!1,_t=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,_t=null,Mt=null,Lt=null;return{setReversed:function(Dt){if(ot!==Dt){let ie=t.get("EXT_clip_control");Dt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let ut=Lt;Lt=null,this.setClear(ut)}},getReversed:function(){return ot},setTest:function(Dt){Dt?Nt(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Dt){_t!==Dt&&!U&&(i.depthMask(Dt),_t=Dt)},setFunc:function(Dt){if(ot&&(Dt=P0[Dt]),Mt!==Dt){switch(Dt){case Dc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case So:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case Bc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Dt}},setLocked:function(Dt){U=Dt},setClear:function(Dt){Lt!==Dt&&(Lt=Dt,ot&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){U=!1,_t=null,Mt=null,Lt=null,ot=!1}}}function r(){let U=!1,ot=null,_t=null,Mt=null,Lt=null,Dt=null,ie=null,ut=null,xe=null;return{setTest:function(Vt){U||(Vt?Nt(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Vt){ot!==Vt&&!U&&(i.stencilMask(Vt),ot=Vt)},setFunc:function(Vt,Ct,ye){(_t!==Vt||Mt!==Ct||Lt!==ye)&&(i.stencilFunc(Vt,Ct,ye),_t=Vt,Mt=Ct,Lt=ye)},setOp:function(Vt,Ct,ye){(Dt!==Vt||ie!==Ct||ut!==ye)&&(i.stencilOp(Vt,Ct,ye),Dt=Vt,ie=Ct,ut=ye)},setLocked:function(Vt){U=Vt},setClear:function(Vt){xe!==Vt&&(i.clearStencil(Vt),xe=Vt)},reset:function(){U=!1,ot=null,_t=null,Mt=null,Lt=null,Dt=null,ie=null,ut=null,xe=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,f={},m={},d={},g=new WeakMap,y=[],C=null,x=!1,_=null,P=null,I=null,b=null,T=null,E=null,h=null,R=new ne(0,0,0),G=0,N=!1,H=null,X=null,z=null,q=null,w=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,V=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec($)[1]),K=V>=1):$.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=V>=2);let at=null,wt={},Pt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),ct=new Je().fromArray(Pt),At=new Je().fromArray(Jt);function Xt(U,ot,_t,Mt){let Lt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(U,Dt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<_t;ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(ot+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Dt}let bt={};bt[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Nt(i.DEPTH_TEST),o.setFunc(So),ze(!1),Dn(qd),Nt(i.CULL_FACE),Ue(Ds);function Nt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ae(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function rn(U,ot){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ot&&d[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),d[i.DRAW_FRAMEBUFFER]=ot,d[i.READ_FRAMEBUFFER]=ot,!0):d[U]===ot?!1:(i.bindFramebuffer(U,ot),d[U]=ot,!0)}function te(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function Ne(U,ot){let _t=y,Mt=!1;if(U){_t=g.get(ot),_t===void 0&&(_t=[],g.set(ot,_t));let Lt=U.textures;if(_t.length!==Lt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ie=Lt.length;Dt<ie;Dt++)_t[Dt]=i.COLOR_ATTACHMENT0+Dt;_t.length=Lt.length,Mt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(_t)}function zt(U){return C!==U?(i.useProgram(U),C=U,!0):!1}let Me={[Ns]:i.FUNC_ADD,[jg]:i.FUNC_SUBTRACT,[t0]:i.FUNC_REVERSE_SUBTRACT};Me[e0]=i.MIN,Me[n0]=i.MAX;let Pe={[i0]:i.ZERO,[r0]:i.ONE,[s0]:i.SRC_COLOR,[Jd]:i.SRC_ALPHA,[h0]:i.SRC_ALPHA_SATURATE,[c0]:i.DST_COLOR,[a0]:i.DST_ALPHA,[o0]:i.ONE_MINUS_SRC_COLOR,[Kd]:i.ONE_MINUS_SRC_ALPHA,[u0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,ot,_t,Mt,Lt,Dt,ie,ut,xe,Vt){if(U===Ds){x===!0&&(ae(i.BLEND),x=!1);return}if(x===!1&&(Nt(i.BLEND),x=!0),U!==Qg){if(U!==_||Vt!==N){if((P!==Ns||T!==Ns)&&(i.blendEquation(i.FUNC_ADD),P=Ns,T=Ns),Vt)switch(U){case Uo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFunc(i.ONE,i.ONE);break;case $d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",U);break}else switch(U){case Uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $d:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zd:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",U);break}I=null,b=null,E=null,h=null,R.set(0,0,0),G=0,_=U,N=Vt}return}Lt=Lt||ot,Dt=Dt||_t,ie=ie||Mt,(ot!==P||Lt!==T)&&(i.blendEquationSeparate(Me[ot],Me[Lt]),P=ot,T=Lt),(_t!==I||Mt!==b||Dt!==E||ie!==h)&&(i.blendFuncSeparate(Pe[_t],Pe[Mt],Pe[Dt],Pe[ie]),I=_t,b=Mt,E=Dt,h=ie),(ut.equals(R)===!1||xe!==G)&&(i.blendColor(ut.r,ut.g,ut.b,xe),R.copy(ut),G=xe),_=U,N=!1}function Ln(U,ot){U.side===Pn?ae(i.CULL_FACE):Nt(i.CULL_FACE);let _t=U.side===In;ot&&(_t=!_t),ze(_t),U.blending===Uo&&U.transparent===!1?Ue(Ds):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Mt=U.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){H!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),H=U)}function Dn(U){U!==Jg?(Nt(i.CULL_FACE),U!==X&&(U===qd?i.cullFace(i.BACK):U===Kg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),X=U}function fn(U){U!==z&&(K&&i.lineWidth(U),z=U)}function Xn(U,ot,_t){U?(Nt(i.POLYGON_OFFSET_FILL),(q!==ot||w!==_t)&&(q=ot,w=_t,o.getReversed()&&(ot=-ot,_t=-_t),i.polygonOffset(ot,_t))):ae(i.POLYGON_OFFSET_FILL)}function qn(U){U?Nt(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Qn(U){U===void 0&&(U=i.TEXTURE0+rt-1),at!==U&&(i.activeTexture(U),at=U)}function W(U,ot,_t){_t===void 0&&(at===null?_t=i.TEXTURE0+rt-1:_t=at);let Mt=wt[_t];Mt===void 0&&(Mt={type:void 0,texture:void 0},wt[_t]=Mt),(Mt.type!==U||Mt.texture!==ot)&&(at!==_t&&(i.activeTexture(_t),at=_t),i.bindTexture(U,ot||bt[U]),Mt.type=U,Mt.texture=ot)}function An(){let U=wt[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Z(){try{i.texImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function gt(){try{i.texImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function ft(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function xt(U,ot){m[U]!==ot&&(i.pixelStorei(U,ot),m[U]=ot)}function Rt(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function st(U){At.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function lt(U,ot){let _t=u.get(ot);_t===void 0&&(_t=new WeakMap,u.set(ot,_t));let Mt=_t.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(ot,U.name),i.uniformBlockBinding(ot,Mt,Mt),_t.set(U,Mt))}function Et(U,ot,_t){let Lt=u.get(ot).get(U);c[Lt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,_t),c[Lt]=_t)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},at=null,wt={},d={},c={},g=new WeakMap,y=[],C=null,x=!1,_=null,P=null,I=null,b=null,T=null,E=null,h=null,R=new ne(0,0,0),G=0,N=!1,H=null,X=null,z=null,q=null,w=null,ct.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Nt,disable:ae,bindFramebuffer:rn,getBoundFramebuffer:te,drawBuffers:Ne,useProgram:zt,setBlending:Ue,setMaterial:Ln,setFlipSided:ze,setCullFace:Dn,setLineWidth:fn,setPolygonOffset:Xn,setScissorTest:qn,activeTexture:Qn,bindTexture:W,unbindTexture:An,compressedTexImage2D:qe,compressedTexImage3D:Fe,texImage2D:Z,texImage3D:gt,pixelStorei:xt,getParameter:ft,updateUBOMapping:lt,uniformBlockBinding:Et,texStorage2D:L,texStorage3D:M,texSubImage2D:Tt,texSubImage3D:Ye,compressedTexSubImage2D:ee,compressedTexSubImage3D:le,scissor:Rt,viewport:st,reset:qt}}function Cw(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,f=new WeakMap,m=new Set,d,g=new WeakMap,y=new Set,C=new FinalizationRegistry(L=>y.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,M){return x?new OffscreenCanvas(L,M):Eo("canvas")}function P(L,M,Z){let gt=1,ft=le(L);if((ft.width>Z||ft.height>Z)&&(gt=Z/Math.max(ft.width,ft.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(gt*ft.width),Rt=Math.floor(gt*ft.height);d===void 0&&(d=_(xt,Rt));let st=M?_(xt,Rt):d;return st.width=xt,st.height=Rt,st.getContext("2d").drawImage(L,0,0,xt,Rt),he("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+xt+"x"+Rt+")."),st}else return"data"in L&&he("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function I(L){return L.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,M,Z,gt,ft,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=M;if(M===i.RED&&(Z===i.FLOAT&&(st=i.R32F),Z===i.HALF_FLOAT&&(st=i.R16F),Z===i.UNSIGNED_BYTE&&(st=i.R8),Z===i.UNSIGNED_SHORT&&Rt&&(st=Rt.R16_EXT),Z===i.SHORT&&Rt&&(st=Rt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.R8UI),Z===i.UNSIGNED_SHORT&&(st=i.R16UI),Z===i.UNSIGNED_INT&&(st=i.R32UI),Z===i.BYTE&&(st=i.R8I),Z===i.SHORT&&(st=i.R16I),Z===i.INT&&(st=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(st=i.RG32F),Z===i.HALF_FLOAT&&(st=i.RG16F),Z===i.UNSIGNED_BYTE&&(st=i.RG8),Z===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RG16_EXT),Z===i.SHORT&&Rt&&(st=Rt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RG8UI),Z===i.UNSIGNED_SHORT&&(st=i.RG16UI),Z===i.UNSIGNED_INT&&(st=i.RG32UI),Z===i.BYTE&&(st=i.RG8I),Z===i.SHORT&&(st=i.RG16I),Z===i.INT&&(st=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Z===i.UNSIGNED_INT&&(st=i.RGB32UI),Z===i.BYTE&&(st=i.RGB8I),Z===i.SHORT&&(st=i.RGB16I),Z===i.INT&&(st=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Z===i.UNSIGNED_INT&&(st=i.RGBA32UI),Z===i.BYTE&&(st=i.RGBA8I),Z===i.SHORT&&(st=i.RGBA16I),Z===i.INT&&(st=i.RGBA32I)),M===i.RGB&&(Z===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RGB16_EXT),Z===i.SHORT&&Rt&&(st=Rt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),M===i.RGBA){let lt=xt?Ia:Ee.getTransfer(ft);Z===i.FLOAT&&(st=i.RGBA32F),Z===i.HALF_FLOAT&&(st=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(st=lt===ke?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Rt&&(st=Rt.RGBA16_EXT),Z===i.SHORT&&Rt&&(st=Rt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function h(L,M){let Z;return L?M===null||M===Zi||M===Fs?Z=i.DEPTH24_STENCIL8:M===xi?Z=i.DEPTH32F_STENCIL8:M===Fo&&(Z=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zi||M===Fs?Z=i.DEPTH_COMPONENT24:M===xi?Z=i.DEPTH_COMPONENT32F:M===Fo&&(Z=i.DEPTH_COMPONENT16),Z}function R(L,M){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==ln&&L.minFilter!==Kn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function G(L){let M=new WeakRef(L);n.get(L).__ref=M,y.add(M),C.register(L,M,M)}function N(L){let M=n.get(L).__ref;M!==void 0&&(y.delete(M),C.unregister(M))}function H(L){z(L.target)}function X(L){q(L.target)}function z(L){L.removeEventListener("dispose",H),N(L),rt(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&m.delete(L)}function q(L){L.removeEventListener("dispose",X),N(L),V(L)}function w(){for(let L of y){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?q(M):z(M))}y.clear(),m.clear()}function rt(L){let M=n.get(L);if(M.__webglInit===void 0)return;let Z=L.source,gt=g.get(Z);if(gt){let ft=gt[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&K(L),Object.keys(gt).length===0&&g.delete(Z)}n.remove(L)}function K(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let Z=L.source,gt=g.get(Z);delete gt[M.__cacheKey],o.memory.textures--}function V(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&z(Z),L.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(M.__webglFramebuffer[ft]))for(let xt=0;xt<M.__webglFramebuffer[ft].length;xt++)i.deleteFramebuffer(M.__webglFramebuffer[ft][xt]);else i.deleteFramebuffer(M.__webglFramebuffer[ft]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ft])}else{if(Array.isArray(M.__webglFramebuffer))for(let ft=0;ft<M.__webglFramebuffer.length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[ft]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ft=0;ft<M.__webglColorRenderbuffer.length;ft++)M.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ft]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let gt=L.textures;for(let ft=0,xt=gt.length;ft<xt;ft++){let Rt=n.get(gt[ft]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(gt[ft])}n.remove(L)}let $=0;function at(){$=0}function wt(){return $}function Pt(L){$=L}function Jt(){let L=$;return L>=r.maxTextures&&he("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,L}function ct(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function At(L,M){let Z=n.get(L);if(L.isVideoTexture&&Ye(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let gt=L.image;if(gt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(Z,L,M);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function Xt(L,M){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Ue(Z,L,M);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function bt(L,M){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Ue(Z,L,M);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function Nt(L,M){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){Ln(Z,L,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let ae={[Jn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},rn={[ln]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[of]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[y0]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},te={[M0]:i.NEVER,[mf]:i.ALWAYS,[S0]:i.LESS,[ff]:i.LEQUAL,[w0]:i.EQUAL,[pf]:i.GEQUAL,[E0]:i.GREATER,[T0]:i.NOTEQUAL};function Ne(L,M){let Z=M.magFilter,gt=M.minFilter;if(M.type===xi&&M.format!==dr&&M.format!==vr&&t.has("OES_texture_float_linear")===!1&&((Z!==ln||gt!==ln&&gt!==hu)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=ln,gt=gt!==ln&&gt!==Kn&&M.mipmaps.length>0?hu:ln),i.texParameteri(L,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ae[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rn[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rn[gt]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==of&&M.minFilter!==Us||M.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function zt(L,M){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",H),G(M));let gt=M.source,ft=g.get(gt);ft===void 0&&(ft={},g.set(gt,ft));let xt=ct(M);if(xt!==L.__cacheKey){ft[xt]===void 0&&(ft[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ft[xt].usedTimes++;let Rt=ft[L.__cacheKey];Rt!==void 0&&(ft[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&K(M)),L.__cacheKey=xt,L.__webglTexture=ft[xt].texture}return Z}function Me(L,M,Z){return Math.floor(Math.floor(L/Z)/M)}function Pe(L,M,Z,gt){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Z,gt,M.data);else{xt.sort((qt,U)=>qt.start-U.start);let Rt=0;for(let qt=1;qt<xt.length;qt++){let U=xt[Rt],ot=xt[qt],_t=U.start+U.count,Mt=Me(ot.start,M.width,4),Lt=Me(U.start,M.width,4);ot.start<=_t+1&&Mt===Lt&&Me(ot.start+ot.count-1,M.width,4)===Mt?U.count=Math.max(U.count,ot.start+ot.count-U.start):(++Rt,xt[Rt]=ot)}xt.length=Rt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let qt=0,U=xt.length;qt<U;qt++){let ot=xt[qt],_t=Math.floor(ot.start/4),Mt=Math.ceil(ot.count/4),Lt=_t%M.width,Dt=Math.floor(_t/M.width),ie=Mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Dt,ie,ut,Z,gt,M.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Ue(L,M,Z){let gt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(gt=i.TEXTURE_3D);let ft=zt(L,M),xt=M.source;e.bindTexture(gt,L.__webglTexture,i.TEXTURE0+Z);let Rt=n.get(xt);if(xt.version!==Rt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ut=Ee.getPrimaries(Ee.workingColorSpace),xe=M.colorSpace===Qi?null:Ee.getPrimaries(M.colorSpace),Vt=M.colorSpace===Qi||ut===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let lt=P(M.image,!1,r.maxTextureSize);lt=ee(M,lt);let Et=s.convert(M.format,M.colorSpace),qt=s.convert(M.type),U=E(M.internalFormat,Et,qt,M.normalized,M.colorSpace,M.isVideoTexture);Ne(gt,M);let ot,_t=M.mipmaps,Mt=M.isVideoTexture!==!0,Lt=Rt.__version===void 0||ft===!0,Dt=xt.dataReady,ie=R(M,lt);if(M.isDepthTexture)U=h(M.format===vr,M.type),Lt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,U,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,Et,qt,null));else if(M.isDataTexture)if(_t.length>0){Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,_t[0].width,_t[0].height);for(let ut=0,xe=_t.length;ut<xe;ut++)ot=_t[ut],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,Et,qt,ot.data):e.texImage2D(i.TEXTURE_2D,ut,U,ot.width,ot.height,0,Et,qt,ot.data);M.generateMipmaps=!1}else Mt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,lt.width,lt.height),Dt&&Pe(M,lt,Et,qt)):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,Et,qt,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Mt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,_t[0].width,_t[0].height,lt.depth);for(let ut=0,xe=_t.length;ut<xe;ut++)if(ot=_t[ut],M.format!==Ki)if(Et!==null)if(Mt){if(Dt)if(M.layerUpdates.size>0){let Vt=Mf(ot.width,ot.height,M.format,M.type);for(let Ct of M.layerUpdates){let ye=ot.data.subarray(Ct*Vt/ot.data.BYTES_PER_ELEMENT,(Ct+1)*Vt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ct,ot.width,ot.height,1,Et,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,lt.depth,Et,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,U,ot.width,ot.height,lt.depth,0,ot.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,lt.depth,Et,qt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,U,ot.width,ot.height,lt.depth,0,Et,qt,ot.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,_t[0].width,_t[0].height);for(let ut=0,xe=_t.length;ut<xe;ut++)ot=_t[ut],M.format!==Ki?Et!==null?Mt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,Et,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,U,ot.width,ot.height,0,ot.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,ot.width,ot.height,Et,qt,ot.data):e.texImage2D(i.TEXTURE_2D,ut,U,ot.width,ot.height,0,Et,qt,ot.data)}else if(M.isDataArrayTexture)if(Mt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,lt.width,lt.height,lt.depth),Dt)if(M.layerUpdates.size>0){let ut=Mf(lt.width,lt.height,M.format,M.type);for(let xe of M.layerUpdates){let Vt=lt.data.subarray(xe*ut/lt.data.BYTES_PER_ELEMENT,(xe+1)*ut/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,lt.width,lt.height,1,Et,qt,Vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,qt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,lt.width,lt.height,lt.depth,0,Et,qt,lt.data);else if(M.isData3DTexture)Mt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ie,U,lt.width,lt.height,lt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,qt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,U,lt.width,lt.height,lt.depth,0,Et,qt,lt.data);else if(M.isFramebufferTexture){if(Lt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,U,lt.width,lt.height);else{let ut=lt.width,xe=lt.height;for(let Vt=0;Vt<ie;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,U,ut,xe,0,Et,qt,null),ut>>=1,xe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ut){ut.appendChild(lt),m.add(M),ut.onpaint=ye=>{let He=ye.changedElements;for(let pn of m)He.includes(pn.image)&&(pn.needsUpdate=!0)},ut.requestPaint();return}let xe;try{xe=ut.getElementImageDefaultSize(lt)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;ut.requestPaint();return}let Vt=Math.ceil(xe.width),Ct=Math.ceil(xe.height);if(Vt===0||Ct===0)return;(Lt||L.__width!==Vt||L.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Vt,L.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Vt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Mt&&Lt){let ut=le(_t[0]);e.texStorage2D(i.TEXTURE_2D,ie,U,ut.width,ut.height)}for(let ut=0,xe=_t.length;ut<xe;ut++)ot=_t[ut],Mt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et,qt,ot):e.texImage2D(i.TEXTURE_2D,ut,U,Et,qt,ot);M.generateMipmaps=!1}else if(Mt){if(Lt){let ut=le(lt);e.texStorage2D(i.TEXTURE_2D,ie,U,ut.width,ut.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,qt,lt)}else e.texImage2D(i.TEXTURE_2D,0,U,Et,qt,lt);I(M)&&M.mipmapsAutoUpdate===!0&&b(gt),Rt.__version=xt.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ln(L,M,Z){if(M.image.length!==6)return;let gt=zt(L,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let xt=n.get(ft);if(ft.version!==xt.__version||gt===!0){e.activeTexture(i.TEXTURE0+Z);let Rt=Ee.getPrimaries(Ee.workingColorSpace),st=M.colorSpace===Qi?null:Ee.getPrimaries(M.colorSpace),lt=M.colorSpace===Qi||Rt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Et=M.isCompressedTexture||M.image[0].isCompressedTexture,qt=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!Et&&!qt?U[Ct]=P(M.image[Ct],!0,r.maxCubemapSize):U[Ct]=qt?M.image[Ct].image:M.image[Ct],U[Ct]=ee(M,U[Ct]);let ot=U[0],_t=s.convert(M.format,M.colorSpace),Mt=s.convert(M.type),Lt=E(M.internalFormat,_t,Mt,M.normalized,M.colorSpace),Dt=M.isVideoTexture!==!0,ie=xt.__version===void 0||gt===!0,ut=ft.dataReady,xe=R(M,ot);Ne(i.TEXTURE_CUBE_MAP,M);let Vt;if(M.isDepthTexture){if(Lt=h(M.format===vr,M.type),ie)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,ot.width,ot.height,0,_t,Mt,null)}else if(Et){Dt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,ot.width,ot.height);for(let Ct=0;Ct<6;Ct++){Vt=U[Ct].mipmaps;for(let ye=0;ye<Vt.length;ye++){let He=Vt[ye];M.format!==Ki?_t!==null?Dt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,He.width,He.height,_t,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,He.width,He.height,0,He.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,He.width,He.height,_t,Mt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,He.width,He.height,0,_t,Mt,He.data)}}}else{if(Vt=M.mipmaps,Dt&&ie){Vt.length>0&&xe++;let Ct=le(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(qt){Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,_t,Mt,U[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,U[Ct].width,U[Ct].height,0,_t,Mt,U[Ct].data);for(let ye=0;ye<Vt.length;ye++){let pn=Vt[ye].image[Ct].image;Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,pn.width,pn.height,_t,Mt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,pn.width,pn.height,0,_t,Mt,pn.data)}}else{Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,_t,Mt,U[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,_t,Mt,U[Ct]);for(let ye=0;ye<Vt.length;ye++){let He=Vt[ye];Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,_t,Mt,He.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,_t,Mt,He.image[Ct])}}}I(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ze(L,M,Z,gt,ft,xt){let Rt=s.convert(Z.format,Z.colorSpace),st=s.convert(Z.type),lt=E(Z.internalFormat,Rt,st,Z.normalized,Z.colorSpace),Et=n.get(M),qt=n.get(Z);if(qt.__renderTarget=M,!Et.__hasExternalTextures){let U=Math.max(1,M.width>>xt),ot=Math.max(1,M.height>>xt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,xt,lt,U,ot,M.depth,0,Rt,st,null):e.texImage2D(ft,xt,lt,U,ot,0,Rt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ft,qt.__webglTexture,0,Fe(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ft,qt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(L,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let gt=M.depthTexture,ft=gt&&gt.isDepthTexture?gt.type:null,xt=h(M.stencilBuffer,ft),Rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(M),xt,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(M),xt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let gt=M.textures;for(let ft=0;ft<gt.length;ft++){let xt=gt[ft],Rt=s.convert(xt.format,xt.colorSpace),st=s.convert(xt.type),lt=E(xt.internalFormat,Rt,st,xt.normalized,xt.colorSpace);Tt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(M),lt,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(M),lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fn(L,M,Z){let gt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(M.depthTexture);ft.__renderTarget=M;let xt=gt?M.depthTexture.image[0]:M.depthTexture.image;(!ft.__webglTexture||xt.width!==M.width||xt.height!==M.height)&&(xt.width=M.width,xt.height=M.height,M.depthTexture.needsUpdate=!0),gt?Nt(M.depthTexture,0):At(M.depthTexture,0);let Rt=ft.__webglTexture,st=Fe(M),lt=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Et=M.depthTexture.format===vr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===dr)Tt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,lt,Rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Et,lt,Rt,0);else if(M.depthTexture.format===vr)Tt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,lt,Rt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Et,lt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(L){let M=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let gt=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),gt){let ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,gt.removeEventListener("dispose",ft)};gt.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=gt}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let gt=0;gt<6;gt++)fn(M.__webglFramebuffer[gt],L,gt);else L.texture.mipmaps.length>0?fn(M.__webglFramebuffer[0],L,0):fn(M.__webglFramebuffer,L,0);else if(Z){M.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[gt]),M.__webglDepthbuffer[gt]===void 0)M.__webglDepthbuffer[gt]=i.createRenderbuffer(),Dn(M.__webglDepthbuffer[gt],L,!1);else{let ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Dn(M.__webglDepthbuffer,L,!1);else{let ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(L,M,Z){let gt=n.get(L);M!==void 0&&ze(gt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Xn(L)}function Qn(L){let M=L.texture,Z=n.get(L),gt=n.get(M);L.addEventListener("dispose",X),G(L);let ft=L.textures,xt=L.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=M.version,o.memory.textures++),xt){Z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(M.mipmaps.length>0){Z.__webglFramebuffer[st]=[];for(let lt=0;lt<M.mipmaps.length;lt++)Z.__webglFramebuffer[st][lt]=i.createFramebuffer()}else Z.__webglFramebuffer[st]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let st=0;st<M.mipmaps.length;st++)Z.__webglFramebuffer[st]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let st=0,lt=ft.length;st<lt;st++){let Et=n.get(ft[st]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let st=0;st<ft.length;st++){let lt=ft[st];Z.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[st]);let Et=s.convert(lt.format,lt.colorSpace),qt=s.convert(lt.type),U=E(lt.internalFormat,Et,qt,lt.normalized,lt.colorSpace,L.isXRRenderTarget===!0),ot=Fe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Z.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Dn(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let st=0;st<6;st++)if(M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)ze(Z.__webglFramebuffer[st][lt],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else ze(Z.__webglFramebuffer[st],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);I(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let st=0,lt=ft.length;st<lt;st++){let Et=ft[st],qt=n.get(Et),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,qt.__webglTexture),Ne(U,Et),ze(Z.__webglFramebuffer,L,Et,i.COLOR_ATTACHMENT0+st,U,0),I(Et)&&b(U)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,gt.__webglTexture),Ne(st,M),M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)ze(Z.__webglFramebuffer[lt],L,M,i.COLOR_ATTACHMENT0,st,lt);else ze(Z.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,st,0);I(M)?b(st):M.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Xn(L)}function W(L){let M=L.textures;for(let Z=0,gt=M.length;Z<gt;Z++){let ft=M[Z];if(I(ft)&&ft.mipmapsAutoUpdate===!0){let xt=T(L),Rt=n.get(ft).__webglTexture;e.bindTexture(xt,Rt),b(xt),e.unbindTexture()}}}let An=[];function qe(L){if(L.samples>0){if(Tt(L)===!1){let M=L.textures,Z=L.width,gt=L.height,ft=i.COLOR_BUFFER_BIT,xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),st=M.length>1;if(st)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let qt=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,Z,gt,0,0,Z,gt,ft,i.NEAREST),c===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&An.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let qt=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Fe(L){return Math.min(r.maxSamples,L.samples)}function Tt(L){let M=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ye(L){let M=o.render.frame;f.get(L)!==M&&(f.set(L,M),L.update())}function ee(L,M){let Z=L.colorSpace,gt=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Ca&&Z!==Qi&&(Ee.getTransfer(Z)===ke?(gt!==Ki||ft!==ai)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Z)),M}function le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Jt,this.resetTextureUnits=at,this.getTextureUnits=wt,this.setTextureUnits=Pt,this.setTexture2D=At,this.setTexture2DArray=Xt,this.setTexture3D=bt,this.setTextureCube=Nt,this.rebindTextures=qn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Tt,this.dispose=w}function Iw(i,t){function e(n,r=Qi){let s,o=Ee.getTransfer(r);if(n===ai)return i.UNSIGNED_BYTE;if(n===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===lf)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===du)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===df)return i.RGB;if(n===Ki)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===mu)return i.RED;if(n===gu)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===xu)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===sl||n===ol||n===al||n===ll)if(o===ke)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_u||n===vu||n===bu||n===Mu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_u)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===wu||n===Eu||n===Tu||n===Au||n===cl||n===Ru)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Su||n===wu)return o===ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tu)return s.COMPRESSED_R11_EAC;if(n===Au)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cl)return s.COMPRESSED_RG11_EAC;if(n===Ru)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Gu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Cu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gu)return o===ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vu||n===Wu||n===Xu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Vu)return o===ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Yu||n===ul||n===$u)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===qu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Nw(i,t){function e(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function n(x,_){_.color.getRGB(x.fogColor.value,_f(i)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function r(x,_,P,I,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(x,_):_.isMeshLambertMaterial?(s(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(x,_),m(x,_)):_.isMeshPhongMaterial?(s(x,_),f(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(x,_),d(x,_),_.isMeshPhysicalMaterial&&g(x,_,b)):_.isMeshMatcapMaterial?(s(x,_),y(x,_)):_.isMeshDepthMaterial?s(x,_):_.isMeshDistanceMaterial?(s(x,_),C(x,_)):_.isMeshNormalMaterial?s(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&l(x,_)):_.isPointsMaterial?c(x,_,P,I):_.isSpriteMaterial?u(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,e(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===In&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,e(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===In&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,e(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,e(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let P=t.get(_),I=P.envMap,b=P.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(b)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(xx),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform))}function l(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function c(x,_,P,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*P,x.scale.value=I*.5,_.map&&(x.map.value=_.map,e(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function u(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,e(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,e(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function f(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function m(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function g(x,_,P){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===In&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,_){_.matcap&&(x.matcap.value=_.matcap)}function C(x,_){let P=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Uw(i,t,e,n){let r={},s={};function o(P,I){let b=I.program;n.uniformBlockBinding(P,b,r[P.id])}function l(P,I){let b=r[P.id];b===void 0&&(y(P),b=c(P),r[P.id]=b,P.addEventListener("dispose",x));let T=I.program;n.updateUBOMapping(P,T);let E=t.render.frame;s[P.id]!==E&&(u(P),s[P.id]=E)}function c(P){let I=i.createBuffer(),b=P.__size,T=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function u(P){let I=r[P.id],b=P.uniforms,T=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let E=0,h=b.length;E<h;E++){let R=b[E];if(Array.isArray(R))for(let G=0,N=R.length;G<N;G++)f(R[G],E,G,T);else f(R,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,I,b,T){if(d(P,I,b,T)===!0){let E=P.__offset,h=P.value;if(Array.isArray(h)){let R=0;for(let G=0;G<h.length;G++){let N=h[G],H=C(N,!0);m(N,P.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,P.__data)}}function m(P,I,b){typeof P=="number"||typeof P=="boolean"?I[b]=P:P.isMatrix3?(I[b]=P.elements[0],I[b+1]=P.elements[1],I[b+2]=P.elements[2],I[b+3]=0,I[b+4]=P.elements[3],I[b+5]=P.elements[4],I[b+6]=P.elements[5],I[b+7]=0,I[b+8]=P.elements[6],I[b+9]=P.elements[7],I[b+10]=P.elements[8],I[b+11]=0):ArrayBuffer.isView(P)?I.set(P.subarray(0,I.length-b),b):P.toArray(I,b)}function d(P,I,b,T){let E=P.value,h=I+"_"+b;if(Array.isArray(E)){T[h]===void 0&&(T[h]=[]);let R=T[h],G=!1;for(let N=0;N<E.length;N++)g(E[N],R,N)===!0&&(G=!0);return G}return g(E,T,h)}function g(P,I,b){if(I[b]===void 0)return typeof P=="number"||typeof P=="boolean"?I[b]=P:ArrayBuffer.isView(P)?I[b]=P.slice():I[b]=P.clone(),!0;{let T=I[b];if(typeof P=="number"||typeof P=="boolean"){if(T!==P)return I[b]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(T.equals(P)===!1)return T.copy(P),!0}}return!1}function y(P){let I=P.uniforms,b=0,T=16;for(let h=0,R=I.length;h<R;h++){let G=Array.isArray(I[h])?I[h]:[I[h]];for(let N=0,H=G.length;N<H;N++){let X=G[N],z=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(I[h])||Array.isArray(X.value),w=b;for(let K=0,V=z.length;K<V;K++){let $=z[K],at=C($,q),wt=b%T,Pt=wt%at.boundary,Jt=wt+Pt;b+=Pt,Jt!==0&&T-Jt<at.storage&&(b+=T-Jt),K===0&&(w=b),b+=at.storage}let rt=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new rt((b-w)/Float32Array.BYTES_PER_ELEMENT),X.__offset=w}}let E=b%T;return E>0&&(b+=T-E),P.__size=b,P.__cache={},this}function C(P,I){let b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=16,b.storage=48):P.isMatrix4?(b.boundary=16,b.storage=64):P.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(b.boundary=16,b.storage=P.byteLength):he("WebGLRenderer: Unsupported uniform value type.",P),I===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(P){let I=P.target;I.removeEventListener("dispose",x),i.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function _(){for(let P in r)i.deleteBuffer(r[P]);r={},s={}}return{bind:o,update:l,dispose:_}}function Ow(){return br===null&&(br=new Fa(Fw,16,16,hs,Ji),br.name="DFG_LUT",br.minFilter=Kn,br.magFilter=Kn,br.wrapS=Cn,br.wrapT=Cn,br.generateMipmaps=!1,br.needsUpdate=!0),br}var K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Ev,Tv,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Gv,Vv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,Sb,wb,Eb,Tb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Gb,Vb,Wb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,yM,_M,vM,bM,MM,SM,wM,EM,TM,AM,RM,CM,ve,ml,Qu,IM,G0,PM,Pf,kt,Mr,Ju,DM,lx,V0,kM,zM,cx,ux,HM,GM,VM,Bo,tS,hx,dx,fx,px,mx,gx,W0,X0,q0,Y0,$0,Lf,Df,Nf,Cf,Oo,VS,WS,K0,$S,Ku,tw,nw,rw,ow,lw,hw,Ff,Of,_w,Sw,ww,Ew,Tw,ox,fl,If,Pw,Lw,Bf,kf,Dw,xx,Fw,br,th,ih=Ur(()=>{Rf();Rf();K_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,j_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,uv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$v=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ob=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_b=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ub=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ob=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_M=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,EM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,AM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:K_,alphahash_pars_fragment:Q_,alphamap_fragment:j_,alphamap_pars_fragment:tv,alphatest_fragment:ev,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:rv,batching_pars_vertex:sv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:uv,bumpmap_pars_fragment:hv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:xv,color_pars_vertex:yv,color_vertex:_v,common:vv,defaultnormal_vertex:bv,displacementmap_pars_vertex:Mv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Ev,colorspace_fragment:Tv,colorspace_pars_fragment:Av,envmap_fragment:Rv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Iv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Gv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Nv,fog_fragment:Uv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:zv,lights_pars_begin:Hv,lights_toon_fragment:Vv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:$v,lights_fragment_begin:Zv,lights_fragment_maps:Jv,lights_fragment_end:Kv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:jv,logdepthbuf_pars_fragment:tb,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:rb,map_particle_fragment:sb,map_particle_pars_fragment:ob,metalnessmap_fragment:ab,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:hb,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:xb,normal_vertex:yb,normalmap_pars_fragment:_b,clearcoat_normal_fragment_begin:vb,clearcoat_normal_fragment_maps:bb,clearcoat_pars_fragment:Mb,iridescence_pars_fragment:Sb,opaque_fragment:wb,packing:Eb,premultiplied_alpha_fragment:Tb,project_vertex:Ab,dithering_fragment:Rb,dithering_pars_fragment:Cb,roughnessmap_fragment:Ib,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Db,shadowmap_vertex:Nb,shadowmask_pars_fragment:Ub,skinbase_vertex:Fb,skinning_pars_vertex:Ob,skinning_vertex:Bb,skinnormal_vertex:kb,specularmap_fragment:zb,specularmap_pars_fragment:Hb,tonemapping_fragment:Gb,tonemapping_pars_fragment:Vb,transmission_fragment:Wb,transmission_pars_fragment:Xb,uv_pars_fragment:qb,uv_pars_vertex:Yb,uv_vertex:$b,worldpos_vertex:Zb,background_vert:Jb,background_frag:Kb,backgroundCube_vert:Qb,backgroundCube_frag:jb,cube_vert:tM,cube_frag:eM,depth_vert:nM,depth_frag:iM,distance_vert:rM,distance_frag:sM,equirect_vert:oM,equirect_frag:aM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:uM,meshbasic_frag:hM,meshlambert_vert:dM,meshlambert_frag:fM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:xM,meshphong_vert:yM,meshphong_frag:_M,meshphysical_vert:vM,meshphysical_frag:bM,meshtoon_vert:MM,meshtoon_frag:SM,points_vert:wM,points_frag:EM,shadow_vert:TM,shadow_frag:AM,sprite_vert:RM,sprite_frag:CM},ml=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ka(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new os(5,5,5),s=new Li({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Ds});s.uniforms.tEquirect.value=e;let o=new cn(r,s),l=e.minFilter;return e.minFilter===Us&&(e.minFilter=Kn),new Do(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Qu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Do(1,10,null),this._boxMesh=new cn(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xr||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=H0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};IM=256,G0=256,PM=512,Pf=class{constructor(t){this._cubeMapGenerator=new Qu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Zu(6/s),16),IM),l=Math.min(2*o,G0),c=2/l,u=2/o,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ju(o,!1,!1),n.texture.minFilter=Kn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=LM());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(m.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Xr||t.mapping===us?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Zu(r),G0),PM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ju(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};kt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Mr={basic:{uniforms:Wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Wn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Wn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Wn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Wn([kt.points,kt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Wn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Wn([kt.common,kt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Wn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Wn([kt.sprite,kt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Wn([kt.common,kt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Wn([kt.lights,kt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Mr.physical={uniforms:Wn([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};Ju={r:0,b:0,g:0},DM=new Xe,lx=new pe;lx.set(-1,0,0,0,1,0,0,0,1);V0=256,kM=3,zM=20,cx=256,ux=16,HM=3,GM=new it,VM=new ne,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=GM}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,d=c.autoClearColor,g=c.autoClearDepth,y=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(VM));let x=new Do(n,r,f);return x.position.copy(l),x.update(c,t),c.autoClear=m,c.autoClearColor=d,c.autoClearDepth=g,c.autoClearStencil=y,t.background=C,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(V0,Zu(t))}_fromTexture(t,e){t.mapping===Xr||t.mapping===us?this._setSize(t.image.length===0?V0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ju(t,!1,!1),n=Math.log2(t)-kM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ju(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=WM(),this._integrationMaterial=XM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/ux);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-HM)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(cx*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};tS={[Qd]:"LINEAR_TONE_MAPPING",[jd]:"REINHARD_TONE_MAPPING",[tf]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[rf]:"NEUTRAL_TONE_MAPPING",[ef]:"CUSTOM_TONE_MAPPING"};hx=new Gn,dx=new Vr(1,1),fx=new za(1),px=new Pa,mx=new Xc,gx=new ka,W0=[],X0=[],q0=new Float32Array(16),Y0=new Float32Array(9),$0=new Float32Array(4);Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bS(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=HS(e.type)}},Nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;Oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);GS(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};VS=37297,WS=0;K0=new pe;$S={[Qd]:"Linear",[jd]:"Reinhard",[tf]:"Cineon",[nl]:"ACESFilmic",[nf]:"AgX",[rf]:"Neutral",[ef]:"Custom"};Ku=new it;tw=/^[ \t]*#include +<([\w\d./]+)>/gm;nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;rw={[el]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};ow={[us]:"ENVMAP_MODE_REFRACTION"};lw={[uu]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};hw=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Of(t),e.set(t,n)),n}},Of=class{constructor(t){this.id=hw++,this.code=t,this.usedTimes=0}};_w=0;Sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ww=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ew=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Tw=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],ox=new Xe,fl=new it,If=new it;Pw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:Pw,fragmentShader:Lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new cn(new qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kf=class extends fr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,m=null,d=null,g=null,y=null,C=typeof XRWebGLBinding<"u",x=new Bf,_={},P=e.getContextAttributes(),I=null,b=null,T=[],E=[],h=new fe,R=null,G=null,N=new Hn;N.viewport=new Je;let H=new Hn;H.viewport=new Je;let X=[N,H],z=new au,q=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let At=T[ct];return At===void 0&&(At=new Ro,T[ct]=At),At.getTargetRaySpace()},this.getControllerGrip=function(ct){let At=T[ct];return At===void 0&&(At=new Ro,T[ct]=At),At.getGripSpace()},this.getHand=function(ct){let At=T[ct];return At===void 0&&(At=new Ro,T[ct]=At),At.getHandSpace()};function rt(ct){let At=E.indexOf(ct.inputSource);if(At===-1)return;let Xt=T[At];Xt!==void 0&&(Xt.update(ct.inputSource,ct.frame,u||o),Xt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function K(){r.removeEventListener("select",rt),r.removeEventListener("selectstart",rt),r.removeEventListener("selectend",rt),r.removeEventListener("squeeze",rt),r.removeEventListener("squeezestart",rt),r.removeEventListener("squeezeend",rt),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",V);for(let ct=0;ct<T.length;ct++){let At=E[ct];At!==null&&(E[ct]=null,T[ct].disconnect(At))}q=null,w=null,x.reset();for(let ct in _)delete _[ct];if(t.setRenderTarget(I),g=null,d=null,m=null,r=null,b=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),G!==null){let ct=G.camera;ct.fov=G.fov,ct.zoom=G.zoom,ct.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){l=ct,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ct){u=ct},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(ct){if(r=ct,r!==null){if(I=t.getRenderTarget(),r.addEventListener("select",rt),r.addEventListener("selectstart",rt),r.addEventListener("selectend",rt),r.addEventListener("squeeze",rt),r.addEventListener("squeezestart",rt),r.addEventListener("squeezeend",rt),r.addEventListener("end",K),r.addEventListener("inputsourceschange",V),P.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,bt=null,Nt=null;P.depth&&(Nt=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=P.stencil?vr:dr,bt=P.stencil?Fs:Zi);let ae={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};m=this.getBinding(),d=m.createProjectionLayer(ae),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new mi(d.textureWidth,d.textureHeight,{format:Ki,type:ai,depthTexture:new Vr(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Xt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,Xt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new mi(g.framebufferWidth,g.framebufferHeight,{format:Ki,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Jt.setContext(r),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(ct){for(let At=0;At<ct.removed.length;At++){let Xt=ct.removed[At],bt=E.indexOf(Xt);bt>=0&&(E[bt]=null,T[bt].disconnect(Xt))}for(let At=0;At<ct.added.length;At++){let Xt=ct.added[At],bt=E.indexOf(Xt);if(bt===-1){for(let ae=0;ae<T.length;ae++)if(ae>=E.length){E.push(Xt),bt=ae;break}else if(E[ae]===null){E[ae]=Xt,bt=ae;break}if(bt===-1)break}let Nt=T[bt];Nt&&Nt.connect(Xt)}}function $(ct,At){At===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(At.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(r===null)return;let At=ct.near,Xt=ct.far;x.texture!==null&&(x.depthNear>0&&(At=x.depthNear),x.depthFar>0&&(Xt=x.depthFar)),z.near=H.near=N.near=At,z.far=H.far=N.far=Xt,(q!==z.near||w!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,w=z.far),z.layers.mask=ct.layers.mask|6,N.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let bt=ct.parent,Nt=z.cameras;$(z,bt);for(let ae=0;ae<Nt.length;ae++)$(Nt[ae],bt);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&ct.isPerspectiveCamera&&(G={camera:ct,fov:ct.fov,zoom:ct.zoom}),at(ct,z,bt)};function at(ct,At,Xt){Xt===null?ct.matrix.copy(At.matrixWorld):(ct.matrix.copy(Xt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(At.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(At.projectionMatrix),ct.projectionMatrixInverse.copy(At.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Gc*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(ct){c=ct,d!==null&&(d.fixedFoveation=ct),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ct)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ct){return _[ct]};let wt=null;function Pt(ct,At){if(f=At.getViewerPose(u||o),y=At,f!==null){let Xt=f.views;g!==null&&(t.setRenderTargetFramebuffer(b,g.framebuffer),t.setRenderTarget(b));let bt=!1;Xt.length!==z.cameras.length&&(z.cameras.length=0,bt=!0);for(let te=0;te<Xt.length;te++){let Ne=Xt[te],zt=null;if(g!==null)zt=g.getViewport(Ne);else{let Pe=m.getViewSubImage(d,Ne);zt=Pe.viewport,te===0&&(t.setRenderTargetTextures(b,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(b))}let Me=X[te];Me===void 0&&(Me=new Hn,Me.layers.enable(te),Me.viewport=new Je,X[te]=Me),Me.matrix.fromArray(Ne.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ne.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(zt.x,zt.y,zt.width,zt.height),te===0&&(z.matrix.copy(Me.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),bt===!0&&z.cameras.push(Me)}let Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){m=n.getBinding();let te=m.getDepthInformation(Xt[0]);te&&te.isValid&&te.texture&&x.init(te,r.renderState)}if(Nt&&Nt.includes("camera-access")&&C){t.state.unbindTexture(),m=n.getBinding();for(let te=0;te<Xt.length;te++){let Ne=Xt[te].camera;if(Ne){let zt=_[Ne];zt||(zt=new Ha,_[Ne]=zt);let Me=m.getCameraImage(Ne);zt.sourceTexture=Me}}}}for(let Xt=0;Xt<T.length;Xt++){let bt=E[Xt],Nt=T[Xt];bt!==null&&Nt!==void 0&&Nt.update(bt,At,u||o)}wt&&wt(ct,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),y=null}let Jt=new ax;Jt.setAnimationLoop(Pt),this.setAnimationLoop=function(ct){wt=ct},this.dispose=function(){}}},Dw=new Xe,xx=new pe;xx.set(-1,0,0,0,1,0,0,0,1);Fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),br=null;th=class{constructor(t={}){let{canvas:e=R0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:g=ai}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let C=g,x=new Set([yu,xu,gu]),_=new Set([ai,Zi,Fo,Fs,fu,pu]),P=new Uint32Array(4),I=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,h=[],R=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,X=null,z=null,q=null,w=null;this._outputColorSpace=dn;let rt=0,K=0,V=null,$=-1,at=null,wt=new Je,Pt=new Je,Jt=null,ct=new ne(0),At=0,Xt=e.width,bt=e.height,Nt=1,ae=null,rn=null,te=new Je(0,0,Xt,bt),Ne=new Je(0,0,Xt,bt),zt=!1,Me=new ss,Pe=new Yc,Ue=!1,Ln=!1,ze=new Xe,Dn=new it,fn=new Je,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Qn(){return V===null?Nt:1}let W=n;function An(S,k){return e.getContext(S,k)}let qe,Fe,Tt,Ye,ee,le,L,M,Z,gt,ft,xt,Rt,st,lt,Et,qt,U,ot,_t,Mt,Lt,Dt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),W===null){let k="webgl2";if(W=An(k,S),W===null)throw An(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(S){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ce("WebGLRenderer: "+S.message),S}function ie(){qe=new $M(W),qe.init(),Mt=new Iw(W,qe),Fe=new OM(W,qe,t,Mt),Tt=new Rw(W,qe),Fe.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),z=W.createFramebuffer(),q=W.createFramebuffer(),w=W.createFramebuffer(),Ye=new KM(W),ee=new pw,le=new Cw(W,qe,Tt,ee,Fe,Mt,Ye),L=new YM(N),M=new J_(W),Lt=new UM(W,M),Z=new ZM(W,M,Ye,Lt),gt=new jM(W,Z,M,Lt,Ye),U=new QM(W,Fe,le),lt=new BM(ee),ft=new fw(N,L,qe,Fe,Lt,lt),xt=new Nw(N,ee),Rt=new gw,st=new Mw(qe),qt=new NM(N,L,Tt,gt,y,c),Et=new Aw(N,gt,Fe),Dt=new Uw(W,Ye,Fe,Tt),ot=new FM(W,qe,Ye),_t=new JM(W,qe,Ye),Ye.programs=ft.programs,N.capabilities=Fe,N.extensions=qe,N.properties=ee,N.renderLists=Rt,N.shadowMap=Et,N.state=Tt,N.info=Ye}C!==ai&&(G=new eS(C,e.width,e.height,l,r,s));let ut=new kf(N,W);this.xr=ut,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let S=qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(S){S===void 0||S===Nt||(Nt=S,this.setSize(Xt,bt,!1))},this.getSize=function(S){return S.set(Xt,bt)},this.setSize=function(S,k,et=!0){if(ut.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=S,bt=k,e.width=Math.floor(S*Nt),e.height=Math.floor(k*Nt),et===!0&&(e.style.width=S+"px",e.style.height=k+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Xt*Nt,bt*Nt).floor()},this.setDrawingBufferSize=function(S,k,et){Xt=S,bt=k,Nt=et,e.width=Math.floor(S*et),e.height=Math.floor(k*et),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(C===ai){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(wt)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,k,et,J){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,k,et,J),Tt.viewport(wt.copy(te).multiplyScalar(Qn()).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,k,et,J){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,k,et,J),Tt.scissor(Pt.copy(Ne).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(S){Tt.setScissorTest(zt=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){rn=S},this.getClearColor=function(S){return S.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,et=!0){let J=0;if(S){let Q=!1;if(V!==null){let vt=V.texture.format;Q=x.has(vt)}if(Q){let vt=V.texture.type,Wt=_.has(vt),St=qt.getClearColor(),Ft=qt.getClearAlpha(),Kt=St.r,se=St.g,me=St.b;Wt?(P[0]=Kt,P[1]=se,P[2]=me,P[3]=Ft,W.clearBufferuiv(W.COLOR,0,P)):(I[0]=Kt,I[1]=se,I[2]=me,I[3]=Ft,W.clearBufferiv(W.COLOR,0,I))}else J|=W.COLOR_BUFFER_BIT}k&&(J|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),G!==null&&G.dispose(),qt.dispose(),Rt.dispose(),st.dispose(),le.dispose(),ee.dispose(),L.dispose(),gt.dispose(),Z.dispose(),Lt.dispose(),Dt.dispose(),ft.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ni),ut.removeEventListener("sessionend",ks),ji.stop()};function xe(S){S.preventDefault(),xf("WebGLRenderer: Context Lost."),H=!0}function Vt(){xf("WebGLRenderer: Context Restored."),H=!1;let S=Ye.autoReset,k=Et.enabled,et=Et.autoUpdate,J=Et.needsUpdate,Q=Et.type;ie(),Ye.autoReset=S,Et.enabled=k,Et.autoUpdate=et,Et.needsUpdate=J,Et.type=Q}function Ct(S){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ye(S){let k=S.target;k.removeEventListener("dispose",ye),He(k)}function He(S){pn(S),ee.remove(S)}function pn(S){let k=ee.get(S).programs;k!==void 0&&(k.forEach(function(et){ft.releaseProgram(et)}),(S.isShaderMaterial||S.isNodeMaterial)&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,et,J,Q,vt){k===null&&(k=Xn);let Wt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,St=Gs(S,k,et,J,Q);Tt.setMaterial(J,Wt);let Ft=et.index,Kt=1;if(J.wireframe===!0){if(Ft=Z.getWireframeAttribute(et),Ft===void 0)return;Kt=2}let se=et.drawRange,me=et.attributes.position,$t=se.start*Kt,be=(se.start+se.count)*Kt;vt!==null&&($t=Math.max($t,vt.start*Kt),be=Math.min(be,(vt.start+vt.count)*Kt)),Ft!==null?($t=Math.max($t,0),be=Math.min(be,Ft.count)):me!=null&&($t=Math.max($t,0),be=Math.min(be,me.count));let $e=be-$t;if($e<0||$e===1/0)return;Lt.setup(Q,J,St,et,Ft);let ge,Oe=ot;if(Ft!==null&&(ge=M.get(Ft),Oe=_t,Oe.setIndex(ge)),Q.isMesh)J.wireframe===!0?(Tt.setLineWidth(J.wireframeLinewidth*Qn()),Oe.setMode(W.LINES)):Oe.setMode(W.TRIANGLES);else if(Q.isLine){let un=J.linewidth;un===void 0&&(un=1),Tt.setLineWidth(un*Qn()),Q.isLineSegments?Oe.setMode(W.LINES):Q.isLineLoop?Oe.setMode(W.LINE_LOOP):Oe.setMode(W.LINE_STRIP)}else Q.isPoints?Oe.setMode(W.POINTS):Q.isSprite&&Oe.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))Oe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let un=Q._multiDrawStarts,Ot=Q._multiDrawCounts,Sn=Q._multiDrawCount,Ce=Ft?M.get(Ft).bytesPerElement:1,ei=ee.get(J).currentProgram.getUniforms();for(let Ge=0;Ge<Sn;Ge++)ei.setValue(W,"_gl_DrawID",Ge),Oe.render(un[Ge]/Ce,Ot[Ge])}else if(Q.isInstancedMesh)Oe.renderInstances($t,$e,Q.count);else if(et.isInstancedBufferGeometry){let un=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ot=Math.min(et.instanceCount,un);Oe.renderInstances($t,$e,Ot)}else Oe.render($t,$e)};function yi(S,k,et,J){X!==null&&S.isNodeMaterial&&X.setObject(J,S),Ue===!0&&lt.setState(S,et,!1),S.transparent===!0&&S.side===Pn&&S.forceSinglePass===!1?(S.side=In,S.needsUpdate=!0,hn(S,k,J),S.side=yr,S.needsUpdate=!0,hn(S,k,J),S.side=Pn):hn(S,k,J)}this.compile=function(S,k,et=null){et===null&&(et=S),X!==null&&X.renderStart(S,k,et),E=st.get(et),E.init(k),R.push(E),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),S!==et&&S.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Ln=this.localClippingEnabled,Ue=lt.init(this.clippingPlanes,Ln),Ue===!0&&lt.setGlobalState(this.clippingPlanes,k),X!==null&&Et.render(E.state.shadowsArray,et,k);let J=new Set;return S.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let vt=Q.material;if(vt)if(Array.isArray(vt))for(let Wt=0;Wt<vt.length;Wt++){let St=vt[Wt];yi(St,et,k,Q),J.add(St)}else yi(vt,et,k,Q),J.add(vt)}),E=R.pop(),X!==null&&X.renderEnd(),J},this.compileAsync=function(S,k,et=null){let J=this.compile(S,k,et);return new Promise(Q=>{function vt(){if(J.forEach(function(Wt){let Ft=ee.get(Wt).currentProgram;(Ft===void 0||Ft.isReady())&&J.delete(Wt)}),J.size===0){Q(S);return}setTimeout(vt,10)}qe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Di=null;function Sr(S){Di&&Di(S)}function Ni(){ji.stop()}function ks(){ji.start()}let ji=new ax;ji.setAnimationLoop(Sr),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(S){Di=S,ut.setAnimationLoop(S),S===null?ji.stop():ji.start()},ut.addEventListener("sessionstart",Ni),ut.addEventListener("sessionend",ks),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(S,k);let et=ut.enabled===!0&&ut.isPresenting===!0,J=G!==null&&(V===null||et)&&G.begin(N,V);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,k,V),E=st.get(S,R.length),E.init(k),E.state.textureUnits=le.getTextureUnits(),R.push(E),ze.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Pe.setFromArrayCamera(k):Me.setFromProjectionMatrix(ze,Ci,k.reversedDepth),Ln=this.localClippingEnabled,Ue=lt.init(this.clippingPlanes,Ln),T=Rt.get(S,h.length),T.init(),h.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Wt=N.xr.getDepthSensingMesh();Wt!==null&&ds(Wt,k,-1/0,N.sortObjects)}ds(S,k,0,N.sortObjects),T.finish(),X!==null&&X.updateLights(E.state.lightsArray),N.sortObjects===!0&&T.sort(ae,rn),qn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,qn&&qt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&lt.beginShadows();let Q=E.state.shadowsArray;if(Et.render(Q,S,k),Ue===!0&&lt.endShadows(),(J&&G.hasRenderPass())===!1){let Wt=T.opaque,St=T.transmissive;if(E.setupLights(),k.isArrayCamera){let Ft=k.cameras;if(St.length>0)for(let Kt=0,se=Ft.length;Kt<se;Kt++){let me=Ft[Kt];zs(Wt,St,S,me)}qn&&qt.render(S);for(let Kt=0,se=Ft.length;Kt<se;Kt++){let me=Ft[Kt];fs(T,S,me,me.viewport)}}else St.length>0&&zs(Wt,St,S,k),qn&&qt.render(S),fs(T,S,k)}V!==null&&K===0&&(le.updateMultisampleRenderTarget(V),le.updateRenderTargetMipmap(V)),J&&G.end(N),S.isScene===!0&&S.onAfterRender(N,S,k),Lt.resetDefaultState(),$=-1,at=null,R.pop(),R.length>0?(E=R[R.length-1],le.setTextureUnits(E.state.textureUnits),Ue===!0&&lt.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,h.pop(),h.length>0?T=h[h.length-1]:T=null,X!==null&&X.renderEnd()};function ds(S,k,et,J){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)et=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Wt=k.isArrayCamera?Pe:Me;if(!S.frustumCulled||S.intersectsFrustum(Wt)){J&&fn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ze);let St=gt.update(S),Ft=S.material;Ft.visible&&T.push(S,St,Ft,et,fn.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Wt=k.isArrayCamera?Pe:Me;if(!S.frustumCulled||S.intersectsFrustum(Wt)){let St=gt.update(S),Ft=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),fn.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),fn.copy(St.boundingSphere.center)),fn.applyMatrix4(S.matrixWorld).applyMatrix4(ze)),Array.isArray(Ft)){let Kt=St.groups;for(let se=0,me=Kt.length;se<me;se++){let $t=Kt[se],be=Ft[$t.materialIndex];be&&be.visible&&T.push(S,St,be,et,fn.z,$t,k)}}else Ft.visible&&T.push(S,St,Ft,et,fn.z,null,k)}}}let vt=S.children;for(let Wt=0,St=vt.length;Wt<St;Wt++)ds(vt[Wt],k,et,J)}function fs(S,k,et,J){let{opaque:Q,transmissive:vt,transparent:Wt}=S;E.setupLightsView(et),Ue===!0&&lt.setGlobalState(N.clippingPlanes,et),J&&Tt.viewport(wt.copy(J)),Q.length>0&&en(Q,k,et),vt.length>0&&en(vt,k,et),Wt.length>0&&en(Wt,k,et),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function zs(S,k,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){let $t=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new mi(1,1,{generateMipmaps:!0,type:$t?Ji:ai,minFilter:Us,samples:Math.max(4,Fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let vt=E.state.transmissionRenderTarget[J.id],Wt=J.viewport||wt;vt.setSize(Wt.z*N.transmissionResolutionScale,Wt.w*N.transmissionResolutionScale);let St=N.getRenderTarget(),Ft=N.getActiveCubeFace(),Kt=N.getActiveMipmapLevel();N.setRenderTarget(vt),N.getClearColor(ct),At=N.getClearAlpha(),At<1&&N.setClearColor(16777215,.5),N.clear(),qn&&qt.render(et);let se=N.toneMapping;N.toneMapping=_r;let me=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),Ue===!0&&lt.setGlobalState(N.clippingPlanes,J),en(S,et,J),le.updateMultisampleRenderTarget(vt),le.updateRenderTargetMipmap(vt),qe.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let be=0,$e=k.length;be<$e;be++){let ge=k[be],{object:Oe,geometry:un,material:Ot,group:Sn}=ge;if(Ot.side===Pn&&Oe.layers.test(J.layers)){let Ce=Ot.side;Ot.side=In,Ot.needsUpdate=!0,Wo(Oe,et,J,un,Ot,Sn),Ot.side=Ce,Ot.needsUpdate=!0,$t=!0}}$t===!0&&(le.updateMultisampleRenderTarget(vt),le.updateRenderTargetMipmap(vt))}N.setRenderTarget(St,Ft,Kt),N.setClearColor(ct,At),me!==void 0&&(J.viewport=me),N.toneMapping=se}function en(S,k,et){let J=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,vt=S.length;Q<vt;Q++){let Wt=S[Q],{object:St,geometry:Ft,group:Kt}=Wt,se=Wt.material;se.allowOverride===!0&&J!==null&&(se=J),St.layers.test(et.layers)&&Wo(St,k,et,Ft,se,Kt)}}function Wo(S,k,et,J,Q,vt){X!==null&&Q.isNodeMaterial&&X.setObject(S,Q),S.onBeforeRender(N,k,et,J,Q,vt),S.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Q.onBeforeRender(N,k,et,J,S,vt),Q.transparent===!0&&Q.side===Pn&&Q.forceSinglePass===!1?(Q.side=In,Q.needsUpdate=!0,N.renderBufferDirect(et,k,J,Q,S,vt),Q.side=yr,Q.needsUpdate=!0,N.renderBufferDirect(et,k,J,Q,S,vt),Q.side=Pn):N.renderBufferDirect(et,k,J,Q,S,vt),S.onAfterRender(N,k,et,J,Q,vt)}function yl(S){let k=0;for(let et of S)et.texture!==null&&k++;return k}function hn(S,k,et){k.isScene!==!0&&(k=Xn);let J=ee.get(S),Q=E.state.lights,vt=E.state.shadowsArray,Wt=Q.state.version,St=ft.getParameters(S,Q.state,vt,k,et,E.state.lightProbeGridArray),Ft=ft.getProgramCacheKey(St),Kt=J.programs;J.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let se=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;J.envMap=L.get(S.envMap||J.environment,se),J.envMapRotation=J.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Kt===void 0&&(S.addEventListener("dispose",ye),Kt=new Map,J.programs=Kt,J.programVariants=new Map);let me=Kt.get(Ft);if(me!==void 0){if(J.currentProgram===me&&J.lightsStateVersion===Wt)return Hs(S,St),me}else St.uniforms=ft.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,et,St),S.onBeforeCompile(St,N),me=ft.acquireProgram(St,Ft),Kt.set(Ft,me),J.uniforms=St.uniforms;let $t=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($t.clippingPlanes=lt.uniform),Hs(S,St),J.needsLights=tr(S),J.lightsStateVersion=Wt,J.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.sunLights.value=Q.state.sun,$t.sunLightShadows.value=Q.state.sunShadow,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.sunShadowMatrix.value=Q.state.sunShadowMatrix,$t.sunShadowCascade.value=Q.state.sunShadowCascade,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=yl(E.state.lightProbeGridArray),J.currentProgram=me,J.uniformsList=null,me}function jn(S,k,et,J,Q){let vt=ee.get(S),Wt=vt.currentProgram.id+","+J+","+Q,St=vt.programVariants.get(Wt);return St===void 0?(St=hn(S,k,et),vt.programVariants.set(Wt,St)):(vt.currentProgram=St,vt.uniformsList=null,vt.outputColorSpace=J,vt.toneMapping=Q),St}function ti(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Oo.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Hs(S,k){let et=ee.get(S);et.outputColorSpace=k.outputColorSpace,et.batching=k.batching,et.batchingColor=k.batchingColor,et.instancing=k.instancing,et.instancingColor=k.instancingColor,et.instancingMorph=k.instancingMorph,et.skinning=k.skinning,et.morphTargets=k.morphTargets,et.morphNormals=k.morphNormals,et.morphColors=k.morphColors,et.morphTargetsCount=k.morphTargetsCount,et.numClippingPlanes=k.numClippingPlanes,et.numIntersection=k.numClipIntersection,et.vertexAlphas=k.vertexAlphas,et.vertexTangents=k.vertexTangents,et.toneMapping=k.toneMapping}function Gs(S,k,et,J,Q){k.isScene!==!0&&(k=Xn),le.resetTextureUnits();let vt=k.fog,Wt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,St=V===null?N.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ee.workingColorSpace,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Kt=L.get(J.envMap||Wt,Ft),se=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,me=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!et.morphAttributes.position,be=!!et.morphAttributes.normal,$e=!!et.morphAttributes.color,ge=_r;J.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ge=N.toneMapping);let Oe=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,un=Oe!==void 0?Oe.length:0,Ot=ee.get(J),Sn=E.state.lights;if(Ue===!0&&(Ln===!0||S!==at)){let Le=S===at&&J.id===$;lt.setState(J,S,Le)}let Ce=!1,ei=!1;J.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Sn.state.version||Q.isBatchedMesh&&Ot.batching===!1||!Q.isBatchedMesh&&Ot.batching===!0||Q.isBatchedMesh&&Ot.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ot.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ot.instancing===!1||!Q.isInstancedMesh&&Ot.instancing===!0||Q.isSkinnedMesh&&Ot.skinning===!1||!Q.isSkinnedMesh&&Ot.skinning===!0||Q.isInstancedMesh&&Ot.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ot.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ot.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ot.instancingMorph===!1&&Q.morphTexture!==null||Ot.envMap!==Kt||J.fog===!0&&Ot.fog!==vt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==se||Ot.vertexTangents!==me||Ot.morphTargets!==$t||Ot.morphNormals!==be||Ot.morphColors!==$e||Ot.morphTargetsCount!==un||Ot.numLightProbeGrids!==yl(E.state.lightProbeGridArray)?Ce=!0:(Ot.outputColorSpace!==St||Ot.toneMapping!==ge)&&(ei=!0):(Ce=!0,Ot.__version=J.version);let Ge=Ot.currentProgram;(Ce===!0||ei===!0)&&(Ge=ei===!0?jn(J,k,Q,St,ge):hn(J,k,Q),X&&J.isNodeMaterial&&X.onUpdateProgram(J,Ge,Ot));let wr=!1,Nn=!1,Ie=!1,Se=Ge.getUniforms(),Ve=Ot.uniforms;if(Tt.useProgram(Ge.program)&&(wr=!0,Nn=!0,Ie=!0),J.id!==$&&($=J.id,Nn=!0),wr||at!==S){Tt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(W,"projectionMatrix",S.projectionMatrix),Se.setValue(W,"viewMatrix",S.matrixWorldInverse);let sn=Se.map.cameraPosition;sn!==void 0&&sn.setValue(W,Dn.setFromMatrixPosition(S.matrixWorld)),Fe.logarithmicDepthBuffer&&Se.setValue(W,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(W,"isOrthographic",S.isOrthographicCamera===!0),at!==S&&(at=S,Nn=!0,Ie=!0)}if(Ot.needsLights&&(Sn.state.sunShadowMap.length>0&&Se.setValue(W,"sunShadowMap",Sn.state.sunShadowMap,le),Sn.state.directionalShadowMap.length>0&&Se.setValue(W,"directionalShadowMap",Sn.state.directionalShadowMap,le),Sn.state.spotShadowMap.length>0&&Se.setValue(W,"spotShadowMap",Sn.state.spotShadowMap,le),Sn.state.pointShadowMap.length>0&&Se.setValue(W,"pointShadowMap",Sn.state.pointShadowMap,le)),Q.isSkinnedMesh){Se.setOptional(W,Q,"bindMatrix"),Se.setOptional(W,Q,"bindMatrixInverse");let Le=Q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Se.setValue(W,"boneTexture",Le.boneTexture,le))}Q.isBatchedMesh&&(Se.setOptional(W,Q,"batchingTexture"),Se.setValue(W,"batchingTexture",Q._matricesTexture,le),Se.setOptional(W,Q,"batchingIdTexture"),Se.setValue(W,"batchingIdTexture",Q._indirectTexture,le),Se.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Se.setValue(W,"batchingColorTexture",Q._colorsTexture,le));let Yn=et.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&U.update(Q,et,Ge),(Nn||Ot.receiveShadow!==Q.receiveShadow)&&(Ot.receiveShadow=Q.receiveShadow,Se.setValue(W,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Ow()),Nn){if(Se.setValue(W,"toneMappingExposure",N.toneMappingExposure),Ot.needsLights&&ps(Ve,Ie),vt&&J.fog===!0&&xt.refreshFogUniforms(Ve,vt),xt.refreshMaterialUniforms(Ve,J,Nt,bt,E.state.transmissionRenderTarget[S.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Le=b,sn=0;for(let _i of E.state.lightProbeGridArray)_i.texture!==null&&(Le.textures[sn]=_i.texture,Le.min[sn]=_i.boundingBox.min,Le.max[sn]=_i.boundingBox.max,Le.resolution[sn]=_i.resolution,Le.intensity[sn]=_i.intensity,sn++);for(let _i in Le)Le[_i].length=sn;Ve.probesSH.value=Le.textures,Ve.probesMin.value=Le.min,Ve.probesMax.value=Le.max,Ve.probesResolution.value=Le.resolution,Ve.probesIntensity.value=Le.intensity}Oo.upload(W,ti(Ot),Ve,le)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Oo.upload(W,ti(Ot),Ve,le),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(W,"center",Q.center),Se.setValue(W,"modelViewMatrix",Q.modelViewMatrix),Se.setValue(W,"normalMatrix",Q.normalMatrix),Se.setValue(W,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Le=J.uniformsGroups;for(let sn=0,_i=Le.length;sn<_i;sn++){let Er=Le[sn];Dt.update(Er,Ge),Dt.bind(Er,Ge)}}return Ge}function ps(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function tr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(S,k,et){let J=ee.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ee.get(S.texture).__webglTexture=k,ee.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let et=ee.get(S);et.__webglFramebuffer=k,et.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,et=0){V=S,rt=k,K=et;let J=null,Q=!1,vt=!1;if(S){let St=ee.get(S);if(St.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(W.FRAMEBUFFER,St.__webglFramebuffer),wt.copy(S.viewport),Pt.copy(S.scissor),Jt=S.scissorTest,Tt.viewport(wt),Tt.scissor(Pt),Tt.setScissorTest(Jt),$=-1;return}else if(St.__webglFramebuffer===void 0)le.setupRenderTarget(S);else if(St.__hasExternalTextures)le.rebindTextures(S,ee.get(S.texture).__webglTexture,ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let se=S.depthTexture;if(St.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(S.width!==se.image.width||S.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(S)}}let Ft=S.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(vt=!0);let Kt=ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?J=Kt[k][et]:J=Kt[k],Q=!0):S.samples>0&&le.useMultisampledRTT(S)===!1?J=ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Kt)?J=Kt[et]:J=Kt,wt.copy(S.viewport),Pt.copy(S.scissor),Jt=S.scissorTest}else wt.copy(te).multiplyScalar(Nt).round(),Pt.copy(Ne).multiplyScalar(Nt).round(),Jt=zt;if(et!==0&&(J=z),Tt.bindFramebuffer(W.FRAMEBUFFER,J)&&Tt.drawBuffers(S,J),Tt.viewport(wt),Tt.scissor(Pt),Tt.setScissorTest(Jt),Q){let St=ee.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,et)}else if(vt){let St=k;for(let Ft=0;Ft<S.textures.length;Ft++){let Kt=ee.get(S.textures[Ft]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ft,Kt.__webglTexture,et,St)}}else if(S!==null&&et!==0){let St=ee.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,St.__webglTexture,et)}$=-1};function er(S){let k=ee.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Fe.textureFormatReadable(S.format),k.__typeReadable=Fe.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,et,J,Q,vt,Wt,St=0){if(!(S&&S.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ft=Ft[Wt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Kt=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ft);try{let se=S.textures[St],me=se.format,$t=se.type;S.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+St);let be=er(se);if(be.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-J&&et>=0&&et<=S.height-Q&&W.readPixels(k,et,J,Q,Mt.convert(me),Mt.convert($t),vt)}finally{Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(S,k,et,J,Q,vt,Wt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Wt!==void 0&&(Ft=Ft[Wt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(k>=0&&k<=S.width-J&&et>=0&&et<=S.height-Q){let Kt=Tt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Ft);let se=S.textures[St],me=se.format,$t=se.type;S.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+St);let be=er(se);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.bufferData(W.PIXEL_PACK_BUFFER,vt.byteLength,W.STREAM_READ),W.readPixels(k,et,J,Q,Mt.convert(me),Mt.convert($t),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt);let ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await I0(W,ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,$e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,vt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer($e),W.deleteSync(ge),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,et=0){let J=Math.pow(2,-et),Q=Math.floor(S.image.width*J),vt=Math.floor(S.image.height*J),Wt=k!==null?k.x:0,St=k!==null?k.y:0;le.setTexture2D(S,0),Tt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Wt,St,Q,vt),Tt.unbindTexture()},this.copyTextureToTexture=function(S,k,et=null,J=null,Q=0,vt=0){let Wt,St,Ft,Kt,se,me,$t,be,$e,ge=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(et!==null)Wt=et.max.x-et.min.x,St=et.max.y-et.min.y,Ft=et.isBox3?et.max.z-et.min.z:1,Kt=et.min.x,se=et.min.y,me=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-Q);Wt=Math.floor(S.width*Se),St=Math.floor(S.height*Se),S.isDataArrayTexture?Ft=ge.depth:S.isData3DTexture?Ft=Math.floor(ge.depth*Se):Ft=1,Kt=0,se=0,me=0}J!==null?($t=J.x,be=J.y,$e=J.z):($t=0,be=0,$e=0);let Oe=Mt.convert(k.format),un=Mt.convert(k.type),Ot;k.isData3DTexture?(le.setTexture3D(k,0),Ot=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(le.setTexture2DArray(k,0),Ot=W.TEXTURE_2D_ARRAY):(le.setTexture2D(k,0),Ot=W.TEXTURE_2D),Tt.activeTexture(W.TEXTURE0),Tt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),Tt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Tt.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=Tt.getParameter(W.UNPACK_ROW_LENGTH),Ce=Tt.getParameter(W.UNPACK_IMAGE_HEIGHT),ei=Tt.getParameter(W.UNPACK_SKIP_PIXELS),Ge=Tt.getParameter(W.UNPACK_SKIP_ROWS),wr=Tt.getParameter(W.UNPACK_SKIP_IMAGES);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,ge.width),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ge.height),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,se),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,me);let Nn=S.isDataArrayTexture||S.isData3DTexture,Ie=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Se=ee.get(S),Ve=ee.get(k),Yn=ee.get(Se.__renderTarget),Le=ee.get(Ve.__renderTarget);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let sn=0;sn<Ft;sn++)Nn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ee.get(S).__webglTexture,Q,me+sn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,vt,$e+sn)),W.blitFramebuffer(Kt,se,Kt+Wt,se+St,$t,be,$t+Wt,be+St,W.DEPTH_BUFFER_BIT,W.NEAREST);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||S.isRenderTargetTexture||ee.has(S)){let Se=ee.get(S),Ve=ee.get(k);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,q),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,w);for(let Yn=0;Yn<Ft;Yn++)Nn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Se.__webglTexture,Q,me+Yn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,Q),Ie?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.__webglTexture,vt,$e+Yn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ve.__webglTexture,vt),Q!==0?W.blitFramebuffer(Kt,se,Kt+Wt,se+St,$t,be,$t+Wt,be+St,W.COLOR_BUFFER_BIT,W.NEAREST):Ie?W.copyTexSubImage3D(Ot,vt,$t,be,$e+Yn,Kt,se,Wt,St):W.copyTexSubImage2D(Ot,vt,$t,be,Kt,se,Wt,St);Tt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ie?S.isDataTexture||S.isData3DTexture?W.texSubImage3D(Ot,vt,$t,be,$e,Wt,St,Ft,Oe,un,ge.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,vt,$t,be,$e,ge.width,ge.height,Ft,Oe,ge.data):W.texSubImage3D(Ot,vt,$t,be,$e,Wt,St,Ft,Oe,un,ge):S.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,vt,$t,be,Wt,St,Oe,un,ge.data):S.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,vt,$t,be,ge.width,ge.height,Oe,ge.data):W.texSubImage2D(W.TEXTURE_2D,vt,$t,be,Wt,St,Oe,un,ge);Tt.pixelStorei(W.UNPACK_ROW_LENGTH,Sn),Tt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce),Tt.pixelStorei(W.UNPACK_SKIP_PIXELS,ei),Tt.pixelStorei(W.UNPACK_SKIP_ROWS,Ge),Tt.pixelStorei(W.UNPACK_SKIP_IMAGES,wr),vt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Ot),Tt.unbindTexture()},this.initRenderTarget=function(S){ee.get(S).__webglFramebuffer===void 0&&le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?le.setTextureCube(S,0):S.isData3DTexture?le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?le.setTexture2DArray(S,0):le.setTexture2D(S,0),Tt.unbindTexture()},this.resetState=function(){rt=0,K=0,V=null,Tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}});function Ho(i){return new $a({color:0,emissive:16777215,emissiveIntensity:i})}var rh,_x=Ur(()=>{ih();rh=class extends Is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new os;t.deleteAttribute("uv");let e=new Wr({side:In}),n=new Wr,r=new Ls(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new cn(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ba(t,n,6),l=new Vn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new cn(t,Ho(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new cn(t,Ho(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new cn(t,Ho(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new cn(t,Ho(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let d=new cn(t,Ho(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let g=new cn(t,Ho(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function vx(i){let t=[],e=[],n=new Set,r=i.floor||[],s=(c,u)=>{if(r.length<3)return!0;let f=!1;for(let m=0,d=r.length-1;m<r.length;d=m++){let g=r[m],y=r[d];g[1]>u!=y[1]>u&&c<(y[0]-g[0])*(u-g[1])/(y[1]-g[1]||1e-9)+g[0]&&(f=!f)}return f},o=(c,u,f)=>{t.push(c/1e3,u/1e3,.003),e.push(f)};for(let c of i.objs)if(!(!c.unitId&&!c.shadow||c.dress||c.ceiling))for(let u of c.faces){if(!u.p||u.p.length<2||u.hitOnly||u.ao||u.shadow||u.flat||u.glow||!u.n||Math.abs(u.n[2])>.3)continue;let f=/^rgba\([^)]*,\s*([\d.]+)\s*\)/.exec(String(u.c));if(f&&Number(f[1])<.5)continue;let m=u.p.filter(X=>X[2]<=8&&X[2]>=-8);if(m.length<2)continue;let d=m[0],g=m[1],y=0;for(let X=0;X<m.length;X++)for(let z=X+1;z<m.length;z++){let q=Math.hypot(m[X][0]-m[z][0],m[X][1]-m[z][1]);q>y&&(y=q,d=m[X],g=m[z])}if(y<8)continue;let C=Math.hypot(u.n[0],u.n[1])||1,x=u.n[0]/C,_=u.n[1]/C,P=Math.round(d[0])+","+Math.round(d[1]),I=Math.round(g[0])+","+Math.round(g[1]),b=P<I?P+"|"+I:I+"|"+P;if(n.has(b))continue;n.add(b);let T=(d[0]+g[0])/2,E=(d[1]+g[1])/2,h=y<120?45:110;if(i.closed){for(;h>8&&(!s(T+x*h,E+_*h)||!s(d[0]+x*h,d[1]+_*h)||!s(g[0]+x*h,g[1]+_*h));)h*=.5;if(h<=8)continue}let R=[0,.25,.55,1],G=(g[0]-d[0])/y,N=(g[1]-d[1])/y,H=(X,z)=>{let q=X?g:d,w=Math.min(18,y*.12)*z*(X?1:-1),rt=q[0]+x*h*z+G*w,K=q[1]+_*h*z+N*w;return i.closed&&!s(rt,K)?[q[0],q[1]]:[rt,K]};for(let X=0;X<R.length-1;X++){let z=R[X],q=R[X+1],w=H(0,z),rt=H(1,z),K=H(0,q),V=H(1,q),$=.25*Math.pow(1-z,2),at=.25*Math.pow(1-q,2);o(w[0],w[1],$),o(rt[0],rt[1],$),o(V[0],V[1],at),o(w[0],w[1],$),o(V[0],V[1],at),o(K[0],K[1],at)}}if(!t.length)return null;let l=new Pi;return l.setAttribute("position",new _n(t,3)),l.setAttribute("contactAlpha",new _n(e,1)),l}var bx=Ur(()=>{ih()});function wx(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function zf(i){let t=wx(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return sh[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function Bw(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function Mx(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":"",i.quartz?"Q":"",i.darkStone?"K":"",i.view?"V":"",i.softGlow?"G":"",i.aoShadow?"A":"",i.floorMat?"FL":"",i.shadeKind||""].join("|")}function kw(i,t){let e=i.ao,n=e?{hex:"#1b140d",alpha:Math.min(.44,Math.max(.08,e.a*1.65))}:Bw(i.c),s=(n.hex.toLowerCase()==="#9db3c0"||n.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:n.hex,alpha:.38}:n,o=wx(i.tex),l=!1,c=!1;if(!o&&i.tag?.part==="worktop"&&typeof s.hex=="string"&&s.hex.startsWith("#")&&s.hex.length>=7){let I=parseInt(s.hex.slice(1,3),16),b=parseInt(s.hex.slice(3,5),16),T=parseInt(s.hex.slice(5,7),16),E=.299*I+.587*b+.114*T;I>b+18&&b>T+8&&E>90&&E<210?o="oak":E>150?l=!0:c=!0}let u=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),f=!!e,m=!f&&i.tag?.part==="softglow",d=!!i.glow&&(n.hex.toLowerCase()==="#edf6fd"||n.hex.toLowerCase()==="#dfeef8"),g=!!(i.glow||t)&&!d&&!m&&s.alpha>=.99,y=!!(i.wtJoint||i.flat&&!u&&!g),C=!o&&!y&&!u&&!g&&i.tag?.part==="wall"&&i.tag.label!=="Boiler"&&s.alpha>.98,x=!f&&!m&&!!i.flat&&!!i.n&&i.n[2]>.9&&i.p.length>=3&&i.p.every(I=>Math.abs(I[2])<1.5),_=!o&&!l&&!c&&!g&&!d&&s.alpha>=.99,P={color:o||_?"#ffffff":s.hex,vertexColors:_,alpha:s.alpha,texKey:o,metal:u,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:g,doubleSide:!!(i.two||y||!i.n||i.carcSide),decal:y,wallPlaster:C,floorMat:x,view:d};if(e){let I=i.p.length>0&&i.p.every(b=>Math.abs(b[2])<=10);P.shadeKind=I?"contact":"wall",I&&(P.alpha=Math.min(.24,P.alpha*.55))}else i.shadow&&(P.shadeKind="wall");return{spec:P,vColor:s.hex}}function Sx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Vo(i,t,e,n,r,s,o,l,c,u,f){let m=e[0]-t[0],d=e[1]-t[1],g=e[2]-t[2],y=n[0]-t[0],C=n[1]-t[1],x=n[2]-t[2],_=d*x-g*C,P=g*y-m*x,I=m*C-d*y;if(_*r+P*s+I*o<0){let h=e;e=n,n=h}let b=l(t),T=l(e),E=l(n);i.pos.push(t[0]*tn,t[1]*tn,t[2]*tn,e[0]*tn,e[1]*tn,e[2]*tn,n[0]*tn,n[1]*tn,n[2]*tn),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(b[0],b[1],T[0],T[1],E[0],E[1]),i.matSpec.vertexColors&&i.col.push(c,u,f,c,u,f,c,u,f)}function zw(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let I=r[1][0]-r[0][0],b=r[1][1]-r[0][1],T=r[1][2]-r[0][2],E=r[2][0]-r[0][0],h=r[2][1]-r[0][1],R=r[2][2]-r[0][2],G=b*R-T*h,N=T*E-I*R,H=I*h-b*E,X=Math.hypot(G,N,H);X>1e-6&&(s=G/X,o=N/X,l=H/X)}let c=Math.abs(s),u=Math.abs(o),f=Math.abs(l),m=1/Math.max(.05,e),d=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,g=I=>{if(d){let h=(I[0]-d.o[0])*tn,R=(I[1]-d.o[1])*tn,G=(I[2]-d.o[2])*tn,N=(h*d.ux[0]+R*d.ux[1]+G*d.ux[2])*m,H=(h*d.uy[0]+R*d.uy[1]+G*d.uy[2])*m;return[N,H]}let b=I[0]*tn,T=I[1]*tn,E=I[2]*tn;if(i.matSpec.aoShadow&&t.ao){let h=t.ao,R=h.to[0]-h.from[0],G=h.to[1]-h.from[1],N=h.to[2]-h.from[2],H=R*R+G*G+N*N||1;return[.5,Math.max(0,Math.min(1,((I[0]-h.from[0])*R+(I[1]-h.from[1])*G+(I[2]-h.from[2])*N)/H))]}return(i.matSpec.softGlow||i.matSpec.view)&&r.length===4?I===r[0]?[0,0]:I===r[1]?[1,0]:I===r[2]?[1,1]:[0,1]:f>=c&&f>=u?[b*m,T*m]:c>=u?[T*m,E*m]:[b*m,E*m]},y=1,C=1,x=1;if(i.matSpec.vertexColors&&(Go.set(n),t.tag?.part==="front"&&!Sx(r)&&!t.hole&&(t.stroke?Go.multiplyScalar(.92):t.fine&&t.noEdge&&Go.multiplyScalar(.82)),y=Go.r,C=Go.g,x=Go.b),Sx(r)){let I=[r[0],r[1],r[2],r[3]],b=[r[5],r[8],r[7],r[6]];for(let T=0;T<4;T++){let E=(T+1)%4;Vo(i,I[T],I[E],b[E],s,o,l,g,y,C,x),Vo(i,I[T],b[E],b[T],s,o,l,g,y,C,x)}return}let _=t.hole;if(_&&_.length===4&&r.length===4){let I=r.map(b=>{let T=_[0],E=1/0;for(let h of _){let R=(h[0]-b[0])**2+(h[1]-b[1])**2+(h[2]-b[2])**2;R<E&&(E=R,T=h)}return T});for(let b=0;b<4;b++){let T=(b+1)%4;Vo(i,r[b],r[T],I[T],s,o,l,g,y,C,x),Vo(i,r[b],I[T],I[b],s,o,l,g,y,C,x)}return}if(r.length>=4){let I=[];for(let b of r)(!I.length||Math.hypot(b[0]-I[I.length-1][0],b[1]-I[I.length-1][1],b[2]-I[I.length-1][2])>.1)&&I.push(b);if(I.length>=2&&Math.hypot(I[0][0]-I[I.length-1][0],I[0][1]-I[I.length-1][1],I[0][2]-I[I.length-1][2])<.1&&I.pop(),I.length>=3){let b=I.map(E=>f>=c&&f>=u?new fe(E[0],E[1]):c>=u?new fe(E[1],E[2]):new fe(E[0],E[2])),T=Xa.triangulateShape(b,[]);if(T.length>0){for(let[E,h,R]of T)Vo(i,I[E],I[h],I[R],s,o,l,g,y,C,x);return}}}let P=r[0];for(let I=1;I<r.length-1;I++)Vo(i,P,r[I],r[I+1],s,o,l,g,y,C,x)}var tn,sh,Go,oh,Ex=Ur(()=>{ih();_x();Rm();bx();Wp();tn=.001,sh={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Go=new ne;oh=class{constructor(t,e){De(this,"renderer");De(this,"threeScene");De(this,"camera");De(this,"pmrem");De(this,"envRT");De(this,"keyLight");De(this,"hemiLight");De(this,"fillLight");De(this,"roomLight");De(this,"loader");De(this,"texCache",new Map);De(this,"roughCache",new Map);De(this,"matCache",new Map);De(this,"rootGroup",new oi);De(this,"ceilingGroup",new oi);De(this,"backdropTex",null);De(this,"wallGroups",new Map);De(this,"virtWallMeta",new Map);De(this,"stubGroups",new Map);De(this,"hungGroups",new Map);De(this,"builtFor",null);De(this,"surroundFloor",null);De(this,"lastDark",null);De(this,"darkHemiAdded",0);De(this,"lastLights",null);De(this,"lastLevel",-1);De(this,"lastShadow",-1);De(this,"contactMat",null);De(this,"shadeList",[]);De(this,"onTexReady");De(this,"drawCalls",0);De(this,"showroomTex",new Map);this.onTexReady=e;let n=new th({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=dn,n.toneMapping=nl,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=cu,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Is;r.background=new ne("#f3efe8"),this.threeScene=r,this.pmrem=new Bo(n),this.envRT=this.pmrem.fromScene(new rh,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new Hn(46,1,.08,45),this.hemiLight=new Ka("#fcf7ee","#bca992",.34),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new Lo("#fff1d6",1.92),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new Lo("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Ls("#ffe2b3",.65,8,1.5),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new Ja}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=zf(t);if(n){let s=sh[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=dn,o.wrapS=Jn,o.wrapT=Jn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Fh(t)&&typeof document<"u"){let s=Gp(t);if(s){let o=new xr(s);o.colorSpace=dn,o.wrapS=Jn,o.wrapT=Jn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=sh[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=Qi,r.wrapS=Jn,r.wrapT=Jn;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getShowroomTex(t){let e=this.showroomTex.get(t);if(e)return e;if(typeof document>"u")return null;if(t==="plaster"){let c=this.loader.load("tex/plaster.jpg",u=>{let f=u.image,m=document.createElement("canvas");m.width=f.width||512,m.height=f.height||512;let d=m.getContext("2d");if(d){d.drawImage(f,0,0);let g=d.getImageData(0,0,m.width,m.height),y=g.data;for(let C=0;C<y.length;C+=4)for(let x=0;x<3;x++)y[C+x]=Math.round(255*(.82+.18*(y[C+x]/255)));d.putImageData(g,0,0),u.image=m}u.needsUpdate=!0,this.onTexReady()});return c.colorSpace=dn,c.wrapS=Jn,c.wrapT=Jn,this.showroomTex.set(t,c),c}let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d");if(!r)return null;let s=t==="quartz"?7:31,o=()=>(s=s*16807%2147483647,s/2147483647);if(t==="quartz"){r.fillStyle="#faf8f3",r.fillRect(0,0,512,512);for(let c=0;c<11;c++){r.strokeStyle=c%3===0?"rgba(142,136,126,0.36)":"rgba(170,164,154,0.22)",r.lineWidth=c%3===0?2.4:1.2,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.45)*68,f+=28+o()*38,r.lineTo(u,f);r.stroke()}for(let c=0;c<1100;c++)r.fillStyle="rgba(120,115,106,"+(.05+o()*.12).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.5,1.5)}else if(t==="ao"){let c=r.createImageData(16,256),u=c.data;for(let m=0;m<256;m++){let d=m/255,g=Math.round(255*Math.pow(Math.max(0,1-d),2.1));for(let y=0;y<16;y++){let C=(m*16+y)*4;u[C]=255,u[C+1]=255,u[C+2]=255,u[C+3]=g}}r.putImageData(c,0,0);let f=new xr(n.width===16?n:(()=>{let m=document.createElement("canvas");return m.width=16,m.height=256,m.getContext("2d").putImageData(c,0,0),m})());return f.wrapS=Cn,f.wrapT=Cn,this.showroomTex.set(t,f),f}else if(t==="softglow"){let c=r.createImageData(512,512),u=c.data;for(let m=0;m<512;m++){let d=m/511,g=Math.pow(Math.max(0,1-d),1.75)*Math.min(1,d*12);for(let y=0;y<512;y++){let C=y/511,x=Math.min(C,1-C),_=Math.min(1,x/.14),P=Math.round(255*g*(_*_*(3-2*_))),I=(m*512+y)*4;u[I]=255,u[I+1]=255,u[I+2]=255,u[I+3]=P}}r.putImageData(c,0,0);let f=new xr(n);return f.wrapS=Cn,f.wrapT=Cn,this.showroomTex.set(t,f),f}else if(t==="view"){let c=r.createLinearGradient(0,0,0,512);c.addColorStop(0,"#f5f9fc"),c.addColorStop(.46,"#e5f0f6"),c.addColorStop(.64,"#d6e4d2"),c.addColorStop(1,"#bacaa8"),r.fillStyle=c,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.58)",r.beginPath(),r.ellipse(150,115,130,48,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(380,185,105,38,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(116,144,100,0.36)",r.beginPath(),r.ellipse(90,425,160,92,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(425,445,175,100,0,0,Math.PI*2),r.fill();let u=new xr(n);return u.colorSpace=dn,u.wrapS=Cn,u.wrapT=Cn,this.showroomTex.set(t,u),u}else{r.fillStyle="#d8d4ce",r.fillRect(0,0,512,512);for(let c=0;c<2400;c++){let u=o()>.5?245:155;r.fillStyle="rgba("+u+","+(u-4)+","+(u-8)+","+(.1+o()*.16).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.8,1.8)}for(let c=0;c<7;c++){r.strokeStyle="rgba(248,244,236,0.24)",r.lineWidth=1.4,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.46)*72,f+=30+o()*40,r.lineTo(u,f);r.stroke()}}let l=new xr(n);return l.colorSpace=dn,l.wrapS=Jn,l.wrapT=Jn,this.showroomTex.set(t,l),l}getMaterial(t){let e=Mx(t),n=this.matCache.get(e);if(n)return n;let r=t.view?this.getShowroomTex("view"):t.quartz?this.getShowroomTex("quartz"):t.darkStone?this.getShowroomTex("darkstone"):t.texKey?this.getColorTex(t.texKey):t.wallPlaster?this.getShowroomTex("plaster"):null,s=t.texKey?zf(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",y=new Wr({color:new ne(t.color),emissive:new ne(t.color),emissiveIntensity:g?.92:1.35,roughness:.4,metalness:0,side:Pn});return this.matCache.set(e,y),y}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"||t.quartz||t.darkStone?.24:t.floorMat?.92:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,f=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:t.floorMat?0:c?.14:t.frontSatin?.1:.04,m=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18;if(t.aoShadow){let g=this.getShowroomTex("ao"),y=new rs({color:new ne(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Pn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return this.matCache.set(e,y),y}if(t.softGlow){let g=this.getShowroomTex("softglow"),y=new rs({color:new ne(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,y),y}if(t.view&&r){let g=new rs({map:r,side:Pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,g),g}let d=new Ya({color:new ne(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o&&!t.floorMat?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:f,clearcoatRoughness:m,...t.floorMat?{envMapIntensity:.15,specularIntensity:.1}:{},transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?Pn:yr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,d),d}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};this.contactMat&&(this.contactMat.dispose(),this.contactMat=null),this.shadeList=[],t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(b,T)=>{let E=b.get(T);return E||(E=new Map,b.set(T,E)),E},u=(b,T,E)=>{if(T.hitOnly)return;let{spec:h,vColor:R}=kw(T,E);if(h.alpha<=.01)return;let G=Mx(h),N=b.get(G);N||(N={pos:[],norm:[],uv:[],col:[],matSpec:h},b.set(G,N));let H=h.texKey?zf(h.texKey):null,X=H?sh[H].tileM:h.texKey?(Fh(h.texKey)?.def?.tileW||600)*tn:1;zw(N,T,X,R)};for(let b of t.objs){let T=!!(b.dress&&b.dress.startsWith("led:"));if(b.ceiling){for(let N of b.faces)u(r,N,T);continue}let E=b.wi!==void 0?b.wi:b.faces.find(N=>N.tag&&N.tag.wi!==void 0)?.tag?.wi;b.virtWall&&E!==void 0&&this.virtWallMeta.set(E,b.virtWall);let h=(b.layer===1||b.layer===1.5||b.layer===2)&&!b.unitId&&E!==void 0,R;if(b.unitId&&t.units.has(b.unitId)){let N=t.units.get(b.unitId),H=N.u,X=Math.min(...b.faces.flatMap(q=>(q.p||[]).map(w=>w[2])));(H.kind==="wall"||H.kind==="wfiller"||H.kind==="hood"||/hood|shelf|shelves/i.test(String(H.kind)))&&X>900&&!H.ward&&(R=N.wi)}let G=b.surround?n:h?c(s,E):R!==void 0?c(l,R):e;for(let N of b.faces)u(G,N,T)}for(let b of t.trim){let T=c(s,b.wi);for(let E of b.faces)u(T,E,!1)}for(let b of t.segs){if(b.isl)continue;let T=(h,R,G)=>[b.a[0]+b.dir[0]*h+b.n[0]*R,b.a[1]+b.dir[1]*h+b.n[1]*R,G],E=c(o,b.wi);for(let h of Mm(b,T))u(E,h,!1)}let f=(b,T,E)=>{for(let h of b.values()){if(h.pos.length===0)continue;let R=new Pi;R.setAttribute("position",new _n(h.pos,3)),R.setAttribute("normal",new _n(h.norm,3)),R.setAttribute("uv",new _n(h.uv,2)),h.matSpec.vertexColors&&h.col.length===h.pos.length&&R.setAttribute("color",new _n(h.col,3));let G=this.getMaterial(h.matSpec),N=new cn(R,G);h.matSpec.shadeKind&&(N.userData.shadeKind=h.matSpec.shadeKind,N.userData.shadeAlpha=h.matSpec.alpha,this.shadeList.push(N)),N.castShadow=E&&!h.matSpec.decal&&h.matSpec.alpha>=.95&&!h.matSpec.emissive,N.receiveShadow=!h.matSpec.emissive&&!h.matSpec.shadeKind,T.add(N)}};f(e,this.rootGroup,!0);{let b=new oi;f(n,b,!0),this.surroundFloor=b,this.rootGroup.add(b)}f(r,this.ceilingGroup,!1);for(let[b,T]of s){let E=new oi;f(T,E,!1),this.wallGroups.set(b,E),this.rootGroup.add(E)}for(let[b,T]of l){let E=new oi;f(T,E,!0),this.hungGroups.set(b,E),this.rootGroup.add(E)}for(let[b,T]of o){let E=new oi;E.visible=!1,f(T,E,!1),this.stubGroups.set(b,E),this.rootGroup.add(E)}let m=vx(t);if(m){this.contactMat=new Li({transparent:!0,depthWrite:!1,side:Pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float contactAlpha; varying float vContactAlpha; void main(){ vContactAlpha = contactAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vContactAlpha; void main(){ gl_FragColor = vec4(0.025, 0.018, 0.012, vContactAlpha); }"});let b=new cn(m,this.contactMat);b.name="unit-contact-shadows",b.castShadow=!1,b.receiveShadow=!1,b.renderOrder=2,this.rootGroup.add(b)}this.renderer.domElement.dataset.contactShadows=m?"1":"0";let[d,g,y,C]=t.bbox,x=(d+y)*.5*tn,_=(g+C)*.5*tn,P=Math.max(2.5,Math.hypot(y-d,C-g)*tn*.72);this.keyLight.position.set(x-P*.85,_-P*.65,3.1),this.keyLight.target.position.set(x,_,.9),this.roomLight.position.set(x,_,2.2),this.keyLight.target.updateMatrixWorld();let I=this.keyLight.shadow.camera;I.left=-P,I.right=P,I.top=P,I.bottom=-P,I.near=.5,I.far=16,I.updateProjectionMatrix(),this.fillLight.position.set(x+P*.8,_+P*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);if((Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new ne(t.wallColour)),!n.dark){if(!this.backdropTex&&typeof document<"u"){let T=document.createElement("canvas");T.width=4,T.height=256;let E=T.getContext("2d");if(E){let h=E.createLinearGradient(0,0,0,256);h.addColorStop(0,"#f3f0ea"),h.addColorStop(.55,"#e4ded4"),h.addColorStop(1,"#c9c1b4"),E.fillStyle=h,E.fillRect(0,0,4,256);let R=new xr(T);R.colorSpace=dn,this.backdropTex=R}}this.backdropTex&&(this.threeScene.background=this.backdropTex)}let f=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),m=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==m||Math.abs(this.lastLevel-f)>.02){this.darkHemiAdded=0,this.threeScene.background=new ne(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let T=m?1+.14*f:1;this.keyLight.intensity=1.75*T,this.hemiLight.intensity=(n.dark?.28:.38)*T,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(m?1+.08*f:1),this.roomLight.intensity=m?.65*Math.max(.25,f):0,this.lastShadow=-1,this.fillLight.intensity=.18,this.lastDark=n.dark,this.lastLights=m,this.lastLevel=f}let d=typeof n.shadows=="number"?Math.max(0,Math.min(1,n.shadows)):n.shadows?1:0,g=d<=.02?0:d<.7?1:2;if(this.lastShadow!==g){let T=g===2,E=n.lights?1+.14*(n.level===void 0?1:Math.max(0,Math.min(1,n.level))):1;this.keyLight.shadow.intensity=g===0?0:T?.9:.3,this.keyLight.castShadow=g!==0,this.renderer.shadowMap.enabled=!0,this.keyLight.shadow.radius=T?3.2:window.innerWidth<=640?4:8,this.keyLight.intensity=(T?1.75:1.45)*E,this.hemiLight.intensity=((n.dark?.28:.38)+(T?0:.16))*E+this.darkHemiAdded,this.fillLight.intensity=T?.18:.3*E,this.lastShadow=g,this.renderer.shadowMap.needsUpdate=!0}for(let T of this.shadeList){let E=T.material,R=T.userData.shadeKind==="contact"?1:g===0?0:g===1?.35:.85;E.opacity=T.userData.shadeAlpha*R,T.visible=R>0}let y=e.pos[2]<=1900&&e.f[2]>-.35,C=new Set;if(n.cutaway){for(let T of t.segs)if(!T.isl){let E=e.pos[0]-T.a[0],h=e.pos[1]-T.a[1],R=e.pos[2]-T.a[2];if(E*T.n[0]+h*T.n[1]+R*T.n[2]<=0)C.add(T.wi);else if(y){let N=T.a[0]+T.dir[0]*T.len/2,H=T.a[1]+T.dir[1]*T.len/2,X=(N-e.pos[0])*e.f[0]+(H-e.pos[1])*e.f[1]<0,z=T.n[0]*e.f[0]+T.n[1]*e.f[1]>.55;X&&z&&C.add(T.wi)}}}for(let[T,E]of this.wallGroups){let h=this.virtWallMeta.get(T);if(h){let R=(e.pos[0]-h.mx)*h.nx+(e.pos[1]-h.my)*h.ny,G=(h.mx-e.pos[0])*e.f[0]+(h.my-e.pos[1])*e.f[1]<0,N=h.nx*e.f[0]+h.ny*e.f[1]>.55;E.visible=R>120&&!(y&&G&&N)}else E.visible=!C.has(T)}for(let[T,E]of this.stubGroups)E.visible=C.has(T)&&!y;for(let[T,E]of this.hungGroups)E.visible=!C.has(T);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let x=this.camera;x.position.set(e.pos[0]*tn,e.pos[1]*tn,e.pos[2]*tn),x.up.set(e.u[0],e.u[1],e.u[2]),x.lookAt((e.pos[0]+e.f[0]*1e3)*tn,(e.pos[1]+e.f[1]*1e3)*tn,(e.pos[2]+e.f[2]*1e3)*tn);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;x.fov=_,x.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?x.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):x.clearViewOffset(),x.updateProjectionMatrix();let P=/^#([0-9a-f]{6})$/i.exec(t.frontColour||""),I=0;if(P){let T=parseInt(P[1],16),E=(T>>16&255)*.299+(T>>8&255)*.587+(T&255)*.114;I=Math.max(0,Math.min(1,(105-E)/25))}this.renderer.toneMappingExposure=1.06+I*1.14;let b=I*.994;this.hemiLight.intensity+=b-this.darkHemiAdded,this.darkHemiAdded=b,this.renderer.render(this.threeScene,x),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let f=u.getContext("2d");return f&&f.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function Vw(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function Px(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Hh(e)==="freezer"?"Freezer":Hh(e)==="fridge"?"Fridge":"Fridge freezer":Jl(e);return`Unit ${ga(i,e.id)} \xB7 ${r} ${e.width}${n}`}function Vf({on:i,color:t}){return(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function Ww({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:f,onEdit:m,onCloseUnit:d,panel:g,tools:y,total:C,trade:x=!0,fill:_,finishes:P,grab:I,interior:b,faces:T,seamLabel:E,preview:h,onBlank:R,onJob:G,moveIsland:N,autoBtn:H,moveControls:X,moveEditControls:z}){let q=(0,Y.useRef)(0),w=_a(),rt=w.kind==="dark",K=e.legs===!0,V=e.lights===!0,$=Ai(e),[at,wt]=(0,Y.useState)([]),Pt=(0,Y.useRef)(e.dress&&e.dress.led===!0?1:0),Jt=(0,Y.useRef)(e.lights===!0?1:0),ct=(0,Y.useRef)(Ai(e)||100);e.lights===!0&&(ct.current=Ai(e)||ct.current);let At=(0,Y.useRef)(()=>{}),Xt=(0,Y.useRef)({hob:[],open:[]});Xt.current={hob:at,open:l||[]};let[bt,Nt]=(0,Y.useState)(!1),[ae,rn]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=()=>{if(!h){Nt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let te=(a,v)=>{try{let p=localStorage.getItem(a);return p===null?v:p}catch{return v}},Ne=(a,v)=>{try{localStorage.setItem(a,v)}catch{}},[zt,Me]=(0,Y.useState)(()=>typeof window<"u"&&window.innerWidth>=lh),[Pe,Ue]=(0,Y.useState)("peek"),[Ln,ze]=(0,Y.useState)(!1),[Dn,fn]=(0,Y.useState)("colours"),[Xn,qn]=(0,Y.useState)(null),[Qn,W]=(0,Y.useState)(()=>Mn(Number(te("millcut-3d-panel-w",String(Ax)))||Ax,Bs,4e3)),[An,qe]=(0,Y.useState)(()=>te("millcut-3d-panel","1")!=="0"),Fe=(0,Y.useRef)(null),Tt=(0,Y.useRef)(!1),Ye=(0,Y.useRef)(null),[ee,le]=(0,Y.useState)({w:0,h:0}),[L,M]=(0,Y.useState)(null),Z=(0,Y.useRef)(null),gt=zt?An:Pe!=="peek",ft=a=>{let v=typeof a=="function"?a(gt):a;zt?(qe(v),Ne("millcut-3d-panel",v?"1":"0")):Ue(v?"half":"peek")},[xt,Rt]=(0,Y.useState)("orbit"),[st,lt]=(0,Y.useState)(!1),[Et,qt]=(0,Y.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),U=a=>{qt(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},ot=td(e),_t=qm[ot],[Mt,Lt]=(0,Y.useState)(()=>im()),Dt=(0,Y.useRef)(Mt);Dt.current=Mt;let ie=a=>{Dt.current=a,Lt(a),rm(a)},[ut,xe]=(0,Y.useState)(()=>um()),Vt=(0,Y.useRef)(ut);Vt.current=ut,(0,Y.useEffect)(()=>{let a=()=>{let p=[];try{p=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{p=[]}if(!p.length)return;let D=Ae.current,B=Vt.current;p.forEach(O=>{let F=Xl.find(j=>j.type===O);if(!F||B.figs.length>=Vh)return;let tt=D?Yl(D,B.figs,e.ceiling):{x:0,y:0};B={on:!0,figs:[...B.figs,{id:Math.random().toString(36).slice(2,8),type:F.type,x:Math.round(tt.x),y:Math.round(tt.y),h:F.h}]}}),Ct(B)},v=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(v),window.removeEventListener("millcut-people-drain",a)}},[]);let Ct=a=>{Vt.current=a,xe(a),Wh(a)},ye=a=>{let v=Vt.current;if(a&&!v.figs.length){let p=Ae.current,D=p?Yl(p,[],e.ceiling):{x:0,y:0};Ct({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:am("man").h}]})}else Ct({...v,on:a})},He=(0,Y.useRef)(_t);He.current=_t;let pn=(0,Y.useRef)(Et);pn.current=Et&&x;let[yi,Di]=(0,Y.useState)(""),[Sr,Ni]=(0,Y.useState)(!1),ks=(0,Y.useRef)(null),ji=zt&&!bt&&!h,ds=!!g&&ji,[fs,zs]=(0,Y.useState)(!0),en=!!g&&!ji,Wo=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),yl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(Wo(a),Math.min(a*.7,a-260))),hn=!!n&&!g&&xt!=="walk"&&(zt||!gt)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(v=>v.id===n))),jn=(0,Y.useRef)(0),ti=(0,Y.useRef)(1),Hs=0,[Gs,ps]=(0,Y.useState)(!1),[tr,er]=(0,Y.useState)(null),S=(0,Y.useRef)(!1),[k,et]=(0,Y.useState)(""),[J,Q]=(0,Y.useState)(""),[vt,Wt]=(0,Y.useState)(null),St=(0,Y.useRef)(0),Ft=(0,Y.useRef)(!1),Kt=(a,v)=>{if(!G||h)return!1;let p=Ss(Fi.current,a,v);if(!p||!p.unitId)return!1;let D=e.walls.flatMap(B=>B.units||[]).find(B=>B.id===p.unitId);return!D||!Jp(D)?!1:(Wt({x:a,y:v,id:D.id}),!0)};(0,Y.useLayoutEffect)(()=>{if(!vt)return;let a=document.getElementById("unit-menu"),v=$o.current;if(!a||!v)return;let p=v.clientWidth,D=v.clientHeight,B=v.getBoundingClientRect(),O=8,F=p-8,tt=8,j=D-8;v.querySelectorAll("button, [role=button], select").forEach(mt=>{if(a.contains(mt))return;let Ht=mt.getBoundingClientRect();if(Ht.width<2||Ht.height<2)return;let Zt=Ht.left-B.left,Bt=Ht.right-B.left,nt=Ht.top-B.top,pt=Ht.bottom-B.top,yt=(Zt+Bt)/2,Ut=(nt+pt)/2;yt>p*.62?F=Math.min(F,Zt-6):Ut<D*.4?tt=Math.max(tt,pt+6):Ut>D*.6?j=Math.min(j,nt-6):yt<p*.3&&(O=Math.max(O,Bt+6))}),F-O<170&&(O=8,F=p-8),j-tt<110&&(tt=8,j=D-8);let dt=Math.max(150,Math.min(280,F-O));a.style.width=dt+"px",a.style.maxHeight=Math.max(100,j-tt)+"px";let ht=Math.min(a.scrollHeight,j-tt);a.style.left=Math.round(Math.max(O,Math.min(F-dt,vt.x+8)))+"px",a.style.top=Math.round(Math.max(tt,Math.min(j-ht,vt.y+8)))+"px"});let se=(a,v)=>E?E(a):`Line at ${Math.round(v)} mm`,[me,$t]=(0,Y.useState)(null),[be,$e]=(0,Y.useState)(!1),[ge,Oe]=(0,Y.useState)(null),un=(0,Y.useRef)(null),[Ot,Sn]=(0,Y.useState)("closed"),[Ce,ei]=(0,Y.useState)(""),[Ge,wr]=(0,Y.useState)(!1),Nn=(0,Y.useRef)(0),[Ie,Se]=(0,Y.useState)(null),[Ve,Yn]=(0,Y.useState)(!1),[Le,sn]=(0,Y.useState)([]),[_i,Er]=(0,Y.useState)(!1),[qf,ni]=(0,Y.useState)(""),[Qt,Lx]=(0,Y.useState)({w:360,h:300}),[Xo,Yf]=(0,Y.useState)(0),_l=(0,Y.useRef)(0),vl=(0,Y.useRef)(0),Ke=typeof window<"u"&&window.innerWidth<600,li=!zt&&!bt&&!h&&Xo>0,qr=(a,v)=>li&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(v,Math.ceil(a*1.2)):v,re=(0,Y.useRef)(Qt);re.current=Qt;let qo=Qt.w<353?Tx+50:Tx,$f=Math.max(qo+100,Math.round(Qt.h*(Qt.h<400?.55:.3))),ch=Math.round(Qt.h*(Qt.h<400?.78:.6)),bl=Pe==="peek"?qo:Pe==="half"?$f:ch,Ml=!zt&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,wn=Ml&&hn,[Zf,Dx]=(0,Y.useState)(null),Yo=!zt&&(!!g||wn||hn&&Qt.w>Qt.h&&Qt.h<360),Jf=zt||Yo||li?0:qo,Kf=zt||Yo||li?0:L!==null?L:bl,vi=en?Sr?yl(Qt.h):Wo(Qt.h):0,Qf=Qt.h?vi/Qt.h:0,[Tr,uh]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let a=()=>{if(bt){uh(0);return}let v=document.getElementById("view3d-wrap"),p=document.getElementById("tab-bar");if(!v||!p||getComputedStyle(p).display==="none"||ha()){uh(0);return}let D=Math.round(v.getBoundingClientRect().bottom-p.getBoundingClientRect().top+8);uh(B=>B===Math.max(0,D)?B:Math.max(0,D))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[bt,en,vi,Qt.h,Kf]);let jf=!zt&&!Yo&&!en&&!bt?Tr:0,$n=Kf+jf;(0,Y.useEffect)(()=>{if(!g){Ni(!1);return}if(bt)return;let a=window.setTimeout(()=>{let v=document.getElementById("view3d-wrap"),p=document.getElementById("tab-bar");if(!v)return;let D=p&&getComputedStyle(p).display!=="none"&&!ha()?p.getBoundingClientRect().top:window.innerHeight,B=v.getBoundingClientRect();B.bottom>D-8&&window.scrollBy({top:B.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!g,bt,vi]);let tp=(0,Y.useRef)(null),[Zn,ep]=(0,Y.useState)(0),[Nx,Ux]=(0,Y.useState)(0),nr=!!hn&&!b&&!zt&&!h&&Qt.w>=340&&Qt.w>Qt.h&&!en,np=en?vi+Tr:hn&&!nr&&!wn?(Zn?Math.max(0,Zn-Nx)+14:b?100:66)+$n:$n;jn.current=li?-Math.round(re.current.h*.0245):(Hs-Math.max(np,Jf))/2,ti.current=li?1.12*(vl.current>0&&Xo>vl.current?Xo/vl.current:1):Math.max(.3,Math.min(1,(re.current.h-Hs-Math.max(np,Jf))/Math.max(1,re.current.h))),(0,Y.useEffect)(()=>{let a=Jo.current;if(!a||!bi.current||Te.current!=="orbit")return;let v=window.setTimeout(()=>{Jo.current===a&&bi.current&&Si(hp(a.f0,a.id),400)},80);return()=>window.clearTimeout(v)},[en,vi,nr]);let $o=(0,Y.useRef)(null),Ar=(0,Y.useRef)(null),hh=(0,Y.useRef)(null),Ui=(0,Y.useRef)(null),Zo=(0,Y.useRef)("");(0,Y.useEffect)(()=>{let a=hh.current;if(!a){Zo.current="no-glCv";return}let v=null;try{v=new oh(a,()=>{requestAnimationFrame(()=>Rr.current&&Rr.current())}),Ui.current=v,Zo.current="",requestAnimationFrame(()=>Rr.current&&Rr.current())}catch(p){Zo.current="init:"+(p?.message||String(p)),Ui.current=null}return()=>{v&&v.dispose(),Ui.current===v&&(Ui.current=null)}},[bt]);let Rr=(0,Y.useRef)(null),Gt=(0,Y.useRef)(null),ii=(0,Y.useRef)(null),bi=(0,Y.useRef)(null),Jo=(0,Y.useRef)(null),Be=(0,Y.useRef)(null),Yr=(0,Y.useRef)(pa),dh=(0,Y.useRef)(()=>{}),Fi=(0,Y.useRef)([]),Ko=(0,Y.useRef)(0),Oi=(0,Y.useRef)(0),Cr=(0,Y.useRef)(new Set),Te=(0,Y.useRef)("orbit");Te.current=xt;let Ir=e.walls.some(a=>a.length>0),ip=I?n:null,[Fx,Ox]=(0,Y.useState)(0),rp=(0,Y.useRef)(null),Pr=(0,Y.useRef)({}),mn=(0,Y.useRef)({}),[Mi,ms]=(0,Y.useState)(!1),ci=e.side==="wardrobe",fh=()=>{let a=[],v=jt.current.walls,p=v.length;return v.forEach((D,B)=>{let O=(D.units||[]).filter(j=>j.ward?.doorMode==="sliding"&&(j.ward.role==="wardrobe"||j.ward.role==="corner")).slice().sort((j,dt)=>j.from-dt.from),F=[];for(let j of O){let dt=F[F.length-1];dt&&Math.abs(j.from-dt.a1)<=10?(dt.a1=Math.max(dt.a1,j.from+j.width),dt.bays.push({id:j.id,a0:j.from,a1:j.from+j.width})):F.push({a0:j.from,a1:j.from+j.width,firstId:j.id,nP:Math.max(2,Math.min(5,j.ward?.slidePanels||2)),bays:[{id:j.id,a0:j.from,a1:j.from+j.width}]})}let tt=O.find(j=>j.ward?.cornerKind==="sliding"&&j.ward?.leg==="A"&&j.ward?.cornerId);if(tt&&tt.ward?.cornerId){let j=tt.ward.cornerId,dt=B+1<p?v[B+1]:p>=3?v[0]:void 0,ht=B>0?v[B-1]:p>=3?v[p-1]:void 0,mt=!!(dt&&(dt.units||[]).some(Bt=>Bt.ward?.cornerId===j&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from<800)),Ht=!!(ht&&(ht.units||[]).some(Bt=>Bt.ward?.cornerId===j&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from+Bt.width>ht.length-800)),Zt=tt.depth??650;for(let Bt of F)mt&&Bt.a1>=D.length-20&&(Bt.a1=Math.max(Bt.a0+400,D.length-Zt)),Ht&&Bt.a0<=20&&(Bt.a0=Math.min(Bt.a1-400,Zt))}a.push(...F)}),a},sp=a=>a?fh().find(v=>v.bays.some(p=>p.id===a)):void 0,op=a=>{let v=gs(),p=fh(),D=a?p.find(B=>B.bays.some(O=>O.id===a)):void 0;for(let B of p){let O=gm(B.a0,B.a1,B.nP,B.bays,D&&B===D?a:null);for(let F=0;F<B.nP;F++){let tt=B.firstId+"#s"+F;mn.current[tt]={from:ir(mn.current[tt],0),to:O[F]||0,t0:v,ms:900}}}Qo()},Bx=()=>{let a=[];for(let v of jt.current.walls){let p=(v.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,F)=>O.from-F.from),D=null,B=-1e9;for(let O of p){if(!D||O.from>B+2){D=O;let F=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let tt=0;tt<F;tt++)a.push(D.id+"#s"+tt)}B=Math.max(B,O.from+O.width)}}return a},ap=()=>Bx().some(a=>mn.current[a]&&mn.current[a].to!==0)||!!(l&&l.length),Vs=()=>{if(ap()){wl();return}let a=n&&sp(n)?n:null;op(a),c&&c()},Sl=()=>{Vs();let a=[];jt.current.walls.forEach((p,D)=>(p.units||[]).forEach(B=>{B.ward&&(B.ward.role==="wardrobe"||B.ward.role==="corner")&&!B.ward.cornerPost&&!B.ward.cornerBay&&a.push({wi:D,u:B})}));let v=a.find(p=>p.u.id===n)||a[0];v&&(r(v.wi,v.u.id),zs(!0),Ni(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:v.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},wl=()=>{let a=gs();for(let v of Object.keys(mn.current))mn.current[v]={from:ir(mn.current[v],0),to:0,t0:a,ms:900};Qo(),ms(!1),u&&u()},El=(0,Y.useRef)(0),ph=(0,Y.useRef)(null),gs=()=>typeof performance<"u"?performance.now():Date.now(),ir=(a,v)=>{if(!a)return v;let p=(gs()-a.t0)/a.ms;return p>=1?a.to:a.from+(a.to-a.from)*dm(p)},Qo=()=>{if(El.current)return;let a=()=>{El.current=0,Ox(p=>p+1),[...Object.values(Pr.current),...Object.values(mn.current)].some(p=>gs()-p.t0<p.ms)&&(El.current=requestAnimationFrame(a))};El.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let v=ph.current;if(v===null)ph.current=a;else if(v.join("|")!==a.join("|")){let p=gs(),D=j=>{let dt=[];for(let ht of e.walls){let mt=(ht.units||[]).find(Ht=>Ht.id===j);if(mt)try{ym(e,mt,mt.width,ws(mt,e.ceiling).height).forEach((Ht,Zt)=>dt.push(j+"#"+Zt))}catch{}}return dt},B=j=>{let dt=new Set;for(let ht of j)ht.startsWith("@")?D(ht.slice(1)).forEach(mt=>dt.add(mt)):dt.add(ht);return dt},O=B(v),F=B(a),tt=!1;for(let j of F)O.has(j)||(Pr.current[j]={from:ir(Pr.current[j],0),to:1,t0:p,ms:900},tt=!0);for(let j of O)F.has(j)||(Pr.current[j]={from:ir(Pr.current[j],1),to:0,t0:p,ms:900},tt=!0);ph.current=a,tt&&Qo()}}let lp=Object.keys(Pr.current).filter(a=>ir(Pr.current[a],0)>.001||Pr.current[a].to===1),Tl={};for(let a of lp)Tl[a]=ir(Pr.current[a],1);let cp={};for(let a of Object.keys(mn.current))cp[a]=ir(mn.current[a],0);let kx=[...new Set([...l||[],...lp])],Lr=(0,Y.useMemo)(()=>Ir?fa(e,{legs:K,lights:V,inside:st,finishes:e.finishes,dark:rt,openId:o||null,openFronts:kx,openFrac:Tl,slideFrac:cp,seamsFor:ip,people:ut.on&&ut.figs.length?ut.figs:void 0,ledAlways:!1,hobOn:at,fillCupboards:Mt}):null,[e,K,V,st,rt,Ir,o,l,ip,ut,at,Mt,Fx]),Ae=(0,Y.useRef)(null);Ae.current=Lr;let Dr=(0,Y.useRef)(!1),zx=Lr?`${Lr.bbox.map(Math.round).join(",")}|${e.ceiling}|${Qt.w}x${Qt.h}`:"",jt=(0,Y.useRef)(e);jt.current=e;let rr=(0,Y.useRef)(n);rr.current=n;let ui=(0,Y.useRef)(!1),mh=(0,Y.useRef)(!1);mh.current=tr==="showroom",(0,Y.useEffect)(()=>{qs.current()},[tr]);let up=(0,Y.useRef)(!1);up.current=!!i,(0,Y.useEffect)(()=>{qs.current()},[i]);let Ws=(0,Y.useRef)("small"),[Xs,Hx]=(0,Y.useState)("small"),Gx=()=>{let a=Ws.current==="small"?"big":Ws.current==="big"?"off":"small";Ws.current=a,Hx(a),qs.current()},$r=()=>{let a=Ar.current,v=Ae.current;if(!a||!v)return;let p=a.getContext("2d");if(!p){a.dataset.fallback="1";let nt=document.getElementById("view3d-fallback");nt&&(nt.hidden=!1,nt.style.display="flex");return}let D=re.current.w,B=re.current.h,O=_m(D,B,window.devicePixelRatio||1,ui.current);(a.width!==Math.round(D*O)||a.height!==Math.round(B*O))&&(a.width=Math.round(D*O),a.height=Math.round(B*O)),p.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=da.engine,a.dataset.toneMapping=da.toneMapping,a.dataset.colorSpace=da.outputColorSpace,a.dataset.lighting=da.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Gt.current||(js(q.current),Gt.current=so(v,jt.current,Qs(v,jt.current,D,B),D,B),ii.current={...Gt.current}),Gt.current&&(a.dataset.camDist=String(Math.round(Gt.current.dist)),a.dataset.camHome=ii.current?String(Math.round(ii.current.dist)):""),window.__unitBoxOf=nt=>Gt.current?sr(nt,Gt.current):null,window.__aim=(nt,pt,yt,Ut,Yt,ue)=>{let It=v.segs.find(de=>de.wi===nt);return It?(Gt.current={target:[It.a[0]+It.dir[0]*pt,It.a[1]+It.dir[1]*pt,yt],yaw:Math.atan2(It.n[1],It.n[0])+Yt,elev:ue,dist:Ut},setTimeout(()=>ri(),0),!0):!1},window.__windowDressProbe=()=>jt.current.walls.flatMap((nt,pt)=>(nt.openings||[]).filter(yt=>yt.kind==="window").map(yt=>{let Ut=v.segs.find(oe=>oe.wi===pt),Yt=Gi(Gt.current,re.current.w,re.current.h),ue=jn.current||ti.current!==1?{...Yt,oy:jn.current,focal:Yt.focal*ti.current}:Yt,It=Ut?[[yt.from-200,yt.sill+yt.height+150],[yt.from+yt.width+200,yt.sill+yt.height+150],[yt.from-200,yt.sill-90],[yt.from+yt.width+200,yt.sill-90]].map(([oe,We])=>to(ue,[Ut.a[0]+Ut.dir[0]*oe,Ut.a[1]+Ut.dir[1]*oe,We])):[],de=v.objs.flatMap(oe=>oe.faces).filter(oe=>oe.tag&&oe.tag.wi===pt&&/^Window dressing:/.test(oe.tag.label));return{wi:pt,pts:It,w:re.current.w,h:re.current.h,count:de.length,labels:[...new Set(de.map(oe=>oe.tag.label))],colours:[...new Set(de.map(oe=>oe.c))]}})),a.dataset.fov=String(Te.current==="walk"?Yr.current:40),Be.current&&(a.dataset.walk=`${Math.round(Be.current.pos[0])},${Math.round(Be.current.pos[1])},${Be.current.yaw.toFixed(3)}`),Be.current||(Be.current=Zl(v,jt.current));let F=Te.current==="orbit"?Gi(Gt.current,D,B):$l(Be.current,D,B,Yr.current),tt=jn.current||ti.current!==1?{...F,oy:jn.current,focal:F.focal*ti.current}:F;{let nt=jt.current.walls.flatMap(yt=>yt.units||[])[0],pt=nt&&Te.current==="orbit"&&Gt.current?sr(nt.id,Gt.current):null;a.dataset.firstUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round((pt[1]+pt[3])/2):""}{let nt=jt.current.walls.filter(yt=>!!yt.isl).flatMap(yt=>yt.units||[])[0],pt=nt&&Te.current==="orbit"&&Gt.current?sr(nt.id,Gt.current):null;a.dataset.islUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round(pt[1]+(pt[3]-pt[1])*.12):""}{let nt=rr.current,pt=nt&&Te.current==="orbit"&&Gt.current?sr(nt,Gt.current):null;a.dataset.unitBox=pt?pt.map(yt=>Math.round(yt)).join(","):""}a.dataset.cam=tt.pos.map(nt=>Math.round(nt)).join(","),a.dataset.fast=ui.current?"1":"0";{let nt=jt.current.island;if(nt&&nt.kind==="island"&&Te.current==="orbit"){let pt=nt.rot*Math.PI/180,yt=Math.cos(pt),Ut=Math.sin(pt),Yt=nt.length/2,ue=to(tt,[nt.x+yt*Yt-Ut*560,-(nt.y+Ut*Yt+yt*560),420]);a.dataset.islPx=ue?ue.map(It=>Math.round(It)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=pn.current?"1":"0";{let nt=window.__probeUnit,pt=nt&&Te.current==="orbit"&&Gt.current?sr(nt,Gt.current):null;nt&&(a.dataset.probePx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round((pt[1]+pt[3])/2):"")}{let nt=jt.current;a.dataset.dressProps=String(nm(nt).length),a.dataset.dressPend=String(em(nt).length),a.dataset.cupboardDress=String(v.objs.reduce((pt,yt)=>pt+yt.faces.filter(Ut=>Ut.cupboardDress).length,0)),a.dataset.fillCupboards=Dt.current?"1":"0"}a.dataset.ledAlpha=Pt.current.toFixed(3),a.dataset.mainFade=Jt.current.toFixed(3),a.dataset.hobOn=Xt.current.hob.join(","),a.dataset.openFronts=Xt.current.open.join(",");{let nt=window.__probeTag;if(nt){let pt=Ut=>nt.startsWith("sw:")?Ut.part==="switch"&&Ut.label===nt:nt.startsWith("hob:")?Ut.unitId===nt.slice(4):nt.startsWith("front:")?(()=>{let Yt=nt.split(":");return Ut.part==="front"&&Ut.unitId===Yt[1]&&Ut.front===Number(Yt[2])})():!1,yt="";for(let Ut of Fi.current){if(!pt(Ut.tag)||Ut.pts.length<3)continue;let Yt=Ut.pts.reduce((de,oe)=>de+oe[0],0)/Ut.pts.length,ue=Ut.pts.reduce((de,oe)=>de+oe[1],0)/Ut.pts.length,It=Ss(Fi.current,Yt,ue);if(It&&pt(It)){yt=Math.round(Yt)+","+Math.round(ue);break}}a.dataset.probeTagPx=yt}}{let nt=jt.current.walls.filter(yt=>yt.isl).flatMap(yt=>yt.units||[])[0],pt=nt&&jt.current.island&&jt.current.island.kind!=="island"&&Te.current==="orbit"&&Gt.current?sr(nt.id,Gt.current):null;a.dataset.islUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round(pt[1]+(pt[3]-pt[1])*.12):""}Te.current==="orbit"&&Gt.current&&(a.dataset.target=Gt.current.target.map(nt=>Math.round(nt)).join(",")+","+Math.round(Gt.current.dist)),a.dataset.shadows=String(He.current),a.dataset.shadowMode=td(jt.current);{let nt=new Set(jt.current.walls.filter(yt=>yt.isl).flatMap(yt=>(yt.units||[]).map(Ut=>Ut.id))),pt=v.objs.find(yt=>yt.unitId&&nt.has(yt.unitId)&&yt.fwd&&(jt.current.walls.find(Ut=>Ut.isl==="front"),!0));a.dataset.islFwd=pt&&pt.fwd?Math.round((Math.atan2(pt.fwd[1],pt.fwd[0])*180/Math.PI+360)%360)+"":""}let j=Gt.current&&ii.current?Gt.current.yaw-ii.current.yaw:0,dt=Te.current==="orbit"&&!rr.current&&!!Gt.current&&!!ii.current&&Gt.current.dist>ii.current.dist*.7&&Gt.current.elev<1&&Math.abs(Math.sin(j))>.8,ht=typeof window<"u"&&window.innerWidth<600?.45:1,mt={contactAlways:!0,clipFloor:!0,fadeNear:dt,shadows:He.current/100*ht,cutaway:Te.current==="orbit",nice:!1,selected:rr.current,accent:Bn.draftCopper,dark:rt,lights:jt.current.lights===!0||Jt.current>.001,level:(jt.current.lights===!0?Ai(jt.current):ct.current)/100*Jt.current,ledAlpha:Pt.current,fast:ui.current,walk:Te.current==="walk",wire:pn.current};if(!!Ui.current&&!pn.current)try{Ui.current.render(v,tt,mt,D,B,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Ui.current.drawCalls)}catch(nt){a.dataset.glActive="0",a.dataset.glErr="render:"+(nt?.message||String(nt))}else a.dataset.glActive="0",Zo.current&&(a.dataset.glErr=Zo.current);let Zt=a.dataset.glActive==="1";Zt&&ui.current?p.clearRect(0,0,D,B):Fi.current=Ms(p,v,tt,Zt?{...mt,glOverlay:!0}:mt);{let nt=Sm;a.dataset.selOutline=nt?nt.length+":"+Math.round(Math.min(...nt.map(pt=>pt[0])))+","+Math.round(Math.min(...nt.map(pt=>pt[1])))+","+Math.round(Math.max(...nt.map(pt=>pt[0])))+","+Math.round(Math.max(...nt.map(pt=>pt[1]))):""}a.__hits=Fi.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(mn.current).map(nt=>nt+"="+ir(mn.current[nt],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(Tl).map(nt=>nt+"="+Tl[nt].toFixed(2)).join(",");{let nt=$o.current;if(nt&&nt.id==="view3d-wrap"&&!zt&&!bt&&!h&&Te.current==="orbit"&&nt.clientWidth>0&&nt.parentElement&&(Z.current?Z.current.clientHeight:0)>nt.clientWidth*1.15){let yt=a.width/Math.max(1,a.clientWidth||nt.clientWidth),Ut=1e9,Yt=-1e9,ue=1e9,It=-1e9;for(let oe of Fi.current)if(!(!oe.tag||!oe.tag.unitId))for(let We of oe.pts)Ut=Math.min(Ut,We[0]),Yt=Math.max(Yt,We[0]),ue=Math.min(ue,We[1]),It=Math.max(It,We[1]);let de=Z.current?Z.current.clientHeight:nt.clientHeight;if(Yt>Ut&&It>ue&&de>0){let oe=nt.clientWidth,We=Math.round(Math.max(de*.45,Math.min(de*.6,oe*((It-ue)/(Yt-Ut))*1.12)));vl.current=We;let En=typeof window<"u"&&window.innerWidth<600?Math.max(We,Math.min(361,Math.round(de-120))):We;Math.abs(En-_l.current)>3&&(_l.current=En,Yf(En))}}else _l.current&&(_l.current=0,Yf(0))}if(a.__sizeLabs=[],up.current&&!pn.current){let nt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,p.getTransform?p.getTransform().a:1):1,pt=vm(v,tt,jt.current.ceiling,rr.current);{p.save(),p.font="bold "+Math.round(12*nt)+"px sans-serif";let yt=Te.current==="walk",Ut=Ws.current==="big",Yt=[],ue=[];if(pt.slice().sort((It,de)=>(de.unitId===rr.current?1:0)-(It.unitId===rr.current?1:0)||de.pxW-It.pxW).forEach(It=>{let de=p.measureText(It.text).width+12*nt,oe=20*nt,We=It.x,En=It.y;if(!(We<0||We>tt.w||En<0||En>tt.h)){{let Ti=Fi.current||[],si=null;for(let On=Ti.length-1;On>=0;On--){let Tn=Ti[On].pts,bs=!1;for(let zi=0,ar=Tn.length-1;zi<Tn.length;ar=zi++)Tn[zi][1]>En!=Tn[ar][1]>En&&We<(Tn[ar][0]-Tn[zi][0])*(En-Tn[zi][1])/(Tn[ar][1]-Tn[zi][1]||1e-9)+Tn[zi][0]&&(bs=!bs);if(bs){si=Ti[On].tag;break}}if(si&&si.unitId&&si.unitId!==It.unitId||si&&!si.unitId&&si.part==="wall")return}yt&&(We-de/2<200*nt&&En+oe/2>tt.h-120*nt||Ws.current!=="off"&&We-de/2<(Ut?165:115)*nt&&En-oe/2<(Ut?135:95)*nt)||Yt.some(Ti=>Math.abs(Ti[0]-We)<Ti[2]+de/2+2&&Math.abs(Ti[1]-En)<Ti[3]+oe/2+1)||(Yt.push([We,En,de/2,oe/2]),ue.push(It))}}),p.restore(),pt=ue,pt.length&&!pt.some(It=>/ x /.test(It.text))){let It=pt.reduce((de,oe)=>oe.pxW>de.pxW?oe:de);It.full&&(It.text=It.full)}}pt.sort((yt,Ut)=>yt.text.length-Ut.text.length),p.save(),p.font="bold "+Math.round(12*nt)+"px sans-serif",p.textAlign="center",p.textBaseline="middle",a.__sizeLabs=pt.map(yt=>({x:yt.x/nt,y:yt.y/nt,unitId:yt.unitId,text:yt.text})),window.__unitBoxOf=yt=>Gt.current?sr(yt,Gt.current):null,pt.forEach((yt,Ut)=>{let Yt=p.measureText(yt.text).width+12*nt,ue=20*nt,It=yt.x-Yt/2,de=yt.y-ue/2;if(p.fillStyle=rt?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",p.strokeStyle=rt?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",p.lineWidth=1,p.beginPath(),p.roundRect?p.roundRect(It,de,Yt,ue,6*nt):p.rect(It,de,Yt,ue),p.fill(),p.stroke(),p.fillStyle=rt?"#fff":"#222",p.fillText(yt.text,yt.x,yt.y+1*nt),Ut===0){let oe=p.getTransform?p.getTransform().a:1;a.dataset.sizeProbe=Math.round((It+4*nt)*oe)+","+Math.round(yt.y*oe)}}),p.restore(),a.dataset.sizeLabels=String(pt.length),a.dataset.sizeText=pt.slice(0,12).map(yt=>yt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Bt=()=>{let nt=hh.current;if(!(!nt||nt===a)){for(let pt of Object.keys(a.dataset)){let yt=a.dataset[pt];nt.dataset[pt]!==yt&&(nt.dataset[pt]=yt)}for(let pt of Object.keys(nt.dataset))pt in a.dataset||delete nt.dataset[pt]}};{let nt=mh.current?[]:bm(v,tt),pt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,p.getTransform?p.getTransform().a:1):1;p.save(),p.font="bold "+Math.round(12*pt)+"px sans-serif",p.textAlign="center",p.textBaseline="middle",nt.forEach(yt=>{let Ut=p.measureText("Boiler").width+12*pt,Yt=20*pt;p.fillStyle="rgba(255,253,248,.94)",p.strokeStyle="rgba(0,0,0,.45)",p.lineWidth=1,p.fillRect(yt.x-Ut/2,yt.y-Yt/2,Ut,Yt),p.strokeRect(yt.x-Ut/2,yt.y-Yt/2,Ut,Yt),p.fillStyle="#1d1d1f",p.fillText("Boiler",yt.x,yt.y)}),p.restore(),a.__boilerLabs=nt.map(yt=>({x:yt.x/pt,y:yt.y/pt,unitId:yt.unitId})),a.dataset.boilerLabels=String(nt.length)}if(Te.current==="walk"&&Be.current&&!pn.current){let nt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,p.getTransform?p.getTransform().a:1):1,pt=Ws.current;if(pt==="off"){p.restore?.(),Bt();return}let yt=pt==="small",Ut=a.clientWidth||360,Yt=Be.current,ue=(yt?Math.min(100,Ut*.28):150)*nt,It=(yt?Math.min(80,Ut*.22):120)*nt,de=Ut>(a.clientHeight||0)?(Ut-64)*nt-ue:10*nt,oe=10*nt,We=v.bbox,En=(ue-16*nt)/Math.max(1,We[2]-We[0]),Ti=(It-30*nt)/Math.max(1,We[3]-We[1]),si=Math.min(En,Ti),On=Re=>de+8*nt+(Re-We[0])*si,Tn=Re=>oe+20*nt+(Re-We[1])*si;p.save(),p.fillStyle=rt?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",p.strokeStyle=rt?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",p.lineWidth=1,p.beginPath(),p.roundRect?p.roundRect(de,oe,ue,It,8):p.rect(de,oe,ue,It),p.fill(),p.stroke(),p.fillStyle=rt?"#eee":"#333",p.font=`bold ${Math.round(12*nt)}px sans-serif`,p.textBaseline="top",yt||p.fillText("You are here",de+8*nt,oe+4*nt),p.strokeStyle=rt?"#ddd":"#444",p.lineWidth=2,p.beginPath(),v.segs.forEach(Re=>{Re.isl||(p.moveTo(On(Re.a[0]),Tn(Re.a[1])),p.lineTo(On(Re.a[0]+Re.dir[0]*Re.len),Tn(Re.a[1]+Re.dir[1]*Re.len)))}),p.stroke(),p.fillStyle=rt?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",v.segs.forEach(Re=>{if(!Re.isl)return;let Wl=600;p.beginPath(),p.moveTo(On(Re.a[0]),Tn(Re.a[1])),p.lineTo(On(Re.a[0]+Re.dir[0]*Re.len),Tn(Re.a[1]+Re.dir[1]*Re.len)),p.lineTo(On(Re.a[0]+Re.dir[0]*Re.len+Re.n[0]*Wl),Tn(Re.a[1]+Re.dir[1]*Re.len+Re.n[1]*Wl)),p.lineTo(On(Re.a[0]+Re.n[0]*Wl),Tn(Re.a[1]+Re.n[1]*Wl)),p.closePath(),p.fill()});let bs=On(Yt.pos[0]),zi=Tn(Yt.pos[1]),ar=Math.cos(Yt.yaw),ca=Math.sin(Yt.yaw),Hi=nt;p.fillStyle="#d9480f",p.strokeStyle="#fff",p.lineWidth=2*Hi,p.beginPath(),p.moveTo(bs+ar*15*Hi,zi+ca*15*Hi),p.lineTo(bs-ar*8*Hi-ca*9*Hi,zi-ca*8*Hi+ar*9*Hi),p.lineTo(bs-ar*8*Hi+ca*9*Hi,zi-ca*8*Hi-ar*9*Hi),p.closePath(),p.stroke(),p.fill(),p.restore()}Bt()},Al=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,v=e.lights===!0?1:0;if(Math.abs(Pt.current-a)<.001&&Math.abs(Jt.current-v)<.001)return;let p=performance.now(),D=Pt.current,B=Jt.current;cancelAnimationFrame(Al.current);let O=F=>{let tt=Math.min(1,(F-p)/300);Pt.current=D+(a-D)*tt,Jt.current=B+(v-B)*tt,$r(),tt<1&&(Al.current=requestAnimationFrame(O))};return Al.current=requestAnimationFrame(O),()=>cancelAnimationFrame(Al.current)},[e.dress&&e.dress.led,e.lights]);let ri=()=>{Ko.current||(Ko.current=requestAnimationFrame(()=>{Ko.current=0,$r()}))};Rr.current=ri;let qs=(0,Y.useRef)(ri);qs.current=ri,(0,Y.useEffect)(()=>{let a=()=>qs.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,Y.useEffect)(()=>{let a=tp.current;if(!hn||!a){ep(0);return}let v=()=>{ep(Math.round(a.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),B=document.getElementById("open-unit-btn");Ux((D?D.getBoundingClientRect().height+4:0)+(B?B.getBoundingClientRect().height+4:0))};if(v(),typeof ResizeObserver>"u")return;let p=new ResizeObserver(v);return p.observe(a),()=>p.disconnect()},[hn,!!b,n]),(0,Y.useEffect)(()=>{let a=Ae.current;!a||Dr.current||!Gt.current||Oi.current||(js(q.current),Gt.current=so(a,jt.current,Qs(a,jt.current,re.current.w,qr(re.current.w,re.current.h)),re.current.w,qr(re.current.w,re.current.h)),ii.current={...Gt.current},ri())},[zx]),(0,Y.useEffect)(()=>{ri()},[Lr,Qt,xt,n,rt,$,bt,Et,_t,x,Qf,Hs,hn,Zn,$n,zt]),(0,Y.useEffect)(()=>{let a=$o.current;if(!a)return;let v=()=>{let B=Math.max(h?60:200,Math.round(a.clientWidth)),O=Math.max(h?60:200,Math.round(a.clientHeight));Lx(F=>F.w===B&&F.h===O?F:{w:B,h:O})};v();let p=requestAnimationFrame(v),D=null;return typeof ResizeObserver<"u"?(D=new ResizeObserver(v),D.observe(a)):window.addEventListener("resize",v),()=>{cancelAnimationFrame(p),D?D.disconnect():window.removeEventListener("resize",v)}},[Ir,bt]),(0,Y.useEffect)(()=>{let a=Z.current;if(!a)return;let v=()=>{let D=window.innerWidth>=lh;if(Me(dt=>dt===D?dt:D),bt){le(dt=>dt.w===a.clientWidth&&dt.h===a.clientHeight?dt:{w:a.clientWidth,h:a.clientHeight});return}if(h){le(dt=>dt.w===a.clientWidth&&dt.h===a.clientHeight?dt:{w:a.clientWidth,h:a.clientHeight});return}let B=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,tt=O&&getComputedStyle(O).display!=="none"&&!ha()?O.getBoundingClientRect().top:F,j=Math.round(Mn(Math.min(tt,F)-(B-window.scrollY)-(ha()?30:10),D?420:300,4e3));le(dt=>dt.w===a.clientWidth&&dt.h===j?dt:{w:a.clientWidth,h:j})};v(),window.addEventListener("resize",v);let p=null;return typeof ResizeObserver<"u"&&(p=new ResizeObserver(v),p.observe(a),a.parentElement&&p.observe(a.parentElement),!bt&&!h&&document.body&&p.observe(document.body)),()=>{window.removeEventListener("resize",v),p&&p.disconnect()}},[bt,Ir,h]),(0,Y.useEffect)(()=>()=>{Ko.current&&cancelAnimationFrame(Ko.current),Oi.current&&cancelAnimationFrame(Oi.current)},[]),(0,Y.useEffect)(()=>{if(!h)return;ri();let a=setTimeout(()=>{let v=$o.current;!Ir||!v||v.clientWidth<80||v.clientHeight<80?R&&R():ri()},700);return()=>clearTimeout(a)},[h,Ir]),(0,Y.useEffect)(()=>()=>{me&&URL.revokeObjectURL(me.url)},[me]);let Si=(a,v=700)=>{Oi.current&&cancelAnimationFrame(Oi.current);let p=Gt.current?{...Gt.current,target:[...Gt.current.target]}:a,D=performance.now(),B=O=>{let F=Gw(Mn((O-D)/v,0,1));Gt.current={target:[xl(p.target[0],a.target[0],F),xl(p.target[1],a.target[1],F),xl(p.target[2],a.target[2],F)],yaw:Vw(p.yaw,a.yaw,F),elev:xl(p.elev,a.elev,F),dist:xl(p.dist,a.dist,F)},ui.current=F<1,$r(),Oi.current=F<1?requestAnimationFrame(B):0};Oi.current=requestAnimationFrame(B)},Vx=()=>{let a=Be.current;if(a){let v=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Gt.current={target:[a.pos[0]+v[0]*1500,a.pos[1]+v[1]*1500,a.pos[2]+v[2]*1500],yaw:Math.atan2(-v[1],-v[0]),elev:Math.asin(Mn(-v[2],-1,1)),dist:1500}}Rt("orbit"),Te.current="orbit"},sr=(a,v)=>{let p=Ae.current;if(!p)return null;let D=p.units.get(a);if(!D)return null;let B=ws(D.u,jt.current.ceiling),O=jt.current.walls[D.wi],F=p.segs.find(pt=>pt.wi===D.wi);if(!F)return null;let tt=O&&Pm(O.units||[],D.u)?{...B,height:Im(jt.current.ceiling)-B.bottom}:B,{w:j,h:dt}=re.current,ht=Gi(v,j,dt),mt={...ht,oy:jn.current,focal:ht.focal*ti.current},Ht=1e9,Zt=1e9,Bt=-1e9,nt=-1e9;for(let pt of[D.u.from,D.u.from+D.u.width])for(let yt of[0,tt.depth])for(let Ut of[tt.bottom,tt.bottom+tt.height]){let Yt=to(mt,[F.a[0]+F.dir[0]*pt+F.n[0]*yt,F.a[1]+F.dir[1]*pt+F.n[1]*yt,Ut]);if(!Yt)return null;Ht=Math.min(Ht,Yt[0]),Bt=Math.max(Bt,Yt[0]),Zt=Math.min(Zt,Yt[1]),nt=Math.max(nt,Yt[1])}return[Ht,Zt,Bt,nt]},hp=(a,v)=>{let{w:p,h:D}=re.current,B=Ae.current&&Ae.current.units.get(v);if(!B)return a;let O=$h(B.u.kind),F={...a,elev:O?Math.min(a.elev,.14):a.elev},tt=D/2+jn.current,j=36,dt=D-Math.max(8,D-tt-(tt-j));for(let ht=0;ht<6;ht++){let mt=sr(v,F);if(!mt)break;let Ht=Math.max((mt[2]-mt[0])/((en?.6:.9)*p),(mt[3]-mt[1])/Math.max(60,2*Math.min(tt-j,dt-tt)*(en?2*Math.min(tt-j,dt-tt)<240?.97:.86:.98)));if(!isFinite(Ht)||Ht<=0||(F={...F,dist:Math.max(600,Math.min(a.dist*(en?3:1.05),F.dist*Ht))},Math.abs(Ht-1)<.03))break}return F},qw=a=>{for(let v of jt.current.walls){let p=(v.units||[]).find(D=>D.id===a);if(p)return $h(p.kind)}return!1},dp=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{!n&&!bi.current&&Di("")},[n]);let gh=a=>{let v=Ae.current;if(!v)return;let p=Am(v,a,jt.current);if(!p)return;let{w:D,h:B}=re.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(D,B)<500,F=O?hp(p,a.unitId):p;Jo.current=O?{id:a.unitId,f0:p}:null,er(null),S.current=!1,Te.current==="walk"&&Vx(),!bi.current&&Gt.current&&(bi.current={...Gt.current}),ps(!0),Di(Px(jt.current,a)),Dr.current=!0,Si(F)};(0,Y.useEffect)(()=>{if(!o||bi.current&&Jo.current&&Jo.current.id===o)return;let a=jt.current.walls.findIndex(p=>(p.units||[]).some(D=>D.id===o));if(a<0)return;let v=setTimeout(()=>gh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(v)},[o]);let fp=()=>{er(null),S.current=!1;let a=bi.current||ii.current;bi.current=null,ps(!1),Di(""),a&&Si(a),d&&d()},jo=()=>{bi.current=null,ps(!1),Di(""),d&&d()},Yw=()=>{let a=Ae.current;a&&Te.current!=="walk"&&(bi.current||(Dr.current=!0,er(null),S.current=!1,js(q.current),Si(so(a,jt.current,Qs(a,jt.current,re.current.w,qr(re.current.w,re.current.h)),re.current.w,qr(re.current.w,re.current.h)),600)))};At.current=a=>{let v=jt.current;if(a==="main")s(v.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:v.lightLevel})||100});else if(a==="led"){let p=!tm(v);s({dress:{...v.dress||{},led:p},lighting:{...v.lighting||{},underCab:p}})}else if(a==="pend"){let p=!jp(v);s({dress:{...v.dress||{},pendants:p},lighting:{...v.lighting||{},pendants:p}})}};let Wx=()=>{let a=Ae.current;if(!a)return;let v=null;try{v=Wm(jt.current,re.current.w,re.current.h,a)?.orbit||null}catch{v=null}v&&(Dr.current=!0,mh.current=!0,er("showroom"),S.current=!0,Si(v,600))},Xx=a=>{let v=Ae.current;v&&(Dr.current=!0,er(a),S.current=!0,Si(Em(v,jt.current,a,re.current.w,re.current.h),600))},Rl=()=>{er(null),S.current=!1,bi.current=null,ps(!1),Di("");let a=Ae.current;if(a){if(Te.current==="walk"){Be.current=Zl(a,jt.current),Yr.current=pa,$r();return}js(q.current),ii.current=so(a,jt.current,Qs(a,jt.current,re.current.w,qr(re.current.w,re.current.h)),re.current.w,qr(re.current.w,re.current.h)),Dr.current=!1,Si(ii.current)}},qx=()=>{let a=jt.current,v=Dm(a).filter(D=>Cm(D.unit.kind)&&D.unit.kind!=="filler"),p=v.find(D=>D.unit.id===rr.current)||v[0];if(!p){et("Add a base unit first, then Look under shows its legs.");return}et(""),gh({part:"legs",unitId:p.unit.id,wi:p.wi,label:""})},Un=(0,Y.useRef)(new Map),Qe=(0,Y.useRef)(null),xh=(0,Y.useRef)(null),Bi=(0,Y.useRef)(0),yh=(0,Y.useRef)({vx:0,vy:0,t:0,x:0,y:0}),xs=(0,Y.useRef)(0),Cl=a=>{let v=Ar.current.getBoundingClientRect();return{x:a.clientX-v.left,y:a.clientY-v.top}},pp=a=>{let v=Ae.current;if(!v)return a;let p=1500,D=v.bbox;return[Mn(a[0],D[0]-p,D[2]+p),Mn(a[1],D[1]-p,D[3]+p),Mn(a[2],0,jt.current.ceiling)]},Il=(a,v,p,D)=>{let B=Gi({...a,target:v},re.current.w,re.current.h),O=a.dist/(B.focal*ti.current);return pp([v[0]-B.r[0]*p*O+B.u[0]*D*O,v[1]-B.r[1]*p*O+B.u[1]*D*O,v[2]-B.r[2]*p*O+B.u[2]*D*O])},mp=(a,v,p,D,B,O)=>{let F=re.current.w,tt=re.current.h,j=Gi({...a,target:v,dist:p},F,tt),dt=B-F/2,ht=O-tt/2-jn.current,mt=(p-D)/(j.focal*ti.current);return pp([v[0]+(j.r[0]*dt-j.u[0]*ht)*mt,v[1]+(j.r[1]*dt-j.u[1]*ht)*mt,v[2]+(j.r[2]*dt-j.u[2]*ht)*mt])},Pl=()=>{let a=Gt.current;if(!a)return null;let v=Gi(a,re.current.w,re.current.h);return jn.current||ti.current<1?{...v,oy:jn.current,focal:v.focal*ti.current}:v},gp=(a,v)=>{yh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},Qe.current={x:a.x,y:a.y,t:performance.now(),moved:v,o:Gt.current?{...Gt.current}:void 0,k:Be.current?{...Be.current,pos:[...Be.current.pos]}:void 0}},Yx=()=>{let a=[...Un.current.values()];if(a.length<2)return;let v=Gt.current;Qe.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:v?v.dist:3e3,fov:Yr.current,target:v?[...v.target]:[0,0,0]}}},$x=a=>{Oi.current&&(cancelAnimationFrame(Oi.current),Oi.current=0),Bi.current&&(cancelAnimationFrame(Bi.current),Bi.current=0,ui.current=!1),Dr.current=!0,er(null),S.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let v=Cl(a);if(Un.current.set(a.pointerId,v),ui.current=!0,St.current&&(clearTimeout(St.current),St.current=0),Ft.current=!1,Un.current.size===1&&a.pointerType!=="mouse"&&(St.current=window.setTimeout(()=>{St.current=0;let p=Qe.current;p&&!p.moved&&!p.grab&&Un.current.size===1&&Kt(v.x,v.y)&&(Ft.current=!0,Qe.current=null)},550)),Un.current.size===1){gp(v,!1);let p=I&&Te.current==="orbit"&&Gt.current?Ss(Fi.current,v.x,v.y):null;if(p&&Qe.current&&(p.part==="shelf"||p.part==="divider"||p.part==="seam")&&p.unitId===n){let D=Ae.current,B=Gi(Gt.current,re.current.w,re.current.h),O=Gt.current.dist/(B.focal*ti.current),F=0;if(p.part==="shelf"||p.part==="seam")F=-O/Math.max(.35,B.u[2]);else{let j=D.units.get(p.unitId),dt=j?j.seg:null,ht=dt&&Math.hypot(dt.dx,dt.dy)||1,mt=dt?(B.r[0]*dt.dx+B.r[1]*dt.dy)/ht:0;F=Math.abs(mt)<.25?0:O/mt}let tt=I("start",p);tt!=null&&(Qe.current.grab={tag:p,v0:tt,k:F,axis:p.part==="divider"?"x":"z"},F||Q("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(Qe.current&&!Qe.current.grab&&N&&n&&Te.current==="orbit"&&Gt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ss(Fi.current,v.x,v.y),B=sr(n,Gt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&jt.current.walls.some(F=>!!F.isl&&(F.units||[]).some(tt=>tt.id===n));if(D&&(D.unitId===n||O)&&N.ok(n)){let F=jt.current.walls.flatMap(mt=>mt.units||[]).find(mt=>mt.id===n),tt=F&&(F.kind==="wall"||F.kind==="wfiller")?1800:450,j=Pl(),dt=null,ht=tt;if(j)for(let mt of[450,tt,900,1400,1800,2e3]){let Ht=ma(j,v.x,v.y,mt);if(Ht){dt=Ht,ht=mt;break}}Qe.current.mv={p0:dt||[0,0],sx:v.x,sy:v.y,on:!1,z:ht,screen:!dt}}}if(Qe.current&&!Qe.current.grab&&!Qe.current.mv&&Vt.current.on&&Te.current==="orbit"&&Gt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ss(Fi.current,v.x,v.y),B=D&&D.part==="person"&&D.unitId?Vt.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(B){let O=Pl(),F=B.h*.5,tt=O?ma(O,v.x,v.y,F):null;tt&&(Qe.current.fig={id:B.id,p0:tt,x0:B.x,y0:B.y,z:F,sx:v.x,sy:v.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&Qe.current&&(Qe.current.pan=!0)}else Yx()},xp=(0,Y.useRef)(0),Zx=a=>{if(!Un.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-xp.current<16)return;xp.current=O}let v=Cl(a);St.current&&Qe.current&&Qe.current.moved&&(clearTimeout(St.current),St.current=0),Un.current.set(a.pointerId,v);let p=Qe.current;if(!p)return;if(Un.current.size>=2&&p.pinch){let O=[...Un.current.values()],F=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,tt=F/p.pinch.d;if(Te.current==="orbit"&&Gt.current){let j=Ae.current,dt=Gt.current,ht=Mn(p.pinch.dist/tt,350,j.radius*6+4e3),mt=mp(dt,p.pinch.target,p.pinch.dist,ht,p.pinch.mx,p.pinch.my);dt.dist=ht;let Ht=(O[0].x+O[1].x)/2-p.pinch.mx,Zt=(O[0].y+O[1].y)/2-p.pinch.my;dt.target=Il(dt,mt,Ht,Zt)}else if(Be.current&&Ae.current){let j=p.pinch.last??p.pinch.d;dh.current(Be.current,Ae.current,(F-j)*6),p.pinch.last=F,Yr.current=pa}ri();return}let D=v.x-p.x,B=v.y-p.y;if(p.fig){if(!p.fig.on&&Math.hypot(v.x-p.fig.sx,v.y-p.fig.sy)<6)return;p.fig.on=!0,p.moved=!0,a.preventDefault&&a.preventDefault();let O=Pl(),F=O?ma(O,v.x,v.y,p.fig.z):null,tt=Ae.current;if(F&&tt){let j=Math.round(p.fig.x0+(F[0]-p.fig.p0[0])),dt=Math.round(p.fig.y0-(F[1]-p.fig.p0[1]));if(hm(tt,j,dt,e.ceiling,150)){let ht=Vt.current;Vt.current={...ht,figs:ht.figs.map(mt=>mt.id===p.fig.id?{...mt,x:j,y:dt}:mt)},xe(Vt.current)}}return}if(p.mv&&N){if(!p.mv.on&&Math.hypot(v.x-p.mv.sx,v.y-p.mv.sy)<6)return;p.mv.on=!0,p.moved=!0,a.preventDefault&&a.preventDefault();let O=Pl(),F=null;if(p.mv.screen||!O){let tt=rr.current,j=Ae.current,dt=tt&&j?j.units.get(tt):void 0,ht=dt&&j?j.segs.find(mt=>mt.wi===dt.wi):void 0;if(O&&ht&&dt){let mt=dt.u.from+dt.u.width/2,Ht=ws(dt.u,jt.current.ceiling),Zt=Ht.bottom+Ht.height/2,Bt=to(O,[ht.a[0]+ht.dir[0]*mt,ht.a[1]+ht.dir[1]*mt,Zt]),nt=to(O,[ht.a[0]+ht.dir[0]*(mt+100),ht.a[1]+ht.dir[1]*(mt+100),Zt]);if(Bt&&nt){let pt=nt[0]-Bt[0],yt=nt[1]-Bt[1],Ut=Math.hypot(pt,yt)||1,Yt=((v.x-p.mv.sx)*pt+(v.y-p.mv.sy)*yt)/Ut*(100/Ut);F=N.move(ht.dir[0]*Yt,-ht.dir[1]*Yt)}}}else{let tt=ma(O,v.x,v.y,p.mv.z||450);tt&&(F=N.move(tt[0]-p.mv.p0[0],-(tt[1]-p.mv.p0[1])))}F!==null&&Q(F),ri();return}if(p.grab){if(!p.moved&&Math.hypot(D,B)>4&&(p.moved=!0),!p.moved||!p.grab.k||!I)return;let O=p.grab.v0+(p.grab.axis==="z"?B:D)*p.grab.k,F=I("move",p.grab.tag,O);F!=null&&Q(p.grab.tag.part==="seam"?se(p.grab.tag,F):`${p.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(F)} mm${p.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!p.moved&&Math.hypot(D,B)>8&&(p.moved=!0),!!p.moved){if(ui.current=!0,p.pan&&Te.current==="orbit"&&Gt.current&&p.o)Gt.current.target=Il(Gt.current,p.o.target,D,B);else if(Te.current==="orbit"&&Gt.current&&p.o){Gt.current.yaw=p.o.yaw-D*Rx,Gt.current.elev=Mn(p.o.elev+B*Cx,Ix,Gf),Np();let O=performance.now(),F=yh.current;if(F.t&&O-F.t>0){let tt=O-F.t;F.vx=F.vx*.5+(v.x-F.x)/tt*.5,F.vy=F.vy*.5+(v.y-F.y)/tt*.5}F.t=O,F.x=v.x,F.y=v.y}else Be.current&&p.k&&(Be.current.yaw=p.k.yaw+D*.005,Be.current.pitch=Mn(p.k.pitch+B*.004,-1.1,1.1));ri()}},Jx=(a,v)=>{rp.current=[a,v];let p=Ss(Fi.current,a,v);if(p&&p.part==="person")return;if(p&&p.part==="switch"){At.current(p.label.replace("sw:",""));return}if(p&&p.unitId&&p.part==="front"&&p.front!==void 0){let O=jt.current.walls.flatMap(F=>F.units||[]).find(F=>F.id===p.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let ht of Object.keys(mn.current)){if(mn.current[ht].to===0||ht===O.id+"#s"+p.front)continue;let mt=rp.current;if(!mt)break;let Ht=(Ar.current?.__hits||[]).filter(Bt=>Bt.tag&&Bt.tag.unitId===ht.slice(0,ht.lastIndexOf("#s"))&&Bt.tag.part==="front"&&"#s"+Bt.tag.front===ht.slice(ht.lastIndexOf("#s"))&&Bt.pts.length>=3),Zt=Bt=>{let nt=!1;for(let pt=0,yt=Bt.length-1;pt<Bt.length;yt=pt++){let[Ut,Yt]=Bt[pt],[ue,It]=Bt[yt];Yt>mt[1]!=It>mt[1]&&mt[0]<(ue-Ut)*(mt[1]-Yt)/(It-Yt)+Ut&&(nt=!nt)}return nt};if(Ht.some(Bt=>Zt(Bt.pts))){mn.current[ht]={from:ir(mn.current[ht],1),to:0,t0:gs(),ms:900},Qo(),r(p.wi,p.unitId);return}}let F=O.id+"#s"+p.front,tt=ir(mn.current[F],0),j=mn.current[F]?mn.current[F].to:0,dt=0;if(j===0)dt=1;else if(j>0){let ht=fh().find(mt=>mt.firstId===O.id);if(ht){let mt=fm(ht.a0,ht.a1,ht.nP),Ht=Number(p.front),Zt=-pm(mt,Ht);mm(mt,Ht,Zt,ht.a0,ht.a1)!==0&&(dt=-1)}}mn.current[F]={from:tt,to:dt,t0:gs(),ms:900},Qo(),r(p.wi,p.unitId);return}}if(p&&p.unitId){let O=Ae.current&&Ae.current.units.get(p.unitId);O&&O.u.kind==="hob"&&wt(F=>F.includes(p.unitId)?F.filter(tt=>tt!==p.unitId):[...F,p.unitId])}if(p&&p.part==="wall"&&p.wi!==void 0&&p.wi>=0&&jt.current.walls[p.wi]?.isl){let O=jt.current.walls.map((F,tt)=>[F,tt]).filter(([F])=>!!F.isl&&(F.units||[]).length);if(O.length){let[F,tt]=O.find(([,j])=>j===p.wi)||O[0];dp.current=!0,r(tt,F.units[0].id,void 0);return}}if(!p||p.part==="wall"){if(rr.current&&!g&&Te.current==="orbit"){jo();return}zt||Ue("peek");return}let D=p.wi!==void 0&&p.wi>=0&&!!(jt.current.walls[p.wi]&&jt.current.walls[p.wi].isl);if(p.unitId&&r(p.wi,p.unitId,p.part==="front"?p.front:void 0),dp.current=D,D)return;if(!p.unitId){gh(p);return}if(Dr.current=!0,Di(Px(jt.current,p)),!(typeof window<"u"&&window.innerWidth<lh)){let O=p.unitId;setTimeout(()=>Kx(O),420)}},Kx=a=>{let v=Gt.current;if(!v||Te.current!=="orbit"||Oi.current)return;let p=sr(a,v);if(!p)return;let{w:D}=re.current,B=re.current.h/2+jn.current,O=40,F=2*B-12;try{let Ht=document.getElementById("unit-pop"),Zt=Ar.current;if(Ht&&Zt){let Bt=Ht.getBoundingClientRect().top-Zt.getBoundingClientRect().top-8;Bt>O+40&&(F=Math.min(F,Bt))}}catch{}let tt=(p[0]+p[2])/2,j=(p[1]+p[3])/2;if(!(p[2]<12||p[0]>D-12||p[3]<O||p[1]>F||tt<.1*D||tt>.9*D||p[3]>F+4||p[1]<O-4&&p[3]-p[1]<F-O))return;if(p[3]>F&&p[1]-(p[3]-F)>=O&&p[2]>=12&&p[0]<=D-12&&tt>=.1*D&&tt<=.9*D){Si({...v,target:Il(v,v.target,0,F-p[3])},450);return}let ht=D/2-tt,mt=Math.min(Math.max(B-j,-.5*(F-O)),.5*(F-O));Si({...v,target:Il(v,v.target,ht,mt)},450)},Qx=()=>{if(Te.current==="walk"&&Be.current&&Ae.current){let p=Be.current,D=p.pos[0]+Math.cos(p.yaw)*900,B=p.pos[1]+Math.sin(p.yaw)*900;Yh(Ae.current,jt.current,D,B)&&(Be.current={...p,pos:[D,B,p.pos[2]]},$r());return}let a=Gt.current,v=ii.current;!a||!v||Si({...a,dist:a.dist<v.dist*.3?v.dist:a.dist*.5},350)},jx=(a,v)=>{Bi.current&&cancelAnimationFrame(Bi.current);let p=Math.max(-2.5,Math.min(2.5,a)),D=Math.max(-2.5,Math.min(2.5,v)),B=performance.now();ui.current=!0;let O=F=>{let tt=Gt.current,j=Math.min(40,F-B);if(B=F,!tt||Te.current!=="orbit"){Bi.current=0,ui.current=!1;return}tt.yaw-=p*j*Rx,tt.elev=Mn(tt.elev+D*j*Cx,Ix,Gf),Np();let dt=Math.exp(-j/260);if(p*=dt,D*=dt,$r(),Math.hypot(p,D)<.02){Bi.current=0,ui.current=!1,ri();return}Bi.current=requestAnimationFrame(O)};Bi.current=requestAnimationFrame(O)},yp=a=>{if(St.current&&(clearTimeout(St.current),St.current=0),Ft.current){Ft.current=!1,Un.current.delete(a.pointerId),Qe.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&Qe.current&&!Qe.current.moved&&Un.current.size===1){let F=Cl(a);Un.current.delete(a.pointerId),Qe.current=null,Kt(F.x,F.y);return}let v=Un.current.size;Un.current.delete(a.pointerId),Un.current.size===0&&ui.current&&(ui.current=!1,ri());let p=Qe.current;if(v>=2){let F=[...Un.current.values()];F.length===1?gp(F[0],!0):Qe.current=null;return}if(Qe.current=null,p&&p.fig&&p.fig.on){Wh(Vt.current);return}if(p&&p.mv&&p.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>Q(""),1500);return}if(p&&!p.grab&&p.moved&&!p.pan&&!p.pinch&&v===1&&Te.current==="orbit"&&Gt.current&&a.type!=="pointercancel"){let F=yh.current;performance.now()-F.t<90&&Math.hypot(F.vx,F.vy)>.25&&jx(F.vx,F.vy)}if(p&&p.grab&&I){I("end",p.grab.tag),setTimeout(()=>Q(""),1200),!p.moved&&a.type!=="pointercancel"&&I("pick",p.grab.tag);return}if(!p||p.pan||p.moved||performance.now()-p.t>450||a.type==="pointercancel")return;let D=Cl(a),B=performance.now(),O=xh.current;if(O&&B-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){xh.current=null,xs.current&&(clearTimeout(xs.current),xs.current=0),Qx();return}xh.current={x:D.x,y:D.y,t:B},xs.current&&clearTimeout(xs.current),xs.current=window.setTimeout(()=>{xs.current=0,Jx(D.x,D.y)},260)};(0,Y.useEffect)(()=>{let a=Ar.current;if(!a)return;let v=p=>{if(p.preventDefault(),Te.current==="orbit"&&Gt.current){let D=Gt.current,B=a.getBoundingClientRect(),O=Mn(D.dist*Math.exp(p.deltaY*.0012),350,4e4);D.target=mp(D,D.target,D.dist,O,p.clientX-B.left,p.clientY-B.top),D.dist=O}else Be.current&&Ae.current&&(dh.current(Be.current,Ae.current,-p.deltaY*2.5),Yr.current=pa);qs.current()};return a.addEventListener("wheel",v,{passive:!1}),()=>a.removeEventListener("wheel",v)},[Ir]),(0,Y.useEffect)(()=>{let a=Ar.current;if(!a)return;let v=p=>{p.cancelable&&p.preventDefault()};return a.addEventListener("touchmove",v,{passive:!1}),a.addEventListener("gesturestart",v,{passive:!1}),a.addEventListener("gesturechange",v,{passive:!1}),()=>{a.removeEventListener("touchmove",v),a.removeEventListener("gesturestart",v),a.removeEventListener("gesturechange",v)}},[Ir]),(0,Y.useEffect)(()=>()=>{Bi.current&&cancelAnimationFrame(Bi.current)},[]);let Ll=(0,Y.useRef)(0);dh.current=(a,v,p)=>Dl(a,v,p);let Dl=(a,v,p)=>{let D=(O,F)=>Yh(v,jt.current,O,F),B=!D(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let F=p*O,tt=[[Math.cos(a.yaw)*F,Math.sin(a.yaw)*F],[Math.cos(a.yaw)*F,0],[0,Math.sin(a.yaw)*F],...[.5,-.5,1,-1].map(j=>[Math.cos(a.yaw+j)*F*.8,Math.sin(a.yaw+j)*F*.8])];for(let j=0;j<tt.length;j++){let[dt,ht]=tt[j];if(Math.abs(dt)+Math.abs(ht)<.01)continue;let mt=a.pos[0]+dt,Ht=a.pos[1]+ht;if(D(mt,Ht)||B&&!D(a.pos[0],a.pos[1])&&Math.hypot(dt,ht)>0){if(j>0&&j<=2&&p>0){let Bt=Math.atan2(ht,dt)-a.yaw;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),a.yaw+=Bt*.5}return a.pos=[mt,Ht,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let F=p*.6,tt=Math.cos(a.yaw+O)*F,j=Math.sin(a.yaw+O)*F;if(D(a.pos[0]+tt,a.pos[1]+j))return a.pos=[a.pos[0]+tt,a.pos[1]+j,a.pos[2]],a.yaw+=O*.5,!0}return!1},ty=()=>{if(Ll.current)return;let a=performance.now(),v=p=>{let D=Math.min(.05,(p-a)/1e3);a=p;let B=Be.current,O=Ae.current;if(!B||!O||Cr.current.size===0){Ll.current=0;return}Cr.current.has("left")&&(B.yaw+=1.5*D),Cr.current.has("right")&&(B.yaw-=1.5*D);let F=(Cr.current.has("fwd")?1:0)-(Cr.current.has("back")?1:0);F&&Dl(B,O,1e3*D*F),$r(),Ll.current=requestAnimationFrame(v)};Ll.current=requestAnimationFrame(v)},ta=(a,v)=>{if(v){let p=Be.current;p&&Ae.current&&Te.current==="walk"&&!Cr.current.has(a)&&(a==="left"?p.yaw+=.2:a==="right"?p.yaw-=.2:a==="fwd"?Dl(p,Ae.current,250):a==="back"&&Dl(p,Ae.current,-380),$r()),Cr.current.add(a),ty()}else Cr.current.delete(a)},Nl=(a,v)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!D||Te.current!=="walk"||(a.preventDefault(),ta(D,v))},_h=(0,Y.useRef)(Nl);_h.current=Nl,(0,Y.useEffect)(()=>{if(xt!=="walk")return;let a=D=>{let B=D.target;return!!B&&(B.tagName==="INPUT"||B.tagName==="TEXTAREA"||B.tagName==="SELECT"||B.isContentEditable||B.tagName==="CANVAS")},v=D=>{a(D)||_h.current(D,!0)},p=D=>{a(D)||_h.current(D,!1)};return window.addEventListener("keydown",v),window.addEventListener("keyup",p),()=>{window.removeEventListener("keydown",v),window.removeEventListener("keyup",p),Cr.current.clear()}},[xt]);let ey=a=>{a!==xt&&(Di(""),ps(!1),bi.current=null,a==="walk"&&Ae.current&&!Be.current&&(Be.current=Zl(Ae.current,jt.current)),Rt(a))},$w=()=>{!Lr||!Gt.current||($e(!0),setTimeout(()=>{try{let B=document.createElement("canvas");B.width=2400,B.height=1630;let O=B.getContext("2d"),F=fa(e,{legs:K,lights:V,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:Mt}),tt=xt==="orbit"?Gi(Gt.current,2400,1500):$l(Be.current,2400,1500,Yr.current),j={contactAlways:!0,shadows:He.current/100,cutaway:xt==="orbit",nice:!0,render:!0,selected:null,accent:Bn.copperBtn,dark:!1,lights:V,level:$/100,scale:2},dt=!1;if(Ui.current&&!pn.current)try{let mt=Ui.current.capture(F,tt,j,2400,1500);O.drawImage(mt,0,0,2400,1500),Ms(O,F,tt,{...j,glOverlay:!0,glKeep:!0}),dt=!0,requestAnimationFrame(()=>Rr.current&&Rr.current())}catch{dt=!1}dt||Ms(O,F,tt,j),window.__millcutPicGl=dt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let ht=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(ht,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${eo(e.finishes,"fronts")} \xB7 Worktop: ${eo(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${eo(e.finishes,"splashback")}`:""} \xB7 ${K?"Legs":"Plinth"}${V?` \xB7 Lights ${$}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=Bn.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),B.toBlob(mt=>{if($e(!1),!mt){et("Sorry, this phone couldn't make the picture.");return}let Ht=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";$t({url:URL.createObjectURL(mt),blob:mt,name:`millcut-${Ht}.png`}),window.__millcutPic={blob:mt,name:`millcut-${Ht}.png`},et("")},"image/png")}catch{$e(!1),et("Sorry, this phone couldn't make the picture.")}},30))},ea=()=>{let a=Ar.current;if(!a||!Lr||!Gt.current||Ge)return;let p=Math.max(200,a.clientWidth||Qt.w),D=Math.max(150,a.clientHeight||Qt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,F=Math.min(2,O/Math.max(p,D)),tt=Math.round(p*F),j=Math.round(D*F),dt=xt==="orbit"?Gi({...Gt.current},tt,j):$l({...Be.current},tt,j,Yr.current),ht={legs:K,lights:V,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:Mt},mt=++Nn.current,Ht=jm(e,rd(K,V,Mt));un.current={cam:dt,W:tt,H:j,opts:ht,dopts:{contactAlways:!0,shadows:He.current/100,cutaway:xt==="orbit",nice:!0,render:!0,selected:null,accent:Bn.copperBtn,dark:!1,lights:V,level:$/100,scale:F},extra:rd(K,V,Mt)},wr(!0),et("");let Zt=()=>{Nn.current===mt&&(wr(!1),et("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Nn.current!==mt)return;let Bt;try{Bt=fa(e,ht)}catch{Zt();return}setTimeout(()=>{if(Nn.current===mt)try{let nt=document.createElement("canvas");nt.width=tt,nt.height=j;let pt=nt.getContext("2d");if(!pt){Zt();return}let yt={contactAlways:!0,shadows:He.current/100,cutaway:xt==="orbit",nice:!0,render:!0,selected:null,accent:Bn.copperBtn,dark:!1,lights:V,level:$/100,scale:F},Ut=!1;if(Ui.current&&!pn.current)try{let Yt=Ui.current.capture(Bt,dt,yt,tt,j);pt.drawImage(Yt,0,0,tt,j),Ms(pt,Bt,dt,{...yt,glOverlay:!0,glKeep:!0}),Ut=!0,requestAnimationFrame(()=>Rr.current&&Rr.current())}catch{Ut=!1}Ut||Ms(pt,Bt,dt,yt),window.__millcutPicGl=Ut,setTimeout(()=>{Nn.current===mt&&nt.toBlob(Yt=>{if(Nn.current!==mt)return;if(!Yt){Zt();return}let ue=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Oe(It=>(It&&URL.revokeObjectURL(It.url),{url:URL.createObjectURL(Yt),blob:Yt,name:`millcut-render-${ue}.png`,w:tt,h:j,hash:Ht})),wr(!1)},"image/png")},0)}catch{Zt()}},20)},20))},Ul=(0,Y.useRef)([]);Ul.current=Le;let na=()=>{Ul.current.forEach(a=>URL.revokeObjectURL(a.url)),Ul.current=[],sn([]),Se(null)},ny=()=>{Ie&&(Ul.current.forEach(a=>{a.url!==Ie.url&&URL.revokeObjectURL(a.url)}),sn([Ie]),Er(!0))},iy=a=>new Promise((v,p)=>{let D=un.current;if(!D){p(new Error("no render"));return}try{let B=a==="open"?Km(e):e,O=fa(B,{...D.opts,openId:null,openFronts:[]}),F=document.createElement("canvas");F.width=D.W,F.height=D.H;let tt=F.getContext("2d");if(!tt){p(new Error("no canvas"));return}let j=Ms(tt,O,D.cam,D.dopts)||[],dt=new Set;j.forEach(mt=>{let Ht=mt.tag&&mt.tag.unitId;Ht&&!dt.has(Ht)&&mt.pts.some(([Zt,Bt])=>Zt>=0&&Zt<=D.W&&Bt>=0&&Bt<=D.H)&&dt.add(Ht)});let ht={};(O.appFaces||[]).forEach(mt=>{dt.has(mt.unitId)&&(ht[mt.kind]=(ht[mt.kind]||0)+1)}),F.toBlob(mt=>mt?v({blob:mt,inFrame:[...dt],drawn:ht}):p(new Error("blob")),"image/png")}catch(B){p(B)}}),Fl=async a=>{let v=[];for(let p of a.images)try{v.push(p.dataUri?ag(p.dataUri):await(await fetch(p.url)).blob())}catch{}return v},_p=async a=>{if(!ge||Ve)return;ni(""),ei("");let v=jl();if(!v){ni(ig);return}if(typeof navigator<"u"&&navigator.onLine===!1){ni(rg);return}let p=un.current;if(!p||sd(ge.hash,e,p.extra)){ni(tg);return}let D=Ot,B=nd(D).calls;if(a!==!0){let tt=ng(B);if(tt){ei(tt);return}}Yn(!0);let O=!!p.opts.lights,F=async(tt,j,dt)=>{let ht=await og(tt),mt=await sg({job:e,image:ht,key:v,prompt:j,n:dt});return mt.ok&&tc()&&eg(1),mt};try{let tt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",j=Zt=>/png/.test(Zt.type)?"png":"jpg",dt=[],ht={mode:D,prompts:[],drawn:[],named:[]},mt=async(Zt,Bt)=>{let nt=await iy(Zt),pt=id(e,{mode:Zt,lights:O,inFrame:nt.inFrame});return ht.prompts.push(pt),ht.drawn.push(nt.drawn),ht.named.push(Qm(e,Zt,nt.inFrame).byKind),{cap:nt,prompt:pt,r:await F(nt.blob,pt,Bt)}};if(D==="closed"||D==="open"){let{r:Zt}=await mt(D);if(!Zt.ok){ni(Zt.msg);return}dt=(await Fl(Zt)).map(Bt=>({blob:Bt}))}else{let Zt=D==="compare"?1:void 0,[Bt,nt]=await Promise.all([mt("closed",Zt),mt("open",Zt)]),pt=[Bt.r,nt.r].find(Ut=>!Ut.ok),yt=null;if(D==="compare"){let Ut=await cg(Bt.cap.blob,nt.cap.blob),Yt=id(e,{mode:"side",lights:O,inFrame:Bt.cap.inFrame,inFrameOpen:nt.cap.inFrame});ht.prompts.push(Yt);let ue=await F(Ut,Yt,1);if(ue.ok){let It=await Fl(ue);It[0]&&(yt=await ug(It[0]))}else if(!pt){ni(ue.msg);return}}if(pt&&!yt){ni(pt.msg);return}if(!pt){let Ut=await Fl(Bt.r),Yt=await Fl(nt.r);for(let ue=0;ue<Math.min(Ut.length,Yt.length);ue++)dt.push({blob:await lg(Ut[ue],Yt[ue]),label:D==="compare"?"Two renders joined":void 0})}yt&&dt.unshift({blob:yt,label:"One render, both halves"}),pt&&ni("Only the one-render picture came back: "+pt.msg)}window.__millcutAiLast=ht;let Ht=dt.map((Zt,Bt)=>({url:URL.createObjectURL(Zt.blob),blob:Zt.blob,label:Zt.label,name:`millcut-ai-render-${tt}${D==="closed"?"":"-"+D}${dt.length>1?"-"+(Bt+1):""}.${j(Zt.blob)}`}));if(!Ht.length){ni("Couldn't make the AI picture. Try again.");return}na(),Er(!1),sn(Ht),Se(Ht[0])}catch{ni("Couldn't make the AI picture. Try again.")}finally{Yn(!1)}},ry=()=>{na(),Er(!1),ni(""),ei(""),ea()},sy=()=>{Er(!1),na(),Yn(!1),ni(""),Nn.current++,wr(!1),Oe(a=>(a&&URL.revokeObjectURL(a.url),null))},Ol=typeof navigator<"u"?navigator:{},Zw=(()=>{if(!me||!Ol.canShare||typeof File>"u")return!1;try{return Ol.canShare({files:[new File([me.blob],me.name,{type:"image/png"})]})}catch{return!1}})(),vp=a=>{a&&Vm(a.blob,a.name,"Kitchen design")},bp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Qh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[Mp,Sp]=(0,Y.useState)(!1),[vh,oy]=(0,Y.useState)(!0),[bh,ay]=(0,Y.useState)(!1),ly=async()=>{if(!ge)return;let a=[...vh?cd(e.finishes):[],...bh?["Coating: "+Zh(e.finishes,e.walls.flatMap(v=>v.units||[]))]:[]];try{let v=a.length?await mg(ge.blob,a):ge.blob,p=ge.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:p,supplier:!0,labels:a,blob:v}],Qh(p,v,v.type||"image/png"),Sp(!1)}catch{et("Sorry, this phone couldn't make the supplier picture.")}},Jw=()=>vp(me),Kw=()=>bp(me),ki=!!Ie&&!_i,cy=(()=>{let a=Ie||ge;if(ki)return!1;if(a&&Gm())return!0;if(!a||!Ol.canShare||typeof File>"u")return!1;try{return Ol.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,Y.useEffect)(()=>{if(zt||Pe!=="half"){Ln&&ze(!1);return}let a=document.getElementById("three-body"),v=()=>{let D=document.getElementById("three-body"),B=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;ze(O=>O===B?O:B)};v();let p=setTimeout(v,300);return a&&a.addEventListener("scroll",v,{passive:!0}),()=>{clearTimeout(p),a&&a.removeEventListener("scroll",v)}}),(0,Y.useEffect)(()=>{if(!ge)return;let a=()=>{let p=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!p||!D)return;let B=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,F=document.getElementById("tab-bar"),tt=F&&getComputedStyle(F).display!=="none"?F.getBoundingClientRect():null,j=tt&&tt.top>O/2?Math.min(O,tt.top):O,dt=Math.max(0,-B.top),ht=Math.round(Math.min(B.bottom,j)-Math.max(0,B.top));ht>=200&&Math.round(B.height)-ht>1?(p.style.bottom="auto",p.style.top=dt+"px",p.style.height=ht+"px"):(p.style.bottom="0px",p.style.top="0px",p.style.height="")};a();let v=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(v),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[ge,Ie]),!Ir||!Lr)return(0,A.jsx)("div",{style:{color:w.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let uy={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},gn=44,[Nr,Bl]=(0,Y.useState)(!1),[kl,wp]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{wp(!1)},[n,bt]);let[Mh,hy]=(0,Y.useState)(70);(0,Y.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),v=a&&a.parentElement?a.parentElement.offsetWidth:0,p=a?a.offsetWidth:0,D=v&&p>v*.5?0:p;Math.abs(D-Mh)>1&&hy(D)});let Ze=!zt&&!h&&Qt.w>=280,Fn={width:52,height:52,borderRadius:26,border:"none",background:rt?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:w.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},zl=(a,v,p)=>(0,A.jsx)("button",{type:"button","aria-label":p,style:{...Fn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),ta(a,!0)},onPointerUp:()=>ta(a,!1),onPointerLeave:()=>ta(a,!1),onPointerCancel:()=>ta(a,!1),children:v}),Qw=e.walls.some(a=>(a.units||[]).length>0),Ep={width:44,height:44,borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Sh=a=>s({lights:!0,lightLevel:Mn(Math.round(a),0,100)}),dy=(0,A.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,A.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:Ep,onClick:()=>Sh($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,A.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>Sh(+a.target.value),style:{width:110,height:44,accentColor:Bn.copperBtn,touchAction:"pan-y",margin:0}}),(0,A.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:Ep,onClick:()=>Sh(Math.floor($/10)*10+10),children:"+"})]}),wh=typeof window<"u"&&window.innerHeight<700,ys=typeof window<"u"&&window.innerHeight<500,Eh=()=>{c&&c(),Dr.current=!0},Th=(0,Y.useRef)(null),[Ys,fy]=(0,Y.useState)(44),Hl=(0,Y.useRef)(null),[Tp,Ap]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=Hl.current;if(!a){Ap(!1);return}let v=0,p=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Ap(F=>F===O?F:O)};p();let D=()=>{cancelAnimationFrame(v),v=requestAnimationFrame(p)};a.addEventListener("scroll",D,{passive:!0});let B=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(B){B.observe(a);for(let O of Array.from(a.children))B.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(v),a.removeEventListener("scroll",D),B&&B.disconnect(),window.removeEventListener("resize",D)}}),(0,Y.useEffect)(()=>{if(!xn)return;let a=Th.current;if(!a)return;let v=0,p=()=>{let B=Math.round(a.getBoundingClientRect().height);B>0&&fy(O=>Math.abs(O-B)>1?B:O)};p();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(p)}):null;return D&&D.observe(a),window.addEventListener("resize",p),()=>{cancelAnimationFrame(v),D&&D.disconnect(),window.removeEventListener("resize",p)}});let nn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:w.font.family},Rp=e.walls.flatMap((a,v)=>(a.openings||[]).filter(p=>p.kind==="door").map(p=>({o:p,wi:v}))).map((a,v)=>({...a,n:v+1})),Ah=(a,v)=>s({walls:e.walls.map(p=>({...p,openings:(p.openings||[]).map(D=>D.id===a?{...D,...v}:D)}))}),Cp=(a,v)=>s({finishes:{...e.finishes||cr,[a]:v}}),[Rh,Ip]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(zt){Ip(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),F=O&&O.parentElement;if(!F)return;let tt=F.getBoundingClientRect().top,j=0;for(let ht of["tab-tip","top-bar"]){let mt=document.getElementById(ht);if(!mt)continue;let Ht=mt.getBoundingClientRect();Ht.height>0&&Ht.bottom>tt&&Ht.top<tt+120&&(j=Math.max(j,Ht.bottom))}let dt=Math.max(0,Math.round(j-tt));Ip(ht=>Math.abs(ht-dt)>1?dt:ht)};a();let v=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let p=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(p),p=requestAnimationFrame(a)}):null,B=document.getElementById("tab-tip");return D&&B&&D.observe(B),()=>{cancelAnimationFrame(p),clearTimeout(v),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),D&&D.disconnect()}});let _s={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:w.fill.secondary,color:w.text.primary,fontSize:16,fontWeight:600,fontFamily:w.font.family,cursor:"pointer"},on=a=>({..._s,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${w.text.accent}`:"2px solid transparent",background:a?w.fill.accentSubtle:w.fill.secondary}),or={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Ch=zt&&!h&&xt==="orbit",py=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),xn=Ch&&(Qt.h>=480||py),wi=xn&&Qt.w>0&&Qt.w<760&&Qt.h<480,Ei=xn&&(typeof window>"u"||window.innerWidth>=lh),[$s,Pp]=(0,Y.useState)(0),[vs,Zr]=(0,Y.useState)(!1),[Lp,my]=(0,Y.useState)(0),Ih=(0,Y.useRef)({}),Ph=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{if(!Ei)return;let a=[],v=()=>Ph.current?.(),p=()=>{a.forEach(B=>window.clearTimeout(B)),a=[0,100,300,700,1500].map(B=>window.setTimeout(v,B))};p(),window.addEventListener("resize",p),window.addEventListener("load",p),document.addEventListener("transitionend",v),document.fonts?.addEventListener?.("loadingdone",v);let D=window.setInterval(()=>{document.hidden||v()},500);return()=>{a.forEach(B=>window.clearTimeout(B)),window.clearInterval(D),window.removeEventListener("resize",p),window.removeEventListener("load",p),document.removeEventListener("transitionend",v),document.fonts?.removeEventListener?.("loadingdone",v)}},[Ei]),(0,Y.useLayoutEffect)(()=>{let a=Th.current,v=Hl.current;if(Ph.current=null,!Ei||!a||!v){$s!==0&&Pp(0),vs&&Zr(!1);return}let p=()=>{let F=a.offsetParent;if(!F)return;let tt=F.getBoundingClientRect(),j=a.getBoundingClientRect();if(!tt.width)return;let dt=tt.left+F.clientLeft+F.clientWidth-10;for(let It of["view3d-full-btn","back-btn"]){let de=F.querySelector("#"+It);if(!de)continue;let oe=de.getBoundingClientRect();oe.width>0&&oe.height>0&&oe.left>j.left+100&&oe.top<j.top+44&&oe.bottom>j.top&&(dt=Math.min(dt,oe.left-8))}let ht=Math.max(1,Math.floor(dt-j.left)),mt=Array.from(v.querySelectorAll("button"));for(let It of mt){let de=It.getBoundingClientRect().width;It.id&&de>0&&(!It.closest("#pin-more-menu")||!Ih.current[It.id])&&(Ih.current[It.id]=de)}let Ht=It=>Ih.current[It]||0,Zt=mt.filter(It=>It.id!=="pin-more-btn"),Bt=It=>It.id==="make-picture-btn"||It.id==="pin-lights",nt=Zt.filter(Bt),pt=Zt.filter(It=>!Bt(It)),yt=wi?6:8,Ut=(It,de,oe=nt)=>{let We=oe.reduce((si,On)=>si+Ht(On.id),0)+Math.max(0,oe.length-1)*yt,En=It.length+(de?1:0),Ti=wi?6:4;return We+(En?6:0)+It.reduce((si,On)=>si+Ht(On.id),0)+(de?Ht("pin-more-btn")||88:0)+Math.max(0,En-1)*Ti},Yt=Ut(pt,!1),ue=0;if(Yt>ht+.5)for(ue=1;ue<=1+Xf.length;ue++){let It=gl(ue);if(Ut(pt.filter(de=>!It.includes(de.id)),!0,nt.filter(de=>!It.includes(de.id)))<=ht+.5||ue===1+Xf.length)break}v.scrollLeft=0,my(It=>It===ht?It:ht),Pp(It=>It===ue?It:ue),ue===0&&Zr(It=>It&&!1)};p(),Ph.current=p;let D=0,B=()=>{cancelAnimationFrame(D),D=requestAnimationFrame(p)},O=typeof ResizeObserver<"u"?new ResizeObserver(B):null;if(O){a.offsetParent&&O.observe(a.offsetParent),O.observe(v);for(let tt of Array.from(v.querySelectorAll("button")))O.observe(tt);let F=a.parentElement?.querySelector("#view3d-full-btn");F&&O.observe(F)}return window.addEventListener("resize",B),()=>{cancelAnimationFrame(D),O&&O.disconnect(),window.removeEventListener("resize",B)}}),(0,Y.useEffect)(()=>{if(!vs)return;let a=p=>{let D=document.getElementById("pin-more-wrap");D&&!D.contains(p.target)&&Zr(!1)},v=p=>{p.key==="Escape"&&(p.preventDefault(),p.stopPropagation(),Zr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",v,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",v,!0)}},[vs]);let Jr=!zt&&!h&&!bt&&Ze&&typeof window<"u"&&window.innerHeight>=window.innerWidth;q.current=xn&&!wi?10+Ys+12:0,Tm(xn?wi?56:62:0),wi&&!ci&&(jn.current=14),(0,Y.useEffect)(()=>{let a=Gt.current,v=ii.current;if(!a||!v||a.dist!==v.dist||a.yaw!==v.yaw||a.elev!==v.elev)return;let p=Ae.current;if(!p)return;js(q.current);let D=so(p,jt.current,Qs(p,jt.current,re.current.w,qr(re.current.w,re.current.h)),re.current.w,qr(re.current.w,re.current.h));Gt.current=D,ii.current={...D},ri()},[xn,Ys]);let ia=(a,v,p)=>{let D=zt?Xn===a:Dn===a||a==="lights"&&Dn==="view";return(0,A.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":v,"data-active":D?"1":"0",style:{display:zt||D?"block":"none",marginTop:!zt&&a==="lights"?12:void 0,borderBottom:zt?`1px solid ${w.border.weak}`:void 0,paddingBottom:zt?4:void 0},children:[zt?(0,A.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","data-control-title":"1","aria-expanded":D,onClick:()=>qn(B=>B===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:w.text.primary,...di,fontFamily:w.font.family,textAlign:"left"},children:[(0,A.jsx)("span",{children:v}),(0,A.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:w.text.secondary},children:D?"\u25BE":"\u25B8"})]}):a==="lights"?(0,A.jsx)("h3",{"data-control-title":"1",style:{margin:"0 0 8px",...di},children:v}):null,!zt||D?(0,A.jsx)("div",{style:zt?{padding:"4px 2px 10px"}:void 0,children:p}):null]},a)},Dp=(0,A.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:zt?2:0},children:[ia("colours","Colours",(0,A.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Fm.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:v})=>[a==="floor"?(0,A.jsx)(Hm,{finishes:e.finishes,onPick:p=>Cp(a,p)},a):(0,A.jsx)(fg,{surface:a,label:v,finishes:e.finishes,wrap:!0,onPick:p=>Cp(a,p)},a),a==="fronts"||a==="ends"?(0,A.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...di},children:a==="fronts"?"Front coating":"End panel coating"}),(0,A.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:Um(e.finishes,a==="fronts"?"fronts":"ends"),onChange:p=>s({finishes:{...e.finishes||cr,[a==="fronts"?"coatFronts":"coatEnds"]:p.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Nm.map(p=>(0,A.jsx)("option",{value:p.id,children:p.label},p.id))})]},a+"-coat"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...di},children:"Boards"}),Bm.map(p=>(0,A.jsxs)("button",{type:"button",id:"wt-board-"+p,"aria-pressed":Jh(e)===p,onClick:()=>s({wtBoard:p}),style:on(Jh(e)===p),children:[p," mm"]},p))]},"wt-board"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...di},children:"Thickness"}),Xp.map(p=>(0,A.jsxs)("button",{type:"button",id:"wt-thick-"+p,"aria-pressed":Bh(e)===p,onClick:()=>s({wtT:p}),style:on(Bh(e)===p),children:[p," mm"]},p))]},"wt-thick"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...di},children:"Front overhang"}),["reduced","standard","larger"].map(p=>(0,A.jsx)("button",{type:"button",id:"wt-over-"+p,"aria-pressed":(e.wtOver||"standard")===p,onClick:()=>s({wtOver:p}),style:on((e.wtOver||"standard")===p),children:p==="reduced"?"Reduced":p==="larger"?"Larger":"Standard"},p))]},"wt-over"):null]),Rp.length?(0,A.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,A.jsx)("div",{"data-control-title":"1",style:{...di},children:"Room doors (walk-in doors)"}),Rp.map(({o:a,wi:v,n:p})=>{let D=sm(a);return(0,A.jsxs)("div",{"data-door":a.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,A.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",p," on wall ",ua(v),": ",(Gh.find(B=>B.v===D.col)||{label:"Your colour"}).label]}),(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Kl(Gh,B=>B.label).map(B=>(0,A.jsx)("button",{type:"button","data-leaf-pick":B.v,"aria-pressed":D.col===B.v,"aria-label":B.label+" door",title:B.label,onClick:()=>Ah(a.id,{leafCol:B.v}),style:{width:44,height:44,borderRadius:10,background:B.hex,cursor:"pointer",border:D.col===B.v?"3px solid "+w.text.accent:"1px solid "+w.border.strong,padding:0}},B.v)),(0,A.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,A.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:B=>Ah(a.id,{leafCol:B.target.value}),style:{width:44,height:44,padding:2}})]}),(0,A.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":D.grain,onClick:()=>Ah(a.id,{grain:D.grain?void 0:!0}),style:on(D.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),ia("view","View",(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,A.jsx)(Kh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:xt,onChange:a=>ey(a)}),(0,A.jsx)(io,{label:"Reset view",onClick:Rl}),(0,A.jsx)(ro,{label:"Show inside",value:st,onChange:lt}),ci?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(io,{label:"Open wardrobe",onClick:Vs}),(0,A.jsx)(io,{label:"Close wardrobe",onClick:wl}),(0,A.jsx)(ro,{id:"ward-elev-toggle",label:"Inside elevation",value:Mi,onChange:ms})]}):null,(0,A.jsx)(ro,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:Mt,onChange:ie,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,A.jsx)(ro,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,A.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,A.jsx)("span",{"data-control-title":"1",style:di,children:"Base"}),(0,A.jsx)(Kh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:K?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,A.jsx)("span",{style:{fontSize:13,color:w.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),K?(0,A.jsx)(io,{label:"Look under",onClick:qx}):null,x?(0,A.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":Et,title:"Wireframe: show edges only",onClick:()=>U(!Et),style:on(Et),children:[(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:w.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,y]})),ia("people","People",(0,A.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,A.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,A.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,A.jsx)(ro,{label:"People for scale",value:ut.on,onChange:a=>ye(a)})}),(0,A.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsx)("div",{style:{fontSize:14,color:w.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,A.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:Xl.map(a=>{let v=ut.figs.filter(p=>p.type===a.type).length;return(0,A.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":v,"aria-label":"Add a "+a.label.toLowerCase()+" ("+v+" now)",disabled:ut.figs.length>=Vh,style:{..._s,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let p=Ae.current,D=p?Yl(p,ut.figs,e.ceiling):{x:0,y:0},B={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(D.x),y:Math.round(D.y),h:a.h};Ct({on:!0,figs:[...ut.figs,B]})},children:["+ ",a.label,v?(0,A.jsxs)("span",{style:{fontWeight:700,color:w.text.accent},children:[" \xB7 ",v]}):null]},a.type)})}),ut.figs.length?(0,A.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:ut.figs.map(a=>(0,A.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,A.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:ql(a,ut.figs)}),(0,A.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":ql(a,ut.figs)+" height in mm",defaultValue:String(a.h),onFocus:v=>v.target.select(),onBlur:v=>{let p=Math.round(Number(v.target.value));isFinite(p)&&p>=lm&&p<=cm?Ct({...ut,figs:ut.figs.map(D=>D.id===a.id?{...D,h:p}:D)}):v.target.value=String(a.h)},onKeyDown:v=>{v.key==="Enter"&&v.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,A.jsx)("span",{style:{fontSize:13,color:w.text.secondary},children:"mm"}),(0,A.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+ql(a,ut.figs),style:_s,onClick:()=>{let v=ut.figs.filter(p=>p.id!==a.id);Ct({...ut,figs:v,on:v.length?ut.on:!1})},children:"Delete"})]},a.id))}):null,(0,A.jsxs)("details",{id:"people-src",children:[(0,A.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:w.text.secondary},children:"Where the starting sizes come from"}),(0,A.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:w.text.secondary},children:Xl.map(a=>(0,A.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),ia("lights","Lights",(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,A.jsx)(Ym,{value:ot,onChange:a=>{s&&s({shadowMode:a})}}),Ch?null:(0,A.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":V,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:on(V),children:[(0,A.jsx)(Vf,{on:V,color:w.text.primary})," ",V?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),dy,(0,A.jsxs)("div",{style:{width:"100%"},children:[(0,A.jsx)(Ql,{id:"lp-main",label:"Room lights",on:V,onChange:()=>At.current("main")}),(0,A.jsx)("div",{style:{height:8}}),(0,A.jsx)(Xm,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:Qp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,A.jsx)("div",{style:{height:8}}),(0,A.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+w.border.default,background:"transparent",color:w.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),ia("picture","Picture",(0,A.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Ch?(0,A.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,A.jsx)(io,{id:"make-picture-btn",label:Ge?"Making picture\u2026":"Make picture",variant:"primary",disabled:Ge,onClick:ea}),(0,A.jsxs)("div",{style:{fontSize:14,color:w.text.secondary},children:["Draws this view as a finished picture you can save or share",x?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),gy=(0,A.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-ctl",onClick:()=>ft(!gt),style:{...on(gt),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:w.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),gt?"Hide controls":"Controls"]}),xy=()=>Ar.current,Np=()=>{let a=Gt.current,v=Ae.current;if(!a||!v)return;let p=xy(),D=p&&p.clientWidth||800,B=p&&p.clientHeight||600;for(let O=0;O<10;O++){if(!wm(v,Gi(a,D,B).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(Gf,Math.max(a.elev,.3))}},yy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){Fe.current=null;return}let v=performance.now();Fe.current={y:a.clientY,h:bl,cur:bl,vy:0,lastY:a.clientY,lastT:v,moved:!1,from:Pe}},_y=a=>{let v=Fe.current;if(!v)return;let p=a.clientY-v.y;if(!v.moved){if(Math.abs(p)<8)return;v.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let D=performance.now();v.vy=(a.clientY-v.lastY)/Math.max(1,D-v.lastT),v.lastY=a.clientY,v.lastT=D,v.cur=Mn(v.h-p,qo,ch),M(v.cur)},Up=(a,v)=>{let p=Fe.current;if(Fe.current=null,!p||!p.moved)return;Tt.current=!0,setTimeout(()=>{Tt.current=!1},0);let D;!v&&p.vy>.5?D="peek":!v&&p.vy<-.5?D=p.from==="peek"?"half":"full":D=[["peek",qo],["half",$f],["full",ch]].reduce((O,F)=>Math.abs(F[1]-p.cur)<Math.abs(O[1]-p.cur)?F:O)[0],Ue(D),M(null)},vy=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Gl=a=>a==="lights"||a==="picture",ra=Ke&&(Pe!=="peek"||!!g),Zs=!zt&&!h?(0,A.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":gt||ra?"1":"0","data-snap":Pe,"data-phone-sheet":ra?"1":"0",style:Ke&&(ra||!li)?{position:"fixed",inset:0,display:ra?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:w.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:w.font.family,color:w.text.primary}:li?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Yo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:w.bg.base,borderRadius:16,border:"1px solid "+w.border.default,overscrollBehavior:"contain",fontFamily:w.font.family,color:w.text.primary}:{position:"absolute",left:0,right:0,bottom:jf,height:L!==null?L:bl,display:Yo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:w.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:L===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsxs)("div",{id:"ctl-head",onPointerDown:yy,onPointerMove:_y,onPointerUp:a=>Up(a),onPointerCancel:a=>Up(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,A.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-body","aria-label":gt?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Tt.current||Ue(Pe==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,A.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:w.border.strong}})}),(0,A.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:Qt.w<353||Ke?"wrap":void 0},children:[vy.map(([a,v])=>(0,A.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Gl(a),"aria-hidden":Gl(a)?"true":void 0,tabIndex:Gl(a)?-1:void 0,"aria-pressed":Pe!=="peek"&&Dn===a,onClick:()=>{Tt.current||(fn(a),Pe==="peek"&&Ue("half"))},style:{...on(Pe!=="peek"&&Dn===a),...Gl(a)?{display:"none"}:{},flex:Qt.w<353||Ke?"1 1 22%":"1 1 0",minWidth:Ke?64:Qt.w<353?44:0,minHeight:44,justifyContent:"center",padding:Ke?"0 8px":"0 2px",fontSize:Qt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+w.border.default},children:v},a)),(0,A.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Tt.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...on(!1),flex:Qt.w<353||Ke?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:Qt.w<420?13:15,border:"1px solid "+w.border.default},children:"+ Add"}),Pe!=="peek"||Ke?(0,A.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Tt.current||Ue("peek")},style:{...on(!1),flex:Ke?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Ke?56:44,justifyContent:"center",padding:0,fontSize:Ke?18:20,fontWeight:700},children:Ke?"Done":"\xD7"}):null]})]}),(0,A.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:Pe==="half"&&Ln&&L===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:Pe==="peek"&&L===null&&!li?"none":"block"},children:Dp}),Pe==="half"&&Ln&&L===null?(0,A.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+w.border.default,background:w.bg.base},children:(0,A.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Tt.current||Ue("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontFamily:w.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,sa=Math.max(Bs,Math.floor((ee.w||1200)*.5)),Kr=Mn(Qn,Bs,sa),Js=a=>{let v=Math.round(Mn(a,Bs,sa));W(v),Ne("millcut-3d-panel-w",String(v))},by=a=>{let v=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Js(Kr+v)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Js(Kr-v)):a.key==="Home"?(a.preventDefault(),Js(Bs)):a.key==="End"?(a.preventDefault(),Js(sa)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),ft(!1))},My=zt&&!h?(0,A.jsxs)(A.Fragment,{children:[An?(0,A.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Bs,"aria-valuemax":sa,"aria-valuenow":Math.round(Kr),onKeyDown:by,onPointerDown:a=>{Ye.current={x:a.clientX,w:Kr,cur:Kr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let v=Ye.current;v&&(v.cur=Mn(v.w-(a.clientX-v.x),Bs,sa),W(v.cur))},onPointerUp:()=>{let a=Ye.current;Ye.current=null,a&&Js(a.cur)},onPointerCancel:()=>{let a=Ye.current;Ye.current=null,a&&Js(a.cur)},onDoubleClick:()=>ft(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,A.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,A.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:w.border.strong}})]}):(0,A.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>ft(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:16,fontWeight:700,fontFamily:w.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,A.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":An?"1":"0","data-width":Math.round(Kr),style:{display:An?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Kr)}px`,width:Math.round(Kr),minWidth:0,boxSizing:"border-box",background:w.bg.base,border:`1px solid ${w.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${w.border.default}`},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{order:1,...di},children:"Controls"}),(0,A.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,v])=>(0,A.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!Vt.current.on&&ye(!0),qn(a);let p=document.getElementById("ctl-group-"+a);p&&p.scrollIntoView&&p.scrollIntoView({block:"start"})},style:{..._s,minHeight:44,padding:"0 8px",fontSize:14},children:v},a))}),(0,A.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>ft(!1),style:{..._s,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,A.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Dp})]})]}):null,hi=ds&&n&&Lr?Lr.units.get(n):null,Sy=a=>{zs(!0),window.setTimeout(()=>{let v=document.getElementById("unit-panel-3d");if(!v)return;let p=[...v.querySelectorAll("label")].find(tt=>a.test((tt.textContent||"").trim())&&tt.querySelector("input, select, button")),D=p?p.querySelector("input, select, button"):null,B=D||[...v.querySelectorAll("div, span")].find(tt=>tt.children.length===0&&a.test((tt.textContent||"").trim()));if(!B)return;if(B.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||B,F=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+w.text.accent,window.setTimeout(()=>{O.style.boxShadow=F},1200)},60)},Ks=(a,v,p,D)=>(0,A.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>Sy(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontFamily:w.font.family,cursor:"pointer",textAlign:"left"},children:[(0,A.jsx)("span",{style:{fontSize:12,color:w.text.secondary,lineHeight:"14px"},children:v}),(0,A.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:p})]},a),wy=ds?(0,A.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":fs?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+Mn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:Mn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:w.bg.base,border:"1px solid "+w.border.default,borderRadius:14,overflow:"hidden",fontFamily:w.font.family,color:w.text.primary,animation:"side-in .18s ease-out"},children:[(0,A.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,A.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+w.border.default},children:[(0,A.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",...di,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:hi?"Unit "+ga(e,hi.u.id)+" \xB7 "+Jl(hi.u):"Unit"}),(0,A.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":fs,onClick:()=>zs(!fs),style:{..._s,fontSize:14},children:fs?"Fewer options":"All options"}),(0,A.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>jo(),style:{..._s,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),hi&&!h&&z?(0,A.jsx)("div",{id:"unit-side-move",style:{flex:"0 0 auto",display:"flex",borderBottom:"1px solid "+w.border.default},children:z}):null,hi?(()=>{let a=ws(hi.u,e.ceiling),v=(hi.u.fittings||[]).length+Lm(hi.u,e.ceiling);return(0,A.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+w.border.default},children:[Ks("width","Width",Math.round(hi.u.width)+" mm",/^Width/),Ks("height","Height",Math.round(a.height)+" mm",/^Height/),Ks("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),kh(hi.u.kind)&&!zh(hi.u)?null:(0,A.jsxs)(A.Fragment,{children:[Ks("style","Door style",$p(qp(e,hi.u)),/Door style|Doors and drawers/),Ks("handle","Handle",Zp(Yp(e,hi.u)),/Handle|Doors and drawers/)]}),Ks("extras","Extras",v?v+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,A.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,A.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,A.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,oa=!!(N&&n&&!J&&xt==="orbit"&&N.ok(n)),aa=zt&&!h&&xt==="orbit",Lh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,Dh={width:Lh,height:Lh,minWidth:Lh,opacity:.9},Fp=(0,A.jsxs)("div",{id:"zoom-extra-3d","data-cover":Rh,style:Jr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+Rh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,A.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":V?"Turn lights off":"Turn lights on",title:V?"Turn lights off":"Turn lights on","aria-pressed":V,onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Fn,width:"auto",minWidth:gn,height:gn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:V?w.fill.primary:w.bg.base,color:V?w.text.onPrimary:w.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,A.jsx)("span",{children:V?"Turn lights off":"Turn lights on"})]}),(0,A.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:Ge,onClick:ea,style:{...Fn,width:"auto",minWidth:gn,height:gn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[Ge?"\u2026":"\u{1F4F7}",(0,A.jsx)("span",{children:"Picture"})]})]}),Op=(0,A.jsxs)("div",{id:"zoom-stack-3d","data-slim":Ze?"1":"0","data-edge":aa?"1":void 0,style:Jr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:aa?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Ze?6:10,bottom:(Ze?6:10)+(en?vi+(bt?0:Tr):hn&&!nr&&!wn?(Zn?Zn+14:66)+$n:$n),display:"flex",flexDirection:Ze&&!h?"column":h||Ze||!zt?"row":"column",flexWrap:Ze&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Ze&&!h?Math.max(96,Qt.h-58-((Ze?6:10)+(en?vi+(bt?0:Tr):hn&&!nr&&!wn?(Zn?Zn+14:66)+$n:$n))):void 0,gap:Ze||!zt?3:8,zIndex:5},children:[(0,A.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:aa?{...Fn,...Dh,fontSize:19}:Ze?{...Fn,width:gn,height:gn,fontSize:gn<44?16:19,opacity:.9}:Fn,onClick:()=>{let a=Gt.current;a&&Si({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,A.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:aa?{...Fn,...Dh,fontSize:19}:Ze?{...Fn,width:gn,height:gn,fontSize:gn<44?16:19,opacity:.9}:Fn,onClick:()=>{let a=Gt.current;a&&Si({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,A.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:aa?{...Fn,...Dh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Ze?{...Fn,width:gn,height:gn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Fn,fontSize:13,fontWeight:700},onClick:Rl,children:"Reset"}),!zt&&!h&&(n||vt)?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":V?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":V,onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Fn,width:gn,height:gn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:V?w.fill.primary:w.bg.base,color:V?w.text.onPrimary:w.text.primary},children:"\u{1F4A1}"}),(0,A.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:Ge,onClick:ea,style:{...Fn,width:gn,height:gn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:Ge?"\u2026":"\u{1F4F7}"})]}):null]}),Bp=xt==="orbit"&&!h&&!(vt&&!zt)?(0,A.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Jr?{display:en&&Qt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:xn?{position:"absolute",left:10,bottom:10+(hn&&!wn?Zn?Zn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Ze?{position:"absolute",left:6,bottom:6+(en?vi+(bt?0:Tr):hn&&!nr&&!wn?(Zn?Zn+14:66)+$n:$n),display:en&&Qt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(en?vi+(bt?0:Tr):hn&&!nr&&!wn?(Zn?Zn+14:66)+$n:$n)+56,display:en&&Qt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",wi?(0,A.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Nr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Bl(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Nr?w.fill.primary:w.bg.base,color:Nr?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:["Views ",Nr?"\u25B4":"\u25BE"]}):null,Ze&&!h?(0,A.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Nr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Bl(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Nr?w.fill.primary:w.bg.base,color:Nr?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer",order:2},children:["Views ",Nr?"\u25B4":"\u25BE"]}):null,!Ze&&!wi||h||Nr?(0,A.jsxs)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,v])=>(0,A.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":tr===a,onClick:p=>{Xx(a),Bl(!1);try{p.currentTarget.blur()}catch{}},"aria-label":`View from the ${v.toLowerCase()}`,style:{minWidth:gn,height:gn,padding:Ze?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ze?.95:1,background:tr===a?w.fill.primary:w.bg.base,color:tr===a?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:v},a)),(0,A.jsx)("button",{type:"button",id:"view-showroom","aria-pressed":tr==="showroom",onClick:a=>{Wx(),Bl(!1);try{a.currentTarget.blur()}catch{}},"aria-label":"Showroom view at eye level from inside the room",style:{minWidth:gn,height:gn,padding:Ze?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ze?.95:1,background:tr==="showroom"?w.fill.primary:w.bg.base,color:tr==="showroom"?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:"Showroom"})]}):null]}):null,kp=ci&&!h&&(!xn||bt),Nh=bt&&!h,la=Nh&&wn,zp=(0,A.jsxs)("div",{id:"unit-pop",ref:tp,"data-docked":wn?"1":void 0,"data-collapsed":la&&!kl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Mh+16),bottom:10+$n,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:w.bg.base,border:`1px solid ${w.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:w.font.family,...wn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:la?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:nr?{left:"auto",right:Math.max(56,Mh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[la?(0,A.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,A.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:w.fill.secondary,fontSize:13.5,fontWeight:600,color:w.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:yi||"Selected unit"}),(0,A.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":kl,onClick:()=>wp(a=>!a),style:{...nn,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:kl?"Hide \u25BE":"Options \u25B4"}),(0,A.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...nn,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>jo(),children:"\xD7"})]}):wn&&(yi||oa)?(0,A.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[yi?(0,A.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:w.fill.secondary,fontSize:14,fontWeight:600,color:w.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:yi}):null,oa?(0,A.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:w.fill.primary,color:w.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,A.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,A.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!h&&X?(0,A.jsx)("div",{id:"unit-pop-move",style:{order:-1,flex:"1 1 100%",minWidth:0},children:X}):null,!la||kl?(0,A.jsxs)(A.Fragment,{children:[!zt||Qt.h<500?(0,A.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>fp(),style:{...nn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ci?"room":"kitchen"]}):null,f&&n?(0,A.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&sp(n)&&op(n),f(n)},style:{...nn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ci&&!kp?(0,A.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...nn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Vs,children:"Open wardrobe"}):null,ci&&!kp?(0,A.jsx)("button",{type:"button",id:"change-inside-btn",style:{...nn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Sl,children:"Change the inside"}):null,Nh?null:(0,A.jsx)("button",{type:"button",id:"open-all-btn",style:{...nn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:Eh,children:"Open all"}),Nh?null:(0,A.jsx)("button",{type:"button",id:"close-all-btn",style:{...nn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,A.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...nn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Ni(!1),m&&m()},children:"Edit"}),la?null:(0,A.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...nn,position:nr||wn?wn?"absolute":"static":"absolute",top:4,right:4,width:nr?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>jo(),children:"\xD7"}),b?(0,A.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:b}):null]}):null]}),Ey=(0,A.jsxs)("div",{ref:$o,id:bt?"view3d-wrap-full":"view3d-wrap","data-port-h":li?Xo:void 0,style:li?{position:"relative",flex:"0 0 auto",height:Xo,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:bt?"60%":0,width:"100%",overflow:"hidden"},children:[(0,A.jsx)("canvas",{ref:hh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,pointerEvents:"none"}}),(0,A.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Ar,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:$x,onPointerMove:Zx,onPointerUp:yp,onPointerCancel:yp,onKeyDown:a=>Nl(a,!0),onKeyUp:a=>Nl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,A.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),vt?(()=>{let a=e.walls.flatMap(ht=>ht.units||[]).find(ht=>ht.id===vt.id);if(!a)return null;let v=kh(a.kind)&&!zh(a),p=Math.max(160,Math.min(280,Qt.w-16)),D=Math.max(8,Math.min(Qt.w-p-8,vt.x+8)),B=Math.max(120,Qt.h-16),O=Math.max(8,Math.min(Qt.h-8-Math.min(B,v?220:400),vt.y+8)),F=Math.max(100,Qt.h-O-8),tt=(ht,mt)=>{let Ht=0,Zt=[];G(nt=>{let pt=Kp(nt,vt.id,ht,mt);return Ht=pt.n,Zt=pt.kept,pt.job});let Bt=()=>Zt.length?" Kept its own "+(ht==="handle"?"handle":"style")+": "+Zt.map(nt=>"unit "+ga(e,nt)).join(", ")+".":"";setTimeout(()=>Wt({...vt,done:(ht==="handle"?"Handles":ht==="height"?"Handle height":"Door style")+" copied to "+(mt==="all"?"every unit":mt+" units")+" ("+Ht+")."+Bt()+" Undo puts it back."}),0)},j={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:14,cursor:"pointer"},dt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,A.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:ht=>ht.stopPropagation(),"data-app":v?"1":void 0,style:{position:"absolute",left:D,top:O,width:p,maxHeight:F,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:w.bg.base,border:"1px solid "+w.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,A.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",ga(e,a.id)," \xB7 ",Jl(a)]}),(0,A.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>Wt(null),style:{...j,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),T?T(a.id):null,vt.done&&vt.done!=="remove?"?(0,A.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:w.text.secondary},children:vt.done}):null,v?(0,A.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsx)("div",{style:{fontSize:14,color:w.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{Wt(null);let ht=e.walls.findIndex(mt=>(mt.units||[]).some(Ht=>Ht.id===a.id));r(ht,a.id)},style:j,children:"Colour, type or size\u2026"}),(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(vt.done!=="remove?"){Wt({...vt,done:"remove?"});return}let ht=a.id;Wt(null),G(mt=>({...mt,walls:mt.walls.map(Ht=>({...Ht,units:(Ht.units||[]).filter(Zt=>Zt.id!==ht)}))}))},style:{...j,color:w.text.danger||w.text.primary},children:vt.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(v?[]:["handle","height","door"]).map(ht=>(0,A.jsxs)("div",{children:[(0,A.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:ht==="handle"?"Use this handle on":ht==="height"?"Use this handle height on":"Use this door style on"}),(0,A.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:dt.map(([mt,Ht])=>(0,A.jsx)("button",{type:"button",role:"menuitem","data-what":ht,"data-group":mt,onClick:()=>tt(ht,mt),style:j,children:Ht},mt))})]},ht)),v?null:(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{Wt(null);let ht=e.walls.findIndex(mt=>(mt.units||[]).some(Ht=>Ht.id===a.id));r(ht,a.id)},style:j,children:"Change just this unit\u2026"})]})})():null,!bt&&!h?(0,A.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Nt(!0),style:{position:"absolute",top:zt?8:10+Rh,right:Ke?92:10,minWidth:44,height:Ke?36:44,padding:zt?"0 12px":Ke?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,A.jsx)($m,{color:w.text.primary}),(0,A.jsx)("span",{style:Ke?{fontSize:12}:void 0,children:"Full view"})]}):null,yi&&!Qf&&!wn?(0,A.jsx)("div",{id:"focus-label",style:{position:"absolute",left:Gs&&Ze&&!h?116:10,top:xn?10+Ys+8:zt&&!h&&xt==="orbit"||Ze&&!h?62:10,right:xn&&oa?"auto":Gs&&!(Ze&&!h)?bt?122:176:bt?10:58,maxWidth:xn&&oa?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:w.font.family,background:rt?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:w.text.primary,pointerEvents:"none"},children:yi}):null,Gs?(0,A.jsx)("button",{type:"button",id:"back-btn",onClick:fp,style:{...Fn,position:"absolute",...Ze&&!h?{left:10}:{right:bt?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,li?null:Zs,Ge&&!ge?(0,A.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:w.fill.primary,color:w.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:w.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,ge?(0,A.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:bt?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,A.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,A.jsx)("img",{id:"render-img",src:(Ie||ge).url,"data-ai":Ie?"1":void 0,alt:Ie?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":ge.w,"data-h":ge.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Ve?(0,A.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:w.fill.primary,color:w.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,A.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:w.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,ki&&Le.length>1?(0,A.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:Le.map((a,v)=>(0,A.jsx)("button",{type:"button",id:`ai-pick-${v+1}`,role:"radio","aria-checked":!!Ie&&Ie.url===a.url,"aria-label":`Picture ${v+1} of ${Le.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>Se(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Ie&&Ie.url===a.url?`3px solid ${Bn.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,A.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,ki?(0,A.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Ie&&Ie.label?(0,A.jsxs)("b",{id:"ai-pick-label",children:[Ie.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",Le.length>1?` Pick the best of the ${Le.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,x&&!ki&&!Ve&&wh?(0,A.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,A.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,A.jsx)("select",{id:"ai-mode-select",value:Ot,onChange:a=>{Sn(a.target.value),ei("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:ed.map(a=>(0,A.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,A.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[Ot==="side"?"about 50p":Ot==="compare"?"about 20p":"about 25p",tc()?" \xB7 "+ad()+"/"+od+" used":""]})]}):null,x&&!ki&&!Ve&&!wh?(0,A.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,A.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),ed.map(a=>(0,A.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":Ot===a.id,onClick:()=>{Sn(a.id),ei("")},style:{...nn,minHeight:ys?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:Ot===a.id?`3px solid ${Bn.copperBtn}`:"1px solid #9a948c",background:Ot===a.id?"#fff":"#3a3836",color:Ot===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,A.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,x&&!ki&&!Ve&&!wh?(0,A.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[Ot==="closed"||Ot==="open"?(0,A.jsxs)(A.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",Jm]}):Ot==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",Ot==="open"?" "+nd("open").note:"",tc()?` Test renders used: ${ad()} of ${od}.`:""]}):null,Ce?(0,A.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,A.jsx)("span",{style:{flex:"1 1 220px"},children:Ce}),(0,A.jsx)("button",{type:"button",id:"ai-cap-go",style:{...nn,minHeight:44,border:"none",background:Bn.copperBtn,color:"#fff",fontWeight:700},onClick:()=>_p(!0),children:"Carry on"}),(0,A.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...nn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>ei(""),children:"Cancel"})]}):null,ge&&un.current&&sd(ge.hash,e,un.current.extra)&&!Ve?(0,A.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,A.jsxs)("span",{style:{flex:"1 1 220px"},children:[Ie?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,A.jsx)("button",{type:"button",id:"ai-rerender",style:{...nn,minHeight:44,border:"none",background:Bn.copperBtn,color:"#fff",fontWeight:700},onClick:ry,children:"Re-render"})]}):null,qf?(0,A.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:qf}):null,(0,A.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[ki?null:(0,A.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...nn,flex:"1 1 100%",minHeight:ys?56:60,fontSize:20,fontWeight:800,border:"none",background:Bn.copperBtn,color:"#fff"},onClick:()=>bp(Ie||ge),children:["\u2B07 ",jh(Ie?"Save picture":"Download picture","Save / share picture")]}),ki?(0,A.jsx)("button",{type:"button",id:"ai-keep",style:{...nn,flex:"1 1 auto",minHeight:ys?44:52,fontSize:17,fontWeight:700,border:"none",background:Bn.copperBtn,color:"#fff"},onClick:ny,children:"\u2713 Keep this picture"}):null,ki?(0,A.jsx)("button",{type:"button",id:"ai-discard",style:{...nn,flex:"1 1 auto",minHeight:ys?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{na(),Er(!1),ni("")},children:Le.length>1?"Discard all":"Discard"}):null,x?(0,A.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Ve,style:{...nn,flex:"1 1 auto",minHeight:ys?44:52,fontSize:17,fontWeight:700,...Ie?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:Bn.copperBtn,color:"#fff"}},onClick:()=>_p(!1),children:Ie?"Try again":jl()?"Photo render":"Photo render (needs your own key)"}):null,x&&!Ie&&!Ve&&!jl()?(0,A.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Ie&&!ki?(0,A.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...nn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{na(),Er(!1),ni("")},children:"Plain render"}):null,cy?(0,A.jsx)("button",{type:"button",id:"render-share",style:{...nn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>vp(Ie||ge),children:"Share"}):null,x&&!ki&&!Ie?(0,A.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Mp,"aria-describedby":"export-supplier-why",style:{...nn,flex:"1 1 auto",minHeight:ys?44:52,border:"2px solid "+Bn.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Sp(a=>!a),children:["Export for supplier",(0,A.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,x&&Mp&&!Ie?(0,A.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,A.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,A.jsx)(Ql,{id:"sup-brand-switch",label:"Show worktop brand",on:vh,onChange:oy,hint:vh?cd(e.finishes)[0]:void 0}),(0,A.jsx)(Ql,{id:"sup-coat-switch",label:"Show door coating",on:bh,onChange:ay,hint:bh?Zh(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,A.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,A.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,A.jsx)("input",{id:"sup-brand",defaultValue:ec(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||cr,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,A.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,A.jsx)("input",{id:"sup-range",defaultValue:ec(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||cr,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,A.jsxs)("button",{type:"button",id:"sup-export-go",style:{...nn,minHeight:52,fontWeight:700,border:"none",background:Bn.copperBtn,color:"#fff"},onClick:ly,children:["\u2B07 ",jh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,A.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...nn,flex:"1 1 auto",minHeight:ys?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:sy,children:[(0,A.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,oa&&!wn?(0,A.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:xn?10+Ys+8:zt&&!h&&xt==="orbit"&&yi?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:w.fill.primary,color:w.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:w.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,A.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,A.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,J?(0,A.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:xn?10+Ys+8+(yi?48:0):zt&&!h&&xt==="orbit"&&yi?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:J.includes("\u26A0")?"#c0392b":w.fill.primary,color:w.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:w.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:J}):null,hn?wn?Zf?(0,Wf.createPortal)(zp,Zf):null:zp:null,!hn&&!h&&n&&!g&&xt==="orbit"&&X?(0,A.jsxs)("div",{id:"unit-island-move",role:"group","aria-label":"Unit actions",onPointerDown:a=>a.stopPropagation(),style:{position:"absolute",left:10,bottom:10,zIndex:6,display:"flex",alignItems:"center",gap:4,maxWidth:"calc(100% - 100px)",padding:6,boxSizing:"border-box",borderRadius:14,background:w.bg.base,border:"1px solid "+w.border.default,boxShadow:"0 4px 16px rgba(0,0,0,.25)"},children:[X,(0,A.jsx)("button",{type:"button","aria-label":"Close",onClick:()=>jo(),style:{...nn,width:40,minWidth:40,padding:0},children:"\xD7"})]}):null,en?(0,A.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":Qt.h<320?"1":"0","data-size":Ke?"full":Sr?"big":"peek",style:Ke?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:w.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:w.font.family,color:w.text.primary}:{position:"absolute",left:0,right:0,bottom:bt?0:Tr,height:vi,display:"flex",flexDirection:"column",zIndex:6,background:w.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,A.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,A.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Sr?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{ks.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let v=ks.current;if(ks.current=null,v===null)return;let p=a.clientY-v;p<-20?Ni(!0):p>20?Ni(!1):Ni(!Sr)},children:(0,A.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:w.border.strong}})}),(0,A.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Sr,onClick:()=>{if(Ke){d&&d();return}Ni(!Sr)},style:{flex:"0 0 auto",minHeight:Ke?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:Ke?"Done":Sr?"Smaller":"Expand"})]}),(0,A.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,A.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:bt?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,A.jsxs)("div",{id:"unit-panel-3d",children:[!h&&z?(0,A.jsx)("div",{style:{display:"flex"},children:z}):null,g]})})]}):null,zt&&!h&&xt==="orbit"?(0,A.jsxs)(A.Fragment,{children:[xn?(0,A.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Ei?(0,A.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,wi?(0,A.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,A.jsxs)("div",{id:"pin-top-3d",ref:Th,"data-compact":wi?"1":void 0,style:xn?{position:"absolute",left:10,top:10,...wi?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:Ei?Lp?Lp+"px":"calc(100% - 132px)":Gs?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,A.jsxs)("div",{id:"pin-actions-3d",ref:Hl,className:"pin-scroll-3d",style:Ei?{display:"flex",flexWrap:"nowrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:xn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Tp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,A.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:xn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,A.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:Ge,onClick:ea,style:{...on(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:Ge?"Making picture\u2026":"Make picture"}),Ei&&gl($s).includes("pin-lights")?null:(0,A.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":V,onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:{...on(V),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,A.jsx)(Vf,{on:V,color:w.text.primary})," ",V?"Turn lights off":"Turn lights on"]})]}),xn?(()=>{let a=[ci?(0,A.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":ap(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Vs,style:{...on(!1),...or},children:"Open wardrobe"}):null,ci?(0,A.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:Sl,style:{...on(!1),...or},children:"Change the inside"}):null,(0,A.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:Eh,style:{...on(!1),...or},children:"Open doors"}),ci?(0,A.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":Mi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ms(!Mi),style:{...on(Mi),...or},children:"Inside elevation"}):null,(0,A.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...on(!1),...or,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,A.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...on(!!i),...or},children:"Sizes"}):null,(0,A.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":st,title:"Show inside",onClick:()=>lt(!st),style:{...on(st),...or},children:"Units"}),(0,A.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":ut.on,title:"People for scale",onClick:()=>ye(!ut.on),style:{...on(ut.on),...or},children:"People"}),(0,A.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Rl,style:{...on(!1),...or},children:"Reset view"})].filter(Boolean),v=Ei&&$s>0,p=j=>v&&gl($s).includes(j.props.id),D=a.filter(p).length+(Ei&&gl($s).includes("pin-lights")?1:0),B=Math.max(160,(Qt.h||600)-Ys-90),O=wi?38:44,F=Math.max(1,Math.floor((B-14+4)/(O+4))),tt=D>F?Math.min(3,Math.ceil(D/F)):1;return(0,A.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:"nowrap",flex:"0 0 auto",maxWidth:Ei?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter(j=>!p(j)),v?(0,A.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:j=>{let dt=j.relatedTarget;dt&&!j.currentTarget.contains(dt)&&Zr(!1)},children:[(0,A.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":vs,"aria-controls":"pin-more-menu",onClick:()=>Zr(j=>!j),onKeyDown:j=>{j.key==="ArrowDown"&&(j.preventDefault(),Zr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...on(vs),...or},children:"More \u25BE"}),(0,A.jsxs)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!vs,onClick:j=>{let dt=j.target.closest("button");dt&&!dt.disabled&&(Zr(!1),requestAnimationFrame(()=>{let ht=document.activeElement;(!ht||ht===document.body||ht===dt)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:vs?tt>1?"grid":"flex":"none",position:"absolute",right:0,...tt>1?{left:0,right:"auto",gridTemplateColumns:"repeat("+tt+", minmax(0, 1fr))"}:{},top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:tt>1?Math.min(tt*180+14,(Qt.w||518)-20):210,maxWidth:tt>1?"none":"100%",maxHeight:B,overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:[Ei&&gl($s).includes("pin-lights")?(0,A.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":V,onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:{...on(V),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,A.jsx)(Vf,{on:V,color:w.text.primary})," ",V?"Turn lights off":"Turn lights on"]}):null,a.filter(p)]})]}):null]})})():null]}),xn&&!Ei&&Tp?(0,A.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=Hl.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:wi?38:44,width:34,borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Jr?null:Bp,xt==="orbit"?(0,A.jsxs)(A.Fragment,{children:[Jr?null:Op,!zt&&!h&&!Jr&&H&&!n&&!vt&&!(Qt.w>0&&Qt.w<300)?(0,A.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Ze?84:10,bottom:(Ze?6:10)+(en?vi+(bt?0:Tr):hn&&!nr&&!wn?(Zn?Zn+14:66)+$n:$n),zIndex:5},children:H}):null,!Jr&&!zt&&!h&&!n&&!vt&&!gt?Fp:null]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Xs==="small"?"Map. Tap to enlarge":Xs==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:Gx,style:Xs==="off"?{...Fn,position:"absolute",...Qt.w>Qt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...Qt.w>Qt.h?{right:64}:{left:10},top:10,width:Xs==="small"?Math.min(100,Qt.w*.28):150,height:Xs==="small"?Math.min(80,Qt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Xs==="off"?"\u{1F5FA}":""}),(0,A.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(en?vi+(bt?0:Tr):$n),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",zl("left","\u25C0","Turn left"),zl("fwd","\u25B2","Walk forward"),zl("back","\u25BC","Walk back"),zl("right","\u25B6","Turn right")]})]})]}),Vl=!zt&&!h&&x?(0,A.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,A.jsx)(hg,{id:"phone-price-job",compact:!0})}):null,Ty=!bt&&(!zt||C)?(0,A.jsxs)("div",{id:"three-top","data-phone-price":Vl?"1":void 0,style:{...uy,margin:"0 0 6px",flex:"0 0 auto"},children:[Vl?(0,A.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,C,Vl]}):null,Hp=(0,A.jsxs)("div",{id:"view3d-layout",ref:Z,style:h?{display:"flex",width:"100%",height:"100%"}:bt?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Ke?"calc(100dvh - 140px)":ee.h||520},children:[(0,A.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:Ty,Ey,Jr&&xt==="orbit"&&!(vt&&!zt)?(0,A.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,A.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,A.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Bp}),H&&!n&&!vt?(0,A.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:H}):null,(0,A.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Op}),!n&&!vt&&!gt?(0,A.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":ae,onClick:()=>rn(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${w.border.default}`,background:ae?w.fill.primary:w.bg.base,color:ae?w.text.onPrimary:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",ae?"\u25B4":"\u25BE"]}):null]}),ae&&!n&&!vt&&!gt?(0,A.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${w.border.default}`,background:w.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Fp,(0,A.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{rn(!1),Nt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ci&&!h&&!xn&&!bt?(0,A.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,A.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Vs,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,A.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:Sl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,A.jsx)("button",{type:"button",id:"ward-close-phone",onClick:wl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,A.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":Mi,onClick:()=>ms(!Mi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:Mi?w.fill.accentSubtle:w.bg.base,color:w.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,li&&Zs?(0,A.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Ke&&ra&&typeof document<"u"?(0,Wf.createPortal)(Zs,document.body):Zs}):null,Ke&&!h&&!bt?(0,A.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{fn("colours"),Ue("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Ke&&!li&&Zs?Zs:null,bt&&!h?(0,A.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+w.border.weak,background:w.bg.base,boxSizing:"border-box",width:"100%"},children:ci?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"full-ward-open",onClick:Vs,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,A.jsx)("button",{type:"button",id:"full-ward-close",onClick:wl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,A.jsx)("button",{type:"button",id:"full-ward-inside",onClick:Sl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,A.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":Mi,onClick:()=>ms(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:Mi?w.fill.primary:w.fill.secondary,color:Mi?w.text.onPrimary:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"full-open-all",onClick:Eh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,A.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,A.jsx)("button",{type:"button",id:"full-lights","aria-pressed":V,onClick:()=>s(V?{lights:!1}:{lights:!0,lightLevel:Ai({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:V?w.fill.accentSubtle:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:V?"Lights off":"Lights on"}),(0,A.jsx)("button",{type:"button",id:"full-reset",onClick:()=>Rl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,Ml?(0,A.jsx)("div",{id:"unit-pop-dock",ref:Dx,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:wn?bt?"0 6px 6px":"6px 0 78px":0}}):null,ci&&!h&&!bt&&Mi&&Ml?(0,A.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,A.jsx)(ud,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ms(!1)})}):null]}),ds?wy:My]});return(0,A.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!bt&&!zt&&!h&&H&&Qt.w>0&&Qt.w<300?(0,A.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:H}):null,bt?(0,A.jsx)(Zm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Nt(!1),Ni(!1)},title:(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[zt?gy:null,C,Vl]}),children:Hp}):Hp,k?(0,A.jsx)("div",{style:{fontSize:15,color:w.text.danger,marginTop:6},children:k}):null,ci&&!h&&!bt&&Mi&&!Ml?(0,A.jsx)(ud,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ms(!1)}):null]})}var Y,Wf,A,Hw,Xf,gl,Mn,lh,Bs,Tx,Ax,Rx,Cx,Ix,Gf,Gw,xl,Xw=Ur(()=>{Oy();zm();Gy();Hy();Y=lr(Uh()),Wf=lr(Ay());km();om();zy();Ry();ya();Cy();pg();Fy();gg();ya();ky();Py();Ly();Iy();Uy();Dy();xg();Rm();By();Ex();A=lr(no()),Hw=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],Xf=["pin-close-all","pin-inside","pin-open-all","pin-open-wardrobe","pin-lights"],gl=i=>i<=0?[]:[...Hw,...Xf.slice(0,i-1)],Mn=(i,t,e)=>Math.max(t,Math.min(e,i)),lh=900,Bs=240,Tx=72,Ax=264,Rx=.006,Cx=.005,Ix=.22,Gf=1.4,Gw=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,xl=(i,t,e)=>i+(t-i)*e});Xw();export{Gf as ELEV_MAX,Ix as ELEV_MIN,Cx as ORBIT_ELEV,Rx as ORBIT_YAW,Ww as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

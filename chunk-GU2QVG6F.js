import{$ as ng,D as qm,F as Ym,G as Uy,H as $m,I as tc,M as td,N as ed,O as Zm,P as Jm,Q as nd,R as Km,S as id,T as rd,U as Qm,V as sd,W as ec,X as od,Y as jm,Z as tg,_ as eg,a as Vm,aa as ig,b as ro,ba as rg,ca as sg,d as Dy,da as og,e as jl,ea as ag,f as Xm,fa as lg,g as Ny,ga as Fy,ka as cg,ma as Oy}from"./chunk-SDON3ZTE.js?v=v655c74d";import{H as Hm,I as Py,a as My,k as Ql,m as zm,ma as Wm,oa as Qh,pa as Gm,ra as jh,sa as Ly}from"./chunk-SJO6JNKV.js?v=v655c74d";import"./chunk-DIIKR4U7.js?v=v655c74d";import{$b as Ey,$e as Sm,$h as Om,Ad as lm,Bd as cm,Bi as An,Ca as Jp,Cd as Yl,Cg as Lm,Ci as va,Da as Kp,Dd as um,Ea as Ty,Ed as Vh,Fd as hm,Gd as $l,Ge as ym,Hd as Ay,I as Xp,Id as dm,Jd as fm,Ji as no,Kd as pm,Ld as mm,Le as Iy,Md as gm,Mi as Kh,Ni as io,Oi as km,Pd as Ry,Qb as Qp,Qe as da,Rb as jp,Rc as ha,Re as _m,Sb as tm,Sc as Ei,Te as fa,U as Bh,Ue as or,Uh as Nm,Vb as em,Ve as pa,Wb as nm,We as Zl,Wh as Um,Xe as vm,Xh as Zh,Y as Sy,Ye as bm,Yh as Fm,Zb as im,Ze as Ks,Zh as ya,_b as rm,_d as Xh,_e as Mm,a as Uh,af as bs,ai as ar,ba as kh,be as qh,bf as Ms,cc as Wh,cd as om,cf as wm,ci as to,da as zh,dc as sm,df as Tm,dh as Dm,ef as Qs,eh as xa,ff as js,ha as Hh,hf as Em,ie as xm,if as Am,ig as Kl,jf as Yh,kf as Jl,ki as Bm,le as Cy,lf as ma,li as Jh,ma as wy,mf as ga,nf as Rm,o as Fh,og as Cm,p as Wp,q as Gp,qg as $h,r as Oh,rc as ua,s as Vp,ti as _a,ua as qp,va as Yp,vg as Im,wa as $p,xa as Zp,xd as Gh,yd as ql,yg as Pm,zd as am,zg as Ss,zi as eo}from"./chunk-2Y2YVPWH.js?v=v655c74d";import{a as Jr,c as sr,d as Fe}from"./chunk-AZRONB6N.js?v=v655c74d";function ug(i,t,e){if(t==="match"){let r=e&&e.fronts||ar.fronts;return/^(tex|metal|glass|tng):/.test(r)?ar.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Oh(t,Gp,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Oh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Om(t))}function By({surface:i,c:t,finishes:e,style:n}){let r=(0,Kr.useRef)(null),[s,o]=(0,Kr.useState)(typeof IntersectionObserver>"u");return(0,Kr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(f=>f.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Rn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?ug(i,t,e):"#d9d5cc"}})}function ky({surface:i,label:t,cur:e,onPick:n}){let r=va(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!ya[i].some(m=>m.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Kr.useState)(o);(0,Kr.useEffect)(()=>{u(o)},[o]);let f=(m,p=s)=>{let g=ad(m);g&&n(i==="walls"&&p?"tng:"+g:g)};return(0,Rn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Rn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Rn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:m=>{u(m.target.value),f(m.target.value)},onChange:m=>{u(m.target.value),f(m.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Rn.jsx)("span",{children:"Pick any colour"})]}),(0,Rn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:m=>{let p=m.target.value;u(p);let g=ad(p);g&&f(g)},onBlur:()=>{let m=ad(c);m?(u(m),f(m)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Rn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>f(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function hg({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=va(),o=((e||ar)[i]||ar[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,f=Ql(ya[i].filter(p=>!p.dup||p.c.toLowerCase()===o),p=>p.name),m=i==="walls"||i==="fronts";return(0,Rn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Rn.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Rn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:f.map(p=>{let g=p.c.toLowerCase()===o;return(0,Rn.jsxs)("button",{type:"button","data-swatch":i,"data-value":p.c,"aria-pressed":g,"aria-label":`${t}: ${p.name}`,onClick:()=>r(p.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Rn.jsx)(By,{surface:i,c:p.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Rn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:ug(i,p.c,e),border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Rn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:g?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:p.name})]},p.c)})}),m?(0,Rn.jsx)(ky,{surface:i,label:t,cur:o,onPick:r}):null]})}var Kr,Rn,ad,dg=Jr(()=>{Kr=sr(Uh());zm();km();_a();Vp();Rn=sr(eo());ad=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function nc(i){let t=(i&&i.worktop||"").toLowerCase(),e=ya.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:to(i,"worktop")}}function ld(i){let t=nc(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function zy(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let f=(n.length>1,"Worktop: "+u),m=Math.ceil(i.measureText(f).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let p=Math.round(20*r),g=m+o*2,_=s+o*2,C=Math.round(8*r);i.beginPath(),i.moveTo(p+C,c),i.arcTo(p+g,c,p+g,c+_,C),i.arcTo(p+g,c+_,p,c+_,C),i.arcTo(p,c+_,p,c,C),i.arcTo(p,c,p+g,c,C),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(f,p+o,c+o),c+=_+l}),i.restore()}function fg(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),zy(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var pg=Jr(()=>{_a()});function cd({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,I)=>({w:h,wi:I})).filter(({w:h})=>(h.units||[]).some(I=>Xh(I))),[s,o]=(0,ba.useState)(-1);(0,ba.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,ba.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],f={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,ye.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let m=u.w,p=Math.max(1,m.length),g=Math.max(i.ceiling,1),_=640,C=40,x=16,y=26,P=Math.min((_-C-12)/p,300/g),b=x+g*P+y,M=h=>C+h*P,R=h=>x+(g-h)*P,A=(m.units||[]).filter(h=>Xh(h)).slice().sort((h,I)=>h.from-I.from);return(0,ye.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,ye.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,ye.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,ye.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...f,border:h===u.wi?"2px solid #b87333":f.border},children:["Wall ",ua(h)]},h)),(0,ye.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...f,marginLeft:"auto"},children:"Close"})]}),(0,ye.jsxs)("svg",{viewBox:"0 0 "+_+" "+b,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+ua(u.wi),children:[(0,ye.jsx)("line",{x1:M(0),y1:R(0),x2:M(p),y2:R(0),stroke:"#555",strokeWidth:1.5}),(0,ye.jsx)("line",{className:"ward-elev-scale",x1:M(0)-6,y1:R(0),x2:M(0)-6,y2:R(g),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(g/500)+1},(h,I)=>I*500).map(h=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("line",{x1:M(0)-10,y1:R(h),x2:M(0)-6,y2:R(h),stroke:"#1f4f7a"}),(0,ye.jsx)("text",{x:M(0)-12,y:R(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,ye.jsx)("line",{x1:M(0),y1:R(g),x2:M(p),y2:R(g),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),A.map(h=>{let I=Ss(h,i.ceiling),z=I.bottom,N=I.bottom+I.height,V=18,tt=h.from+V,H=h.from+h.width-V,J=z+V,T=N-V,ot=qh(h,i.ceiling),j=H-tt;return(0,ye.jsxs)("g",{className:"ward-elev-bay","data-items":ot.length,children:[(0,ye.jsx)("rect",{x:M(h.from),y:R(N),width:h.width*P,height:I.height*P,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,ye.jsx)("rect",{x:M(tt),y:R(T),width:j*P,height:(T-J)*P,fill:"#fbf8f2"}),ot.map(G=>{let $=tt+(G.x??0),ht=G.w!==void 0||G.x!==void 0?Math.min(H,$+(G.w??j)):H,Mt=J+G.z;if(G.kind==="shelf")return(0,ye.jsx)("rect",{x:M($),y:R(Mt+18),width:(ht-$)*P,height:Math.max(1.5,18*P),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},G.id);if(G.kind==="rail")return(0,ye.jsxs)("g",{className:"ward-elev-rail",children:[(0,ye.jsx)("line",{x1:M($),y1:R(Mt),x2:M(ht),y2:R(Mt),stroke:"#5d6770",strokeWidth:2.5}),(0,ye.jsx)("circle",{cx:M($),cy:R(Mt),r:2.5,fill:"#5d6770"}),(0,ye.jsx)("circle",{cx:M(ht),cy:R(Mt),r:2.5,fill:"#5d6770"})]},G.id);if(G.kind==="drawer"){let Dt=G.n??3,jt=(G.h??Dt*192)/Dt;return(0,ye.jsx)("g",{children:Array.from({length:Dt},(lt,Rt)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:M($+6),y:R(Mt+(Rt+1)*jt-8),width:(ht-$-12)*P,height:(jt-8)*P,fill:G.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,ye.jsx)("rect",{x:M(($+ht)/2-40),y:R(Mt+Rt*jt+jt*.6),width:80*P,height:Math.max(1,12*P),fill:"#7e858c"})]},Rt))},G.id)}if(G.kind==="shoe"){let Dt=G.n??3,jt=(G.h??Dt*192)/Dt;return(0,ye.jsx)("g",{children:Array.from({length:Dt},(lt,Rt)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:M($),y:R(Mt+Rt*jt+16),width:(ht-$)*P,height:Math.max(1.2,16*P),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ht-$)/150)))},(Xt,_t)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:M($+16+_t*150),y:R(Mt+Rt*jt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][_t%3]}),(0,ye.jsx)("rect",{x:M($+74+_t*150),y:R(Mt+Rt*jt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][_t%3]})]},_t))]},Rt))},G.id)}if(G.kind==="basket")return(0,ye.jsx)("rect",{x:M($+10),y:R(Mt+(G.h??160)),width:(ht-$-20)*P,height:(G.h??160)*P,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},G.id);if(G.kind==="trouser")return(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:M($+6),y:R(Mt+18),width:(ht-$-12)*P,height:18*P,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ht-$)/70)))},(Dt,jt)=>(0,ye.jsx)("rect",{x:M($+24+jt*((ht-$-48)/Math.max(3,Math.min(8,Math.floor((ht-$)/70))))),y:R(Mt+10),width:24*P,height:Math.min(520,Mt-J-30)*P,fill:["#2e3948","#4d5259","#9e8f77"][jt%3]},jt))]},G.id);if(G.kind==="divider"){let Dt=tt+(G.x??j/2);return(0,ye.jsx)("rect",{x:M(Dt-9),y:R(Mt+(G.h??960)),width:18*P,height:(G.h??960)*P,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},G.id)}return null}),ot.filter(G=>G.kind!=="divider").map(G=>(0,ye.jsx)("text",{className:"ward-elev-h",x:M(H)-3,y:R(J+G.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(J+G.z)},"h"+G.id)),(0,ye.jsx)("text",{x:M(h.from+h.width/2),y:R(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,ye.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:A.map(h=>h.width+" mm: "+qh(h,i.ceiling).map(I=>xm(I).toLowerCase()+" "+Math.round(I.z)).join(", ")).join(" \xB7 ")})]})}var ba,ye,mg=Jr(()=>{ba=sr(Uh());om();_a();Cy();ye=sr(eo())});function Hy(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function E0(){let i=wo("canvas");return i.style.display="block",i}function gf(...i){let t="THREE."+i.shift();To?To("log",t,...i):console.log(t,...i)}function A0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=A0(i);let t="THREE."+i.shift();if(To)To("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=A0(i);let t="THREE."+i.shift();if(To)To("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ci(...i){let t=i.join(" ");t in gg||(gg[t]=!0,ue(...i))}function R0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function fl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Vy(i,t){return(i%t+t)%t}function hd(i,t,e){return(1-e)*i+e*t}function Ju(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Yy(){let i={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Oe&&(r.r=Br(r.r),r.g=Br(r.g),r.b=Br(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(r.r=bo(r.r),r.g=bo(r.g),r.b=bo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ia]:{primaries:t,whitePoint:n,transfer:Pa,toXYZ:yg,fromXYZ:_g,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:yg,fromXYZ:_g,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}function Br(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function pd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}function _d(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ad(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Es.fromArray(i,s);let l=r.x*Math.abs(Es.x)+r.y*Math.abs(Es.y)+r.z*Math.abs(Es.z),c=t.dot(Es),u=e.dot(Es),f=n.dot(Es);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function u_(i,t,e,n,r,s,o,l){let c;if(t.side===Pn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===yr,l),c===null)return null;bc.copy(l),bc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(bc);return u<e.near||u>e.far?null:{distance:u,point:bc.clone(),object:i}}function Mc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,pc),i.getVertexAttribute("position",c,mc),i.getVertexAttribute("position",u,gc);let f=u_(i,t,e,n,pc,mc,gc,Dg);if(f){let m=new it;Na.getBarycoord(Dg,pc,mc,gc,m),r&&(i.getVertexAttribute("uv",l,xc),i.getVertexAttribute("uv",c,yc),i.getVertexAttribute("uv",u,_c),f.uv=new me().addScaledVector(xc,m.x).addScaledVector(yc,m.y).addScaledVector(_c,m.z)),s&&(i.getVertexAttribute("uv1",l,xc),i.getVertexAttribute("uv1",c,yc),i.getVertexAttribute("uv1",u,_c),f.uv1=new me().addScaledVector(xc,m.x).addScaledVector(yc,m.y).addScaledVector(_c,m.z)),o&&(i.getVertexAttribute("normal",l,Ig),i.getVertexAttribute("normal",c,Pg),i.getVertexAttribute("normal",u,Lg),f.normal=new it().addScaledVector(Ig,m.x).addScaledVector(Pg,m.y).addScaledVector(Lg,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:l,b:c,c:u,normal:new it,materialIndex:0};Na.getNormal(pc,mc,gc,p.normal),f.face=p,f.barycoord=m}return f}function f_(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=P0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=y_(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let f=l,m=c;for(let p=e;p<r;p+=e){let g=i[p],_=i[p+1];g<l&&(l=g),_<c&&(c=_),g>f&&(f=g),_>m&&(m=_)}u=Math.max(f-l,m-c),u=u!==0?32767/u:0}return Ga(s,o,e,l,c,u,0),o}function P0(i,t,e,n,r){let s;if(r===C_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Og(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Og(o/n|0,i[o],i[o+1],s);return s&&Ro(s,s.next)&&(Xa(s),s=s.next),s}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ro(e,e.next)||sn(e.prev,e,e.next)===0)){if(Xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ga(i,t,e,n,r,s,o){if(!i)return;!o&&s&&S_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?m_(i,n,r,s):p_(i)){t.push(c.i,i.i,u.i),Xa(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=g_(Is(i),t),Ga(i,t,e,n,r,s,2)):o===2&&x_(i,t,e,n,r,s):Ga(Is(i),t,e,n,r,s,1);break}}}function p_(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,s,o),m=Math.min(l,c,u),p=Math.max(r,s,o),g=Math.max(l,c,u),_=n.next;for(;_!==t;){if(_.x>=f&&_.x<=p&&_.y>=m&&_.y<=g&&Ra(r,l,s,c,o,u,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function m_(i,t,e,n){let r=i.prev,s=i,o=i.next;if(sn(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,f=r.y,m=s.y,p=o.y,g=Math.min(l,c,u),_=Math.min(f,m,p),C=Math.max(l,c,u),x=Math.max(f,m,p),y=Bd(g,_,t,e,n),P=Bd(C,x,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=y&&M&&M.z<=P;){if(b.x>=g&&b.x<=C&&b.y>=_&&b.y<=x&&b!==r&&b!==o&&Ra(l,f,c,m,u,p,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=g&&M.x<=C&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Ra(l,f,c,m,u,p,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=y;){if(b.x>=g&&b.x<=C&&b.y>=_&&b.y<=x&&b!==r&&b!==o&&Ra(l,f,c,m,u,p,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=P;){if(M.x>=g&&M.x<=C&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Ra(l,f,c,m,u,p,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function g_(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Ro(n,r)&&D0(n,e,e.next,r)&&Va(n,r)&&Va(r,n)&&(t.push(n.i,e.i,r.i),Xa(e),Xa(e.next),e=i=r),e=e.next}while(e!==i);return Is(e)}function x_(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&E_(o,l)){let c=N0(o,l);o=Is(o,o.next),c=Is(c,c.next),Ga(o,t,e,n,r,s,0),Ga(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function y_(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=P0(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(T_(u))}r.sort(__);for(let s=0;s<r.length;s++)e=v_(r[s],e);return e}function __(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function v_(i,t){let e=b_(i,t);if(!e)return t;let n=N0(e,i);return Is(n,n.next),Is(e,e.next)}function b_(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Ro(i,e))return e;do{if(Ro(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&L0(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Va(e,i)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&M_(o,e)))&&(o=e,f=m)}e=e.next}while(e!==l);return o}function M_(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function S_(i,t,e,n){let r=i;do r.z===0&&(r.z=Bd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,w_(r)}function w_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Bd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function T_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function L0(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function Ra(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&L0(i,t,e,n,r,s,o,l)}function E_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A_(i,t)&&(Va(i,t)&&Va(t,i)&&R_(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Ro(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ro(i,t){return i.x===t.x&&i.y===t.y}function D0(i,t,e,n){let r=Ec(sn(i,t,e)),s=Ec(sn(i,t,n)),o=Ec(sn(e,n,i)),l=Ec(sn(e,n,t));return!!(r!==s&&o!==l||r===0&&Tc(i,e,t)||s===0&&Tc(i,n,t)||o===0&&Tc(e,i,n)||l===0&&Tc(e,t,n))}function Tc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ec(i){return i>0?1:i<0?-1:0}function A_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&D0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Va(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function R_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function N0(i,t){let e=kd(i.i,i.x,i.y),n=kd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Og(i,t,e,n){let r=kd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function Bg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(zg(r))r.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(zg(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let r in n)t[r]=n[r]}return t}function zg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function xo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function F0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function D_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function N_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=F0(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=D_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Hg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Gg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function bf(i,t,e,n){let r=G_(n);switch(e){case uf:return i*t;case gu:return i*t/r.components*r.byteLength;case xu:return i*t/r.components*r.byteLength;case us:return i*t*2/r.components*r.byteLength;case yu:return i*t*2/r.components*r.byteLength;case hf:return i*t*3/r.components*r.byteLength;case Zi:return i*t*4/r.components*r.byteLength;case _u:return i*t*4/r.components*r.byteLength;case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bu:case Su:return Math.max(i,16)*Math.max(t,8)/4;case vu:case Mu:return Math.max(i,8)*Math.max(t,8)/2;case wu:case Tu:case Au:case Ru:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eu:case ul:case Cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ku:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vu:case Xu:case qu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yu:case $u:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hl:case Zu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G_(i){switch(i){case si:case of:return{byteLength:1,components:1};case Uo:case af:case $i:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Yi:case fu:case xi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var $g,Xd,Zg,nl,uu,Do,yr,Pn,Wn,Ls,No,qd,Yd,$d,Jg,Ds,Kg,Qg,jg,t0,e0,n0,i0,r0,Zd,Jd,s0,o0,a0,l0,c0,u0,h0,d0,f0,Nc,Uc,Fc,Mo,Oc,Bc,kc,zc,hu,p0,m0,_r,Kd,Qd,jd,il,tf,ef,nf,rf,Wr,cs,rl,sl,Jn,Cn,Hc,on,du,sf,Kn,g0,Ns,si,of,af,Uo,fu,Yi,xi,$i,pu,mu,Us,lf,cf,uf,hf,Zi,ur,vr,gu,xu,us,yu,_u,ol,al,ll,cl,vu,bu,Mu,Su,wu,Tu,Eu,Au,Ru,ul,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Wu,Gu,Vu,Xu,qu,Yu,$u,hl,Zu,Ca,Wc,Pc,Nd,Ud,Fd,Od,x0,dl,y0,Ji,un,Ia,Pa,Oe,Lc,_0,v0,b0,M0,df,S0,w0,ff,pf,T0,mf,Ri,So,Wy,gg,To,C0,hr,On,ud,Gc,Mf,me,dr,Sf,it,dd,xg,wf,ge,fd,yg,_g,we,so,Vc,$y,Eo,Zy,md,zn,Tf,qe,Xc,mi,La,qc,cu,We,oo,Hi,Jy,Ky,Qr,ic,fi,vg,bg,fr,Da,Qy,Mg,ao,Dr,rc,Ma,jy,t_,Sg,wg,Tg,Eg,e_,lo,gd,xd,yd,Hn,ri,n_,Ao,I0,Wi,ws,se,Bn,Cs,Gi,Nr,vd,Ur,co,uo,Ag,bd,Md,Sd,wd,Td,Ed,Na,pr,Fr,Vi,sc,ho,fo,po,jr,ts,Ts,Sa,oc,ac,Es,i_,gn,lc,r_,qi,Ua,Fa,In,s_,wa,Rd,ns,o_,Ai,Cd,mo,pi,Ta,lr,cc,uc,mr,Id,a_,l_,Xi,c_,kr,Or,Pd,hc,dc,Yc,is,Rg,As,fc,Cg,pc,mc,gc,Ig,Pg,Lg,xc,yc,_c,Ld,vc,Dg,bc,cn,Oa,Ba,go,Ng,Sc,Ug,h_,Ea,Aa,ka,Rs,d_,wc,rs,Fg,$c,za,gr,zr,Ha,Wa,ss,zd,qa,Ya,U0,P_,L_,xr,Zc,Hr,$a,Za,Jc,Kc,os,Qc,jc,tu,eu,gi,as,nu,iu,ru,Ja,ls,su,Dc,ou,O0,Co,yo,au,Ka,Io,Qa,Dd,Vg,Xg,ja,Rc,Cc,cr,tl,es,qg,Yg,kn,Hd,Ps,el,Wd,Po,_o,vo,Lo,lu,_f,U_,vf,F_,O_,B_,k_,z_,H_,W_,Ic,Gd,Ke,c1,Ef,Vd,Af=Jr(()=>{$g=0,Xd=1,Zg=2,nl=1,uu=2,Do=3,yr=0,Pn=1,Wn=2,Ls=0,No=1,qd=2,Yd=3,$d=4,Jg=5,Ds=100,Kg=101,Qg=102,jg=103,t0=104,e0=200,n0=201,i0=202,r0=203,Zd=204,Jd=205,s0=206,o0=207,a0=208,l0=209,c0=210,u0=211,h0=212,d0=213,f0=214,Nc=0,Uc=1,Fc=2,Mo=3,Oc=4,Bc=5,kc=6,zc=7,hu=0,p0=1,m0=2,_r=0,Kd=1,Qd=2,jd=3,il=4,tf=5,ef=6,nf=7,rf=300,Wr=301,cs=302,rl=303,sl=304,Jn=1e3,Cn=1001,Hc=1002,on=1003,du=1004,sf=1005,Kn=1006,g0=1007,Ns=1008,si=1009,of=1010,af=1011,Uo=1012,fu=1013,Yi=1014,xi=1015,$i=1016,pu=1017,mu=1018,Us=1020,lf=35902,cf=35899,uf=1021,hf=1022,Zi=1023,ur=1026,vr=1027,gu=1028,xu=1029,us=1030,yu=1031,_u=1033,ol=33776,al=33777,ll=33778,cl=33779,vu=35840,bu=35841,Mu=35842,Su=35843,wu=36196,Tu=37492,Eu=37496,Au=37488,Ru=37489,ul=37490,Cu=37491,Iu=37808,Pu=37809,Lu=37810,Du=37811,Nu=37812,Uu=37813,Fu=37814,Ou=37815,Bu=37816,ku=37817,zu=37818,Hu=37819,Wu=37820,Gu=37821,Vu=36492,Xu=36494,qu=36495,Yu=36283,$u=36284,hl=36285,Zu=36286,Ca=2300,Wc=2301,Pc=2302,Nd=2303,Ud=2400,Fd=2401,Od=2402,x0=3200,dl=0,y0=1,Ji="",un="srgb",Ia="srgb-linear",Pa="linear",Oe="srgb",Lc=7680,_0=519,v0=512,b0=513,M0=514,df=515,S0=516,w0=517,ff=518,pf=519,T0=35044,mf="300 es",Ri=2e3,So=2001;Wy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wy.Float16Array=Float16Array);gg={},To=null;C0={[Nc]:Nc,[Fc]:kc,[Oc]:Oc,[Mo]:Bc,[Uc]:Uc,[kc]:Fc,[zc]:zc,[Bc]:Mo},hr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=Math.PI/180,Gc=180/Math.PI;Mf=class Mf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mf.prototype.isVector2=!0;me=Mf,dr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],f=n[r+2],m=n[r+3],p=s[o+0],g=s[o+1],_=s[o+2],C=s[o+3];if(m!==C||c!==p||u!==g||f!==_){let x=c*p+u*g+f*_+m*C;x<0&&(p=-p,g=-g,_=-_,C=-C,x=-x);let y=1-l;if(x<.9995){let P=Math.acos(x),b=Math.sin(P);y=Math.sin(y*P)/b,l=Math.sin(l*P)/b,c=c*y+p*l,u=u*y+g*l,f=f*y+_*l,m=m*y+C*l}else{c=c*y+p*l,u=u*y+g*l,f=f*y+_*l,m=m*y+C*l;let P=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=P,u*=P,f*=P,m*=P}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o],p=s[o+1],g=s[o+2],_=s[o+3];return t[e]=l*_+f*m+c*g-u*p,t[e+1]=c*_+f*p+u*m-l*g,t[e+2]=u*_+f*g+l*p-c*m,t[e+3]=f*_-l*m-c*p-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),m=l(s/2),p=c(n/2),g=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=p*f*m+u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m-p*g*_;break;case"YXZ":this._x=p*f*m+u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m+p*g*_;break;case"ZXY":this._x=p*f*m-u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m-p*g*_;break;case"ZYX":this._x=p*f*m-u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m+p*g*_;break;case"YZX":this._x=p*f*m+u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m-p*g*_;break;case"XZY":this._x=p*f*m-u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m+p*g*_;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],f=e[6],m=e[10],p=n+l+m;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-c)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(f-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-r*l,this._w=o*f-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sf=class Sf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),f=2*(l*e-s*r),m=2*(s*n-o*e);return this.x=e+c*u+o*m-l*f,this.y=n+c*f+l*u-s*m,this.z=r+c*m+s*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dd.copy(this).projectOnVector(t),this.sub(dd)}reflect(t){return this.sub(dd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sf.prototype.isVector3=!0;it=Sf,dd=new it,xg=new dr,wf=class wf{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],m=n[7],p=n[2],g=n[5],_=n[8],C=r[0],x=r[3],y=r[6],P=r[1],b=r[4],M=r[7],R=r[2],A=r[5],h=r[8];return s[0]=o*C+l*P+c*R,s[3]=o*x+l*b+c*A,s[6]=o*y+l*M+c*h,s[1]=u*C+f*P+m*R,s[4]=u*x+f*b+m*A,s[7]=u*y+f*M+m*h,s[2]=p*C+g*P+_*R,s[5]=p*x+g*b+_*A,s[8]=p*y+g*M+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*s*f+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=f*o-l*u,p=l*c-f*s,g=u*s-o*c,_=e*m+n*p+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/_;return t[0]=m*C,t[1]=(r*u-f*n)*C,t[2]=(l*n-r*o)*C,t[3]=p*C,t[4]=(f*e-r*c)*C,t[5]=(r*s-l*e)*C,t[6]=g*C,t[7]=(n*c-u*e)*C,t[8]=(o*e-n*s)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fd.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fd.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wf.prototype.isMatrix3=!0;ge=wf,fd=new ge,yg=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=Yy();Vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{so===void 0&&(so=wo("canvas")),so.width=t.width,so.height=t.height;let r=so.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=so}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Br(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Br(e[n]/255)*255):e[n]=Br(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$y=0,Eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=fl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(pd(r[o].image)):s.push(pd(r[o]))}else s=pd(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Zy=0,md=new it,zn=class i extends hr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Kn,o=Ns,l=Zi,c=si,u=i.DEFAULT_ANISOTROPY,f=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=fl(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=rf;zn.DEFAULT_ANISOTROPY=1;Tf=class Tf{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],f=c[4],m=c[8],p=c[1],g=c[5],_=c[9],C=c[2],x=c[6],y=c[10];if(Math.abs(f-p)<.01&&Math.abs(m-C)<.01&&Math.abs(_-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+C)<.1&&Math.abs(_+x)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(u+1)/2,M=(g+1)/2,R=(y+1)/2,A=(f+p)/4,h=(m+C)/4,I=(_+x)/4;return b>M&&b>R?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=h/n):M>R?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=A/r,s=I/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=h/s,r=I/s),this.set(n,r,s,e),this}let P=Math.sqrt((x-_)*(x-_)+(m-C)*(m-C)+(p-f)*(p-f));return Math.abs(P)<.001&&(P=1),this.x=(x-_)/P,this.y=(m-C)/P,this.z=(p-f)/P,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tf.prototype.isVector4=!0;qe=Tf,Xc=class extends hr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Eo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},La=class extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},qc=class extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},cu=class cu{constructor(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x)}set(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=f,y[10]=m,y[14]=p,y[3]=g,y[7]=_,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/oo.setFromMatrixColumn(t,0).length(),s=1/oo.setFromMatrixColumn(t,1).length(),o=1/oo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let p=o*f,g=o*m,_=l*f,C=l*m;e[0]=c*f,e[4]=-c*m,e[8]=u,e[1]=g+_*u,e[5]=p-C*u,e[9]=-l*c,e[2]=C-p*u,e[6]=_+g*u,e[10]=o*c}else if(t.order==="YXZ"){let p=c*f,g=c*m,_=u*f,C=u*m;e[0]=p+C*l,e[4]=_*l-g,e[8]=o*u,e[1]=o*m,e[5]=o*f,e[9]=-l,e[2]=g*l-_,e[6]=C+p*l,e[10]=o*c}else if(t.order==="ZXY"){let p=c*f,g=c*m,_=u*f,C=u*m;e[0]=p-C*l,e[4]=-o*m,e[8]=_+g*l,e[1]=g+_*l,e[5]=o*f,e[9]=C-p*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let p=o*f,g=o*m,_=l*f,C=l*m;e[0]=c*f,e[4]=_*u-g,e[8]=p*u+C,e[1]=c*m,e[5]=C*u+p,e[9]=g*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*u,_=l*c,C=l*u;e[0]=c*f,e[4]=C-p*m,e[8]=_*m+g,e[1]=m,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=g*m+_,e[10]=p-C*m}else if(t.order==="XZY"){let p=o*c,g=o*u,_=l*c,C=l*u;e[0]=c*f,e[4]=-m,e[8]=u*f,e[1]=p*m+C,e[5]=o*f,e[9]=g*m-_,e[2]=_*m-g,e[6]=l*f,e[10]=C*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jy,t,Ky)}lookAt(t,e,n){let r=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Qr.crossVectors(n,fi),Qr.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Qr.crossVectors(n,fi)),Qr.normalize(),ic.crossVectors(fi,Qr),r[0]=Qr.x,r[4]=ic.x,r[8]=fi.x,r[1]=Qr.y,r[5]=ic.y,r[9]=fi.y,r[2]=Qr.z,r[6]=ic.z,r[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],m=n[5],p=n[9],g=n[13],_=n[2],C=n[6],x=n[10],y=n[14],P=n[3],b=n[7],M=n[11],R=n[15],A=r[0],h=r[4],I=r[8],z=r[12],N=r[1],V=r[5],tt=r[9],H=r[13],J=r[2],T=r[6],ot=r[10],j=r[14],G=r[3],$=r[7],ht=r[11],Mt=r[15];return s[0]=o*A+l*N+c*J+u*G,s[4]=o*h+l*V+c*T+u*$,s[8]=o*I+l*tt+c*ot+u*ht,s[12]=o*z+l*H+c*j+u*Mt,s[1]=f*A+m*N+p*J+g*G,s[5]=f*h+m*V+p*T+g*$,s[9]=f*I+m*tt+p*ot+g*ht,s[13]=f*z+m*H+p*j+g*Mt,s[2]=_*A+C*N+x*J+y*G,s[6]=_*h+C*V+x*T+y*$,s[10]=_*I+C*tt+x*ot+y*ht,s[14]=_*z+C*H+x*j+y*Mt,s[3]=P*A+b*N+M*J+R*G,s[7]=P*h+b*V+M*T+R*$,s[11]=P*I+b*tt+M*ot+R*ht,s[15]=P*z+b*H+M*j+R*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],f=t[2],m=t[6],p=t[10],g=t[14],_=t[3],C=t[7],x=t[11],y=t[15],P=c*g-u*p,b=l*g-u*m,M=l*p-c*m,R=o*g-u*f,A=o*p-c*f,h=o*m-l*f;return e*(C*P-x*b+y*M)-n*(_*P-x*R+y*A)+r*(_*b-C*R+y*h)-s*(_*M-C*A+x*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(s*f-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=t[9],p=t[10],g=t[11],_=t[12],C=t[13],x=t[14],y=t[15],P=e*l-n*o,b=e*c-r*o,M=e*u-s*o,R=n*c-r*l,A=n*u-s*l,h=r*u-s*c,I=f*C-m*_,z=f*x-p*_,N=f*y-g*_,V=m*x-p*C,tt=m*y-g*C,H=p*y-g*x,J=P*H-b*tt+M*V+R*N-A*z+h*I;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/J;return t[0]=(l*H-c*tt+u*V)*T,t[1]=(r*tt-n*H-s*V)*T,t[2]=(C*h-x*A+y*R)*T,t[3]=(p*A-m*h-g*R)*T,t[4]=(c*N-o*H-u*z)*T,t[5]=(e*H-r*N+s*z)*T,t[6]=(x*M-_*h-y*b)*T,t[7]=(f*h-p*M+g*b)*T,t[8]=(o*tt-l*N+u*I)*T,t[9]=(n*N-e*tt-s*I)*T,t[10]=(_*A-C*M+y*P)*T,t[11]=(m*M-f*A-g*P)*T,t[12]=(l*z-o*V-c*I)*T,t[13]=(e*V-n*z+r*I)*T,t[14]=(C*b-_*R-x*P)*T,t[15]=(f*R-m*b+p*P)*T,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,f=o+o,m=l+l,p=s*u,g=s*f,_=s*m,C=o*f,x=o*m,y=l*m,P=c*u,b=c*f,M=c*m,R=n.x,A=n.y,h=n.z;return r[0]=(1-(C+y))*R,r[1]=(g+M)*R,r[2]=(_-b)*R,r[3]=0,r[4]=(g-M)*A,r[5]=(1-(p+y))*A,r[6]=(x+P)*A,r[7]=0,r[8]=(_+b)*h,r[9]=(x-P)*h,r[10]=(1-(p+C))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=oo.set(r[0],r[1],r[2]).length(),l=oo.set(r[4],r[5],r[6]).length(),c=oo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Hi.copy(this);let u=1/o,f=1/l,m=1/c;return Hi.elements[0]*=u,Hi.elements[1]*=u,Hi.elements[2]*=u,Hi.elements[4]*=f,Hi.elements[5]*=f,Hi.elements[6]*=f,Hi.elements[8]*=m,Hi.elements[9]*=m,Hi.elements[10]*=m,e.setFromRotationMatrix(Hi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=Ri,c=!1){let u=this.elements,f=2*s/(e-t),m=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),_,C;if(c)_=s/(o-s),C=o*s/(o-s);else if(l===Ri)_=-(o+s)/(o-s),C=-2*o*s/(o-s);else if(l===So)_=-o/(o-s),C=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=C,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=Ri,c=!1){let u=this.elements,f=2/(e-t),m=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),_,C;if(c)_=1/(o-s),C=o/(o-s);else if(l===Ri)_=-2/(o-s),C=-(o+s)/(o-s);else if(l===So)_=-1/(o-s),C=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=C,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cu.prototype.isMatrix4=!0;We=cu,oo=new it,Hi=new We,Jy=new it(0,0,0),Ky=new it(1,1,1),Qr=new it,ic=new it,fi=new it,vg=new We,bg=new dr,fr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],m=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bg.setFromEuler(this),this.setFromQuaternion(bg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qy=0,Mg=new it,ao=new dr,Dr=new We,rc=new it,Ma=new it,jy=new it,t_=new dr,Sg=new it(1,0,0),wg=new it(0,1,0),Tg=new it(0,0,1),Eg={type:"added"},e_={type:"removed"},lo={type:"childadded",child:null},gd={type:"childremoved",child:null},xd=!0,yd=!0,Hn=class i extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new fr,n=new dr,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new ge}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=xd,this.matrixWorldAutoUpdate=yd,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(Sg,t)}rotateY(t){return this.rotateOnAxis(wg,t)}rotateZ(t){return this.rotateOnAxis(Tg,t)}translateOnAxis(t,e){return Mg.copy(t).applyQuaternion(this.quaternion),this.position.add(Mg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sg,t)}translateY(t){return this.translateOnAxis(wg,t)}translateZ(t){return this.translateOnAxis(Tg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rc.copy(t):rc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(Ma,rc,this.up):Dr.lookAt(rc,Ma,this.up),this.quaternion.setFromRotationMatrix(Dr),r&&(Dr.extractRotation(r.matrixWorld),ao.setFromRotationMatrix(Dr),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eg),lo.child=t,this.dispatchEvent(lo),lo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e_),gd.child=t,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eg),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,jy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),f=o(t.images),m=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd=t}};Hn.DEFAULT_UP=new it(0,1,0);ri=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},n_={type:"move"},Ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let C of t.hand.values()){let x=e.getJointPose(C,n),y=this._getHandJoint(u,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=f.position.distanceTo(m.position),g=.02,_=.005;u.inputState.pinching&&p>g+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=g-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ws={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=we.workingColorSpace){if(t=Vy(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=_d(o,s,t+1/3),this.g=_d(o,s,t),this.b=_d(o,s,t-1/3)}return we.colorSpaceToWorking(this,r),this}setStyle(t,e=un){function n(s){s!==void 0&&parseFloat(s)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=I0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return we.workingToColorSpace(Bn.copy(this),t),Math.round(Se(Bn.r*255,0,255))*65536+Math.round(Se(Bn.g*255,0,255))*256+Math.round(Se(Bn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,f=(l+o)/2;if(l===o)c=0,u=0;else{let m=o-l;switch(u=f<=.5?m/(o+l):m/(2-o-l),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=un){we.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,r=Bn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ws),Wi.s===0&&(Wi.h=ws.h),ws.s===0&&(ws.h=Wi.h);let n=hd(Wi.h,ws.h,e),r=hd(Wi.s,ws.s,e),s=hd(Wi.l,ws.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new se;se.NAMES=I0;Cs=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gi=new it,Nr=new it,vd=new it,Ur=new it,co=new it,uo=new it,Ag=new it,bd=new it,Md=new it,Sd=new it,wd=new qe,Td=new qe,Ed=new qe,Na=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Gi.subVectors(t,e),r.cross(Gi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Gi.subVectors(r,e),Nr.subVectors(n,e),vd.subVectors(t,e);let o=Gi.dot(Gi),l=Gi.dot(Nr),c=Gi.dot(vd),u=Nr.dot(Nr),f=Nr.dot(vd),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;let p=1/m,g=(u*c-l*f)*p,_=(o*f-l*c)*p;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Ur)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ur.x),c.addScaledVector(o,Ur.y),c.addScaledVector(l,Ur.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return wd.setScalar(0),Td.setScalar(0),Ed.setScalar(0),wd.fromBufferAttribute(t,e),Td.fromBufferAttribute(t,n),Ed.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(wd,s.x),o.addScaledVector(Td,s.y),o.addScaledVector(Ed,s.z),o}static isFrontFacing(t,e,n,r){return Gi.subVectors(n,e),Nr.subVectors(t,e),Gi.cross(Nr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),Gi.cross(Nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;co.subVectors(r,n),uo.subVectors(s,n),bd.subVectors(t,n);let c=co.dot(bd),u=uo.dot(bd);if(c<=0&&u<=0)return e.copy(n);Md.subVectors(t,r);let f=co.dot(Md),m=uo.dot(Md);if(f>=0&&m<=f)return e.copy(r);let p=c*m-f*u;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(co,o);Sd.subVectors(t,s);let g=co.dot(Sd),_=uo.dot(Sd);if(_>=0&&g<=_)return e.copy(s);let C=g*u-c*_;if(C<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(uo,l);let x=f*_-g*m;if(x<=0&&m-f>=0&&g-_>=0)return Ag.subVectors(s,r),l=(m-f)/(m-f+(g-_)),e.copy(r).addScaledVector(Ag,l);let y=1/(x+C+p);return o=C*y,l=p*y,e.copy(n).addScaledVector(co,o).addScaledVector(uo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Vi):Vi.fromBufferAttribute(s,o),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sa),oc.subVectors(this.max,Sa),ho.subVectors(t.a,Sa),fo.subVectors(t.b,Sa),po.subVectors(t.c,Sa),!Ad(i_,ho,fo,po,oc)))return!1;jr.subVectors(fo,ho),ts.subVectors(po,fo),Ts.subVectors(ho,po);let e=[0,-jr.z,jr.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,jr.z,0,-jr.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-jr.y,jr.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return Ad(e,ho,fo,po,oc)?(ac.crossVectors(jr,ts),e=[ac.x,ac.y,ac.z],Ad(e,ho,fo,po,oc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fr=[new it,new it,new it,new it,new it,new it,new it,new it],Vi=new it,sc=new pr,ho=new it,fo=new it,po=new it,jr=new it,ts=new it,Ts=new it,Sa=new it,oc=new it,ac=new it,Es=new it,i_=[1,0,0,0,1,0,0,0,1];gn=new it,lc=new me,r_=0,qi=class extends hr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=T0,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?xf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qy(t,this.array)}},Ua=class extends qi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Fa=class extends qi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},In=class extends qi{constructor(t,e,n){super(new Float32Array(t),e,n)}},s_=new pr,wa=new it,Rd=new it,ns=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s_.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(wa,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(Rd)),this.expandByPoint(wa.copy(t.center).sub(Rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},o_=0,Ai=new We,Cd=new Hn,mo=new it,pi=new pr,Ta=new pr,lr=new it,cc=new it,uc=new it,mr=class i extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hy(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ge().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,n){return Ai.makeTranslation(t,e,n),this.applyMatrix4(Ai),this}scale(t,e,n){return Ai.makeScale(t,e,n),this.applyMatrix4(Ai),this}lookAt(t){return Cd.lookAt(t),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new In(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(cc.addVectors(this.boundingBox.min,pi.min),uc.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(cc),this.boundingBox.expandByPoint(uc)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Ta.setFromBufferAttribute(l),this.morphTargetsRelative?(cc.addVectors(pi.min,Ta.min),uc.addVectors(pi.max,Ta.max),pi.expandByPoint(cc),pi.expandByPoint(uc)):(pi.expandByPoint(Ta.min),pi.expandByPoint(Ta.max))}pi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)lr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(lr));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)lr.fromBufferAttribute(l,u),c&&(mo.fromBufferAttribute(t,u),lr.add(mo)),r=Math.max(r,n.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new qi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let z=0;z<n.count;z++)l[z]=new it,c[z]=new it;let f=new it,m=new it,p=new it,g=new me,_=new me,C=new me,x=new it,y=new it;function P(z,N,V){u[z]=u[N]=u[V]=1,f.fromBufferAttribute(n,z),m.fromBufferAttribute(n,N),p.fromBufferAttribute(n,V),g.fromBufferAttribute(s,z),_.fromBufferAttribute(s,N),C.fromBufferAttribute(s,V),m.sub(f),p.sub(f),_.sub(g),C.sub(g);let tt=1/(_.x*C.y-C.x*_.y);isFinite(tt)&&(x.copy(m).multiplyScalar(C.y).addScaledVector(p,-_.y).multiplyScalar(tt),y.copy(p).multiplyScalar(_.x).addScaledVector(m,-C.x).multiplyScalar(tt),l[z].add(x),l[N].add(x),l[V].add(x),c[z].add(y),c[N].add(y),c[V].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let z=0,N=b.length;z<N;++z){let V=b[z],tt=V.start,H=V.count;for(let J=tt,T=Math.min(t.count,tt+H);J<T;J+=3)P(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let M=new it,R=new it,A=new it,h=new it;function I(z){A.fromBufferAttribute(r,z),h.copy(A);let N=l[z];M.copy(N),M.sub(A.multiplyScalar(A.dot(N))).normalize(),M.lengthSq()===0&&(Math.abs(h.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(h,M).normalize()),R.crossVectors(h,N);let tt=R.dot(c[z])<0?-1:1;o.setXYZW(z,M.x,M.y,M.z,tt)}for(let z=0,N=n.count;z<N;++z)u[z]&&I(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,f=new it,m=new it;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),C=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,C),o.fromBufferAttribute(e,x),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,x),l.add(f),c.add(f),u.add(f),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)lr.fromBufferAttribute(t,e),lr.normalize(),t.setXYZ(e,lr.x,lr.y,lr.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,m=l.normalized,p=new u.constructor(c.length*f),g=0,_=0;for(let C=0,x=c.length;C<x;C++){l.isInterleavedBufferAttribute?g=c[C]*l.data.stride+l.offset:g=c[C]*f;for(let y=0;y<f;y++)p[_++]=u[g++]}return new qi(p,f,m)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,m=u.length;f<m;f++){let p=u[f],g=t(p,n);c.push(g)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let m=0,p=u.length;m<p;m++){let g=u[m];f.push(g.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],m=s[u];for(let p=0,g=m.length;p<g;p++)f.push(m[p].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Id=new it,a_=new it,l_=new ge,Xi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Id.subVectors(n,e).cross(a_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Id),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l_.getNormalMatrix(t),r=this.coplanarPoint(Id).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},c_=0,kr=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=fl(),this.name="",this.type="Material",this.blending=No,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Jd,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lc,this.stencilZFail=Lc,this.stencilZPass=Lc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Or=new it,Pd=new it,hc=new it,dc=new it,Yc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Or.copy(this.origin).addScaledVector(this.direction,e),Or.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Pd.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),dc.copy(this.origin).sub(Pd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(hc),l=dc.dot(this.direction),c=-dc.dot(hc),u=dc.lengthSq(),f=Math.abs(1-o*o),m,p,g,_;if(f>0)if(m=o*c-l,p=o*l-c,_=s*f,m>=0)if(p>=-_)if(p<=_){let C=1/f;m*=C,p*=C,g=m*(m+o*p+2*l)+p*(o*m+p+2*c)+u}else p=s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;else p=-s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;else p<=-_?(m=Math.max(0,-(-o*s+l)),p=m>0?-s:Math.min(Math.max(-s,-c),s),g=-m*m+p*(p+2*c)+u):p<=_?(m=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+u):(m=Math.max(0,-(o*s+l)),p=m>0?s:Math.min(Math.max(-s,-c),s),g=-m*m+p*(p+2*c)+u);else p=o>0?-s:s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Pd).addScaledVector(hc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Or.subVectors(t.center,this.origin);let n=Or.dot(this.direction),r=Or.dot(Or)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,r=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,r=(t.min.x-p.x)*u),f>=0?(s=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(s=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(t.min.z-p.z)*m,c=(t.max.z-p.z)*m):(l=(t.max.z-p.z)*m,c=(t.min.z-p.z)*m),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Or)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,m=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,C=e.y-o.y,x=e.z-o.z,y=n.x-o.x,P=n.y-o.y,b=n.z-o.z,M=Math.abs(c),R=Math.abs(u),A=Math.abs(f),h,I,z,N,V,tt,H,J,T,ot,j,G;if(M>=R&&M>=A?(z=c,tt=m,T=_,G=y,c>=0?(h=u,I=f,N=p,V=g,H=C,J=x,ot=P,j=b):(h=f,I=u,N=g,V=p,H=x,J=C,ot=b,j=P)):R>=A?(z=u,tt=p,T=C,G=P,u>=0?(h=f,I=c,N=g,V=m,H=x,J=_,ot=b,j=y):(h=c,I=f,N=m,V=g,H=_,J=x,ot=y,j=b)):(z=f,tt=g,T=x,G=b,f>=0?(h=c,I=u,N=m,V=p,H=_,J=C,ot=y,j=P):(h=u,I=c,N=p,V=m,H=C,J=_,ot=P,j=y)),z===0)return null;let $=h/z,ht=I/z,Mt=1/z,Dt=N-$*tt,jt=V-ht*tt,lt=H-$*T,Rt=J-ht*T,Xt=ot-$*G,_t=j-ht*G,Ut=Xt*Rt-_t*lt,ae=Dt*_t-jt*Xt,en=lt*jt-Rt*Dt;if(r){if(Ut<0||ae<0||en<0)return null}else if((Ut<0||ae<0||en<0)&&(Ut>0||ae>0||en>0))return null;let ie=Ut+ae+en;if(ie===0)return null;let Pe=Mt*(Ut*tt+ae*T+en*G);return(ie>0?Pe<0:Pe>0)?null:this.at(Pe/ie,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends kr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rg=new We,As=new Yc,fc=new ns,Cg=new it,pc=new it,mc=new it,gc=new it,Ig=new it,Pg=new it,Lg=new it,xc=new me,yc=new me,_c=new me,Ld=new qe,vc=new qe,Dg=new it,bc=new it,cn=class extends Hn{constructor(t=new mr,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){vc.setScalar(0);for(let u=0,f=o.length;u<f;u++){let m=c[u];m!==0&&(Ld.fromBufferAttribute(o[u],e),l?vc.addScaledVector(Ld,m):vc.addScaledVector(Ld.sub(n),m))}n.add(vc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),As.copy(t.ray).recast(t.near),!(fc.containsPoint(As.origin)===!1&&(As.intersectSphere(fc,Cg)===null||As.origin.distanceToSquared(Cg)>(t.far-t.near)**2))&&(Rg.copy(s).invert(),As.copy(t.ray).applyMatrix4(Rg),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,p=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,C=p.length;_<C;_++){let x=p[_],y=o[x.materialIndex],P=Math.max(x.start,g.start),b=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let M=P,R=b;M<R;M+=3){let A=l.getX(M),h=l.getX(M+1),I=l.getX(M+2);r=Mc(this,y,t,n,u,f,m,A,h,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),C=Math.min(l.count,g.start+g.count);for(let x=_,y=C;x<y;x+=3){let P=l.getX(x),b=l.getX(x+1),M=l.getX(x+2);r=Mc(this,o,t,n,u,f,m,P,b,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,C=p.length;_<C;_++){let x=p[_],y=o[x.materialIndex],P=Math.max(x.start,g.start),b=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let M=P,R=b;M<R;M+=3){let A=M,h=M+1,I=M+2;r=Mc(this,y,t,n,u,f,m,A,h,I),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let x=_,y=C;x<y;x+=3){let P=x,b=x+1,M=x+2;r=Mc(this,o,t,n,u,f,m,P,b,M),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};Oa=class extends zn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=on,f=on,m,p){super(null,o,l,c,u,f,r,s,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ba=class extends qi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},go=new We,Ng=new We,Sc=[],Ug=new pr,h_=new We,Ea=new cn,Aa=new ns,ka=class extends cn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,h_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),Ug.copy(t.boundingBox).applyMatrix4(go),this.boundingBox.union(Ug)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,go),Aa.copy(t.boundingSphere).applyMatrix4(go),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,go),Ng.multiplyMatrices(n,go),Ea.matrixWorld=Ng,Ea.raycast(t,Sc);for(let o=0,l=Sc.length;o<l;o++){let c=Sc[o];c.instanceId=s,c.object=this,e.push(c)}Sc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(r*this.count),r,this.count,gu,xi));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new ns,d_=new me(.5,.5),wc=new it,rs=class{constructor(t=new Xi,e=new Xi,n=new Xi,r=new Xi,s=new Xi,o=new Xi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],m=s[5],p=s[6],g=s[7],_=s[8],C=s[9],x=s[10],y=s[11],P=s[12],b=s[13],M=s[14],R=s[15];if(r[0].setComponents(u-o,g-f,y-_,R-P).normalize(),r[1].setComponents(u+o,g+f,y+_,R+P).normalize(),r[2].setComponents(u+l,g+m,y+C,R+b).normalize(),r[3].setComponents(u-l,g-m,y-C,R-b).normalize(),n)r[4].setComponents(c,p,x,M).normalize(),r[5].setComponents(u-c,g-p,y-x,R-M).normalize();else if(r[4].setComponents(u-c,g-p,y-x,R-M).normalize(),e===Ri)r[5].setComponents(u+c,g+p,y+x,R+M).normalize();else if(e===So)r[5].setComponents(c,p,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=d_.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(wc.x=r.normal.x>0?t.max.x:t.min.x,wc.y=r.normal.y>0?t.max.y:t.min.y,wc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fg=new We,$c=class i{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new rs),n[r].setFromProjectionMatrix(Fg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new rs),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},za=class extends zn{constructor(t=[],e=Wr,n,r,s,o,l,c,u,f){super(t,e,n,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gr=class extends zn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends zn{constructor(t,e,n=Yi,r,s,o,l=on,c=on,u,f=ur,m=1){if(f!==ur&&f!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,r,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends zr{constructor(t,e=Yi,n=Wr,r,s,o=on,l=on,c,u=ur){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ss=class i extends mr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],m=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new In(u,3)),this.setAttribute("normal",new In(f,3)),this.setAttribute("uv",new In(m,2));function _(C,x,y,P,b,M,R,A,h,I,z){let N=M/h,V=R/I,tt=M/2,H=R/2,J=A/2,T=h+1,ot=I+1,j=0,G=0,$=new it;for(let ht=0;ht<ot;ht++){let Mt=ht*V-H;for(let Dt=0;Dt<T;Dt++){let jt=Dt*N-tt;$[C]=jt*P,$[x]=Mt*b,$[y]=J,u.push($.x,$.y,$.z),$[C]=0,$[x]=0,$[y]=A>0?1:-1,f.push($.x,$.y,$.z),m.push(Dt/h),m.push(1-ht/I),j+=1}}for(let ht=0;ht<I;ht++)for(let Mt=0;Mt<h;Mt++){let Dt=p+Mt+T*ht,jt=p+Mt+T*(ht+1),lt=p+(Mt+1)+T*(ht+1),Rt=p+(Mt+1)+T*ht;c.push(Dt,jt,Rt),c.push(jt,lt,Rt),G+=6}l.addGroup(g,G,z),g+=G,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};zd=class{static triangulate(t,e,n=2){return f_(t,e,n)}},qa=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Bg(t),kg(n,t);let o=t.length;e.forEach(Bg);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,kg(n,e[c]);let l=zd.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Ya=class i extends mr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,m=t/l,p=e/c,g=[],_=[],C=[],x=[];for(let y=0;y<f;y++){let P=y*p-o;for(let b=0;b<u;b++){let M=b*m-s;_.push(M,-P,0),C.push(0,0,1),x.push(b/l),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let P=0;P<l;P++){let b=P+u*y,M=P+u*(y+1),R=P+1+u*(y+1),A=P+1+u*y;g.push(b,M,A),g.push(M,R,A)}this.setIndex(g),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(C,3)),this.setAttribute("uv",new In(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};U0={clone:Fs,merge:Gn},P_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xr=class extends kr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P_,this.fragmentShader=L_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=I_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new me().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new We().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends xr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hr=class extends kr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$a=class extends Hr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Za=class extends kr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=hu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jc=class extends kr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kc=class extends kr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};os=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qc=class extends os{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ud,endingEnd:Ud}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Fd:s=t,l=2*e-n;break;case Od:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fd:o=t,c=2*n-e;break;case Od:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),C=_*_,x=C*_,y=-p*x+2*p*C-p*_,P=(1+p)*x+(-1.5-2*p)*C+(-.5+p)*_+1,b=(-1-g)*x+(1.5+g)*C+.5*_,M=g*x-g*C;for(let R=0;R!==l;++R)s[R]=y*o[f+R]+P*o[u+R]+b*o[c+R]+M*o[m+R];return s}},jc=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),m=1-f;for(let p=0;p!==l;++p)s[p]=o[u+p]*m+o[c+p]*f;return s}},tu=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},eu=class extends os{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,m=this.outTangents;if(!f||!m){let _=(n-e)/(r-e),C=1-_;for(let x=0;x!==l;++x)s[x]=o[u+x]*C+o[c+x]*_;return s}let p=l*2,g=t-1;for(let _=0;_!==l;++_){let C=o[u+_],x=o[c+_],y=g*p+_*2,P=m[y],b=m[y+1],M=t*p+_*2,R=f[M],A=f[M+1],h=N_(n,e,P,R,r);s[_]=F0(h,C,b,A,x)}return s}};gi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xo(e,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xo(t.times,Array),values:xo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ac(t.settings)&&(n.settings={inTangents:xo(t.settings.inTangents,Array),outTangents:xo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break;case Nd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return Nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ac(this.settings)&&(Hg(this.settings.inTangents,t),Hg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ac(this.settings)&&(Wg(this.settings.inTangents,t),Wg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&Gy(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ce("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let m=l*n,p=m-n,g=m+n;for(let _=0;_!==n;++_){let C=e[m+_];if(C!==e[p+_]||C!==e[g+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let m=l*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[m+g]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ac(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Wc;as=class extends gi{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Ca;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;nu=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};nu.prototype.ValueTypeName="color";iu=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};iu.prototype.ValueTypeName="number";ru=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)dr.slerpFlat(s,0,o,u-l,o,u,c);return s}},Ja=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;ls=class extends gi{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ca;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;su=class extends gi{constructor(t,e,n,r){super(t,e,n,r)}};su.prototype.ValueTypeName="vector";Dc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};ou=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return u.push(f,m),this},this.removeHandler=function(f){let m=u.indexOf(f);return m!==-1&&u.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=u.length;m<p;m+=2){let g=u[m],_=u[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},O0=new ou,Co=class{constructor(t){this.manager=t!==void 0?t:O0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";yo=new WeakMap,au=class extends Co{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Dc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let m=yo.get(o);m===void 0&&(m=[],yo.set(o,m)),m.push({onLoad:e,onError:r})}return o}let l=wo("img");function c(){f(),e&&e(this);let m=yo.get(this)||[];for(let p=0;p<m.length;p++){let g=m[p];g.onLoad&&g.onLoad(this)}yo.delete(this),s.manager.itemEnd(t)}function u(m){f(),r&&r(m),Dc.remove(`image:${t}`);let p=yo.get(this)||[];for(let g=0;g<p.length;g++){let _=p[g];_.onError&&_.onError(m)}yo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Dc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Ka=class extends Co{constructor(t){super(t)}load(t,e,n,r){let s=new zn,o=new au(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Io=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qa=class extends Io{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dd=new We,Vg=new it,Xg=new it,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vg),Xg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Dd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rc=new it,Cc=new dr,cr=new it,tl=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rc,Cc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,cr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rc,Cc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Cc,cr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},es=new it,qg=new me,Yg=new me,kn=class extends tl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ud*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gc*2*Math.atan(Math.tan(ud*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,qg,Yg),e.subVectors(Yg,qg)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ud*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hd=class extends ja{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends Io{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Hd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},el=class extends tl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wd=class extends ja{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new Wd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_o=-90,vo=1,Lo=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(_o,vo,t,e);r.layers=this.layers,this.add(r);let s=new kn(_o,vo,t,e);s.layers=this.layers,this.add(s);let o=new kn(_o,vo,t,e);o.layers=this.layers,this.add(o);let l=new kn(_o,vo,t,e);l.layers=this.layers,this.add(l);let c=new kn(_o,vo,t,e);c.layers=this.layers,this.add(c);let u=new kn(_o,vo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},lu=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},_f="\\[\\]\\.:\\/",U_=new RegExp("["+_f+"]","g"),vf="[^"+_f+"]",F_="[^"+_f.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",vf),B_=/(WCOD+)?/.source.replace("WCOD",F_),k_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),H_=new RegExp("^"+O_+B_+k_+z_+"$"),W_=["material","materials","bones","map"],Ic=["__proto__","constructor","prototype"],Gd=class{constructor(t,e,n){let r=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(t){let e=H_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);W_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ic.includes(n)||Ic.includes(e.objectIndex)||Ic.includes(r)||Ic.includes(s)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Gd;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];c1=new Float32Array(1),Ef=class Ef{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Ef.prototype.isMatrix2=!0;Vd=Ef;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function sx(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function X_(i){let t=new WeakMap;function e(c,u){let f=c.array,m=c.usage,p=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,m),c.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,u,f){let m=u.array,p=u.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,m);else{p.sort(r);let g=0;for(let _=1;_<p.length;_++){let C=p[g],x=p[_];x.start<=C.start+C.count+1?C.count=Math.max(C.count,x.start+x.count-C.start):(++g,p[g]=x)}p.length=g+1;for(let _=0,C=p.length;_<C;_++){let x=p[_];i.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}function th(i,t,e){return new gl(i,{minFilter:Ns,generateMipmaps:t,type:$i,colorSpace:Ia,depthBuffer:e})}function Bo(i,t,e){return new xr({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Pn,blending:Ls,depthTest:!1,depthWrite:!1})}function B0(i){return Bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function k0(i){return Bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function AM(){return Bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function CM(i,t,e,n,r,s){let o=new se(0),l=r===!0?0:1,c,u,f=null,m=0,p=null,g=new WeakMap,_=null;function C(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let h=A.mapping;(h===Wr||h===cs||h===rl||h===sl)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(R):A=t.get(A)}return A}function x(R){let A=R.background,h=g.get(R);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(R,h));let I=R.backgroundBlurriness;if(h.texture!==A||h.version!==A.pmremVersion||h.blurriness!==I){let z=A.image;if(!(z&&(A.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;_===null&&(_=new If(i)),h.renderTarget=_.fromTexture(A,I,h.renderTarget),h.texture!==A&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),A.addEventListener("dispose",h.onTextureDispose),h.texture=A),h.version=A.pmremVersion,h.blurriness=I}return h.renderTarget.texture}function y(R){let A=!1,h=C(R);h===null?b(o,l):h&&h.isColor&&(b(h,1),A=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(R,A){let h=C(A);h&&h.isCubeTexture?(u===void 0&&(u=new cn(new ss(1,1,1),new xr({name:"BackgroundCubeMaterial",uniforms:Fs(Mr.backgroundCube.uniforms),vertexShader:Mr.backgroundCube.vertexShader,fragmentShader:Mr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(A.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ox),u.material.toneMapped=we.getTransfer(h.colorSpace)!==Oe,(f!==h||m!==h.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=h,m=h.version,p=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new cn(new Ya(2,2),new xr({name:"BackgroundMaterial",uniforms:Fs(Mr.background.uniforms),vertexShader:Mr.background.vertexShader,fragmentShader:Mr.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=we.getTransfer(h.colorSpace)!==Oe,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||m!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=h,m=h.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function b(R,A){R.getRGB(Ku,yf(i)),e.buffers.color.setClear(Ku.r,Ku.g,Ku.b,A,s)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),l=A,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,b(o,l)},render:y,addToRenderList:P,dispose:M}}function IM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function l(V,tt,H,J,T){let ot=!1,j=m(V,J,H,tt);s!==j&&(s=j,u(s.object)),ot=g(V,J,H,T),ot&&_(V,J,H,T),T!==null&&t.update(T,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,M(V,tt,H,J),T!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function f(V){return i.deleteVertexArray(V)}function m(V,tt,H,J){let T=J.wireframe===!0,ot=n[tt.id];ot===void 0&&(ot={},n[tt.id]=ot);let j=V.isInstancedMesh===!0?V.id:0,G=ot[j];G===void 0&&(G={},ot[j]=G);let $=G[H.id];$===void 0&&($={},G[H.id]=$);let ht=$[T];return ht===void 0&&(ht=p(c()),$[T]=ht),ht}function p(V){let tt=[],H=[],J=[];for(let T=0;T<e;T++)tt[T]=0,H[T]=0,J[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:H,attributeDivisors:J,object:V,attributes:{},index:null}}function g(V,tt,H,J){let T=s.attributes,ot=tt.attributes,j=0,G=H.getAttributes();for(let $ in G)if(G[$].location>=0){let Mt=T[$],Dt=ot[$];if(Dt===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(Dt=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(Dt=V.instanceColor)),Mt===void 0||Mt.attribute!==Dt||Dt&&Mt.data!==Dt.data)return!0;j++}return s.attributesNum!==j||s.index!==J}function _(V,tt,H,J){let T={},ot=tt.attributes,j=0,G=H.getAttributes();for(let $ in G)if(G[$].location>=0){let Mt=ot[$];Mt===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(Mt=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(Mt=V.instanceColor));let Dt={};Dt.attribute=Mt,Mt&&Mt.data&&(Dt.data=Mt.data),T[$]=Dt,j++}s.attributes=T,s.attributesNum=j,s.index=J}function C(){let V=s.newAttributes;for(let tt=0,H=V.length;tt<H;tt++)V[tt]=0}function x(V){y(V,0)}function y(V,tt){let H=s.newAttributes,J=s.enabledAttributes,T=s.attributeDivisors;H[V]=1,J[V]===0&&(i.enableVertexAttribArray(V),J[V]=1),T[V]!==tt&&(i.vertexAttribDivisor(V,tt),T[V]=tt)}function P(){let V=s.newAttributes,tt=s.enabledAttributes;for(let H=0,J=tt.length;H<J;H++)tt[H]!==V[H]&&(i.disableVertexAttribArray(H),tt[H]=0)}function b(V,tt,H,J,T,ot,j){j===!0?i.vertexAttribIPointer(V,tt,H,T,ot):i.vertexAttribPointer(V,tt,H,J,T,ot)}function M(V,tt,H,J){C();let T=J.attributes,ot=H.getAttributes(),j=tt.defaultAttributeValues;for(let G in ot){let $=ot[G];if($.location>=0){let ht=T[G];if(ht===void 0&&(G==="instanceMatrix"&&V.instanceMatrix&&(ht=V.instanceMatrix),G==="instanceColor"&&V.instanceColor&&(ht=V.instanceColor)),ht!==void 0){let Mt=ht.normalized,Dt=ht.itemSize,jt=t.get(ht);if(jt===void 0)continue;let lt=jt.buffer,Rt=jt.type,Xt=jt.bytesPerElement,_t=Rt===i.INT||Rt===i.UNSIGNED_INT||ht.gpuType===fu;if(ht.isInterleavedBufferAttribute){let Ut=ht.data,ae=Ut.isInterleavedBuffer===!0?Ut.stride:Ut.itemSize,en=ht.offset;if(Ut.isInstancedInterleavedBuffer||Ut.isInstancedBufferAttribute){for(let ie=0;ie<$.locationSize;ie++)y($.location+ie,Ut.meshPerAttribute);V.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let ie=0;ie<$.locationSize;ie++)x($.location+ie);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ie=0;ie<$.locationSize;ie++)b($.location+ie,Dt/$.locationSize,Rt,Mt,ae*Xt,(en+Dt/$.locationSize*ie)*Xt,_t)}else{if(ht.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)y($.location+Ut,ht.meshPerAttribute);V.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)x($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ut=0;Ut<$.locationSize;Ut++)b($.location+Ut,Dt/$.locationSize,Rt,Mt,Dt*Xt,Dt/$.locationSize*Ut*Xt,_t)}}else if(j!==void 0){let Mt=j[G];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv($.location,Mt);break;case 3:i.vertexAttrib3fv($.location,Mt);break;case 4:i.vertexAttrib4fv($.location,Mt);break;default:i.vertexAttrib1fv($.location,Mt)}}}}P()}function R(){z();for(let V in n){let tt=n[V];for(let H in tt){let J=tt[H];for(let T in J){let ot=J[T];for(let j in ot)f(ot[j].object),delete ot[j];delete J[T]}}delete n[V]}}function A(V){if(n[V.id]===void 0)return;let tt=n[V.id];for(let H in tt){let J=tt[H];for(let T in J){let ot=J[T];for(let j in ot)f(ot[j].object),delete ot[j];delete J[T]}}delete n[V.id]}function h(V){for(let tt in n){let H=n[tt];for(let J in H){let T=H[J];if(T[V.id]===void 0)continue;let ot=T[V.id];for(let j in ot)f(ot[j].object),delete ot[j];delete T[V.id]}}}function I(V){for(let tt in n){let H=n[tt],J=V.isInstancedMesh===!0?V.id:0,T=H[J];if(T!==void 0){for(let ot in T){let j=T[ot];for(let G in j)f(j[G].object),delete j[G];delete T[ot]}delete H[J],Object.keys(H).length===0&&delete n[tt]}}}function z(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:I,releaseStatesOfProgram:h,initAttributes:C,enableAttribute:x,disableUnusedAttributes:P}}function PM(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function LM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Zi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let I=h===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==si&&h!==xi&&!I&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(ue("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:P,maxVaryings:b,maxFragmentUniforms:M,maxSamples:R,samples:A}}function DM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Xi,l=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let g=m.length!==0||p||n!==0||r;return r=p,n=m.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,g){let _=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,y=i.get(m);if(!r||_===null||_.length===0||s&&!x)s?f(null):u();else{let P=s?0:n,b=P*4,M=y.clippingState||null;c.value=M,M=f(_,p,b,g);for(let R=0;R!==b;++R)M[R]=e[R];y.clippingState=M,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,g,_){let C=m!==null?m.length:0,x=null;if(C!==0){if(x=c.value,_!==!0||x===null){let y=g+C*4,P=p.matrixWorldInverse;l.getNormalMatrix(P),(x===null||x.length<y)&&(x=new Float32Array(y));for(let b=0,M=g;b!==C;++b,M+=4)o.copy(m[b]).applyMatrix4(P,l),o.normal.toArray(x,M),x[M+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,x}}function kM(){return Bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ax}u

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
	`)}function zM(){return Bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lx}},`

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
	`)}function HM(){return Bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UM}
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
	`)}function WM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===rl||g===sl)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let C=new gl(_.height);return C.fromEquirectangularTexture(i,p),t.set(p,C),p.addEventListener("dispose",u),l(C.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===rl||g===sl,C=g===Wr||g===cs;if(_||C){let x=e.get(p),y=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Oo(i)),x=_?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let P=p.image;return _&&P&&P.height>0||C&&P&&c(P)?(n===null&&(n=new Oo(i)),x=_?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",f),x.texture):null}}}return p}function l(p,g){return g===rl?p.mapping=Wr:g===sl&&(p.mapping=cs),p}function c(p){let g=0,_=6;for(let C=0;C<_;C++)p[C]!==void 0&&g++;return g===_}function u(p){let g=p.target;g.removeEventListener("dispose",u);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(p){let g=p.target;g.removeEventListener("dispose",f);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function GM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ci("WebGLRenderer: "+n+" extension not supported."),r}}}function VM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let C=s.get(_);C&&(t.remove(C),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,C){return r[C.id]!==void 0||(C.addEventListener("dispose",l),r[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function f(_){let C=_.attributes;for(let x in C)t.update(C[x],i.ARRAY_BUFFER)}function m(_){let C=_.index,x=_.attributes.position,y=0;if(x===void 0)return;let P=C!==null?C.count:x.count-1,b=x.count>=65535?Fa:Ua,M=new b(Math.ceil(P/3)*6,1),R=M.array;if(C!==null){let h=C.array;y=C.version;for(let I=0,z=0;I<P;I+=3){let N=h[I+0],V=h[I+1],tt=h[I+2];R[z++]=N,R[z++]=V,R[z++]=V,R[z++]=tt,R[z++]=tt,R[z++]=N}}else{y=x.version;for(let h=0,I=0;h<P;h+=3){let z=h+0,N=h+1,V=h+2;R[I++]=z,R[I++]=N,R[I++]=N,R[I++]=V,R[I++]=V,R[I++]=z}}M.version=y;let A=s.get(_);A&&t.remove(A),s.set(_,M)}function p(_){let C=s.get(_);if(C){let x=_.index;x!==null&&C.version<x.version&&m(_)}else m(_);return s.get(_)}function g(){for(let _ in r){let C=r[_].deref();C!==void 0&&c(C)}}return{get:u,update:f,getWireframeAttribute:p,dispose:g}}function XM(i,t,e){let n;function r(m){n=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,s,m*o),e.update(p,n,1)}function u(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,m*o,g),e.update(p,n,g))}function f(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,m,0,g);let C=0;for(let x=0;x<g;x++)C+=p[x];e.update(C,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function qM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function YM(i,t,e){let n=new WeakMap,r=new qe;function s(o,l,c){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=f!==void 0?f.length:0,p=n.get(l);if(p===void 0||p.count!==m){let z=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",z)};p!==void 0&&p.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],b=0;g===!0&&(b=1),_===!0&&(b=2),C===!0&&(b=3);let M=l.attributes.position.count*b,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*R*4*m),h=new La(A,M,R,m);h.type=xi,h.needsUpdate=!0;let I=b*4;for(let N=0;N<m;N++){let V=x[N],tt=y[N],H=P[N],J=M*R*4*N;for(let T=0;T<V.count;T++){let ot=T*I;g===!0&&(r.fromBufferAttribute(V,T),A[J+ot+0]=r.x,A[J+ot+1]=r.y,A[J+ot+2]=r.z,A[J+ot+3]=0),_===!0&&(r.fromBufferAttribute(tt,T),A[J+ot+4]=r.x,A[J+ot+5]=r.y,A[J+ot+6]=r.z,A[J+ot+7]=0),C===!0&&(r.fromBufferAttribute(H,T),A[J+ot+8]=r.x,A[J+ot+9]=r.y,A[J+ot+10]=r.z,A[J+ot+11]=H.itemSize===4?r.w:1)}}p={count:m,texture:h,size:new me(M,R)},n.set(l,p),l.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let C=0;C<u.length;C++)g+=u[C];let _=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function $M(i,t,e,n,r){let s=new WeakMap;function o(u){let f=r.render.frame,m=u.geometry,p=t.get(u,m);if(s.get(p)!==f&&(t.update(p),s.set(p,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return p}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}function JM(i,t,e,n,r,s){let o=new mi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new mr;f.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new In([0,2,0,0,2,0],2));let m=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new cn(f,m),g=new el(-1,1,1,-1,0,1),_=null,C=null,x=!1,y,P=null,b=[],M=!1,R=performance.now();this.setSize=function(A,h){o.setSize(A,h),l!==null&&l.setSize(A,h),c!==null&&c.setSize(A,h);for(let I=0;I<b.length;I++){let z=b[I];z.setSize&&z.setSize(A,h)}},this.setEffects=function(A){b=A,M=b.length>0&&b[0].isRenderPass===!0;let h=o.width,I=o.height;b.length>0&&l===null&&(l=new mi(h,I,{type:$i,depthBuffer:!1,stencilBuffer:!1}),c=new mi(h,I,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&b.some(N=>N.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&u===null&&(u=new zr(h,I),s===!0&&(u.format=vr,u.type=Us)),o.dispose(),o.depthTexture=z?u:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let N=0;N<b.length;N++){let V=b[N];V.setSize&&V.setSize(h,I),z&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(A,h){if(x||A.toneMapping===_r&&b.length===0)return!1;if(P=h,h!==null){let I=h.width,z=h.height;(o.width!==I||o.height!==z)&&this.setSize(I,z)}return M===!1&&A.setRenderTarget(o),y=A.toneMapping,A.toneMapping=_r,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=y,x=!0;let h=performance.now(),I=(h-R)/1e3;R=h;let z=o,N=l;for(let V=0;V<b.length;V++){let tt=b[V];tt.enabled!==!1&&(tt.render(A,N,z,I),tt.needsSwap!==!1&&(z=N,N=N===l?c:l))}if(_!==A.outputColorSpace||C!==A.toneMapping){_=A.outputColorSpace,C=A.toneMapping,m.defines={},we.getTransfer(_)===Oe&&(m.defines.SRGB_TRANSFER="");let V=ZM[C];V&&(m.defines[V]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=z.texture,A.setRenderTarget(P),A.render(p,g),P=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),m.dispose()}}function ko(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=W0[r];if(s===void 0&&(s=new Float32Array(r),W0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nh(i,t){let e=G0[t];e===void 0&&(e=new Int32Array(t),G0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function KM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function tS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function eS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;q0.set(n),i.uniformMatrix2fv(this.addr,!1,q0),_n(e,n)}}function nS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;X0.set(n),i.uniformMatrix3fv(this.addr,!1,X0),_n(e,n)}}function iS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;V0.set(n),i.uniformMatrix4fv(this.addr,!1,V0),_n(e,n)}}function rS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function oS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function aS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function lS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function uS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function hS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function ih(i){return i.version===0&&(i.compareFunction=pf,i.needsUpdate=!0),i}function dS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ih(ux):s=cx,e.setTexture2D(t||s,r)}function fS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||fx,r)}function pS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ih(hx):s=px,e.setTextureCube(t||s,r)}function mS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||dx,r)}function gS(i){switch(i){case 5126:return KM;case 35664:return QM;case 35665:return jM;case 35666:return tS;case 35674:return eS;case 35675:return nS;case 35676:return iS;case 5124:case 35670:return rS;case 35667:case 35671:return sS;case 35668:case 35672:return oS;case 35669:case 35673:return aS;case 5125:return lS;case 36294:return cS;case 36295:return uS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return pS;case 36289:case 36303:case 36311:case 36292:return mS}}function xS(i,t){i.uniform1fv(this.addr,t)}function yS(i,t){let e=ko(t,this.size,2);i.uniform2fv(this.addr,e)}function _S(i,t){let e=ko(t,this.size,3);i.uniform3fv(this.addr,e)}function vS(i,t){let e=ko(t,this.size,4);i.uniform4fv(this.addr,e)}function bS(i,t){let e=ko(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function MS(i,t){let e=ko(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function SS(i,t){let e=ko(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wS(i,t){i.uniform1iv(this.addr,t)}function TS(i,t){i.uniform2iv(this.addr,t)}function ES(i,t){i.uniform3iv(this.addr,t)}function AS(i,t){i.uniform4iv(this.addr,t)}function RS(i,t){i.uniform1uiv(this.addr,t)}function CS(i,t){i.uniform2uiv(this.addr,t)}function IS(i,t){i.uniform3uiv(this.addr,t)}function PS(i,t){i.uniform4uiv(this.addr,t)}function LS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=ih(ux):o=cx;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function DS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||fx,s[o])}function NS(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ih(hx):o=px;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function US(i,t,e){let n=this.cache,r=t.length,s=nh(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||dx,s[o])}function FS(i){switch(i){case 5126:return xS;case 35664:return yS;case 35665:return _S;case 35666:return vS;case 35674:return bS;case 35675:return MS;case 35676:return SS;case 5124:case 35670:return wS;case 35667:case 35671:return TS;case 35668:case 35672:return ES;case 35669:case 35673:return AS;case 5125:return RS;case 36294:return CS;case 36295:return IS;case 36296:return PS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return DS;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return US}}function Y0(i,t){i.seq.push(t),i.map[t.id]=t}function OS(i,t,e){let n=i.name,r=n.length;for(Rf.lastIndex=0;;){let s=Rf.exec(n),o=Rf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){Y0(e,u===void 0?new Pf(l,i,t):new Lf(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Df(l),Y0(e,m)),e=m}}}function $0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function zS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function HS(i){we._getMatrix(Z0,we.workingColorSpace,i);let t=`mat3( ${Z0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function J0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+zS(i.getShaderSource(t),l)}else return s}function WS(i,t){let e=HS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function VS(i,t){let e=GS[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function XS(){we.getLuminanceCoefficients(Qu);let i=Qu.x.toFixed(4),t=Qu.y.toFixed(4),e=Qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ml).join(`
`)}function YS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $S(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ml(i){return i!==""}function K0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Q0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Nf(i){return i.replace(ZS,JS)}function JS(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nf(e)}function j0(i){return i.replace(KS,QS)}function QS(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tx(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function tw(i){return jS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ew[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function rw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iw[i.combine]||"ENVMAP_BLENDING_NONE"}function sw(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=tw(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=nw(e),m=rw(e),p=qS(e),g=YS(s),_=r.createProgram(),C,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ml).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ml).join(`
`),x.length>0&&(x+=`
`)):(C=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ml).join(`
`),x=[tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_r?"#define TONE_MAPPING":"",e.toneMapping!==_r?ve.tonemapping_pars_fragment:"",e.toneMapping!==_r?VS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,WS("linearToOutputTexel",e.outputColorSpace),XS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ml).join(`
`)),o=Nf(o),o=K0(o,e),o=Q0(o,e),l=Nf(l),l=K0(l,e),l=Q0(l,e),o=j0(o),l=j0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",e.glslVersion===mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let P=y+C+o,b=y+x+l,M=$0(r,r.VERTEX_SHADER,P),R=$0(r,r.FRAGMENT_SHADER,b);r.attachShader(_,M),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(N){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",tt=r.getShaderInfoLog(M)||"",H=r.getShaderInfoLog(R)||"",J=V.trim(),T=tt.trim(),ot=H.trim(),j=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,M,R);else{let $=J0(r,M,"vertex"),ht=J0(r,R,"fragment");ce("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+J+`
`+$+`
`+ht)}else J!==""?ue("WebGLProgram: Program Info Log:",J):(T===""||ot==="")&&(G=!1);G&&(N.diagnostics={runnable:j,programLog:J,vertexShader:{log:T,prefix:C},fragmentShader:{log:ot,prefix:x}})}r.deleteShader(M),r.deleteShader(R),h=new Fo(r,_),I=$S(r,_)}let h;this.getUniforms=function(){return h===void 0&&A(this),h};let I;this.getAttributes=function(){return I===void 0&&A(this),I};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(_,BS)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}function aw(i){return i===us||i===ul||i===hl}function lw(i,t,e,n,r,s){let o=new Da,l=new Uf,c=new Set,u=[],f=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,I,z,N,V,tt){let H=N.fog,J=V.geometry,T=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,ot=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,j=t.get(h.envMap||T,ot),G=p[h.type],$=n.precision;h.precision!==null&&($=n.getMaxPrecision(h.precision),$!==h.precision&&ue("WebGLProgram.getParameters:",h.precision,"not supported, using",$,"instead."));let ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mt=ht!==void 0?ht.length:0,Dt=0;J.morphAttributes.position!==void 0&&(Dt=1),J.morphAttributes.normal!==void 0&&(Dt=2),J.morphAttributes.color!==void 0&&(Dt=3);let jt,lt,Rt,Xt;if(G){let At=Mr[G];jt=At.vertexShader,lt=At.fragmentShader}else{jt=h.vertexShader,lt=h.fragmentShader;let At=l.getVertexShaderStage(h),he=l.getFragmentShaderStage(h);l.update(h,At,he),Rt=At.id,Xt=he.id}let _t=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),ae=V.isInstancedMesh===!0,en=V.isBatchedMesh===!0,ie=!!h.map,Pe=!!h.matcap,kt=!!j,be=kt&&j.isPMREMTexture===!0,Ie=!!h.aoMap,Le=!!h.lightMap,Ln=!!h.bumpMap&&h.wireframe===!1,ze=!!h.normalMap,Dn=!!h.displacementMap,hn=!!h.emissiveMap,Vn=!!h.metalnessMap,Xn=!!h.roughnessMap,Qn=h.anisotropy>0,W=h.clearcoat>0,Tn=h.diffuseRoughness>0,Ge=h.dispersion>0,De=h.retroreflectivity>0,wt=h.iridescence>0,Ve=h.sheen>0,re=h.transmission>0,le=Qn&&!!h.anisotropyMap,L=W&&!!h.clearcoatMap,S=W&&!!h.clearcoatNormalMap,Y=W&&!!h.clearcoatRoughnessMap,mt=Tn&&!!h.diffuseRoughnessMap,dt=wt&&!!h.iridescenceMap,gt=wt&&!!h.iridescenceThicknessMap,Lt=Ve&&!!h.sheenColorMap,st=Ve&&!!h.sheenRoughnessMap,at=!!h.specularMap,St=!!h.specularColorMap,qt=!!h.specularIntensityMap,U=re&&!!h.transmissionMap,rt=re&&!!h.thicknessMap,xt=!!h.gradientMap,vt=!!h.alphaMap,Tt=h.alphaTest>0,Ft=!!h.alphaHash,ee=!!h.extensions,yt=_r;h.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Yt=be?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,$t={shaderID:G,shaderType:h.type,shaderName:h.name,vertexShader:jt,fragmentShader:lt,defines:h.defines,customVertexShaderID:Rt,customFragmentShaderID:Xt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:$,batching:en,batchingColor:en&&V._colorsTexture!==null,instancing:ae,instancingColor:ae&&V.instanceColor!==null,instancingMorph:ae&&V.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:ie,matcap:Pe,envMap:kt,envMapMode:kt&&j.mapping,envMapPMREM:be,envMapMaxLod:be?Yt.length-1:null,envMapSize:be?Yt[0].width:null,aoMap:Ie,lightMap:Le,bumpMap:Ln,normalMap:ze,displacementMap:Dn,emissiveMap:hn,normalMapObjectSpace:ze&&h.normalMapType===y0,normalMapTangentSpace:ze&&h.normalMapType===dl,packedNormalMap:ze&&h.normalMapType===dl&&aw(h.normalMap.format),metalnessMap:Vn,roughnessMap:Xn,anisotropy:Qn,anisotropyMap:le,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Tn,diffuseRoughnessMap:mt,dispersion:Ge,retroreflection:De,iridescence:wt,iridescenceMap:dt,iridescenceThicknessMap:gt,sheen:Ve,sheenColorMap:Lt,sheenRoughnessMap:st,specularMap:at,specularColorMap:St,specularIntensityMap:qt,transmission:re,transmissionMap:U,thicknessMap:rt,gradientMap:xt,opaque:h.transparent===!1&&h.blending===No&&h.alphaToCoverage===!1,alphaMap:vt,alphaTest:Tt,alphaHash:Ft,combine:h.combine,mapUv:ie&&g(h.map.channel),aoMapUv:Ie&&g(h.aoMap.channel),lightMapUv:Le&&g(h.lightMap.channel),bumpMapUv:Ln&&g(h.bumpMap.channel),normalMapUv:ze&&g(h.normalMap.channel),displacementMapUv:Dn&&g(h.displacementMap.channel),emissiveMapUv:hn&&g(h.emissiveMap.channel),metalnessMapUv:Vn&&g(h.metalnessMap.channel),roughnessMapUv:Xn&&g(h.roughnessMap.channel),anisotropyMapUv:le&&g(h.anisotropyMap.channel),clearcoatMapUv:L&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:st&&g(h.sheenRoughnessMap.channel),specularMapUv:at&&g(h.specularMap.channel),specularColorMapUv:St&&g(h.specularColorMap.channel),specularIntensityMapUv:qt&&g(h.specularIntensityMap.channel),transmissionMapUv:U&&g(h.transmissionMap.channel),thicknessMapUv:rt&&g(h.thicknessMap.channel),alphaMapUv:vt&&g(h.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ze||Qn),vertexNormals:!!J.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!J.attributes.uv&&(ie||vt),fog:!!H,useFog:h.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||J.attributes.normal===void 0&&ze===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ut,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Dt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:tt.filter(At=>At.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:ie&&h.map.isVideoTexture===!0&&we.getTransfer(h.map.colorSpace)===Oe,decodeVideoTextureEmissive:hn&&h.emissiveMap.isVideoTexture===!0&&we.getTransfer(h.emissiveMap.colorSpace)===Oe,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Wn,flipSided:h.side===Pn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ee&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&h.extensions.multiDraw===!0||en)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function C(h){let I=[];if(h.shaderID?I.push(h.shaderID):(I.push(h.customVertexShaderID),I.push(h.customFragmentShaderID)),h.defines!==void 0)for(let z in h.defines)I.push(z),I.push(h.defines[z]);return h.isRawShaderMaterial===!1&&(x(I,h),y(I,h)),I.push(h.customProgramCacheKey),I.join()}function x(h,I){h.push(I.precision),h.push(I.outputColorSpace),h.push(I.envMapMode),h.push(I.envMapPMREM),h.push(I.envMapMaxLod),h.push(I.envMapSize),h.push(I.mapUv),h.push(I.alphaMapUv),h.push(I.lightMapUv),h.push(I.aoMapUv),h.push(I.bumpMapUv),h.push(I.normalMapUv),h.push(I.displacementMapUv),h.push(I.emissiveMapUv),h.push(I.metalnessMapUv),h.push(I.roughnessMapUv),h.push(I.anisotropyMapUv),h.push(I.clearcoatMapUv),h.push(I.clearcoatNormalMapUv),h.push(I.clearcoatRoughnessMapUv),h.push(I.diffuseRoughnessMapUv),h.push(I.iridescenceMapUv),h.push(I.iridescenceThicknessMapUv),h.push(I.sheenColorMapUv),h.push(I.sheenRoughnessMapUv),h.push(I.specularMapUv),h.push(I.specularColorMapUv),h.push(I.specularIntensityMapUv),h.push(I.transmissionMapUv),h.push(I.thicknessMapUv),h.push(I.combine),h.push(I.fogExp2),h.push(I.sizeAttenuation),h.push(I.morphTargetsCount),h.push(I.numSunLights),h.push(I.numDirLights),h.push(I.numPointLights),h.push(I.numSpotLights),h.push(I.numSpotLightMaps),h.push(I.numHemiLights),h.push(I.numRectAreaLights),h.push(I.numSunLightShadows),h.push(I.numDirLightShadows),h.push(I.numPointLightShadows),h.push(I.numSpotLightShadows),h.push(I.numSpotLightShadowsWithMaps),h.push(I.numLightProbeGrids),h.push(I.shadowMapType),h.push(I.toneMapping),h.push(I.numClippingPlanes),h.push(I.numClipIntersection),h.push(I.depthPacking)}function y(h,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.diffuseRoughness&&o.enable(25),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function P(h){let I=p[h.type],z;if(I){let N=Mr[I];z=U0.clone(N.uniforms)}else z=h.uniforms;return z}function b(h,I){let z=f.get(I);return z!==void 0?++z.usedTimes:(z=new sw(i,I,h,r),u.push(z),f.set(I,z)),z}function M(h){if(--h.usedTimes===0){let I=u.indexOf(h);u[I]=u[u.length-1],u.pop(),f.delete(h.cacheKey),h.destroy()}}function R(h){l.remove(h)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:C,getUniforms:P,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:A}}function cw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function uw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nx(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function l(p,g,_,C,x,y){let P=i[t];return P===void 0?(P={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:C,renderOrder:p.renderOrder,z:x,group:y},i[t]=P):(P.id=p.id,P.object=p,P.geometry=g,P.material=_,P.materialVariant=o(p),P.groupOrder=C,P.renderOrder=p.renderOrder,P.z=x,P.group=y),t++,P}function c(p,g,_,C,x,y,P){P.reversedDepth===!0&&(x=-x);let b=l(p,g,_,C,x,y);_.transmission>0?n.push(b):_.transparent===!0?r.push(b):e.push(b)}function u(p,g,_,C,x,y){let P=l(p,g,_,C,x,y);_.transmission>0?n.unshift(P):_.transparent===!0?r.unshift(P):e.unshift(P)}function f(p,g){e.length>1&&e.sort(p||uw),n.length>1&&n.sort(g||ex),r.length>1&&r.sort(g||ex)}function m(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:m,sort:f}}function hw(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new nx,i.set(n,[o])):r>=s.length?(o=new nx,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new se};break;case"SpotLight":e={position:new it,direction:new it,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function fw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function mw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gw(i){let t=new dw,e=fw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new We,o=new We;function l(u){let f=0,m=0,p=0,g=0,_=0,C=0,x=0,y=0,P=0,b=0,M=0,R=0,A=0,h=0,I=0,z=0;u.sort(mw);for(let V=0,tt=u.length;V<tt;V++){let H=u[V],J=H.color,T=H.intensity,ot=H.distance,j=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===us?j=H.shadow.map.texture:j=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)f+=J.r*T,m+=J.g*T,p+=J.b*T;else if(H.isSunLight){let G=t.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let $=H.shadow,ht=e.get(H);ht.shadowIntensity=$.intensity,ht.shadowBias=$.bias,ht.shadowNormalBias=$.normalBias,ht.shadowRadius=$.radius,ht.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=ht,n.sunShadowMap[_]=j;let Mt=$.getViewportCount();for(let Dt=0;Dt<Mt;Dt++)n.sunShadowMatrix[C+Dt]=$.getMatrix(Dt),n.sunShadowCascade[C+Dt]=$._cascadeData[Dt];C+=Mt,_++}n.sun[g]=G,g++}else if(H.isDirectionalLight){let G=t.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let $=H.shadow,ht=e.get(H);ht.shadowIntensity=$.intensity,ht.shadowBias=$.bias,ht.shadowNormalBias=$.normalBias,ht.shadowRadius=$.radius,ht.shadowMapSize=$.mapSize,n.directionalShadow[x]=ht,n.directionalShadowMap[x]=j,n.directionalShadowMatrix[x]=H.shadow.matrix,R++}n.directional[x]=G,x++}else if(H.isSpotLight){let G=t.get(H);G.position.setFromMatrixPosition(H.matrixWorld),G.color.copy(J).multiplyScalar(T),G.distance=ot,G.coneCos=Math.cos(H.angle),G.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),G.decay=H.decay,n.spot[P]=G;let $=H.shadow;if(H.map&&(n.spotLightMap[I]=H.map,I++,$.updateMatrices(H),H.castShadow&&z++),n.spotLightMatrix[P]=$.matrix,H.castShadow){let ht=e.get(H);ht.shadowIntensity=$.intensity,ht.shadowBias=$.bias,ht.shadowNormalBias=$.normalBias,ht.shadowRadius=$.radius,ht.shadowMapSize=$.mapSize,n.spotShadow[P]=ht,n.spotShadowMap[P]=j,h++}P++}else if(H.isRectAreaLight){let G=t.get(H);G.color.copy(J).multiplyScalar(T),G.halfWidth.set(H.width*.5,0,0),G.halfHeight.set(0,H.height*.5,0),n.rectArea[b]=G,b++}else if(H.isPointLight){let G=t.get(H);if(G.color.copy(H.color).multiplyScalar(H.intensity),G.distance=H.distance,G.decay=H.decay,H.castShadow){let $=H.shadow,ht=e.get(H);ht.shadowIntensity=$.intensity,ht.shadowBias=$.bias,ht.shadowNormalBias=$.normalBias,ht.shadowRadius=$.radius,ht.shadowMapSize=$.mapSize,ht.shadowCameraNear=$.camera.near,ht.shadowCameraFar=$.camera.far,n.pointShadow[y]=ht,n.pointShadowMap[y]=j,n.pointShadowMatrix[y]=H.shadow.matrix,A++}n.point[y]=G,y++}else if(H.isHemisphereLight){let G=t.get(H);G.skyColor.copy(H.color).multiplyScalar(T),G.groundColor.copy(H.groundColor).multiplyScalar(T),n.hemi[M]=G,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=p;let N=n.hash;(N.sunLength!==g||N.directionalLength!==x||N.pointLength!==y||N.spotLength!==P||N.rectAreaLength!==b||N.hemiLength!==M||N.numSunShadows!==_||N.numDirectionalShadows!==R||N.numPointShadows!==A||N.numSpotShadows!==h||N.numSpotMaps!==I)&&(n.sun.length=g,n.directional.length=x,n.spot.length=P,n.rectArea.length=b,n.point.length=y,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+I-z,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=z,N.sunLength=g,N.directionalLength=x,N.pointLength=y,N.spotLength=P,N.rectAreaLength=b,N.hemiLength=M,N.numSunShadows=_,N.numDirectionalShadows=R,N.numPointShadows=A,N.numSpotShadows=h,N.numSpotMaps=I,n.version=pw++)}function c(u,f){let m=0,p=0,g=0,_=0,C=0,x=0,y=f.matrixWorldInverse;for(let P=0,b=u.length;P<b;P++){let M=u[P];if(M.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(y),m++}else if(M.isDirectionalLight){let R=n.directional[p];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(y),p++}else if(M.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(y),_++}else if(M.isRectAreaLight){let R=n.rectArea[C];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(y),o.identity(),s.copy(M.matrixWorld),s.premultiply(y),o.extractRotation(s),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),C++}else if(M.isPointLight){let R=n.point[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(y),g++}else if(M.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(y),x++}}}return{setup:l,setupView:c,state:n}}function ix(i){let t=new gw(i),e=[],n=[],r=[];function s(m){f.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function l(m){n.push(m)}function c(){t.setup(e),r.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function u(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function xw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new ix(i),t.set(r,[l])):s>=o.length?(l=new ix(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function Mw(i,t,e){let n=new rs,r=new me,s=new me,o=new qe,l=new Jc,c=new Kc,u={},f=e.maxTextureSize,m={[yr]:Pn,[Pn]:yr,[Wn]:Wn},p=new xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:yw,fragmentShader:_w}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new mr;_.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new cn(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nl;let y=this.type;this.render=function(A,h,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===uu&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nl);let z=i.getRenderTarget(),N=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),tt=i.state;tt.setBlending(Ls),tt.buffers.depth.getReversed()===!0?tt.buffers.color.setClear(0,0,0,0):tt.buffers.color.setClear(1,1,1,1),tt.buffers.depth.setTest(!0),tt.setScissorTest(!1);let H=y!==this.type;H&&h.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(T=>T.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,T=A.length;J<T;J++){let ot=A[J],j=ot.shadow;if(j===void 0){ue("WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let G=j.getFrameExtents();r.multiply(G),s.copy(j.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,j.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,j.mapSize.y=s.y));let $=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=$,j.map===null||H===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Do){if(ot.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new mi(r.x,r.y,{format:us,type:$i,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),j.map.texture.name=ot.name+".shadowMap",j.map.depthTexture=new zr(r.x,r.y,xi),j.map.depthTexture.name=ot.name+".shadowMapDepth",j.map.depthTexture.format=ur,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=on,j.map.depthTexture.magFilter=on}else ot.isPointLight?(j.map=new gl(r.x),j.map.depthTexture=new Ha(r.x,Yi)):(j.map=new mi(r.x,r.y),j.map.depthTexture=new zr(r.x,r.y,Yi)),j.map.depthTexture.name=ot.name+".shadowMap",j.map.depthTexture.format=ur,this.type===nl?(j.map.depthTexture.compareFunction=$?ff:df,j.map.depthTexture.minFilter=Kn,j.map.depthTexture.magFilter=Kn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=on,j.map.depthTexture.magFilter=on);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);let ht=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ot.isPointLight!==!0&&j.updateMatrices(ot,I);let Mt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:I.layers;for(let Dt=0;Dt<ht;Dt++){let jt=j.getCamera(Dt);if(ot.isPointLight){let lt=j.camera,Rt=j.matrix,Xt=ot.distance||lt.far;Xt!==lt.far&&(lt.far=Xt,lt.updateProjectionMatrix()),pl.setFromMatrixPosition(ot.matrixWorld),lt.position.copy(pl),Cf.copy(lt.position),Cf.add(vw[Dt]),lt.up.copy(bw[Dt]),lt.lookAt(Cf),lt.updateMatrixWorld(),Rt.makeTranslation(-pl.x,-pl.y,-pl.z),rx.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(rx,lt.coordinateSystem,lt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(j.map),i.clear());let lt=j.getViewport(Dt);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),tt.viewport(o)}n=j.getFrustum(Dt),M(h,I,jt,ot,Mt,this.type)}j.isPointLightShadow!==!0&&this.type===Do&&P(j,I),j.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(z,N,V)};function P(A,h){let I=t.update(C);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new mi(r.x,r.y,{format:us,type:$i}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(h,null,I,p,C,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(h,null,I,g,C,null)}function b(A,h,I,z){let N=null,V=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(V!==void 0)N=V;else if(N=I.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let tt=N.uuid,H=h.uuid,J=u[tt];J===void 0&&(J={},u[tt]=J);let T=J[H];T===void 0&&(T=N.clone(),J[H]=T,h.addEventListener("dispose",R)),N=T}if(N.visible=h.visible,N.wireframe=h.wireframe,z===Do?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:m[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,I.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let tt=i.properties.get(N);tt.light=I}return N}function M(A,h,I,z,N,V){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&V===Do)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let J=t.update(A),T=A.material;if(Array.isArray(T)){let ot=J.groups;for(let j=0,G=ot.length;j<G;j++){let $=ot[j],ht=T[$.materialIndex];if(ht&&ht.visible){let Mt=b(A,ht,z,V);A.onBeforeShadow(i,A,h,I,J,Mt,$),i.renderBufferDirect(I,null,J,Mt,A,$),A.onAfterShadow(i,A,h,I,J,Mt,$)}}}else if(T.visible){let ot=b(A,T,z,V);A.onBeforeShadow(i,A,h,I,J,ot,null),i.renderBufferDirect(I,null,J,ot,A,null),A.onAfterShadow(i,A,h,I,J,ot,null)}}let H=A.children;for(let J=0,T=H.length;J<T;J++)M(H[J],h,I,z,N,V)}function R(A){A.target.removeEventListener("dispose",R);for(let I in u){let z=u[I],N=A.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function Sw(i,t){function e(){let U=!1,rt=new qe,xt=null,vt=new qe(0,0,0,0);return{setMask:function(Tt){xt!==Tt&&!U&&(i.colorMask(Tt,Tt,Tt,Tt),xt=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Ft,ee,yt,Yt){Yt===!0&&(Tt*=yt,Ft*=yt,ee*=yt),rt.set(Tt,Ft,ee,yt),vt.equals(rt)===!1&&(i.clearColor(Tt,Ft,ee,yt),vt.copy(rt))},reset:function(){U=!1,xt=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,xt=null,vt=null,Tt=null;return{setReversed:function(Ft){if(rt!==Ft){let ee=t.get("EXT_clip_control");Ft?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),rt=Ft;let yt=Tt;Tt=null,this.setClear(yt)}},getReversed:function(){return rt},setTest:function(Ft){Ft?Ut(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Ft){xt!==Ft&&!U&&(i.depthMask(Ft),xt=Ft)},setFunc:function(Ft){if(rt&&(Ft=C0[Ft]),vt!==Ft){switch(Ft){case Nc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ft}},setLocked:function(Ft){U=Ft},setClear:function(Ft){Tt!==Ft&&(Tt=Ft,rt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){U=!1,xt=null,vt=null,Tt=null,rt=!1}}}function r(){let U=!1,rt=null,xt=null,vt=null,Tt=null,Ft=null,ee=null,yt=null,Yt=null;return{setTest:function($t){U||($t?Ut(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function($t){rt!==$t&&!U&&(i.stencilMask($t),rt=$t)},setFunc:function($t,At,he){(xt!==$t||vt!==At||Tt!==he)&&(i.stencilFunc($t,At,he),xt=$t,vt=At,Tt=he)},setOp:function($t,At,he){(Ft!==$t||ee!==At||yt!==he)&&(i.stencilOp($t,At,he),Ft=$t,ee=At,yt=he)},setLocked:function($t){U=$t},setClear:function($t){Yt!==$t&&(i.clearStencil($t),Yt=$t)},reset:function(){U=!1,rt=null,xt=null,vt=null,Tt=null,Ft=null,ee=null,yt=null,Yt=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,f={},m={},p={},g=new WeakMap,_=[],C=null,x=!1,y=null,P=null,b=null,M=null,R=null,A=null,h=null,I=new se(0,0,0),z=0,N=!1,V=null,tt=null,H=null,J=null,T=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,G=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec($)[1]),j=G>=1):$.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),j=G>=2);let ht=null,Mt={},Dt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),lt=new qe().fromArray(Dt),Rt=new qe().fromArray(jt);function Xt(U,rt,xt,vt){let Tt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(U,Ft),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<xt;ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(rt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Ft}let _t={};_t[i.TEXTURE_2D]=Xt(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=Xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=Xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=Xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ut(i.DEPTH_TEST),o.setFunc(Mo),ze(!1),Dn(Xd),Ut(i.CULL_FACE),Le(Ls);function Ut(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ae(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function en(U,rt){return U===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===rt&&p[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),p[i.DRAW_FRAMEBUFFER]=rt,p[i.READ_FRAMEBUFFER]=rt,!0):p[U]===rt?!1:(i.bindFramebuffer(U,rt),p[U]=rt,!0)}function ie(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),p[U]||null}function Pe(U,rt){let xt=_,vt=!1;if(U){xt=g.get(rt),xt===void 0&&(xt=[],g.set(rt,xt));let Tt=U.textures;if(xt.length!==Tt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ee=Tt.length;Ft<ee;Ft++)xt[Ft]=i.COLOR_ATTACHMENT0+Ft;xt.length=Tt.length,vt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(xt)}function kt(U){return C!==U?(i.useProgram(U),C=U,!0):!1}let be={[Ds]:i.FUNC_ADD,[Kg]:i.FUNC_SUBTRACT,[Qg]:i.FUNC_REVERSE_SUBTRACT};be[jg]=i.MIN,be[t0]=i.MAX;let Ie={[e0]:i.ZERO,[n0]:i.ONE,[i0]:i.SRC_COLOR,[Zd]:i.SRC_ALPHA,[c0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[Jd]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[o0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[d0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(U,rt,xt,vt,Tt,Ft,ee,yt,Yt,$t){if(U===Ls){x===!0&&(ae(i.BLEND),x=!1);return}if(x===!1&&(Ut(i.BLEND),x=!0),U!==Jg){if(U!==y||$t!==N){if((P!==Ds||R!==Ds)&&(i.blendEquation(i.FUNC_ADD),P=Ds,R=Ds),$t)switch(U){case No:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qd:i.blendFunc(i.ONE,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $d:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",U);break}else switch(U){case No:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yd:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $d:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",U);break}b=null,M=null,A=null,h=null,I.set(0,0,0),z=0,y=U,N=$t}return}Tt=Tt||rt,Ft=Ft||xt,ee=ee||vt,(rt!==P||Tt!==R)&&(i.blendEquationSeparate(be[rt],be[Tt]),P=rt,R=Tt),(xt!==b||vt!==M||Ft!==A||ee!==h)&&(i.blendFuncSeparate(Ie[xt],Ie[vt],Ie[Ft],Ie[ee]),b=xt,M=vt,A=Ft,h=ee),(yt.equals(I)===!1||Yt!==z)&&(i.blendColor(yt.r,yt.g,yt.b,Yt),I.copy(yt),z=Yt),y=U,N=!1}function Ln(U,rt){U.side===Wn?ae(i.CULL_FACE):Ut(i.CULL_FACE);let xt=U.side===Pn;rt&&(xt=!xt),ze(xt),U.blending===No&&U.transparent===!1?Le(Ls):Le(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let vt=U.stencilWrite;l.setTest(vt),vt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function Dn(U){U!==$g?(Ut(i.CULL_FACE),U!==tt&&(U===Xd?i.cullFace(i.BACK):U===Zg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),tt=U}function hn(U){U!==H&&(j&&i.lineWidth(U),H=U)}function Vn(U,rt,xt){U?(Ut(i.POLYGON_OFFSET_FILL),(J!==rt||T!==xt)&&(J=rt,T=xt,o.getReversed()&&(rt=-rt,xt=-xt),i.polygonOffset(rt,xt))):ae(i.POLYGON_OFFSET_FILL)}function Xn(U){U?Ut(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Qn(U){U===void 0&&(U=i.TEXTURE0+ot-1),ht!==U&&(i.activeTexture(U),ht=U)}function W(U,rt,xt){xt===void 0&&(ht===null?xt=i.TEXTURE0+ot-1:xt=ht);let vt=Mt[xt];vt===void 0&&(vt={type:void 0,texture:void 0},Mt[xt]=vt),(vt.type!==U||vt.texture!==rt)&&(ht!==xt&&(i.activeTexture(xt),ht=xt),i.bindTexture(U,rt||_t[U]),vt.type=U,vt.texture=rt)}function Tn(){let U=Mt[ht];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function wt(){try{i.texSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function mt(){try{i.texImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function dt(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function gt(U,rt){m[U]!==rt&&(i.pixelStorei(U,rt),m[U]=rt)}function Lt(U){lt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function st(U){Rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Rt.copy(U))}function at(U,rt){let xt=u.get(rt);xt===void 0&&(xt=new WeakMap,u.set(rt,xt));let vt=xt.get(U);vt===void 0&&(vt=i.getUniformBlockIndex(rt,U.name),i.uniformBlockBinding(rt,vt,vt),xt.set(U,vt))}function St(U,rt,xt){let Tt=u.get(rt).get(U);c[Tt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,xt),c[Tt]=xt)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},ht=null,Mt={},p={},c={},g=new WeakMap,_=[],C=null,x=!1,y=null,P=null,b=null,M=null,R=null,A=null,h=null,I=new se(0,0,0),z=0,N=!1,V=null,tt=null,H=null,J=null,T=null,lt.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Ut,disable:ae,bindFramebuffer:en,getBoundFramebuffer:ie,drawBuffers:Pe,useProgram:kt,setBlending:Le,setMaterial:Ln,setFlipSided:ze,setCullFace:Dn,setLineWidth:hn,setPolygonOffset:Vn,setScissorTest:Xn,activeTexture:Qn,bindTexture:W,unbindTexture:Tn,compressedTexImage2D:Ge,compressedTexImage3D:De,texImage2D:Y,texImage3D:mt,pixelStorei:gt,getParameter:dt,updateUBOMapping:at,uniformBlockBinding:St,texStorage2D:L,texStorage3D:S,texSubImage2D:wt,texSubImage3D:Ve,compressedTexSubImage2D:re,compressedTexSubImage3D:le,scissor:Lt,viewport:st,reset:qt}}function ww(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new me,f=new WeakMap,m=new Set,p,g=new WeakMap,_=new Set,C=new FinalizationRegistry(L=>_.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,S){return x?new OffscreenCanvas(L,S):wo("canvas")}function P(L,S,Y){let mt=1,dt=le(L);if((dt.width>Y||dt.height>Y)&&(mt=Y/Math.max(dt.width,dt.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(mt*dt.width),Lt=Math.floor(mt*dt.height);p===void 0&&(p=y(gt,Lt));let st=S?y(gt,Lt):p;return st.width=gt,st.height=Lt,st.getContext("2d").drawImage(L,0,0,gt,Lt),ue("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+gt+"x"+Lt+")."),st}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),L;return L}function b(L){return L.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,Y,mt,dt,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Lt;mt&&(Lt=t.get("EXT_texture_norm16"),Lt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=S;if(S===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8),Y===i.UNSIGNED_SHORT&&Lt&&(st=Lt.R16_EXT),Y===i.SHORT&&Lt&&(st=Lt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8),Y===i.UNSIGNED_SHORT&&Lt&&(st=Lt.RG16_EXT),Y===i.SHORT&&Lt&&(st=Lt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&Lt&&(st=Lt.RGB16_EXT),Y===i.SHORT&&Lt&&(st=Lt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),S===i.RGBA){let at=gt?Pa:we.getTransfer(dt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=at===Oe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Lt&&(st=Lt.RGBA16_EXT),Y===i.SHORT&&Lt&&(st=Lt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function h(L,S){let Y;return L?S===null||S===Yi||S===Us?Y=i.DEPTH24_STENCIL8:S===xi?Y=i.DEPTH32F_STENCIL8:S===Uo&&(Y=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yi||S===Us?Y=i.DEPTH_COMPONENT24:S===xi?Y=i.DEPTH_COMPONENT32F:S===Uo&&(Y=i.DEPTH_COMPONENT16),Y}function I(L,S){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function z(L){let S=new WeakRef(L);n.get(L).__ref=S,_.add(S),C.register(L,S,S)}function N(L){let S=n.get(L).__ref;S!==void 0&&(_.delete(S),C.unregister(S))}function V(L){H(L.target)}function tt(L){J(L.target)}function H(L){L.removeEventListener("dispose",V),N(L),ot(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&m.delete(L)}function J(L){L.removeEventListener("dispose",tt),N(L),G(L)}function T(){for(let L of _){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?J(S):H(S))}_.clear(),m.clear()}function ot(L){let S=n.get(L);if(S.__webglInit===void 0)return;let Y=L.source,mt=g.get(Y);if(mt){let dt=mt[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&j(L),Object.keys(mt).length===0&&g.delete(Y)}n.remove(L)}function j(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let Y=L.source,mt=g.get(Y);delete mt[S.__cacheKey],o.memory.textures--}function G(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&H(Y),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(S.__webglFramebuffer[dt]))for(let gt=0;gt<S.__webglFramebuffer[dt].length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[dt][gt]);else i.deleteFramebuffer(S.__webglFramebuffer[dt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[dt])}else{if(Array.isArray(S.__webglFramebuffer))for(let dt=0;dt<S.__webglFramebuffer.length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[dt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let dt=0;dt<S.__webglColorRenderbuffer.length;dt++)S.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[dt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let mt=L.textures;for(let dt=0,gt=mt.length;dt<gt;dt++){let Lt=n.get(mt[dt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(mt[dt])}n.remove(L)}let $=0;function ht(){$=0}function Mt(){return $}function Dt(L){$=L}function jt(){let L=$;return L>=r.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,L}function lt(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Rt(L,S){let Y=n.get(L);if(L.isVideoTexture&&Ve(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let mt=L.image;if(mt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(Y,L,S);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function Xt(L,S){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Le(Y,L,S);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function _t(L,S){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Le(Y,L,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function Ut(L,S){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Ln(Y,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let ae={[Jn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},en={[on]:i.NEAREST,[du]:i.NEAREST_MIPMAP_NEAREST,[sf]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[g0]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},ie={[v0]:i.NEVER,[pf]:i.ALWAYS,[b0]:i.LESS,[df]:i.LEQUAL,[M0]:i.EQUAL,[ff]:i.GEQUAL,[S0]:i.GREATER,[w0]:i.NOTEQUAL};function Pe(L,S){let Y=S.magFilter,mt=S.minFilter;if(S.type===xi&&S.format!==ur&&S.format!==vr&&t.has("OES_texture_float_linear")===!1&&((Y!==on||mt!==on&&mt!==du)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=on,mt=mt!==on&&mt!==Kn&&S.mipmaps.length>0?du:on),i.texParameteri(L,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ae[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,en[Y]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,en[mt]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ie[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==sf&&S.minFilter!==Ns||S.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function kt(L,S){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",V),z(S));let mt=S.source,dt=g.get(mt);dt===void 0&&(dt={},g.set(mt,dt));let gt=lt(S);if(gt!==L.__cacheKey){dt[gt]===void 0&&(dt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),dt[gt].usedTimes++;let Lt=dt[L.__cacheKey];Lt!==void 0&&(dt[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&j(S)),L.__cacheKey=gt,L.__webglTexture=dt[gt].texture}return Y}function be(L,S,Y){return Math.floor(Math.floor(L/Y)/S)}function Ie(L,S,Y,mt){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,mt,S.data);else{gt.sort((qt,U)=>qt.start-U.start);let Lt=0;for(let qt=1;qt<gt.length;qt++){let U=gt[Lt],rt=gt[qt],xt=U.start+U.count,vt=be(rt.start,S.width,4),Tt=be(U.start,S.width,4);rt.start<=xt+1&&vt===Tt&&be(rt.start+rt.count-1,S.width,4)===vt?U.count=Math.max(U.count,rt.start+rt.count-U.start):(++Lt,gt[Lt]=rt)}gt.length=Lt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let qt=0,U=gt.length;qt<U;qt++){let rt=gt[qt],xt=Math.floor(rt.start/4),vt=Math.ceil(rt.count/4),Tt=xt%S.width,Ft=Math.floor(xt/S.width),ee=vt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Ft,ee,yt,Y,mt,S.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Le(L,S,Y){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let dt=kt(L,S),gt=S.source;e.bindTexture(mt,L.__webglTexture,i.TEXTURE0+Y);let Lt=n.get(gt);if(gt.version!==Lt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let yt=we.getPrimaries(we.workingColorSpace),Yt=S.colorSpace===Ji?null:we.getPrimaries(S.colorSpace),$t=S.colorSpace===Ji||yt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let at=P(S.image,!1,r.maxTextureSize);at=re(S,at);let St=s.convert(S.format,S.colorSpace),qt=s.convert(S.type),U=A(S.internalFormat,St,qt,S.normalized,S.colorSpace,S.isVideoTexture);Pe(mt,S);let rt,xt=S.mipmaps,vt=S.isVideoTexture!==!0,Tt=Lt.__version===void 0||dt===!0,Ft=gt.dataReady,ee=I(S,at);if(S.isDepthTexture)U=h(S.format===vr,S.type),Tt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,U,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,U,at.width,at.height,0,St,qt,null));else if(S.isDataTexture)if(xt.length>0){vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ee,U,xt[0].width,xt[0].height);for(let yt=0,Yt=xt.length;yt<Yt;yt++)rt=xt[yt],vt?Ft&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,St,qt,rt.data):e.texImage2D(i.TEXTURE_2D,yt,U,rt.width,rt.height,0,St,qt,rt.data);S.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(i.TEXTURE_2D,ee,U,at.width,at.height),Ft&&Ie(S,at,St,qt)):e.texImage2D(i.TEXTURE_2D,0,U,at.width,at.height,0,St,qt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,xt[0].width,xt[0].height,at.depth);for(let yt=0,Yt=xt.length;yt<Yt;yt++)if(rt=xt[yt],S.format!==Zi)if(St!==null)if(vt){if(Ft)if(S.layerUpdates.size>0){let $t=bf(rt.width,rt.height,S.format,S.type);for(let At of S.layerUpdates){let he=rt.data.subarray(At*$t/rt.data.BYTES_PER_ELEMENT,(At+1)*$t/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,At,rt.width,rt.height,1,St,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,at.depth,St,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,U,rt.width,rt.height,at.depth,0,rt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,rt.width,rt.height,at.depth,St,qt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,U,rt.width,rt.height,at.depth,0,St,qt,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ee,U,xt[0].width,xt[0].height);for(let yt=0,Yt=xt.length;yt<Yt;yt++)rt=xt[yt],S.format!==Zi?St!==null?vt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,St,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,U,rt.width,rt.height,0,rt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Ft&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,rt.width,rt.height,St,qt,rt.data):e.texImage2D(i.TEXTURE_2D,yt,U,rt.width,rt.height,0,St,qt,rt.data)}else if(S.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,U,at.width,at.height,at.depth),Ft)if(S.layerUpdates.size>0){let yt=bf(at.width,at.height,S.format,S.type);for(let Yt of S.layerUpdates){let $t=at.data.subarray(Yt*yt/at.data.BYTES_PER_ELEMENT,(Yt+1)*yt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,at.width,at.height,1,St,qt,$t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,qt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,at.width,at.height,at.depth,0,St,qt,at.data);else if(S.isData3DTexture)vt?(Tt&&e.texStorage3D(i.TEXTURE_3D,ee,U,at.width,at.height,at.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,qt,at.data)):e.texImage3D(i.TEXTURE_3D,0,U,at.width,at.height,at.depth,0,St,qt,at.data);else if(S.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(i.TEXTURE_2D,ee,U,at.width,at.height);else{let yt=at.width,Yt=at.height;for(let $t=0;$t<ee;$t++)e.texImage2D(i.TEXTURE_2D,$t,U,yt,Yt,0,St,qt,null),yt>>=1,Yt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==yt){yt.appendChild(at),m.add(S),yt.onpaint=he=>{let je=he.changedElements;for(let bn of m)je.includes(bn.image)&&(bn.needsUpdate=!0)},yt.requestPaint();return}let Yt;try{Yt=yt.getElementImageDefaultSize(at)}catch(he){if(he.name!=="InvalidStateError")throw he;yt.requestPaint();return}let $t=Math.ceil(Yt.width),At=Math.ceil(Yt.height);if($t===0||At===0)return;(Tt||L.__width!==$t||L.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,At,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=$t,L.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:$t,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(vt&&Tt){let yt=le(xt[0]);e.texStorage2D(i.TEXTURE_2D,ee,U,yt.width,yt.height)}for(let yt=0,Yt=xt.length;yt<Yt;yt++)rt=xt[yt],vt?Ft&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,qt,rt):e.texImage2D(i.TEXTURE_2D,yt,U,St,qt,rt);S.generateMipmaps=!1}else if(vt){if(Tt){let yt=le(at);e.texStorage2D(i.TEXTURE_2D,ee,U,yt.width,yt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,qt,at)}else e.texImage2D(i.TEXTURE_2D,0,U,St,qt,at);b(S)&&S.mipmapsAutoUpdate===!0&&M(mt),Lt.__version=gt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Ln(L,S,Y){if(S.image.length!==6)return;let mt=kt(L,S),dt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let gt=n.get(dt);if(dt.version!==gt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let Lt=we.getPrimaries(we.workingColorSpace),st=S.colorSpace===Ji?null:we.getPrimaries(S.colorSpace),at=S.colorSpace===Ji||Lt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,qt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let At=0;At<6;At++)!St&&!qt?U[At]=P(S.image[At],!0,r.maxCubemapSize):U[At]=qt?S.image[At].image:S.image[At],U[At]=re(S,U[At]);let rt=U[0],xt=s.convert(S.format,S.colorSpace),vt=s.convert(S.type),Tt=A(S.internalFormat,xt,vt,S.normalized,S.colorSpace),Ft=S.isVideoTexture!==!0,ee=gt.__version===void 0||mt===!0,yt=dt.dataReady,Yt=I(S,rt);Pe(i.TEXTURE_CUBE_MAP,S);let $t;if(S.isDepthTexture){if(Tt=h(S.format===vr,S.type),ee)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,rt.width,rt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,rt.width,rt.height,0,xt,vt,null)}else if(St){Ft&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Tt,rt.width,rt.height);for(let At=0;At<6;At++){$t=U[At].mipmaps;for(let he=0;he<$t.length;he++){let je=$t[he];S.format!==Zi?xt!==null?Ft?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,je.width,je.height,xt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,Tt,je.width,je.height,0,je.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,0,0,je.width,je.height,xt,vt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he,Tt,je.width,je.height,0,xt,vt,je.data)}}}else{if($t=S.mipmaps,Ft&&ee){$t.length>0&&Yt++;let At=le(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,Tt,At.width,At.height)}for(let At=0;At<6;At++)if(qt){Ft?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,U[At].width,U[At].height,xt,vt,U[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,U[At].width,U[At].height,0,xt,vt,U[At].data);for(let he=0;he<$t.length;he++){let bn=$t[he].image[At].image;Ft?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,bn.width,bn.height,xt,vt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,Tt,bn.width,bn.height,0,xt,vt,bn.data)}}else{Ft?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt,vt,U[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,xt,vt,U[At]);for(let he=0;he<$t.length;he++){let je=$t[he];Ft?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,0,0,xt,vt,je.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,he+1,Tt,xt,vt,je.image[At])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ze(L,S,Y,mt,dt,gt){let Lt=s.convert(Y.format,Y.colorSpace),st=s.convert(Y.type),at=A(Y.internalFormat,Lt,st,Y.normalized,Y.colorSpace),St=n.get(S),qt=n.get(Y);if(qt.__renderTarget=S,!St.__hasExternalTextures){let U=Math.max(1,S.width>>gt),rt=Math.max(1,S.height>>gt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,gt,at,U,rt,S.depth,0,Lt,st,null):e.texImage2D(dt,gt,at,U,rt,0,Lt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),wt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,dt,qt.__webglTexture,0,De(S)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,dt,qt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(L,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let mt=S.depthTexture,dt=mt&&mt.isDepthTexture?mt.type:null,gt=h(S.stencilBuffer,dt),Lt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(S),gt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(S),gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,L)}else{let mt=S.textures;for(let dt=0;dt<mt.length;dt++){let gt=mt[dt],Lt=s.convert(gt.format,gt.colorSpace),st=s.convert(gt.type),at=A(gt.internalFormat,Lt,st,gt.normalized,gt.colorSpace);wt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(S),at,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(L,S,Y){let mt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(S.depthTexture);dt.__renderTarget=S;let gt=mt?S.depthTexture.image[0]:S.depthTexture.image;(!dt.__webglTexture||gt.width!==S.width||gt.height!==S.height)&&(gt.width=S.width,gt.height=S.height,S.depthTexture.needsUpdate=!0),mt?Ut(S.depthTexture,0):Rt(S.depthTexture,0);let Lt=dt.__webglTexture,st=De(S),at=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,St=S.depthTexture.format===vr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ur)wt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Lt,0);else if(S.depthTexture.format===vr)wt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,at,Lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,at,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(L){let S=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let mt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),mt){let dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,mt.removeEventListener("dispose",dt)};mt.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=mt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)hn(S.__webglFramebuffer[mt],L,mt);else L.texture.mipmaps.length>0?hn(S.__webglFramebuffer[0],L,0):hn(S.__webglFramebuffer,L,0);else if(Y){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]===void 0)S.__webglDepthbuffer[mt]=i.createRenderbuffer(),Dn(S.__webglDepthbuffer[mt],L,!1);else{let dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Dn(S.__webglDepthbuffer,L,!1);else{let dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(L,S,Y){let mt=n.get(L);S!==void 0&&ze(mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Vn(L)}function Qn(L){let S=L.texture,Y=n.get(L),mt=n.get(S);L.addEventListener("dispose",tt),z(L);let dt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Lt=dt.length>1;if(Lt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let st=0;st<6;st++)if(S.mipmaps.length>0){Y.__webglFramebuffer[st]=[];for(let at=0;at<S.mipmaps.length;at++)Y.__webglFramebuffer[st][at]=i.createFramebuffer()}else Y.__webglFramebuffer[st]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let st=0;st<S.mipmaps.length;st++)Y.__webglFramebuffer[st]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let st=0,at=dt.length;st<at;st++){let St=n.get(dt[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&wt(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let st=0;st<dt.length;st++){let at=dt[st];Y.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[st]);let St=s.convert(at.format,at.colorSpace),qt=s.convert(at.type),U=A(at.internalFormat,St,qt,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),rt=De(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Y.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Dn(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,S);for(let st=0;st<6;st++)if(S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)ze(Y.__webglFramebuffer[st][at],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else ze(Y.__webglFramebuffer[st],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);b(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let st=0,at=dt.length;st<at;st++){let St=dt[st],qt=n.get(St),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,qt.__webglTexture),Pe(U,St),ze(Y.__webglFramebuffer,L,St,i.COLOR_ATTACHMENT0+st,U,0),b(St)&&M(U)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,mt.__webglTexture),Pe(st,S),S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)ze(Y.__webglFramebuffer[at],L,S,i.COLOR_ATTACHMENT0,st,at);else ze(Y.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,st,0);b(S)?M(st):S.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Vn(L)}function W(L){let S=L.textures;for(let Y=0,mt=S.length;Y<mt;Y++){let dt=S[Y];if(b(dt)&&dt.mipmapsAutoUpdate===!0){let gt=R(L),Lt=n.get(dt).__webglTexture;e.bindTexture(gt,Lt),M(gt),e.unbindTexture()}}}let Tn=[];function Ge(L){if(L.samples>0){if(wt(L)===!1){let S=L.textures,Y=L.width,mt=L.height,dt=i.COLOR_BUFFER_BIT,gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(L),st=S.length>1;if(st)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);let qt=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,dt,i.NEAREST),c===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+St),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Tn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);let qt=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function De(L){return Math.min(r.maxSamples,L.samples)}function wt(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(L){let S=o.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function re(L,S){let Y=L.colorSpace,mt=L.format,dt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Ia&&Y!==Ji&&(we.getTransfer(Y)===Oe?(mt!==Zi||dt!==si)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Y)),S}function le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=jt,this.resetTextureUnits=ht,this.getTextureUnits=Mt,this.setTextureUnits=Dt,this.setTexture2D=Rt,this.setTexture2DArray=Xt,this.setTexture3D=_t,this.setTextureCube=Ut,this.rebindTextures=Xn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=wt,this.dispose=T}function Tw(i,t){function e(n,r=Ji){let s,o=we.getTransfer(r);if(n===si)return i.UNSIGNED_BYTE;if(n===pu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===fu)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===hf)return i.RGB;if(n===Zi)return i.RGBA;if(n===ur)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===us)return i.RG;if(n===yu)return i.RG_INTEGER;if(n===_u)return i.RGBA_INTEGER;if(n===ol||n===al||n===ll||n===cl)if(o===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ol)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ol)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ll)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===bu||n===Mu||n===Su)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Su)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Tu||n===Eu||n===Au||n===Ru||n===ul||n===Cu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wu||n===Tu)return o===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Au)return s.COMPRESSED_R11_EAC;if(n===Ru)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return s.COMPRESSED_RG11_EAC;if(n===Cu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Wu||n===Gu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Iu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ou)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ku)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vu||n===Xu||n===qu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Vu)return o===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===$u||n===hl||n===Zu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$u)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Cw(i,t){function e(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,yf(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,P,b,M){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),m(x,y)):y.isMeshPhongMaterial?(s(x,y),f(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),p(x,y),y.isMeshPhysicalMaterial&&g(x,y,M)):y.isMeshMatcapMaterial?(s(x,y),_(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),C(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&l(x,y)):y.isPointsMaterial?c(x,y,P,b):y.isSpriteMaterial?u(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,e(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Pn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,e(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Pn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,e(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,e(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let P=t.get(y),b=P.envMap,M=P.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(mx),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform))}function l(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,P,b){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*P,x.scale.value=b*.5,y.map&&(x.map.value=y.map,e(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function f(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function p(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,P){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Pn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){let P=t.get(y).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Iw(i,t,e,n){let r={},s={};function o(P,b){let M=b.program;n.uniformBlockBinding(P,M,r[P.id])}function l(P,b){let M=r[P.id];M===void 0&&(_(P),M=c(P),r[P.id]=M,P.addEventListener("dispose",x));let R=b.program;n.updateUBOMapping(P,R);let A=t.render.frame;s[P.id]!==A&&(u(P),s[P.id]=A)}function c(P){let b=i.createBuffer(),M=P.__size,R=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(P){let b=r[P.id],M=P.uniforms,R=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,h=M.length;A<h;A++){let I=M[A];if(Array.isArray(I))for(let z=0,N=I.length;z<N;z++)f(I[z],A,z,R);else f(I,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,b,M,R){if(p(P,b,M,R)===!0){let A=P.__offset,h=P.value;if(Array.isArray(h)){let I=0;for(let z=0;z<h.length;z++){let N=h[z],V=C(N,!0);m(N,P.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,P.__data)}}function m(P,b,M){typeof P=="number"||typeof P=="boolean"?b[M]=P:P.isMatrix3?(b[M]=P.elements[0],b[M+1]=P.elements[1],b[M+2]=P.elements[2],b[M+3]=0,b[M+4]=P.elements[3],b[M+5]=P.elements[4],b[M+6]=P.elements[5],b[M+7]=0,b[M+8]=P.elements[6],b[M+9]=P.elements[7],b[M+10]=P.elements[8],b[M+11]=0):ArrayBuffer.isView(P)?b.set(P.subarray(0,b.length-M),M):P.toArray(b,M)}function p(P,b,M,R){let A=P.value,h=b+"_"+M;if(Array.isArray(A)){R[h]===void 0&&(R[h]=[]);let I=R[h],z=!1;for(let N=0;N<A.length;N++)g(A[N],I,N)===!0&&(z=!0);return z}return g(A,R,h)}function g(P,b,M){if(b[M]===void 0)return typeof P=="number"||typeof P=="boolean"?b[M]=P:ArrayBuffer.isView(P)?b[M]=P.slice():b[M]=P.clone(),!0;{let R=b[M];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return b[M]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(R.equals(P)===!1)return R.copy(P),!0}}return!1}function _(P){let b=P.uniforms,M=0,R=16;for(let h=0,I=b.length;h<I;h++){let z=Array.isArray(b[h])?b[h]:[b[h]];for(let N=0,V=z.length;N<V;N++){let tt=z[N],H=Array.isArray(tt.value)?tt.value:[tt.value],J=Array.isArray(b[h])||Array.isArray(tt.value),T=M;for(let j=0,G=H.length;j<G;j++){let $=H[j],ht=C($,J),Mt=M%R,Dt=Mt%ht.boundary,jt=Mt+Dt;M+=Dt,jt!==0&&R-jt<ht.storage&&(M+=R-jt),j===0&&(T=M),M+=ht.storage}let ot=tt.type==="int"?Int32Array:tt.type==="uint"?Uint32Array:Float32Array;tt.__data=new ot((M-T)/Float32Array.BYTES_PER_ELEMENT),tt.__offset=T}}let A=M%R;return A>0&&(M+=R-A),P.__size=M,P.__cache={},this}function C(P,b){let M={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(M.boundary=4,M.storage=4):P.isVector2?(M.boundary=8,M.storage=8):P.isVector3||P.isColor?(M.boundary=16,M.storage=12):P.isVector4?(M.boundary=16,M.storage=16):P.isMatrix3?(M.boundary=16,M.storage=48):P.isMatrix4?(M.boundary=16,M.storage=64):P.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(M.boundary=16,M.storage=P.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",P),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(P){let b=P.target;b.removeEventListener("dispose",x),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function y(){for(let P in r)i.deleteBuffer(r[P]);r={},s={}}return{bind:o,update:l,dispose:y}}function Lw(){return br===null&&(br=new Oa(Pw,16,16,us,$i),br.name="DFG_LUT",br.minFilter=Kn,br.magFilter=Kn,br.wrapS=Cn,br.wrapT=Cn,br.generateMipmaps=!1,br.needsUpdate=!0),br}var q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Wv,Gv,Vv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Wb,Gb,Vb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,yM,_M,vM,bM,MM,SM,wM,ve,gl,ju,TM,z0,EM,If,Bt,Mr,Ku,RM,ox,H0,NM,UM,ax,lx,FM,OM,BM,Oo,ZM,cx,ux,hx,dx,fx,px,W0,G0,V0,X0,q0,Pf,Lf,Df,Rf,Fo,BS,kS,Z0,GS,Qu,ZS,KS,jS,ew,iw,ow,Uf,Ff,pw,yw,_w,vw,bw,rx,pl,Cf,Ew,Aw,Of,Bf,Rw,mx,Pw,br,eh,kf=Jr(()=>{Af();Af();q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q_=`#ifdef USE_AOMAP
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
#endif`,j_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sv=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ov=`#ifdef USE_ANISOTROPY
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
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Gv=`uniform sampler2D dfgLUT;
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
}`,Vv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eb=`#if defined( USE_POINTS_UV )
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
#endif`,nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ab=`#ifdef USE_MORPHTARGETS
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
#endif`,lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pb=`#ifdef USE_NORMALMAP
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
#endif`,mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_b=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ib=`float getShadowMask() {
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
}`,Pb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lb=`#ifdef USE_SKINNING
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
#endif`,Db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nb=`#ifdef USE_SKINNING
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
#endif`,Ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kb=`#ifdef USE_TRANSMISSION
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
#endif`,zb=`#ifdef USE_TRANSMISSION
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qb=`uniform sampler2D t2D;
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`uniform float backgroundBlurriness;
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
}`,Zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`#include <common>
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
}`,Qb=`#if DEPTH_PACKING == 3200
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
}`,jb=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`uniform float scale;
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
}`,rM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,oM=`uniform vec3 diffuse;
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
}`,aM=`#define LAMBERT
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define MATCAP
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
}`,uM=`#define MATCAP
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
}`,hM=`#define NORMAL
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
}`,dM=`#define NORMAL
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
}`,fM=`#define PHONG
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
}`,pM=`#define PHONG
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
}`,mM=`#define STANDARD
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
}`,gM=`#define STANDARD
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
}`,xM=`#define TOON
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
}`,yM=`#define TOON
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
}`,_M=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,bM=`#include <common>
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
}`,MM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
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
}`,wM=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:q_,alphahash_pars_fragment:Y_,alphamap_fragment:$_,alphamap_pars_fragment:Z_,alphatest_fragment:J_,alphatest_pars_fragment:K_,aomap_fragment:Q_,aomap_pars_fragment:j_,batching_pars_vertex:tv,batching_vertex:ev,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:rv,iridescence_fragment:sv,bumpmap_pars_fragment:ov,clipping_planes_fragment:av,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:uv,color_fragment:hv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:xv,displacementmap_vertex:yv,emissivemap_fragment:_v,emissivemap_pars_fragment:vv,colorspace_fragment:bv,colorspace_pars_fragment:Mv,envmap_fragment:Sv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Tv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Ov,envmap_vertex:Av,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Iv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Fv,lights_toon_fragment:Bv,lights_toon_pars_fragment:kv,lights_phong_fragment:zv,lights_phong_pars_fragment:Hv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Vv,lights_fragment_maps:Xv,lights_fragment_end:qv,lightprobes_pars_fragment:Yv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Kv,map_fragment:Qv,map_pars_fragment:jv,map_particle_fragment:tb,map_particle_pars_fragment:eb,metalnessmap_fragment:nb,metalnessmap_pars_fragment:ib,morphinstance_vertex:rb,morphcolor_vertex:sb,morphnormal_vertex:ob,morphtarget_pars_vertex:ab,morphtarget_vertex:lb,normal_fragment_begin:cb,normal_fragment_maps:ub,normal_pars_fragment:hb,normal_pars_vertex:db,normal_vertex:fb,normalmap_pars_fragment:pb,clearcoat_normal_fragment_begin:mb,clearcoat_normal_fragment_maps:gb,clearcoat_pars_fragment:xb,iridescence_pars_fragment:yb,opaque_fragment:_b,packing:vb,premultiplied_alpha_fragment:bb,project_vertex:Mb,dithering_fragment:Sb,dithering_pars_fragment:wb,roughnessmap_fragment:Tb,roughnessmap_pars_fragment:Eb,shadowmap_pars_fragment:Ab,shadowmap_pars_vertex:Rb,shadowmap_vertex:Cb,shadowmask_pars_fragment:Ib,skinbase_vertex:Pb,skinning_pars_vertex:Lb,skinning_vertex:Db,skinnormal_vertex:Nb,specularmap_fragment:Ub,specularmap_pars_fragment:Fb,tonemapping_fragment:Ob,tonemapping_pars_fragment:Bb,transmission_fragment:kb,transmission_pars_fragment:zb,uv_pars_fragment:Hb,uv_pars_vertex:Wb,uv_vertex:Gb,worldpos_vertex:Vb,background_vert:Xb,background_frag:qb,backgroundCube_vert:Yb,backgroundCube_frag:$b,cube_vert:Zb,cube_frag:Jb,depth_vert:Kb,depth_frag:Qb,distance_vert:jb,distance_frag:tM,equirect_vert:eM,equirect_frag:nM,linedashed_vert:iM,linedashed_frag:rM,meshbasic_vert:sM,meshbasic_frag:oM,meshlambert_vert:aM,meshlambert_frag:lM,meshmatcap_vert:cM,meshmatcap_frag:uM,meshnormal_vert:hM,meshnormal_frag:dM,meshphong_vert:fM,meshphong_frag:pM,meshphysical_vert:mM,meshphysical_frag:gM,meshtoon_vert:xM,meshtoon_frag:yM,points_vert:_M,points_frag:vM,shadow_vert:bM,shadow_frag:MM,sprite_vert:SM,sprite_frag:wM},gl=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new za(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ss(5,5,5),s=new xr({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ls});s.uniforms.tEquirect.value=e;let o=new cn(r,s),l=e.minFilter;return e.minFilter===Ns&&(e.minFilter=Kn),new Lo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},ju=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lo(1,10,null),this._boxMesh=new cn(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wr||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};TM=256,z0=256,EM=512,If=class{constructor(t){this._cubeMapGenerator=new ju(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ju(6/s),16),TM),l=Math.min(2*o,z0),c=2/l,u=2/o,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=th(o,!1,!1),n.texture.minFilter=Kn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=AM());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(m.width/l),p.sourceSize.value=l,p.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Wr||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ju(r),z0),EM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Bt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Mr={basic:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Gn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Gn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Gn([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Gn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Gn([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Gn([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Gn([Bt.common,Bt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Gn([Bt.lights,Bt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Mr.physical={uniforms:Gn([Mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};Ku={r:0,b:0,g:0},RM=new We,ox=new ge;ox.set(-1,0,0,0,1,0,0,0,1);H0=256,NM=3,UM=20,ax=256,lx=16,FM=3,OM=new it,BM=new se,Oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ju(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=OM}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(BM));let x=new Lo(n,r,f);return x.position.copy(l),x.update(c,t),c.autoClear=m,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=_,t.background=C,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(H0,Ju(t))}_fromTexture(t,e){t.mapping===Wr||t.mapping===cs?this._setSize(t.image.length===0?H0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=th(t,!1,!1),n=Math.log2(t)-NM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kM(),this._integrationMaterial=zM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/lx);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-FM)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(ax*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=HM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};ZM={[Kd]:"LINEAR_TONE_MAPPING",[Qd]:"REINHARD_TONE_MAPPING",[jd]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};cx=new zn,ux=new zr(1,1),hx=new Ha(1),dx=new La,fx=new qc,px=new za,W0=[],G0=[],V0=new Float32Array(16),X0=new Float32Array(9),q0=new Float32Array(4);Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gS(e.type)}},Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FS(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;Fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);OS(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};BS=37297,kS=0;Z0=new ge;GS={[Kd]:"Linear",[Qd]:"Reinhard",[jd]:"Cineon",[il]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};Qu=new it;ZS=/^[ \t]*#include +<([\w\d./]+)>/gm;KS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jS={[nl]:"SHADOWMAP_TYPE_PCF",[Do]:"SHADOWMAP_TYPE_VSM"};ew={[cs]:"ENVMAP_MODE_REFRACTION"};iw={[hu]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};ow=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=ow++,this.code=t,this.usedTimes=0}};pw=0;yw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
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
}`,vw=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],bw=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],rx=new We,pl=new it,Cf=new it;Ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Aw=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xr({vertexShader:Ew,fragmentShader:Aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new cn(new Ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends hr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,m=null,p=null,g=null,_=null,C=typeof XRWebGLBinding<"u",x=new Of,y={},P=e.getContextAttributes(),b=null,M=null,R=[],A=[],h=new me,I=null,z=null,N=new kn;N.viewport=new qe;let V=new kn;V.viewport=new qe;let tt=[N,V],H=new lu,J=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Rt=R[lt];return Rt===void 0&&(Rt=new Ao,R[lt]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(lt){let Rt=R[lt];return Rt===void 0&&(Rt=new Ao,R[lt]=Rt),Rt.getGripSpace()},this.getHand=function(lt){let Rt=R[lt];return Rt===void 0&&(Rt=new Ao,R[lt]=Rt),Rt.getHandSpace()};function ot(lt){let Rt=A.indexOf(lt.inputSource);if(Rt===-1)return;let Xt=R[Rt];Xt!==void 0&&(Xt.update(lt.inputSource,lt.frame,u||o),Xt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function j(){r.removeEventListener("select",ot),r.removeEventListener("selectstart",ot),r.removeEventListener("selectend",ot),r.removeEventListener("squeeze",ot),r.removeEventListener("squeezestart",ot),r.removeEventListener("squeezeend",ot),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",G);for(let lt=0;lt<R.length;lt++){let Rt=A[lt];Rt!==null&&(A[lt]=null,R[lt].disconnect(Rt))}J=null,T=null,x.reset();for(let lt in y)delete y[lt];if(t.setRenderTarget(b),g=null,p=null,m=null,r=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(h.width,h.height,!1),z!==null){let lt=z.camera;lt.fov=z.fov,lt.zoom=z.zoom,lt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",ot),r.addEventListener("selectstart",ot),r.addEventListener("selectend",ot),r.addEventListener("squeeze",ot),r.addEventListener("squeezestart",ot),r.addEventListener("squeezeend",ot),r.addEventListener("end",j),r.addEventListener("inputsourceschange",G),P.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(h),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,_t=null,Ut=null;P.depth&&(Ut=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=P.stencil?vr:ur,_t=P.stencil?Us:Yi);let ae={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:s};m=this.getBinding(),p=m.createProjectionLayer(ae),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new mi(p.textureWidth,p.textureHeight,{format:Zi,type:si,depthTexture:new zr(p.textureWidth,p.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Xt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,Xt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new mi(g.framebufferWidth,g.framebufferHeight,{format:Zi,type:si,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),jt.setContext(r),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(lt){for(let Rt=0;Rt<lt.removed.length;Rt++){let Xt=lt.removed[Rt],_t=A.indexOf(Xt);_t>=0&&(A[_t]=null,R[_t].disconnect(Xt))}for(let Rt=0;Rt<lt.added.length;Rt++){let Xt=lt.added[Rt],_t=A.indexOf(Xt);if(_t===-1){for(let ae=0;ae<R.length;ae++)if(ae>=A.length){A.push(Xt),_t=ae;break}else if(A[ae]===null){A[ae]=Xt,_t=ae;break}if(_t===-1)break}let Ut=R[_t];Ut&&Ut.connect(Xt)}}function $(lt,Rt){Rt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Rt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let Rt=lt.near,Xt=lt.far;x.texture!==null&&(x.depthNear>0&&(Rt=x.depthNear),x.depthFar>0&&(Xt=x.depthFar)),H.near=V.near=N.near=Rt,H.far=V.far=N.far=Xt,(J!==H.near||T!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),J=H.near,T=H.far),H.layers.mask=lt.layers.mask|6,N.layers.mask=H.layers.mask&-5,V.layers.mask=H.layers.mask&-3;let _t=lt.parent,Ut=H.cameras;$(H,_t);for(let ae=0;ae<Ut.length;ae++)$(Ut[ae],_t);H.projectionMatrix.copy(N.projectionMatrix),H.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&lt.isPerspectiveCamera&&(z={camera:lt,fov:lt.fov,zoom:lt.zoom}),ht(lt,H,_t)};function ht(lt,Rt,Xt){Xt===null?lt.matrix.copy(Rt.matrixWorld):(lt.matrix.copy(Xt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Rt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Rt.projectionMatrix),lt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Gc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(lt){c=lt,p!==null&&(p.fixedFoveation=lt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(lt){return y[lt]};let Mt=null;function Dt(lt,Rt){if(f=Rt.getViewerPose(u||o),_=Rt,f!==null){let Xt=f.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let _t=!1;Xt.length!==H.cameras.length&&(H.cameras.length=0,_t=!0);for(let ie=0;ie<Xt.length;ie++){let Pe=Xt[ie],kt=null;if(g!==null)kt=g.getViewport(Pe);else{let Ie=m.getViewSubImage(p,Pe);kt=Ie.viewport,ie===0&&(t.setRenderTargetTextures(M,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(M))}let be=tt[ie];be===void 0&&(be=new kn,be.layers.enable(ie),be.viewport=new qe,tt[ie]=be),be.matrix.fromArray(Pe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Pe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(kt.x,kt.y,kt.width,kt.height),ie===0&&(H.matrix.copy(be.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),_t===!0&&H.cameras.push(be)}let Ut=r.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){m=n.getBinding();let ie=m.getDepthInformation(Xt[0]);ie&&ie.isValid&&ie.texture&&x.init(ie,r.renderState)}if(Ut&&Ut.includes("camera-access")&&C){t.state.unbindTexture(),m=n.getBinding();for(let ie=0;ie<Xt.length;ie++){let Pe=Xt[ie].camera;if(Pe){let kt=y[Pe];kt||(kt=new Wa,y[Pe]=kt);let be=m.getCameraImage(Pe);kt.sourceTexture=be}}}}for(let Xt=0;Xt<R.length;Xt++){let _t=A[Xt],Ut=R[Xt];_t!==null&&Ut!==void 0&&Ut.update(_t,Rt,u||o)}Mt&&Mt(lt,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),_=null}let jt=new sx;jt.setAnimationLoop(Dt),this.setAnimationLoop=function(lt){Mt=lt},this.dispose=function(){}}},Rw=new We,mx=new ge;mx.set(-1,0,0,0,1,0,0,0,1);Pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),br=null;eh=class{constructor(t={}){let{canvas:e=E0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:g=si}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let C=g,x=new Set([_u,yu,xu]),y=new Set([si,Yi,Uo,Us,pu,mu]),P=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,h=[],I=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,V=!1,tt=null,H=null,J=null,T=null;this._outputColorSpace=un;let ot=0,j=0,G=null,$=-1,ht=null,Mt=new qe,Dt=new qe,jt=null,lt=new se(0),Rt=0,Xt=e.width,_t=e.height,Ut=1,ae=null,en=null,ie=new qe(0,0,Xt,_t),Pe=new qe(0,0,Xt,_t),kt=!1,be=new rs,Ie=new $c,Le=!1,Ln=!1,ze=new We,Dn=new it,hn=new qe,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function Qn(){return G===null?Ut:1}let W=n;function Tn(w,k){return e.getContext(w,k)}let Ge,De,wt,Ve,re,le,L,S,Y,mt,dt,gt,Lt,st,at,St,qt,U,rt,xt,vt,Tt,Ft;try{let w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",At,!1),W===null){let k="webgl2";if(W=Tn(k,w),W===null)throw Tn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ce("WebGLRenderer: "+w.message),w}function ee(){Ge=new GM(W),Ge.init(),vt=new Tw(W,Ge),De=new LM(W,Ge,t,vt),wt=new Sw(W,Ge),De.reversedDepthBuffer&&p&&wt.buffers.depth.setReversed(!0),H=W.createFramebuffer(),J=W.createFramebuffer(),T=W.createFramebuffer(),Ve=new qM(W),re=new cw,le=new ww(W,Ge,wt,re,De,vt,Ve),L=new WM(N),S=new X_(W),Tt=new IM(W,S),Y=new VM(W,S,Ve,Tt),mt=new $M(W,Y,S,Tt,Ve),U=new YM(W,De,le),at=new DM(re),dt=new lw(N,L,Ge,De,Tt,at),gt=new Cw(N,re),Lt=new hw,st=new xw(Ge),qt=new CM(N,L,wt,mt,_,c),St=new Mw(N,mt,De),Ft=new Iw(W,Ve,De,wt),rt=new PM(W,Ge,Ve),xt=new XM(W,Ge,Ve),Ve.programs=dt.programs,N.capabilities=De,N.extensions=Ge,N.properties=re,N.renderLists=Lt,N.shadowMap=St,N.state=wt,N.info=Ve}C!==si&&(z=new JM(C,e.width,e.height,l,r,s));let yt=new Bf(N,W);this.xr=yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(w){w===void 0||w===Ut||(Ut=w,this.setSize(Xt,_t,!1))},this.getSize=function(w){return w.set(Xt,_t)},this.setSize=function(w,k,nt=!0){if(yt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Xt=w,_t=k,e.width=Math.floor(w*Ut),e.height=Math.floor(k*Ut),nt===!0&&(e.style.width=w+"px",e.style.height=k+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Xt*Ut,_t*Ut).floor()},this.setDrawingBufferSize=function(w,k,nt){Xt=w,_t=k,Ut=nt,e.width=Math.floor(w*nt),e.height=Math.floor(k*nt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(C===si){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Mt)},this.getViewport=function(w){return w.copy(ie)},this.setViewport=function(w,k,nt,q){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,k,nt,q),wt.viewport(Mt.copy(ie).multiplyScalar(Qn()).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,k,nt,q){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,k,nt,q),wt.scissor(Dt.copy(Pe).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(w){wt.setScissorTest(kt=w)},this.setOpaqueSort=function(w){ae=w},this.setTransparentSort=function(w){en=w},this.getClearColor=function(w){return w.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,nt=!0){let q=0;if(w){let Z=!1;if(G!==null){let Ct=G.texture.format;Z=x.has(Ct)}if(Z){let Ct=G.texture.type,It=y.has(Ct),Et=qt.getClearColor(),Pt=qt.getClearAlpha(),Kt=Et.r,oe=Et.g,Me=Et.b;It?(P[0]=Kt,P[1]=oe,P[2]=Me,P[3]=Pt,W.clearBufferuiv(W.COLOR,0,P)):(b[0]=Kt,b[1]=oe,b[2]=Me,b[3]=Pt,W.clearBufferiv(W.COLOR,0,b))}else q|=W.COLOR_BUFFER_BIT}k&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),tt=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",At,!1),z!==null&&z.dispose(),qt.dispose(),Lt.dispose(),st.dispose(),le.dispose(),re.dispose(),L.dispose(),mt.dispose(),Y.dispose(),Tt.dispose(),Ft.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Ki),yt.removeEventListener("sessionend",Pi),Li.stop()};function Yt(w){w.preventDefault(),gf("WebGLRenderer: Context Lost."),V=!0}function $t(){gf("WebGLRenderer: Context Restored."),V=!1;let w=Ve.autoReset,k=St.enabled,nt=St.autoUpdate,q=St.needsUpdate,Z=St.type;ee(),Ve.autoReset=w,St.enabled=k,St.autoUpdate=nt,St.needsUpdate=q,St.type=Z}function At(w){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function he(w){let k=w.target;k.removeEventListener("dispose",he),je(k)}function je(w){bn(w),re.remove(w)}function bn(w){let k=re.get(w).programs;k!==void 0&&(k.forEach(function(nt){dt.releaseProgram(nt)}),(w.isShaderMaterial||w.isNodeMaterial)&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,nt,q,Z,Ct){k===null&&(k=Vn);let It=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Et=Vo(w,k,nt,q,Z);wt.setMaterial(q,It);let Pt=nt.index,Kt=1;if(q.wireframe===!0){if(Pt=Y.getWireframeAttribute(nt),Pt===void 0)return;Kt=2}let oe=nt.drawRange,Me=nt.attributes.position,Gt=oe.start*Kt,_e=(oe.start+oe.count)*Kt;Ct!==null&&(Gt=Math.max(Gt,Ct.start*Kt),_e=Math.min(_e,(Ct.start+Ct.count)*Kt)),Pt!==null?(Gt=Math.max(Gt,0),_e=Math.min(_e,Pt.count)):Me!=null&&(Gt=Math.max(Gt,0),_e=Math.min(_e,Me.count));let nn=_e-Gt;if(nn<0||nn===1/0)return;Tt.setup(Z,q,Et,nt,Pt);let Ne,fe=rt;if(Pt!==null&&(Ne=S.get(Pt),fe=xt,fe.setIndex(Ne)),Z.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*Qn()),fe.setMode(W.LINES)):fe.setMode(W.TRIANGLES);else if(Z.isLine){let xn=q.linewidth;xn===void 0&&(xn=1),wt.setLineWidth(xn*Qn()),Z.isLineSegments?fe.setMode(W.LINES):Z.isLineLoop?fe.setMode(W.LINE_LOOP):fe.setMode(W.LINE_STRIP)}else Z.isPoints?fe.setMode(W.POINTS):Z.isSprite&&fe.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))fe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let xn=Z._multiDrawStarts,Vt=Z._multiDrawCounts,ke=Z._multiDrawCount,Ce=Pt?S.get(Pt).bytesPerElement:1,Qi=re.get(q).currentProgram.getUniforms();for(let rn=0;rn<ke;rn++)Qi.setValue(W,"_gl_DrawID",rn),fe.render(xn[rn]/Ce,Vt[rn])}else if(Z.isInstancedMesh)fe.renderInstances(Gt,nn,Z.count);else if(nt.isInstancedBufferGeometry){let xn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Vt=Math.min(nt.instanceCount,xn);fe.renderInstances(Gt,nn,Vt)}else fe.render(Gt,nn)};function Ii(w,k,nt,q){tt!==null&&w.isNodeMaterial&&tt.setObject(q,w),Le===!0&&at.setState(w,nt,!1),w.transparent===!0&&w.side===Wn&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,ds(w,k,q),w.side=yr,w.needsUpdate=!0,ds(w,k,q),w.side=Wn):ds(w,k,q)}this.compile=function(w,k,nt=null){nt===null&&(nt=w),tt!==null&&tt.renderStart(w,k,nt),A=st.get(nt),A.init(k),I.push(A),nt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),w!==nt&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),tt!==null&&tt.updateLights(A.state.lightsArray),Ln=this.localClippingEnabled,Le=at.init(this.clippingPlanes,Ln),Le===!0&&at.setGlobalState(this.clippingPlanes,k),tt!==null&&St.render(A.state.shadowsArray,nt,k);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ct=Z.material;if(Ct)if(Array.isArray(Ct))for(let It=0;It<Ct.length;It++){let Et=Ct[It];Ii(Et,nt,k,Z),q.add(Et)}else Ii(Ct,nt,k,Z),q.add(Ct)}),A=I.pop(),tt!==null&&tt.renderEnd(),q},this.compileAsync=function(w,k,nt=null){let q=this.compile(w,k,nt);return new Promise(Z=>{function Ct(){if(q.forEach(function(It){let Pt=re.get(It).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(It)}),q.size===0){Z(w);return}setTimeout(Ct,10)}Ge.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let oi=null;function Sr(w){oi&&oi(w)}function Ki(){Li.stop()}function Pi(){Li.start()}let Li=new sx;Li.setAnimationLoop(Sr),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(w){oi=w,yt.setAnimationLoop(w),w===null?Li.stop():Li.start()},yt.addEventListener("sessionstart",Ki),yt.addEventListener("sessionend",Pi),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;tt!==null&&tt.renderStart(w,k);let nt=yt.enabled===!0&&yt.isPresenting===!0,q=z!==null&&(G===null||nt)&&z.begin(N,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(k),k=yt.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,k,G),A=st.get(w,I.length),A.init(k),A.state.textureUnits=le.getTextureUnits(),I.push(A),ze.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ie.setFromArrayCamera(k):be.setFromProjectionMatrix(ze,Ri,k.reversedDepth),Ln=this.localClippingEnabled,Le=at.init(this.clippingPlanes,Ln),R=Lt.get(w,h.length),R.init(),h.push(R),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let It=N.xr.getDepthSensingMesh();It!==null&&Bs(It,k,-1/0,N.sortObjects)}Bs(w,k,0,N.sortObjects),R.finish(),tt!==null&&tt.updateLights(A.state.lightsArray),N.sortObjects===!0&&R.sort(ae,en),Xn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Xn&&qt.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Le===!0&&at.beginShadows();let Z=A.state.shadowsArray;if(St.render(Z,w,k),Le===!0&&at.endShadows(),(q&&z.hasRenderPass())===!1){let It=R.opaque,Et=R.transmissive;if(A.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Et.length>0)for(let Kt=0,oe=Pt.length;Kt<oe;Kt++){let Me=Pt[Kt];hs(It,Et,w,Me)}Xn&&qt.render(w);for(let Kt=0,oe=Pt.length;Kt<oe;Kt++){let Me=Pt[Kt];ks(R,w,Me,Me.viewport)}}else Et.length>0&&hs(It,Et,w,k),Xn&&qt.render(w),ks(R,w,k)}G!==null&&j===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),q&&z.end(N),w.isScene===!0&&w.onAfterRender(N,w,k),Tt.resetDefaultState(),$=-1,ht=null,I.pop(),I.length>0?(A=I[I.length-1],le.setTextureUnits(A.state.textureUnits),Le===!0&&at.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,h.pop(),h.length>0?R=h[h.length-1]:R=null,tt!==null&&tt.renderEnd()};function Bs(w,k,nt,q){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)nt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let It=k.isArrayCamera?Ie:be;if(!w.frustumCulled||w.intersectsFrustum(It)){q&&hn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ze);let Et=mt.update(w),Pt=w.material;Pt.visible&&R.push(w,Et,Pt,nt,hn.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let It=k.isArrayCamera?Ie:be;if(!w.frustumCulled||w.intersectsFrustum(It)){let Et=mt.update(w),Pt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),hn.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),hn.copy(Et.boundingSphere.center)),hn.applyMatrix4(w.matrixWorld).applyMatrix4(ze)),Array.isArray(Pt)){let Kt=Et.groups;for(let oe=0,Me=Kt.length;oe<Me;oe++){let Gt=Kt[oe],_e=Pt[Gt.materialIndex];_e&&_e.visible&&R.push(w,Et,_e,nt,hn.z,Gt,k)}}else Pt.visible&&R.push(w,Et,Pt,nt,hn.z,null,k)}}}let Ct=w.children;for(let It=0,Et=Ct.length;It<Et;It++)Bs(Ct[It],k,nt,q)}function ks(w,k,nt,q){let{opaque:Z,transmissive:Ct,transparent:It}=w;A.setupLightsView(nt),Le===!0&&at.setGlobalState(N.clippingPlanes,nt),q&&wt.viewport(Mt.copy(q)),Z.length>0&&Gr(Z,k,nt),Ct.length>0&&Gr(Ct,k,nt),It.length>0&&Gr(It,k,nt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function hs(w,k,nt,q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Gt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new mi(1,1,{generateMipmaps:!0,type:Gt?$i:si,minFilter:Ns,samples:Math.max(4,De.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ct=A.state.transmissionRenderTarget[q.id],It=q.viewport||Mt;Ct.setSize(It.z*N.transmissionResolutionScale,It.w*N.transmissionResolutionScale);let Et=N.getRenderTarget(),Pt=N.getActiveCubeFace(),Kt=N.getActiveMipmapLevel();N.setRenderTarget(Ct),N.getClearColor(lt),Rt=N.getClearAlpha(),Rt<1&&N.setClearColor(16777215,.5),N.clear(),Xn&&qt.render(nt);let oe=N.toneMapping;N.toneMapping=_r;let Me=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Le===!0&&at.setGlobalState(N.clippingPlanes,q),Gr(w,nt,q),le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let _e=0,nn=k.length;_e<nn;_e++){let Ne=k[_e],{object:fe,geometry:xn,material:Vt,group:ke}=Ne;if(Vt.side===Wn&&fe.layers.test(q.layers)){let Ce=Vt.side;Vt.side=Pn,Vt.needsUpdate=!0,an(fe,nt,q,xn,Vt,ke),Vt.side=Ce,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(le.updateMultisampleRenderTarget(Ct),le.updateRenderTargetMipmap(Ct))}N.setRenderTarget(Et,Pt,Kt),N.setClearColor(lt,Rt),Me!==void 0&&(q.viewport=Me),N.toneMapping=oe}function Gr(w,k,nt){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Ct=w.length;Z<Ct;Z++){let It=w[Z],{object:Et,geometry:Pt,group:Kt}=It,oe=It.material;oe.allowOverride===!0&&q!==null&&(oe=q),Et.layers.test(nt.layers)&&an(Et,k,nt,Pt,oe,Kt)}}function an(w,k,nt,q,Z,Ct){tt!==null&&Z.isNodeMaterial&&tt.setObject(w,Z),w.onBeforeRender(N,k,nt,q,Z,Ct),w.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(N,k,nt,q,w,Ct),Z.transparent===!0&&Z.side===Wn&&Z.forceSinglePass===!1?(Z.side=Pn,Z.needsUpdate=!0,N.renderBufferDirect(nt,k,q,Z,w,Ct),Z.side=yr,Z.needsUpdate=!0,N.renderBufferDirect(nt,k,q,Z,w,Ct),Z.side=Wn):N.renderBufferDirect(nt,k,q,Z,w,Ct),w.onAfterRender(N,k,nt,q,Z,Ct)}function Go(w){let k=0;for(let nt of w)nt.texture!==null&&k++;return k}function ds(w,k,nt){k.isScene!==!0&&(k=Vn);let q=re.get(w),Z=A.state.lights,Ct=A.state.shadowsArray,It=Z.state.version,Et=dt.getParameters(w,Z.state,Ct,k,nt,A.state.lightProbeGridArray),Pt=dt.getProgramCacheKey(Et),Kt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=L.get(w.envMap||q.environment,oe),q.envMapRotation=q.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Kt===void 0&&(w.addEventListener("dispose",he),Kt=new Map,q.programs=Kt,q.programVariants=new Map);let Me=Kt.get(Pt);if(Me!==void 0){if(q.currentProgram===Me&&q.lightsStateVersion===It)return yi(w,Et),Me}else Et.uniforms=dt.getUniforms(w),tt!==null&&w.isNodeMaterial&&tt.build(w,nt,Et),w.onBeforeCompile(Et,N),Me=dt.acquireProgram(Et,Pt),Kt.set(Pt,Me),q.uniforms=Et.uniforms;let Gt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Gt.clippingPlanes=at.uniform),yi(w,Et),q.needsLights=fs(w),q.lightsStateVersion=It,q.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Go(A.state.lightProbeGridArray),q.currentProgram=Me,q.uniformsList=null,Me}function En(w,k,nt,q,Z){let Ct=re.get(w),It=Ct.currentProgram.id+","+q+","+Z,Et=Ct.programVariants.get(It);return Et===void 0?(Et=ds(w,k,nt),Ct.programVariants.set(It,Et)):(Ct.currentProgram=Et,Ct.uniformsList=null,Ct.outputColorSpace=q,Ct.toneMapping=Z),Et}function ai(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Fo.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function yi(w,k){let nt=re.get(w);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function Vo(w,k,nt,q,Z){k.isScene!==!0&&(k=Vn),le.resetTextureUnits();let Ct=k.fog,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Et=G===null?N.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:we.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Kt=L.get(q.envMap||It,Pt),oe=q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Me=!!nt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Gt=!!nt.morphAttributes.position,_e=!!nt.morphAttributes.normal,nn=!!nt.morphAttributes.color,Ne=_r;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ne=N.toneMapping);let fe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,xn=fe!==void 0?fe.length:0,Vt=re.get(q),ke=A.state.lights;if(Le===!0&&(Ln===!0||w!==ht)){let Be=w===ht&&q.id===$;at.setState(q,w,Be)}let Ce=!1,Qi=!1;q.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==ke.state.version||Z.isBatchedMesh&&Vt.batching===!1||!Z.isBatchedMesh&&Vt.batching===!0||Z.isBatchedMesh&&Vt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Vt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Vt.instancing===!1||!Z.isInstancedMesh&&Vt.instancing===!0||Z.isSkinnedMesh&&Vt.skinning===!1||!Z.isSkinnedMesh&&Vt.skinning===!0||Z.isInstancedMesh&&Vt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Vt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Vt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Vt.instancingMorph===!1&&Z.morphTexture!==null||Vt.envMap!==Kt||q.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==oe||Vt.vertexTangents!==Me||Vt.morphTargets!==Gt||Vt.morphNormals!==_e||Vt.morphColors!==nn||Vt.morphTargetsCount!==xn||Vt.numLightProbeGrids!==Go(A.state.lightProbeGridArray)?Ce=!0:(Vt.outputColorSpace!==Et||Vt.toneMapping!==Ne)&&(Qi=!0):(Ce=!0,Vt.__version=q.version);let rn=Vt.currentProgram;(Ce===!0||Qi===!0)&&(rn=Qi===!0?En(q,k,Z,Et,Ne):ds(q,k,Z),tt&&q.isNodeMaterial&&tt.onUpdateProgram(q,rn,Vt));let qn=!1,li=!1,Yn=!1,Jt=rn.getUniforms(),ln=Vt.uniforms;if(wt.useProgram(rn.program)&&(qn=!0,li=!0,Yn=!0),q.id!==$&&($=q.id,li=!0),qn||ht!==w){wt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Jt.setValue(W,"projectionMatrix",w.projectionMatrix),Jt.setValue(W,"viewMatrix",w.matrixWorldInverse);let He=Jt.map.cameraPosition;He!==void 0&&He.setValue(W,Dn.setFromMatrixPosition(w.matrixWorld)),De.logarithmicDepthBuffer&&Jt.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Jt.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),ht!==w&&(ht=w,li=!0,Yn=!0)}if(Vt.needsLights&&(ke.state.sunShadowMap.length>0&&Jt.setValue(W,"sunShadowMap",ke.state.sunShadowMap,le),ke.state.directionalShadowMap.length>0&&Jt.setValue(W,"directionalShadowMap",ke.state.directionalShadowMap,le),ke.state.spotShadowMap.length>0&&Jt.setValue(W,"spotShadowMap",ke.state.spotShadowMap,le),ke.state.pointShadowMap.length>0&&Jt.setValue(W,"pointShadowMap",ke.state.pointShadowMap,le)),Z.isSkinnedMesh){Jt.setOptional(W,Z,"bindMatrix"),Jt.setOptional(W,Z,"bindMatrixInverse");let Be=Z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Jt.setValue(W,"boneTexture",Be.boneTexture,le))}Z.isBatchedMesh&&(Jt.setOptional(W,Z,"batchingTexture"),Jt.setValue(W,"batchingTexture",Z._matricesTexture,le),Jt.setOptional(W,Z,"batchingIdTexture"),Jt.setValue(W,"batchingIdTexture",Z._indirectTexture,le),Jt.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Jt.setValue(W,"batchingColorTexture",Z._colorsTexture,le));let dn=nt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&U.update(Z,nt,rn),(li||Vt.receiveShadow!==Z.receiveShadow)&&(Vt.receiveShadow=Z.receiveShadow,Jt.setValue(W,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Lw()),li){if(Jt.setValue(W,"toneMappingExposure",N.toneMappingExposure),Vt.needsLights&&zs(ln,Yn),Ct&&q.fog===!0&&gt.refreshFogUniforms(ln,Ct),gt.refreshMaterialUniforms(ln,q,Ut,_t,A.state.transmissionRenderTarget[w.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Be=M,He=0;for(let jn of A.state.lightProbeGridArray)jn.texture!==null&&(Be.textures[He]=jn.texture,Be.min[He]=jn.boundingBox.min,Be.max[He]=jn.boundingBox.max,Be.resolution[He]=jn.resolution,Be.intensity[He]=jn.intensity,He++);for(let jn in Be)Be[jn].length=He;ln.probesSH.value=Be.textures,ln.probesMin.value=Be.min,ln.probesMax.value=Be.max,ln.probesResolution.value=Be.resolution,ln.probesIntensity.value=Be.intensity}Fo.upload(W,ai(Vt),ln,le)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fo.upload(W,ai(Vt),ln,le),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Jt.setValue(W,"center",Z.center),Jt.setValue(W,"modelViewMatrix",Z.modelViewMatrix),Jt.setValue(W,"normalMatrix",Z.normalMatrix),Jt.setValue(W,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Be=q.uniformsGroups;for(let He=0,jn=Be.length;He<jn;He++){let _l=Be[He];Ft.update(_l,rn),Ft.bind(_l,rn)}}return rn}function zs(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function fs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,k,nt){let q=re.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),re.get(w.texture).__webglTexture=k,re.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:nt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let nt=re.get(w);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,nt=0){G=w,ot=k,j=nt;let q=null,Z=!1,Ct=!1;if(w){let Et=re.get(w);if(Et.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(W.FRAMEBUFFER,Et.__webglFramebuffer),Mt.copy(w.viewport),Dt.copy(w.scissor),jt=w.scissorTest,wt.viewport(Mt),wt.scissor(Dt),wt.setScissorTest(jt),$=-1;return}else if(Et.__webglFramebuffer===void 0)le.setupRenderTarget(w);else if(Et.__hasExternalTextures)le.rebindTextures(w,re.get(w.texture).__webglTexture,re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let oe=w.depthTexture;if(Et.__boundDepthTexture!==oe){if(oe!==null&&re.has(oe)&&(w.width!==oe.image.width||w.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Ct=!0);let Kt=re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[k])?q=Kt[k][nt]:q=Kt[k],Z=!0):w.samples>0&&le.useMultisampledRTT(w)===!1?q=re.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?q=Kt[nt]:q=Kt,Mt.copy(w.viewport),Dt.copy(w.scissor),jt=w.scissorTest}else Mt.copy(ie).multiplyScalar(Ut).round(),Dt.copy(Pe).multiplyScalar(Ut).round(),jt=kt;if(nt!==0&&(q=H),wt.bindFramebuffer(W.FRAMEBUFFER,q)&&wt.drawBuffers(w,q),wt.viewport(Mt),wt.scissor(Dt),wt.setScissorTest(jt),Z){let Et=re.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,nt)}else if(Ct){let Et=k;for(let Pt=0;Pt<w.textures.length;Pt++){let Kt=re.get(w.textures[Pt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Pt,Kt.__webglTexture,nt,Et)}}else if(w!==null&&nt!==0){let Et=re.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Et.__webglTexture,nt)}$=-1};function Di(w){let k=re.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=De.textureFormatReadable(w.format),k.__typeReadable=De.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,nt,q,Z,Ct,It,Et=0){if(!(w&&w.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Kt=wt.getBoundFramebuffer(W.READ_FRAMEBUFFER);wt.bindFramebuffer(W.READ_FRAMEBUFFER,Pt);try{let oe=w.textures[Et],Me=oe.format,Gt=oe.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let _e=Di(oe);if(_e.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-q&&nt>=0&&nt<=w.height-Z&&W.readPixels(k,nt,q,Z,vt.convert(Me),vt.convert(Gt),Ct)}finally{wt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(w,k,nt,q,Z,Ct,It,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Pt=Pt[It]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(k>=0&&k<=w.width-q&&nt>=0&&nt<=w.height-Z){let Kt=wt.getBoundFramebuffer(W.READ_FRAMEBUFFER);wt.bindFramebuffer(W.READ_FRAMEBUFFER,Pt);let oe=w.textures[Et],Me=oe.format,Gt=oe.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Et);let _e=Di(oe);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,nn),W.bufferData(W.PIXEL_PACK_BUFFER,Ct.byteLength,W.STREAM_READ),W.readPixels(k,nt,q,Z,vt.convert(Me),vt.convert(Gt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(W.READ_FRAMEBUFFER,Kt);let Ne=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await R0(W,Ne,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,nn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ct),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(nn),W.deleteSync(Ne),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,nt=0){let q=Math.pow(2,-nt),Z=Math.floor(w.image.width*q),Ct=Math.floor(w.image.height*q),It=k!==null?k.x:0,Et=k!==null?k.y:0;le.setTexture2D(w,0),wt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,It,Et,Z,Ct),wt.unbindTexture()},this.copyTextureToTexture=function(w,k,nt=null,q=null,Z=0,Ct=0){let It,Et,Pt,Kt,oe,Me,Gt,_e,nn,Ne=w.isCompressedTexture?w.mipmaps[Ct]:w.image;if(nt!==null)It=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Kt=nt.min.x,oe=nt.min.y,Me=nt.isBox3?nt.min.z:0;else{let Jt=Math.pow(2,-Z);It=Math.floor(w.width*Jt),Et=Math.floor(w.height*Jt),w.isDataArrayTexture?Pt=Ne.depth:w.isData3DTexture?Pt=Math.floor(Ne.depth*Jt):Pt=1,Kt=0,oe=0,Me=0}q!==null?(Gt=q.x,_e=q.y,nn=q.z):(Gt=0,_e=0,nn=0);let fe=vt.convert(k.format),xn=vt.convert(k.type),Vt;k.isData3DTexture?(le.setTexture3D(k,0),Vt=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(le.setTexture2DArray(k,0),Vt=W.TEXTURE_2D_ARRAY):(le.setTexture2D(k,0),Vt=W.TEXTURE_2D),wt.activeTexture(W.TEXTURE0),wt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),wt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),wt.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let ke=wt.getParameter(W.UNPACK_ROW_LENGTH),Ce=wt.getParameter(W.UNPACK_IMAGE_HEIGHT),Qi=wt.getParameter(W.UNPACK_SKIP_PIXELS),rn=wt.getParameter(W.UNPACK_SKIP_ROWS),qn=wt.getParameter(W.UNPACK_SKIP_IMAGES);wt.pixelStorei(W.UNPACK_ROW_LENGTH,Ne.width),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ne.height),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),wt.pixelStorei(W.UNPACK_SKIP_ROWS,oe),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,Me);let li=w.isDataArrayTexture||w.isData3DTexture,Yn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Jt=re.get(w),ln=re.get(k),dn=re.get(Jt.__renderTarget),Be=re.get(ln.__renderTarget);wt.bindFramebuffer(W.READ_FRAMEBUFFER,dn.__webglFramebuffer),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<Pt;He++)li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,re.get(w).__webglTexture,Z,Me+He),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,re.get(k).__webglTexture,Ct,nn+He)),W.blitFramebuffer(Kt,oe,Kt+It,oe+Et,Gt,_e,Gt+It,_e+Et,W.DEPTH_BUFFER_BIT,W.NEAREST);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||re.has(w)){let Jt=re.get(w),ln=re.get(k);wt.bindFramebuffer(W.READ_FRAMEBUFFER,J),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,T);for(let dn=0;dn<Pt;dn++)li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.__webglTexture,Z,Me+dn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Jt.__webglTexture,Z),Yn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ln.__webglTexture,Ct,nn+dn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ln.__webglTexture,Ct),Z!==0?W.blitFramebuffer(Kt,oe,Kt+It,oe+Et,Gt,_e,Gt+It,_e+Et,W.COLOR_BUFFER_BIT,W.NEAREST):Yn?W.copyTexSubImage3D(Vt,Ct,Gt,_e,nn+dn,Kt,oe,It,Et):W.copyTexSubImage2D(Vt,Ct,Gt,_e,Kt,oe,It,Et);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Yn?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(Vt,Ct,Gt,_e,nn,It,Et,Pt,fe,xn,Ne.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,Ct,Gt,_e,nn,Ne.width,Ne.height,Pt,fe,Ne.data):W.texSubImage3D(Vt,Ct,Gt,_e,nn,It,Et,Pt,fe,xn,Ne):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ct,Gt,_e,It,Et,fe,xn,Ne.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ct,Gt,_e,Ne.width,Ne.height,fe,Ne.data):W.texSubImage2D(W.TEXTURE_2D,Ct,Gt,_e,It,Et,fe,xn,Ne);wt.pixelStorei(W.UNPACK_ROW_LENGTH,ke),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,Qi),wt.pixelStorei(W.UNPACK_SKIP_ROWS,rn),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,qn),Ct===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),wt.unbindTexture()},this.initRenderTarget=function(w){re.get(w).__webglFramebuffer===void 0&&le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?le.setTextureCube(w,0):w.isData3DTexture?le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?le.setTexture2DArray(w,0):le.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){ot=0,j=0,G=null,wt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}});function zo(i){return new Za({color:0,emissive:16777215,emissiveIntensity:i})}var rh,gx=Jr(()=>{kf();rh=class extends Cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ss;t.deleteAttribute("uv");let e=new Hr({side:Pn}),n=new Hr,r=new Ps(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new cn(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new ka(t,n,6),l=new Hn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new cn(t,zo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new cn(t,zo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new cn(t,zo(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new cn(t,zo(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new cn(t,zo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new cn(t,zo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function _x(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function zf(i){let t=_x(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return sh[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function Nw(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function xx(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":"",i.quartz?"Q":"",i.darkStone?"K":"",i.view?"V":"",i.softGlow?"G":"",i.aoShadow?"A":"",i.floorMat?"FL":""].join("|")}function Uw(i,t){let e=i.ao,n=e?{hex:"#1b140d",alpha:Math.min(.44,Math.max(.08,e.a*1.65))}:Nw(i.c),s=(n.hex.toLowerCase()==="#9db3c0"||n.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:n.hex,alpha:.38}:n,o=_x(i.tex),l=!1,c=!1;if(!o&&i.tag?.part==="worktop"&&typeof s.hex=="string"&&s.hex.startsWith("#")&&s.hex.length>=7){let b=parseInt(s.hex.slice(1,3),16),M=parseInt(s.hex.slice(3,5),16),R=parseInt(s.hex.slice(5,7),16),A=.299*b+.587*M+.114*R;b>M+18&&M>R+8&&A>90&&A<210?o="oak":A>150?l=!0:c=!0}let u=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),f=!!e,m=!f&&i.tag?.part==="softglow",p=!!i.glow&&(n.hex.toLowerCase()==="#edf6fd"||n.hex.toLowerCase()==="#dfeef8"),g=!!(i.glow||t)&&!p&&!m&&s.alpha>=.99,_=!!(i.wtJoint||i.flat&&!u&&!g),C=!o&&!_&&!u&&!g&&i.tag?.part==="wall"&&i.tag.label!=="Boiler"&&s.alpha>.98,x=!f&&!m&&!!i.flat&&!!i.n&&i.n[2]>.9&&i.p.length>=3&&i.p.every(b=>Math.abs(b[2])<1.5),y=!o&&!l&&!c&&!g&&!p&&s.alpha>=.99;return{spec:{color:o||y?"#ffffff":s.hex,vertexColors:y,alpha:s.alpha,texKey:o,metal:u,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:g,doubleSide:!!(i.two||_||!i.n||i.carcSide),decal:_,wallPlaster:C,floorMat:x,view:p},vColor:s.hex}}function yx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Wo(i,t,e,n,r,s,o,l,c,u,f){let m=e[0]-t[0],p=e[1]-t[1],g=e[2]-t[2],_=n[0]-t[0],C=n[1]-t[1],x=n[2]-t[2],y=p*x-g*C,P=g*_-m*x,b=m*C-p*_;if(y*r+P*s+b*o<0){let h=e;e=n,n=h}let M=l(t),R=l(e),A=l(n);i.pos.push(t[0]*Qe,t[1]*Qe,t[2]*Qe,e[0]*Qe,e[1]*Qe,e[2]*Qe,n[0]*Qe,n[1]*Qe,n[2]*Qe),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(M[0],M[1],R[0],R[1],A[0],A[1]),i.matSpec.vertexColors&&i.col.push(c,u,f,c,u,f,c,u,f)}function Fw(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let b=r[1][0]-r[0][0],M=r[1][1]-r[0][1],R=r[1][2]-r[0][2],A=r[2][0]-r[0][0],h=r[2][1]-r[0][1],I=r[2][2]-r[0][2],z=M*I-R*h,N=R*A-b*I,V=b*h-M*A,tt=Math.hypot(z,N,V);tt>1e-6&&(s=z/tt,o=N/tt,l=V/tt)}let c=Math.abs(s),u=Math.abs(o),f=Math.abs(l),m=1/Math.max(.05,e),p=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,g=b=>{if(p){let h=(b[0]-p.o[0])*Qe,I=(b[1]-p.o[1])*Qe,z=(b[2]-p.o[2])*Qe,N=(h*p.ux[0]+I*p.ux[1]+z*p.ux[2])*m,V=(h*p.uy[0]+I*p.uy[1]+z*p.uy[2])*m;return[N,V]}let M=b[0]*Qe,R=b[1]*Qe,A=b[2]*Qe;if(i.matSpec.aoShadow&&t.ao){let h=t.ao,I=h.to[0]-h.from[0],z=h.to[1]-h.from[1],N=h.to[2]-h.from[2],V=I*I+z*z+N*N||1;return[.5,Math.max(0,Math.min(1,((b[0]-h.from[0])*I+(b[1]-h.from[1])*z+(b[2]-h.from[2])*N)/V))]}return(i.matSpec.softGlow||i.matSpec.view)&&r.length===4?b===r[0]?[0,0]:b===r[1]?[1,0]:b===r[2]?[1,1]:[0,1]:f>=c&&f>=u?[M*m,R*m]:c>=u?[R*m,A*m]:[M*m,A*m]},_=1,C=1,x=1;if(i.matSpec.vertexColors&&(Ho.set(n),t.tag?.part==="front"&&!yx(r)&&!t.hole&&(t.stroke?Ho.multiplyScalar(.92):t.fine&&t.noEdge&&Ho.multiplyScalar(.82)),_=Ho.r,C=Ho.g,x=Ho.b),yx(r)){let b=[r[0],r[1],r[2],r[3]],M=[r[5],r[8],r[7],r[6]];for(let R=0;R<4;R++){let A=(R+1)%4;Wo(i,b[R],b[A],M[A],s,o,l,g,_,C,x),Wo(i,b[R],M[A],M[R],s,o,l,g,_,C,x)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let b=r.map(M=>{let R=y[0],A=1/0;for(let h of y){let I=(h[0]-M[0])**2+(h[1]-M[1])**2+(h[2]-M[2])**2;I<A&&(A=I,R=h)}return R});for(let M=0;M<4;M++){let R=(M+1)%4;Wo(i,r[M],r[R],b[R],s,o,l,g,_,C,x),Wo(i,r[M],b[R],b[M],s,o,l,g,_,C,x)}return}if(r.length>=4){let b=[];for(let M of r)(!b.length||Math.hypot(M[0]-b[b.length-1][0],M[1]-b[b.length-1][1],M[2]-b[b.length-1][2])>.1)&&b.push(M);if(b.length>=2&&Math.hypot(b[0][0]-b[b.length-1][0],b[0][1]-b[b.length-1][1],b[0][2]-b[b.length-1][2])<.1&&b.pop(),b.length>=3){let M=b.map(A=>f>=c&&f>=u?new me(A[0],A[1]):c>=u?new me(A[1],A[2]):new me(A[0],A[2])),R=qa.triangulateShape(M,[]);if(R.length>0){for(let[A,h,I]of R)Wo(i,b[A],b[h],b[I],s,o,l,g,_,C,x);return}}}let P=r[0];for(let b=1;b<r.length-1;b++)Wo(i,P,r[b],r[b+1],s,o,l,g,_,C,x)}var Qe,sh,Ho,oh,vx=Jr(()=>{kf();gx();Rm();Vp();Qe=.001,sh={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Ho=new se;oh=class{constructor(t,e){Fe(this,"renderer");Fe(this,"threeScene");Fe(this,"camera");Fe(this,"pmrem");Fe(this,"envRT");Fe(this,"keyLight");Fe(this,"hemiLight");Fe(this,"fillLight");Fe(this,"roomLight");Fe(this,"loader");Fe(this,"texCache",new Map);Fe(this,"roughCache",new Map);Fe(this,"matCache",new Map);Fe(this,"rootGroup",new ri);Fe(this,"ceilingGroup",new ri);Fe(this,"backdropTex",null);Fe(this,"wallGroups",new Map);Fe(this,"virtWallMeta",new Map);Fe(this,"stubGroups",new Map);Fe(this,"hungGroups",new Map);Fe(this,"builtFor",null);Fe(this,"surroundFloor",null);Fe(this,"lastDark",null);Fe(this,"darkHemiAdded",0);Fe(this,"lastLights",null);Fe(this,"lastLevel",-1);Fe(this,"onTexReady");Fe(this,"drawCalls",0);Fe(this,"showroomTex",new Map);this.onTexReady=e;let n=new eh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=un,n.toneMapping=il,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=uu,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Cs;r.background=new se("#f3efe8"),this.threeScene=r,this.pmrem=new Oo(n),this.envRT=this.pmrem.fromScene(new rh,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new kn(46,1,.08,45),this.hemiLight=new Qa("#fcf7ee","#bca992",.34),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new Po("#fff1d6",1.92),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new Po("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Ps("#ffe2b3",.65,8,1.5),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new Ka}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=zf(t);if(n){let s=sh[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=un,o.wrapS=Jn,o.wrapT=Jn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Fh(t)&&typeof document<"u"){let s=Wp(t);if(s){let o=new gr(s);o.colorSpace=un,o.wrapS=Jn,o.wrapT=Jn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=sh[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=Ji,r.wrapS=Jn,r.wrapT=Jn;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getShowroomTex(t){let e=this.showroomTex.get(t);if(e)return e;if(typeof document>"u")return null;if(t==="plaster"){let c=this.loader.load("tex/plaster.jpg",u=>{let f=u.image,m=document.createElement("canvas");m.width=f.width||512,m.height=f.height||512;let p=m.getContext("2d");if(p){p.drawImage(f,0,0);let g=p.getImageData(0,0,m.width,m.height),_=g.data;for(let C=0;C<_.length;C+=4)for(let x=0;x<3;x++)_[C+x]=Math.round(255*(.82+.18*(_[C+x]/255)));p.putImageData(g,0,0),u.image=m}u.needsUpdate=!0,this.onTexReady()});return c.colorSpace=un,c.wrapS=Jn,c.wrapT=Jn,this.showroomTex.set(t,c),c}let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d");if(!r)return null;let s=t==="quartz"?7:31,o=()=>(s=s*16807%2147483647,s/2147483647);if(t==="quartz"){r.fillStyle="#faf8f3",r.fillRect(0,0,512,512);for(let c=0;c<11;c++){r.strokeStyle=c%3===0?"rgba(142,136,126,0.36)":"rgba(170,164,154,0.22)",r.lineWidth=c%3===0?2.4:1.2,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.45)*68,f+=28+o()*38,r.lineTo(u,f);r.stroke()}for(let c=0;c<1100;c++)r.fillStyle="rgba(120,115,106,"+(.05+o()*.12).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.5,1.5)}else if(t==="ao"){let c=r.createImageData(16,256),u=c.data;for(let m=0;m<256;m++){let p=m/255,g=Math.round(255*Math.pow(Math.max(0,1-p),2.1));for(let _=0;_<16;_++){let C=(m*16+_)*4;u[C]=255,u[C+1]=255,u[C+2]=255,u[C+3]=g}}r.putImageData(c,0,0);let f=new gr(n.width===16?n:(()=>{let m=document.createElement("canvas");return m.width=16,m.height=256,m.getContext("2d").putImageData(c,0,0),m})());return f.wrapS=Cn,f.wrapT=Cn,this.showroomTex.set(t,f),f}else if(t==="softglow"){let c=r.createImageData(512,512),u=c.data;for(let m=0;m<512;m++){let p=m/511,g=Math.pow(Math.max(0,1-p),1.75)*Math.min(1,p*12);for(let _=0;_<512;_++){let C=_/511,x=Math.min(C,1-C),y=Math.min(1,x/.14),P=Math.round(255*g*(y*y*(3-2*y))),b=(m*512+_)*4;u[b]=255,u[b+1]=255,u[b+2]=255,u[b+3]=P}}r.putImageData(c,0,0);let f=new gr(n);return f.wrapS=Cn,f.wrapT=Cn,this.showroomTex.set(t,f),f}else if(t==="view"){let c=r.createLinearGradient(0,0,0,512);c.addColorStop(0,"#f5f9fc"),c.addColorStop(.46,"#e5f0f6"),c.addColorStop(.64,"#d6e4d2"),c.addColorStop(1,"#bacaa8"),r.fillStyle=c,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.58)",r.beginPath(),r.ellipse(150,115,130,48,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(380,185,105,38,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(116,144,100,0.36)",r.beginPath(),r.ellipse(90,425,160,92,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(425,445,175,100,0,0,Math.PI*2),r.fill();let u=new gr(n);return u.colorSpace=un,u.wrapS=Cn,u.wrapT=Cn,this.showroomTex.set(t,u),u}else{r.fillStyle="#d8d4ce",r.fillRect(0,0,512,512);for(let c=0;c<2400;c++){let u=o()>.5?245:155;r.fillStyle="rgba("+u+","+(u-4)+","+(u-8)+","+(.1+o()*.16).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.8,1.8)}for(let c=0;c<7;c++){r.strokeStyle="rgba(248,244,236,0.24)",r.lineWidth=1.4,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.46)*72,f+=30+o()*40,r.lineTo(u,f);r.stroke()}}let l=new gr(n);return l.colorSpace=un,l.wrapS=Jn,l.wrapT=Jn,this.showroomTex.set(t,l),l}getMaterial(t){let e=xx(t),n=this.matCache.get(e);if(n)return n;let r=t.view?this.getShowroomTex("view"):t.quartz?this.getShowroomTex("quartz"):t.darkStone?this.getShowroomTex("darkstone"):t.texKey?this.getColorTex(t.texKey):t.wallPlaster?this.getShowroomTex("plaster"):null,s=t.texKey?zf(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",_=new Hr({color:new se(t.color),emissive:new se(t.color),emissiveIntensity:g?.92:1.35,roughness:.4,metalness:0,side:Wn});return this.matCache.set(e,_),_}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"||t.quartz||t.darkStone?.24:t.floorMat?.92:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,f=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:t.floorMat?0:c?.14:t.frontSatin?.1:.04,m=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18;if(t.aoShadow){let g=this.getShowroomTex("ao"),_=new is({color:new se(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Wn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return this.matCache.set(e,_),_}if(t.softGlow){let g=this.getShowroomTex("softglow"),_=new is({color:new se(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Wn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,_),_}if(t.view&&r){let g=new is({map:r,side:Wn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,g),g}let p=new $a({color:new se(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o&&!t.floorMat?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:f,clearcoatRoughness:m,...t.floorMat?{envMapIntensity:.15,specularIntensity:.1}:{},transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?Wn:yr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,p),p}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(b,M)=>{let R=b.get(M);return R||(R=new Map,b.set(M,R)),R},u=(b,M,R)=>{if(M.hitOnly)return;let{spec:A,vColor:h}=Uw(M,R);if(A.alpha<=.01)return;let I=xx(A),z=b.get(I);z||(z={pos:[],norm:[],uv:[],col:[],matSpec:A},b.set(I,z));let N=A.texKey?zf(A.texKey):null,V=N?sh[N].tileM:A.texKey?(Fh(A.texKey)?.def?.tileW||600)*Qe:1;Fw(z,M,V,h)};for(let b of t.objs){let M=!!(b.dress&&b.dress.startsWith("led:"));if(b.ceiling){for(let z of b.faces)u(r,z,M);continue}let R=b.wi!==void 0?b.wi:b.faces.find(z=>z.tag&&z.tag.wi!==void 0)?.tag?.wi;b.virtWall&&R!==void 0&&this.virtWallMeta.set(R,b.virtWall);let A=(b.layer===1||b.layer===1.5||b.layer===2)&&!b.unitId&&R!==void 0,h;if(b.unitId&&t.units.has(b.unitId)){let z=t.units.get(b.unitId),N=z.u,V=Math.min(...b.faces.flatMap(H=>(H.p||[]).map(J=>J[2])));(N.kind==="wall"||N.kind==="wfiller"||N.kind==="hood"||/hood|shelf|shelves/i.test(String(N.kind)))&&V>900&&!N.ward&&(h=z.wi)}let I=b.surround?n:A?c(s,R):h!==void 0?c(l,h):e;for(let z of b.faces)u(I,z,M)}for(let b of t.trim){let M=c(s,b.wi);for(let R of b.faces)u(M,R,!1)}for(let b of t.segs){if(b.isl)continue;let M=(A,h,I)=>[b.a[0]+b.dir[0]*A+b.n[0]*h,b.a[1]+b.dir[1]*A+b.n[1]*h,I],R=c(o,b.wi);for(let A of Mm(b,M))u(R,A,!1)}let f=(b,M,R)=>{for(let A of b.values()){if(A.pos.length===0)continue;let h=new mr;h.setAttribute("position",new In(A.pos,3)),h.setAttribute("normal",new In(A.norm,3)),h.setAttribute("uv",new In(A.uv,2)),A.matSpec.vertexColors&&A.col.length===A.pos.length&&h.setAttribute("color",new In(A.col,3));let I=this.getMaterial(A.matSpec),z=new cn(h,I);z.castShadow=R&&!A.matSpec.decal&&A.matSpec.alpha>=.95&&!A.matSpec.emissive,z.receiveShadow=!A.matSpec.emissive,M.add(z)}};f(e,this.rootGroup,!0);{let b=new ri;f(n,b,!0),this.surroundFloor=b,this.rootGroup.add(b)}f(r,this.ceilingGroup,!1);for(let[b,M]of s){let R=new ri;f(M,R,!1),this.wallGroups.set(b,R),this.rootGroup.add(R)}for(let[b,M]of l){let R=new ri;f(M,R,!0),this.hungGroups.set(b,R),this.rootGroup.add(R)}for(let[b,M]of o){let R=new ri;R.visible=!1,f(M,R,!1),this.stubGroups.set(b,R),this.rootGroup.add(R)}let[m,p,g,_]=t.bbox,C=(m+g)*.5*Qe,x=(p+_)*.5*Qe,y=Math.max(2.5,Math.hypot(g-m,_-p)*Qe*.72);this.keyLight.position.set(C-y*.85,x-y*.65,3.1),this.keyLight.target.position.set(C,x,.9),this.roomLight.position.set(C,x,2.2),this.keyLight.target.updateMatrixWorld();let P=this.keyLight.shadow.camera;P.left=-y,P.right=y,P.top=y,P.bottom=-y,P.near=.5,P.far=16,P.updateProjectionMatrix(),this.fillLight.position.set(C+y*.8,x+y*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new me);if((Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new se(t.wallColour)),!n.dark){if(!this.backdropTex&&typeof document<"u"){let b=document.createElement("canvas");b.width=4,b.height=256;let M=b.getContext("2d");if(M){let R=M.createLinearGradient(0,0,0,256);R.addColorStop(0,"#f3f0ea"),R.addColorStop(.55,"#e4ded4"),R.addColorStop(1,"#c9c1b4"),M.fillStyle=R,M.fillRect(0,0,4,256);let A=new gr(b);A.colorSpace=un,this.backdropTex=A}}this.backdropTex&&(this.threeScene.background=this.backdropTex)}let f=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),m=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==m||Math.abs(this.lastLevel-f)>.02){this.darkHemiAdded=0,this.threeScene.background=new se(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let b=m?1+.14*f:1;this.keyLight.intensity=1.75*b,this.hemiLight.intensity=(n.dark?.28:.38)*b,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(m?1+.08*f:1),this.roomLight.intensity=m?.65*Math.max(.25,f):0;let M=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=M>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=m,this.lastLevel=f}let p=e.pos[2]<=1900&&e.f[2]>-.35,g=new Set;if(n.cutaway){for(let b of t.segs)if(!b.isl){let M=e.pos[0]-b.a[0],R=e.pos[1]-b.a[1],A=e.pos[2]-b.a[2];if(M*b.n[0]+R*b.n[1]+A*b.n[2]<=0)g.add(b.wi);else if(p){let I=b.a[0]+b.dir[0]*b.len/2,z=b.a[1]+b.dir[1]*b.len/2,N=(I-e.pos[0])*e.f[0]+(z-e.pos[1])*e.f[1]<0,V=b.n[0]*e.f[0]+b.n[1]*e.f[1]>.55;N&&V&&g.add(b.wi)}}}for(let[b,M]of this.wallGroups){let R=this.virtWallMeta.get(b);if(R){let A=(e.pos[0]-R.mx)*R.nx+(e.pos[1]-R.my)*R.ny,h=(R.mx-e.pos[0])*e.f[0]+(R.my-e.pos[1])*e.f[1]<0,I=R.nx*e.f[0]+R.ny*e.f[1]>.55;M.visible=A>120&&!(p&&h&&I)}else M.visible=!g.has(b)}for(let[b,M]of this.stubGroups)M.visible=g.has(b)&&!p;for(let[b,M]of this.hungGroups)M.visible=!g.has(b);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let _=this.camera;_.position.set(e.pos[0]*Qe,e.pos[1]*Qe,e.pos[2]*Qe),_.up.set(e.u[0],e.u[1],e.u[2]),_.lookAt((e.pos[0]+e.f[0]*1e3)*Qe,(e.pos[1]+e.f[1]*1e3)*Qe,(e.pos[2]+e.f[2]*1e3)*Qe);let C=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;_.fov=C,_.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?_.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):_.clearViewOffset(),_.updateProjectionMatrix();let x=/^#([0-9a-f]{6})$/i.exec(t.frontColour||""),y=0;if(x){let b=parseInt(x[1],16),M=(b>>16&255)*.299+(b>>8&255)*.587+(b&255)*.114;y=Math.max(0,Math.min(1,(105-M)/25))}this.renderer.toneMappingExposure=1.06+y*1.14;let P=y*.994;this.hemiLight.intensity+=P-this.darkHemiAdded,this.darkHemiAdded=P,this.renderer.render(this.threeScene,_),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new me),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let f=u.getContext("2d");return f&&f.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function kw(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function Ex(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Hh(e)==="freezer"?"Freezer":Hh(e)==="fridge"?"Fridge":"Fridge freezer":Kl(e);return`Unit ${xa(i,e.id)} \xB7 ${r} ${e.width}${n}`}function Gf({on:i,color:t}){return(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function zw({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:f,onEdit:m,onCloseUnit:p,panel:g,tools:_,total:C,trade:x=!0,fill:y,finishes:P,grab:b,interior:M,faces:R,seamLabel:A,preview:h,onBlank:I,onJob:z,moveIsland:N,autoBtn:V,moveControls:tt,moveEditControls:H}){let J=(0,X.useRef)(0),T=va(),ot=T.kind==="dark",j=e.legs===!0,G=e.lights===!0,$=Ei(e),[ht,Mt]=(0,X.useState)([]),Dt=(0,X.useRef)(e.dress&&e.dress.led===!0?1:0),jt=(0,X.useRef)(e.lights===!0?1:0),lt=(0,X.useRef)(Ei(e)||100);e.lights===!0&&(lt.current=Ei(e)||lt.current);let Rt=(0,X.useRef)(()=>{}),Xt=(0,X.useRef)({hob:[],open:[]});Xt.current={hob:ht,open:l||[]};let[_t,Ut]=(0,X.useState)(!1),[ae,en]=(0,X.useState)(!1);(0,X.useEffect)(()=>{let a=()=>{if(!h){Ut(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ie=(a,v)=>{try{let d=localStorage.getItem(a);return d===null?v:d}catch{return v}},Pe=(a,v)=>{try{localStorage.setItem(a,v)}catch{}},[kt,be]=(0,X.useState)(()=>typeof window<"u"&&window.innerWidth>=lh),[Ie,Le]=(0,X.useState)("peek"),[Ln,ze]=(0,X.useState)(!1),[Dn,hn]=(0,X.useState)("colours"),[Vn,Xn]=(0,X.useState)(null),[Qn,W]=(0,X.useState)(()=>vn(Number(ie("millcut-3d-panel-w",String(Mx)))||Mx,Os,4e3)),[Tn,Ge]=(0,X.useState)(()=>ie("millcut-3d-panel","1")!=="0"),De=(0,X.useRef)(null),wt=(0,X.useRef)(!1),Ve=(0,X.useRef)(null),[re,le]=(0,X.useState)({w:0,h:0}),[L,S]=(0,X.useState)(null),Y=(0,X.useRef)(null),mt=kt?Tn:Ie!=="peek",dt=a=>{let v=typeof a=="function"?a(mt):a;kt?(Ge(v),Pe("millcut-3d-panel",v?"1":"0")):Le(v?"half":"peek")},[gt,Lt]=(0,X.useState)("orbit"),[st,at]=(0,X.useState)(!1),[St,qt]=(0,X.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),U=a=>{qt(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[rt,xt]=(0,X.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:Ks}catch{return Ks}}),vt=a=>{let v=Math.max(0,Math.min(100,Math.round(a)));xt(v);try{localStorage.setItem("millcut-shadow-level",String(v))}catch{}},[Tt,Ft]=(0,X.useState)(()=>im()),ee=(0,X.useRef)(Tt);ee.current=Tt;let yt=a=>{ee.current=a,Ft(a),rm(a)},[Yt,$t]=(0,X.useState)(()=>um()),At=(0,X.useRef)(Yt);At.current=Yt,(0,X.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let D=Ee.current,B=At.current;d.forEach(O=>{let F=ql.find(K=>K.type===O);if(!F||B.figs.length>=Gh)return;let Q=D?$l(D,B.figs,e.ceiling):{x:0,y:0};B={on:!0,figs:[...B.figs,{id:Math.random().toString(36).slice(2,8),type:F.type,x:Math.round(Q.x),y:Math.round(Q.y),h:F.h}]}}),he(B)},v=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(v),window.removeEventListener("millcut-people-drain",a)}},[]);let he=a=>{At.current=a,$t(a),Vh(a)},je=a=>{let v=At.current;if(a&&!v.figs.length){let d=Ee.current,D=d?$l(d,[],e.ceiling):{x:0,y:0};he({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:am("man").h}]})}else he({...v,on:a})},bn=(0,X.useRef)(rt);bn.current=rt;let Ii=(0,X.useRef)(St);Ii.current=St&&x;let[oi,Sr]=(0,X.useState)(""),[Ki,Pi]=(0,X.useState)(!1),Li=(0,X.useRef)(null),Bs=kt&&!_t&&!h,ks=!!g&&Bs,[hs,Gr]=(0,X.useState)(!0),an=!!g&&!Bs,Go=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),ds=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(Go(a),Math.min(a*.7,a-260))),En=!!n&&!g&&gt!=="walk"&&(kt||!mt)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(v=>v.id===n))),ai=(0,X.useRef)(0),yi=(0,X.useRef)(1),Vo=0,[zs,fs]=(0,X.useState)(!1),[Di,w]=(0,X.useState)(null),k=(0,X.useRef)(!1),[nt,q]=(0,X.useState)(""),[Z,Ct]=(0,X.useState)(""),[It,Et]=(0,X.useState)(null),Pt=(0,X.useRef)(0),Kt=(0,X.useRef)(!1),oe=(a,v)=>{if(!z||h)return!1;let d=Ms(Ui.current,a,v);if(!d||!d.unitId)return!1;let D=e.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);return!D||!Jp(D)?!1:(Et({x:a,y:v,id:D.id}),!0)};(0,X.useLayoutEffect)(()=>{if(!It)return;let a=document.getElementById("unit-menu"),v=$o.current;if(!a||!v)return;let d=v.clientWidth,D=v.clientHeight,B=v.getBoundingClientRect(),O=8,F=d-8,Q=8,K=D-8;v.querySelectorAll("button, [role=button], select").forEach(ft=>{if(a.contains(ft))return;let zt=ft.getBoundingClientRect();if(zt.width<2||zt.height<2)return;let Zt=zt.left-B.left,Ot=zt.right-B.left,et=zt.top-B.top,pt=zt.bottom-B.top,bt=(Zt+Ot)/2,Ht=(et+pt)/2;bt>d*.62?F=Math.min(F,Zt-6):Ht<D*.4?Q=Math.max(Q,pt+6):Ht>D*.6?K=Math.min(K,et-6):bt<d*.3&&(O=Math.max(O,Ot+6))}),F-O<170&&(O=8,F=d-8),K-Q<110&&(Q=8,K=D-8);let ut=Math.max(150,Math.min(280,F-O));a.style.width=ut+"px",a.style.maxHeight=Math.max(100,K-Q)+"px";let ct=Math.min(a.scrollHeight,K-Q);a.style.left=Math.round(Math.max(O,Math.min(F-ut,It.x+8)))+"px",a.style.top=Math.round(Math.max(Q,Math.min(K-ct,It.y+8)))+"px"});let Me=(a,v)=>A?A(a):`Line at ${Math.round(v)} mm`,[Gt,_e]=(0,X.useState)(null),[nn,Ne]=(0,X.useState)(!1),[fe,xn]=(0,X.useState)(null),Vt=(0,X.useRef)(null),[ke,Ce]=(0,X.useState)("closed"),[Qi,rn]=(0,X.useState)(""),[qn,li]=(0,X.useState)(!1),Yn=(0,X.useRef)(0),[Jt,ln]=(0,X.useState)(null),[dn,Be]=(0,X.useState)(!1),[He,jn]=(0,X.useState)([]),[_l,Hs]=(0,X.useState)(!1),[qf,ti]=(0,X.useState)(""),[te,Ax]=(0,X.useState)({w:360,h:300}),[Xo,Yf]=(0,X.useState)(0),vl=(0,X.useRef)(0),bl=(0,X.useRef)(0),Ye=typeof window<"u"&&window.innerWidth<600,ci=!kt&&!_t&&!h&&Xo>0,Vr=(a,v)=>ci&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(v,Math.ceil(a*1.2)):v,de=(0,X.useRef)(te);de.current=te;let qo=te.w<353?bx+50:bx,$f=Math.max(qo+100,Math.round(te.h*(te.h<400?.55:.3))),ch=Math.round(te.h*(te.h<400?.78:.6)),Ml=Ie==="peek"?qo:Ie==="half"?$f:ch,Sl=!kt&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,Mn=Sl&&En,[Zf,Rx]=(0,X.useState)(null),Yo=!kt&&(!!g||Mn||En&&te.w>te.h&&te.h<360),Jf=kt||Yo||ci?0:qo,Kf=kt||Yo||ci?0:L!==null?L:Ml,_i=an?Ki?ds(te.h):Go(te.h):0,Qf=te.h?_i/te.h:0,[wr,uh]=(0,X.useState)(0);(0,X.useEffect)(()=>{let a=()=>{if(_t){uh(0);return}let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v||!d||getComputedStyle(d).display==="none"||ha()){uh(0);return}let D=Math.round(v.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);uh(B=>B===Math.max(0,D)?B:Math.max(0,D))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[_t,an,_i,te.h,Kf]);let jf=!kt&&!Yo&&!an&&!_t?wr:0,$n=Kf+jf;(0,X.useEffect)(()=>{if(!g){Pi(!1);return}if(_t)return;let a=window.setTimeout(()=>{let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v)return;let D=d&&getComputedStyle(d).display!=="none"&&!ha()?d.getBoundingClientRect().top:window.innerHeight,B=v.getBoundingClientRect();B.bottom>D-8&&window.scrollBy({top:B.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!g,_t,_i]);let tp=(0,X.useRef)(null),[Zn,ep]=(0,X.useState)(0),[Cx,Ix]=(0,X.useState)(0),ji=!!En&&!M&&!kt&&!h&&te.w>=340&&te.w>te.h&&!an,np=an?_i+wr:En&&!ji&&!Mn?(Zn?Math.max(0,Zn-Cx)+14:M?100:66)+$n:$n;ai.current=ci?-Math.round(de.current.h*.0245):(Vo-Math.max(np,Jf))/2,yi.current=ci?1.12*(bl.current>0&&Xo>bl.current?Xo/bl.current:1):Math.max(.3,Math.min(1,(de.current.h-Vo-Math.max(np,Jf))/Math.max(1,de.current.h))),(0,X.useEffect)(()=>{let a=Jo.current;if(!a||!vi.current||Te.current!=="orbit")return;let v=window.setTimeout(()=>{Jo.current===a&&vi.current&&Mi(hp(a.f0,a.id),400)},80);return()=>window.clearTimeout(v)},[an,_i,ji]);let $o=(0,X.useRef)(null),Tr=(0,X.useRef)(null),hh=(0,X.useRef)(null),Ni=(0,X.useRef)(null),Zo=(0,X.useRef)("");(0,X.useEffect)(()=>{let a=hh.current;if(!a){Zo.current="no-glCv";return}let v=null;try{v=new oh(a,()=>{requestAnimationFrame(()=>Er.current&&Er.current())}),Ni.current=v,Zo.current="",requestAnimationFrame(()=>Er.current&&Er.current())}catch(d){Zo.current="init:"+(d?.message||String(d)),Ni.current=null}return()=>{v&&v.dispose(),Ni.current===v&&(Ni.current=null)}},[_t]);let Er=(0,X.useRef)(null),Wt=(0,X.useRef)(null),ei=(0,X.useRef)(null),vi=(0,X.useRef)(null),Jo=(0,X.useRef)(null),Ue=(0,X.useRef)(null),Xr=(0,X.useRef)(pa),dh=(0,X.useRef)(()=>{}),Ui=(0,X.useRef)([]),Ko=(0,X.useRef)(0),Fi=(0,X.useRef)(0),Ar=(0,X.useRef)(new Set),Te=(0,X.useRef)("orbit");Te.current=gt;let Rr=e.walls.some(a=>a.length>0),ip=b?n:null,[Px,Lx]=(0,X.useState)(0),rp=(0,X.useRef)(null),Cr=(0,X.useRef)({}),fn=(0,X.useRef)({}),[bi,ps]=(0,X.useState)(!1),ui=e.side==="wardrobe",fh=()=>{let a=[],v=ne.current.walls,d=v.length;return v.forEach((D,B)=>{let O=(D.units||[]).filter(K=>K.ward?.doorMode==="sliding"&&(K.ward.role==="wardrobe"||K.ward.role==="corner")).slice().sort((K,ut)=>K.from-ut.from),F=[];for(let K of O){let ut=F[F.length-1];ut&&Math.abs(K.from-ut.a1)<=10?(ut.a1=Math.max(ut.a1,K.from+K.width),ut.bays.push({id:K.id,a0:K.from,a1:K.from+K.width})):F.push({a0:K.from,a1:K.from+K.width,firstId:K.id,nP:Math.max(2,Math.min(5,K.ward?.slidePanels||2)),bays:[{id:K.id,a0:K.from,a1:K.from+K.width}]})}let Q=O.find(K=>K.ward?.cornerKind==="sliding"&&K.ward?.leg==="A"&&K.ward?.cornerId);if(Q&&Q.ward?.cornerId){let K=Q.ward.cornerId,ut=B+1<d?v[B+1]:d>=3?v[0]:void 0,ct=B>0?v[B-1]:d>=3?v[d-1]:void 0,ft=!!(ut&&(ut.units||[]).some(Ot=>Ot.ward?.cornerId===K&&(Ot.ward?.leg==="B"||Ot.ward?.cornerPost)&&Ot.from<800)),zt=!!(ct&&(ct.units||[]).some(Ot=>Ot.ward?.cornerId===K&&(Ot.ward?.leg==="B"||Ot.ward?.cornerPost)&&Ot.from+Ot.width>ct.length-800)),Zt=Q.depth??650;for(let Ot of F)ft&&Ot.a1>=D.length-20&&(Ot.a1=Math.max(Ot.a0+400,D.length-Zt)),zt&&Ot.a0<=20&&(Ot.a0=Math.min(Ot.a1-400,Zt))}a.push(...F)}),a},sp=a=>a?fh().find(v=>v.bays.some(d=>d.id===a)):void 0,op=a=>{let v=ms(),d=fh(),D=a?d.find(B=>B.bays.some(O=>O.id===a)):void 0;for(let B of d){let O=gm(B.a0,B.a1,B.nP,B.bays,D&&B===D?a:null);for(let F=0;F<B.nP;F++){let Q=B.firstId+"#s"+F;fn.current[Q]={from:tr(fn.current[Q],0),to:O[F]||0,t0:v,ms:900}}}Qo()},Dx=()=>{let a=[];for(let v of ne.current.walls){let d=(v.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,F)=>O.from-F.from),D=null,B=-1e9;for(let O of d){if(!D||O.from>B+2){D=O;let F=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let Q=0;Q<F;Q++)a.push(D.id+"#s"+Q)}B=Math.max(B,O.from+O.width)}}return a},ap=()=>Dx().some(a=>fn.current[a]&&fn.current[a].to!==0)||!!(l&&l.length),Ws=()=>{if(ap()){Tl();return}let a=n&&sp(n)?n:null;op(a),c&&c()},wl=()=>{Ws();let a=[];ne.current.walls.forEach((d,D)=>(d.units||[]).forEach(B=>{B.ward&&(B.ward.role==="wardrobe"||B.ward.role==="corner")&&!B.ward.cornerPost&&!B.ward.cornerBay&&a.push({wi:D,u:B})}));let v=a.find(d=>d.u.id===n)||a[0];v&&(r(v.wi,v.u.id),Gr(!0),Pi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:v.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Tl=()=>{let a=ms();for(let v of Object.keys(fn.current))fn.current[v]={from:tr(fn.current[v],0),to:0,t0:a,ms:900};Qo(),ps(!1),u&&u()},El=(0,X.useRef)(0),ph=(0,X.useRef)(null),ms=()=>typeof performance<"u"?performance.now():Date.now(),tr=(a,v)=>{if(!a)return v;let d=(ms()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*dm(d)},Qo=()=>{if(El.current)return;let a=()=>{El.current=0,Lx(d=>d+1),[...Object.values(Cr.current),...Object.values(fn.current)].some(d=>ms()-d.t0<d.ms)&&(El.current=requestAnimationFrame(a))};El.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let v=ph.current;if(v===null)ph.current=a;else if(v.join("|")!==a.join("|")){let d=ms(),D=K=>{let ut=[];for(let ct of e.walls){let ft=(ct.units||[]).find(zt=>zt.id===K);if(ft)try{ym(e,ft,ft.width,Ss(ft,e.ceiling).height).forEach((zt,Zt)=>ut.push(K+"#"+Zt))}catch{}}return ut},B=K=>{let ut=new Set;for(let ct of K)ct.startsWith("@")?D(ct.slice(1)).forEach(ft=>ut.add(ft)):ut.add(ct);return ut},O=B(v),F=B(a),Q=!1;for(let K of F)O.has(K)||(Cr.current[K]={from:tr(Cr.current[K],0),to:1,t0:d,ms:900},Q=!0);for(let K of O)F.has(K)||(Cr.current[K]={from:tr(Cr.current[K],1),to:0,t0:d,ms:900},Q=!0);ph.current=a,Q&&Qo()}}let lp=Object.keys(Cr.current).filter(a=>tr(Cr.current[a],0)>.001||Cr.current[a].to===1),Al={};for(let a of lp)Al[a]=tr(Cr.current[a],1);let cp={};for(let a of Object.keys(fn.current))cp[a]=tr(fn.current[a],0);let Nx=[...new Set([...l||[],...lp])],Ir=(0,X.useMemo)(()=>Rr?fa(e,{legs:j,lights:G,inside:st,finishes:e.finishes,dark:ot,openId:o||null,openFronts:Nx,openFrac:Al,slideFrac:cp,seamsFor:ip,people:Yt.on&&Yt.figs.length?Yt.figs:void 0,ledAlways:!1,hobOn:ht,fillCupboards:Tt}):null,[e,j,G,st,ot,Rr,o,l,ip,Yt,ht,Tt,Px]),Ee=(0,X.useRef)(null);Ee.current=Ir;let Pr=(0,X.useRef)(!1),Ux=Ir?`${Ir.bbox.map(Math.round).join(",")}|${e.ceiling}|${te.w}x${te.h}`:"",ne=(0,X.useRef)(e);ne.current=e;let er=(0,X.useRef)(n);er.current=n;let hi=(0,X.useRef)(!1),mh=(0,X.useRef)(!1);mh.current=Di==="showroom",(0,X.useEffect)(()=>{Xs.current()},[Di]);let up=(0,X.useRef)(!1);up.current=!!i,(0,X.useEffect)(()=>{Xs.current()},[i]);let Gs=(0,X.useRef)("small"),[Vs,Fx]=(0,X.useState)("small"),Ox=()=>{let a=Gs.current==="small"?"big":Gs.current==="big"?"off":"small";Gs.current=a,Fx(a),Xs.current()},qr=()=>{let a=Tr.current,v=Ee.current;if(!a||!v)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let et=document.getElementById("view3d-fallback");et&&(et.hidden=!1,et.style.display="flex");return}let D=de.current.w,B=de.current.h,O=_m(D,B,window.devicePixelRatio||1,hi.current);(a.width!==Math.round(D*O)||a.height!==Math.round(B*O))&&(a.width=Math.round(D*O),a.height=Math.round(B*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=da.engine,a.dataset.toneMapping=da.toneMapping,a.dataset.colorSpace=da.outputColorSpace,a.dataset.lighting=da.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Wt.current||(js(J.current),Wt.current=ro(v,ne.current,Qs(v,ne.current,D,B),D,B),ei.current={...Wt.current}),Wt.current&&(a.dataset.camDist=String(Math.round(Wt.current.dist)),a.dataset.camHome=ei.current?String(Math.round(ei.current.dist)):""),window.__unitBoxOf=et=>Wt.current?nr(et,Wt.current):null,window.__aim=(et,pt,bt,Ht,Qt,pe)=>{let Nt=v.segs.find(xe=>xe.wi===et);return Nt?(Wt.current={target:[Nt.a[0]+Nt.dir[0]*pt,Nt.a[1]+Nt.dir[1]*pt,bt],yaw:Math.atan2(Nt.n[1],Nt.n[0])+Qt,elev:pe,dist:Ht},setTimeout(()=>ni(),0),!0):!1},a.dataset.fov=String(Te.current==="walk"?Xr.current:40),Ue.current&&(a.dataset.walk=`${Math.round(Ue.current.pos[0])},${Math.round(Ue.current.pos[1])},${Ue.current.yaw.toFixed(3)}`),Ue.current||(Ue.current=Jl(v,ne.current));let F=Te.current==="orbit"?or(Wt.current,D,B):Zl(Ue.current,D,B,Xr.current),Q=ai.current||yi.current!==1?{...F,oy:ai.current,focal:F.focal*yi.current}:F;{let et=ne.current.walls.flatMap(bt=>bt.units||[])[0],pt=et&&Te.current==="orbit"&&Wt.current?nr(et.id,Wt.current):null;a.dataset.firstUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round((pt[1]+pt[3])/2):""}{let et=ne.current.walls.filter(bt=>!!bt.isl).flatMap(bt=>bt.units||[])[0],pt=et&&Te.current==="orbit"&&Wt.current?nr(et.id,Wt.current):null;a.dataset.islUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round(pt[1]+(pt[3]-pt[1])*.12):""}{let et=er.current,pt=et&&Te.current==="orbit"&&Wt.current?nr(et,Wt.current):null;a.dataset.unitBox=pt?pt.map(bt=>Math.round(bt)).join(","):""}a.dataset.cam=Q.pos.map(et=>Math.round(et)).join(","),a.dataset.fast=hi.current?"1":"0";{let et=ne.current.island;if(et&&et.kind==="island"&&Te.current==="orbit"){let pt=et.rot*Math.PI/180,bt=Math.cos(pt),Ht=Math.sin(pt),Qt=et.length/2,pe=ga(Q,[et.x+bt*Qt-Ht*560,-(et.y+Ht*Qt+bt*560),420]);a.dataset.islPx=pe?pe.map(Nt=>Math.round(Nt)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Ii.current?"1":"0";{let et=window.__probeUnit,pt=et&&Te.current==="orbit"&&Wt.current?nr(et,Wt.current):null;et&&(a.dataset.probePx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round((pt[1]+pt[3])/2):"")}{let et=ne.current;a.dataset.dressProps=String(nm(et).length),a.dataset.dressPend=String(em(et).length),a.dataset.cupboardDress=String(v.objs.reduce((pt,bt)=>pt+bt.faces.filter(Ht=>Ht.cupboardDress).length,0)),a.dataset.fillCupboards=ee.current?"1":"0"}a.dataset.ledAlpha=Dt.current.toFixed(3),a.dataset.mainFade=jt.current.toFixed(3),a.dataset.hobOn=Xt.current.hob.join(","),a.dataset.openFronts=Xt.current.open.join(",");{let et=window.__probeTag;if(et){let pt=Ht=>et.startsWith("sw:")?Ht.part==="switch"&&Ht.label===et:et.startsWith("hob:")?Ht.unitId===et.slice(4):et.startsWith("front:")?(()=>{let Qt=et.split(":");return Ht.part==="front"&&Ht.unitId===Qt[1]&&Ht.front===Number(Qt[2])})():!1,bt="";for(let Ht of Ui.current){if(!pt(Ht.tag)||Ht.pts.length<3)continue;let Qt=Ht.pts.reduce((xe,Ae)=>xe+Ae[0],0)/Ht.pts.length,pe=Ht.pts.reduce((xe,Ae)=>xe+Ae[1],0)/Ht.pts.length,Nt=Ms(Ui.current,Qt,pe);if(Nt&&pt(Nt)){bt=Math.round(Qt)+","+Math.round(pe);break}}a.dataset.probeTagPx=bt}}{let et=ne.current.walls.filter(bt=>bt.isl).flatMap(bt=>bt.units||[])[0],pt=et&&ne.current.island&&ne.current.island.kind!=="island"&&Te.current==="orbit"&&Wt.current?nr(et.id,Wt.current):null;a.dataset.islUnitPx=pt?Math.round((pt[0]+pt[2])/2)+","+Math.round(pt[1]+(pt[3]-pt[1])*.12):""}Te.current==="orbit"&&Wt.current&&(a.dataset.target=Wt.current.target.map(et=>Math.round(et)).join(",")+","+Math.round(Wt.current.dist)),a.dataset.shadows=String(bn.current);{let et=new Set(ne.current.walls.filter(bt=>bt.isl).flatMap(bt=>(bt.units||[]).map(Ht=>Ht.id))),pt=v.objs.find(bt=>bt.unitId&&et.has(bt.unitId)&&bt.fwd&&(ne.current.walls.find(Ht=>Ht.isl==="front"),!0));a.dataset.islFwd=pt&&pt.fwd?Math.round((Math.atan2(pt.fwd[1],pt.fwd[0])*180/Math.PI+360)%360)+"":""}let K=Wt.current&&ei.current?Wt.current.yaw-ei.current.yaw:0,ut=Te.current==="orbit"&&!er.current&&!!Wt.current&&!!ei.current&&Wt.current.dist>ei.current.dist*.7&&Wt.current.elev<1&&Math.abs(Math.sin(K))>.8,ct=typeof window<"u"&&window.innerWidth<600?.45:1,ft={clipFloor:!0,fadeNear:ut,shadows:bn.current/100*ct,cutaway:Te.current==="orbit",nice:!1,selected:er.current,accent:An.draftCopper,dark:ot,lights:ne.current.lights===!0||jt.current>.001,level:(ne.current.lights===!0?Ei(ne.current):lt.current)/100*jt.current,ledAlpha:Dt.current,fast:hi.current,walk:Te.current==="walk",wire:Ii.current};if(!!Ni.current&&!Ii.current)try{Ni.current.render(v,Q,ft,D,B,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Ni.current.drawCalls)}catch(et){a.dataset.glActive="0",a.dataset.glErr="render:"+(et?.message||String(et))}else a.dataset.glActive="0",Zo.current&&(a.dataset.glErr=Zo.current);let Zt=a.dataset.glActive==="1";Zt&&hi.current?d.clearRect(0,0,D,B):Ui.current=bs(d,v,Q,Zt?{...ft,glOverlay:!0}:ft);{let et=Sm;a.dataset.selOutline=et?et.length+":"+Math.round(Math.min(...et.map(pt=>pt[0])))+","+Math.round(Math.min(...et.map(pt=>pt[1])))+","+Math.round(Math.max(...et.map(pt=>pt[0])))+","+Math.round(Math.max(...et.map(pt=>pt[1]))):""}a.__hits=Ui.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(fn.current).map(et=>et+"="+tr(fn.current[et],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(Al).map(et=>et+"="+Al[et].toFixed(2)).join(",");{let et=$o.current;if(et&&et.id==="view3d-wrap"&&!kt&&!_t&&!h&&Te.current==="orbit"&&et.clientWidth>0&&et.parentElement&&(Y.current?Y.current.clientHeight:0)>et.clientWidth*1.15){let bt=a.width/Math.max(1,a.clientWidth||et.clientWidth),Ht=1e9,Qt=-1e9,pe=1e9,Nt=-1e9;for(let Ae of Ui.current)if(!(!Ae.tag||!Ae.tag.unitId))for(let Je of Ae.pts)Ht=Math.min(Ht,Je[0]),Qt=Math.max(Qt,Je[0]),pe=Math.min(pe,Je[1]),Nt=Math.max(Nt,Je[1]);let xe=Y.current?Y.current.clientHeight:et.clientHeight;if(Qt>Ht&&Nt>pe&&xe>0){let Ae=et.clientWidth,Je=Math.round(Math.max(xe*.45,Math.min(xe*.6,Ae*((Nt-pe)/(Qt-Ht))*1.12)));bl.current=Je;let Sn=typeof window<"u"&&window.innerWidth<600?Math.max(Je,Math.min(361,Math.round(xe-120))):Je;Math.abs(Sn-vl.current)>3&&(vl.current=Sn,Yf(Sn))}}else vl.current&&(vl.current=0,Yf(0))}if(a.__sizeLabs=[],up.current&&!Ii.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,pt=vm(v,Q,ne.current.ceiling,er.current);{d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif";let bt=Te.current==="walk",Ht=Gs.current==="big",Qt=[],pe=[];if(pt.slice().sort((Nt,xe)=>(xe.unitId===er.current?1:0)-(Nt.unitId===er.current?1:0)||xe.pxW-Nt.pxW).forEach(Nt=>{let xe=d.measureText(Nt.text).width+12*et,Ae=20*et,Je=Nt.x,Sn=Nt.y;if(!(Je<0||Je>Q.w||Sn<0||Sn>Q.h)){{let Ti=Ui.current||[],ii=null;for(let Fn=Ti.length-1;Fn>=0;Fn--){let wn=Ti[Fn].pts,vs=!1;for(let ki=0,rr=wn.length-1;ki<wn.length;rr=ki++)wn[ki][1]>Sn!=wn[rr][1]>Sn&&Je<(wn[rr][0]-wn[ki][0])*(Sn-wn[ki][1])/(wn[rr][1]-wn[ki][1]||1e-9)+wn[ki][0]&&(vs=!vs);if(vs){ii=Ti[Fn].tag;break}}if(ii&&ii.unitId&&ii.unitId!==Nt.unitId||ii&&!ii.unitId&&ii.part==="wall")return}bt&&(Je-xe/2<200*et&&Sn+Ae/2>Q.h-120*et||Gs.current!=="off"&&Je-xe/2<(Ht?165:115)*et&&Sn-Ae/2<(Ht?135:95)*et)||Qt.some(Ti=>Math.abs(Ti[0]-Je)<Ti[2]+xe/2+2&&Math.abs(Ti[1]-Sn)<Ti[3]+Ae/2+1)||(Qt.push([Je,Sn,xe/2,Ae/2]),pe.push(Nt))}}),d.restore(),pt=pe,pt.length&&!pt.some(Nt=>/ x /.test(Nt.text))){let Nt=pt.reduce((xe,Ae)=>Ae.pxW>xe.pxW?Ae:xe);Nt.full&&(Nt.text=Nt.full)}}pt.sort((bt,Ht)=>bt.text.length-Ht.text.length),d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=pt.map(bt=>({x:bt.x/et,y:bt.y/et,unitId:bt.unitId,text:bt.text})),window.__unitBoxOf=bt=>Wt.current?nr(bt,Wt.current):null,pt.forEach((bt,Ht)=>{let Qt=d.measureText(bt.text).width+12*et,pe=20*et,Nt=bt.x-Qt/2,xe=bt.y-pe/2;if(d.fillStyle=ot?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=ot?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Nt,xe,Qt,pe,6*et):d.rect(Nt,xe,Qt,pe),d.fill(),d.stroke(),d.fillStyle=ot?"#fff":"#222",d.fillText(bt.text,bt.x,bt.y+1*et),Ht===0){let Ae=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((Nt+4*et)*Ae)+","+Math.round(bt.y*Ae)}}),d.restore(),a.dataset.sizeLabels=String(pt.length),a.dataset.sizeText=pt.slice(0,12).map(bt=>bt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Ot=()=>{let et=hh.current;if(!(!et||et===a)){for(let pt of Object.keys(a.dataset)){let bt=a.dataset[pt];et.dataset[pt]!==bt&&(et.dataset[pt]=bt)}for(let pt of Object.keys(et.dataset))pt in a.dataset||delete et.dataset[pt]}};{let et=mh.current?[]:bm(v,Q),pt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*pt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",et.forEach(bt=>{let Ht=d.measureText("Boiler").width+12*pt,Qt=20*pt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(bt.x-Ht/2,bt.y-Qt/2,Ht,Qt),d.strokeRect(bt.x-Ht/2,bt.y-Qt/2,Ht,Qt),d.fillStyle="#1d1d1f",d.fillText("Boiler",bt.x,bt.y)}),d.restore(),a.__boilerLabs=et.map(bt=>({x:bt.x/pt,y:bt.y/pt,unitId:bt.unitId})),a.dataset.boilerLabels=String(et.length)}if(Te.current==="walk"&&Ue.current&&!Ii.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,pt=Gs.current;if(pt==="off"){d.restore?.(),Ot();return}let bt=pt==="small",Ht=a.clientWidth||360,Qt=Ue.current,pe=(bt?Math.min(100,Ht*.28):150)*et,Nt=(bt?Math.min(80,Ht*.22):120)*et,xe=Ht>(a.clientHeight||0)?(Ht-64)*et-pe:10*et,Ae=10*et,Je=v.bbox,Sn=(pe-16*et)/Math.max(1,Je[2]-Je[0]),Ti=(Nt-30*et)/Math.max(1,Je[3]-Je[1]),ii=Math.min(Sn,Ti),Fn=Re=>xe+8*et+(Re-Je[0])*ii,wn=Re=>Ae+20*et+(Re-Je[1])*ii;d.save(),d.fillStyle=ot?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=ot?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(xe,Ae,pe,Nt,8):d.rect(xe,Ae,pe,Nt),d.fill(),d.stroke(),d.fillStyle=ot?"#eee":"#333",d.font=`bold ${Math.round(12*et)}px sans-serif`,d.textBaseline="top",bt||d.fillText("You are here",xe+8*et,Ae+4*et),d.strokeStyle=ot?"#ddd":"#444",d.lineWidth=2,d.beginPath(),v.segs.forEach(Re=>{Re.isl||(d.moveTo(Fn(Re.a[0]),wn(Re.a[1])),d.lineTo(Fn(Re.a[0]+Re.dir[0]*Re.len),wn(Re.a[1]+Re.dir[1]*Re.len)))}),d.stroke(),d.fillStyle=ot?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",v.segs.forEach(Re=>{if(!Re.isl)return;let Xl=600;d.beginPath(),d.moveTo(Fn(Re.a[0]),wn(Re.a[1])),d.lineTo(Fn(Re.a[0]+Re.dir[0]*Re.len),wn(Re.a[1]+Re.dir[1]*Re.len)),d.lineTo(Fn(Re.a[0]+Re.dir[0]*Re.len+Re.n[0]*Xl),wn(Re.a[1]+Re.dir[1]*Re.len+Re.n[1]*Xl)),d.lineTo(Fn(Re.a[0]+Re.n[0]*Xl),wn(Re.a[1]+Re.n[1]*Xl)),d.closePath(),d.fill()});let vs=Fn(Qt.pos[0]),ki=wn(Qt.pos[1]),rr=Math.cos(Qt.yaw),ca=Math.sin(Qt.yaw),zi=et;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*zi,d.beginPath(),d.moveTo(vs+rr*15*zi,ki+ca*15*zi),d.lineTo(vs-rr*8*zi-ca*9*zi,ki-ca*8*zi+rr*9*zi),d.lineTo(vs-rr*8*zi+ca*9*zi,ki-ca*8*zi-rr*9*zi),d.closePath(),d.stroke(),d.fill(),d.restore()}Ot()},Rl=(0,X.useRef)(0);(0,X.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,v=e.lights===!0?1:0;if(Math.abs(Dt.current-a)<.001&&Math.abs(jt.current-v)<.001)return;let d=performance.now(),D=Dt.current,B=jt.current;cancelAnimationFrame(Rl.current);let O=F=>{let Q=Math.min(1,(F-d)/300);Dt.current=D+(a-D)*Q,jt.current=B+(v-B)*Q,qr(),Q<1&&(Rl.current=requestAnimationFrame(O))};return Rl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(Rl.current)},[e.dress&&e.dress.led,e.lights]);let ni=()=>{Ko.current||(Ko.current=requestAnimationFrame(()=>{Ko.current=0,qr()}))};Er.current=ni;let Xs=(0,X.useRef)(ni);Xs.current=ni,(0,X.useEffect)(()=>{let a=()=>Xs.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,X.useEffect)(()=>{let a=tp.current;if(!En||!a){ep(0);return}let v=()=>{ep(Math.round(a.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),B=document.getElementById("open-unit-btn");Ix((D?D.getBoundingClientRect().height+4:0)+(B?B.getBoundingClientRect().height+4:0))};if(v(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(v);return d.observe(a),()=>d.disconnect()},[En,!!M,n]),(0,X.useEffect)(()=>{let a=Ee.current;!a||Pr.current||!Wt.current||Fi.current||(js(J.current),Wt.current=ro(a,ne.current,Qs(a,ne.current,de.current.w,Vr(de.current.w,de.current.h)),de.current.w,Vr(de.current.w,de.current.h)),ei.current={...Wt.current},ni())},[Ux]),(0,X.useEffect)(()=>{ni()},[Ir,te,gt,n,ot,$,_t,St,rt,x,Qf,Vo,En,Zn,$n,kt]),(0,X.useEffect)(()=>{let a=$o.current;if(!a)return;let v=()=>{let B=Math.max(h?60:200,Math.round(a.clientWidth)),O=Math.max(h?60:200,Math.round(a.clientHeight));Ax(F=>F.w===B&&F.h===O?F:{w:B,h:O})};v();let d=requestAnimationFrame(v),D=null;return typeof ResizeObserver<"u"?(D=new ResizeObserver(v),D.observe(a)):window.addEventListener("resize",v),()=>{cancelAnimationFrame(d),D?D.disconnect():window.removeEventListener("resize",v)}},[Rr,_t]),(0,X.useEffect)(()=>{let a=Y.current;if(!a)return;let v=()=>{let D=window.innerWidth>=lh;if(be(ut=>ut===D?ut:D),_t){le(ut=>ut.w===a.clientWidth&&ut.h===a.clientHeight?ut:{w:a.clientWidth,h:a.clientHeight});return}if(h){le(ut=>ut.w===a.clientWidth&&ut.h===a.clientHeight?ut:{w:a.clientWidth,h:a.clientHeight});return}let B=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,Q=O&&getComputedStyle(O).display!=="none"&&!ha()?O.getBoundingClientRect().top:F,K=Math.round(vn(Math.min(Q,F)-(B-window.scrollY)-(ha()?30:10),D?420:300,4e3));le(ut=>ut.w===a.clientWidth&&ut.h===K?ut:{w:a.clientWidth,h:K})};v(),window.addEventListener("resize",v);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(v),d.observe(a),a.parentElement&&d.observe(a.parentElement),!_t&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",v),d&&d.disconnect()}},[_t,Rr,h]),(0,X.useEffect)(()=>()=>{Ko.current&&cancelAnimationFrame(Ko.current),Fi.current&&cancelAnimationFrame(Fi.current)},[]),(0,X.useEffect)(()=>{if(!h)return;ni();let a=setTimeout(()=>{let v=$o.current;!Rr||!v||v.clientWidth<80||v.clientHeight<80?I&&I():ni()},700);return()=>clearTimeout(a)},[h,Rr]),(0,X.useEffect)(()=>()=>{Gt&&URL.revokeObjectURL(Gt.url)},[Gt]);let Mi=(a,v=700)=>{Fi.current&&cancelAnimationFrame(Fi.current);let d=Wt.current?{...Wt.current,target:[...Wt.current.target]}:a,D=performance.now(),B=O=>{let F=Bw(vn((O-D)/v,0,1));Wt.current={target:[yl(d.target[0],a.target[0],F),yl(d.target[1],a.target[1],F),yl(d.target[2],a.target[2],F)],yaw:kw(d.yaw,a.yaw,F),elev:yl(d.elev,a.elev,F),dist:yl(d.dist,a.dist,F)},hi.current=F<1,qr(),Fi.current=F<1?requestAnimationFrame(B):0};Fi.current=requestAnimationFrame(B)},Bx=()=>{let a=Ue.current;if(a){let v=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Wt.current={target:[a.pos[0]+v[0]*1500,a.pos[1]+v[1]*1500,a.pos[2]+v[2]*1500],yaw:Math.atan2(-v[1],-v[0]),elev:Math.asin(vn(-v[2],-1,1)),dist:1500}}Lt("orbit"),Te.current="orbit"},nr=(a,v)=>{let d=Ee.current;if(!d)return null;let D=d.units.get(a);if(!D)return null;let B=Ss(D.u,ne.current.ceiling),O=ne.current.walls[D.wi],F=d.segs.find(pt=>pt.wi===D.wi);if(!F)return null;let Q=O&&Pm(O.units||[],D.u)?{...B,height:Im(ne.current.ceiling)-B.bottom}:B,{w:K,h:ut}=de.current,ct=or(v,K,ut),ft={...ct,oy:ai.current,focal:ct.focal*yi.current},zt=1e9,Zt=1e9,Ot=-1e9,et=-1e9;for(let pt of[D.u.from,D.u.from+D.u.width])for(let bt of[0,Q.depth])for(let Ht of[Q.bottom,Q.bottom+Q.height]){let Qt=ga(ft,[F.a[0]+F.dir[0]*pt+F.n[0]*bt,F.a[1]+F.dir[1]*pt+F.n[1]*bt,Ht]);if(!Qt)return null;zt=Math.min(zt,Qt[0]),Ot=Math.max(Ot,Qt[0]),Zt=Math.min(Zt,Qt[1]),et=Math.max(et,Qt[1])}return[zt,Zt,Ot,et]},hp=(a,v)=>{let{w:d,h:D}=de.current,B=Ee.current&&Ee.current.units.get(v);if(!B)return a;let O=$h(B.u.kind),F={...a,elev:O?Math.min(a.elev,.14):a.elev},Q=D/2+ai.current,K=36,ut=D-Math.max(8,D-Q-(Q-K));for(let ct=0;ct<6;ct++){let ft=nr(v,F);if(!ft)break;let zt=Math.max((ft[2]-ft[0])/((an?.6:.9)*d),(ft[3]-ft[1])/Math.max(60,2*Math.min(Q-K,ut-Q)*(an?2*Math.min(Q-K,ut-Q)<240?.97:.86:.98)));if(!isFinite(zt)||zt<=0||(F={...F,dist:Math.max(600,Math.min(a.dist*(an?3:1.05),F.dist*zt))},Math.abs(zt-1)<.03))break}return F},Ww=a=>{for(let v of ne.current.walls){let d=(v.units||[]).find(D=>D.id===a);if(d)return $h(d.kind)}return!1},dp=(0,X.useRef)(!1);(0,X.useEffect)(()=>{!n&&!vi.current&&Sr("")},[n]);let gh=a=>{let v=Ee.current;if(!v)return;let d=Am(v,a,ne.current);if(!d)return;let{w:D,h:B}=de.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(D,B)<500,F=O?hp(d,a.unitId):d;Jo.current=O?{id:a.unitId,f0:d}:null,w(null),k.current=!1,Te.current==="walk"&&Bx(),!vi.current&&Wt.current&&(vi.current={...Wt.current}),fs(!0),Sr(Ex(ne.current,a)),Pr.current=!0,Mi(F)};(0,X.useEffect)(()=>{if(!o||vi.current&&Jo.current&&Jo.current.id===o)return;let a=ne.current.walls.findIndex(d=>(d.units||[]).some(D=>D.id===o));if(a<0)return;let v=setTimeout(()=>gh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(v)},[o]);let fp=()=>{w(null),k.current=!1;let a=vi.current||ei.current;vi.current=null,fs(!1),Sr(""),a&&Mi(a),p&&p()},jo=()=>{vi.current=null,fs(!1),Sr(""),p&&p()},Gw=()=>{let a=Ee.current;a&&Te.current!=="walk"&&(vi.current||(Pr.current=!0,w(null),k.current=!1,js(J.current),Mi(ro(a,ne.current,Qs(a,ne.current,de.current.w,Vr(de.current.w,de.current.h)),de.current.w,Vr(de.current.w,de.current.h)),600)))};Rt.current=a=>{let v=ne.current;if(a==="main")s(v.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:v.lightLevel})||100});else if(a==="led"){let d=!tm(v);s({dress:{...v.dress||{},led:d},lighting:{...v.lighting||{},underCab:d}})}else if(a==="pend"){let d=!jp(v);s({dress:{...v.dress||{},pendants:d},lighting:{...v.lighting||{},pendants:d}})}};let kx=()=>{let a=Ee.current;if(!a)return;let v=null;try{v=Vm(ne.current,de.current.w,de.current.h,a)?.orbit||null}catch{v=null}v&&(Pr.current=!0,mh.current=!0,w("showroom"),k.current=!0,Mi(v,600))},zx=a=>{let v=Ee.current;v&&(Pr.current=!0,w(a),k.current=!0,Mi(Tm(v,ne.current,a,de.current.w,de.current.h),600))},Cl=()=>{w(null),k.current=!1,vi.current=null,fs(!1),Sr("");let a=Ee.current;if(a){if(Te.current==="walk"){Ue.current=Jl(a,ne.current),Xr.current=pa,qr();return}js(J.current),ei.current=ro(a,ne.current,Qs(a,ne.current,de.current.w,Vr(de.current.w,de.current.h)),de.current.w,Vr(de.current.w,de.current.h)),Pr.current=!1,Mi(ei.current)}},Hx=()=>{let a=ne.current,v=Dm(a).filter(D=>Cm(D.unit.kind)&&D.unit.kind!=="filler"),d=v.find(D=>D.unit.id===er.current)||v[0];if(!d){q("Add a base unit first, then Look under shows its legs.");return}q(""),gh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Nn=(0,X.useRef)(new Map),$e=(0,X.useRef)(null),xh=(0,X.useRef)(null),Oi=(0,X.useRef)(0),yh=(0,X.useRef)({vx:0,vy:0,t:0,x:0,y:0}),gs=(0,X.useRef)(0),Il=a=>{let v=Tr.current.getBoundingClientRect();return{x:a.clientX-v.left,y:a.clientY-v.top}},pp=a=>{let v=Ee.current;if(!v)return a;let d=1500,D=v.bbox;return[vn(a[0],D[0]-d,D[2]+d),vn(a[1],D[1]-d,D[3]+d),vn(a[2],0,ne.current.ceiling)]},Pl=(a,v,d,D)=>{let B=or({...a,target:v},de.current.w,de.current.h),O=a.dist/(B.focal*yi.current);return pp([v[0]-B.r[0]*d*O+B.u[0]*D*O,v[1]-B.r[1]*d*O+B.u[1]*D*O,v[2]-B.r[2]*d*O+B.u[2]*D*O])},mp=(a,v,d,D,B,O)=>{let F=de.current.w,Q=de.current.h,K=or({...a,target:v,dist:d},F,Q),ut=B-F/2,ct=O-Q/2-ai.current,ft=(d-D)/(K.focal*yi.current);return pp([v[0]+(K.r[0]*ut-K.u[0]*ct)*ft,v[1]+(K.r[1]*ut-K.u[1]*ct)*ft,v[2]+(K.r[2]*ut-K.u[2]*ct)*ft])},Ll=()=>{let a=Wt.current;if(!a)return null;let v=or(a,de.current.w,de.current.h);return ai.current||yi.current<1?{...v,oy:ai.current,focal:v.focal*yi.current}:v},gp=(a,v)=>{yh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},$e.current={x:a.x,y:a.y,t:performance.now(),moved:v,o:Wt.current?{...Wt.current}:void 0,k:Ue.current?{...Ue.current,pos:[...Ue.current.pos]}:void 0}},Wx=()=>{let a=[...Nn.current.values()];if(a.length<2)return;let v=Wt.current;$e.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:v?v.dist:3e3,fov:Xr.current,target:v?[...v.target]:[0,0,0]}}},Gx=a=>{Fi.current&&(cancelAnimationFrame(Fi.current),Fi.current=0),Oi.current&&(cancelAnimationFrame(Oi.current),Oi.current=0,hi.current=!1),Pr.current=!0,w(null),k.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let v=Il(a);if(Nn.current.set(a.pointerId,v),hi.current=!0,Pt.current&&(clearTimeout(Pt.current),Pt.current=0),Kt.current=!1,Nn.current.size===1&&a.pointerType!=="mouse"&&(Pt.current=window.setTimeout(()=>{Pt.current=0;let d=$e.current;d&&!d.moved&&!d.grab&&Nn.current.size===1&&oe(v.x,v.y)&&(Kt.current=!0,$e.current=null)},550)),Nn.current.size===1){gp(v,!1);let d=b&&Te.current==="orbit"&&Wt.current?Ms(Ui.current,v.x,v.y):null;if(d&&$e.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let D=Ee.current,B=or(Wt.current,de.current.w,de.current.h),O=Wt.current.dist/(B.focal*yi.current),F=0;if(d.part==="shelf"||d.part==="seam")F=-O/Math.max(.35,B.u[2]);else{let K=D.units.get(d.unitId),ut=K?K.seg:null,ct=ut&&Math.hypot(ut.dx,ut.dy)||1,ft=ut?(B.r[0]*ut.dx+B.r[1]*ut.dy)/ct:0;F=Math.abs(ft)<.25?0:O/ft}let Q=b("start",d);Q!=null&&($e.current.grab={tag:d,v0:Q,k:F,axis:d.part==="divider"?"x":"z"},F||Ct("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if($e.current&&!$e.current.grab&&N&&n&&Te.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ms(Ui.current,v.x,v.y),B=nr(n,Wt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&ne.current.walls.some(F=>!!F.isl&&(F.units||[]).some(Q=>Q.id===n));if(D&&(D.unitId===n||O)&&N.ok(n)){let F=ne.current.walls.flatMap(ft=>ft.units||[]).find(ft=>ft.id===n),Q=F&&(F.kind==="wall"||F.kind==="wfiller")?1800:450,K=Ll(),ut=null,ct=Q;if(K)for(let ft of[450,Q,900,1400,1800,2e3]){let zt=ma(K,v.x,v.y,ft);if(zt){ut=zt,ct=ft;break}}$e.current.mv={p0:ut||[0,0],sx:v.x,sy:v.y,on:!1,z:ct,screen:!ut}}}if($e.current&&!$e.current.grab&&!$e.current.mv&&At.current.on&&Te.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ms(Ui.current,v.x,v.y),B=D&&D.part==="person"&&D.unitId?At.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(B){let O=Ll(),F=B.h*.5,Q=O?ma(O,v.x,v.y,F):null;Q&&($e.current.fig={id:B.id,p0:Q,x0:B.x,y0:B.y,z:F,sx:v.x,sy:v.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&$e.current&&($e.current.pan=!0)}else Wx()},xp=(0,X.useRef)(0),Vx=a=>{if(!Nn.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-xp.current<16)return;xp.current=O}let v=Il(a);Pt.current&&$e.current&&$e.current.moved&&(clearTimeout(Pt.current),Pt.current=0),Nn.current.set(a.pointerId,v);let d=$e.current;if(!d)return;if(Nn.current.size>=2&&d.pinch){let O=[...Nn.current.values()],F=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,Q=F/d.pinch.d;if(Te.current==="orbit"&&Wt.current){let K=Ee.current,ut=Wt.current,ct=vn(d.pinch.dist/Q,350,K.radius*6+4e3),ft=mp(ut,d.pinch.target,d.pinch.dist,ct,d.pinch.mx,d.pinch.my);ut.dist=ct;let zt=(O[0].x+O[1].x)/2-d.pinch.mx,Zt=(O[0].y+O[1].y)/2-d.pinch.my;ut.target=Pl(ut,ft,zt,Zt)}else if(Ue.current&&Ee.current){let K=d.pinch.last??d.pinch.d;dh.current(Ue.current,Ee.current,(F-K)*6),d.pinch.last=F,Xr.current=pa}ni();return}let D=v.x-d.x,B=v.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(v.x-d.fig.sx,v.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ll(),F=O?ma(O,v.x,v.y,d.fig.z):null,Q=Ee.current;if(F&&Q){let K=Math.round(d.fig.x0+(F[0]-d.fig.p0[0])),ut=Math.round(d.fig.y0-(F[1]-d.fig.p0[1]));if(hm(Q,K,ut,e.ceiling,150)){let ct=At.current;At.current={...ct,figs:ct.figs.map(ft=>ft.id===d.fig.id?{...ft,x:K,y:ut}:ft)},$t(At.current)}}return}if(d.mv&&N){if(!d.mv.on&&Math.hypot(v.x-d.mv.sx,v.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ll(),F=null;if(d.mv.screen||!O){let Q=er.current,K=Ee.current,ut=Q&&K?K.units.get(Q):void 0,ct=ut&&K?K.segs.find(ft=>ft.wi===ut.wi):void 0;if(O&&ct&&ut){let ft=ut.u.from+ut.u.width/2,zt=Ss(ut.u,ne.current.ceiling),Zt=zt.bottom+zt.height/2,Ot=ga(O,[ct.a[0]+ct.dir[0]*ft,ct.a[1]+ct.dir[1]*ft,Zt]),et=ga(O,[ct.a[0]+ct.dir[0]*(ft+100),ct.a[1]+ct.dir[1]*(ft+100),Zt]);if(Ot&&et){let pt=et[0]-Ot[0],bt=et[1]-Ot[1],Ht=Math.hypot(pt,bt)||1,Qt=((v.x-d.mv.sx)*pt+(v.y-d.mv.sy)*bt)/Ht*(100/Ht);F=N.move(ct.dir[0]*Qt,-ct.dir[1]*Qt)}}}else{let Q=ma(O,v.x,v.y,d.mv.z||450);Q&&(F=N.move(Q[0]-d.mv.p0[0],-(Q[1]-d.mv.p0[1])))}F!==null&&Ct(F),ni();return}if(d.grab){if(!d.moved&&Math.hypot(D,B)>4&&(d.moved=!0),!d.moved||!d.grab.k||!b)return;let O=d.grab.v0+(d.grab.axis==="z"?B:D)*d.grab.k,F=b("move",d.grab.tag,O);F!=null&&Ct(d.grab.tag.part==="seam"?Me(d.grab.tag,F):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(F)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(D,B)>8&&(d.moved=!0),!!d.moved){if(hi.current=!0,d.pan&&Te.current==="orbit"&&Wt.current&&d.o)Wt.current.target=Pl(Wt.current,d.o.target,D,B);else if(Te.current==="orbit"&&Wt.current&&d.o){Wt.current.yaw=d.o.yaw-D*Sx,Wt.current.elev=vn(d.o.elev+B*wx,Tx,Wf),Np();let O=performance.now(),F=yh.current;if(F.t&&O-F.t>0){let Q=O-F.t;F.vx=F.vx*.5+(v.x-F.x)/Q*.5,F.vy=F.vy*.5+(v.y-F.y)/Q*.5}F.t=O,F.x=v.x,F.y=v.y}else Ue.current&&d.k&&(Ue.current.yaw=d.k.yaw+D*.005,Ue.current.pitch=vn(d.k.pitch+B*.004,-1.1,1.1));ni()}},Xx=(a,v)=>{rp.current=[a,v];let d=Ms(Ui.current,a,v);if(d&&d.part==="person")return;if(d&&d.part==="switch"){Rt.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=ne.current.walls.flatMap(F=>F.units||[]).find(F=>F.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let ct of Object.keys(fn.current)){if(fn.current[ct].to===0||ct===O.id+"#s"+d.front)continue;let ft=rp.current;if(!ft)break;let zt=(Tr.current?.__hits||[]).filter(Ot=>Ot.tag&&Ot.tag.unitId===ct.slice(0,ct.lastIndexOf("#s"))&&Ot.tag.part==="front"&&"#s"+Ot.tag.front===ct.slice(ct.lastIndexOf("#s"))&&Ot.pts.length>=3),Zt=Ot=>{let et=!1;for(let pt=0,bt=Ot.length-1;pt<Ot.length;bt=pt++){let[Ht,Qt]=Ot[pt],[pe,Nt]=Ot[bt];Qt>ft[1]!=Nt>ft[1]&&ft[0]<(pe-Ht)*(ft[1]-Qt)/(Nt-Qt)+Ht&&(et=!et)}return et};if(zt.some(Ot=>Zt(Ot.pts))){fn.current[ct]={from:tr(fn.current[ct],1),to:0,t0:ms(),ms:900},Qo(),r(d.wi,d.unitId);return}}let F=O.id+"#s"+d.front,Q=tr(fn.current[F],0),K=fn.current[F]?fn.current[F].to:0,ut=0;if(K===0)ut=1;else if(K>0){let ct=fh().find(ft=>ft.firstId===O.id);if(ct){let ft=fm(ct.a0,ct.a1,ct.nP),zt=Number(d.front),Zt=-pm(ft,zt);mm(ft,zt,Zt,ct.a0,ct.a1)!==0&&(ut=-1)}}fn.current[F]={from:Q,to:ut,t0:ms(),ms:900},Qo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ee.current&&Ee.current.units.get(d.unitId);O&&O.u.kind==="hob"&&Mt(F=>F.includes(d.unitId)?F.filter(Q=>Q!==d.unitId):[...F,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&ne.current.walls[d.wi]?.isl){let O=ne.current.walls.map((F,Q)=>[F,Q]).filter(([F])=>!!F.isl&&(F.units||[]).length);if(O.length){let[F,Q]=O.find(([,K])=>K===d.wi)||O[0];dp.current=!0,r(Q,F.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(er.current&&!g&&Te.current==="orbit"){jo();return}kt||Le("peek");return}let D=d.wi!==void 0&&d.wi>=0&&!!(ne.current.walls[d.wi]&&ne.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),dp.current=D,D)return;if(!d.unitId){gh(d);return}if(Pr.current=!0,Sr(Ex(ne.current,d)),!(typeof window<"u"&&window.innerWidth<lh)){let O=d.unitId;setTimeout(()=>qx(O),420)}},qx=a=>{let v=Wt.current;if(!v||Te.current!=="orbit"||Fi.current)return;let d=nr(a,v);if(!d)return;let{w:D}=de.current,B=de.current.h/2+ai.current,O=40,F=2*B-12;try{let zt=document.getElementById("unit-pop"),Zt=Tr.current;if(zt&&Zt){let Ot=zt.getBoundingClientRect().top-Zt.getBoundingClientRect().top-8;Ot>O+40&&(F=Math.min(F,Ot))}}catch{}let Q=(d[0]+d[2])/2,K=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>D-12||d[3]<O||d[1]>F||Q<.1*D||Q>.9*D||d[3]>F+4||d[1]<O-4&&d[3]-d[1]<F-O))return;if(d[3]>F&&d[1]-(d[3]-F)>=O&&d[2]>=12&&d[0]<=D-12&&Q>=.1*D&&Q<=.9*D){Mi({...v,target:Pl(v,v.target,0,F-d[3])},450);return}let ct=D/2-Q,ft=Math.min(Math.max(B-K,-.5*(F-O)),.5*(F-O));Mi({...v,target:Pl(v,v.target,ct,ft)},450)},Yx=()=>{if(Te.current==="walk"&&Ue.current&&Ee.current){let d=Ue.current,D=d.pos[0]+Math.cos(d.yaw)*900,B=d.pos[1]+Math.sin(d.yaw)*900;Yh(Ee.current,ne.current,D,B)&&(Ue.current={...d,pos:[D,B,d.pos[2]]},qr());return}let a=Wt.current,v=ei.current;!a||!v||Mi({...a,dist:a.dist<v.dist*.3?v.dist:a.dist*.5},350)},$x=(a,v)=>{Oi.current&&cancelAnimationFrame(Oi.current);let d=Math.max(-2.5,Math.min(2.5,a)),D=Math.max(-2.5,Math.min(2.5,v)),B=performance.now();hi.current=!0;let O=F=>{let Q=Wt.current,K=Math.min(40,F-B);if(B=F,!Q||Te.current!=="orbit"){Oi.current=0,hi.current=!1;return}Q.yaw-=d*K*Sx,Q.elev=vn(Q.elev+D*K*wx,Tx,Wf),Np();let ut=Math.exp(-K/260);if(d*=ut,D*=ut,qr(),Math.hypot(d,D)<.02){Oi.current=0,hi.current=!1,ni();return}Oi.current=requestAnimationFrame(O)};Oi.current=requestAnimationFrame(O)},yp=a=>{if(Pt.current&&(clearTimeout(Pt.current),Pt.current=0),Kt.current){Kt.current=!1,Nn.current.delete(a.pointerId),$e.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&$e.current&&!$e.current.moved&&Nn.current.size===1){let F=Il(a);Nn.current.delete(a.pointerId),$e.current=null,oe(F.x,F.y);return}let v=Nn.current.size;Nn.current.delete(a.pointerId),Nn.current.size===0&&hi.current&&(hi.current=!1,ni());let d=$e.current;if(v>=2){let F=[...Nn.current.values()];F.length===1?gp(F[0],!0):$e.current=null;return}if($e.current=null,d&&d.fig&&d.fig.on){Vh(At.current);return}if(d&&d.mv&&d.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>Ct(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&v===1&&Te.current==="orbit"&&Wt.current&&a.type!=="pointercancel"){let F=yh.current;performance.now()-F.t<90&&Math.hypot(F.vx,F.vy)>.25&&$x(F.vx,F.vy)}if(d&&d.grab&&b){b("end",d.grab.tag),setTimeout(()=>Ct(""),1200),!d.moved&&a.type!=="pointercancel"&&b("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let D=Il(a),B=performance.now(),O=xh.current;if(O&&B-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){xh.current=null,gs.current&&(clearTimeout(gs.current),gs.current=0),Yx();return}xh.current={x:D.x,y:D.y,t:B},gs.current&&clearTimeout(gs.current),gs.current=window.setTimeout(()=>{gs.current=0,Xx(D.x,D.y)},260)};(0,X.useEffect)(()=>{let a=Tr.current;if(!a)return;let v=d=>{if(d.preventDefault(),Te.current==="orbit"&&Wt.current){let D=Wt.current,B=a.getBoundingClientRect(),O=vn(D.dist*Math.exp(d.deltaY*.0012),350,4e4);D.target=mp(D,D.target,D.dist,O,d.clientX-B.left,d.clientY-B.top),D.dist=O}else Ue.current&&Ee.current&&(dh.current(Ue.current,Ee.current,-d.deltaY*2.5),Xr.current=pa);Xs.current()};return a.addEventListener("wheel",v,{passive:!1}),()=>a.removeEventListener("wheel",v)},[Rr]),(0,X.useEffect)(()=>{let a=Tr.current;if(!a)return;let v=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",v,{passive:!1}),a.addEventListener("gesturestart",v,{passive:!1}),a.addEventListener("gesturechange",v,{passive:!1}),()=>{a.removeEventListener("touchmove",v),a.removeEventListener("gesturestart",v),a.removeEventListener("gesturechange",v)}},[Rr]),(0,X.useEffect)(()=>()=>{Oi.current&&cancelAnimationFrame(Oi.current)},[]);let Dl=(0,X.useRef)(0);dh.current=(a,v,d)=>Nl(a,v,d);let Nl=(a,v,d)=>{let D=(O,F)=>Yh(v,ne.current,O,F),B=!D(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let F=d*O,Q=[[Math.cos(a.yaw)*F,Math.sin(a.yaw)*F],[Math.cos(a.yaw)*F,0],[0,Math.sin(a.yaw)*F],...[.5,-.5,1,-1].map(K=>[Math.cos(a.yaw+K)*F*.8,Math.sin(a.yaw+K)*F*.8])];for(let K=0;K<Q.length;K++){let[ut,ct]=Q[K];if(Math.abs(ut)+Math.abs(ct)<.01)continue;let ft=a.pos[0]+ut,zt=a.pos[1]+ct;if(D(ft,zt)||B&&!D(a.pos[0],a.pos[1])&&Math.hypot(ut,ct)>0){if(K>0&&K<=2&&d>0){let Ot=Math.atan2(ct,ut)-a.yaw;Ot=Math.atan2(Math.sin(Ot),Math.cos(Ot)),a.yaw+=Ot*.5}return a.pos=[ft,zt,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let F=d*.6,Q=Math.cos(a.yaw+O)*F,K=Math.sin(a.yaw+O)*F;if(D(a.pos[0]+Q,a.pos[1]+K))return a.pos=[a.pos[0]+Q,a.pos[1]+K,a.pos[2]],a.yaw+=O*.5,!0}return!1},Zx=()=>{if(Dl.current)return;let a=performance.now(),v=d=>{let D=Math.min(.05,(d-a)/1e3);a=d;let B=Ue.current,O=Ee.current;if(!B||!O||Ar.current.size===0){Dl.current=0;return}Ar.current.has("left")&&(B.yaw+=1.5*D),Ar.current.has("right")&&(B.yaw-=1.5*D);let F=(Ar.current.has("fwd")?1:0)-(Ar.current.has("back")?1:0);F&&Nl(B,O,1e3*D*F),qr(),Dl.current=requestAnimationFrame(v)};Dl.current=requestAnimationFrame(v)},ta=(a,v)=>{if(v){let d=Ue.current;d&&Ee.current&&Te.current==="walk"&&!Ar.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?Nl(d,Ee.current,250):a==="back"&&Nl(d,Ee.current,-380),qr()),Ar.current.add(a),Zx()}else Ar.current.delete(a)},Ul=(a,v)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!D||Te.current!=="walk"||(a.preventDefault(),ta(D,v))},_h=(0,X.useRef)(Ul);_h.current=Ul,(0,X.useEffect)(()=>{if(gt!=="walk")return;let a=D=>{let B=D.target;return!!B&&(B.tagName==="INPUT"||B.tagName==="TEXTAREA"||B.tagName==="SELECT"||B.isContentEditable||B.tagName==="CANVAS")},v=D=>{a(D)||_h.current(D,!0)},d=D=>{a(D)||_h.current(D,!1)};return window.addEventListener("keydown",v),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",v),window.removeEventListener("keyup",d),Ar.current.clear()}},[gt]);let Jx=a=>{a!==gt&&(Sr(""),fs(!1),vi.current=null,a==="walk"&&Ee.current&&!Ue.current&&(Ue.current=Jl(Ee.current,ne.current)),Lt(a))},Vw=()=>{!Ir||!Wt.current||(Ne(!0),setTimeout(()=>{try{let B=document.createElement("canvas");B.width=2400,B.height=1630;let O=B.getContext("2d"),F=fa(e,{legs:j,lights:G,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:Tt}),Q=gt==="orbit"?or(Wt.current,2400,1500):Zl(Ue.current,2400,1500,Xr.current),K={shadows:bn.current/100,cutaway:gt==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:G,level:$/100,scale:2},ut=!1;if(Ni.current&&!Ii.current)try{let ft=Ni.current.capture(F,Q,K,2400,1500);O.drawImage(ft,0,0,2400,1500),bs(O,F,Q,{...K,glOverlay:!0,glKeep:!0}),ut=!0,requestAnimationFrame(()=>Er.current&&Er.current())}catch{ut=!1}ut||bs(O,F,Q,K),window.__millcutPicGl=ut,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let ct=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(ct,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${to(e.finishes,"fronts")} \xB7 Worktop: ${to(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${to(e.finishes,"splashback")}`:""} \xB7 ${j?"Legs":"Plinth"}${G?` \xB7 Lights ${$}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=An.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),B.toBlob(ft=>{if(Ne(!1),!ft){q("Sorry, this phone couldn't make the picture.");return}let zt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";_e({url:URL.createObjectURL(ft),blob:ft,name:`millcut-${zt}.png`}),window.__millcutPic={blob:ft,name:`millcut-${zt}.png`},q("")},"image/png")}catch{Ne(!1),q("Sorry, this phone couldn't make the picture.")}},30))},ea=()=>{let a=Tr.current;if(!a||!Ir||!Wt.current||qn)return;let d=Math.max(200,a.clientWidth||te.w),D=Math.max(150,a.clientHeight||te.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,F=Math.min(2,O/Math.max(d,D)),Q=Math.round(d*F),K=Math.round(D*F),ut=gt==="orbit"?or({...Wt.current},Q,K):Zl({...Ue.current},Q,K,Xr.current),ct={legs:j,lights:G,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:Tt},ft=++Yn.current,zt=Km(e,id(j,G,Tt));Vt.current={cam:ut,W:Q,H:K,opts:ct,dopts:{shadows:bn.current/100,cutaway:gt==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:G,level:$/100,scale:F},extra:id(j,G,Tt)},li(!0),q("");let Zt=()=>{Yn.current===ft&&(li(!1),q("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Yn.current!==ft)return;let Ot;try{Ot=fa(e,ct)}catch{Zt();return}setTimeout(()=>{if(Yn.current===ft)try{let et=document.createElement("canvas");et.width=Q,et.height=K;let pt=et.getContext("2d");if(!pt){Zt();return}let bt={shadows:bn.current/100,cutaway:gt==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:G,level:$/100,scale:F},Ht=!1;if(Ni.current&&!Ii.current)try{let Qt=Ni.current.capture(Ot,ut,bt,Q,K);pt.drawImage(Qt,0,0,Q,K),bs(pt,Ot,ut,{...bt,glOverlay:!0,glKeep:!0}),Ht=!0,requestAnimationFrame(()=>Er.current&&Er.current())}catch{Ht=!1}Ht||bs(pt,Ot,ut,bt),window.__millcutPicGl=Ht,setTimeout(()=>{Yn.current===ft&&et.toBlob(Qt=>{if(Yn.current!==ft)return;if(!Qt){Zt();return}let pe=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";xn(Nt=>(Nt&&URL.revokeObjectURL(Nt.url),{url:URL.createObjectURL(Qt),blob:Qt,name:`millcut-render-${pe}.png`,w:Q,h:K,hash:zt})),li(!1)},"image/png")},0)}catch{Zt()}},20)},20))},Fl=(0,X.useRef)([]);Fl.current=He;let na=()=>{Fl.current.forEach(a=>URL.revokeObjectURL(a.url)),Fl.current=[],jn([]),ln(null)},Kx=()=>{Jt&&(Fl.current.forEach(a=>{a.url!==Jt.url&&URL.revokeObjectURL(a.url)}),jn([Jt]),Hs(!0))},Qx=a=>new Promise((v,d)=>{let D=Vt.current;if(!D){d(new Error("no render"));return}try{let B=a==="open"?Zm(e):e,O=fa(B,{...D.opts,openId:null,openFronts:[]}),F=document.createElement("canvas");F.width=D.W,F.height=D.H;let Q=F.getContext("2d");if(!Q){d(new Error("no canvas"));return}let K=bs(Q,O,D.cam,D.dopts)||[],ut=new Set;K.forEach(ft=>{let zt=ft.tag&&ft.tag.unitId;zt&&!ut.has(zt)&&ft.pts.some(([Zt,Ot])=>Zt>=0&&Zt<=D.W&&Ot>=0&&Ot<=D.H)&&ut.add(zt)});let ct={};(O.appFaces||[]).forEach(ft=>{ut.has(ft.unitId)&&(ct[ft.kind]=(ct[ft.kind]||0)+1)}),F.toBlob(ft=>ft?v({blob:ft,inFrame:[...ut],drawn:ct}):d(new Error("blob")),"image/png")}catch(B){d(B)}}),Ol=async a=>{let v=[];for(let d of a.images)try{v.push(d.dataUri?sg(d.dataUri):await(await fetch(d.url)).blob())}catch{}return v},_p=async a=>{if(!fe||dn)return;ti(""),rn("");let v=tc();if(!v){ti(eg);return}if(typeof navigator<"u"&&navigator.onLine===!1){ti(ng);return}let d=Vt.current;if(!d||rd(fe.hash,e,d.extra)){ti(Qm);return}let D=ke,B=ed(D).calls;if(a!==!0){let Q=tg(B);if(Q){rn(Q);return}}Be(!0);let O=!!d.opts.lights,F=async(Q,K,ut)=>{let ct=await rg(Q),ft=await ig({job:e,image:ct,key:v,prompt:K,n:ut});return ft.ok&&ec()&&jm(1),ft};try{let Q=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",K=Zt=>/png/.test(Zt.type)?"png":"jpg",ut=[],ct={mode:D,prompts:[],drawn:[],named:[]},ft=async(Zt,Ot)=>{let et=await Qx(Zt),pt=nd(e,{mode:Zt,lights:O,inFrame:et.inFrame});return ct.prompts.push(pt),ct.drawn.push(et.drawn),ct.named.push(Jm(e,Zt,et.inFrame).byKind),{cap:et,prompt:pt,r:await F(et.blob,pt,Ot)}};if(D==="closed"||D==="open"){let{r:Zt}=await ft(D);if(!Zt.ok){ti(Zt.msg);return}ut=(await Ol(Zt)).map(Ot=>({blob:Ot}))}else{let Zt=D==="compare"?1:void 0,[Ot,et]=await Promise.all([ft("closed",Zt),ft("open",Zt)]),pt=[Ot.r,et.r].find(Ht=>!Ht.ok),bt=null;if(D==="compare"){let Ht=await ag(Ot.cap.blob,et.cap.blob),Qt=nd(e,{mode:"side",lights:O,inFrame:Ot.cap.inFrame,inFrameOpen:et.cap.inFrame});ct.prompts.push(Qt);let pe=await F(Ht,Qt,1);if(pe.ok){let Nt=await Ol(pe);Nt[0]&&(bt=await lg(Nt[0]))}else if(!pt){ti(pe.msg);return}}if(pt&&!bt){ti(pt.msg);return}if(!pt){let Ht=await Ol(Ot.r),Qt=await Ol(et.r);for(let pe=0;pe<Math.min(Ht.length,Qt.length);pe++)ut.push({blob:await og(Ht[pe],Qt[pe]),label:D==="compare"?"Two renders joined":void 0})}bt&&ut.unshift({blob:bt,label:"One render, both halves"}),pt&&ti("Only the one-render picture came back: "+pt.msg)}window.__millcutAiLast=ct;let zt=ut.map((Zt,Ot)=>({url:URL.createObjectURL(Zt.blob),blob:Zt.blob,label:Zt.label,name:`millcut-ai-render-${Q}${D==="closed"?"":"-"+D}${ut.length>1?"-"+(Ot+1):""}.${K(Zt.blob)}`}));if(!zt.length){ti("Couldn't make the AI picture. Try again.");return}na(),Hs(!1),jn(zt),ln(zt[0])}catch{ti("Couldn't make the AI picture. Try again.")}finally{Be(!1)}},jx=()=>{na(),Hs(!1),ti(""),rn(""),ea()},ty=()=>{Hs(!1),na(),Be(!1),ti(""),Yn.current++,li(!1),xn(a=>(a&&URL.revokeObjectURL(a.url),null))},Bl=typeof navigator<"u"?navigator:{},Xw=(()=>{if(!Gt||!Bl.canShare||typeof File>"u")return!1;try{return Bl.canShare({files:[new File([Gt.blob],Gt.name,{type:"image/png"})]})}catch{return!1}})(),vp=a=>{a&&Gm(a.blob,a.name,"Kitchen design")},bp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Qh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[Mp,Sp]=(0,X.useState)(!1),[vh,ey]=(0,X.useState)(!0),[bh,ny]=(0,X.useState)(!1),iy=async()=>{if(!fe)return;let a=[...vh?ld(e.finishes):[],...bh?["Coating: "+Zh(e.finishes,e.walls.flatMap(v=>v.units||[]))]:[]];try{let v=a.length?await fg(fe.blob,a):fe.blob,d=fe.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:v}],Qh(d,v,v.type||"image/png"),Sp(!1)}catch{q("Sorry, this phone couldn't make the supplier picture.")}},qw=()=>vp(Gt),Yw=()=>bp(Gt),Bi=!!Jt&&!_l,ry=(()=>{let a=Jt||fe;if(Bi)return!1;if(a&&Wm())return!0;if(!a||!Bl.canShare||typeof File>"u")return!1;try{return Bl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,X.useEffect)(()=>{if(kt||Ie!=="half"){Ln&&ze(!1);return}let a=document.getElementById("three-body"),v=()=>{let D=document.getElementById("three-body"),B=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;ze(O=>O===B?O:B)};v();let d=setTimeout(v,300);return a&&a.addEventListener("scroll",v,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",v)}}),(0,X.useEffect)(()=>{if(!fe)return;let a=()=>{let d=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!d||!D)return;let B=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,F=document.getElementById("tab-bar"),Q=F&&getComputedStyle(F).display!=="none"?F.getBoundingClientRect():null,K=Q&&Q.top>O/2?Math.min(O,Q.top):O,ut=Math.max(0,-B.top),ct=Math.round(Math.min(B.bottom,K)-Math.max(0,B.top));ct>=200&&Math.round(B.height)-ct>1?(d.style.bottom="auto",d.style.top=ut+"px",d.style.height=ct+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let v=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(v),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[fe,Jt]),!Rr||!Ir)return(0,E.jsx)("div",{style:{color:T.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let sy={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},pn=44,[Lr,kl]=(0,X.useState)(!1),[zl,wp]=(0,X.useState)(!1);(0,X.useEffect)(()=>{wp(!1)},[n,_t]);let[Mh,oy]=(0,X.useState)(70);(0,X.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),v=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,D=v&&d>v*.5?0:d;Math.abs(D-Mh)>1&&oy(D)});let Xe=!kt&&!h&&te.w>=280,Un={width:52,height:52,borderRadius:26,border:"none",background:ot?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:T.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Hl=(a,v,d)=>(0,E.jsx)("button",{type:"button","aria-label":d,style:{...Un,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),ta(a,!0)},onPointerUp:()=>ta(a,!1),onPointerLeave:()=>ta(a,!1),onPointerCancel:()=>ta(a,!1),children:v}),$w=e.walls.some(a=>(a.units||[]).length>0),Tp={width:44,height:44,borderRadius:22,border:`1px solid ${T.border.default}`,background:T.bg.base,color:T.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Sh=a=>s({lights:!0,lightLevel:vn(Math.round(a),0,100)}),ay=(0,E.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,E.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:Tp,onClick:()=>Sh($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,E.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>Sh(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:Tp,onClick:()=>Sh(Math.floor($/10)*10+10),children:"+"})]}),wh=typeof window<"u"&&window.innerHeight<700,xs=typeof window<"u"&&window.innerHeight<500,Th=()=>{c&&c(),Pr.current=!0},Eh=(0,X.useRef)(null),[qs,ly]=(0,X.useState)(44),Wl=(0,X.useRef)(null),[Ep,Ap]=(0,X.useState)(!1);(0,X.useEffect)(()=>{let a=Wl.current;if(!a){Ap(!1);return}let v=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Ap(F=>F===O?F:O)};d();let D=()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)};a.addEventListener("scroll",D,{passive:!0});let B=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(B){B.observe(a);for(let O of Array.from(a.children))B.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(v),a.removeEventListener("scroll",D),B&&B.disconnect(),window.removeEventListener("resize",D)}}),(0,X.useEffect)(()=>{if(!mn)return;let a=Eh.current;if(!a)return;let v=0,d=()=>{let B=Math.round(a.getBoundingClientRect().height);B>0&&ly(O=>Math.abs(O-B)>1?B:O)};d();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)}):null;return D&&D.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(v),D&&D.disconnect(),window.removeEventListener("resize",d)}});let tn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${T.border.default}`,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:T.font.family},Rp=e.walls.flatMap((a,v)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:v}))).map((a,v)=>({...a,n:v+1})),Ah=(a,v)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(D=>D.id===a?{...D,...v}:D)}))}),Cp=(a,v)=>s({finishes:{...e.finishes||ar,[a]:v}}),[Rh,Ip]=(0,X.useState)(0);(0,X.useEffect)(()=>{if(kt){Ip(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),F=O&&O.parentElement;if(!F)return;let Q=F.getBoundingClientRect().top,K=0;for(let ct of["tab-tip","top-bar"]){let ft=document.getElementById(ct);if(!ft)continue;let zt=ft.getBoundingClientRect();zt.height>0&&zt.bottom>Q&&zt.top<Q+120&&(K=Math.max(K,zt.bottom))}let ut=Math.max(0,Math.round(K-Q));Ip(ct=>Math.abs(ct-ut)>1?ut:ct)};a();let v=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,B=document.getElementById("tab-tip");return D&&B&&D.observe(B),()=>{cancelAnimationFrame(d),clearTimeout(v),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),D&&D.disconnect()}});let ys={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:T.fill.secondary,color:T.text.primary,fontSize:16,fontWeight:600,fontFamily:T.font.family,cursor:"pointer"},Ze=a=>({...ys,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${T.text.accent}`:"2px solid transparent",background:a?T.fill.accentSubtle:T.fill.secondary}),ir={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Ch=kt&&!h&&gt==="orbit",cy=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),mn=Ch&&(te.h>=480||cy),Si=mn&&te.w>0&&te.w<760&&te.h<480,wi=mn&&(typeof window>"u"||window.innerWidth>=lh),[Ys,Pp]=(0,X.useState)(0),[_s,Yr]=(0,X.useState)(!1),[Lp,uy]=(0,X.useState)(0),Ih=(0,X.useRef)({}),Ph=(0,X.useRef)(null);(0,X.useEffect)(()=>{if(!wi)return;let a=[],v=()=>Ph.current?.(),d=()=>{a.forEach(B=>window.clearTimeout(B)),a=[0,100,300,700,1500].map(B=>window.setTimeout(v,B))};d(),window.addEventListener("resize",d),window.addEventListener("load",d),document.addEventListener("transitionend",v),document.fonts?.addEventListener?.("loadingdone",v);let D=window.setInterval(()=>{document.hidden||v()},500);return()=>{a.forEach(B=>window.clearTimeout(B)),window.clearInterval(D),window.removeEventListener("resize",d),window.removeEventListener("load",d),document.removeEventListener("transitionend",v),document.fonts?.removeEventListener?.("loadingdone",v)}},[wi]),(0,X.useLayoutEffect)(()=>{let a=Eh.current,v=Wl.current;if(Ph.current=null,!wi||!a||!v){Ys!==0&&Pp(0),_s&&Yr(!1);return}let d=()=>{let F=a.offsetParent;if(!F)return;let Q=F.getBoundingClientRect(),K=a.getBoundingClientRect();if(!Q.width)return;let ut=Q.left+F.clientLeft+F.clientWidth-10;for(let Nt of["view3d-full-btn","back-btn"]){let xe=F.querySelector("#"+Nt);if(!xe)continue;let Ae=xe.getBoundingClientRect();Ae.width>0&&Ae.height>0&&Ae.left>K.left+100&&Ae.top<K.top+44&&Ae.bottom>K.top&&(ut=Math.min(ut,Ae.left-8))}let ct=Math.max(1,Math.floor(ut-K.left)),ft=Array.from(v.querySelectorAll("button"));for(let Nt of ft){let xe=Nt.getBoundingClientRect().width;Nt.id&&xe>0&&(!Nt.closest("#pin-more-menu")||!Ih.current[Nt.id])&&(Ih.current[Nt.id]=xe)}let zt=Nt=>Ih.current[Nt]||0,Zt=ft.filter(Nt=>Nt.id!=="pin-more-btn"),Ot=Nt=>Nt.id==="make-picture-btn"||Nt.id==="pin-lights",et=Zt.filter(Ot),pt=Zt.filter(Nt=>!Ot(Nt)),bt=Si?6:8,Ht=(Nt,xe,Ae=et)=>{let Je=Ae.reduce((ii,Fn)=>ii+zt(Fn.id),0)+Math.max(0,Ae.length-1)*bt,Sn=Nt.length+(xe?1:0),Ti=Si?6:4;return Je+(Sn?6:0)+Nt.reduce((ii,Fn)=>ii+zt(Fn.id),0)+(xe?zt("pin-more-btn")||88:0)+Math.max(0,Sn-1)*Ti},Qt=Ht(pt,!1),pe=0;if(Qt>ct+.5)for(pe=1;pe<=1+Xf.length;pe++){let Nt=xl(pe);if(Ht(pt.filter(xe=>!Nt.includes(xe.id)),!0,et.filter(xe=>!Nt.includes(xe.id)))<=ct+.5||pe===1+Xf.length)break}v.scrollLeft=0,uy(Nt=>Nt===ct?Nt:ct),Pp(Nt=>Nt===pe?Nt:pe),pe===0&&Yr(Nt=>Nt&&!1)};d(),Ph.current=d;let D=0,B=()=>{cancelAnimationFrame(D),D=requestAnimationFrame(d)},O=typeof ResizeObserver<"u"?new ResizeObserver(B):null;if(O){a.offsetParent&&O.observe(a.offsetParent),O.observe(v);for(let Q of Array.from(v.querySelectorAll("button")))O.observe(Q);let F=a.parentElement?.querySelector("#view3d-full-btn");F&&O.observe(F)}return window.addEventListener("resize",B),()=>{cancelAnimationFrame(D),O&&O.disconnect(),window.removeEventListener("resize",B)}}),(0,X.useEffect)(()=>{if(!_s)return;let a=d=>{let D=document.getElementById("pin-more-wrap");D&&!D.contains(d.target)&&Yr(!1)},v=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),Yr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",v,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",v,!0)}},[_s]);let $r=!kt&&!h&&!_t&&Xe&&typeof window<"u"&&window.innerHeight>=window.innerWidth;J.current=mn&&!Si?10+qs+12:0,Em(mn?Si?56:62:0),Si&&!ui&&(ai.current=14),(0,X.useEffect)(()=>{let a=Wt.current,v=ei.current;if(!a||!v||a.dist!==v.dist||a.yaw!==v.yaw||a.elev!==v.elev)return;let d=Ee.current;if(!d)return;js(J.current);let D=ro(d,ne.current,Qs(d,ne.current,de.current.w,Vr(de.current.w,de.current.h)),de.current.w,Vr(de.current.w,de.current.h));Wt.current=D,ei.current={...D},ni()},[mn,qs]);let ia=(a,v,d)=>{let D=kt?Vn===a:Dn===a||a==="lights"&&Dn==="view";return(0,E.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":v,"data-active":D?"1":"0",style:{display:kt||D?"block":"none",marginTop:!kt&&a==="lights"?12:void 0,borderBottom:kt?`1px solid ${T.border.weak}`:void 0,paddingBottom:kt?4:void 0},children:[kt?(0,E.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":D,onClick:()=>Xn(B=>B===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:T.text.primary,fontSize:15.5,fontWeight:700,fontFamily:T.font.family,textAlign:"left"},children:[(0,E.jsx)("span",{children:v}),(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:T.text.secondary},children:D?"\u25BE":"\u25B8"})]}):a==="lights"?(0,E.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:T.text.primary},children:v}):null,!kt||D?(0,E.jsx)("div",{style:kt?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},Dp=(0,E.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:kt?2:0},children:[ia("colours","Colours",(0,E.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Fm.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:v})=>[a==="floor"?(0,E.jsx)(Hm,{finishes:e.finishes,onPick:d=>Cp(a,d)},a):(0,E.jsx)(hg,{surface:a,label:v,finishes:e.finishes,wrap:!0,onPick:d=>Cp(a,d)},a),a==="fronts"||a==="ends"?(0,E.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,E.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:Um(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||ar,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Nm.map(d=>(0,E.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),Bm.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Jh(e)===d,onClick:()=>s({wtBoard:d}),style:Ze(Jh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),Xp.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Bh(e)===d,onClick:()=>s({wtT:d}),style:Ze(Bh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,E.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:Ze((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Rp.length?(0,E.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,E.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),Rp.map(({o:a,wi:v,n:d})=>{let D=sm(a);return(0,E.jsxs)("div",{"data-door":a.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,E.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",ua(v),": ",(Wh.find(B=>B.v===D.col)||{label:"Your colour"}).label]}),(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Ql(Wh,B=>B.label).map(B=>(0,E.jsx)("button",{type:"button","data-leaf-pick":B.v,"aria-pressed":D.col===B.v,"aria-label":B.label+" door",title:B.label,onClick:()=>Ah(a.id,{leafCol:B.v}),style:{width:44,height:44,borderRadius:10,background:B.hex,cursor:"pointer",border:D.col===B.v?"3px solid "+T.text.accent:"1px solid "+T.border.strong,padding:0}},B.v)),(0,E.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,E.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:B=>Ah(a.id,{leafCol:B.target.value}),style:{width:44,height:44,padding:2}})]}),(0,E.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":D.grain,onClick:()=>Ah(a.id,{grain:D.grain?void 0:!0}),style:Ze(D.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),ia("view","View",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,E.jsx)(Kh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:gt,onChange:a=>Jx(a)}),(0,E.jsx)(no,{label:"Reset view",onClick:Cl}),(0,E.jsx)(io,{label:"Show inside",value:st,onChange:at}),ui?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(no,{label:"Open wardrobe",onClick:Ws}),(0,E.jsx)(no,{label:"Close wardrobe",onClick:Tl}),(0,E.jsx)(io,{id:"ward-elev-toggle",label:"Inside elevation",value:bi,onChange:ps})]}):null,(0,E.jsx)(io,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:Tt,onChange:yt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,E.jsx)(io,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,E.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600,color:T.text.primary},children:"Base"}),(0,E.jsx)(Kh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:j?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,E.jsx)("span",{style:{fontSize:13,color:T.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),j?(0,E.jsx)(no,{label:"Look under",onClick:Hx}):null,(0,E.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,E.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,E.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:T.text.primary,strokeWidth:"1.6"}),(0,E.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:T.text.secondary,opacity:".5"})]}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,color:T.text.primary},children:"Shadows"}),(0,E.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":rt===0,onClick:()=>vt(0),style:Ze(rt===0),children:"Off"}),(0,E.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":rt===Ks,onClick:()=>vt(Ks),style:Ze(rt===Ks),children:"Soft"}),(0,E.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:rt,"aria-label":"Shadow strength","aria-valuetext":rt+"%",onChange:a=>vt(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:T.text.secondary,minWidth:36},children:[rt,"%"]})]}),x?(0,E.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":St,title:"Wireframe: show edges only",onClick:()=>U(!St),style:Ze(St),children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:T.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),ia("people","People",(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,E.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,E.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,E.jsx)(io,{label:"People for scale",value:Yt.on,onChange:a=>je(a)})}),(0,E.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:T.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:ql.map(a=>{let v=Yt.figs.filter(d=>d.type===a.type).length;return(0,E.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":v,"aria-label":"Add a "+a.label.toLowerCase()+" ("+v+" now)",disabled:Yt.figs.length>=Gh,style:{...ys,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ee.current,D=d?$l(d,Yt.figs,e.ceiling):{x:0,y:0},B={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(D.x),y:Math.round(D.y),h:a.h};he({on:!0,figs:[...Yt.figs,B]})},children:["+ ",a.label,v?(0,E.jsxs)("span",{style:{fontWeight:700,color:T.text.accent},children:[" \xB7 ",v]}):null]},a.type)})}),Yt.figs.length?(0,E.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:Yt.figs.map(a=>(0,E.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Yl(a,Yt.figs)}),(0,E.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Yl(a,Yt.figs)+" height in mm",defaultValue:String(a.h),onFocus:v=>v.target.select(),onBlur:v=>{let d=Math.round(Number(v.target.value));isFinite(d)&&d>=lm&&d<=cm?he({...Yt,figs:Yt.figs.map(D=>D.id===a.id?{...D,h:d}:D)}):v.target.value=String(a.h)},onKeyDown:v=>{v.key==="Enter"&&v.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,E.jsx)("span",{style:{fontSize:13,color:T.text.secondary},children:"mm"}),(0,E.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Yl(a,Yt.figs),style:ys,onClick:()=>{let v=Yt.figs.filter(d=>d.id!==a.id);he({...Yt,figs:v,on:v.length?Yt.on:!1})},children:"Delete"})]},a.id))}):null,(0,E.jsxs)("details",{id:"people-src",children:[(0,E.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:T.text.secondary},children:"Where the starting sizes come from"}),(0,E.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:T.text.secondary},children:ql.map(a=>(0,E.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),ia("lights","Lights",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[Ch?null:(0,E.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":G,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:Ze(G),children:[(0,E.jsx)(Gf,{on:G,color:T.text.primary})," ",G?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),ay,(0,E.jsxs)("div",{style:{width:"100%"},children:[(0,E.jsx)(jl,{id:"lp-main",label:"Room lights",on:G,onChange:()=>Rt.current("main")}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)(Xm,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:Qp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+T.border.default,background:"transparent",color:T.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),ia("picture","Picture",(0,E.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Ch?(0,E.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,E.jsx)(no,{id:"make-picture-btn",label:qn?"Making picture\u2026":"Make picture",variant:"primary",disabled:qn,onClick:ea}),(0,E.jsxs)("div",{style:{fontSize:14,color:T.text.secondary},children:["Draws this view as a finished picture you can save or share",x?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),hy=(0,E.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":mt,"aria-controls":"three-ctl",onClick:()=>dt(!mt),style:{...Ze(mt),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:T.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),mt?"Hide controls":"Controls"]}),dy=()=>Tr.current,Np=()=>{let a=Wt.current,v=Ee.current;if(!a||!v)return;let d=dy(),D=d&&d.clientWidth||800,B=d&&d.clientHeight||600;for(let O=0;O<10;O++){if(!wm(v,or(a,D,B).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(Wf,Math.max(a.elev,.3))}},fy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){De.current=null;return}let v=performance.now();De.current={y:a.clientY,h:Ml,cur:Ml,vy:0,lastY:a.clientY,lastT:v,moved:!1,from:Ie}},py=a=>{let v=De.current;if(!v)return;let d=a.clientY-v.y;if(!v.moved){if(Math.abs(d)<8)return;v.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let D=performance.now();v.vy=(a.clientY-v.lastY)/Math.max(1,D-v.lastT),v.lastY=a.clientY,v.lastT=D,v.cur=vn(v.h-d,qo,ch),S(v.cur)},Up=(a,v)=>{let d=De.current;if(De.current=null,!d||!d.moved)return;wt.current=!0,setTimeout(()=>{wt.current=!1},0);let D;!v&&d.vy>.5?D="peek":!v&&d.vy<-.5?D=d.from==="peek"?"half":"full":D=[["peek",qo],["half",$f],["full",ch]].reduce((O,F)=>Math.abs(F[1]-d.cur)<Math.abs(O[1]-d.cur)?F:O)[0],Le(D),S(null)},my=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Gl=a=>a==="lights"||a==="picture",ra=Ye&&(Ie!=="peek"||!!g),$s=!kt&&!h?(0,E.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":mt||ra?"1":"0","data-snap":Ie,"data-phone-sheet":ra?"1":"0",style:Ye&&(ra||!ci)?{position:"fixed",inset:0,display:ra?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:T.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:T.font.family,color:T.text.primary}:ci?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Yo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:T.bg.base,borderRadius:16,border:"1px solid "+T.border.default,overscrollBehavior:"contain",fontFamily:T.font.family,color:T.text.primary}:{position:"absolute",left:0,right:0,bottom:jf,height:L!==null?L:Ml,display:Yo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:T.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:L===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:T.font.family,color:T.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",onPointerDown:fy,onPointerMove:py,onPointerUp:a=>Up(a),onPointerCancel:a=>Up(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,E.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":mt,"aria-controls":"three-body","aria-label":mt?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{wt.current||Le(Ie==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,E.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:T.border.strong}})}),(0,E.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:te.w<353||Ye?"wrap":void 0},children:[my.map(([a,v])=>(0,E.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Gl(a),"aria-hidden":Gl(a)?"true":void 0,tabIndex:Gl(a)?-1:void 0,"aria-pressed":Ie!=="peek"&&Dn===a,onClick:()=>{wt.current||(hn(a),Ie==="peek"&&Le("half"))},style:{...Ze(Ie!=="peek"&&Dn===a),...Gl(a)?{display:"none"}:{},flex:te.w<353||Ye?"1 1 22%":"1 1 0",minWidth:Ye?64:te.w<353?44:0,minHeight:44,justifyContent:"center",padding:Ye?"0 8px":"0 2px",fontSize:te.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+T.border.default},children:v},a)),(0,E.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{wt.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...Ze(!1),flex:te.w<353||Ye?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:te.w<420?13:15,border:"1px solid "+T.border.default},children:"+ Add"}),Ie!=="peek"||Ye?(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{wt.current||Le("peek")},style:{...Ze(!1),flex:Ye?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Ye?56:44,justifyContent:"center",padding:0,fontSize:Ye?18:20,fontWeight:700},children:Ye?"Done":"\xD7"}):null]})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:Ie==="half"&&Ln&&L===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:Ie==="peek"&&L===null&&!ci?"none":"block"},children:Dp}),Ie==="half"&&Ln&&L===null?(0,E.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+T.border.default,background:T.bg.base},children:(0,E.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{wt.current||Le("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontFamily:T.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,sa=Math.max(Os,Math.floor((re.w||1200)*.5)),Zr=vn(Qn,Os,sa),Zs=a=>{let v=Math.round(vn(a,Os,sa));W(v),Pe("millcut-3d-panel-w",String(v))},gy=a=>{let v=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Zs(Zr+v)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Zs(Zr-v)):a.key==="Home"?(a.preventDefault(),Zs(Os)):a.key==="End"?(a.preventDefault(),Zs(sa)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),dt(!1))},xy=kt&&!h?(0,E.jsxs)(E.Fragment,{children:[Tn?(0,E.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Os,"aria-valuemax":sa,"aria-valuenow":Math.round(Zr),onKeyDown:gy,onPointerDown:a=>{Ve.current={x:a.clientX,w:Zr,cur:Zr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let v=Ve.current;v&&(v.cur=vn(v.w-(a.clientX-v.x),Os,sa),W(v.cur))},onPointerUp:()=>{let a=Ve.current;Ve.current=null,a&&Zs(a.cur)},onPointerCancel:()=>{let a=Ve.current;Ve.current=null,a&&Zs(a.cur)},onDoubleClick:()=>dt(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:T.border.strong}})]}):(0,E.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>dt(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${T.border.default}`,background:T.fill.secondary,color:T.text.primary,fontSize:16,fontWeight:700,fontFamily:T.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,E.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Tn?"1":"0","data-width":Math.round(Zr),style:{display:Tn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Zr)}px`,width:Math.round(Zr),minWidth:0,boxSizing:"border-box",background:T.bg.base,border:`1px solid ${T.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:T.font.family,color:T.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${T.border.default}`},children:[(0,E.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,E.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,v])=>(0,E.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!At.current.on&&je(!0),Xn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...ys,minHeight:44,padding:"0 8px",fontSize:14},children:v},a))}),(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>dt(!1),style:{...ys,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Dp})]})]}):null,di=ks&&n&&Ir?Ir.units.get(n):null,yy=a=>{Gr(!0),window.setTimeout(()=>{let v=document.getElementById("unit-panel-3d");if(!v)return;let d=[...v.querySelectorAll("label")].find(Q=>a.test((Q.textContent||"").trim())&&Q.querySelector("input, select, button")),D=d?d.querySelector("input, select, button"):null,B=D||[...v.querySelectorAll("div, span")].find(Q=>Q.children.length===0&&a.test((Q.textContent||"").trim()));if(!B)return;if(B.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||B,F=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+T.text.accent,window.setTimeout(()=>{O.style.boxShadow=F},1200)},60)},Js=(a,v,d,D)=>(0,E.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>yy(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontFamily:T.font.family,cursor:"pointer",textAlign:"left"},children:[(0,E.jsx)("span",{style:{fontSize:12,color:T.text.secondary,lineHeight:"14px"},children:v}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),_y=ks?(0,E.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":hs?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+vn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:vn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:T.bg.base,border:"1px solid "+T.border.default,borderRadius:14,overflow:"hidden",fontFamily:T.font.family,color:T.text.primary,animation:"side-in .18s ease-out"},children:[(0,E.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+T.border.default},children:[(0,E.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:di?"Unit "+xa(e,di.u.id)+" \xB7 "+Kl(di.u):"Unit"}),(0,E.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":hs,onClick:()=>Gr(!hs),style:{...ys,fontSize:14},children:hs?"Fewer options":"All options"}),(0,E.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>jo(),style:{...ys,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),di&&!h&&H?(0,E.jsx)("div",{id:"unit-side-move",style:{flex:"0 0 auto",display:"flex",borderBottom:"1px solid "+T.border.default},children:H}):null,di?(()=>{let a=Ss(di.u,e.ceiling),v=(di.u.fittings||[]).length+Lm(di.u,e.ceiling);return(0,E.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+T.border.default},children:[Js("width","Width",Math.round(di.u.width)+" mm",/^Width/),Js("height","Height",Math.round(a.height)+" mm",/^Height/),Js("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),kh(di.u.kind)&&!zh(di.u)?null:(0,E.jsxs)(E.Fragment,{children:[Js("style","Door style",$p(qp(e,di.u)),/Door style|Doors and drawers/),Js("handle","Handle",Zp(Yp(e,di.u)),/Handle|Doors and drawers/)]}),Js("extras","Extras",v?v+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,E.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,oa=!!(N&&n&&!Z&&gt==="orbit"&&N.ok(n)),aa=kt&&!h&&gt==="orbit",Lh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,Dh={width:Lh,height:Lh,minWidth:Lh,opacity:.9},Fp=(0,E.jsxs)("div",{id:"zoom-extra-3d","data-cover":Rh,style:$r?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+Rh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,E.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Turn lights off":"Turn lights on",title:G?"Turn lights off":"Turn lights on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:"auto",minWidth:pn,height:pn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?T.fill.primary:T.bg.base,color:G?T.text.onPrimary:T.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,E.jsx)("span",{children:G?"Turn lights off":"Turn lights on"})]}),(0,E.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:qn,onClick:ea,style:{...Un,width:"auto",minWidth:pn,height:pn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[qn?"\u2026":"\u{1F4F7}",(0,E.jsx)("span",{children:"Picture"})]})]}),Op=(0,E.jsxs)("div",{id:"zoom-stack-3d","data-slim":Xe?"1":"0","data-edge":aa?"1":void 0,style:$r?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:aa?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Xe?6:10,bottom:(Xe?6:10)+(an?_i+(_t?0:wr):En&&!ji&&!Mn?(Zn?Zn+14:66)+$n:$n),display:"flex",flexDirection:Xe&&!h?"column":h||Xe||!kt?"row":"column",flexWrap:Xe&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Xe&&!h?Math.max(96,te.h-58-((Xe?6:10)+(an?_i+(_t?0:wr):En&&!ji&&!Mn?(Zn?Zn+14:66)+$n:$n))):void 0,gap:Xe||!kt?3:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:aa?{...Un,...Dh,fontSize:19}:Xe?{...Un,width:pn,height:pn,fontSize:pn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=Wt.current;a&&Mi({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,E.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:aa?{...Un,...Dh,fontSize:19}:Xe?{...Un,width:pn,height:pn,fontSize:pn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=Wt.current;a&&Mi({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,E.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:aa?{...Un,...Dh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Xe?{...Un,width:pn,height:pn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Un,fontSize:13,fontWeight:700},onClick:Cl,children:"Reset"}),!kt&&!h&&(n||It)?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:pn,height:pn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?T.fill.primary:T.bg.base,color:G?T.text.onPrimary:T.text.primary},children:"\u{1F4A1}"}),(0,E.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:qn,onClick:ea,style:{...Un,width:pn,height:pn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:qn?"\u2026":"\u{1F4F7}"})]}):null]}),Bp=gt==="orbit"&&!h&&!(It&&!kt)?(0,E.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:$r?{display:an&&te.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:mn?{position:"absolute",left:10,bottom:10+(En&&!Mn?Zn?Zn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Xe?{position:"absolute",left:6,bottom:6+(an?_i+(_t?0:wr):En&&!ji&&!Mn?(Zn?Zn+14:66)+$n:$n),display:an&&te.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(an?_i+(_t?0:wr):En&&!ji&&!Mn?(Zn?Zn+14:66)+$n:$n)+56,display:an&&te.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Si?(0,E.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Lr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>kl(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Lr?T.fill.primary:T.bg.base,color:Lr?T.text.onPrimary:T.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:T.font.family,cursor:"pointer"},children:["Views ",Lr?"\u25B4":"\u25BE"]}):null,Xe&&!h?(0,E.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Lr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>kl(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Lr?T.fill.primary:T.bg.base,color:Lr?T.text.onPrimary:T.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:T.font.family,cursor:"pointer",order:2},children:["Views ",Lr?"\u25B4":"\u25BE"]}):null,!Xe&&!Si||h||Lr?(0,E.jsxs)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,v])=>(0,E.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Di===a,onClick:d=>{zx(a),kl(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${v.toLowerCase()}`,style:{minWidth:pn,height:pn,padding:Xe?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Xe?.95:1,background:Di===a?T.fill.primary:T.bg.base,color:Di===a?T.text.onPrimary:T.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:T.font.family,cursor:"pointer"},children:v},a)),(0,E.jsx)("button",{type:"button",id:"view-showroom","aria-pressed":Di==="showroom",onClick:a=>{kx(),kl(!1);try{a.currentTarget.blur()}catch{}},"aria-label":"Showroom view at eye level from inside the room",style:{minWidth:pn,height:pn,padding:Xe?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Xe?.95:1,background:Di==="showroom"?T.fill.primary:T.bg.base,color:Di==="showroom"?T.text.onPrimary:T.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:T.font.family,cursor:"pointer"},children:"Showroom"})]}):null]}):null,kp=ui&&!h&&(!mn||_t),Nh=_t&&!h,la=Nh&&Mn,zp=(0,E.jsxs)("div",{id:"unit-pop",ref:tp,"data-docked":Mn?"1":void 0,"data-collapsed":la&&!zl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Mh+16),bottom:10+$n,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:T.bg.base,border:`1px solid ${T.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:T.font.family,...Mn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:la?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:ji?{left:"auto",right:Math.max(56,Mh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[la?(0,E.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,E.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:T.fill.secondary,fontSize:13.5,fontWeight:600,color:T.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:oi||"Selected unit"}),(0,E.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":zl,onClick:()=>wp(a=>!a),style:{...tn,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:zl?"Hide \u25BE":"Options \u25B4"}),(0,E.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...tn,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>jo(),children:"\xD7"})]}):Mn&&(oi||oa)?(0,E.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[oi?(0,E.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:T.fill.secondary,fontSize:14,fontWeight:600,color:T.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:oi}):null,oa?(0,E.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:T.fill.primary,color:T.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,E.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!h&&tt?(0,E.jsx)("div",{id:"unit-pop-move",style:{order:-1,flex:"1 1 100%",minWidth:0},children:tt}):null,!la||zl?(0,E.jsxs)(E.Fragment,{children:[!kt||te.h<500?(0,E.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>fp(),style:{...tn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ui?"room":"kitchen"]}):null,f&&n?(0,E.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&sp(n)&&op(n),f(n)},style:{...tn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ui&&!kp?(0,E.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ws,children:"Open wardrobe"}):null,ui&&!kp?(0,E.jsx)("button",{type:"button",id:"change-inside-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:wl,children:"Change the inside"}):null,Nh?null:(0,E.jsx)("button",{type:"button",id:"open-all-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:Th,children:"Open all"}),Nh?null:(0,E.jsx)("button",{type:"button",id:"close-all-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,E.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...tn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Pi(!1),m&&m()},children:"Edit"}),la?null:(0,E.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...tn,position:ji||Mn?Mn?"absolute":"static":"absolute",top:4,right:4,width:ji?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>jo(),children:"\xD7"}),M?(0,E.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:M}):null]}):null]}),vy=(0,E.jsxs)("div",{ref:$o,id:_t?"view3d-wrap-full":"view3d-wrap","data-port-h":ci?Xo:void 0,style:ci?{position:"relative",flex:"0 0 auto",height:Xo,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:_t?"60%":0,width:"100%",overflow:"hidden"},children:[(0,E.jsx)("canvas",{ref:hh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:_t?0:12,pointerEvents:"none"}}),(0,E.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Tr,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:_t?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:Gx,onPointerMove:Vx,onPointerUp:yp,onPointerCancel:yp,onKeyDown:a=>Ul(a,!0),onKeyUp:a=>Ul(a,!1),onContextMenu:a=>a.preventDefault()}),(0,E.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),It?(()=>{let a=e.walls.flatMap(ct=>ct.units||[]).find(ct=>ct.id===It.id);if(!a)return null;let v=kh(a.kind)&&!zh(a),d=Math.max(160,Math.min(280,te.w-16)),D=Math.max(8,Math.min(te.w-d-8,It.x+8)),B=Math.max(120,te.h-16),O=Math.max(8,Math.min(te.h-8-Math.min(B,v?220:400),It.y+8)),F=Math.max(100,te.h-O-8),Q=(ct,ft)=>{let zt=0,Zt=[];z(et=>{let pt=Kp(et,It.id,ct,ft);return zt=pt.n,Zt=pt.kept,pt.job});let Ot=()=>Zt.length?" Kept its own "+(ct==="handle"?"handle":"style")+": "+Zt.map(et=>"unit "+xa(e,et)).join(", ")+".":"";setTimeout(()=>Et({...It,done:(ct==="handle"?"Handles":ct==="height"?"Handle height":"Door style")+" copied to "+(ft==="all"?"every unit":ft+" units")+" ("+zt+")."+Ot()+" Undo puts it back."}),0)},K={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,fontSize:14,cursor:"pointer"},ut=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,E.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:ct=>ct.stopPropagation(),"data-app":v?"1":void 0,style:{position:"absolute",left:D,top:O,width:d,maxHeight:F,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:T.bg.base,border:"1px solid "+T.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,E.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",xa(e,a.id)," \xB7 ",Kl(a)]}),(0,E.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>Et(null),style:{...K,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),R?R(a.id):null,It.done&&It.done!=="remove?"?(0,E.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:T.text.secondary},children:It.done}):null,v?(0,E.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:T.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{Et(null);let ct=e.walls.findIndex(ft=>(ft.units||[]).some(zt=>zt.id===a.id));r(ct,a.id)},style:K,children:"Colour, type or size\u2026"}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(It.done!=="remove?"){Et({...It,done:"remove?"});return}let ct=a.id;Et(null),z(ft=>({...ft,walls:ft.walls.map(zt=>({...zt,units:(zt.units||[]).filter(Zt=>Zt.id!==ct)}))}))},style:{...K,color:T.text.danger||T.text.primary},children:It.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(v?[]:["handle","height","door"]).map(ct=>(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:ct==="handle"?"Use this handle on":ct==="height"?"Use this handle height on":"Use this door style on"}),(0,E.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:ut.map(([ft,zt])=>(0,E.jsx)("button",{type:"button",role:"menuitem","data-what":ct,"data-group":ft,onClick:()=>Q(ct,ft),style:K,children:zt},ft))})]},ct)),v?null:(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{Et(null);let ct=e.walls.findIndex(ft=>(ft.units||[]).some(zt=>zt.id===a.id));r(ct,a.id)},style:K,children:"Change just this unit\u2026"})]})})():null,!_t&&!h?(0,E.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Ut(!0),style:{position:"absolute",top:kt?8:10+Rh,right:Ye?92:10,minWidth:44,height:Ye?36:44,padding:kt?"0 12px":Ye?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${T.border.default}`,background:T.bg.base,color:T.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,E.jsx)(qm,{color:T.text.primary}),(0,E.jsx)("span",{style:Ye?{fontSize:12}:void 0,children:"Full view"})]}):null,oi&&!Qf&&!Mn?(0,E.jsx)("div",{id:"focus-label",style:{position:"absolute",left:zs&&Xe&&!h?116:10,top:mn?10+qs+8:kt&&!h&&gt==="orbit"||Xe&&!h?62:10,right:mn&&oa?"auto":zs&&!(Xe&&!h)?_t?122:176:_t?10:58,maxWidth:mn&&oa?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:T.font.family,background:ot?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:T.text.primary,pointerEvents:"none"},children:oi}):null,zs?(0,E.jsx)("button",{type:"button",id:"back-btn",onClick:fp,style:{...Un,position:"absolute",...Xe&&!h?{left:10}:{right:_t?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ci?null:$s,qn&&!fe?(0,E.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:T.fill.primary,color:T.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:T.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,fe?(0,E.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:_t?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,E.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,E.jsx)("img",{id:"render-img",src:(Jt||fe).url,"data-ai":Jt?"1":void 0,alt:Jt?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":fe.w,"data-h":fe.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),dn?(0,E.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:T.fill.primary,color:T.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,E.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:T.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Bi&&He.length>1?(0,E.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:He.map((a,v)=>(0,E.jsx)("button",{type:"button",id:`ai-pick-${v+1}`,role:"radio","aria-checked":!!Jt&&Jt.url===a.url,"aria-label":`Picture ${v+1} of ${He.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>ln(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Jt&&Jt.url===a.url?`3px solid ${An.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,E.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Bi?(0,E.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Jt&&Jt.label?(0,E.jsxs)("b",{id:"ai-pick-label",children:[Jt.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",He.length>1?` Pick the best of the ${He.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,x&&!Bi&&!dn&&wh?(0,E.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,E.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,E.jsx)("select",{id:"ai-mode-select",value:ke,onChange:a=>{Ce(a.target.value),rn("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:td.map(a=>(0,E.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,E.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[ke==="side"?"about 50p":ke==="compare"?"about 20p":"about 25p",ec()?" \xB7 "+od()+"/"+sd+" used":""]})]}):null,x&&!Bi&&!dn&&!wh?(0,E.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,E.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),td.map(a=>(0,E.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":ke===a.id,onClick:()=>{Ce(a.id),rn("")},style:{...tn,minHeight:xs?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:ke===a.id?`3px solid ${An.copperBtn}`:"1px solid #9a948c",background:ke===a.id?"#fff":"#3a3836",color:ke===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,E.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,x&&!Bi&&!dn&&!wh?(0,E.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[ke==="closed"||ke==="open"?(0,E.jsxs)(E.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",$m]}):ke==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",ke==="open"?" "+ed("open").note:"",ec()?` Test renders used: ${od()} of ${sd}.`:""]}):null,Qi?(0,E.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsx)("span",{style:{flex:"1 1 220px"},children:Qi}),(0,E.jsx)("button",{type:"button",id:"ai-cap-go",style:{...tn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:()=>_p(!0),children:"Carry on"}),(0,E.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...tn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>rn(""),children:"Cancel"})]}):null,fe&&Vt.current&&rd(fe.hash,e,Vt.current.extra)&&!dn?(0,E.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsxs)("span",{style:{flex:"1 1 220px"},children:[Jt?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,E.jsx)("button",{type:"button",id:"ai-rerender",style:{...tn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:jx,children:"Re-render"})]}):null,qf?(0,E.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:qf}):null,(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Bi?null:(0,E.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...tn,flex:"1 1 100%",minHeight:xs?56:60,fontSize:20,fontWeight:800,border:"none",background:An.copperBtn,color:"#fff"},onClick:()=>bp(Jt||fe),children:["\u2B07 ",jh(Jt?"Save picture":"Download picture","Save / share picture")]}),Bi?(0,E.jsx)("button",{type:"button",id:"ai-keep",style:{...tn,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:Kx,children:"\u2713 Keep this picture"}):null,Bi?(0,E.jsx)("button",{type:"button",id:"ai-discard",style:{...tn,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{na(),Hs(!1),ti("")},children:He.length>1?"Discard all":"Discard"}):null,x?(0,E.jsx)("button",{type:"button",id:"ai-render-btn",disabled:dn,style:{...tn,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,...Jt?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:An.copperBtn,color:"#fff"}},onClick:()=>_p(!1),children:Jt?"Try again":tc()?"Photo render":"Photo render (needs your own key)"}):null,x&&!Jt&&!dn&&!tc()?(0,E.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Jt&&!Bi?(0,E.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...tn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{na(),Hs(!1),ti("")},children:"Plain render"}):null,ry?(0,E.jsx)("button",{type:"button",id:"render-share",style:{...tn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>vp(Jt||fe),children:"Share"}):null,x&&!Bi&&!Jt?(0,E.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Mp,"aria-describedby":"export-supplier-why",style:{...tn,flex:"1 1 auto",minHeight:xs?44:52,border:"2px solid "+An.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Sp(a=>!a),children:["Export for supplier",(0,E.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,x&&Mp&&!Jt?(0,E.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,E.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,E.jsx)(jl,{id:"sup-brand-switch",label:"Show worktop brand",on:vh,onChange:ey,hint:vh?ld(e.finishes)[0]:void 0}),(0,E.jsx)(jl,{id:"sup-coat-switch",label:"Show door coating",on:bh,onChange:ny,hint:bh?Zh(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,E.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,E.jsx)("input",{id:"sup-brand",defaultValue:nc(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||ar,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,E.jsx)("input",{id:"sup-range",defaultValue:nc(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||ar,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,E.jsxs)("button",{type:"button",id:"sup-export-go",style:{...tn,minHeight:52,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:iy,children:["\u2B07 ",jh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,E.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...tn,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:ty,children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,oa&&!Mn?(0,E.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:mn?10+qs+8:kt&&!h&&gt==="orbit"&&oi?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:T.fill.primary,color:T.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:T.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,E.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,Z?(0,E.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:mn?10+qs+8+(oi?48:0):kt&&!h&&gt==="orbit"&&oi?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:Z.includes("\u26A0")?"#c0392b":T.fill.primary,color:T.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:T.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:Z}):null,En?Mn?Zf?(0,Vf.createPortal)(zp,Zf):null:zp:null,!En&&!h&&n&&!g&&gt==="orbit"&&tt?(0,E.jsxs)("div",{id:"unit-island-move",role:"group","aria-label":"Unit actions",onPointerDown:a=>a.stopPropagation(),style:{position:"absolute",left:10,bottom:10,zIndex:6,display:"flex",alignItems:"center",gap:4,maxWidth:"calc(100% - 100px)",padding:6,boxSizing:"border-box",borderRadius:14,background:T.bg.base,border:"1px solid "+T.border.default,boxShadow:"0 4px 16px rgba(0,0,0,.25)"},children:[tt,(0,E.jsx)("button",{type:"button","aria-label":"Close",onClick:()=>jo(),style:{...tn,width:40,minWidth:40,padding:0},children:"\xD7"})]}):null,an?(0,E.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":te.h<320?"1":"0","data-size":Ye?"full":Ki?"big":"peek",style:Ye?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:T.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:T.font.family,color:T.text.primary}:{position:"absolute",left:0,right:0,bottom:_t?0:wr,height:_i,display:"flex",flexDirection:"column",zIndex:6,background:T.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:T.font.family,color:T.text.primary},children:[(0,E.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,E.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,E.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Ki?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Li.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let v=Li.current;if(Li.current=null,v===null)return;let d=a.clientY-v;d<-20?Pi(!0):d>20?Pi(!1):Pi(!Ki)},children:(0,E.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:T.border.strong}})}),(0,E.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Ki,onClick:()=>{if(Ye){p&&p();return}Pi(!Ki)},style:{flex:"0 0 auto",minHeight:Ye?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${T.border.default}`,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:700,fontFamily:T.font.family,cursor:"pointer"},children:Ye?"Done":Ki?"Smaller":"Expand"})]}),(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:_t?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,E.jsxs)("div",{id:"unit-panel-3d",children:[!h&&H?(0,E.jsx)("div",{style:{display:"flex"},children:H}):null,g]})})]}):null,kt&&!h&&gt==="orbit"?(0,E.jsxs)(E.Fragment,{children:[mn?(0,E.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,wi?(0,E.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,Si?(0,E.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,E.jsxs)("div",{id:"pin-top-3d",ref:Eh,"data-compact":Si?"1":void 0,style:mn?{position:"absolute",left:10,top:10,...Si?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:wi?Lp?Lp+"px":"calc(100% - 132px)":zs?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-actions-3d",ref:Wl,className:"pin-scroll-3d",style:wi?{display:"flex",flexWrap:"nowrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:mn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Ep?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:mn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:qn,onClick:ea,style:{...Ze(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:qn?"Making picture\u2026":"Make picture"}),wi&&xl(Ys).includes("pin-lights")?null:(0,E.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ze(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,E.jsx)(Gf,{on:G,color:T.text.primary})," ",G?"Turn lights off":"Turn lights on"]})]}),mn?(()=>{let a=[ui?(0,E.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":ap(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Ws,style:{...Ze(!1),...ir},children:"Open wardrobe"}):null,ui?(0,E.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:wl,style:{...Ze(!1),...ir},children:"Change the inside"}):null,(0,E.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:Th,style:{...Ze(!1),...ir},children:"Open doors"}),ui?(0,E.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":bi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ps(!bi),style:{...Ze(bi),...ir},children:"Inside elevation"}):null,(0,E.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...Ze(!1),...ir,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,E.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...Ze(!!i),...ir},children:"Sizes"}):null,(0,E.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":st,title:"Show inside",onClick:()=>at(!st),style:{...Ze(st),...ir},children:"Units"}),(0,E.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":Yt.on,title:"People for scale",onClick:()=>je(!Yt.on),style:{...Ze(Yt.on),...ir},children:"People"}),(0,E.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Cl,style:{...Ze(!1),...ir},children:"Reset view"})].filter(Boolean),v=wi&&Ys>0,d=K=>v&&xl(Ys).includes(K.props.id),D=a.filter(d).length+(wi&&xl(Ys).includes("pin-lights")?1:0),B=Math.max(160,(te.h||600)-qs-90),O=Si?38:44,F=Math.max(1,Math.floor((B-14+4)/(O+4))),Q=D>F?Math.min(3,Math.ceil(D/F)):1;return(0,E.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:"nowrap",flex:"0 0 auto",maxWidth:wi?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter(K=>!d(K)),v?(0,E.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:K=>{let ut=K.relatedTarget;ut&&!K.currentTarget.contains(ut)&&Yr(!1)},children:[(0,E.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":_s,"aria-controls":"pin-more-menu",onClick:()=>Yr(K=>!K),onKeyDown:K=>{K.key==="ArrowDown"&&(K.preventDefault(),Yr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...Ze(_s),...ir},children:"More \u25BE"}),(0,E.jsxs)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!_s,onClick:K=>{let ut=K.target.closest("button");ut&&!ut.disabled&&(Yr(!1),requestAnimationFrame(()=>{let ct=document.activeElement;(!ct||ct===document.body||ct===ut)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:_s?Q>1?"grid":"flex":"none",position:"absolute",right:0,...Q>1?{left:0,right:"auto",gridTemplateColumns:"repeat("+Q+", minmax(0, 1fr))"}:{},top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:Q>1?Math.min(Q*180+14,(te.w||518)-20):210,maxWidth:Q>1?"none":"100%",maxHeight:B,overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+T.border.default,background:T.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:[wi&&xl(Ys).includes("pin-lights")?(0,E.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ze(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,E.jsx)(Gf,{on:G,color:T.text.primary})," ",G?"Turn lights off":"Turn lights on"]}):null,a.filter(d)]})]}):null]})})():null]}),mn&&!wi&&Ep?(0,E.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=Wl.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Si?38:44,width:34,borderRadius:22,border:`1px solid ${T.border.default}`,background:T.bg.base,color:T.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,$r?null:Bp,gt==="orbit"?(0,E.jsxs)(E.Fragment,{children:[$r?null:Op,!kt&&!h&&!$r&&V&&!n&&!It&&!(te.w>0&&te.w<300)?(0,E.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Xe?84:10,bottom:(Xe?6:10)+(an?_i+(_t?0:wr):En&&!ji&&!Mn?(Zn?Zn+14:66)+$n:$n),zIndex:5},children:V}):null,!$r&&!kt&&!h&&!n&&!It&&!mt?Fp:null]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Vs==="small"?"Map. Tap to enlarge":Vs==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:Ox,style:Vs==="off"?{...Un,position:"absolute",...te.w>te.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...te.w>te.h?{right:64}:{left:10},top:10,width:Vs==="small"?Math.min(100,te.w*.28):150,height:Vs==="small"?Math.min(80,te.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Vs==="off"?"\u{1F5FA}":""}),(0,E.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(an?_i+(_t?0:wr):$n),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Hl("left","\u25C0","Turn left"),Hl("fwd","\u25B2","Walk forward"),Hl("back","\u25BC","Walk back"),Hl("right","\u25B6","Turn right")]})]})]}),Vl=!kt&&!h&&x?(0,E.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,E.jsx)(cg,{id:"phone-price-job",compact:!0})}):null,by=!_t&&(!kt||C)?(0,E.jsxs)("div",{id:"three-top","data-phone-price":Vl?"1":void 0,style:{...sy,margin:"0 0 6px",flex:"0 0 auto"},children:[Vl?(0,E.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,C,Vl]}):null,Hp=(0,E.jsxs)("div",{id:"view3d-layout",ref:Y,style:h?{display:"flex",width:"100%",height:"100%"}:_t?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Ye?"calc(100dvh - 140px)":re.h||520},children:[(0,E.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:by,vy,$r&&gt==="orbit"&&!(It&&!kt)?(0,E.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,E.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,E.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Bp}),V&&!n&&!It?(0,E.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:V}):null,(0,E.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Op}),!n&&!It&&!mt?(0,E.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":ae,onClick:()=>en(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${T.border.default}`,background:ae?T.fill.primary:T.bg.base,color:ae?T.text.onPrimary:T.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",ae?"\u25B4":"\u25BE"]}):null]}),ae&&!n&&!It&&!mt?(0,E.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${T.border.default}`,background:T.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Fp,(0,E.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{en(!1),Ut(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${T.border.default}`,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ui&&!h&&!mn&&!_t?(0,E.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,E.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Ws,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:wl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,E.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Tl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":bi,onClick:()=>ps(!bi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+T.border.default,background:bi?T.fill.accentSubtle:T.bg.base,color:T.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ci&&$s?(0,E.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Ye&&ra&&typeof document<"u"?(0,Vf.createPortal)($s,document.body):$s}):null,Ye&&!h&&!_t?(0,E.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{hn("colours"),Le("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+T.border.default,background:T.bg.base,color:T.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Ye&&!ci&&$s?$s:null,_t&&!h?(0,E.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+T.border.weak,background:T.bg.base,boxSizing:"border-box",width:"100%"},children:ui?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"full-ward-open",onClick:Ws,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,E.jsx)("button",{type:"button",id:"full-ward-close",onClick:Tl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,E.jsx)("button",{type:"button",id:"full-ward-inside",onClick:wl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,E.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":bi,onClick:()=>ps(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:bi?T.fill.primary:T.fill.secondary,color:bi?T.text.onPrimary:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"full-open-all",onClick:Th,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,E.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,E.jsx)("button",{type:"button",id:"full-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ei({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:G?T.fill.accentSubtle:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:G?"Lights off":"Lights on"}),(0,E.jsx)("button",{type:"button",id:"full-reset",onClick:()=>Cl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+T.border.default,background:T.fill.secondary,color:T.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,Sl?(0,E.jsx)("div",{id:"unit-pop-dock",ref:Rx,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:Mn?_t?"0 6px 6px":"6px 0 78px":0}}):null,ui&&!h&&!_t&&bi&&Sl?(0,E.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,E.jsx)(cd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ps(!1)})}):null]}),ks?_y:xy]});return(0,E.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!_t&&!kt&&!h&&V&&te.w>0&&te.w<300?(0,E.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,_t?(0,E.jsx)(Ym,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Ut(!1),Pi(!1)},title:(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[kt?hy:null,C,Vl]}),children:Hp}):Hp,nt?(0,E.jsx)("div",{style:{fontSize:15,color:T.text.danger,marginTop:6},children:nt}):null,ui&&!h&&!_t&&bi&&!Sl?(0,E.jsx)(cd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ps(!1)}):null]})}var X,Vf,E,Ow,Xf,xl,vn,lh,Os,bx,Mx,Sx,wx,Tx,Wf,Bw,yl,Hw=Jr(()=>{Ly();zm();Oy();Fy();X=sr(Uh()),Vf=sr(My());km();om();Uy();Sy();_a();wy();dg();Py();pg();_a();Ny();Ey();Ay();Ty();Iy();Ry();mg();Rm();Dy();vx();E=sr(eo()),Ow=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],Xf=["pin-close-all","pin-inside","pin-open-all","pin-open-wardrobe","pin-lights"],xl=i=>i<=0?[]:[...Ow,...Xf.slice(0,i-1)],vn=(i,t,e)=>Math.max(t,Math.min(e,i)),lh=900,Os=240,bx=72,Mx=264,Sx=.006,wx=.005,Tx=.22,Wf=1.4,Bw=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,yl=(i,t,e)=>i+(t-i)*e});Hw();export{Wf as ELEV_MAX,Tx as ELEV_MIN,wx as ORBIT_ELEV,Sx as ORBIT_YAW,zw as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

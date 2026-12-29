import{$ as $m,C as Om,E as Bm,F as Ry,G as km,H as $l,L as Zh,M as Jh,N as zm,O as Hm,P as Kh,Q as Vm,R as Qh,S as jh,T as Gm,U as td,V as Zl,W as ed,X as Wm,Y as Xm,Z as qm,_ as Ym,a as Qs,aa as Zm,ba as Jm,c as Ey,ca as Km,d as Yl,da as Qm,e as Fm,ea as jm,f as Ay,fa as Cy,ja as tg,la as Iy}from"./chunk-CAWPPL54.js?v=vcfe012e";import{H as Dm,I as wy,a as my,k as ql,ka as Nm,m as Pm,ma as Yh,na as Um,pa as $h,qa as Ty}from"./chunk-QBN54D7K.js?v=vcfe012e";import"./chunk-B34KQALP.js?v=vcfe012e";import{$b as Oh,$c as Qp,$e as gm,$h as Im,Aa as Gp,Ad as nm,Ba as yy,Bd as kh,Bi as qh,Cd as im,Ci as Ks,Dd as Vl,De as um,Di as Lm,Ed as vy,F as Op,Fd as rm,Gd as sm,Hd as om,Id as am,Ie as Sy,Jd as lm,Jh as Em,Lh as Am,Md as by,Mh as Wh,Nb as Wp,Ne as aa,Nh as Rm,Ob as Xp,Oc as oa,Oe as hm,Oh as fa,Pb as qp,Pc as Ui,Qe as la,Qh as Cm,R as Dh,Re as rr,Rh as sr,Sb as Yp,Se as ca,Tb as $p,Te as Gl,Th as $s,Ue as dm,Ug as Tm,V as gy,Ve as fm,Vg as da,Wb as Zp,We as Xs,Xb as Jp,Xd as zh,Xe as pm,Yb as _y,Ye as mm,Ze as ys,_ as Nh,_d as Hh,_e as _s,_f as Xl,a as Ih,aa as Uh,ac as Kp,af as xm,ai as Xh,bf as qs,cf as Ys,df as ym,ea as Fh,ef as _m,eg as bm,fe as cm,ff as Vh,gf as Wl,gg as Gh,hf as ua,ie as My,if as ha,ii as pa,ja as xy,jf as vm,l as Ph,lg as Mm,m as Np,n as Up,o as Lh,oc as sa,og as Sm,oi as Zs,p as Fp,pg as vs,qi as Pn,ra as Bp,ri as ma,sa as kp,sg as wm,ta as zp,ua as Hp,ud as Bh,vd as zl,wd as jp,xd as tm,yd as em,yi as Js,za as Vp,zd as Hl}from"./chunk-ZJQVEEPI.js?v=vcfe012e";import{a as Zr,c as ir,d as Ge}from"./chunk-AZRONB6N.js?v=vcfe012e";function eg(i,t,e){if(t==="match"){let r=e&&e.fronts||sr.fronts;return/^(tex|metal|glass|tng):/.test(r)?sr.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Lh(t,Up,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Lh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Cm(t))}function Py({surface:i,c:t,finishes:e,style:n}){let r=(0,Jr.useRef)(null),[s,o]=(0,Jr.useState)(typeof IntersectionObserver>"u");return(0,Jr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Ln.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?eg(i,t,e):"#d9d5cc"}})}function Ly({surface:i,label:t,cur:e,onPick:n}){let r=ma(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!fa[i].some(m=>m.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Jr.useState)(o);(0,Jr.useEffect)(()=>{u(o)},[o]);let p=(m,f=s)=>{let g=nd(m);g&&n(i==="walls"&&f?"tng:"+g:g)};return(0,Ln.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Ln.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Ln.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:m=>{u(m.target.value),p(m.target.value)},onChange:m=>{u(m.target.value),p(m.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Ln.jsx)("span",{children:"Pick any colour"})]}),(0,Ln.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:m=>{let f=m.target.value;u(f);let g=nd(f);g&&p(g)},onBlur:()=>{let m=nd(c);m?(u(m),p(m)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Ln.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>p(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function ng({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=ma(),o=((e||sr)[i]||sr[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=ql(fa[i].filter(f=>!f.dup||f.c.toLowerCase()===o),f=>f.name),m=i==="walls"||i==="fronts";return(0,Ln.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Ln.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Ln.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(f=>{let g=f.c.toLowerCase()===o;return(0,Ln.jsxs)("button",{type:"button","data-swatch":i,"data-value":f.c,"aria-pressed":g,"aria-label":`${t}: ${f.name}`,onClick:()=>r(f.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Ln.jsx)(Py,{surface:i,c:f.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Ln.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:eg(i,f.c,e),border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Ln.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:g?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:f.name})]},f.c)})}),m?(0,Ln.jsx)(Ly,{surface:i,label:t,cur:o,onPick:r}):null]})}var Jr,Ln,nd,ig=Zr(()=>{Jr=ir(Ih());Pm();Lm();pa();Fp();Ln=ir(Zs());nd=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function Jl(i){let t=(i&&i.worktop||"").toLowerCase(),e=fa.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:$s(i,"worktop")}}function id(i){let t=Jl(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Dy(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),m=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),g=m+o*2,_=s+o*2,R=Math.round(8*r);i.beginPath(),i.moveTo(f+R,c),i.arcTo(f+g,c,f+g,c+_,R),i.arcTo(f+g,c+_,f,c+_,R),i.arcTo(f,c+_,f,c,R),i.arcTo(f,c,f+g,c,R),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+o,c+o),c+=_+l}),i.restore()}function rg(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),Dy(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var sg=Zr(()=>{pa()});function rd({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,C)=>({w:h,wi:C})).filter(({w:h})=>(h.units||[]).some(C=>zh(C))),[s,o]=(0,ga.useState)(-1);(0,ga.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,ga.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,ye.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let m=u.w,f=Math.max(1,m.length),g=Math.max(i.ceiling,1),_=640,R=40,x=16,y=26,I=Math.min((_-R-12)/f,300/g),E=x+g*I+y,w=h=>R+h*I,P=h=>x+(g-h)*I,A=(m.units||[]).filter(h=>zh(h)).slice().sort((h,C)=>h.from-C.from);return(0,ye.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,ye.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,ye.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,ye.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",sa(h)]},h)),(0,ye.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,ye.jsxs)("svg",{viewBox:"0 0 "+_+" "+E,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+sa(u.wi),children:[(0,ye.jsx)("line",{x1:w(0),y1:P(0),x2:w(f),y2:P(0),stroke:"#555",strokeWidth:1.5}),(0,ye.jsx)("line",{className:"ward-elev-scale",x1:w(0)-6,y1:P(0),x2:w(0)-6,y2:P(g),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(g/500)+1},(h,C)=>C*500).map(h=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("line",{x1:w(0)-10,y1:P(h),x2:w(0)-6,y2:P(h),stroke:"#1f4f7a"}),(0,ye.jsx)("text",{x:w(0)-12,y:P(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,ye.jsx)("line",{x1:w(0),y1:P(g),x2:w(f),y2:P(g),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),A.map(h=>{let C=vs(h,i.ceiling),z=C.bottom,N=C.bottom+C.height,V=18,Z=h.from+V,b=h.from+h.width-V,W=z+V,it=N-V,J=Hh(h,i.ceiling),$=b-Z;return(0,ye.jsxs)("g",{className:"ward-elev-bay","data-items":J.length,children:[(0,ye.jsx)("rect",{x:w(h.from),y:P(N),width:h.width*I,height:C.height*I,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,ye.jsx)("rect",{x:w(Z),y:P(it),width:$*I,height:(it-W)*I,fill:"#fbf8f2"}),J.map(j=>{let K=Z+(j.x??0),ut=j.w!==void 0||j.x!==void 0?Math.min(b,K+(j.w??$)):b,vt=W+j.z;if(j.kind==="shelf")return(0,ye.jsx)("rect",{x:w(K),y:P(vt+18),width:(ut-K)*I,height:Math.max(1.5,18*I),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,ye.jsxs)("g",{className:"ward-elev-rail",children:[(0,ye.jsx)("line",{x1:w(K),y1:P(vt),x2:w(ut),y2:P(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,ye.jsx)("circle",{cx:w(K),cy:P(vt),r:2.5,fill:"#5d6770"}),(0,ye.jsx)("circle",{cx:w(ut),cy:P(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,ee=(j.h??Pt*192)/Pt;return(0,ye.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:w(K+6),y:P(vt+(at+1)*ee-8),width:(ut-K-12)*I,height:(ee-8)*I,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,ye.jsx)("rect",{x:w((K+ut)/2-40),y:P(vt+at*ee+ee*.6),width:80*I,height:Math.max(1,12*I),fill:"#7e858c"})]},at))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,ee=(j.h??Pt*192)/Pt;return(0,ye.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:w(K),y:P(vt+at*ee+16),width:(ut-K)*I,height:Math.max(1.2,16*I),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-K)/150)))},(Gt,qt)=>(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:w(K+16+qt*150),y:P(vt+at*ee+80),width:50*I,height:64*I,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][qt%3]}),(0,ye.jsx)("rect",{x:w(K+74+qt*150),y:P(vt+at*ee+80),width:50*I,height:64*I,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][qt%3]})]},qt))]},at))},j.id)}if(j.kind==="basket")return(0,ye.jsx)("rect",{x:w(K+10),y:P(vt+(j.h??160)),width:(ut-K-20)*I,height:(j.h??160)*I,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,ye.jsxs)("g",{children:[(0,ye.jsx)("rect",{x:w(K+6),y:P(vt+18),width:(ut-K-12)*I,height:18*I,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-K)/70)))},(Pt,ee)=>(0,ye.jsx)("rect",{x:w(K+24+ee*((ut-K-48)/Math.max(3,Math.min(8,Math.floor((ut-K)/70))))),y:P(vt+10),width:24*I,height:Math.min(520,vt-W-30)*I,fill:["#2e3948","#4d5259","#9e8f77"][ee%3]},ee))]},j.id);if(j.kind==="divider"){let Pt=Z+(j.x??$/2);return(0,ye.jsx)("rect",{x:w(Pt-9),y:P(vt+(j.h??960)),width:18*I,height:(j.h??960)*I,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),J.filter(j=>j.kind!=="divider").map(j=>(0,ye.jsx)("text",{className:"ward-elev-h",x:w(b)-3,y:P(W+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(W+j.z)},"h"+j.id)),(0,ye.jsx)("text",{x:w(h.from+h.width/2),y:P(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,ye.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:A.map(h=>h.width+" mm: "+Hh(h,i.ceiling).map(C=>cm(C).toLowerCase()+" "+Math.round(C.z)).join(", ")).join(" \xB7 ")})]})}var ga,ye,og=Zr(()=>{ga=ir(Ih());Qp();pa();My();ye=ir(Zs())});function Ny(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function x0(){let i=yo("canvas");return i.style.display="block",i}function hf(...i){let t="THREE."+i.shift();_o?_o("log",t,...i):console.log(t,...i)}function y0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=y0(i);let t="THREE."+i.shift();if(_o)_o("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=y0(i);let t="THREE."+i.shift();if(_o)_o("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bi(...i){let t=i.join(" ");t in ag||(ag[t]=!0,le(...i))}function _0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function cl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Oy(i,t){return(i%t+t)%t}function od(i,t,e){return(1-e)*i+e*t}function Xu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function df(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function By(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ky(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function zy(){let i={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Oe&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?Ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ta]:{primaries:t,whitePoint:n,transfer:Ea,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:cg,fromXYZ:ug,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}function Nr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function cd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}function pd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Md(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ss.fromArray(i,s);let l=r.x*Math.abs(Ss.x)+r.y*Math.abs(Ss.y)+r.z*Math.abs(Ss.z),c=t.dot(Ss),u=e.dot(Ss),p=n.dot(Ss);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function i_(i,t,e,n,r,s,o,l){let c;if(t.side===Un?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===gr,l),c===null)return null;mc.copy(l),mc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(mc);return u<e.near||u>e.far?null:{distance:u,point:mc.clone(),object:i}}function gc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,lc),i.getVertexAttribute("position",c,cc),i.getVertexAttribute("position",u,uc);let p=i_(i,t,e,n,lc,cc,uc,wg);if(p){let m=new rt;Ca.getBarycoord(wg,lc,cc,uc,m),r&&(i.getVertexAttribute("uv",l,hc),i.getVertexAttribute("uv",c,dc),i.getVertexAttribute("uv",u,fc),p.uv=new he().addScaledVector(hc,m.x).addScaledVector(dc,m.y).addScaledVector(fc,m.z)),s&&(i.getVertexAttribute("uv1",l,hc),i.getVertexAttribute("uv1",c,dc),i.getVertexAttribute("uv1",u,fc),p.uv1=new he().addScaledVector(hc,m.x).addScaledVector(dc,m.y).addScaledVector(fc,m.z)),o&&(i.getVertexAttribute("normal",l,bg),i.getVertexAttribute("normal",c,Mg),i.getVertexAttribute("normal",u,Sg),p.normal=new rt().addScaledVector(bg,m.x).addScaledVector(Mg,m.y).addScaledVector(Sg,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new rt,materialIndex:0};Ca.getNormal(lc,cc,uc,f.normal),p.face=f,p.barycoord=m}return p}function o_(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=M0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=h_(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let p=l,m=c;for(let f=e;f<r;f+=e){let g=i[f],_=i[f+1];g<l&&(l=g),_<c&&(c=_),g>p&&(p=g),_>m&&(m=_)}u=Math.max(p-l,m-c),u=u!==0?32767/u:0}return ka(s,o,e,l,c,u,0),o}function M0(i,t,e,n,r){let s;if(r===M_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Rg(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Rg(o/n|0,i[o],i[o+1],s);return s&&Mo(s,s.next)&&(Ha(s),s=s.next),s}function As(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mo(e,e.next)||nn(e.prev,e,e.next)===0)){if(Ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ka(i,t,e,n,r,s,o){if(!i)return;!o&&s&&g_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?l_(i,n,r,s):a_(i)){t.push(c.i,i.i,u.i),Ha(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=c_(As(i),t),ka(i,t,e,n,r,s,2)):o===2&&u_(i,t,e,n,r,s):ka(As(i),t,e,n,r,s,1);break}}}function a_(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,p=Math.min(r,s,o),m=Math.min(l,c,u),f=Math.max(r,s,o),g=Math.max(l,c,u),_=n.next;for(;_!==t;){if(_.x>=p&&_.x<=f&&_.y>=m&&_.y<=g&&Sa(r,l,s,c,o,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function l_(i,t,e,n){let r=i.prev,s=i,o=i.next;if(nn(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,p=r.y,m=s.y,f=o.y,g=Math.min(l,c,u),_=Math.min(p,m,f),R=Math.max(l,c,u),x=Math.max(p,m,f),y=Dd(g,_,t,e,n),I=Dd(R,x,t,e,n),E=i.prevZ,w=i.nextZ;for(;E&&E.z>=y&&w&&w.z<=I;){if(E.x>=g&&E.x<=R&&E.y>=_&&E.y<=x&&E!==r&&E!==o&&Sa(l,p,c,m,u,f,E.x,E.y)&&nn(E.prev,E,E.next)>=0||(E=E.prevZ,w.x>=g&&w.x<=R&&w.y>=_&&w.y<=x&&w!==r&&w!==o&&Sa(l,p,c,m,u,f,w.x,w.y)&&nn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;E&&E.z>=y;){if(E.x>=g&&E.x<=R&&E.y>=_&&E.y<=x&&E!==r&&E!==o&&Sa(l,p,c,m,u,f,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;w&&w.z<=I;){if(w.x>=g&&w.x<=R&&w.y>=_&&w.y<=x&&w!==r&&w!==o&&Sa(l,p,c,m,u,f,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function c_(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Mo(n,r)&&w0(n,e,e.next,r)&&za(n,r)&&za(r,n)&&(t.push(n.i,e.i,r.i),Ha(e),Ha(e.next),e=i=r),e=e.next}while(e!==i);return As(e)}function u_(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&__(o,l)){let c=T0(o,l);o=As(o,o.next),c=As(c,c.next),ka(o,t,e,n,r,s,0),ka(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function h_(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=M0(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(y_(u))}r.sort(d_);for(let s=0;s<r.length;s++)e=f_(r[s],e);return e}function d_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function f_(i,t){let e=p_(i,t);if(!e)return t;let n=T0(e,i);return As(n,n.next),As(e,e.next)}function p_(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Mo(i,e))return e;do{if(Mo(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,p=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&S0(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);za(e,i)&&(m<p||m===p&&(e.x>o.x||e.x===o.x&&m_(o,e)))&&(o=e,p=m)}e=e.next}while(e!==l);return o}function m_(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function g_(i,t,e,n){let r=i;do r.z===0&&(r.z=Dd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,x_(r)}function x_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Dd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function y_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function S0(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function Sa(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&S0(i,t,e,n,r,s,o,l)}function __(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v_(i,t)&&(za(i,t)&&za(t,i)&&b_(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Mo(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mo(i,t){return i.x===t.x&&i.y===t.y}function w0(i,t,e,n){let r=vc(nn(i,t,e)),s=vc(nn(i,t,n)),o=vc(nn(e,n,i)),l=vc(nn(e,n,t));return!!(r!==s&&o!==l||r===0&&_c(i,e,t)||s===0&&_c(i,n,t)||o===0&&_c(e,i,n)||l===0&&_c(e,t,n))}function _c(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vc(i){return i>0?1:i<0?-1:0}function v_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&w0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function za(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function b_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function T0(i,t){let e=Nd(i.i,i.x,i.y),n=Nd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Rg(i,t,e,n){let r=Nd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function Cg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ig(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Pg(r))r.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Pg(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let r in n)t[r]=n[r]}return t}function Pg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function S_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ff(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function uo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function A0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function E_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function A_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=A0(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=E_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Lg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Ng(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function gf(i,t,e,n){let r=F_(n);switch(e){case sf:return i*t;case hu:return i*t/r.components*r.byteLength;case du:return i*t/r.components*r.byteLength;case ls:return i*t*2/r.components*r.byteLength;case fu:return i*t*2/r.components*r.byteLength;case of:return i*t*3/r.components*r.byteLength;case Xi:return i*t*4/r.components*r.byteLength;case pu:return i*t*4/r.components*r.byteLength;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gu:case yu:return Math.max(i,16)*Math.max(t,8)/4;case mu:case xu:return Math.max(i,8)*Math.max(t,8)/2;case _u:case vu:case Mu:case Su:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bu:case ol:case wu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Au:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Du:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ou:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ku:case zu:case Hu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vu:case Gu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case Wu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F_(i){switch(i){case ti:case tf:return{byteLength:1,components:1};case Co:case ef:case Wi:return{byteLength:2,components:1};case cu:case uu:return{byteLength:2,components:4};case Gi:case lu:case ui:return{byteLength:4,components:1};case nf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var kg,zd,zg,Qa,su,Ao,gr,Un,ci,Cs,Ro,Hd,Vd,Gd,Hg,Is,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Wd,Xd,Jg,Kg,Qg,jg,t0,e0,n0,i0,r0,Rc,Cc,Ic,go,Pc,Lc,Dc,Nc,ou,s0,o0,xr,qd,Yd,$d,ja,Zd,Jd,Kd,Qd,Br,as,tl,el,Vi,lr,Uc,rn,au,jd,Zn,a0,Ps,ti,tf,ef,Co,lu,Gi,ui,Wi,cu,uu,Ls,nf,rf,sf,of,Xi,cr,yr,hu,du,ls,fu,pu,nl,il,rl,sl,mu,gu,xu,yu,_u,vu,bu,Mu,Su,ol,wu,Tu,Eu,Au,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Vu,Gu,al,Wu,wa,Fc,Tc,Cd,Id,Pd,Ld,l0,ll,c0,qi,Dn,Ta,Ea,Oe,Ec,u0,h0,d0,f0,af,p0,m0,lf,cf,g0,uf,vi,xo,Uy,ag,_o,v0,ur,kn,sd,Oc,xf,he,hr,yf,rt,ad,lg,_f,de,ld,cg,ug,Ee,js,Bc,Hy,vo,Vy,ud,Vn,vf,Xe,kc,ai,Aa,zc,ru,We,to,Fi,Gy,Wy,Kr,Kl,si,hg,dg,dr,Ra,Xy,fg,eo,Cr,Ql,xa,qy,Yy,pg,mg,gg,xg,$y,no,hd,dd,fd,Gn,jn,Zy,bo,b0,Oi,bs,se,zn,Es,Bi,Ir,md,Pr,io,ro,yg,gd,xd,yd,_d,vd,bd,Ca,fr,Lr,ki,jl,so,oo,ao,Qr,jr,Ms,ya,tc,ec,Ss,Jy,mn,nc,Ky,Hi,Ia,Pa,Nn,Qy,_a,Sd,es,jy,_i,wd,lo,oi,va,or,ic,rc,pr,Td,t_,e_,zi,n_,Ur,Dr,Ed,sc,oc,Hc,Vc,_g,ws,ac,vg,lc,cc,uc,bg,Mg,Sg,hc,dc,fc,Ad,pc,wg,mc,an,La,Da,co,Tg,xc,Eg,r_,ba,Ma,Na,Ts,s_,yc,ns,Ag,Gc,Ua,Fa,Fr,Oa,Ba,is,Ud,Va,Ga,E0,w_,T_,mr,Wc,Or,Wa,Xa,Xc,qc,rs,Yc,$c,Zc,Jc,li,ss,Kc,Qc,jc,qa,os,tu,Ac,eu,R0,So,ho,nu,Ya,wo,$a,Rd,Ug,Fg,Za,Mc,Sc,ar,Ja,ts,Og,Bg,Hn,Fd,Rs,Ka,Od,To,fo,po,Eo,iu,pf,R_,mf,C_,I_,P_,L_,D_,N_,U_,wc,Bd,Ze,e1,bf,kd,Mf=Zr(()=>{kg=0,zd=1,zg=2,Qa=1,su=2,Ao=3,gr=0,Un=1,ci=2,Cs=0,Ro=1,Hd=2,Vd=3,Gd=4,Hg=5,Is=100,Vg=101,Gg=102,Wg=103,Xg=104,qg=200,Yg=201,$g=202,Zg=203,Wd=204,Xd=205,Jg=206,Kg=207,Qg=208,jg=209,t0=210,e0=211,n0=212,i0=213,r0=214,Rc=0,Cc=1,Ic=2,go=3,Pc=4,Lc=5,Dc=6,Nc=7,ou=0,s0=1,o0=2,xr=0,qd=1,Yd=2,$d=3,ja=4,Zd=5,Jd=6,Kd=7,Qd=300,Br=301,as=302,tl=303,el=304,Vi=1e3,lr=1001,Uc=1002,rn=1003,au=1004,jd=1005,Zn=1006,a0=1007,Ps=1008,ti=1009,tf=1010,ef=1011,Co=1012,lu=1013,Gi=1014,ui=1015,Wi=1016,cu=1017,uu=1018,Ls=1020,nf=35902,rf=35899,sf=1021,of=1022,Xi=1023,cr=1026,yr=1027,hu=1028,du=1029,ls=1030,fu=1031,pu=1033,nl=33776,il=33777,rl=33778,sl=33779,mu=35840,gu=35841,xu=35842,yu=35843,_u=36196,vu=37492,bu=37496,Mu=37488,Su=37489,ol=37490,wu=37491,Tu=37808,Eu=37809,Au=37810,Ru=37811,Cu=37812,Iu=37813,Pu=37814,Lu=37815,Du=37816,Nu=37817,Uu=37818,Fu=37819,Ou=37820,Bu=37821,ku=36492,zu=36494,Hu=36495,Vu=36283,Gu=36284,al=36285,Wu=36286,wa=2300,Fc=2301,Tc=2302,Cd=2303,Id=2400,Pd=2401,Ld=2402,l0=3200,ll=0,c0=1,qi="",Dn="srgb",Ta="srgb-linear",Ea="linear",Oe="srgb",Ec=7680,u0=519,h0=512,d0=513,f0=514,af=515,p0=516,m0=517,lf=518,cf=519,g0=35044,uf="300 es",vi=2e3,xo=2001;Uy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uy.Float16Array=Float16Array);ag={},_o=null;v0={[Rc]:Rc,[Ic]:Dc,[Pc]:Pc,[go]:Lc,[Cc]:Cc,[Dc]:Ic,[Nc]:Nc,[Lc]:go},ur=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=Math.PI/180,Oc=180/Math.PI;xf=class xf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xf.prototype.isVector2=!0;he=xf,hr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],p=n[r+2],m=n[r+3],f=s[o+0],g=s[o+1],_=s[o+2],R=s[o+3];if(m!==R||c!==f||u!==g||p!==_){let x=c*f+u*g+p*_+m*R;x<0&&(f=-f,g=-g,_=-_,R=-R,x=-x);let y=1-l;if(x<.9995){let I=Math.acos(x),E=Math.sin(I);y=Math.sin(y*I)/E,l=Math.sin(l*I)/E,c=c*y+f*l,u=u*y+g*l,p=p*y+_*l,m=m*y+R*l}else{c=c*y+f*l,u=u*y+g*l,p=p*y+_*l,m=m*y+R*l;let I=1/Math.sqrt(c*c+u*u+p*p+m*m);c*=I,u*=I,p*=I,m*=I}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],m=s[o],f=s[o+1],g=s[o+2],_=s[o+3];return t[e]=l*_+p*m+c*g-u*f,t[e+1]=c*_+p*f+u*m-l*g,t[e+2]=u*_+p*g+l*f-c*m,t[e+3]=p*_-l*m-c*f-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),m=l(s/2),f=c(n/2),g=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*p*m+u*g*_,this._y=u*g*m-f*p*_,this._z=u*p*_+f*g*m,this._w=u*p*m-f*g*_;break;case"YXZ":this._x=f*p*m+u*g*_,this._y=u*g*m-f*p*_,this._z=u*p*_-f*g*m,this._w=u*p*m+f*g*_;break;case"ZXY":this._x=f*p*m-u*g*_,this._y=u*g*m+f*p*_,this._z=u*p*_+f*g*m,this._w=u*p*m-f*g*_;break;case"ZYX":this._x=f*p*m-u*g*_,this._y=u*g*m+f*p*_,this._z=u*p*_-f*g*m,this._w=u*p*m+f*g*_;break;case"YZX":this._x=f*p*m+u*g*_,this._y=u*g*m+f*p*_,this._z=u*p*_-f*g*m,this._w=u*p*m-f*g*_;break;case"XZY":this._x=f*p*m-u*g*_,this._y=u*g*m-f*p*_,this._z=u*p*_+f*g*m,this._w=u*p*m+f*g*_;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],p=e[6],m=e[10],f=n+l+m;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(p-c)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(p-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+p)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(c+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+o*l+r*u-s*c,this._y=r*p+o*c+s*l-n*u,this._z=s*p+o*u+n*c-r*l,this._w=o*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yf=class yf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),p=2*(l*e-s*r),m=2*(s*n-o*e);return this.x=e+c*u+o*m-l*p,this.y=n+c*p+l*u-s*m,this.z=r+c*m+s*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ad.copy(this).projectOnVector(t),this.sub(ad)}reflect(t){return this.sub(ad.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yf.prototype.isVector3=!0;rt=yf,ad=new rt,lg=new hr,_f=class _f{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],p=n[4],m=n[7],f=n[2],g=n[5],_=n[8],R=r[0],x=r[3],y=r[6],I=r[1],E=r[4],w=r[7],P=r[2],A=r[5],h=r[8];return s[0]=o*R+l*I+c*P,s[3]=o*x+l*E+c*A,s[6]=o*y+l*w+c*h,s[1]=u*R+p*I+m*P,s[4]=u*x+p*E+m*A,s[7]=u*y+p*w+m*h,s[2]=f*R+g*I+_*P,s[5]=f*x+g*E+_*A,s[8]=f*y+g*w+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*o*p-e*l*u-n*s*p+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],m=p*o-l*u,f=l*c-p*s,g=u*s-o*c,_=e*m+n*f+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/_;return t[0]=m*R,t[1]=(r*u-p*n)*R,t[2]=(l*n-r*o)*R,t[3]=f*R,t[4]=(p*e-r*c)*R,t[5]=(r*s-l*e)*R,t[6]=g*R,t[7]=(n*c-u*e)*R,t[8]=(o*e-n*s)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ld.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ld.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ld.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;de=_f,ld=new de,cg=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ug=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=zy();Bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=yo("canvas")),js.width=t.width,js.height=t.height;let r=js.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Nr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nr(e[n]/255)*255):e[n]=Nr(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hy=0,vo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=cl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(cd(r[o].image)):s.push(cd(r[o]))}else s=cd(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Vy=0,ud=new rt,Vn=class i extends ur{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=lr,r=lr,s=Zn,o=Ps,l=Xi,c=ti,u=i.DEFAULT_ANISOTROPY,p=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=cl(),this.name="",this.source=new vo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ud).x}get height(){return this.source.getSize(ud).y}get depth(){return this.source.getSize(ud).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case lr:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case lr:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Qd;Vn.DEFAULT_ANISOTROPY=1;vf=class vf{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],m=c[8],f=c[1],g=c[5],_=c[9],R=c[2],x=c[6],y=c[10];if(Math.abs(p-f)<.01&&Math.abs(m-R)<.01&&Math.abs(_-x)<.01){if(Math.abs(p+f)<.1&&Math.abs(m+R)<.1&&Math.abs(_+x)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(u+1)/2,w=(g+1)/2,P=(y+1)/2,A=(p+f)/4,h=(m+R)/4,C=(_+x)/4;return E>w&&E>P?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=A/n,s=h/n):w>P?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=A/r,s=C/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=h/s,r=C/s),this.set(n,r,s,e),this}let I=Math.sqrt((x-_)*(x-_)+(m-R)*(m-R)+(f-p)*(f-p));return Math.abs(I)<.001&&(I=1),this.x=(x-_)/I,this.y=(m-R)/I,this.z=(f-p)/I,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vf.prototype.isVector4=!0;Xe=vf,kc=class extends ur{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new vo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},zc=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ru=class ru{constructor(t,e,n,r,s,o,l,c,u,p,m,f,g,_,R,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,p,m,f,g,_,R,x)}set(t,e,n,r,s,o,l,c,u,p,m,f,g,_,R,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=p,y[10]=m,y[14]=f,y[3]=g,y[7]=_,y[11]=R,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ru().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/to.setFromMatrixColumn(t,0).length(),s=1/to.setFromMatrixColumn(t,1).length(),o=1/to.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let f=o*p,g=o*m,_=l*p,R=l*m;e[0]=c*p,e[4]=-c*m,e[8]=u,e[1]=g+_*u,e[5]=f-R*u,e[9]=-l*c,e[2]=R-f*u,e[6]=_+g*u,e[10]=o*c}else if(t.order==="YXZ"){let f=c*p,g=c*m,_=u*p,R=u*m;e[0]=f+R*l,e[4]=_*l-g,e[8]=o*u,e[1]=o*m,e[5]=o*p,e[9]=-l,e[2]=g*l-_,e[6]=R+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*p,g=c*m,_=u*p,R=u*m;e[0]=f-R*l,e[4]=-o*m,e[8]=_+g*l,e[1]=g+_*l,e[5]=o*p,e[9]=R-f*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*p,g=o*m,_=l*p,R=l*m;e[0]=c*p,e[4]=_*u-g,e[8]=f*u+R,e[1]=c*m,e[5]=R*u+f,e[9]=g*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,g=o*u,_=l*c,R=l*u;e[0]=c*p,e[4]=R-f*m,e[8]=_*m+g,e[1]=m,e[5]=o*p,e[9]=-l*p,e[2]=-u*p,e[6]=g*m+_,e[10]=f-R*m}else if(t.order==="XZY"){let f=o*c,g=o*u,_=l*c,R=l*u;e[0]=c*p,e[4]=-m,e[8]=u*p,e[1]=f*m+R,e[5]=o*p,e[9]=g*m-_,e[2]=_*m-g,e[6]=l*p,e[10]=R*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gy,t,Wy)}lookAt(t,e,n){let r=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Kr.crossVectors(n,si),Kr.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Kr.crossVectors(n,si)),Kr.normalize(),Kl.crossVectors(si,Kr),r[0]=Kr.x,r[4]=Kl.x,r[8]=si.x,r[1]=Kr.y,r[5]=Kl.y,r[9]=si.y,r[2]=Kr.z,r[6]=Kl.z,r[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],p=n[1],m=n[5],f=n[9],g=n[13],_=n[2],R=n[6],x=n[10],y=n[14],I=n[3],E=n[7],w=n[11],P=n[15],A=r[0],h=r[4],C=r[8],z=r[12],N=r[1],V=r[5],Z=r[9],b=r[13],W=r[2],it=r[6],J=r[10],$=r[14],j=r[3],K=r[7],ut=r[11],vt=r[15];return s[0]=o*A+l*N+c*W+u*j,s[4]=o*h+l*V+c*it+u*K,s[8]=o*C+l*Z+c*J+u*ut,s[12]=o*z+l*b+c*$+u*vt,s[1]=p*A+m*N+f*W+g*j,s[5]=p*h+m*V+f*it+g*K,s[9]=p*C+m*Z+f*J+g*ut,s[13]=p*z+m*b+f*$+g*vt,s[2]=_*A+R*N+x*W+y*j,s[6]=_*h+R*V+x*it+y*K,s[10]=_*C+R*Z+x*J+y*ut,s[14]=_*z+R*b+x*$+y*vt,s[3]=I*A+E*N+w*W+P*j,s[7]=I*h+E*V+w*it+P*K,s[11]=I*C+E*Z+w*J+P*ut,s[15]=I*z+E*b+w*$+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],p=t[2],m=t[6],f=t[10],g=t[14],_=t[3],R=t[7],x=t[11],y=t[15],I=c*g-u*f,E=l*g-u*m,w=l*f-c*m,P=o*g-u*p,A=o*f-c*p,h=o*m-l*p;return e*(R*I-x*E+y*w)-n*(_*I-x*P+y*A)+r*(_*E-R*P+y*h)-s*(_*w-R*A+x*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(o*p-l*u)-n*(s*p-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],m=t[9],f=t[10],g=t[11],_=t[12],R=t[13],x=t[14],y=t[15],I=e*l-n*o,E=e*c-r*o,w=e*u-s*o,P=n*c-r*l,A=n*u-s*l,h=r*u-s*c,C=p*R-m*_,z=p*x-f*_,N=p*y-g*_,V=m*x-f*R,Z=m*y-g*R,b=f*y-g*x,W=I*b-E*Z+w*V+P*N-A*z+h*C;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/W;return t[0]=(l*b-c*Z+u*V)*it,t[1]=(r*Z-n*b-s*V)*it,t[2]=(R*h-x*A+y*P)*it,t[3]=(f*A-m*h-g*P)*it,t[4]=(c*N-o*b-u*z)*it,t[5]=(e*b-r*N+s*z)*it,t[6]=(x*w-_*h-y*E)*it,t[7]=(p*h-f*w+g*E)*it,t[8]=(o*Z-l*N+u*C)*it,t[9]=(n*N-e*Z-s*C)*it,t[10]=(_*A-R*w+y*I)*it,t[11]=(m*w-p*A-g*I)*it,t[12]=(l*z-o*V-c*C)*it,t[13]=(e*V-n*z+r*C)*it,t[14]=(R*E-_*P-x*I)*it,t[15]=(p*P-m*E+f*I)*it,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,p=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*o,0,u*c-r*l,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,p=o+o,m=l+l,f=s*u,g=s*p,_=s*m,R=o*p,x=o*m,y=l*m,I=c*u,E=c*p,w=c*m,P=n.x,A=n.y,h=n.z;return r[0]=(1-(R+y))*P,r[1]=(g+w)*P,r[2]=(_-E)*P,r[3]=0,r[4]=(g-w)*A,r[5]=(1-(f+y))*A,r[6]=(x+I)*A,r[7]=0,r[8]=(_+E)*h,r[9]=(x-I)*h,r[10]=(1-(f+R))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=to.set(r[0],r[1],r[2]).length(),l=to.set(r[4],r[5],r[6]).length(),c=to.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);let u=1/o,p=1/l,m=1/c;return Fi.elements[0]*=u,Fi.elements[1]*=u,Fi.elements[2]*=u,Fi.elements[4]*=p,Fi.elements[5]*=p,Fi.elements[6]*=p,Fi.elements[8]*=m,Fi.elements[9]*=m,Fi.elements[10]*=m,e.setFromRotationMatrix(Fi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=vi,c=!1){let u=this.elements,p=2*s/(e-t),m=2*s/(n-r),f=(e+t)/(e-t),g=(n+r)/(n-r),_,R;if(c)_=s/(o-s),R=o*s/(o-s);else if(l===vi)_=-(o+s)/(o-s),R=-2*o*s/(o-s);else if(l===xo)_=-o/(o-s),R=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=R,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=vi,c=!1){let u=this.elements,p=2/(e-t),m=2/(n-r),f=-(e+t)/(e-t),g=-(n+r)/(n-r),_,R;if(c)_=1/(o-s),R=o/(o-s);else if(l===vi)_=-2/(o-s),R=-(o+s)/(o-s);else if(l===xo)_=-1/(o-s),R=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=R,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ru.prototype.isMatrix4=!0;We=ru,to=new rt,Fi=new We,Gy=new rt(0,0,0),Wy=new rt(1,1,1),Kr=new rt,Kl=new rt,si=new rt,hg=new We,dg=new hr,dr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],p=r[9],m=r[2],f=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,g),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dg.setFromEuler(this),this.setFromQuaternion(dg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";Ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xy=0,fg=new rt,eo=new hr,Cr=new We,Ql=new rt,xa=new rt,qy=new rt,Yy=new hr,pg=new rt(1,0,0),mg=new rt(0,1,0),gg=new rt(0,0,1),xg={type:"added"},$y={type:"removed"},no={type:"childadded",child:null},hd={type:"childremoved",child:null},dd=!0,fd=!0,Gn=class i extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new dr,n=new hr,r=new rt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new We},normalMatrix:{value:new de}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dd,this.matrixWorldAutoUpdate=fd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(pg,t)}rotateY(t){return this.rotateOnAxis(mg,t)}rotateZ(t){return this.rotateOnAxis(gg,t)}translateOnAxis(t,e){return fg.copy(t).applyQuaternion(this.quaternion),this.position.add(fg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pg,t)}translateY(t){return this.translateOnAxis(mg,t)}translateZ(t){return this.translateOnAxis(gg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ql.copy(t):Ql.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(xa,Ql,this.up):Cr.lookAt(Ql,xa,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(Cr),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xg),no.child=t,this.dispatchEvent(no),no.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($y),hd.child=t,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xg),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,qy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,Yy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),p=o(t.images),m=o(t.shapes),f=o(t.skeletons),g=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fd=t}};Gn.DEFAULT_UP=new rt(0,1,0);jn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zy={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let R of t.hand.values()){let x=e.getJointPose(R,n),y=this._getHandJoint(u,R);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let p=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=p.position.distanceTo(m.position),g=.02,_=.005;u.inputState.pinching&&f>g+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=g-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Zy)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},bs={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ee.workingColorSpace){if(t=Oy(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=pd(o,s,t+1/3),this.g=pd(o,s,t),this.b=pd(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=b0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Ee.workingToColorSpace(zn.copy(this),t),Math.round(we(zn.r*255,0,255))*65536+Math.round(we(zn.g*255,0,255))*256+Math.round(we(zn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(zn.copy(this),e);let n=zn.r,r=zn.g,s=zn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+o)/2;if(l===o)c=0,u=0;else{let m=o-l;switch(u=p<=.5?m/(o+l):m/(2-o-l),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Dn){Ee.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,r=zn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(bs),Oi.s===0&&(Oi.h=bs.h),bs.s===0&&(bs.h=Oi.h);let n=od(Oi.h,bs.h,e),r=od(Oi.s,bs.s,e),s=od(Oi.l,bs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new se;se.NAMES=b0;Es=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new rt,Ir=new rt,md=new rt,Pr=new rt,io=new rt,ro=new rt,yg=new rt,gd=new rt,xd=new rt,yd=new rt,_d=new Xe,vd=new Xe,bd=new Xe,Ca=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Bi.subVectors(t,e),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Bi.subVectors(r,e),Ir.subVectors(n,e),md.subVectors(t,e);let o=Bi.dot(Bi),l=Bi.dot(Ir),c=Bi.dot(md),u=Ir.dot(Ir),p=Ir.dot(md),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;let f=1/m,g=(u*c-l*p)*f,_=(o*p-l*c)*f;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pr.x),c.addScaledVector(o,Pr.y),c.addScaledVector(l,Pr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return _d.setScalar(0),vd.setScalar(0),bd.setScalar(0),_d.fromBufferAttribute(t,e),vd.fromBufferAttribute(t,n),bd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(_d,s.x),o.addScaledVector(vd,s.y),o.addScaledVector(bd,s.z),o}static isFrontFacing(t,e,n,r){return Bi.subVectors(n,e),Ir.subVectors(t,e),Bi.cross(Ir).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),Ir.subVectors(this.a,this.b),Bi.cross(Ir).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;io.subVectors(r,n),ro.subVectors(s,n),gd.subVectors(t,n);let c=io.dot(gd),u=ro.dot(gd);if(c<=0&&u<=0)return e.copy(n);xd.subVectors(t,r);let p=io.dot(xd),m=ro.dot(xd);if(p>=0&&m<=p)return e.copy(r);let f=c*m-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return o=c/(c-p),e.copy(n).addScaledVector(io,o);yd.subVectors(t,s);let g=io.dot(yd),_=ro.dot(yd);if(_>=0&&g<=_)return e.copy(s);let R=g*u-c*_;if(R<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(ro,l);let x=p*_-g*m;if(x<=0&&m-p>=0&&g-_>=0)return yg.subVectors(s,r),l=(m-p)/(m-p+(g-_)),e.copy(r).addScaledVector(yg,l);let y=1/(x+R+f);return o=R*y,l=f*y,e.copy(n).addScaledVector(io,o).addScaledVector(ro,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fr=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ya),tc.subVectors(this.max,ya),so.subVectors(t.a,ya),oo.subVectors(t.b,ya),ao.subVectors(t.c,ya),!Md(Jy,so,oo,ao,tc)))return!1;Qr.subVectors(oo,so),jr.subVectors(ao,oo),Ms.subVectors(so,ao);let e=[0,-Qr.z,Qr.y,0,-jr.z,jr.y,0,-Ms.z,Ms.y,Qr.z,0,-Qr.x,jr.z,0,-jr.x,Ms.z,0,-Ms.x,-Qr.y,Qr.x,0,-jr.y,jr.x,0,-Ms.y,Ms.x,0];return Md(e,so,oo,ao,tc)?(ec.crossVectors(Qr,jr),e=[ec.x,ec.y,ec.z],Md(e,so,oo,ao,tc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Lr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Lr=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ki=new rt,jl=new fr,so=new rt,oo=new rt,ao=new rt,Qr=new rt,jr=new rt,Ms=new rt,ya=new rt,tc=new rt,ec=new rt,Ss=new rt,Jy=[1,0,0,0,1,0,0,0,1];mn=new rt,nc=new he,Ky=0,Hi=class extends ur{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ky++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=g0,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?df(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):By(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ky(t,this.array)}},Ia=class extends Hi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Pa=class extends Hi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Nn=class extends Hi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qy=new fr,_a=new rt,Sd=new rt,es=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(_a,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(Sd)),this.expandByPoint(_a.copy(t.center).sub(Sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jy=0,_i=new We,wd=new Gn,lo=new rt,oi=new fr,va=new fr,or=new rt,ic=new rt,rc=new rt,pr=class i extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ny(t)?Pa:Ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new de().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return wd.lookAt(t),wd.updateMatrix(),this.applyMatrix4(wd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nn(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(ic.addVectors(this.boundingBox.min,oi.min),rc.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(ic),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];va.setFromBufferAttribute(l),this.morphTargetsRelative?(ic.addVectors(oi.min,va.min),rc.addVectors(oi.max,va.max),oi.expandByPoint(ic),oi.expandByPoint(rc)):(oi.expandByPoint(va.min),oi.expandByPoint(va.max))}oi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)or.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(or));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)or.fromBufferAttribute(l,u),c&&(lo.fromBufferAttribute(t,u),or.add(lo)),r=Math.max(r,n.distanceToSquared(or))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let z=0;z<n.count;z++)l[z]=new rt,c[z]=new rt;let p=new rt,m=new rt,f=new rt,g=new he,_=new he,R=new he,x=new rt,y=new rt;function I(z,N,V){u[z]=u[N]=u[V]=1,p.fromBufferAttribute(n,z),m.fromBufferAttribute(n,N),f.fromBufferAttribute(n,V),g.fromBufferAttribute(s,z),_.fromBufferAttribute(s,N),R.fromBufferAttribute(s,V),m.sub(p),f.sub(p),_.sub(g),R.sub(g);let Z=1/(_.x*R.y-R.x*_.y);isFinite(Z)&&(x.copy(m).multiplyScalar(R.y).addScaledVector(f,-_.y).multiplyScalar(Z),y.copy(f).multiplyScalar(_.x).addScaledVector(m,-R.x).multiplyScalar(Z),l[z].add(x),l[N].add(x),l[V].add(x),c[z].add(y),c[N].add(y),c[V].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let z=0,N=E.length;z<N;++z){let V=E[z],Z=V.start,b=V.count;for(let W=Z,it=Math.min(t.count,Z+b);W<it;W+=3)I(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let w=new rt,P=new rt,A=new rt,h=new rt;function C(z){A.fromBufferAttribute(r,z),h.copy(A);let N=l[z];w.copy(N),w.sub(A.multiplyScalar(A.dot(N))).normalize(),w.lengthSq()===0&&(Math.abs(h.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(h,w).normalize()),P.crossVectors(h,N);let Z=P.dot(c[z])<0?-1:1;o.setXYZW(z,w.x,w.y,w.z,Z)}for(let z=0,N=n.count;z<N;++z)u[z]&&C(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let r=new rt,s=new rt,o=new rt,l=new rt,c=new rt,u=new rt,p=new rt,m=new rt;if(t)for(let f=0,g=t.count;f<g;f+=3){let _=t.getX(f+0),R=t.getX(f+1),x=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,R),o.fromBufferAttribute(e,x),p.subVectors(o,s),m.subVectors(r,s),p.cross(m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,x),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(R,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let f=0,g=e.count;f<g;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,s),m.subVectors(r,s),p.cross(m),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)or.fromBufferAttribute(t,e),or.normalize(),t.setXYZ(e,or.x,or.y,or.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,m=l.normalized,f=new u.constructor(c.length*p),g=0,_=0;for(let R=0,x=c.length;R<x;R++){l.isInterleavedBufferAttribute?g=c[R]*l.data.stride+l.offset:g=c[R]*p;for(let y=0;y<p;y++)f[_++]=u[g++]}return new Hi(f,p,m)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,m=u.length;p<m;p++){let f=u[p],g=t(f,n);c.push(g)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let m=0,f=u.length;m<f;m++){let g=u[m];p.push(g.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],m=s[u];for(let f=0,g=m.length;f<g;f++)p.push(m[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new rt,t_=new rt,e_=new de,zi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Td.subVectors(n,e).cross(t_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Td),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e_.getNormalMatrix(t),r=this.coplanarPoint(Td).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n_=0,Ur=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=cl(),this.name="",this.type="Material",this.blending=Ro,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ec,this.stencilZFail=Ec,this.stencilZPass=Ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Dr=new rt,Ed=new rt,sc=new rt,oc=new rt,Hc=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dr.copy(this.origin).addScaledVector(this.direction,e),Dr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ed.copy(t).add(e).multiplyScalar(.5),sc.copy(e).sub(t).normalize(),oc.copy(this.origin).sub(Ed);let s=t.distanceTo(e)*.5,o=-this.direction.dot(sc),l=oc.dot(this.direction),c=-oc.dot(sc),u=oc.lengthSq(),p=Math.abs(1-o*o),m,f,g,_;if(p>0)if(m=o*c-l,f=o*l-c,_=s*p,m>=0)if(f>=-_)if(f<=_){let R=1/p;m*=R,f*=R,g=m*(m+o*f+2*l)+f*(o*m+f+2*c)+u}else f=s,m=Math.max(0,-(o*f+l)),g=-m*m+f*(f+2*c)+u;else f=-s,m=Math.max(0,-(o*f+l)),g=-m*m+f*(f+2*c)+u;else f<=-_?(m=Math.max(0,-(-o*s+l)),f=m>0?-s:Math.min(Math.max(-s,-c),s),g=-m*m+f*(f+2*c)+u):f<=_?(m=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+u):(m=Math.max(0,-(o*s+l)),f=m>0?s:Math.min(Math.max(-s,-c),s),g=-m*m+f*(f+2*c)+u);else f=o>0?-s:s,m=Math.max(0,-(o*f+l)),g=-m*m+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Ed).addScaledVector(sc,f),g}intersectSphere(t,e){if(t.radius<0)return null;Dr.subVectors(t.center,this.origin);let n=Dr.dot(this.direction),r=Dr.dot(Dr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(t.min.z-f.z)*m,c=(t.max.z-f.z)*m):(l=(t.max.z-f.z)*m,c=(t.min.z-f.z)*m),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Dr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,m=t.x-o.x,f=t.y-o.y,g=t.z-o.z,_=e.x-o.x,R=e.y-o.y,x=e.z-o.z,y=n.x-o.x,I=n.y-o.y,E=n.z-o.z,w=Math.abs(c),P=Math.abs(u),A=Math.abs(p),h,C,z,N,V,Z,b,W,it,J,$,j;if(w>=P&&w>=A?(z=c,Z=m,it=_,j=y,c>=0?(h=u,C=p,N=f,V=g,b=R,W=x,J=I,$=E):(h=p,C=u,N=g,V=f,b=x,W=R,J=E,$=I)):P>=A?(z=u,Z=f,it=R,j=I,u>=0?(h=p,C=c,N=g,V=m,b=x,W=_,J=E,$=y):(h=c,C=p,N=m,V=g,b=_,W=x,J=y,$=E)):(z=p,Z=g,it=x,j=E,p>=0?(h=c,C=u,N=m,V=f,b=_,W=R,J=y,$=I):(h=u,C=c,N=f,V=m,b=R,W=_,J=I,$=y)),z===0)return null;let K=h/z,ut=C/z,vt=1/z,Pt=N-K*Z,ee=V-ut*Z,lt=b-K*it,at=W-ut*it,Gt=J-K*j,qt=$-ut*j,Dt=Gt*at-qt*lt,ue=Pt*qt-ee*Gt,je=lt*ee-at*Pt;if(r){if(Dt<0||ue<0||je<0)return null}else if((Dt<0||ue<0||je<0)&&(Dt>0||ue>0||je>0))return null;let _t=Dt+ue+je;if(_t===0)return null;let Ne=vt*(Dt*Z+ue*it+je*j);return(_t>0?Ne<0:Ne>0)?null:this.at(Ne/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vc=class extends Ur{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_g=new We,ws=new Hc,ac=new es,vg=new rt,lc=new rt,cc=new rt,uc=new rt,bg=new rt,Mg=new rt,Sg=new rt,hc=new he,dc=new he,fc=new he,Ad=new Xe,pc=new Xe,wg=new rt,mc=new rt,an=class extends Gn{constructor(t=new pr,e=new Vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){pc.setScalar(0);for(let u=0,p=o.length;u<p;u++){let m=c[u];m!==0&&(Ad.fromBufferAttribute(o[u],e),l?pc.addScaledVector(Ad,m):pc.addScaledVector(Ad.sub(n),m))}n.add(pc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ws.copy(t.ray).recast(t.near),!(ac.containsPoint(ws.origin)===!1&&(ws.intersectSphere(ac,vg)===null||ws.origin.distanceToSquared(vg)>(t.far-t.near)**2))&&(_g.copy(s).invert(),ws.copy(t.ray).applyMatrix4(_g),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,f=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,R=f.length;_<R;_++){let x=f[_],y=o[x.materialIndex],I=Math.max(x.start,g.start),E=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,P=E;w<P;w+=3){let A=l.getX(w),h=l.getX(w+1),C=l.getX(w+2);r=gc(this,y,t,n,u,p,m,A,h,C),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),R=Math.min(l.count,g.start+g.count);for(let x=_,y=R;x<y;x+=3){let I=l.getX(x),E=l.getX(x+1),w=l.getX(x+2);r=gc(this,o,t,n,u,p,m,I,E,w),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,R=f.length;_<R;_++){let x=f[_],y=o[x.materialIndex],I=Math.max(x.start,g.start),E=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let w=I,P=E;w<P;w+=3){let A=w,h=w+1,C=w+2;r=gc(this,y,t,n,u,p,m,A,h,C),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),R=Math.min(c.count,g.start+g.count);for(let x=_,y=R;x<y;x+=3){let I=x,E=x+1,w=x+2;r=gc(this,o,t,n,u,p,m,I,E,w),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};La=class extends Vn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=rn,p=rn,m,f){super(null,o,l,c,u,p,r,s,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Da=class extends Hi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},co=new We,Tg=new We,xc=[],Eg=new fr,r_=new We,ba=new an,Ma=new es,Na=class extends an{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Da(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,r_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,co),Eg.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(Eg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,co),Ma.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,co),Tg.multiplyMatrices(n,co),ba.matrixWorld=Tg,ba.raycast(t,xc);for(let o=0,l=xc.length;o<l;o++){let c=xc[o];c.instanceId=s,c.object=this,e.push(c)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Da(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(r*this.count),r,this.count,hu,ui));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new es,s_=new he(.5,.5),yc=new rt,ns=class{constructor(t=new zi,e=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],p=s[4],m=s[5],f=s[6],g=s[7],_=s[8],R=s[9],x=s[10],y=s[11],I=s[12],E=s[13],w=s[14],P=s[15];if(r[0].setComponents(u-o,g-p,y-_,P-I).normalize(),r[1].setComponents(u+o,g+p,y+_,P+I).normalize(),r[2].setComponents(u+l,g+m,y+R,P+E).normalize(),r[3].setComponents(u-l,g-m,y-R,P-E).normalize(),n)r[4].setComponents(c,f,x,w).normalize(),r[5].setComponents(u-c,g-f,y-x,P-w).normalize();else if(r[4].setComponents(u-c,g-f,y-x,P-w).normalize(),e===vi)r[5].setComponents(u+c,g+f,y+x,P+w).normalize();else if(e===xo)r[5].setComponents(c,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=s_.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(yc.x=r.normal.x>0?t.max.x:t.min.x,yc.y=r.normal.y>0?t.max.y:t.min.y,yc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ag=new We,Gc=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Ag.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ns),n[r].setFromProjectionMatrix(Ag,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ns),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ua=class extends Vn{constructor(t=[],e=Br,n,r,s,o,l,c,u,p){super(t,e,n,r,s,o,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Vn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends Vn{constructor(t,e,n=Gi,r,s,o,l=rn,c=rn,u,p=cr,m=1){if(p!==cr&&p!==yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,r,s,o,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends Fr{constructor(t,e=Gi,n=Br,r,s,o=rn,l=rn,c,u=cr){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,n,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ba=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},is=class i extends pr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],p=[],m=[],f=0,g=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Nn(u,3)),this.setAttribute("normal",new Nn(p,3)),this.setAttribute("uv",new Nn(m,2));function _(R,x,y,I,E,w,P,A,h,C,z){let N=w/h,V=P/C,Z=w/2,b=P/2,W=A/2,it=h+1,J=C+1,$=0,j=0,K=new rt;for(let ut=0;ut<J;ut++){let vt=ut*V-b;for(let Pt=0;Pt<it;Pt++){let ee=Pt*N-Z;K[R]=ee*I,K[x]=vt*E,K[y]=W,u.push(K.x,K.y,K.z),K[R]=0,K[x]=0,K[y]=A>0?1:-1,p.push(K.x,K.y,K.z),m.push(Pt/h),m.push(1-ut/C),$+=1}}for(let ut=0;ut<C;ut++)for(let vt=0;vt<h;vt++){let Pt=f+vt+it*ut,ee=f+vt+it*(ut+1),lt=f+(vt+1)+it*(ut+1),at=f+(vt+1)+it*ut;c.push(Pt,ee,at),c.push(ee,lt,at),j+=6}l.addGroup(g,j,z),g+=j,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Ud=class{static triangulate(t,e,n=2){return o_(t,e,n)}},Va=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Cg(t),Ig(n,t);let o=t.length;e.forEach(Cg);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Ig(n,e[c]);let l=Ud.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Ga=class i extends pr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,m=t/l,f=e/c,g=[],_=[],R=[],x=[];for(let y=0;y<p;y++){let I=y*f-o;for(let E=0;E<u;E++){let w=E*m-s;_.push(w,-I,0),R.push(0,0,1),x.push(E/l),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let I=0;I<l;I++){let E=I+u*y,w=I+u*(y+1),P=I+1+u*(y+1),A=I+1+u*y;g.push(E,w,A),g.push(w,P,A)}this.setIndex(g),this.setAttribute("position",new Nn(_,3)),this.setAttribute("normal",new Nn(R,3)),this.setAttribute("uv",new Nn(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};E0={clone:Ds,merge:Wn},w_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,T_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mr=class extends Ur{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w_,this.fragmentShader=T_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=S_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new he().fromArray(r.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new de().fromArray(r.value);break;case"m4":this.uniforms[n].value=new We().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wc=class extends mr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends Ur{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Or{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xa=class extends Ur{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=ou,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xc=class extends Ur{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qc=class extends Ur{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};rs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yc=class extends rs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Pd:s=t,l=2*e-n;break;case Ld:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pd:o=t,c=2*n-e;break;case Ld:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=o*p}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),R=_*_,x=R*_,y=-f*x+2*f*R-f*_,I=(1+f)*x+(-1.5-2*f)*R+(-.5+f)*_+1,E=(-1-g)*x+(1.5+g)*R+.5*_,w=g*x-g*R;for(let P=0;P!==l;++P)s[P]=y*o[p+P]+I*o[u+P]+E*o[c+P]+w*o[m+P];return s}},$c=class extends rs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),m=1-p;for(let f=0;f!==l;++f)s[f]=o[u+f]*m+o[c+f]*p;return s}},Zc=class extends rs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Jc=class extends rs{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,m=this.outTangents;if(!p||!m){let _=(n-e)/(r-e),R=1-_;for(let x=0;x!==l;++x)s[x]=o[u+x]*R+o[c+x]*_;return s}let f=l*2,g=t-1;for(let _=0;_!==l;++_){let R=o[u+_],x=o[c+_],y=g*f+_*2,I=m[y],E=m[y+1],w=t*f+_*2,P=p[w],A=p[w+1],h=A_(n,e,I,P,r);s[_]=A0(h,R,E,A,x)}return s}};li=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),bc(t.settings)&&(n.settings={inTangents:uo(t.settings.inTangents,Array),outTangents:uo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break;case Cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return Cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;bc(this.settings)&&(Lg(this.settings.inTangents,t),Lg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;bc(this.settings)&&(Dg(this.settings.inTangents,t),Dg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){oe("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){oe("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&Fy(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){oe("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Tc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let m=l*n,f=m-n,g=m+n;for(let _=0;_!==n;++_){let R=e[m+_];if(R!==e[f+_]||R!==e[g+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let m=l*n,f=o*n;for(let g=0;g!==n;++g)e[f+g]=e[m+g]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,bc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Fc;ss=class extends li{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=wa;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;Kc=class extends li{constructor(t,e,n,r){super(t,e,n,r)}};Kc.prototype.ValueTypeName="color";Qc=class extends li{constructor(t,e,n,r){super(t,e,n,r)}};Qc.prototype.ValueTypeName="number";jc=class extends rs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)hr.slerpFlat(s,0,o,u-l,o,u,c);return s}},qa=class extends li{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;os=class extends li{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=wa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;tu=class extends li{constructor(t,e,n,r){super(t,e,n,r)}};tu.prototype.ValueTypeName="vector";Ac={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ng(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ng(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};eu=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,l),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,m){return u.push(p,m),this},this.removeHandler=function(p){let m=u.indexOf(p);return m!==-1&&u.splice(m,2),this},this.getHandler=function(p){for(let m=0,f=u.length;m<f;m+=2){let g=u[m],_=u[m+1];if(g.global&&(g.lastIndex=0),g.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},R0=new eu,So=class{constructor(t){this.manager=t!==void 0?t:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";ho=new WeakMap,nu=class extends So{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Ac.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let m=ho.get(o);m===void 0&&(m=[],ho.set(o,m)),m.push({onLoad:e,onError:r})}return o}let l=yo("img");function c(){p(),e&&e(this);let m=ho.get(this)||[];for(let f=0;f<m.length;f++){let g=m[f];g.onLoad&&g.onLoad(this)}ho.delete(this),s.manager.itemEnd(t)}function u(m){p(),r&&r(m),Ac.remove(`image:${t}`);let f=ho.get(this)||[];for(let g=0;g<f.length;g++){let _=f[g];_.onError&&_.onError(m)}ho.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ac.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Ya=class extends So{constructor(t){super(t)}load(t,e,n,r){let s=new Vn,o=new nu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},wo=class extends Gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$a=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rd=new We,Ug=new rt,Fg=new rt,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ug.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ug),Fg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===xo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mc=new rt,Sc=new hr,ar=new rt,Ja=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Mc,Sc,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,ar.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Mc,Sc,ar),ar.x===1&&ar.y===1&&ar.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,Sc,ar.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ts=new rt,Og=new he,Bg=new he,Hn=class extends Ja{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(sd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,Og,Bg),e.subVectors(Bg,Og)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sd*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fd=class extends Za{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends wo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ka=class extends Ja{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Od=class extends Za{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Od}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},fo=-90,po=1,Eo=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Hn(fo,po,t,e);r.layers=this.layers,this.add(r);let s=new Hn(fo,po,t,e);s.layers=this.layers,this.add(s);let o=new Hn(fo,po,t,e);o.layers=this.layers,this.add(o);let l=new Hn(fo,po,t,e);l.layers=this.layers,this.add(l);let c=new Hn(fo,po,t,e);c.layers=this.layers,this.add(c);let u=new Hn(fo,po,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,p]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,f,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},iu=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},pf="\\[\\]\\.:\\/",R_=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",C_="[^"+pf.replace("\\.","")+"]",I_=/((?:WC+[\/:])*)/.source.replace("WC",mf),P_=/(WCOD+)?/.source.replace("WCOD",C_),L_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),D_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),N_=new RegExp("^"+I_+P_+L_+D_+"$"),U_=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],Bd=class{constructor(t,e,n){let r=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(R_,"")}static parseTrackName(t){let e=N_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);U_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(e.objectIndex)||wc.includes(r)||wc.includes(s)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Bd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];e1=new Float32Array(1),bf=class bf{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};bf.prototype.isMatrix2=!0;kd=bf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function J0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function B_(i){let t=new WeakMap;function e(c,u){let p=c.array,m=c.usage,f=p.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,p,m),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let m=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,m);else{f.sort(r);let g=0;for(let _=1;_<f.length;_++){let R=f[g],x=f[_];x.start<=R.start+R.count+1?R.count=Math.max(R.count,x.start+x.count-R.start):(++g,f[g]=x)}f.length=g+1;for(let _=0,R=f.length;_<R;_++){let x=f[_];i.bufferSubData(p,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:o,update:l}}function Zu(i,t,e){return new dl(i,{minFilter:Ps,generateMipmaps:t,type:Wi,colorSpace:Ta,depthBuffer:e})}function Lo(i,t,e){return new mr({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:Un,blending:Cs,depthTest:!1,depthWrite:!1})}function C0(i){return Lo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function I0(i){return Lo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function vM(){return Lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function MM(i,t,e,n,r,s){let o=new se(0),l=r===!0?0:1,c,u,p=null,m=0,f=null,g=new WeakMap,_=null;function R(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let h=A.mapping;(h===Br||h===as||h===tl||h===el)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(P):A=t.get(A)}return A}function x(P){let A=P.background,h=g.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(P,h));let C=P.backgroundBlurriness;if(h.texture!==A||h.version!==A.pmremVersion||h.blurriness!==C){let z=A.image;if(!(z&&(A.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;_===null&&(_=new Tf(i)),h.renderTarget=_.fromTexture(A,C,h.renderTarget),h.texture!==A&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),A.addEventListener("dispose",h.onTextureDispose),h.texture=A),h.version=A.pmremVersion,h.blurriness=C}return h.renderTarget.texture}function y(P){let A=!1,h=R(P);h===null?E(o,l):h&&h.isColor&&(E(h,1),A=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(P,A){let h=R(A);h&&h.isCubeTexture?(u===void 0&&(u=new an(new is(1,1,1),new mr({name:"BackgroundCubeMaterial",uniforms:Ds(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bM.makeRotationFromEuler(A.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(K0),u.material.toneMapped=Ee.getTransfer(h.colorSpace)!==Oe,(p!==h||m!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,m=h.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new an(new Ga(2,2),new mr({name:"BackgroundMaterial",uniforms:Ds(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(h.colorSpace)!==Oe,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||m!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,m=h.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function E(P,A){P.getRGB(qu,ff(i)),e.buffers.color.setClear(qu.r,qu.g,qu.b,A,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(P,A=1){o.set(P),l=A,E(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,E(o,l)},render:y,addToRenderList:I,dispose:w}}function SM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function l(V,Z,b,W,it){let J=!1,$=m(V,W,b,Z);s!==$&&(s=$,u(s.object)),J=g(V,W,b,it),J&&_(V,W,b,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(V,Z,b,W),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function m(V,Z,b,W){let it=W.wireframe===!0,J=n[Z.id];J===void 0&&(J={},n[Z.id]=J);let $=V.isInstancedMesh===!0?V.id:0,j=J[$];j===void 0&&(j={},J[$]=j);let K=j[b.id];K===void 0&&(K={},j[b.id]=K);let ut=K[it];return ut===void 0&&(ut=f(c()),K[it]=ut),ut}function f(V){let Z=[],b=[],W=[];for(let it=0;it<e;it++)Z[it]=0,b[it]=0,W[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:b,attributeDivisors:W,object:V,attributes:{},index:null}}function g(V,Z,b,W){let it=s.attributes,J=Z.attributes,$=0,j=b.getAttributes();for(let K in j)if(j[K].location>=0){let vt=it[K],Pt=J[K];if(Pt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;$++}return s.attributesNum!==$||s.index!==W}function _(V,Z,b,W){let it={},J=Z.attributes,$=0,j=b.getAttributes();for(let K in j)if(j[K].location>=0){let vt=J[K];vt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),it[K]=Pt,$++}s.attributes=it,s.attributesNum=$,s.index=W}function R(){let V=s.newAttributes;for(let Z=0,b=V.length;Z<b;Z++)V[Z]=0}function x(V){y(V,0)}function y(V,Z){let b=s.newAttributes,W=s.enabledAttributes,it=s.attributeDivisors;b[V]=1,W[V]===0&&(i.enableVertexAttribArray(V),W[V]=1),it[V]!==Z&&(i.vertexAttribDivisor(V,Z),it[V]=Z)}function I(){let V=s.newAttributes,Z=s.enabledAttributes;for(let b=0,W=Z.length;b<W;b++)Z[b]!==V[b]&&(i.disableVertexAttribArray(b),Z[b]=0)}function E(V,Z,b,W,it,J,$){$===!0?i.vertexAttribIPointer(V,Z,b,it,J):i.vertexAttribPointer(V,Z,b,W,it,J)}function w(V,Z,b,W){R();let it=W.attributes,J=b.getAttributes(),$=Z.defaultAttributeValues;for(let j in J){let K=J[j];if(K.location>=0){let ut=it[j];if(ut===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){let vt=ut.normalized,Pt=ut.itemSize,ee=t.get(ut);if(ee===void 0)continue;let lt=ee.buffer,at=ee.type,Gt=ee.bytesPerElement,qt=at===i.INT||at===i.UNSIGNED_INT||ut.gpuType===lu;if(ut.isInterleavedBufferAttribute){let Dt=ut.data,ue=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,je=ut.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)y(K.location+_t,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<K.locationSize;_t++)x(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let _t=0;_t<K.locationSize;_t++)E(K.location+_t,Pt/K.locationSize,at,vt,ue*Gt,(je+Pt/K.locationSize*_t)*Gt,qt)}else{if(ut.isInstancedBufferAttribute){for(let Dt=0;Dt<K.locationSize;Dt++)y(K.location+Dt,ut.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)x(K.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Dt=0;Dt<K.locationSize;Dt++)E(K.location+Dt,Pt/K.locationSize,at,vt,Pt*Gt,Pt/K.locationSize*Dt*Gt,qt)}}else if($!==void 0){let vt=$[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}I()}function P(){z();for(let V in n){let Z=n[V];for(let b in Z){let W=Z[b];for(let it in W){let J=W[it];for(let $ in J)p(J[$].object),delete J[$];delete W[it]}}delete n[V]}}function A(V){if(n[V.id]===void 0)return;let Z=n[V.id];for(let b in Z){let W=Z[b];for(let it in W){let J=W[it];for(let $ in J)p(J[$].object),delete J[$];delete W[it]}}delete n[V.id]}function h(V){for(let Z in n){let b=n[Z];for(let W in b){let it=b[W];if(it[V.id]===void 0)continue;let J=it[V.id];for(let $ in J)p(J[$].object),delete J[$];delete it[V.id]}}}function C(V){for(let Z in n){let b=n[Z],W=V.isInstancedMesh===!0?V.id:0,it=b[W];if(it!==void 0){for(let J in it){let $=it[J];for(let j in $)p($[j].object),delete $[j];delete it[J]}delete b[W],Object.keys(b).length===0&&delete n[Z]}}}function z(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:z,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:h,initAttributes:R,enableAttribute:x,disableUnusedAttributes:I}}function wM(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let g=0;g<p;g++)f+=u[g];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function TM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Xi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let C=h===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==ti&&h!==ui&&!C&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(le("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:R,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:I,maxVaryings:E,maxFragmentUniforms:w,maxSamples:P,samples:A}}function EM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new zi,l=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let g=m.length!==0||f||n!==0||r;return r=f,n=m.length,g},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,f){e=p(m,f,0)},this.setState=function(m,f,g){let _=m.clippingPlanes,R=m.clipIntersection,x=m.clipShadows,y=i.get(m);if(!r||_===null||_.length===0||s&&!x)s?p(null):u();else{let I=s?0:n,E=I*4,w=y.clippingState||null;c.value=w,w=p(_,f,E,g);for(let P=0;P!==E;++P)w[P]=e[P];y.clippingState=w,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(m,f,g,_){let R=m!==null?m.length:0,x=null;if(R!==0){if(x=c.value,_!==!0||x===null){let y=g+R*4,I=f.matrixWorldInverse;l.getNormalMatrix(I),(x===null||x.length<y)&&(x=new Float32Array(y));for(let E=0,w=g;E!==R;++E,w+=4)o.copy(m[E]).applyMatrix4(I,l),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,x}}function LM(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Q0}u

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
	`)}function DM(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j0}},`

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
	`)}function NM(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${RM}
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
	`)}function UM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,g=!1){return f==null?null:g?o(f):s(f)}function s(f){if(f&&f.isTexture){let g=f.mapping;if(g===tl||g===el)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let R=new dl(_.height);return R.fromEquirectangularTexture(i,f),t.set(f,R),f.addEventListener("dispose",u),l(R.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,_=g===tl||g===el,R=g===Br||g===as;if(_||R){let x=e.get(f),y=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==y)return n===null&&(n=new Po(i)),x=_?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let I=f.image;return _&&I&&I.height>0||R&&I&&c(I)?(n===null&&(n=new Po(i)),x=_?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",p),x.texture):null}}}return f}function l(f,g){return g===tl?f.mapping=Br:g===el&&(f.mapping=as),f}function c(f){let g=0,_=6;for(let R=0;R<_;R++)f[R]!==void 0&&g++;return g===_}function u(f){let g=f.target;g.removeEventListener("dispose",u);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(f){let g=f.target;g.removeEventListener("dispose",p);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function FM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&bi("WebGLRenderer: "+n+" extension not supported."),r}}}function OM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let R=s.get(_);R&&(t.remove(R),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,R){return r[R.id]!==void 0||(R.addEventListener("dispose",l),r[R.id]=new WeakRef(R),o.register(R,R.id,R),e.memory.geometries++),R}function p(_){let R=_.attributes;for(let x in R)t.update(R[x],i.ARRAY_BUFFER)}function m(_){let R=_.index,x=_.attributes.position,y=0;if(x===void 0)return;let I=R!==null?R.count:x.count-1,E=x.count>=65535?Pa:Ia,w=new E(Math.ceil(I/3)*6,1),P=w.array;if(R!==null){let h=R.array;y=R.version;for(let C=0,z=0;C<I;C+=3){let N=h[C+0],V=h[C+1],Z=h[C+2];P[z++]=N,P[z++]=V,P[z++]=V,P[z++]=Z,P[z++]=Z,P[z++]=N}}else{y=x.version;for(let h=0,C=0;h<I;h+=3){let z=h+0,N=h+1,V=h+2;P[C++]=z,P[C++]=N,P[C++]=N,P[C++]=V,P[C++]=V,P[C++]=z}}w.version=y;let A=s.get(_);A&&t.remove(A),s.set(_,w)}function f(_){let R=s.get(_);if(R){let x=_.index;x!==null&&R.version<x.version&&m(_)}else m(_);return s.get(_)}function g(){for(let _ in r){let R=r[_].deref();R!==void 0&&c(R)}}return{get:u,update:p,getWireframeAttribute:f,dispose:g}}function BM(i,t,e){let n;function r(m){n=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,f){i.drawElements(n,f,s,m*o),e.update(f,n,1)}function u(m,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,m*o,g),e.update(f,n,g))}function p(m,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,m,0,g);let R=0;for(let x=0;x<g;x++)R+=f[x];e.update(R,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function kM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function zM(i,t,e){let n=new WeakMap,r=new Xe;function s(o,l,c){let u=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==m){let z=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,R=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],I=l.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),R===!0&&(E=3);let w=l.attributes.position.count*E,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*P*4*m),h=new Aa(A,w,P,m);h.type=ui,h.needsUpdate=!0;let C=E*4;for(let N=0;N<m;N++){let V=x[N],Z=y[N],b=I[N],W=w*P*4*N;for(let it=0;it<V.count;it++){let J=it*C;g===!0&&(r.fromBufferAttribute(V,it),A[W+J+0]=r.x,A[W+J+1]=r.y,A[W+J+2]=r.z,A[W+J+3]=0),_===!0&&(r.fromBufferAttribute(Z,it),A[W+J+4]=r.x,A[W+J+5]=r.y,A[W+J+6]=r.z,A[W+J+7]=0),R===!0&&(r.fromBufferAttribute(b,it),A[W+J+8]=r.x,A[W+J+9]=r.y,A[W+J+10]=r.z,A[W+J+11]=b.itemSize===4?r.w:1)}}f={count:m,texture:h,size:new he(w,P)},n.set(l,f),l.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let R=0;R<u.length;R++)g+=u[R];let _=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function HM(i,t,e,n,r){let s=new WeakMap;function o(u){let p=r.render.frame,m=u.geometry,f=t.get(u,m);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==p&&(g.update(),s.set(g,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:l}}function GM(i,t,e,n,r,s){let o=new ai(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new pr;p.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Nn([0,2,0,0,2,0],2));let m=new Wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new an(p,m),g=new Ka(-1,1,1,-1,0,1),_=null,R=null,x=!1,y,I=null,E=[],w=!1,P=performance.now();this.setSize=function(A,h){o.setSize(A,h),l!==null&&l.setSize(A,h),c!==null&&c.setSize(A,h);for(let C=0;C<E.length;C++){let z=E[C];z.setSize&&z.setSize(A,h)}},this.setEffects=function(A){E=A,w=E.length>0&&E[0].isRenderPass===!0;let h=o.width,C=o.height;E.length>0&&l===null&&(l=new ai(h,C,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),c=new ai(h,C,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&E.some(N=>N.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&u===null&&(u=new Fr(h,C),s===!0&&(u.format=yr,u.type=Ls)),o.dispose(),o.depthTexture=z?u:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let N=0;N<E.length;N++){let V=E[N];V.setSize&&V.setSize(h,C),z&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(A,h){if(x||A.toneMapping===xr&&E.length===0)return!1;if(I=h,h!==null){let C=h.width,z=h.height;(o.width!==C||o.height!==z)&&this.setSize(C,z)}return w===!1&&A.setRenderTarget(o),y=A.toneMapping,A.toneMapping=xr,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=y,x=!0;let h=performance.now(),C=(h-P)/1e3;P=h;let z=o,N=l;for(let V=0;V<E.length;V++){let Z=E[V];Z.enabled!==!1&&(Z.render(A,N,z,C),Z.needsSwap!==!1&&(z=N,N=N===l?c:l))}if(_!==A.outputColorSpace||R!==A.toneMapping){_=A.outputColorSpace,R=A.toneMapping,m.defines={},Ee.getTransfer(_)===Oe&&(m.defines.SRGB_TRANSFER="");let V=VM[R];V&&(m.defines[V]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=z.texture,A.setRenderTarget(I),A.render(f,g),I=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),m.dispose()}}function Do(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=D0[r];if(s===void 0&&(s=new Float32Array(r),D0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ku(i,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function WM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function XM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function $M(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;O0.set(n),i.uniformMatrix2fv(this.addr,!1,O0),yn(e,n)}}function ZM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;F0.set(n),i.uniformMatrix3fv(this.addr,!1,F0),yn(e,n)}}function JM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;U0.set(n),i.uniformMatrix4fv(this.addr,!1,U0),yn(e,n)}}function KM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function tS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function eS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function iS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function rS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Qu(i){return i.version===0&&(i.compareFunction=cf,i.needsUpdate=!0),i}function sS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Qu(ex):s=tx,e.setTexture2D(t||s,r)}function oS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||rx,r)}function aS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Qu(nx):s=sx,e.setTextureCube(t||s,r)}function lS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ix,r)}function cS(i){switch(i){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return $M;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return QM;case 35668:case 35672:return jM;case 35669:case 35673:return tS;case 5125:return eS;case 36294:return nS;case 36295:return iS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return lS}}function uS(i,t){i.uniform1fv(this.addr,t)}function hS(i,t){let e=Do(t,this.size,2);i.uniform2fv(this.addr,e)}function dS(i,t){let e=Do(t,this.size,3);i.uniform3fv(this.addr,e)}function fS(i,t){let e=Do(t,this.size,4);i.uniform4fv(this.addr,e)}function pS(i,t){let e=Do(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mS(i,t){let e=Do(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gS(i,t){let e=Do(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xS(i,t){i.uniform1iv(this.addr,t)}function yS(i,t){i.uniform2iv(this.addr,t)}function _S(i,t){i.uniform3iv(this.addr,t)}function vS(i,t){i.uniform4iv(this.addr,t)}function bS(i,t){i.uniform1uiv(this.addr,t)}function MS(i,t){i.uniform2uiv(this.addr,t)}function SS(i,t){i.uniform3uiv(this.addr,t)}function wS(i,t){i.uniform4uiv(this.addr,t)}function TS(i,t,e){let n=this.cache,r=t.length,s=Ku(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Qu(ex):o=tx;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function ES(i,t,e){let n=this.cache,r=t.length,s=Ku(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||rx,s[o])}function AS(i,t,e){let n=this.cache,r=t.length,s=Ku(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Qu(nx):o=sx;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function RS(i,t,e){let n=this.cache,r=t.length,s=Ku(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ix,s[o])}function CS(i){switch(i){case 5126:return uS;case 35664:return hS;case 35665:return dS;case 35666:return fS;case 35674:return pS;case 35675:return mS;case 35676:return gS;case 5124:case 35670:return xS;case 35667:case 35671:return yS;case 35668:case 35672:return _S;case 35669:case 35673:return vS;case 5125:return bS;case 36294:return MS;case 36295:return SS;case 36296:return wS;case 35678:case 36198:case 36298:case 36306:case 35682:return TS;case 35679:case 36299:case 36307:return ES;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return RS}}function B0(i,t){i.seq.push(t),i.map[t.id]=t}function IS(i,t,e){let n=i.name,r=n.length;for(Sf.lastIndex=0;;){let s=Sf.exec(n),o=Sf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){B0(e,u===void 0?new Ef(l,i,t):new Af(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Rf(l),B0(e,m)),e=m}}}function k0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function DS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function NS(i){Ee._getMatrix(z0,Ee.workingColorSpace,i);let t=`mat3( ${z0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Ea:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+DS(i.getShaderSource(t),l)}else return s}function US(i,t){let e=NS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function OS(i,t){let e=FS[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function BS(){Ee.getLuminanceCoefficients(Yu);let i=Yu.x.toFixed(4),t=Yu.y.toFixed(4),e=Yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function zS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function HS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function hl(i){return i!==""}function V0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function G0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Cf(i){return i.replace(VS,GS)}function GS(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cf(e)}function W0(i){return i.replace(WS,XS)}function XS(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function X0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function YS(i){return qS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ZS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$S[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function KS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":JS[i.combine]||"ENVMAP_BLENDING_NONE"}function QS(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=YS(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=ZS(e),m=KS(e),f=kS(e),g=zS(s),_=r.createProgram(),R,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hl).join(`
`),R.length>0&&(R+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hl).join(`
`),x.length>0&&(x+=`
`)):(R=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),x=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xr?"#define TONE_MAPPING":"",e.toneMapping!==xr?ve.tonemapping_pars_fragment:"",e.toneMapping!==xr?OS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,US("linearToOutputTexel",e.outputColorSpace),BS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hl).join(`
`)),o=Cf(o),o=V0(o,e),o=G0(o,e),l=Cf(l),l=V0(l,e),l=G0(l,e),o=W0(o),l=W0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,R=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,x=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let I=y+R+o,E=y+x+l,w=k0(r,r.VERTEX_SHADER,I),P=k0(r,r.FRAGMENT_SHADER,E);r.attachShader(_,w),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(N){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",Z=r.getShaderInfoLog(w)||"",b=r.getShaderInfoLog(P)||"",W=V.trim(),it=Z.trim(),J=b.trim(),$=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,P);else{let K=H0(r,w,"vertex"),ut=H0(r,P,"fragment");oe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+W+`
`+K+`
`+ut)}else W!==""?le("WebGLProgram: Program Info Log:",W):(it===""||J==="")&&(j=!1);j&&(N.diagnostics={runnable:$,programLog:W,vertexShader:{log:it,prefix:R},fragmentShader:{log:J,prefix:x}})}r.deleteShader(w),r.deleteShader(P),h=new Io(r,_),C=HS(r,_)}let h;this.getUniforms=function(){return h===void 0&&A(this),h};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(_,PS)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=LS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=P,this}function tw(i){return i===ls||i===ol||i===al}function ew(i,t,e,n,r,s){let o=new Ra,l=new If,c=new Set,u=[],p=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,C,z,N,V,Z){let b=N.fog,W=V.geometry,it=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,$=t.get(h.envMap||it,J),j=f[h.type],K=n.precision;h.precision!==null&&(K=n.getMaxPrecision(h.precision),K!==h.precision&&le("WebGLProgram.getParameters:",h.precision,"not supported, using",K,"instead."));let ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=ut!==void 0?ut.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let ee,lt,at,Gt;if(j){let It=vr[j];ee=It.vertexShader,lt=It.fragmentShader}else{ee=h.vertexShader,lt=h.fragmentShader;let It=l.getVertexShaderStage(h),ce=l.getFragmentShaderStage(h);l.update(h,It,ce),at=It.id,Gt=ce.id}let qt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),ue=V.isInstancedMesh===!0,je=V.isBatchedMesh===!0,_t=!!h.map,Ne=!!h.matcap,_e=!!$,fe=_e&&$.isPMREMTexture===!0,ln=!!h.aoMap,qe=!!h.lightMap,En=!!h.bumpMap&&h.wireframe===!1,Ve=!!h.normalMap,ei=!!h.displacementMap,dn=!!h.emissiveMap,Xn=!!h.metalnessMap,qn=!!h.roughnessMap,An=h.anisotropy>0,H=h.clearcoat>0,vn=h.diffuseRoughness>0,De=h.dispersion>0,Ue=h.retroreflectivity>0,At=h.iridescence>0,tn=h.sheen>0,Kt=h.transmission>0,ae=An&&!!h.anisotropyMap,D=H&&!!h.clearcoatMap,M=H&&!!h.clearcoatNormalMap,q=H&&!!h.clearcoatRoughnessMap,ht=vn&&!!h.diffuseRoughnessMap,ft=At&&!!h.iridescenceMap,Mt=At&&!!h.iridescenceThicknessMap,Rt=tn&&!!h.sheenColorMap,ot=tn&&!!h.sheenRoughnessMap,ct=!!h.specularMap,Et=!!h.specularColorMap,Ft=!!h.specularIntensityMap,U=Kt&&!!h.transmissionMap,st=Kt&&!!h.thicknessMap,xt=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Lt=!!h.alphaHash,kt=!!h.extensions,yt=xr;h.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ne=fe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Wt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:ee,fragmentShader:lt,defines:h.defines,customVertexShaderID:at,customFragmentShaderID:Gt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:K,batching:je,batchingColor:je&&V._colorsTexture!==null,instancing:ue,instancingColor:ue&&V.instanceColor!==null,instancingMorph:ue&&V.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:Ne,envMap:_e,envMapMode:_e&&$.mapping,envMapPMREM:fe,envMapMaxLod:fe?ne.length-1:null,envMapSize:fe?ne[0].width:null,aoMap:ln,lightMap:qe,bumpMap:En,normalMap:Ve,displacementMap:ei,emissiveMap:dn,normalMapObjectSpace:Ve&&h.normalMapType===c0,normalMapTangentSpace:Ve&&h.normalMapType===ll,packedNormalMap:Ve&&h.normalMapType===ll&&tw(h.normalMap.format),metalnessMap:Xn,roughnessMap:qn,anisotropy:An,anisotropyMap:ae,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:vn,diffuseRoughnessMap:ht,dispersion:De,retroreflection:Ue,iridescence:At,iridescenceMap:ft,iridescenceThicknessMap:Mt,sheen:tn,sheenColorMap:Rt,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Et,specularIntensityMap:Ft,transmission:Kt,transmissionMap:U,thicknessMap:st,gradientMap:xt,opaque:h.transparent===!1&&h.blending===Ro&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Lt,combine:h.combine,mapUv:_t&&g(h.map.channel),aoMapUv:ln&&g(h.aoMap.channel),lightMapUv:qe&&g(h.lightMap.channel),bumpMapUv:En&&g(h.bumpMap.channel),normalMapUv:Ve&&g(h.normalMap.channel),displacementMapUv:ei&&g(h.displacementMap.channel),emissiveMapUv:dn&&g(h.emissiveMap.channel),metalnessMapUv:Xn&&g(h.metalnessMap.channel),roughnessMapUv:qn&&g(h.roughnessMap.channel),anisotropyMapUv:ae&&g(h.anisotropyMap.channel),clearcoatMapUv:D&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(h.sheenRoughnessMap.channel),specularMapUv:ct&&g(h.specularMap.channel),specularColorMapUv:Et&&g(h.specularColorMap.channel),specularIntensityMapUv:Ft&&g(h.specularIntensityMap.channel),transmissionMapUv:U&&g(h.transmissionMap.channel),thicknessMapUv:st&&g(h.thicknessMap.channel),alphaMapUv:St&&g(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ve||An),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(_t||St),fog:!!b,useFog:h.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&Ve===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(It=>It.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Ee.getTransfer(h.map.colorSpace)===Oe,decodeVideoTextureEmissive:dn&&h.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(h.emissiveMap.colorSpace)===Oe,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ci,flipSided:h.side===Un,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:kt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&h.extensions.multiDraw===!0||je)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function R(h){let C=[];if(h.shaderID?C.push(h.shaderID):(C.push(h.customVertexShaderID),C.push(h.customFragmentShaderID)),h.defines!==void 0)for(let z in h.defines)C.push(z),C.push(h.defines[z]);return h.isRawShaderMaterial===!1&&(x(C,h),y(C,h)),C.push(h.customProgramCacheKey),C.join()}function x(h,C){h.push(C.precision),h.push(C.outputColorSpace),h.push(C.envMapMode),h.push(C.envMapPMREM),h.push(C.envMapMaxLod),h.push(C.envMapSize),h.push(C.mapUv),h.push(C.alphaMapUv),h.push(C.lightMapUv),h.push(C.aoMapUv),h.push(C.bumpMapUv),h.push(C.normalMapUv),h.push(C.displacementMapUv),h.push(C.emissiveMapUv),h.push(C.metalnessMapUv),h.push(C.roughnessMapUv),h.push(C.anisotropyMapUv),h.push(C.clearcoatMapUv),h.push(C.clearcoatNormalMapUv),h.push(C.clearcoatRoughnessMapUv),h.push(C.diffuseRoughnessMapUv),h.push(C.iridescenceMapUv),h.push(C.iridescenceThicknessMapUv),h.push(C.sheenColorMapUv),h.push(C.sheenRoughnessMapUv),h.push(C.specularMapUv),h.push(C.specularColorMapUv),h.push(C.specularIntensityMapUv),h.push(C.transmissionMapUv),h.push(C.thicknessMapUv),h.push(C.combine),h.push(C.fogExp2),h.push(C.sizeAttenuation),h.push(C.morphTargetsCount),h.push(C.numSunLights),h.push(C.numDirLights),h.push(C.numPointLights),h.push(C.numSpotLights),h.push(C.numSpotLightMaps),h.push(C.numHemiLights),h.push(C.numRectAreaLights),h.push(C.numSunLightShadows),h.push(C.numDirLightShadows),h.push(C.numPointLightShadows),h.push(C.numSpotLightShadows),h.push(C.numSpotLightShadowsWithMaps),h.push(C.numLightProbeGrids),h.push(C.shadowMapType),h.push(C.toneMapping),h.push(C.numClippingPlanes),h.push(C.numClipIntersection),h.push(C.depthPacking)}function y(h,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function I(h){let C=f[h.type],z;if(C){let N=vr[C];z=E0.clone(N.uniforms)}else z=h.uniforms;return z}function E(h,C){let z=p.get(C);return z!==void 0?++z.usedTimes:(z=new QS(i,C,h,r),u.push(z),p.set(C,z)),z}function w(h){if(--h.usedTimes===0){let C=u.indexOf(h);u[C]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function P(h){l.remove(h)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:R,getUniforms:I,acquireProgram:E,releaseProgram:w,releaseShaderCache:P,programs:u,dispose:A}}function nw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function iw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Y0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,_,R,x,y){let I=i[t];return I===void 0?(I={id:f.id,object:f,geometry:g,material:_,materialVariant:o(f),groupOrder:R,renderOrder:f.renderOrder,z:x,group:y},i[t]=I):(I.id=f.id,I.object=f,I.geometry=g,I.material=_,I.materialVariant=o(f),I.groupOrder=R,I.renderOrder=f.renderOrder,I.z=x,I.group=y),t++,I}function c(f,g,_,R,x,y,I){I.reversedDepth===!0&&(x=-x);let E=l(f,g,_,R,x,y);_.transmission>0?n.push(E):_.transparent===!0?r.push(E):e.push(E)}function u(f,g,_,R,x,y){let I=l(f,g,_,R,x,y);_.transmission>0?n.unshift(I):_.transparent===!0?r.unshift(I):e.unshift(I)}function p(f,g){e.length>1&&e.sort(f||iw),n.length>1&&n.sort(g||q0),r.length>1&&r.sort(g||q0)}function m(){for(let f=t,g=i.length;f<g;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:m,sort:p}}function rw(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Y0,i.set(n,[o])):r>=s.length?(o=new Y0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new se};break;case"SpotLight":e={position:new rt,direction:new rt,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function ow(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function lw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cw(i){let t=new sw,e=ow(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new rt,s=new We,o=new We;function l(u){let p=0,m=0,f=0,g=0,_=0,R=0,x=0,y=0,I=0,E=0,w=0,P=0,A=0,h=0,C=0,z=0;u.sort(lw);for(let V=0,Z=u.length;V<Z;V++){let b=u[V],W=b.color,it=b.intensity,J=b.distance,$=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ls?$=b.shadow.map.texture:$=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)p+=W.r*it,m+=W.g*it,f+=W.b*it;else if(b.isSunLight){let j=t.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,ut=e.get(b);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=$;let vt=K.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[R+Pt]=K.getMatrix(Pt),n.sunShadowCascade[R+Pt]=K._cascadeData[Pt];R+=vt,_++}n.sun[g]=j,g++}else if(b.isDirectionalLight){let j=t.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let K=b.shadow,ut=e.get(b);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.directionalShadow[x]=ut,n.directionalShadowMap[x]=$,n.directionalShadowMatrix[x]=b.shadow.matrix,P++}n.directional[x]=j,x++}else if(b.isSpotLight){let j=t.get(b);j.position.setFromMatrixPosition(b.matrixWorld),j.color.copy(W).multiplyScalar(it),j.distance=J,j.coneCos=Math.cos(b.angle),j.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),j.decay=b.decay,n.spot[I]=j;let K=b.shadow;if(b.map&&(n.spotLightMap[C]=b.map,C++,K.updateMatrices(b),b.castShadow&&z++),n.spotLightMatrix[I]=K.matrix,b.castShadow){let ut=e.get(b);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.spotShadow[I]=ut,n.spotShadowMap[I]=$,h++}I++}else if(b.isRectAreaLight){let j=t.get(b);j.color.copy(W).multiplyScalar(it),j.halfWidth.set(b.width*.5,0,0),j.halfHeight.set(0,b.height*.5,0),n.rectArea[E]=j,E++}else if(b.isPointLight){let j=t.get(b);if(j.color.copy(b.color).multiplyScalar(b.intensity),j.distance=b.distance,j.decay=b.decay,b.castShadow){let K=b.shadow,ut=e.get(b);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,ut.shadowCameraNear=K.camera.near,ut.shadowCameraFar=K.camera.far,n.pointShadow[y]=ut,n.pointShadowMap[y]=$,n.pointShadowMatrix[y]=b.shadow.matrix,A++}n.point[y]=j,y++}else if(b.isHemisphereLight){let j=t.get(b);j.skyColor.copy(b.color).multiplyScalar(it),j.groundColor.copy(b.groundColor).multiplyScalar(it),n.hemi[w]=j,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=f;let N=n.hash;(N.sunLength!==g||N.directionalLength!==x||N.pointLength!==y||N.spotLength!==I||N.rectAreaLength!==E||N.hemiLength!==w||N.numSunShadows!==_||N.numDirectionalShadows!==P||N.numPointShadows!==A||N.numSpotShadows!==h||N.numSpotMaps!==C)&&(n.sun.length=g,n.directional.length=x,n.spot.length=I,n.rectArea.length=E,n.point.length=y,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+C-z,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=z,N.sunLength=g,N.directionalLength=x,N.pointLength=y,N.spotLength=I,N.rectAreaLength=E,N.hemiLength=w,N.numSunShadows=_,N.numDirectionalShadows=P,N.numPointShadows=A,N.numSpotShadows=h,N.numSpotMaps=C,n.version=aw++)}function c(u,p){let m=0,f=0,g=0,_=0,R=0,x=0,y=p.matrixWorldInverse;for(let I=0,E=u.length;I<E;I++){let w=u[I];if(w.isSunLight){let P=n.sun[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(y),m++}else if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),f++}else if(w.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),_++}else if(w.isRectAreaLight){let P=n.rectArea[R];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(y),o.identity(),s.copy(w.matrixWorld),s.premultiply(y),o.extractRotation(s),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),R++}else if(w.isPointLight){let P=n.point[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(y),g++}else if(w.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(y),x++}}}return{setup:l,setupView:c,state:n}}function $0(i){let t=new cw(i),e=[],n=[],r=[];function s(m){p.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function l(m){n.push(m)}function c(){t.setup(e),r.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function u(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function uw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new $0(i),t.set(r,[l])):s>=o.length?(l=new $0(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function mw(i,t,e){let n=new ns,r=new he,s=new he,o=new Xe,l=new Xc,c=new qc,u={},p=e.maxTextureSize,m={[gr]:Un,[Un]:gr,[ci]:ci},f=new mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:hw,fragmentShader:dw}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new pr;_.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new an(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let y=this.type;this.render=function(A,h,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===su&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let z=i.getRenderTarget(),N=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Cs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let b=y!==this.type;b&&h.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(it=>it.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,it=A.length;W<it;W++){let J=A[W],$=J.shadow;if($===void 0){le("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let j=$.getFrameExtents();r.multiply(j),s.copy($.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,$.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||b===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ao){if(J.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ai(r.x,r.y,{format:ls,type:Wi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Fr(r.x,r.y,ui),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=cr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn}else J.isPointLight?($.map=new dl(r.x),$.map.depthTexture=new Oa(r.x,Gi)):($.map=new ai(r.x,r.y),$.map.depthTexture=new Fr(r.x,r.y,Gi)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=cr,this.type===Qa?($.map.depthTexture.compareFunction=K?lf:af,$.map.depthTexture.minFilter=Zn,$.map.depthTexture.magFilter=Zn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ut=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,C);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:C.layers;for(let Pt=0;Pt<ut;Pt++){let ee=$.getCamera(Pt);if(J.isPointLight){let lt=$.camera,at=$.matrix,Gt=J.distance||lt.far;Gt!==lt.far&&(lt.far=Gt,lt.updateProjectionMatrix()),ul.setFromMatrixPosition(J.matrixWorld),lt.position.copy(ul),wf.copy(lt.position),wf.add(fw[Pt]),lt.up.copy(pw[Pt]),lt.lookAt(wf),lt.updateMatrixWorld(),at.makeTranslation(-ul.x,-ul.y,-ul.z),Z0.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Z0,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget($.map),i.clear());let lt=$.getViewport(Pt);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),Z.viewport(o)}n=$.getFrustum(Pt),w(h,C,ee,J,vt,this.type)}$.isPointLightShadow!==!0&&this.type===Ao&&I($,C),$.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(z,N,V)};function I(A,h){let C=t.update(R);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new ai(r.x,r.y,{format:ls,type:Wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(h,null,C,f,R,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(h,null,C,g,R,null)}function E(A,h,C,z){let N=null,V=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(V!==void 0)N=V;else if(N=C.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Z=N.uuid,b=h.uuid,W=u[Z];W===void 0&&(W={},u[Z]=W);let it=W[b];it===void 0&&(it=N.clone(),W[b]=it,h.addEventListener("dispose",P)),N=it}if(N.visible=h.visible,N.wireframe=h.wireframe,z===Ao?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:m[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Z=i.properties.get(N);Z.light=C}return N}function w(A,h,C,z,N,V){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&V===Ao)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let W=t.update(A),it=A.material;if(Array.isArray(it)){let J=W.groups;for(let $=0,j=J.length;$<j;$++){let K=J[$],ut=it[K.materialIndex];if(ut&&ut.visible){let vt=E(A,ut,z,V);A.onBeforeShadow(i,A,h,C,W,vt,K),i.renderBufferDirect(C,null,W,vt,A,K),A.onAfterShadow(i,A,h,C,W,vt,K)}}}else if(it.visible){let J=E(A,it,z,V);A.onBeforeShadow(i,A,h,C,W,J,null),i.renderBufferDirect(C,null,W,J,A,null),A.onAfterShadow(i,A,h,C,W,J,null)}}let b=A.children;for(let W=0,it=b.length;W<it;W++)w(b[W],h,C,z,N,V)}function P(A){A.target.removeEventListener("dispose",P);for(let C in u){let z=u[C],N=A.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function gw(i,t){function e(){let U=!1,st=new Xe,xt=null,St=new Xe(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!U&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){U=Ct},setClear:function(Ct,Lt,kt,yt,ne){ne===!0&&(Ct*=yt,Lt*=yt,kt*=yt),st.set(Ct,Lt,kt,yt),St.equals(st)===!1&&(i.clearColor(Ct,Lt,kt,yt),St.copy(st))},reset:function(){U=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,xt=null,St=null,Ct=null;return{setReversed:function(Lt){if(st!==Lt){let kt=t.get("EXT_clip_control");Lt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let yt=Ct;Ct=null,this.setClear(yt)}},getReversed:function(){return st},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!U&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(st&&(Lt=v0[Lt]),St!==Lt){switch(Lt){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case go:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){U=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){U=!1,xt=null,St=null,Ct=null,st=!1}}}function r(){let U=!1,st=null,xt=null,St=null,Ct=null,Lt=null,kt=null,yt=null,ne=null;return{setTest:function(Wt){U||(Wt?Dt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Wt){st!==Wt&&!U&&(i.stencilMask(Wt),st=Wt)},setFunc:function(Wt,It,ce){(xt!==Wt||St!==It||Ct!==ce)&&(i.stencilFunc(Wt,It,ce),xt=Wt,St=It,Ct=ce)},setOp:function(Wt,It,ce){(Lt!==Wt||kt!==It||yt!==ce)&&(i.stencilOp(Wt,It,ce),Lt=Wt,kt=It,yt=ce)},setLocked:function(Wt){U=Wt},setClear:function(Wt){ne!==Wt&&(i.clearStencil(Wt),ne=Wt)},reset:function(){U=!1,st=null,xt=null,St=null,Ct=null,Lt=null,kt=null,yt=null,ne=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,p={},m={},f={},g=new WeakMap,_=[],R=null,x=!1,y=null,I=null,E=null,w=null,P=null,A=null,h=null,C=new se(0,0,0),z=0,N=!1,V=null,Z=null,b=null,W=null,it=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=j>=2);let ut=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),lt=new Xe().fromArray(Pt),at=new Xe().fromArray(ee);function Gt(U,st,xt,St){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(U,Lt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<xt;kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(st+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let qt={};qt[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(go),Ve(!1),ei(zd),Dt(i.CULL_FACE),qe(Cs);function Dt(U){p[U]!==!0&&(i.enable(U),p[U]=!0)}function ue(U){p[U]!==!1&&(i.disable(U),p[U]=!1)}function je(U,st){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[U]===st?!1:(i.bindFramebuffer(U,st),f[U]=st,!0)}function _t(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Ne(U,st){let xt=_,St=!1;if(U){xt=g.get(st),xt===void 0&&(xt=[],g.set(st,xt));let Ct=U.textures;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,kt=Ct.length;Lt<kt;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=Ct.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function _e(U){return R!==U?(i.useProgram(U),R=U,!0):!1}let fe={[Is]:i.FUNC_ADD,[Vg]:i.FUNC_SUBTRACT,[Gg]:i.FUNC_REVERSE_SUBTRACT};fe[Wg]=i.MIN,fe[Xg]=i.MAX;let ln={[qg]:i.ZERO,[Yg]:i.ONE,[$g]:i.SRC_COLOR,[Wd]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[Qg]:i.DST_COLOR,[Jg]:i.DST_ALPHA,[Zg]:i.ONE_MINUS_SRC_COLOR,[Xd]:i.ONE_MINUS_SRC_ALPHA,[jg]:i.ONE_MINUS_DST_COLOR,[Kg]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(U,st,xt,St,Ct,Lt,kt,yt,ne,Wt){if(U===Cs){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),U!==Hg){if(U!==y||Wt!==N){if((I!==Is||P!==Is)&&(i.blendEquation(i.FUNC_ADD),I=Is,P=Is),Wt)switch(U){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hd:i.blendFunc(i.ONE,i.ONE);break;case Vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",U);break}else switch(U){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vd:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gd:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",U);break}E=null,w=null,A=null,h=null,C.set(0,0,0),z=0,y=U,N=Wt}return}Ct=Ct||st,Lt=Lt||xt,kt=kt||St,(st!==I||Ct!==P)&&(i.blendEquationSeparate(fe[st],fe[Ct]),I=st,P=Ct),(xt!==E||St!==w||Lt!==A||kt!==h)&&(i.blendFuncSeparate(ln[xt],ln[St],ln[Lt],ln[kt]),E=xt,w=St,A=Lt,h=kt),(yt.equals(C)===!1||ne!==z)&&(i.blendColor(yt.r,yt.g,yt.b,ne),C.copy(yt),z=ne),y=U,N=!1}function En(U,st){U.side===ci?ue(i.CULL_FACE):Dt(i.CULL_FACE);let xt=U.side===Un;st&&(xt=!xt),Ve(xt),U.blending===Ro&&U.transparent===!1?qe(Cs):qe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let St=U.stencilWrite;l.setTest(St),St&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(U){V!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),V=U)}function ei(U){U!==kg?(Dt(i.CULL_FACE),U!==Z&&(U===zd?i.cullFace(i.BACK):U===zg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),Z=U}function dn(U){U!==b&&($&&i.lineWidth(U),b=U)}function Xn(U,st,xt){U?(Dt(i.POLYGON_OFFSET_FILL),(W!==st||it!==xt)&&(W=st,it=xt,o.getReversed()&&(st=-st,xt=-xt),i.polygonOffset(st,xt))):ue(i.POLYGON_OFFSET_FILL)}function qn(U){U?Dt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function An(U){U===void 0&&(U=i.TEXTURE0+J-1),ut!==U&&(i.activeTexture(U),ut=U)}function H(U,st,xt){xt===void 0&&(ut===null?xt=i.TEXTURE0+J-1:xt=ut);let St=vt[xt];St===void 0&&(St={type:void 0,texture:void 0},vt[xt]=St),(St.type!==U||St.texture!==st)&&(ut!==xt&&(i.activeTexture(xt),ut=xt),i.bindTexture(U,st||qt[U]),St.type=U,St.texture=st)}function vn(){let U=vt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function At(){try{i.texSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function tn(){try{i.texSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function D(){try{i.texStorage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function q(){try{i.texImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function ht(){try{i.texImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function ft(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function Mt(U,st){m[U]!==st&&(i.pixelStorei(U,st),m[U]=st)}function Rt(U){lt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function ot(U){at.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),at.copy(U))}function ct(U,st){let xt=u.get(st);xt===void 0&&(xt=new WeakMap,u.set(st,xt));let St=xt.get(U);St===void 0&&(St=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,St,St),xt.set(U,St))}function Et(U,st,xt){let Ct=u.get(st).get(U);c[Ct]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,xt),c[Ct]=xt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},ut=null,vt={},f={},c={},g=new WeakMap,_=[],R=null,x=!1,y=null,I=null,E=null,w=null,P=null,A=null,h=null,C=new se(0,0,0),z=0,N=!1,V=null,Z=null,b=null,W=null,it=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Dt,disable:ue,bindFramebuffer:je,getBoundFramebuffer:_t,drawBuffers:Ne,useProgram:_e,setBlending:qe,setMaterial:En,setFlipSided:Ve,setCullFace:ei,setLineWidth:dn,setPolygonOffset:Xn,setScissorTest:qn,activeTexture:An,bindTexture:H,unbindTexture:vn,compressedTexImage2D:De,compressedTexImage3D:Ue,texImage2D:q,texImage3D:ht,pixelStorei:Mt,getParameter:ft,updateUBOMapping:ct,uniformBlockBinding:Et,texStorage2D:D,texStorage3D:M,texSubImage2D:At,texSubImage3D:tn,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ae,scissor:Rt,viewport:ot,reset:Ft}}function xw(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,p=new WeakMap,m=new Set,f,g=new WeakMap,_=new Set,R=new FinalizationRegistry(D=>_.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,M){return x?new OffscreenCanvas(D,M):yo("canvas")}function I(D,M,q){let ht=1,ft=ae(D);if((ft.width>q||ft.height>q)&&(ht=q/Math.max(ft.width,ft.height)),ht<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Mt=Math.floor(ht*ft.width),Rt=Math.floor(ht*ft.height);f===void 0&&(f=y(Mt,Rt));let ot=M?y(Mt,Rt):f;return ot.width=Mt,ot.height=Rt,ot.getContext("2d").drawImage(D,0,0,Mt,Rt),le("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Mt+"x"+Rt+")."),ot}else return"data"in D&&le("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function E(D){return D.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){i.generateMipmap(D)}function P(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(D,M,q,ht,ft,Mt=!1){if(D!==null){if(i[D]!==void 0)return i[D];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Rt;ht&&(Rt=t.get("EXT_texture_norm16"),Rt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=M;if(M===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.R16_EXT),q===i.SHORT&&Rt&&(ot=Rt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),M===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RG16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGB16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),M===i.RGBA){let ct=Mt?Ea:Ee.getTransfer(ft);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=ct===Oe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGBA16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function h(D,M){let q;return D?M===null||M===Gi||M===Ls?q=i.DEPTH24_STENCIL8:M===ui?q=i.DEPTH32F_STENCIL8:M===Co&&(q=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gi||M===Ls?q=i.DEPTH_COMPONENT24:M===ui?q=i.DEPTH_COMPONENT32F:M===Co&&(q=i.DEPTH_COMPONENT16),q}function C(D,M){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==rn&&D.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function z(D){let M=new WeakRef(D);n.get(D).__ref=M,_.add(M),R.register(D,M,M)}function N(D){let M=n.get(D).__ref;M!==void 0&&(_.delete(M),R.unregister(M))}function V(D){b(D.target)}function Z(D){W(D.target)}function b(D){D.removeEventListener("dispose",V),N(D),J(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&m.delete(D)}function W(D){D.removeEventListener("dispose",Z),N(D),j(D)}function it(){for(let D of _){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?W(M):b(M))}_.clear(),m.clear()}function J(D){let M=n.get(D);if(M.__webglInit===void 0)return;let q=D.source,ht=g.get(q);if(ht){let ft=ht[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&$(D),Object.keys(ht).length===0&&g.delete(q)}n.remove(D)}function $(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let q=D.source,ht=g.get(q);delete ht[M.__cacheKey],o.memory.textures--}function j(D){let M=n.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&b(q),D.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(M.__webglFramebuffer[ft]))for(let Mt=0;Mt<M.__webglFramebuffer[ft].length;Mt++)i.deleteFramebuffer(M.__webglFramebuffer[ft][Mt]);else i.deleteFramebuffer(M.__webglFramebuffer[ft]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ft])}else{if(Array.isArray(M.__webglFramebuffer))for(let ft=0;ft<M.__webglFramebuffer.length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[ft]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ft=0;ft<M.__webglColorRenderbuffer.length;ft++)M.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ft]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ht=D.textures;for(let ft=0,Mt=ht.length;ft<Mt;ft++){let Rt=n.get(ht[ft]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(ht[ft])}n.remove(D)}let K=0;function ut(){K=0}function vt(){return K}function Pt(D){K=D}function ee(){let D=K;return D>=r.maxTextures&&le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,D}function lt(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function at(D,M){let q=n.get(D);if(D.isVideoTexture&&tn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let ht=D.image;if(ht===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(q,D,M);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function Gt(D,M){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){qe(q,D,M);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function qt(D,M){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){qe(q,D,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function Dt(D,M){let q=n.get(D);if(D.version>0&&q.__version!==D.version){En(q,D,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let ue={[Vi]:i.REPEAT,[lr]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},je={[rn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[jd]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[a0]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},_t={[h0]:i.NEVER,[cf]:i.ALWAYS,[d0]:i.LESS,[af]:i.LEQUAL,[f0]:i.EQUAL,[lf]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function Ne(D,M){let q=M.magFilter,ht=M.minFilter;if(M.type===ui&&M.format!==cr&&M.format!==yr&&t.has("OES_texture_float_linear")===!1&&((q!==rn||ht!==rn&&ht!==au)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=rn,ht=ht!==rn&&ht!==Zn&&M.mipmaps.length>0?au:rn),i.texParameteri(D,i.TEXTURE_WRAP_S,ue[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ue[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ue[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,je[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,je[ht]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==jd&&M.minFilter!==Ps||M.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(D,M){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",V),z(M));let ht=M.source,ft=g.get(ht);ft===void 0&&(ft={},g.set(ht,ft));let Mt=lt(M);if(Mt!==D.__cacheKey){ft[Mt]===void 0&&(ft[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ft[Mt].usedTimes++;let Rt=ft[D.__cacheKey];Rt!==void 0&&(ft[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&$(M)),D.__cacheKey=Mt,D.__webglTexture=ft[Mt].texture}return q}function fe(D,M,q){return Math.floor(Math.floor(D/q)/M)}function ln(D,M,q,ht){let Mt=D.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ht,M.data);else{Mt.sort((Ft,U)=>Ft.start-U.start);let Rt=0;for(let Ft=1;Ft<Mt.length;Ft++){let U=Mt[Rt],st=Mt[Ft],xt=U.start+U.count,St=fe(st.start,M.width,4),Ct=fe(U.start,M.width,4);st.start<=xt+1&&St===Ct&&fe(st.start+st.count-1,M.width,4)===St?U.count=Math.max(U.count,st.start+st.count-U.start):(++Rt,Mt[Rt]=st)}Mt.length=Rt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ft=0,U=Mt.length;Ft<U;Ft++){let st=Mt[Ft],xt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Ct=xt%M.width,Lt=Math.floor(xt/M.width),kt=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,kt,yt,q,ht,M.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function qe(D,M,q){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let ft=_e(D,M),Mt=M.source;e.bindTexture(ht,D.__webglTexture,i.TEXTURE0+q);let Rt=n.get(Mt);if(Mt.version!==Rt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=Ee.getPrimaries(Ee.workingColorSpace),ne=M.colorSpace===qi?null:Ee.getPrimaries(M.colorSpace),Wt=M.colorSpace===qi||yt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ct=I(M.image,!1,r.maxTextureSize);ct=Kt(M,ct);let Et=s.convert(M.format,M.colorSpace),Ft=s.convert(M.type),U=A(M.internalFormat,Et,Ft,M.normalized,M.colorSpace,M.isVideoTexture);Ne(ht,M);let st,xt=M.mipmaps,St=M.isVideoTexture!==!0,Ct=Rt.__version===void 0||ft===!0,Lt=Mt.dataReady,kt=C(M,ct);if(M.isDepthTexture)U=h(M.format===yr,M.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,U,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Et,Ft,null));else if(M.isDataTexture)if(xt.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,kt,U,xt[0].width,xt[0].height);for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,Ft,st.data):e.texImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,Et,Ft,st.data);M.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,kt,U,ct.width,ct.height),Lt&&ln(M,ct,Et,Ft)):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Et,Ft,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,U,xt[0].width,xt[0].height,ct.depth);for(let yt=0,ne=xt.length;yt<ne;yt++)if(st=xt[yt],M.format!==Xi)if(Et!==null)if(St){if(Lt)if(M.layerUpdates.size>0){let Wt=gf(st.width,st.height,M.format,M.type);for(let It of M.layerUpdates){let ce=st.data.subarray(It*Wt/st.data.BYTES_PER_ELEMENT,(It+1)*Wt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,It,st.width,st.height,1,Et,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Et,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,U,st.width,st.height,ct.depth,0,st.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Et,Ft,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,U,st.width,st.height,ct.depth,0,Et,Ft,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,kt,U,xt[0].width,xt[0].height);for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],M.format!==Xi?Et!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,st.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,st.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,Ft,st.data):e.texImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,Et,Ft,st.data)}else if(M.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,U,ct.width,ct.height,ct.depth),Lt)if(M.layerUpdates.size>0){let yt=gf(ct.width,ct.height,M.format,M.type);for(let ne of M.layerUpdates){let Wt=ct.data.subarray(ne*yt/ct.data.BYTES_PER_ELEMENT,(ne+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ct.width,ct.height,1,Et,Ft,Wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Et,Ft,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ct.width,ct.height,ct.depth,0,Et,Ft,ct.data);else if(M.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,kt,U,ct.width,ct.height,ct.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Et,Ft,ct.data)):e.texImage3D(i.TEXTURE_3D,0,U,ct.width,ct.height,ct.depth,0,Et,Ft,ct.data);else if(M.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,kt,U,ct.width,ct.height);else{let yt=ct.width,ne=ct.height;for(let Wt=0;Wt<kt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,U,yt,ne,0,Et,Ft,null),yt>>=1,ne>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==yt){yt.appendChild(ct),m.add(M),yt.onpaint=ce=>{let Be=ce.changedElements;for(let cn of m)Be.includes(cn.image)&&(cn.needsUpdate=!0)},yt.requestPaint();return}let ne;try{ne=yt.getElementImageDefaultSize(ct)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;yt.requestPaint();return}let Wt=Math.ceil(ne.width),It=Math.ceil(ne.height);if(Wt===0||It===0)return;(Ct||D.__width!==Wt||D.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Wt,D.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Wt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&Ct){let yt=ae(xt[0]);e.texStorage2D(i.TEXTURE_2D,kt,U,yt.width,yt.height)}for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Et,Ft,st):e.texImage2D(i.TEXTURE_2D,yt,U,Et,Ft,st);M.generateMipmaps=!1}else if(St){if(Ct){let yt=ae(ct);e.texStorage2D(i.TEXTURE_2D,kt,U,yt.width,yt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ft,ct)}else e.texImage2D(i.TEXTURE_2D,0,U,Et,Ft,ct);E(M)&&M.mipmapsAutoUpdate===!0&&w(ht),Rt.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function En(D,M,q){if(M.image.length!==6)return;let ht=_e(D,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let Mt=n.get(ft);if(ft.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let Rt=Ee.getPrimaries(Ee.workingColorSpace),ot=M.colorSpace===qi?null:Ee.getPrimaries(M.colorSpace),ct=M.colorSpace===qi||Rt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Et=M.isCompressedTexture||M.image[0].isCompressedTexture,Ft=M.image[0]&&M.image[0].isDataTexture,U=[];for(let It=0;It<6;It++)!Et&&!Ft?U[It]=I(M.image[It],!0,r.maxCubemapSize):U[It]=Ft?M.image[It].image:M.image[It],U[It]=Kt(M,U[It]);let st=U[0],xt=s.convert(M.format,M.colorSpace),St=s.convert(M.type),Ct=A(M.internalFormat,xt,St,M.normalized,M.colorSpace),Lt=M.isVideoTexture!==!0,kt=Mt.__version===void 0||ht===!0,yt=ft.dataReady,ne=C(M,st);Ne(i.TEXTURE_CUBE_MAP,M);let Wt;if(M.isDepthTexture){if(Ct=h(M.format===yr,M.type),kt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,st.width,st.height,0,xt,St,null)}else if(Et){Lt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ct,st.width,st.height);for(let It=0;It<6;It++){Wt=U[It].mipmaps;for(let ce=0;ce<Wt.length;ce++){let Be=Wt[ce];M.format!==Xi?xt!==null?Lt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,0,0,Be.width,Be.height,xt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,Ct,Be.width,Be.height,0,Be.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,0,0,Be.width,Be.height,xt,St,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce,Ct,Be.width,Be.height,0,xt,St,Be.data)}}}else{if(Wt=M.mipmaps,Lt&&kt){Wt.length>0&&ne++;let It=ae(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Ft){Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,U[It].width,U[It].height,xt,St,U[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,U[It].width,U[It].height,0,xt,St,U[It].data);for(let ce=0;ce<Wt.length;ce++){let cn=Wt[ce].image[It].image;Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,0,0,cn.width,cn.height,xt,St,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,Ct,cn.width,cn.height,0,xt,St,cn.data)}}else{Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,xt,St,U[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,xt,St,U[It]);for(let ce=0;ce<Wt.length;ce++){let Be=Wt[ce];Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,0,0,xt,St,Be.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ce+1,Ct,xt,St,Be.image[It])}}}E(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Mt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ve(D,M,q,ht,ft,Mt){let Rt=s.convert(q.format,q.colorSpace),ot=s.convert(q.type),ct=A(q.internalFormat,Rt,ot,q.normalized,q.colorSpace),Et=n.get(M),Ft=n.get(q);if(Ft.__renderTarget=M,!Et.__hasExternalTextures){let U=Math.max(1,M.width>>Mt),st=Math.max(1,M.height>>Mt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Mt,ct,U,st,M.depth,0,Rt,ot,null):e.texImage2D(ft,Mt,ct,U,st,0,Rt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ft,Ft.__webglTexture,0,Ue(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ft,Ft.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(D,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let ht=M.depthTexture,ft=ht&&ht.isDepthTexture?ht.type:null,Mt=h(M.stencilBuffer,ft),Rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),Mt,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,D)}else{let ht=M.textures;for(let ft=0;ft<ht.length;ft++){let Mt=ht[ft],Rt=s.convert(Mt.format,Mt.colorSpace),ot=s.convert(Mt.type),ct=A(Mt.internalFormat,Rt,ot,Mt.normalized,Mt.colorSpace);At(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(M),ct,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(D,M,q){let ht=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(M.depthTexture);ft.__renderTarget=M;let Mt=ht?M.depthTexture.image[0]:M.depthTexture.image;(!ft.__webglTexture||Mt.width!==M.width||Mt.height!==M.height)&&(Mt.width=M.width,Mt.height=M.height,M.depthTexture.needsUpdate=!0),ht?Dt(M.depthTexture,0):at(M.depthTexture,0);let Rt=ft.__webglTexture,ot=Ue(M),ct=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Et=M.depthTexture.format===yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===cr)At(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ct,Rt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ct,Rt,0);else if(M.depthTexture.format===yr)At(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ct,Rt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ct,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(D){let M=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let ht=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",ft)};ht.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=ht}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ht=0;ht<6;ht++)dn(M.__webglFramebuffer[ht],D,ht);else D.texture.mipmaps.length>0?dn(M.__webglFramebuffer[0],D,0):dn(M.__webglFramebuffer,D,0);else if(q){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),ei(M.__webglDepthbuffer[ht],D,!1);else{let ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Mt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ei(M.__webglDepthbuffer,D,!1);else{let ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(D,M,q){let ht=n.get(D);M!==void 0&&Ve(ht.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xn(D)}function An(D){let M=D.texture,q=n.get(D),ht=n.get(M);D.addEventListener("dispose",Z),z(D);let ft=D.textures,Mt=D.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,o.memory.textures++),Mt){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ct=0;ct<M.mipmaps.length;ct++)q.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)q.__webglFramebuffer[ot]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ot=0,ct=ft.length;ot<ct;ot++){let Et=n.get(ft[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<ft.length;ot++){let ct=ft[ot];q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let Et=s.convert(ct.format,ct.colorSpace),Ft=s.convert(ct.type),U=A(ct.internalFormat,Et,Ft,ct.normalized,ct.colorSpace,D.isXRRenderTarget===!0),st=Ue(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ei(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Ve(q.__webglFramebuffer[ot][ct],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Ve(q.__webglFramebuffer[ot],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ot=0,ct=ft.length;ot<ct;ot++){let Et=ft[ot],Ft=n.get(Et),U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ft.__webglTexture),Ne(U,Et),Ve(q.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+ot,U,0),E(Et)&&w(U)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ht.__webglTexture),Ne(ot,M),M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Ve(q.__webglFramebuffer[ct],D,M,i.COLOR_ATTACHMENT0,ot,ct);else Ve(q.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,ot,0);E(M)?w(ot):M.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Xn(D)}function H(D){let M=D.textures;for(let q=0,ht=M.length;q<ht;q++){let ft=M[q];if(E(ft)&&ft.mipmapsAutoUpdate===!0){let Mt=P(D),Rt=n.get(ft).__webglTexture;e.bindTexture(Mt,Rt),w(Mt),e.unbindTexture()}}}let vn=[];function De(D){if(D.samples>0){if(At(D)===!1){let M=D.textures,q=D.width,ht=D.height,ft=i.COLOR_BUFFER_BIT,Mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(D),ot=M.length>1;if(ot)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ft=n.get(M[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,ft,i.NEAREST),c===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+Et),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&vn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ft=n.get(M[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ue(D){return Math.min(r.maxSamples,D.samples)}function At(D){let M=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tn(D){let M=o.render.frame;p.get(D)!==M&&(p.set(D,M),D.update())}function Kt(D,M){let q=D.colorSpace,ht=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ta&&q!==qi&&(Ee.getTransfer(q)===Oe?(ht!==Xi||ft!==ti)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",q)),M}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=ee,this.resetTextureUnits=ut,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=at,this.setTexture2DArray=Gt,this.setTexture3D=qt,this.setTextureCube=Dt,this.rebindTextures=qn,this.setupRenderTarget=An,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=At,this.dispose=it}function yw(i,t){function e(n,r=qi){let s,o=Ee.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===cu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===Co)return i.UNSIGNED_SHORT;if(n===lu)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===of)return i.RGB;if(n===Xi)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===yr)return i.DEPTH_STENCIL;if(n===hu)return i.RED;if(n===du)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===fu)return i.RG_INTEGER;if(n===pu)return i.RGBA_INTEGER;if(n===nl||n===il||n===rl||n===sl)if(o===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===nl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===nl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mu||n===gu||n===xu||n===yu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===mu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_u||n===vu||n===bu||n===Mu||n===Su||n===ol||n===wu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_u||n===vu)return o===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mu)return s.COMPRESSED_R11_EAC;if(n===Su)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ol)return s.COMPRESSED_RG11_EAC;if(n===wu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tu||n===Eu||n===Au||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Tu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Au)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Iu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ku||n===zu||n===Hu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ku)return o===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vu||n===Gu||n===al||n===Wu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Vu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Mw(i,t){function e(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,ff(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,I,E,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),m(x,y)):y.isMeshPhongMaterial?(s(x,y),p(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),f(x,y),y.isMeshPhysicalMaterial&&g(x,y,w)):y.isMeshMatcapMaterial?(s(x,y),_(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),R(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&l(x,y)):y.isPointsMaterial?c(x,y,I,E):y.isSpriteMaterial?u(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,e(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Un&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,e(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Un&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,e(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,e(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let I=t.get(y),E=I.envMap,w=I.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ox),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform))}function l(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,I,E){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*I,x.scale.value=E*.5,y.map&&(x.map.value=y.map,e(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function f(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,I){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Un&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=I.texture,x.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,y){y.matcap&&(x.matcap.value=y.matcap)}function R(x,y){let I=t.get(y).light;x.referencePosition.value.setFromMatrixPosition(I.matrixWorld),x.nearDistance.value=I.shadow.camera.near,x.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Sw(i,t,e,n){let r={},s={};function o(I,E){let w=E.program;n.uniformBlockBinding(I,w,r[I.id])}function l(I,E){let w=r[I.id];w===void 0&&(_(I),w=c(I),r[I.id]=w,I.addEventListener("dispose",x));let P=E.program;n.updateUBOMapping(I,P);let A=t.render.frame;s[I.id]!==A&&(u(I),s[I.id]=A)}function c(I){let E=i.createBuffer(),w=I.__size,P=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function u(I){let E=r[I.id],w=I.uniforms,P=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,h=w.length;A<h;A++){let C=w[A];if(Array.isArray(C))for(let z=0,N=C.length;z<N;z++)p(C[z],A,z,P);else p(C,A,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,E,w,P){if(f(I,E,w,P)===!0){let A=I.__offset,h=I.value;if(Array.isArray(h)){let C=0;for(let z=0;z<h.length;z++){let N=h[z],V=R(N,!0);m(N,I.__data,C),C+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,I.__data)}}function m(I,E,w){typeof I=="number"||typeof I=="boolean"?E[w]=I:I.isMatrix3?(E[w]=I.elements[0],E[w+1]=I.elements[1],E[w+2]=I.elements[2],E[w+3]=0,E[w+4]=I.elements[3],E[w+5]=I.elements[4],E[w+6]=I.elements[5],E[w+7]=0,E[w+8]=I.elements[6],E[w+9]=I.elements[7],E[w+10]=I.elements[8],E[w+11]=0):ArrayBuffer.isView(I)?E.set(I.subarray(0,E.length-w),w):I.toArray(E,w)}function f(I,E,w,P){let A=I.value,h=E+"_"+w;if(Array.isArray(A)){P[h]===void 0&&(P[h]=[]);let C=P[h],z=!1;for(let N=0;N<A.length;N++)g(A[N],C,N)===!0&&(z=!0);return z}return g(A,P,h)}function g(I,E,w){if(E[w]===void 0)return typeof I=="number"||typeof I=="boolean"?E[w]=I:ArrayBuffer.isView(I)?E[w]=I.slice():E[w]=I.clone(),!0;{let P=E[w];if(typeof I=="number"||typeof I=="boolean"){if(P!==I)return E[w]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(P.equals(I)===!1)return P.copy(I),!0}}return!1}function _(I){let E=I.uniforms,w=0,P=16;for(let h=0,C=E.length;h<C;h++){let z=Array.isArray(E[h])?E[h]:[E[h]];for(let N=0,V=z.length;N<V;N++){let Z=z[N],b=Array.isArray(Z.value)?Z.value:[Z.value],W=Array.isArray(E[h])||Array.isArray(Z.value),it=w;for(let $=0,j=b.length;$<j;$++){let K=b[$],ut=R(K,W),vt=w%P,Pt=vt%ut.boundary,ee=vt+Pt;w+=Pt,ee!==0&&P-ee<ut.storage&&(w+=P-ee),$===0&&(it=w),w+=ut.storage}let J=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new J((w-it)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=it}}let A=w%P;return A>0&&(w+=P-A),I.__size=w,I.__cache={},this}function R(I,E){let w={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(w.boundary=4,w.storage=4):I.isVector2?(w.boundary=8,w.storage=8):I.isVector3||I.isColor?(w.boundary=16,w.storage=12):I.isVector4?(w.boundary=16,w.storage=16):I.isMatrix3?(w.boundary=16,w.storage=48):I.isMatrix4?(w.boundary=16,w.storage=64):I.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(w.boundary=16,w.storage=I.byteLength):le("WebGLRenderer: Unsupported uniform value type.",I),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(I){let E=I.target;E.removeEventListener("dispose",x),i.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function y(){for(let I in r)i.deleteBuffer(r[I]);r={},s={}}return{bind:o,update:l,dispose:y}}function Tw(){return _r===null&&(_r=new La(ww,16,16,ls,Wi),_r.name="DFG_LUT",_r.minFilter=Zn,_r.magFilter=Zn,_r.wrapS=lr,_r.wrapT=lr,_r.generateMipmaps=!1,_r.needsUpdate=!0),_r}var k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Vb,Gb,Wb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,ve,dl,$u,yM,P0,_M,Tf,Bt,vr,qu,bM,K0,L0,AM,RM,Q0,j0,CM,IM,PM,Po,VM,tx,ex,nx,ix,rx,sx,D0,N0,U0,F0,O0,Ef,Af,Rf,Sf,Io,PS,LS,z0,FS,Yu,VS,WS,qS,$S,JS,jS,If,Pf,aw,hw,dw,fw,pw,Z0,ul,wf,_w,vw,Lf,Df,bw,ox,ww,_r,Ju,Nf=Zr(()=>{Mf();Mf();k_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z_=`#ifdef USE_ALPHAHASH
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
#endif`,H_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X_=`#ifdef USE_AOMAP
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
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Q_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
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
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iv=`#ifdef USE_ANISOTROPY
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
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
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
#endif`,Fv=`uniform sampler2D dfgLUT;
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
}`,Ov=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$v=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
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
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ab=`#ifdef USE_NORMALMAP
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
#endif`,lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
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
}`,wb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ib=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform float backgroundBlurriness;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,jb=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,nM=`#define MATCAP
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
}`,iM=`#define MATCAP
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
}`,rM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,oM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,lM=`#define STANDARD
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
}`,cM=`#define STANDARD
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
}`,uM=`#define TOON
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
}`,hM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 color;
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
}`,gM=`uniform float rotation;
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
}`,xM=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:k_,alphahash_pars_fragment:z_,alphamap_fragment:H_,alphamap_pars_fragment:V_,alphatest_fragment:G_,alphatest_pars_fragment:W_,aomap_fragment:X_,aomap_pars_fragment:q_,batching_pars_vertex:Y_,batching_vertex:$_,begin_vertex:Z_,beginnormal_vertex:J_,bsdfs:K_,iridescence_fragment:Q_,bumpmap_pars_fragment:j_,clipping_planes_fragment:tv,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:rv,color_pars_fragment:sv,color_pars_vertex:ov,color_vertex:av,common:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:uv,displacementmap_vertex:hv,emissivemap_fragment:dv,emissivemap_pars_fragment:fv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:xv,envmap_pars_fragment:yv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Iv,envmap_vertex:vv,fog_vertex:bv,fog_pars_vertex:Mv,fog_fragment:Sv,fog_pars_fragment:wv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Fv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:kv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Vv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:$v,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Jv,morphinstance_vertex:Kv,morphcolor_vertex:Qv,morphnormal_vertex:jv,morphtarget_pars_vertex:tb,morphtarget_vertex:eb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:rb,normal_pars_vertex:sb,normal_vertex:ob,normalmap_pars_fragment:ab,clearcoat_normal_fragment_begin:lb,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:ub,iridescence_pars_fragment:hb,opaque_fragment:db,packing:fb,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:xb,roughnessmap_fragment:yb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:bb,shadowmap_vertex:Mb,shadowmask_pars_fragment:Sb,skinbase_vertex:wb,skinning_pars_vertex:Tb,skinning_vertex:Eb,skinnormal_vertex:Ab,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:Ib,tonemapping_pars_fragment:Pb,transmission_fragment:Lb,transmission_pars_fragment:Db,uv_pars_fragment:Nb,uv_pars_vertex:Ub,uv_vertex:Fb,worldpos_vertex:Ob,background_vert:Bb,background_frag:kb,backgroundCube_vert:zb,backgroundCube_frag:Hb,cube_vert:Vb,cube_frag:Gb,depth_vert:Wb,depth_frag:Xb,distance_vert:qb,distance_frag:Yb,equirect_vert:$b,equirect_frag:Zb,linedashed_vert:Jb,linedashed_frag:Kb,meshbasic_vert:Qb,meshbasic_frag:jb,meshlambert_vert:tM,meshlambert_frag:eM,meshmatcap_vert:nM,meshmatcap_frag:iM,meshnormal_vert:rM,meshnormal_frag:sM,meshphong_vert:oM,meshphong_frag:aM,meshphysical_vert:lM,meshphysical_frag:cM,meshtoon_vert:uM,meshtoon_frag:hM,points_vert:dM,points_frag:fM,shadow_vert:pM,shadow_frag:mM,sprite_vert:gM,sprite_frag:xM},dl=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ua(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new is(5,5,5),s=new mr({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Cs});s.uniforms.tEquirect.value=e;let o=new an(r,s),l=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Zn),new Eo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},$u=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Eo(1,10,null),this._boxMesh=new an(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Br||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};yM=256,P0=256,_M=512,Tf=class{constructor(t){this._cubeMapGenerator=new $u(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Xu(6/s),16),yM),l=Math.min(2*o,P0),c=2/l,u=2/o,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zu(o,!1,!1),n.texture.minFilter=Zn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vM());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(m.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Br||t.mapping===as?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Xu(r),P0),_M);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Bt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},vr={basic:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Wn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Wn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Wn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new se(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Wn([Bt.points,Bt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Wn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Wn([Bt.common,Bt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Wn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Wn([Bt.sprite,Bt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Wn([Bt.common,Bt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Wn([Bt.lights,Bt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};vr.physical={uniforms:Wn([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};qu={r:0,b:0,g:0},bM=new We,K0=new de;K0.set(-1,0,0,0,1,0,0,0,1);L0=256,AM=3,RM=20,Q0=256,j0=16,CM=3,IM=new rt,PM=new se,Po=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $u(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=IM}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,R=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,R===null&&(t.background=c.getClearColor(PM));let x=new Eo(n,r,p);return x.position.copy(l),x.update(c,t),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=g,c.autoClearStencil=_,t.background=R,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(L0,Xu(t))}_fromTexture(t,e){t.mapping===Br||t.mapping===as?this._setSize(t.image.length===0?L0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zu(t,!1,!1),n=Math.log2(t)-AM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=LM(),this._integrationMaterial=DM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/j0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-CM)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Q0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=NM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};VM={[qd]:"LINEAR_TONE_MAPPING",[Yd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[ja]:"ACES_FILMIC_TONE_MAPPING",[Jd]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[Zd]:"CUSTOM_TONE_MAPPING"};tx=new Vn,ex=new Fr(1,1),nx=new Oa(1),ix=new Aa,rx=new zc,sx=new Ua,D0=[],N0=[],U0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cS(e.type)}},Af=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=CS(e.type)}},Rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},Sf=/(\w+)(\])?(\[|\.)?/g;Io=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);IS(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};PS=37297,LS=0;z0=new de;FS={[qd]:"Linear",[Yd]:"Reinhard",[$d]:"Cineon",[ja]:"ACESFilmic",[Jd]:"AgX",[Kd]:"Neutral",[Zd]:"Custom"};Yu=new rt;VS=/^[ \t]*#include +<([\w\d./]+)>/gm;WS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;qS={[Qa]:"SHADOWMAP_TYPE_PCF",[Ao]:"SHADOWMAP_TYPE_VSM"};$S={[as]:"ENVMAP_MODE_REFRACTION"};JS={[ou]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[o0]:"ENVMAP_BLENDING_ADD"};jS=0,If=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pf(t),e.set(t,n)),n}},Pf=class{constructor(t){this.id=jS++,this.code=t,this.usedTimes=0}};aw=0;hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dw=`uniform sampler2D shadow_pass;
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
}`,fw=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],pw=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Z0=new We,ul=new rt,wf=new rt;_w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vw=`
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

}`,Lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mr({vertexShader:_w,fragmentShader:vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new Ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Df=class extends ur{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,p=null,m=null,f=null,g=null,_=null,R=typeof XRWebGLBinding<"u",x=new Lf,y={},I=e.getContextAttributes(),E=null,w=null,P=[],A=[],h=new he,C=null,z=null,N=new Hn;N.viewport=new Xe;let V=new Hn;V.viewport=new Xe;let Z=[N,V],b=new iu,W=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=P[lt];return at===void 0&&(at=new bo,P[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=P[lt];return at===void 0&&(at=new bo,P[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=P[lt];return at===void 0&&(at=new bo,P[lt]=at),at.getHandSpace()};function J(lt){let at=A.indexOf(lt.inputSource);if(at===-1)return;let Gt=P[at];Gt!==void 0&&(Gt.update(lt.inputSource,lt.frame,u||o),Gt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function $(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",j);for(let lt=0;lt<P.length;lt++){let at=A[lt];at!==null&&(A[lt]=null,P[lt].disconnect(at))}W=null,it=null,x.reset();for(let lt in y)delete y[lt];if(t.setRenderTarget(E),g=null,f=null,m=null,r=null,w=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(h.width,h.height,!1),z!==null){let lt=z.camera;lt.fov=z.fov,lt.zoom=z.zoom,lt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return m===null&&R&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",$),r.addEventListener("inputsourceschange",j),I.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(h),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,qt=null,Dt=null;I.depth&&(Dt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=I.stencil?yr:cr,qt=I.stencil?Ls:Gi);let ue={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};m=this.getBinding(),f=m.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new ai(f.textureWidth,f.textureHeight,{format:Xi,type:ti,depthTexture:new Fr(f.textureWidth,f.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Gt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,Gt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new ai(g.framebufferWidth,g.framebufferHeight,{format:Xi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(lt){for(let at=0;at<lt.removed.length;at++){let Gt=lt.removed[at],qt=A.indexOf(Gt);qt>=0&&(A[qt]=null,P[qt].disconnect(Gt))}for(let at=0;at<lt.added.length;at++){let Gt=lt.added[at],qt=A.indexOf(Gt);if(qt===-1){for(let ue=0;ue<P.length;ue++)if(ue>=A.length){A.push(Gt),qt=ue;break}else if(A[ue]===null){A[ue]=Gt,qt=ue;break}if(qt===-1)break}let Dt=P[qt];Dt&&Dt.connect(Gt)}}function K(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let at=lt.near,Gt=lt.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(Gt=x.depthFar)),b.near=V.near=N.near=at,b.far=V.far=N.far=Gt,(W!==b.near||it!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),W=b.near,it=b.far),b.layers.mask=lt.layers.mask|6,N.layers.mask=b.layers.mask&-5,V.layers.mask=b.layers.mask&-3;let qt=lt.parent,Dt=b.cameras;K(b,qt);for(let ue=0;ue<Dt.length;ue++)K(Dt[ue],qt);b.projectionMatrix.copy(N.projectionMatrix),b.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&lt.isPerspectiveCamera&&(z={camera:lt,fov:lt.fov,zoom:lt.zoom}),ut(lt,b,qt)};function ut(lt,at,Gt){Gt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(Gt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Oc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)},this.getCameraTexture=function(lt){return y[lt]};let vt=null;function Pt(lt,at){if(p=at.getViewerPose(u||o),_=at,p!==null){let Gt=p.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let qt=!1;Gt.length!==b.cameras.length&&(b.cameras.length=0,qt=!0);for(let _t=0;_t<Gt.length;_t++){let Ne=Gt[_t],_e=null;if(g!==null)_e=g.getViewport(Ne);else{let ln=m.getViewSubImage(f,Ne);_e=ln.viewport,_t===0&&(t.setRenderTargetTextures(w,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(w))}let fe=Z[_t];fe===void 0&&(fe=new Hn,fe.layers.enable(_t),fe.viewport=new Xe,Z[_t]=fe),fe.matrix.fromArray(Ne.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ne.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(_e.x,_e.y,_e.width,_e.height),_t===0&&(b.matrix.copy(fe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),qt===!0&&b.cameras.push(fe)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&R){m=n.getBinding();let _t=m.getDepthInformation(Gt[0]);_t&&_t.isValid&&_t.texture&&x.init(_t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&R){t.state.unbindTexture(),m=n.getBinding();for(let _t=0;_t<Gt.length;_t++){let Ne=Gt[_t].camera;if(Ne){let _e=y[Ne];_e||(_e=new Ba,y[Ne]=_e);let fe=m.getCameraImage(Ne);_e.sourceTexture=fe}}}}for(let Gt=0;Gt<P.length;Gt++){let qt=A[Gt],Dt=P[Gt];qt!==null&&Dt!==void 0&&Dt.update(qt,at,u||o)}vt&&vt(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let ee=new J0;ee.setAnimationLoop(Pt),this.setAnimationLoop=function(lt){vt=lt},this.dispose=function(){}}},bw=new We,ox=new de;ox.set(-1,0,0,0,1,0,0,0,1);ww=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_r=null;Ju=class{constructor(t={}){let{canvas:e=x0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:g=ti}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let R=g,x=new Set([pu,fu,du]),y=new Set([ti,Gi,Co,Ls,cu,uu]),I=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,h=[],C=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,V=!1,Z=null,b=null,W=null,it=null;this._outputColorSpace=Dn;let J=0,$=0,j=null,K=-1,ut=null,vt=new Xe,Pt=new Xe,ee=null,lt=new se(0),at=0,Gt=e.width,qt=e.height,Dt=1,ue=null,je=null,_t=new Xe(0,0,Gt,qt),Ne=new Xe(0,0,Gt,qt),_e=!1,fe=new ns,ln=new Gc,qe=!1,En=!1,Ve=new We,ei=new rt,dn=new Xe,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function An(){return j===null?Dt:1}let H=n;function vn(S,B){return e.getContext(S,B)}let De,Ue,At,tn,Kt,ae,D,M,q,ht,ft,Mt,Rt,ot,ct,Et,Ft,U,st,xt,St,Ct,Lt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let B="webgl2";if(H=vn(B,S),H===null)throw vn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),oe("WebGLRenderer: "+S.message),S}function kt(){De=new FM(H),De.init(),St=new yw(H,De),Ue=new TM(H,De,t,St),At=new gw(H,De),Ue.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),b=H.createFramebuffer(),W=H.createFramebuffer(),it=H.createFramebuffer(),tn=new kM(H),Kt=new nw,ae=new xw(H,De,At,Kt,Ue,St,tn),D=new UM(N),M=new B_(H),Ct=new SM(H,M),q=new OM(H,M,tn,Ct),ht=new HM(H,q,M,Ct,tn),U=new zM(H,Ue,ae),ct=new EM(Kt),ft=new ew(N,D,De,Ue,Ct,ct),Mt=new Mw(N,Kt),Rt=new rw,ot=new uw(De),Ft=new MM(N,D,At,ht,_,c),Et=new mw(N,ht,Ue),Lt=new Sw(H,tn,Ue,At),st=new wM(H,De,tn),xt=new BM(H,De,tn),tn.programs=ft.programs,N.capabilities=Ue,N.extensions=De,N.properties=Kt,N.renderLists=Rt,N.shadowMap=Et,N.state=At,N.info=tn}R!==ti&&(z=new GM(R,e.width,e.height,l,r,s));let yt=new Df(N,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=De.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=De.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(S){S===void 0||S===Dt||(Dt=S,this.setSize(Gt,qt,!1))},this.getSize=function(S){return S.set(Gt,qt)},this.setSize=function(S,B,tt=!0){if(yt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=S,qt=B,e.width=Math.floor(S*Dt),e.height=Math.floor(B*Dt),tt===!0&&(e.style.width=S+"px",e.style.height=B+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Gt*Dt,qt*Dt).floor()},this.setDrawingBufferSize=function(S,B,tt){Gt=S,qt=B,Dt=tt,e.width=Math.floor(S*tt),e.height=Math.floor(B*tt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(R===ti){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,B,tt,Y){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,B,tt,Y),At.viewport(vt.copy(_t).multiplyScalar(An()).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,B,tt,Y){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,B,tt,Y),At.scissor(Pt.copy(Ne).multiplyScalar(An()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){At.setScissorTest(_e=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){je=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,tt=!0){let Y=0;if(S){let G=!1;if(j!==null){let wt=j.texture.format;G=x.has(wt)}if(G){let wt=j.texture.type,Ot=y.has(wt),Tt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),jt=Tt.r,Qt=Tt.g,Me=Tt.b;Ot?(I[0]=jt,I[1]=Qt,I[2]=Me,I[3]=Nt,H.clearBufferuiv(H.COLOR,0,I)):(E[0]=jt,E[1]=Qt,E[2]=Me,E[3]=Nt,H.clearBufferiv(H.COLOR,0,E))}else Y|=H.COLOR_BUFFER_BIT}B&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),z!==null&&z.dispose(),Ft.dispose(),Rt.dispose(),ot.dispose(),ae.dispose(),Kt.dispose(),D.dispose(),ht.dispose(),q.dispose(),Ct.dispose(),Lt.dispose(),ft.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Us),yt.removeEventListener("sessionend",Oo),Si.stop()};function ne(S){S.preventDefault(),hf("WebGLRenderer: Context Lost."),V=!0}function Wt(){hf("WebGLRenderer: Context Restored."),V=!1;let S=tn.autoReset,B=Et.enabled,tt=Et.autoUpdate,Y=Et.needsUpdate,G=Et.type;kt(),tn.autoReset=S,Et.enabled=B,Et.autoUpdate=tt,Et.needsUpdate=Y,Et.type=G}function It(S){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ce(S){let B=S.target;B.removeEventListener("dispose",ce),Be(B)}function Be(S){cn(S),Kt.remove(S)}function cn(S){let B=Kt.get(S).programs;B!==void 0&&(B.forEach(function(tt){ft.releaseProgram(tt)}),(S.isShaderMaterial||S.isNodeMaterial)&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,tt,Y,G,wt){B===null&&(B=Xn);let Ot=G.isMesh&&G.matrixWorld.determinantAffine()<0,Tt=hs(S,B,tt,Y,G);At.setMaterial(Y,Ot);let Nt=tt.index,jt=1;if(Y.wireframe===!0){if(Nt=q.getWireframeAttribute(tt),Nt===void 0)return;jt=2}let Qt=tt.drawRange,Me=tt.attributes.position,$t=Qt.start*jt,me=(Qt.start+Qt.count)*jt;wt!==null&&($t=Math.max($t,wt.start*jt),me=Math.min(me,(wt.start+wt.count)*jt)),Nt!==null?($t=Math.max($t,0),me=Math.min(me,Nt.count)):Me!=null&&($t=Math.max($t,0),me=Math.min(me,Me.count));let xe=me-$t;if(xe<0||xe===1/0)return;Ct.setup(G,Y,Tt,tt,Nt);let ke,Pe=st;if(Nt!==null&&(ke=M.get(Nt),Pe=xt,Pe.setIndex(ke)),G.isMesh)Y.wireframe===!0?(At.setLineWidth(Y.wireframeLinewidth*An()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if(G.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),At.setLineWidth(ze*An()),G.isLineSegments?Pe.setMode(H.LINES):G.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else G.isPoints?Pe.setMode(H.POINTS):G.isSprite&&Pe.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,Xt=G._multiDrawCounts,bn=G._multiDrawCount,Se=Nt?M.get(Nt).bytesPerElement:1,Mn=Kt.get(Y).currentProgram.getUniforms();for(let un=0;un<bn;un++)Mn.setValue(H,"_gl_DrawID",un),Pe.render(ze[un]/Se,Xt[un])}else if(G.isInstancedMesh)Pe.renderInstances($t,xe,G.count);else if(tt.isInstancedBufferGeometry){let ze=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Xt=Math.min(tt.instanceCount,ze);Pe.renderInstances($t,xe,Xt)}else Pe.render($t,xe)};function Yi(S,B,tt,Y){Z!==null&&S.isNodeMaterial&&Z.setObject(Y,S),qe===!0&&ct.setState(S,tt,!1),S.transparent===!0&&S.side===ci&&S.forceSinglePass===!1?(S.side=Un,S.needsUpdate=!0,Fn(S,B,Y),S.side=gr,S.needsUpdate=!0,Fn(S,B,Y),S.side=ci):Fn(S,B,Y)}this.compile=function(S,B,tt=null){tt===null&&(tt=S),Z!==null&&Z.renderStart(S,B,tt),A=ot.get(tt),A.init(B),C.push(A),tt.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),S!==tt&&S.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),Z!==null&&Z.updateLights(A.state.lightsArray),En=this.localClippingEnabled,qe=ct.init(this.clippingPlanes,En),qe===!0&&ct.setGlobalState(this.clippingPlanes,B),Z!==null&&Et.render(A.state.shadowsArray,tt,B);let Y=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let wt=G.material;if(wt)if(Array.isArray(wt))for(let Ot=0;Ot<wt.length;Ot++){let Tt=wt[Ot];Yi(Tt,tt,B,G),Y.add(Tt)}else Yi(wt,tt,B,G),Y.add(wt)}),A=C.pop(),Z!==null&&Z.renderEnd(),Y},this.compileAsync=function(S,B,tt=null){let Y=this.compile(S,B,tt);return new Promise(G=>{function wt(){if(Y.forEach(function(Ot){let Nt=Kt.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Ot)}),Y.size===0){G(S);return}setTimeout(wt,10)}De.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Mi=null;function $i(S){Mi&&Mi(S)}function Us(){Si.stop()}function Oo(){Si.start()}let Si=new J0;Si.setAnimationLoop($i),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(S){Mi=S,yt.setAnimationLoop(S),S===null?Si.stop():Si.start()},yt.addEventListener("sessionstart",Us),yt.addEventListener("sessionend",Oo),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(S,B);let tt=yt.enabled===!0&&yt.isPresenting===!0,Y=z!==null&&(j===null||tt)&&z.begin(N,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(B),B=yt.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,B,j),A=ot.get(S,C.length),A.init(B),A.state.textureUnits=ae.getTextureUnits(),C.push(A),Ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ln.setFromArrayCamera(B):fe.setFromProjectionMatrix(Ve,vi,B.reversedDepth),En=this.localClippingEnabled,qe=ct.init(this.clippingPlanes,En),P=Rt.get(S,h.length),P.init(),h.push(P),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ot=N.xr.getDepthSensingMesh();Ot!==null&&kr(Ot,B,-1/0,N.sortObjects)}kr(S,B,0,N.sortObjects),P.finish(),Z!==null&&Z.updateLights(A.state.lightsArray),N.sortObjects===!0&&P.sort(ue,je),qn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,qn&&Ft.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),qe===!0&&ct.beginShadows();let G=A.state.shadowsArray;if(Et.render(G,S,B),qe===!0&&ct.endShadows(),(Y&&z.hasRenderPass())===!1){let Ot=P.opaque,Tt=P.transmissive;if(A.setupLights(),B.isArrayCamera){let Nt=B.cameras;if(Tt.length>0)for(let jt=0,Qt=Nt.length;jt<Qt;jt++){let Me=Nt[jt];sn(Ot,Tt,S,Me)}qn&&Ft.render(S);for(let jt=0,Qt=Nt.length;jt<Qt;jt++){let Me=Nt[jt];Fs(P,S,Me,Me.viewport)}}else Tt.length>0&&sn(Ot,Tt,S,B),qn&&Ft.render(S),Fs(P,S,B)}j!==null&&$===0&&(ae.updateMultisampleRenderTarget(j),ae.updateRenderTargetMipmap(j)),Y&&z.end(N),S.isScene===!0&&S.onAfterRender(N,S,B),Ct.resetDefaultState(),K=-1,ut=null,C.pop(),C.length>0?(A=C[C.length-1],ae.setTextureUnits(A.state.textureUnits),qe===!0&&ct.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,Z!==null&&Z.renderEnd()};function kr(S,B,tt,Y){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)tt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Ot=B.isArrayCamera?ln:fe;if(!S.frustumCulled||S.intersectsFrustum(Ot)){Y&&dn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ve);let Tt=ht.update(S),Nt=S.material;Nt.visible&&P.push(S,Tt,Nt,tt,dn.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Ot=B.isArrayCamera?ln:fe;if(!S.frustumCulled||S.intersectsFrustum(Ot)){let Tt=ht.update(S),Nt=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dn.copy(S.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),dn.copy(Tt.boundingSphere.center)),dn.applyMatrix4(S.matrixWorld).applyMatrix4(Ve)),Array.isArray(Nt)){let jt=Tt.groups;for(let Qt=0,Me=jt.length;Qt<Me;Qt++){let $t=jt[Qt],me=Nt[$t.materialIndex];me&&me.visible&&P.push(S,Tt,me,tt,dn.z,$t,B)}}else Nt.visible&&P.push(S,Tt,Nt,tt,dn.z,null,B)}}}let wt=S.children;for(let Ot=0,Tt=wt.length;Ot<Tt;Ot++)kr(wt[Ot],B,tt,Y)}function Fs(S,B,tt,Y){let{opaque:G,transmissive:wt,transparent:Ot}=S;A.setupLightsView(tt),qe===!0&&ct.setGlobalState(N.clippingPlanes,tt),Y&&At.viewport(vt.copy(Y)),G.length>0&&cs(G,B,tt),wt.length>0&&cs(wt,B,tt),Ot.length>0&&cs(Ot,B,tt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function sn(S,B,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let $t=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new ai(1,1,{generateMipmaps:!0,type:$t?Wi:ti,minFilter:Ps,samples:Math.max(4,Ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let wt=A.state.transmissionRenderTarget[Y.id],Ot=Y.viewport||vt;wt.setSize(Ot.z*N.transmissionResolutionScale,Ot.w*N.transmissionResolutionScale);let Tt=N.getRenderTarget(),Nt=N.getActiveCubeFace(),jt=N.getActiveMipmapLevel();N.setRenderTarget(wt),N.getClearColor(lt),at=N.getClearAlpha(),at<1&&N.setClearColor(16777215,.5),N.clear(),qn&&Ft.render(tt);let Qt=N.toneMapping;N.toneMapping=xr;let Me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),qe===!0&&ct.setGlobalState(N.clippingPlanes,Y),cs(S,tt,Y),ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt),De.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let me=0,xe=B.length;me<xe;me++){let ke=B[me],{object:Pe,geometry:ze,material:Xt,group:bn}=ke;if(Xt.side===ci&&Pe.layers.test(Y.layers)){let Se=Xt.side;Xt.side=Un,Xt.needsUpdate=!0,pl(Pe,tt,Y,ze,Xt,bn),Xt.side=Se,Xt.needsUpdate=!0,$t=!0}}$t===!0&&(ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt))}N.setRenderTarget(Tt,Nt,jt),N.setClearColor(lt,at),Me!==void 0&&(Y.viewport=Me),N.toneMapping=Qt}function cs(S,B,tt){let Y=B.isScene===!0?B.overrideMaterial:null;for(let G=0,wt=S.length;G<wt;G++){let Ot=S[G],{object:Tt,geometry:Nt,group:jt}=Ot,Qt=Ot.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Tt.layers.test(tt.layers)&&pl(Tt,B,tt,Nt,Qt,jt)}}function pl(S,B,tt,Y,G,wt){Z!==null&&G.isNodeMaterial&&Z.setObject(S,G),S.onBeforeRender(N,B,tt,Y,G,wt),S.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(N,B,tt,Y,S,wt),G.transparent===!0&&G.side===ci&&G.forceSinglePass===!1?(G.side=Un,G.needsUpdate=!0,N.renderBufferDirect(tt,B,Y,G,S,wt),G.side=gr,G.needsUpdate=!0,N.renderBufferDirect(tt,B,Y,G,S,wt),G.side=ci):N.renderBufferDirect(tt,B,Y,G,S,wt),S.onAfterRender(N,B,tt,Y,G,wt)}function Rn(S){let B=0;for(let tt of S)tt.texture!==null&&B++;return B}function Fn(S,B,tt){B.isScene!==!0&&(B=Xn);let Y=Kt.get(S),G=A.state.lights,wt=A.state.shadowsArray,Ot=G.state.version,Tt=ft.getParameters(S,G.state,wt,B,tt,A.state.lightProbeGridArray),Nt=ft.getProgramCacheKey(Tt),jt=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Qt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=D.get(S.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,jt===void 0&&(S.addEventListener("dispose",ce),jt=new Map,Y.programs=jt,Y.programVariants=new Map);let Me=jt.get(Nt);if(Me!==void 0){if(Y.currentProgram===Me&&Y.lightsStateVersion===Ot)return us(S,Tt),Me}else Tt.uniforms=ft.getUniforms(S),Z!==null&&S.isNodeMaterial&&Z.build(S,tt,Tt),S.onBeforeCompile(Tt,N),Me=ft.acquireProgram(Tt,Nt),jt.set(Nt,Me),Y.uniforms=Tt.uniforms;let $t=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($t.clippingPlanes=ct.uniform),us(S,Tt),Y.needsLights=zr(S),Y.lightsStateVersion=Ot,Y.needsLights&&($t.ambientLightColor.value=G.state.ambient,$t.sunLights.value=G.state.sun,$t.sunLightShadows.value=G.state.sunShadow,$t.directionalLights.value=G.state.directional,$t.directionalLightShadows.value=G.state.directionalShadow,$t.spotLights.value=G.state.spot,$t.spotLightShadows.value=G.state.spotShadow,$t.rectAreaLights.value=G.state.rectArea,$t.ltc_1.value=G.state.rectAreaLTC1,$t.ltc_2.value=G.state.rectAreaLTC2,$t.pointLights.value=G.state.point,$t.pointLightShadows.value=G.state.pointShadow,$t.hemisphereLights.value=G.state.hemi,$t.sunShadowMatrix.value=G.state.sunShadowMatrix,$t.sunShadowCascade.value=G.state.sunShadowCascade,$t.directionalShadowMatrix.value=G.state.directionalShadowMatrix,$t.spotLightMatrix.value=G.state.spotLightMatrix,$t.spotLightMap.value=G.state.spotLightMap,$t.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.numLightProbeGrids=Rn(A.state.lightProbeGridArray),Y.currentProgram=Me,Y.uniformsList=null,Me}function wi(S,B,tt,Y,G){let wt=Kt.get(S),Ot=wt.currentProgram.id+","+Y+","+G,Tt=wt.programVariants.get(Ot);return Tt===void 0?(Tt=Fn(S,B,tt),wt.programVariants.set(Ot,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=Y,wt.toneMapping=G),Tt}function Os(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Io.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function us(S,B){let tt=Kt.get(S);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function hs(S,B,tt,Y,G){B.isScene!==!0&&(B=Xn),ae.resetTextureUnits();let wt=B.fog,Ot=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Tt=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ee.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,jt=D.get(Y.envMap||Ot,Nt),Qt=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Me=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),$t=!!tt.morphAttributes.position,me=!!tt.morphAttributes.normal,xe=!!tt.morphAttributes.color,ke=xr;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=N.toneMapping);let Pe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ze=Pe!==void 0?Pe.length:0,Xt=Kt.get(Y),bn=A.state.lights;if(qe===!0&&(En===!0||S!==ut)){let He=S===ut&&Y.id===K;ct.setState(Y,S,He)}let Se=!1,Mn=!1;Y.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==bn.state.version||G.isBatchedMesh&&Xt.batching===!1||!G.isBatchedMesh&&Xt.batching===!0||G.isBatchedMesh&&Xt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Xt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Xt.instancing===!1||!G.isInstancedMesh&&Xt.instancing===!0||G.isSkinnedMesh&&Xt.skinning===!1||!G.isSkinnedMesh&&Xt.skinning===!0||G.isInstancedMesh&&Xt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Xt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Xt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Xt.instancingMorph===!1&&G.morphTexture!==null||Xt.envMap!==jt||Y.fog===!0&&Xt.fog!==wt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ct.numPlanes||Xt.numIntersection!==ct.numIntersection)||Xt.vertexAlphas!==Qt||Xt.vertexTangents!==Me||Xt.morphTargets!==$t||Xt.morphNormals!==me||Xt.morphColors!==xe||Xt.morphTargetsCount!==ze||Xt.numLightProbeGrids!==Rn(A.state.lightProbeGridArray)?Se=!0:(Xt.outputColorSpace!==Tt||Xt.toneMapping!==ke)&&(Mn=!0):(Se=!0,Xt.__version=Y.version);let un=Xt.currentProgram;(Se===!0||Mn===!0)&&(un=Mn===!0?wi(Y,B,G,Tt,ke):Fn(Y,B,G),Z&&Y.isNodeMaterial&&Z.onUpdateProgram(Y,un,Xt));let hi=!1,Ae=!1,Ti=!1,ge=un.getUniforms(),on=Xt.uniforms;if(At.useProgram(un.program)&&(hi=!0,Ae=!0,Ti=!0),Y.id!==K&&(K=Y.id,Ae=!0),hi||ut!==S){At.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ge.setValue(H,"projectionMatrix",S.projectionMatrix),ge.setValue(H,"viewMatrix",S.matrixWorldInverse);let hn=ge.map.cameraPosition;hn!==void 0&&hn.setValue(H,ei.setFromMatrixPosition(S.matrixWorld)),Ue.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),ut!==S&&(ut=S,Ae=!0,Ti=!0)}if(Xt.needsLights&&(bn.state.sunShadowMap.length>0&&ge.setValue(H,"sunShadowMap",bn.state.sunShadowMap,ae),bn.state.directionalShadowMap.length>0&&ge.setValue(H,"directionalShadowMap",bn.state.directionalShadowMap,ae),bn.state.spotShadowMap.length>0&&ge.setValue(H,"spotShadowMap",bn.state.spotShadowMap,ae),bn.state.pointShadowMap.length>0&&ge.setValue(H,"pointShadowMap",bn.state.pointShadowMap,ae)),G.isSkinnedMesh){ge.setOptional(H,G,"bindMatrix"),ge.setOptional(H,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ge.setValue(H,"boneTexture",He.boneTexture,ae))}G.isBatchedMesh&&(ge.setOptional(H,G,"batchingTexture"),ge.setValue(H,"batchingTexture",G._matricesTexture,ae),ge.setOptional(H,G,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",G._indirectTexture,ae),ge.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",G._colorsTexture,ae));let gn=tt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&U.update(G,tt,un),(Ae||Xt.receiveShadow!==G.receiveShadow)&&(Xt.receiveShadow=G.receiveShadow,ge.setValue(H,"receiveShadow",G.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(on.envMapIntensity.value=B.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Tw()),Ae){if(ge.setValue(H,"toneMappingExposure",N.toneMappingExposure),Xt.needsLights&&Bo(on,Ti),wt&&Y.fog===!0&&Mt.refreshFogUniforms(on,wt),Mt.refreshMaterialUniforms(on,Y,Dt,qt,A.state.transmissionRenderTarget[S.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let He=w,hn=0;for(let Cn of A.state.lightProbeGridArray)Cn.texture!==null&&(He.textures[hn]=Cn.texture,He.min[hn]=Cn.boundingBox.min,He.max[hn]=Cn.boundingBox.max,He.resolution[hn]=Cn.resolution,He.intensity[hn]=Cn.intensity,hn++);for(let Cn in He)He[Cn].length=hn;on.probesSH.value=He.textures,on.probesMin.value=He.min,on.probesMax.value=He.max,on.probesResolution.value=He.resolution,on.probesIntensity.value=He.intensity}Io.upload(H,Os(Xt),on,ae)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Io.upload(H,Os(Xt),on,ae),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(H,"center",G.center),ge.setValue(H,"modelViewMatrix",G.modelViewMatrix),ge.setValue(H,"normalMatrix",G.normalMatrix),ge.setValue(H,"modelMatrix",G.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let hn=0,Cn=He.length;hn<Cn;hn++){let ko=He[hn];Lt.update(ko,un),Lt.bind(ko,un)}}return un}function Bo(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function zr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,B,tt){let Y=Kt.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Kt.get(S.texture).__webglTexture=B,Kt.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let tt=Kt.get(S);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,tt=0){j=S,J=B,$=tt;let Y=null,G=!1,wt=!1;if(S){let Tt=Kt.get(S);if(Tt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),vt.copy(S.viewport),Pt.copy(S.scissor),ee=S.scissorTest,At.viewport(vt),At.scissor(Pt),At.setScissorTest(ee),K=-1;return}else if(Tt.__webglFramebuffer===void 0)ae.setupRenderTarget(S);else if(Tt.__hasExternalTextures)ae.rebindTextures(S,Kt.get(S.texture).__webglTexture,Kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qt=S.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&Kt.has(Qt)&&(S.width!==Qt.image.width||S.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(wt=!0);let jt=Kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(jt[B])?Y=jt[B][tt]:Y=jt[B],G=!0):S.samples>0&&ae.useMultisampledRTT(S)===!1?Y=Kt.get(S).__webglMultisampledFramebuffer:Array.isArray(jt)?Y=jt[tt]:Y=jt,vt.copy(S.viewport),Pt.copy(S.scissor),ee=S.scissorTest}else vt.copy(_t).multiplyScalar(Dt).round(),Pt.copy(Ne).multiplyScalar(Dt).round(),ee=_e;if(tt!==0&&(Y=b),At.bindFramebuffer(H.FRAMEBUFFER,Y)&&At.drawBuffers(S,Y),At.viewport(vt),At.scissor(Pt),At.setScissorTest(ee),G){let Tt=Kt.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,tt)}else if(wt){let Tt=B;for(let Nt=0;Nt<S.textures.length;Nt++){let jt=Kt.get(S.textures[Nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Nt,jt.__webglTexture,tt,Tt)}}else if(S!==null&&tt!==0){let Tt=Kt.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,tt)}K=-1};function Zi(S){let B=Kt.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=Ue.textureFormatReadable(S.format),B.__typeReadable=Ue.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,tt,Y,G,wt,Ot,Tt=0){if(!(S&&S.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let jt=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);try{let Qt=S.textures[Tt],Me=Qt.format,$t=Qt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let me=Zi(Qt);if(me.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-Y&&tt>=0&&tt<=S.height-G&&H.readPixels(B,tt,Y,G,St.convert(Me),St.convert($t),wt)}finally{At.bindFramebuffer(H.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(S,B,tt,Y,G,wt,Ot,Tt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(B>=0&&B<=S.width-Y&&tt>=0&&tt<=S.height-G){let jt=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Nt);let Qt=S.textures[Tt],Me=Qt.format,$t=Qt.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let me=Zi(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,xe),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),H.readPixels(B,tt,Y,G,St.convert(Me),St.convert($t),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(H.READ_FRAMEBUFFER,jt);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _0(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,xe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(xe),H.deleteSync(ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,tt=0){let Y=Math.pow(2,-tt),G=Math.floor(S.image.width*Y),wt=Math.floor(S.image.height*Y),Ot=B!==null?B.x:0,Tt=B!==null?B.y:0;ae.setTexture2D(S,0),At.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,Ot,Tt,G,wt),At.unbindTexture()},this.copyTextureToTexture=function(S,B,tt=null,Y=null,G=0,wt=0){let Ot,Tt,Nt,jt,Qt,Me,$t,me,xe,ke=S.isCompressedTexture?S.mipmaps[wt]:S.image;if(tt!==null)Ot=tt.max.x-tt.min.x,Tt=tt.max.y-tt.min.y,Nt=tt.isBox3?tt.max.z-tt.min.z:1,jt=tt.min.x,Qt=tt.min.y,Me=tt.isBox3?tt.min.z:0;else{let ge=Math.pow(2,-G);Ot=Math.floor(S.width*ge),Tt=Math.floor(S.height*ge),S.isDataArrayTexture?Nt=ke.depth:S.isData3DTexture?Nt=Math.floor(ke.depth*ge):Nt=1,jt=0,Qt=0,Me=0}Y!==null?($t=Y.x,me=Y.y,xe=Y.z):($t=0,me=0,xe=0);let Pe=St.convert(B.format),ze=St.convert(B.type),Xt;B.isData3DTexture?(ae.setTexture3D(B,0),Xt=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ae.setTexture2DArray(B,0),Xt=H.TEXTURE_2D_ARRAY):(ae.setTexture2D(B,0),Xt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let bn=At.getParameter(H.UNPACK_ROW_LENGTH),Se=At.getParameter(H.UNPACK_IMAGE_HEIGHT),Mn=At.getParameter(H.UNPACK_SKIP_PIXELS),un=At.getParameter(H.UNPACK_SKIP_ROWS),hi=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,jt),At.pixelStorei(H.UNPACK_SKIP_ROWS,Qt),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let Ae=S.isDataArrayTexture||S.isData3DTexture,Ti=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let ge=Kt.get(S),on=Kt.get(B),gn=Kt.get(ge.__renderTarget),He=Kt.get(on.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,gn.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let hn=0;hn<Nt;hn++)Ae&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(S).__webglTexture,G,Me+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(B).__webglTexture,wt,xe+hn)),H.blitFramebuffer(jt,Qt,jt+Ot,Qt+Tt,$t,me,$t+Ot,me+Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Kt.has(S)){let ge=Kt.get(S),on=Kt.get(B);At.bindFramebuffer(H.READ_FRAMEBUFFER,W),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,it);for(let gn=0;gn<Nt;gn++)Ae?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.__webglTexture,G,Me+gn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,G),Ti?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,wt,xe+gn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,wt),G!==0?H.blitFramebuffer(jt,Qt,jt+Ot,Qt+Tt,$t,me,$t+Ot,me+Tt,H.COLOR_BUFFER_BIT,H.NEAREST):Ti?H.copyTexSubImage3D(Xt,wt,$t,me,xe+gn,jt,Qt,Ot,Tt):H.copyTexSubImage2D(Xt,wt,$t,me,jt,Qt,Ot,Tt);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ti?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(Xt,wt,$t,me,xe,Ot,Tt,Nt,Pe,ze,ke.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Xt,wt,$t,me,xe,ke.width,ke.height,Nt,Pe,ke.data):H.texSubImage3D(Xt,wt,$t,me,xe,Ot,Tt,Nt,Pe,ze,ke):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,$t,me,Ot,Tt,Pe,ze,ke.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,$t,me,ke.width,ke.height,Pe,ke.data):H.texSubImage2D(H.TEXTURE_2D,wt,$t,me,Ot,Tt,Pe,ze,ke);At.pixelStorei(H.UNPACK_ROW_LENGTH,bn),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),At.pixelStorei(H.UNPACK_SKIP_PIXELS,Mn),At.pixelStorei(H.UNPACK_SKIP_ROWS,un),At.pixelStorei(H.UNPACK_SKIP_IMAGES,hi),wt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Xt),At.unbindTexture()},this.initRenderTarget=function(S){Kt.get(S).__webglFramebuffer===void 0&&ae.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ae.setTextureCube(S,0):S.isData3DTexture?ae.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ae.setTexture2DArray(S,0):ae.setTexture2D(S,0),At.unbindTexture()},this.resetState=function(){J=0,$=0,j=null,At.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}});function No(i){return new Xa({color:0,emissive:16777215,emissiveIntensity:i})}var ju,ax=Zr(()=>{Nf();ju=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new is;t.deleteAttribute("uv");let e=new Or({side:Un}),n=new Or,r=new Rs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new an(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Na(t,n,6),l=new Gn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new an(t,No(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new an(t,No(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new an(t,No(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new an(t,No(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let f=new an(t,No(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let g=new an(t,No(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function ux(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function Uf(i){let t=ux(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return th[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function Aw(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function lx(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":""].join("|")}function Rw(i,t){let e=Aw(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=ux(i.tex),o=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!o&&!l),u=!s&&!c&&!o&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:o,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c||!i.n||i.carcSide),decal:c,wallPlaster:u},vColor:r.hex}}function cx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Fo(i,t,e,n,r,s,o,l,c,u,p){let m=e[0]-t[0],f=e[1]-t[1],g=e[2]-t[2],_=n[0]-t[0],R=n[1]-t[1],x=n[2]-t[2],y=f*x-g*R,I=g*_-m*x,E=m*R-f*_;if(y*r+I*s+E*o<0){let h=e;e=n,n=h}let w=l(t),P=l(e),A=l(n);i.pos.push(t[0]*Je,t[1]*Je,t[2]*Je,e[0]*Je,e[1]*Je,e[2]*Je,n[0]*Je,n[1]*Je,n[2]*Je),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(w[0],w[1],P[0],P[1],A[0],A[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function Cw(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let E=r[1][0]-r[0][0],w=r[1][1]-r[0][1],P=r[1][2]-r[0][2],A=r[2][0]-r[0][0],h=r[2][1]-r[0][1],C=r[2][2]-r[0][2],z=w*C-P*h,N=P*A-E*C,V=E*h-w*A,Z=Math.hypot(z,N,V);Z>1e-6&&(s=z/Z,o=N/Z,l=V/Z)}let c=Math.abs(s),u=Math.abs(o),p=Math.abs(l),m=1/Math.max(.05,e),f=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,g=E=>{if(f){let h=(E[0]-f.o[0])*Je,C=(E[1]-f.o[1])*Je,z=(E[2]-f.o[2])*Je,N=(h*f.ux[0]+C*f.ux[1]+z*f.ux[2])*m,V=(h*f.uy[0]+C*f.uy[1]+z*f.uy[2])*m;return[N,V]}let w=E[0]*Je,P=E[1]*Je,A=E[2]*Je;return p>=c&&p>=u?[w*m,P*m]:c>=u?[P*m,A*m]:[w*m,A*m]},_=1,R=1,x=1;if(i.matSpec.vertexColors&&(Uo.set(n),t.tag?.part==="front"&&!cx(r)&&!t.hole&&(t.stroke?Uo.multiplyScalar(.92):t.fine&&t.noEdge&&Uo.multiplyScalar(.82)),_=Uo.r,R=Uo.g,x=Uo.b),cx(r)){let E=[r[0],r[1],r[2],r[3]],w=[r[5],r[8],r[7],r[6]];for(let P=0;P<4;P++){let A=(P+1)%4;Fo(i,E[P],E[A],w[A],s,o,l,g,_,R,x),Fo(i,E[P],w[A],w[P],s,o,l,g,_,R,x)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let E=r.map(w=>{let P=y[0],A=1/0;for(let h of y){let C=(h[0]-w[0])**2+(h[1]-w[1])**2+(h[2]-w[2])**2;C<A&&(A=C,P=h)}return P});for(let w=0;w<4;w++){let P=(w+1)%4;Fo(i,r[w],r[P],E[P],s,o,l,g,_,R,x),Fo(i,r[w],E[P],E[w],s,o,l,g,_,R,x)}return}if(r.length>=4){let E=[];for(let w of r)(!E.length||Math.hypot(w[0]-E[E.length-1][0],w[1]-E[E.length-1][1],w[2]-E[E.length-1][2])>.1)&&E.push(w);if(E.length>=2&&Math.hypot(E[0][0]-E[E.length-1][0],E[0][1]-E[E.length-1][1],E[0][2]-E[E.length-1][2])<.1&&E.pop(),E.length>=3){let w=E.map(A=>p>=c&&p>=u?new he(A[0],A[1]):c>=u?new he(A[1],A[2]):new he(A[0],A[2])),P=Va.triangulateShape(w,[]);if(P.length>0){for(let[A,h,C]of P)Fo(i,E[A],E[h],E[C],s,o,l,g,_,R,x);return}}}let I=r[0];for(let E=1;E<r.length-1;E++)Fo(i,I,r[E],r[E+1],s,o,l,g,_,R,x)}var Je,th,Uo,eh,hx=Zr(()=>{Nf();ax();vm();Fp();Je=.001,th={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Uo=new se;eh=class{constructor(t,e){Ge(this,"renderer");Ge(this,"threeScene");Ge(this,"camera");Ge(this,"pmrem");Ge(this,"envRT");Ge(this,"keyLight");Ge(this,"hemiLight");Ge(this,"fillLight");Ge(this,"roomLight");Ge(this,"loader");Ge(this,"texCache",new Map);Ge(this,"roughCache",new Map);Ge(this,"matCache",new Map);Ge(this,"rootGroup",new jn);Ge(this,"ceilingGroup",new jn);Ge(this,"wallGroups",new Map);Ge(this,"virtWallMeta",new Map);Ge(this,"stubGroups",new Map);Ge(this,"hungGroups",new Map);Ge(this,"builtFor",null);Ge(this,"surroundFloor",null);Ge(this,"lastDark",null);Ge(this,"lastLights",null);Ge(this,"lastLevel",-1);Ge(this,"onTexReady");Ge(this,"drawCalls",0);this.onTexReady=e;let n=new Ju({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=Dn,n.toneMapping=ja,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=su,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Es;r.background=new se("#f3efe8"),this.threeScene=r,this.pmrem=new Po(n),this.envRT=this.pmrem.fromScene(new ju,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new Hn(46,1,.08,45),this.hemiLight=new $a("#faf6ee","#c4b6a2",.38),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new To("#fff4e0",1.75),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new To("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Rs("#ffe8c2",.55,7.5,1.6),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new Ya}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=Uf(t);if(n){let s=th[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=Dn,o.wrapS=Vi,o.wrapT=Vi;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Ph(t)&&typeof document<"u"){let s=Np(t);if(s){let o=new Fa(s);o.colorSpace=Dn,o.wrapS=Vi,o.wrapT=Vi;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=th[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=qi,r.wrapS=Vi,r.wrapT=Vi;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=lx(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?Uf(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",_=new Or({color:new se(t.color),emissive:new se(t.color),emissiveIntensity:g?.92:1.35,roughness:.4,metalness:0,side:ci});return this.matCache.set(e,_),_}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"?.22:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,p=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:c?.14:t.frontSatin?.1:.04,m=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18,f=new Wa({color:new se(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:p,clearcoatRoughness:m,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?ci:gr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,f),f}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(E,w)=>{let P=E.get(w);return P||(P=new Map,E.set(w,P)),P},u=(E,w,P)=>{if(w.hitOnly)return;let{spec:A,vColor:h}=Rw(w,P);if(A.alpha<=.01)return;let C=lx(A),z=E.get(C);z||(z={pos:[],norm:[],uv:[],col:[],matSpec:A},E.set(C,z));let N=A.texKey?Uf(A.texKey):null,V=N?th[N].tileM:A.texKey?(Ph(A.texKey)?.def?.tileW||600)*Je:1;Cw(z,w,V,h)};for(let E of t.objs){let w=!!(E.dress&&E.dress.startsWith("led:"));if(E.ceiling){for(let z of E.faces)u(r,z,w);continue}let P=E.wi!==void 0?E.wi:E.faces.find(z=>z.tag&&z.tag.wi!==void 0)?.tag?.wi;E.virtWall&&P!==void 0&&this.virtWallMeta.set(P,E.virtWall);let A=(E.layer===1||E.layer===1.5||E.layer===2)&&!E.unitId&&P!==void 0,h;if(E.unitId&&t.units.has(E.unitId)){let z=t.units.get(E.unitId),N=z.u,V=Math.min(...E.faces.flatMap(b=>(b.p||[]).map(W=>W[2])));(N.kind==="wall"||N.kind==="wfiller"||N.kind==="hood"||/hood|shelf|shelves/i.test(String(N.kind)))&&V>900&&!N.ward&&(h=z.wi)}let C=E.surround?n:A?c(s,P):h!==void 0?c(l,h):e;for(let z of E.faces)u(C,z,w)}for(let E of t.trim){let w=c(s,E.wi);for(let P of E.faces)u(w,P,!1)}for(let E of t.segs){if(E.isl)continue;let w=(A,h,C)=>[E.a[0]+E.dir[0]*A+E.n[0]*h,E.a[1]+E.dir[1]*A+E.n[1]*h,C],P=c(o,E.wi);for(let A of pm(E,w))u(P,A,!1)}let p=(E,w,P)=>{for(let A of E.values()){if(A.pos.length===0)continue;let h=new pr;h.setAttribute("position",new Nn(A.pos,3)),h.setAttribute("normal",new Nn(A.norm,3)),h.setAttribute("uv",new Nn(A.uv,2)),A.matSpec.vertexColors&&A.col.length===A.pos.length&&h.setAttribute("color",new Nn(A.col,3));let C=this.getMaterial(A.matSpec),z=new an(h,C);z.castShadow=P&&!A.matSpec.decal&&A.matSpec.alpha>=.95&&!A.matSpec.emissive,z.receiveShadow=!A.matSpec.emissive,w.add(z)}};p(e,this.rootGroup,!0);{let E=new jn;p(n,E,!0),this.surroundFloor=E,this.rootGroup.add(E)}p(r,this.ceilingGroup,!1);for(let[E,w]of s){let P=new jn;p(w,P,!1),this.wallGroups.set(E,P),this.rootGroup.add(P)}for(let[E,w]of l){let P=new jn;p(w,P,!0),this.hungGroups.set(E,P),this.rootGroup.add(P)}for(let[E,w]of o){let P=new jn;P.visible=!1,p(w,P,!1),this.stubGroups.set(E,P),this.rootGroup.add(P)}let[m,f,g,_]=t.bbox,R=(m+g)*.5*Je,x=(f+_)*.5*Je,y=Math.max(2.5,Math.hypot(g-m,_-f)*Je*.72);this.keyLight.position.set(R-y*.85,x-y*.65,3.1),this.keyLight.target.position.set(R,x,.9),this.roomLight.position.set(R,x,2.2),this.keyLight.target.updateMatrixWorld();let I=this.keyLight.shadow.camera;I.left=-y,I.right=y,I.top=y,I.bottom=-y,I.near=.5,I.far=16,I.updateProjectionMatrix(),this.fillLight.position.set(R+y*.8,x+y*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new he);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new se(t.wallColour));let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),m=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==m||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new se(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let R=m?1+.14*p:1;this.keyLight.intensity=1.75*R,this.hemiLight.intensity=(n.dark?.28:.38)*R,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(m?1+.08*p:1),this.roomLight.intensity=m?.65*Math.max(.25,p):0;let x=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=x>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=m,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let R of t.segs)if(!R.isl){let x=e.pos[0]-R.a[0],y=e.pos[1]-R.a[1],I=e.pos[2]-R.a[2];x*R.n[0]+y*R.n[1]+I*R.n[2]<=0&&f.add(R.wi)}}for(let[R,x]of this.wallGroups){let y=this.virtWallMeta.get(R);if(y){let I=(e.pos[0]-y.mx)*y.nx+(e.pos[1]-y.my)*y.ny;x.visible=I>120}else x.visible=!f.has(R)}for(let[R,x]of this.stubGroups)x.visible=f.has(R);for(let[R,x]of this.hungGroups)x.visible=!f.has(R);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let g=this.camera;g.position.set(e.pos[0]*Je,e.pos[1]*Je,e.pos[2]*Je),g.up.set(e.u[0],e.u[1],e.u[2]),g.lookAt((e.pos[0]+e.f[0]*1e3)*Je,(e.pos[1]+e.f[1]*1e3)*Je,(e.pos[2]+e.f[2]*1e3)*Je);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;g.fov=_,g.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?g.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):g.clearViewOffset(),g.updateProjectionMatrix(),this.renderer.render(this.threeScene,g),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new he),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function Pw(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function yx(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Fh(e)==="freezer"?"Freezer":Fh(e)==="fridge"?"Fridge":"Fridge freezer":Xl(e);return`Unit ${da(i,e.id)} \xB7 ${r} ${e.width}${n}`}function _x({on:i,color:t}){return(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function Lw({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:m,onCloseUnit:f,panel:g,tools:_,total:R,trade:x=!0,fill:y,finishes:I,grab:E,interior:w,faces:P,seamLabel:A,preview:h,onBlank:C,onJob:z,moveIsland:N,autoBtn:V}){let Z=(0,X.useRef)(0),b=ma(),W=b.kind==="dark",it=e.legs===!0,J=e.lights===!0,$=Ui(e),[j,K]=(0,X.useState)([]),ut=(0,X.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,X.useRef)(e.lights===!0?1:0),Pt=(0,X.useRef)(Ui(e)||100);e.lights===!0&&(Pt.current=Ui(e)||Pt.current);let ee=(0,X.useRef)(()=>{}),lt=(0,X.useRef)({hob:[],open:[]});lt.current={hob:j,open:l||[]};let[at,Gt]=(0,X.useState)(!1),[qt,Dt]=(0,X.useState)(!1);(0,X.useEffect)(()=>{let a=()=>{if(!h){Gt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ue=(a,v)=>{try{let d=localStorage.getItem(a);return d===null?v:d}catch{return v}},je=(a,v)=>{try{localStorage.setItem(a,v)}catch{}},[_t,Ne]=(0,X.useState)(()=>typeof window<"u"&&window.innerWidth>=ih),[_e,fe]=(0,X.useState)("peek"),[ln,qe]=(0,X.useState)(!1),[En,Ve]=(0,X.useState)("colours"),[ei,dn]=(0,X.useState)(null),[Xn,qn]=(0,X.useState)(()=>_n(Number(ue("millcut-3d-panel-w",String(px)))||px,Ns,4e3)),[An,H]=(0,X.useState)(()=>ue("millcut-3d-panel","1")!=="0"),vn=(0,X.useRef)(null),De=(0,X.useRef)(!1),Ue=(0,X.useRef)(null),[At,tn]=(0,X.useState)({w:0,h:0}),[Kt,ae]=(0,X.useState)(null),D=(0,X.useRef)(null),M=_t?An:_e!=="peek",q=a=>{let v=typeof a=="function"?a(M):a;_t?(H(v),je("millcut-3d-panel",v?"1":"0")):fe(v?"half":"peek")},[ht,ft]=(0,X.useState)("orbit"),[Mt,Rt]=(0,X.useState)(!1),[ot,ct]=(0,X.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Et=a=>{ct(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[Ft,U]=(0,X.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:Xs}catch{return Xs}}),st=a=>{let v=Math.max(0,Math.min(100,Math.round(a)));U(v);try{localStorage.setItem("millcut-shadow-level",String(v))}catch{}},[xt,St]=(0,X.useState)(()=>Zp()),Ct=(0,X.useRef)(xt);Ct.current=xt;let Lt=a=>{Ct.current=a,St(a),Jp(a)},[kt,yt]=(0,X.useState)(()=>nm()),ne=(0,X.useRef)(kt);ne.current=kt,(0,X.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let L=Ie.current,k=ne.current;d.forEach(F=>{let O=zl.find(nt=>nt.type===F);if(!O||k.figs.length>=Bh)return;let et=L?Vl(L,k.figs,e.ceiling):{x:0,y:0};k={on:!0,figs:[...k.figs,{id:Math.random().toString(36).slice(2,8),type:O.type,x:Math.round(et.x),y:Math.round(et.y),h:O.h}]}}),Wt(k)},v=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(v),window.removeEventListener("millcut-people-drain",a)}},[]);let Wt=a=>{ne.current=a,yt(a),kh(a)},It=a=>{let v=ne.current;if(a&&!v.figs.length){let d=Ie.current,L=d?Vl(d,[],e.ceiling):{x:0,y:0};Wt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(L.x),y:Math.round(L.y),h:jp("man").h}]})}else Wt({...v,on:a})},ce=(0,X.useRef)(Ft);ce.current=Ft;let Be=(0,X.useRef)(ot);Be.current=ot&&x;let[cn,Yi]=(0,X.useState)(""),[Mi,$i]=(0,X.useState)(!1),Us=(0,X.useRef)(null),Oo=_t&&!at&&!h,Si=!!g&&Oo,[kr,Fs]=(0,X.useState)(!0),sn=!!g&&!Oo,cs=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),pl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(cs(a),Math.min(a*.7,a-260))),Rn=!!n&&!g&&ht!=="walk"&&(_t||!M)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(v=>v.id===n))),Fn=(0,X.useRef)(0),wi=(0,X.useRef)(1),Os=0,[us,hs]=(0,X.useState)(!1),[Bo,zr]=(0,X.useState)(null),Zi=(0,X.useRef)(!1),[S,B]=(0,X.useState)(""),[tt,Y]=(0,X.useState)(""),[G,wt]=(0,X.useState)(null),Ot=(0,X.useRef)(0),Tt=(0,X.useRef)(!1),Nt=(a,v)=>{if(!z||h)return!1;let d=_s(Ai.current,a,v);if(!d||!d.unitId)return!1;let L=e.walls.flatMap(k=>k.units||[]).find(k=>k.id===d.unitId);return!L||!Vp(L)?!1:(wt({x:a,y:v,id:L.id}),!0)};(0,X.useLayoutEffect)(()=>{if(!G)return;let a=document.getElementById("unit-menu"),v=Go.current;if(!a||!v)return;let d=v.clientWidth,L=v.clientHeight,k=v.getBoundingClientRect(),F=8,O=d-8,et=8,nt=L-8;v.querySelectorAll("button, [role=button], select").forEach(mt=>{if(a.contains(mt))return;let zt=mt.getBoundingClientRect();if(zt.width<2||zt.height<2)return;let Yt=zt.left-k.left,Ut=zt.right-k.left,Q=zt.top-k.top,gt=zt.bottom-k.top,bt=(Yt+Ut)/2,Ht=(Q+gt)/2;bt>d*.62?O=Math.min(O,Yt-6):Ht<L*.4?et=Math.max(et,gt+6):Ht>L*.6?nt=Math.min(nt,Q-6):bt<d*.3&&(F=Math.max(F,Ut+6))}),O-F<170&&(F=8,O=d-8),nt-et<110&&(et=8,nt=L-8);let pt=Math.max(150,Math.min(280,O-F));a.style.width=pt+"px",a.style.maxHeight=Math.max(100,nt-et)+"px";let dt=Math.min(a.scrollHeight,nt-et);a.style.left=Math.round(Math.max(F,Math.min(O-pt,G.x+8)))+"px",a.style.top=Math.round(Math.max(et,Math.min(nt-dt,G.y+8)))+"px"});let jt=(a,v)=>A?A(a):`Line at ${Math.round(v)} mm`,[Qt,Me]=(0,X.useState)(null),[$t,me]=(0,X.useState)(!1),[xe,ke]=(0,X.useState)(null),Pe=(0,X.useRef)(null),[ze,Xt]=(0,X.useState)("closed"),[bn,Se]=(0,X.useState)(""),[Mn,un]=(0,X.useState)(!1),hi=(0,X.useRef)(0),[Ae,Ti]=(0,X.useState)(null),[ge,on]=(0,X.useState)(!1),[gn,He]=(0,X.useState)([]),[hn,Cn]=(0,X.useState)(!1),[ko,Jn]=(0,X.useState)(""),[te,vx]=(0,X.useState)({w:360,h:300}),[zo,kf]=(0,X.useState)(0),ml=(0,X.useRef)(0),gl=(0,X.useRef)(0),Ye=typeof window<"u"&&window.innerWidth<600,ni=!_t&&!at&&!h&&zo>0,Hr=(a,v)=>ni&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(v,Math.ceil(a*1.2)):v,pe=(0,X.useRef)(te);pe.current=te;let Ho=te.w<353?fx+50:fx,zf=Math.max(Ho+100,Math.round(te.h*(te.h<400?.55:.3))),rh=Math.round(te.h*(te.h<400?.78:.6)),xl=_e==="peek"?Ho:_e==="half"?zf:rh,yl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,Sn=yl&&Rn,[Hf,bx]=(0,X.useState)(null),Vo=!_t&&(!!g||Sn||Rn&&te.w>te.h&&te.h<360),Vf=_t||Vo||ni?0:Ho,Gf=_t||Vo||ni?0:Kt!==null?Kt:xl,di=sn?Mi?pl(te.h):cs(te.h):0,Wf=te.h?di/te.h:0,[br,sh]=(0,X.useState)(0);(0,X.useEffect)(()=>{let a=()=>{if(at){sh(0);return}let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v||!d||getComputedStyle(d).display==="none"||oa()){sh(0);return}let L=Math.round(v.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);sh(k=>k===Math.max(0,L)?k:Math.max(0,L))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[at,sn,di,te.h,Gf]);let Xf=!_t&&!Vo&&!sn&&!at?br:0,Yn=Gf+Xf;(0,X.useEffect)(()=>{if(!g){$i(!1);return}if(at)return;let a=window.setTimeout(()=>{let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v)return;let L=d&&getComputedStyle(d).display!=="none"&&!oa()?d.getBoundingClientRect().top:window.innerHeight,k=v.getBoundingClientRect();k.bottom>L-8&&window.scrollBy({top:k.bottom-L+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!g,at,di]);let qf=(0,X.useRef)(null),[$n,Yf]=(0,X.useState)(0),[Mx,Sx]=(0,X.useState)(0),Ji=!!Rn&&!w&&!_t&&!h&&te.w>=340&&te.w>te.h&&!sn,$f=sn?di+br:Rn&&!Ji&&!Sn?($n?Math.max(0,$n-Mx)+14:w?100:66)+Yn:Yn;Fn.current=ni?-Math.round(pe.current.h*.0245):(Os-Math.max($f,Vf))/2,wi.current=ni?1.12*(gl.current>0&&zo>gl.current?zo/gl.current:1):Math.max(.3,Math.min(1,(pe.current.h-Os-Math.max($f,Vf))/Math.max(1,pe.current.h))),(0,X.useEffect)(()=>{let a=Xo.current;if(!a||!fi.current||Re.current!=="orbit")return;let v=window.setTimeout(()=>{Xo.current===a&&fi.current&&Ci(np(a.f0,a.id),400)},80);return()=>window.clearTimeout(v)},[sn,di,Ji]);let Go=(0,X.useRef)(null),Mr=(0,X.useRef)(null),oh=(0,X.useRef)(null),Ei=(0,X.useRef)(null),Wo=(0,X.useRef)("");(0,X.useEffect)(()=>{let a=oh.current;if(!a){Wo.current="no-glCv";return}let v=null;try{v=new eh(a,()=>{requestAnimationFrame(()=>Sr.current&&Sr.current())}),Ei.current=v,Wo.current="",requestAnimationFrame(()=>Sr.current&&Sr.current())}catch(d){Wo.current="init:"+(d?.message||String(d)),Ei.current=null}return()=>{v&&v.dispose(),Ei.current===v&&(Ei.current=null)}},[at]);let Sr=(0,X.useRef)(null),Vt=(0,X.useRef)(null),Kn=(0,X.useRef)(null),fi=(0,X.useRef)(null),Xo=(0,X.useRef)(null),Fe=(0,X.useRef)(null),Vr=(0,X.useRef)(ca),ah=(0,X.useRef)(()=>{}),Ai=(0,X.useRef)([]),qo=(0,X.useRef)(0),Ri=(0,X.useRef)(0),wr=(0,X.useRef)(new Set),Re=(0,X.useRef)("orbit");Re.current=ht;let Tr=e.walls.some(a=>a.length>0),Zf=E?n:null,[wx,Tx]=(0,X.useState)(0),Jf=(0,X.useRef)(null),Er=(0,X.useRef)({}),fn=(0,X.useRef)({}),[pi,ds]=(0,X.useState)(!1),ii=e.side==="wardrobe",lh=()=>{let a=[],v=re.current.walls,d=v.length;return v.forEach((L,k)=>{let F=(L.units||[]).filter(nt=>nt.ward?.doorMode==="sliding"&&(nt.ward.role==="wardrobe"||nt.ward.role==="corner")).slice().sort((nt,pt)=>nt.from-pt.from),O=[];for(let nt of F){let pt=O[O.length-1];pt&&Math.abs(nt.from-pt.a1)<=10?(pt.a1=Math.max(pt.a1,nt.from+nt.width),pt.bays.push({id:nt.id,a0:nt.from,a1:nt.from+nt.width})):O.push({a0:nt.from,a1:nt.from+nt.width,firstId:nt.id,nP:Math.max(2,Math.min(5,nt.ward?.slidePanels||2)),bays:[{id:nt.id,a0:nt.from,a1:nt.from+nt.width}]})}let et=F.find(nt=>nt.ward?.cornerKind==="sliding"&&nt.ward?.leg==="A"&&nt.ward?.cornerId);if(et&&et.ward?.cornerId){let nt=et.ward.cornerId,pt=k+1<d?v[k+1]:d>=3?v[0]:void 0,dt=k>0?v[k-1]:d>=3?v[d-1]:void 0,mt=!!(pt&&(pt.units||[]).some(Ut=>Ut.ward?.cornerId===nt&&(Ut.ward?.leg==="B"||Ut.ward?.cornerPost)&&Ut.from<800)),zt=!!(dt&&(dt.units||[]).some(Ut=>Ut.ward?.cornerId===nt&&(Ut.ward?.leg==="B"||Ut.ward?.cornerPost)&&Ut.from+Ut.width>dt.length-800)),Yt=et.depth??650;for(let Ut of O)mt&&Ut.a1>=L.length-20&&(Ut.a1=Math.max(Ut.a0+400,L.length-Yt)),zt&&Ut.a0<=20&&(Ut.a0=Math.min(Ut.a1-400,Yt))}a.push(...O)}),a},Kf=a=>a?lh().find(v=>v.bays.some(d=>d.id===a)):void 0,Qf=a=>{let v=Gr(),d=lh(),L=a?d.find(k=>k.bays.some(F=>F.id===a)):void 0;for(let k of d){let F=lm(k.a0,k.a1,k.nP,k.bays,L&&k===L?a:null);for(let O=0;O<k.nP;O++){let et=k.firstId+"#s"+O;fn.current[et]={from:Ki(fn.current[et],0),to:F[O]||0,t0:v,ms:900}}}Yo()},Ex=()=>{let a=[];for(let v of re.current.walls){let d=(v.units||[]).filter(F=>F.ward?.doorMode==="sliding"&&(F.ward.role==="wardrobe"||F.ward.role==="corner")).slice().sort((F,O)=>F.from-O.from),L=null,k=-1e9;for(let F of d){if(!L||F.from>k+2){L=F;let O=Math.max(2,Math.min(5,F.ward?.slidePanels||2));for(let et=0;et<O;et++)a.push(L.id+"#s"+et)}k=Math.max(k,F.from+F.width)}}return a},Ax=()=>Ex().some(a=>fn.current[a]&&fn.current[a].to===1)||!!(l&&l.length),Bs=()=>{let a=Gr(),v=n&&Kf(n)?n:null;Qf(v),c&&c()},_l=()=>{Bs();let a=[];re.current.walls.forEach((d,L)=>(d.units||[]).forEach(k=>{k.ward&&(k.ward.role==="wardrobe"||k.ward.role==="corner")&&!k.ward.cornerPost&&!k.ward.cornerBay&&a.push({wi:L,u:k})}));let v=a.find(d=>d.u.id===n)||a[0];v&&(r(v.wi,v.u.id),Fs(!0),$i(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:v.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},ch=()=>{let a=Gr();for(let v of Object.keys(fn.current))fn.current[v]={from:Ki(fn.current[v],0),to:0,t0:a,ms:900};Yo(),ds(!1),u&&u()},vl=(0,X.useRef)(0),uh=(0,X.useRef)(null),Gr=()=>typeof performance<"u"?performance.now():Date.now(),Ki=(a,v)=>{if(!a)return v;let d=(Gr()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*rm(d)},Yo=()=>{if(vl.current)return;let a=()=>{vl.current=0,Tx(d=>d+1),[...Object.values(Er.current),...Object.values(fn.current)].some(d=>Gr()-d.t0<d.ms)&&(vl.current=requestAnimationFrame(a))};vl.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let v=uh.current;if(v===null)uh.current=a;else if(v.join("|")!==a.join("|")){let d=Gr(),L=nt=>{let pt=[];for(let dt of e.walls){let mt=(dt.units||[]).find(zt=>zt.id===nt);if(mt)try{um(e,mt,mt.width,vs(mt,e.ceiling).height).forEach((zt,Yt)=>pt.push(nt+"#"+Yt))}catch{}}return pt},k=nt=>{let pt=new Set;for(let dt of nt)dt.startsWith("@")?L(dt.slice(1)).forEach(mt=>pt.add(mt)):pt.add(dt);return pt},F=k(v),O=k(a),et=!1;for(let nt of O)F.has(nt)||(Er.current[nt]={from:Ki(Er.current[nt],0),to:1,t0:d,ms:900},et=!0);for(let nt of F)O.has(nt)||(Er.current[nt]={from:Ki(Er.current[nt],1),to:0,t0:d,ms:900},et=!0);uh.current=a,et&&Yo()}}let jf=Object.keys(Er.current).filter(a=>Ki(Er.current[a],0)>.001||Er.current[a].to===1),bl={};for(let a of jf)bl[a]=Ki(Er.current[a],1);let tp={};for(let a of Object.keys(fn.current))tp[a]=Ki(fn.current[a],0);let Rx=[...new Set([...l||[],...jf])],Ar=(0,X.useMemo)(()=>Tr?la(e,{legs:it,lights:J,inside:Mt,finishes:e.finishes,dark:W,openId:o||null,openFronts:Rx,openFrac:bl,slideFrac:tp,seamsFor:Zf,people:kt.on&&kt.figs.length?kt.figs:void 0,ledAlways:!1,hobOn:j,fillCupboards:xt}):null,[e,it,J,Mt,W,Tr,o,l,Zf,kt,j,xt,wx]),Ie=(0,X.useRef)(null);Ie.current=Ar;let Wr=(0,X.useRef)(!1),Cx=Ar?`${Ar.bbox.map(Math.round).join(",")}|${e.ceiling}|${te.w}x${te.h}`:"",re=(0,X.useRef)(e);re.current=e;let Qi=(0,X.useRef)(n);Qi.current=n;let ri=(0,X.useRef)(!1),ep=(0,X.useRef)(!1);ep.current=!!i,(0,X.useEffect)(()=>{$o.current()},[i]);let ks=(0,X.useRef)("small"),[zs,Ix]=(0,X.useState)("small"),Px=()=>{let a=ks.current==="small"?"big":ks.current==="big"?"off":"small";ks.current=a,Ix(a),$o.current()},Xr=()=>{let a=Mr.current,v=Ie.current;if(!a||!v)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let Q=document.getElementById("view3d-fallback");Q&&(Q.hidden=!1,Q.style.display="flex");return}let L=pe.current.w,k=pe.current.h,F=hm(L,k,window.devicePixelRatio||1,ri.current);(a.width!==Math.round(L*F)||a.height!==Math.round(k*F))&&(a.width=Math.round(L*F),a.height=Math.round(k*F)),d.setTransform(F,0,0,F,0,0),a.dataset.dpr=String(F),a.dataset.renderer=aa.engine,a.dataset.toneMapping=aa.toneMapping,a.dataset.colorSpace=aa.outputColorSpace,a.dataset.lighting=aa.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Vt.current||(Ys(Z.current),Vt.current=Qs(v,re.current,qs(v,re.current,L,k),L,k),Kn.current={...Vt.current}),Vt.current&&(a.dataset.camDist=String(Math.round(Vt.current.dist)),a.dataset.camHome=Kn.current?String(Math.round(Kn.current.dist)):""),window.__unitBoxOf=Q=>Vt.current?ji(Q,Vt.current):null,window.__aim=(Q,gt,bt,Ht,Zt,be)=>{let ie=v.segs.find(Jt=>Jt.wi===Q);return ie?(Vt.current={target:[ie.a[0]+ie.dir[0]*gt,ie.a[1]+ie.dir[1]*gt,bt],yaw:Math.atan2(ie.n[1],ie.n[0])+Zt,elev:be,dist:Ht},setTimeout(()=>Qn(),0),!0):!1},a.dataset.fov=String(Re.current==="walk"?Vr.current:40),Fe.current&&(a.dataset.walk=`${Math.round(Fe.current.pos[0])},${Math.round(Fe.current.pos[1])},${Fe.current.yaw.toFixed(3)}`),Fe.current||(Fe.current=Wl(v,re.current));let O=Re.current==="orbit"?rr(Vt.current,L,k):Gl(Fe.current,L,k,Vr.current),et=Fn.current||wi.current!==1?{...O,oy:Fn.current,focal:O.focal*wi.current}:O;{let Q=re.current.walls.flatMap(bt=>bt.units||[])[0],gt=Q&&Re.current==="orbit"&&Vt.current?ji(Q.id,Vt.current):null;a.dataset.firstUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):""}{let Q=re.current.walls.filter(bt=>!!bt.isl).flatMap(bt=>bt.units||[])[0],gt=Q&&Re.current==="orbit"&&Vt.current?ji(Q.id,Vt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}{let Q=Qi.current,gt=Q&&Re.current==="orbit"&&Vt.current?ji(Q,Vt.current):null;a.dataset.unitBox=gt?gt.map(bt=>Math.round(bt)).join(","):""}a.dataset.cam=et.pos.map(Q=>Math.round(Q)).join(","),a.dataset.fast=ri.current?"1":"0";{let Q=re.current.island;if(Q&&Q.kind==="island"&&Re.current==="orbit"){let gt=Q.rot*Math.PI/180,bt=Math.cos(gt),Ht=Math.sin(gt),Zt=Q.length/2,be=ha(et,[Q.x+bt*Zt-Ht*560,-(Q.y+Ht*Zt+bt*560),420]);a.dataset.islPx=be?be.map(ie=>Math.round(ie)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Be.current?"1":"0";{let Q=window.__probeUnit,gt=Q&&Re.current==="orbit"&&Vt.current?ji(Q,Vt.current):null;Q&&(a.dataset.probePx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):"")}{let Q=re.current;a.dataset.dressProps=String($p(Q).length),a.dataset.dressPend=String(Yp(Q).length),a.dataset.cupboardDress=String(v.objs.reduce((gt,bt)=>gt+bt.faces.filter(Ht=>Ht.cupboardDress).length,0)),a.dataset.fillCupboards=Ct.current?"1":"0"}a.dataset.ledAlpha=ut.current.toFixed(3),a.dataset.mainFade=vt.current.toFixed(3),a.dataset.hobOn=lt.current.hob.join(","),a.dataset.openFronts=lt.current.open.join(",");{let Q=window.__probeTag;if(Q){let gt=Ht=>Q.startsWith("sw:")?Ht.part==="switch"&&Ht.label===Q:Q.startsWith("hob:")?Ht.unitId===Q.slice(4):Q.startsWith("front:")?(()=>{let Zt=Q.split(":");return Ht.part==="front"&&Ht.unitId===Zt[1]&&Ht.front===Number(Zt[2])})():!1,bt="";for(let Ht of Ai.current){if(!gt(Ht.tag)||Ht.pts.length<3)continue;let Zt=Ht.pts.reduce((Jt,Te)=>Jt+Te[0],0)/Ht.pts.length,be=Ht.pts.reduce((Jt,Te)=>Jt+Te[1],0)/Ht.pts.length,ie=_s(Ai.current,Zt,be);if(ie&&gt(ie)){bt=Math.round(Zt)+","+Math.round(be);break}}a.dataset.probeTagPx=bt}}{let Q=re.current.walls.filter(bt=>bt.isl).flatMap(bt=>bt.units||[])[0],gt=Q&&re.current.island&&re.current.island.kind!=="island"&&Re.current==="orbit"&&Vt.current?ji(Q.id,Vt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}Re.current==="orbit"&&Vt.current&&(a.dataset.target=Vt.current.target.map(Q=>Math.round(Q)).join(",")+","+Math.round(Vt.current.dist)),a.dataset.shadows=String(ce.current);{let Q=new Set(re.current.walls.filter(bt=>bt.isl).flatMap(bt=>(bt.units||[]).map(Ht=>Ht.id))),gt=v.objs.find(bt=>bt.unitId&&Q.has(bt.unitId)&&bt.fwd&&(re.current.walls.find(Ht=>Ht.isl==="front"),!0));a.dataset.islFwd=gt&&gt.fwd?Math.round((Math.atan2(gt.fwd[1],gt.fwd[0])*180/Math.PI+360)%360)+"":""}let nt=Vt.current&&Kn.current?Vt.current.yaw-Kn.current.yaw:0,pt=Re.current==="orbit"&&!Qi.current&&!!Vt.current&&!!Kn.current&&Vt.current.dist>Kn.current.dist*.7&&Vt.current.elev<1&&Math.abs(Math.sin(nt))>.8,dt=typeof window<"u"&&window.innerWidth<600?.45:1,mt={clipFloor:Zi.current,fadeNear:pt,shadows:ce.current/100*dt,cutaway:Re.current==="orbit",nice:!1,selected:Qi.current,accent:Pn.draftCopper,dark:W,lights:re.current.lights===!0||vt.current>.001,level:(re.current.lights===!0?Ui(re.current):Pt.current)/100*vt.current,ledAlpha:ut.current,fast:ri.current,walk:Re.current==="walk",wire:Be.current};if(!!Ei.current&&!Be.current)try{Ei.current.render(v,et,mt,L,k,F),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Ei.current.drawCalls)}catch(Q){a.dataset.glActive="0",a.dataset.glErr="render:"+(Q?.message||String(Q))}else a.dataset.glActive="0",Wo.current&&(a.dataset.glErr=Wo.current);let Yt=a.dataset.glActive==="1";Yt&&ri.current?d.clearRect(0,0,L,k):Ai.current=ys(d,v,et,Yt?{...mt,glOverlay:!0}:mt);{let Q=mm;a.dataset.selOutline=Q?Q.length+":"+Math.round(Math.min(...Q.map(gt=>gt[0])))+","+Math.round(Math.min(...Q.map(gt=>gt[1])))+","+Math.round(Math.max(...Q.map(gt=>gt[0])))+","+Math.round(Math.max(...Q.map(gt=>gt[1]))):""}a.__hits=Ai.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(fn.current).map(Q=>Q+"="+Ki(fn.current[Q],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(bl).map(Q=>Q+"="+bl[Q].toFixed(2)).join(",");{let Q=Go.current;if(Q&&Q.id==="view3d-wrap"&&!_t&&!at&&!h&&Re.current==="orbit"&&Q.clientWidth>0&&Q.parentElement&&(D.current?D.current.clientHeight:0)>Q.clientWidth*1.15){let bt=a.width/Math.max(1,a.clientWidth||Q.clientWidth),Ht=1e9,Zt=-1e9,be=1e9,ie=-1e9;for(let Te of Ai.current)if(!(!Te.tag||!Te.tag.unitId))for(let Le of Te.pts)Ht=Math.min(Ht,Le[0]),Zt=Math.max(Zt,Le[0]),be=Math.min(be,Le[1]),ie=Math.max(ie,Le[1]);let Jt=D.current?D.current.clientHeight:Q.clientHeight;if(Zt>Ht&&ie>be&&Jt>0){let Te=Q.clientWidth,Le=Math.round(Math.max(Jt*.45,Math.min(Jt*.6,Te*((ie-be)/(Zt-Ht))*1.12)));gl.current=Le;let In=typeof window<"u"&&window.innerWidth<600?Math.max(Le,Math.min(361,Math.round(Jt-120))):Le;Math.abs(In-ml.current)>3&&(ml.current=In,kf(In))}}else ml.current&&(ml.current=0,kf(0))}if(a.__sizeLabs=[],ep.current&&!Be.current){let Q=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=dm(v,et,re.current.ceiling,Qi.current);{d.save(),d.font="bold "+Math.round(12*Q)+"px sans-serif";let bt=Re.current==="walk",Ht=ks.current==="big",Zt=[],be=[];if(gt.slice().sort((ie,Jt)=>(Jt.unitId===Qi.current?1:0)-(ie.unitId===Qi.current?1:0)||Jt.pxW-ie.pxW).forEach(ie=>{let Jt=d.measureText(ie.text).width+12*Q,Te=20*Q,Le=ie.x,In=ie.y;if(!(Le<0||Le>et.w||In<0||In>et.h)){{let gi=Ai.current||[],xi=null;for(let yi=gi.length-1;yi>=0;yi--){let Tn=gi[yi].pts,xs=!1;for(let Di=0,nr=Tn.length-1;Di<Tn.length;nr=Di++)Tn[Di][1]>In!=Tn[nr][1]>In&&Le<(Tn[nr][0]-Tn[Di][0])*(In-Tn[Di][1])/(Tn[nr][1]-Tn[Di][1]||1e-9)+Tn[Di][0]&&(xs=!xs);if(xs){xi=gi[yi].tag;break}}if(xi&&xi.unitId&&xi.unitId!==ie.unitId||xi&&!xi.unitId&&xi.part==="wall")return}bt&&(Le-Jt/2<200*Q&&In+Te/2>et.h-120*Q||ks.current!=="off"&&Le-Jt/2<(Ht?165:115)*Q&&In-Te/2<(Ht?135:95)*Q)||Zt.some(gi=>Math.abs(gi[0]-Le)<gi[2]+Jt/2+2&&Math.abs(gi[1]-In)<gi[3]+Te/2+1)||(Zt.push([Le,In,Jt/2,Te/2]),be.push(ie))}}),d.restore(),gt=be,gt.length&&!gt.some(ie=>/ x /.test(ie.text))){let ie=gt.reduce((Jt,Te)=>Te.pxW>Jt.pxW?Te:Jt);ie.full&&(ie.text=ie.full)}}gt.sort((bt,Ht)=>bt.text.length-Ht.text.length),d.save(),d.font="bold "+Math.round(12*Q)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=gt.map(bt=>({x:bt.x/Q,y:bt.y/Q,unitId:bt.unitId,text:bt.text})),window.__unitBoxOf=bt=>Vt.current?ji(bt,Vt.current):null,gt.forEach((bt,Ht)=>{let Zt=d.measureText(bt.text).width+12*Q,be=20*Q,ie=bt.x-Zt/2,Jt=bt.y-be/2;if(d.fillStyle=W?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=W?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ie,Jt,Zt,be,6*Q):d.rect(ie,Jt,Zt,be),d.fill(),d.stroke(),d.fillStyle=W?"#fff":"#222",d.fillText(bt.text,bt.x,bt.y+1*Q),Ht===0){let Te=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((ie+4*Q)*Te)+","+Math.round(bt.y*Te)}}),d.restore(),a.dataset.sizeLabels=String(gt.length),a.dataset.sizeText=gt.slice(0,12).map(bt=>bt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Ut=()=>{let Q=oh.current;if(!(!Q||Q===a)){for(let gt of Object.keys(a.dataset)){let bt=a.dataset[gt];Q.dataset[gt]!==bt&&(Q.dataset[gt]=bt)}for(let gt of Object.keys(Q.dataset))gt in a.dataset||delete Q.dataset[gt]}};{let Q=fm(v,et),gt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*gt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",Q.forEach(bt=>{let Ht=d.measureText("Boiler").width+12*gt,Zt=20*gt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(bt.x-Ht/2,bt.y-Zt/2,Ht,Zt),d.strokeRect(bt.x-Ht/2,bt.y-Zt/2,Ht,Zt),d.fillStyle="#1d1d1f",d.fillText("Boiler",bt.x,bt.y)}),d.restore(),a.__boilerLabs=Q.map(bt=>({x:bt.x/gt,y:bt.y/gt,unitId:bt.unitId})),a.dataset.boilerLabels=String(Q.length)}if(Re.current==="walk"&&Fe.current&&!Be.current){let Q=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=ks.current;if(gt==="off"){d.restore?.(),Ut();return}let bt=gt==="small",Ht=a.clientWidth||360,Zt=Fe.current,be=(bt?Math.min(100,Ht*.28):150)*Q,ie=(bt?Math.min(80,Ht*.22):120)*Q,Jt=Ht>(a.clientHeight||0)?(Ht-64)*Q-be:10*Q,Te=10*Q,Le=v.bbox,In=(be-16*Q)/Math.max(1,Le[2]-Le[0]),gi=(ie-30*Q)/Math.max(1,Le[3]-Le[1]),xi=Math.min(In,gi),yi=Ce=>Jt+8*Q+(Ce-Le[0])*xi,Tn=Ce=>Te+20*Q+(Ce-Le[1])*xi;d.save(),d.fillStyle=W?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=W?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Jt,Te,be,ie,8):d.rect(Jt,Te,be,ie),d.fill(),d.stroke(),d.fillStyle=W?"#eee":"#333",d.font=`bold ${Math.round(12*Q)}px sans-serif`,d.textBaseline="top",bt||d.fillText("You are here",Jt+8*Q,Te+4*Q),d.strokeStyle=W?"#ddd":"#444",d.lineWidth=2,d.beginPath(),v.segs.forEach(Ce=>{Ce.isl||(d.moveTo(yi(Ce.a[0]),Tn(Ce.a[1])),d.lineTo(yi(Ce.a[0]+Ce.dir[0]*Ce.len),Tn(Ce.a[1]+Ce.dir[1]*Ce.len)))}),d.stroke(),d.fillStyle=W?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",v.segs.forEach(Ce=>{if(!Ce.isl)return;let kl=600;d.beginPath(),d.moveTo(yi(Ce.a[0]),Tn(Ce.a[1])),d.lineTo(yi(Ce.a[0]+Ce.dir[0]*Ce.len),Tn(Ce.a[1]+Ce.dir[1]*Ce.len)),d.lineTo(yi(Ce.a[0]+Ce.dir[0]*Ce.len+Ce.n[0]*kl),Tn(Ce.a[1]+Ce.dir[1]*Ce.len+Ce.n[1]*kl)),d.lineTo(yi(Ce.a[0]+Ce.n[0]*kl),Tn(Ce.a[1]+Ce.n[1]*kl)),d.closePath(),d.fill()});let xs=yi(Zt.pos[0]),Di=Tn(Zt.pos[1]),nr=Math.cos(Zt.yaw),ra=Math.sin(Zt.yaw),Ni=Q;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Ni,d.beginPath(),d.moveTo(xs+nr*15*Ni,Di+ra*15*Ni),d.lineTo(xs-nr*8*Ni-ra*9*Ni,Di-ra*8*Ni+nr*9*Ni),d.lineTo(xs-nr*8*Ni+ra*9*Ni,Di-ra*8*Ni-nr*9*Ni),d.closePath(),d.stroke(),d.fill(),d.restore()}Ut()},Ml=(0,X.useRef)(0);(0,X.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,v=e.lights===!0?1:0;if(Math.abs(ut.current-a)<.001&&Math.abs(vt.current-v)<.001)return;let d=performance.now(),L=ut.current,k=vt.current;cancelAnimationFrame(Ml.current);let F=O=>{let et=Math.min(1,(O-d)/300);ut.current=L+(a-L)*et,vt.current=k+(v-k)*et,Xr(),et<1&&(Ml.current=requestAnimationFrame(F))};return Ml.current=requestAnimationFrame(F),()=>cancelAnimationFrame(Ml.current)},[e.dress&&e.dress.led,e.lights]);let Qn=()=>{qo.current||(qo.current=requestAnimationFrame(()=>{qo.current=0,Xr()}))};Sr.current=Qn;let $o=(0,X.useRef)(Qn);$o.current=Qn,(0,X.useEffect)(()=>{let a=()=>$o.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,X.useEffect)(()=>{let a=qf.current;if(!Rn||!a){Yf(0);return}let v=()=>{Yf(Math.round(a.getBoundingClientRect().height));let L=document.getElementById("unit-back-btn"),k=document.getElementById("open-unit-btn");Sx((L?L.getBoundingClientRect().height+4:0)+(k?k.getBoundingClientRect().height+4:0))};if(v(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(v);return d.observe(a),()=>d.disconnect()},[Rn,!!w,n]),(0,X.useEffect)(()=>{let a=Ie.current;!a||Wr.current||!Vt.current||Ri.current||(Ys(Z.current),Vt.current=Qs(a,re.current,qs(a,re.current,pe.current.w,Hr(pe.current.w,pe.current.h)),pe.current.w,Hr(pe.current.w,pe.current.h)),Kn.current={...Vt.current},Qn())},[Cx]),(0,X.useEffect)(()=>{Qn()},[Ar,te,ht,n,W,$,at,ot,Ft,x,Wf,Os,Rn,$n,Yn,_t]),(0,X.useEffect)(()=>{let a=Go.current;if(!a)return;let v=()=>{let k=Math.max(h?60:200,Math.round(a.clientWidth)),F=Math.max(h?60:200,Math.round(a.clientHeight));vx(O=>O.w===k&&O.h===F?O:{w:k,h:F})};v();let d=requestAnimationFrame(v),L=null;return typeof ResizeObserver<"u"?(L=new ResizeObserver(v),L.observe(a)):window.addEventListener("resize",v),()=>{cancelAnimationFrame(d),L?L.disconnect():window.removeEventListener("resize",v)}},[Tr,at]),(0,X.useEffect)(()=>{let a=D.current;if(!a)return;let v=()=>{let L=window.innerWidth>=ih;if(Ne(pt=>pt===L?pt:L),at){tn(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}if(h){tn(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}let k=a.getBoundingClientRect().top+window.scrollY,F=document.getElementById("tab-bar"),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,et=F&&getComputedStyle(F).display!=="none"&&!oa()?F.getBoundingClientRect().top:O,nt=Math.round(_n(Math.min(et,O)-(k-window.scrollY)-(oa()?30:10),L?420:300,4e3));tn(pt=>pt.w===a.clientWidth&&pt.h===nt?pt:{w:a.clientWidth,h:nt})};v(),window.addEventListener("resize",v);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(v),d.observe(a),a.parentElement&&d.observe(a.parentElement),!at&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",v),d&&d.disconnect()}},[at,Tr,h]),(0,X.useEffect)(()=>()=>{qo.current&&cancelAnimationFrame(qo.current),Ri.current&&cancelAnimationFrame(Ri.current)},[]),(0,X.useEffect)(()=>{if(!h)return;Qn();let a=setTimeout(()=>{let v=Go.current;!Tr||!v||v.clientWidth<80||v.clientHeight<80?C&&C():Qn()},700);return()=>clearTimeout(a)},[h,Tr]),(0,X.useEffect)(()=>()=>{Qt&&URL.revokeObjectURL(Qt.url)},[Qt]);let Ci=(a,v=700)=>{Ri.current&&cancelAnimationFrame(Ri.current);let d=Vt.current?{...Vt.current,target:[...Vt.current.target]}:a,L=performance.now(),k=F=>{let O=Iw(_n((F-L)/v,0,1));Vt.current={target:[fl(d.target[0],a.target[0],O),fl(d.target[1],a.target[1],O),fl(d.target[2],a.target[2],O)],yaw:Pw(d.yaw,a.yaw,O),elev:fl(d.elev,a.elev,O),dist:fl(d.dist,a.dist,O)},ri.current=O<1,Xr(),Ri.current=O<1?requestAnimationFrame(k):0};Ri.current=requestAnimationFrame(k)},Lx=()=>{let a=Fe.current;if(a){let v=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Vt.current={target:[a.pos[0]+v[0]*1500,a.pos[1]+v[1]*1500,a.pos[2]+v[2]*1500],yaw:Math.atan2(-v[1],-v[0]),elev:Math.asin(_n(-v[2],-1,1)),dist:1500}}ft("orbit"),Re.current="orbit"},ji=(a,v)=>{let d=Ie.current;if(!d)return null;let L=d.units.get(a);if(!L)return null;let k=vs(L.u,re.current.ceiling),F=re.current.walls[L.wi],O=d.segs.find(gt=>gt.wi===L.wi);if(!O)return null;let et=F&&Sm(F.units||[],L.u)?{...k,height:Mm(re.current.ceiling)-k.bottom}:k,{w:nt,h:pt}=pe.current,dt=rr(v,nt,pt),mt={...dt,oy:Fn.current,focal:dt.focal*wi.current},zt=1e9,Yt=1e9,Ut=-1e9,Q=-1e9;for(let gt of[L.u.from,L.u.from+L.u.width])for(let bt of[0,et.depth])for(let Ht of[et.bottom,et.bottom+et.height]){let Zt=ha(mt,[O.a[0]+O.dir[0]*gt+O.n[0]*bt,O.a[1]+O.dir[1]*gt+O.n[1]*bt,Ht]);if(!Zt)return null;zt=Math.min(zt,Zt[0]),Ut=Math.max(Ut,Zt[0]),Yt=Math.min(Yt,Zt[1]),Q=Math.max(Q,Zt[1])}return[zt,Yt,Ut,Q]},np=(a,v)=>{let{w:d,h:L}=pe.current,k=Ie.current&&Ie.current.units.get(v);if(!k)return a;let F=Gh(k.u.kind),O={...a,elev:F?Math.min(a.elev,.14):a.elev},et=L/2+Fn.current,nt=36,pt=L-Math.max(8,L-et-(et-nt));for(let dt=0;dt<6;dt++){let mt=ji(v,O);if(!mt)break;let zt=Math.max((mt[2]-mt[0])/((sn?.6:.9)*d),(mt[3]-mt[1])/Math.max(60,2*Math.min(et-nt,pt-et)*(sn?2*Math.min(et-nt,pt-et)<240?.97:.86:.98)));if(!isFinite(zt)||zt<=0||(O={...O,dist:Math.max(600,Math.min(a.dist*(sn?3:1.05),O.dist*zt))},Math.abs(zt-1)<.03))break}return O},Nw=a=>{for(let v of re.current.walls){let d=(v.units||[]).find(L=>L.id===a);if(d)return Gh(d.kind)}return!1},ip=(0,X.useRef)(!1);(0,X.useEffect)(()=>{!n&&!fi.current&&Yi("")},[n]);let hh=a=>{let v=Ie.current;if(!v)return;let d=_m(v,a,re.current);if(!d)return;let{w:L,h:k}=pe.current,F=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(L,k)<500,O=F?np(d,a.unitId):d;Xo.current=F?{id:a.unitId,f0:d}:null,zr(null),Zi.current=!1,Re.current==="walk"&&Lx(),!fi.current&&Vt.current&&(fi.current={...Vt.current}),hs(!0),Yi(yx(re.current,a)),Wr.current=!0,Ci(O)};(0,X.useEffect)(()=>{if(!o||fi.current&&Xo.current&&Xo.current.id===o)return;let a=re.current.walls.findIndex(d=>(d.units||[]).some(L=>L.id===o));if(a<0)return;let v=setTimeout(()=>hh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(v)},[o]);let rp=()=>{zr(null),Zi.current=!1;let a=fi.current||Kn.current;fi.current=null,hs(!1),Yi(""),a&&Ci(a),f&&f()},Sl=()=>{fi.current=null,hs(!1),Yi(""),f&&f()},Uw=()=>{let a=Ie.current;a&&Re.current!=="walk"&&(fi.current||(Wr.current=!0,zr(null),Zi.current=!1,Ys(Z.current),Ci(Qs(a,re.current,qs(a,re.current,pe.current.w,Hr(pe.current.w,pe.current.h)),pe.current.w,Hr(pe.current.w,pe.current.h)),600)))};ee.current=a=>{let v=re.current;if(a==="main")s(v.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:v.lightLevel})||100});else if(a==="led"){let d=!qp(v);s({dress:{...v.dress||{},led:d},lighting:{...v.lighting||{},underCab:d}})}else if(a==="pend"){let d=!Xp(v);s({dress:{...v.dress||{},pendants:d},lighting:{...v.lighting||{},pendants:d}})}};let Dx=a=>{let v=Ie.current;v&&(Wr.current=!0,zr(a),Zi.current=!0,Ci(xm(v,re.current,a,pe.current.w,pe.current.h),600))},wl=()=>{zr(null),Zi.current=!1,fi.current=null,hs(!1),Yi("");let a=Ie.current;if(a){if(Re.current==="walk"){Fe.current=Wl(a,re.current),Vr.current=ca,Xr();return}Ys(Z.current),Kn.current=Qs(a,re.current,qs(a,re.current,pe.current.w,Hr(pe.current.w,pe.current.h)),pe.current.w,Hr(pe.current.w,pe.current.h)),Wr.current=!1,Ci(Kn.current)}},Nx=()=>{let a=re.current,v=Tm(a).filter(L=>bm(L.unit.kind)&&L.unit.kind!=="filler"),d=v.find(L=>L.unit.id===Qi.current)||v[0];if(!d){B("Add a base unit first, then Look under shows its legs.");return}B(""),hh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},On=(0,X.useRef)(new Map),$e=(0,X.useRef)(null),dh=(0,X.useRef)(null),Ii=(0,X.useRef)(0),fh=(0,X.useRef)({vx:0,vy:0,t:0,x:0,y:0}),fs=(0,X.useRef)(0),Tl=a=>{let v=Mr.current.getBoundingClientRect();return{x:a.clientX-v.left,y:a.clientY-v.top}},sp=a=>{let v=Ie.current;if(!v)return a;let d=1500,L=v.bbox;return[_n(a[0],L[0]-d,L[2]+d),_n(a[1],L[1]-d,L[3]+d),_n(a[2],0,re.current.ceiling)]},El=(a,v,d,L)=>{let k=rr({...a,target:v},pe.current.w,pe.current.h),F=a.dist/(k.focal*wi.current);return sp([v[0]-k.r[0]*d*F+k.u[0]*L*F,v[1]-k.r[1]*d*F+k.u[1]*L*F,v[2]-k.r[2]*d*F+k.u[2]*L*F])},op=(a,v,d,L,k,F)=>{let O=pe.current.w,et=pe.current.h,nt=rr({...a,target:v,dist:d},O,et),pt=k-O/2,dt=F-et/2-Fn.current,mt=(d-L)/(nt.focal*wi.current);return sp([v[0]+(nt.r[0]*pt-nt.u[0]*dt)*mt,v[1]+(nt.r[1]*pt-nt.u[1]*dt)*mt,v[2]+(nt.r[2]*pt-nt.u[2]*dt)*mt])},Al=()=>{let a=Vt.current;if(!a)return null;let v=rr(a,pe.current.w,pe.current.h);return Fn.current||wi.current<1?{...v,oy:Fn.current,focal:v.focal*wi.current}:v},ap=(a,v)=>{fh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},$e.current={x:a.x,y:a.y,t:performance.now(),moved:v,o:Vt.current?{...Vt.current}:void 0,k:Fe.current?{...Fe.current,pos:[...Fe.current.pos]}:void 0}},Ux=()=>{let a=[...On.current.values()];if(a.length<2)return;let v=Vt.current;$e.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:v?v.dist:3e3,fov:Vr.current,target:v?[...v.target]:[0,0,0]}}},Fx=a=>{Ri.current&&(cancelAnimationFrame(Ri.current),Ri.current=0),Ii.current&&(cancelAnimationFrame(Ii.current),Ii.current=0,ri.current=!1),Wr.current=!0,zr(null),Zi.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let v=Tl(a);if(On.current.set(a.pointerId,v),ri.current=!0,Ot.current&&(clearTimeout(Ot.current),Ot.current=0),Tt.current=!1,On.current.size===1&&a.pointerType!=="mouse"&&(Ot.current=window.setTimeout(()=>{Ot.current=0;let d=$e.current;d&&!d.moved&&!d.grab&&On.current.size===1&&Nt(v.x,v.y)&&(Tt.current=!0,$e.current=null)},550)),On.current.size===1){ap(v,!1);let d=E&&Re.current==="orbit"&&Vt.current?_s(Ai.current,v.x,v.y):null;if(d&&$e.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let L=Ie.current,k=rr(Vt.current,pe.current.w,pe.current.h),F=Vt.current.dist/(k.focal*wi.current),O=0;if(d.part==="shelf"||d.part==="seam")O=-F/Math.max(.35,k.u[2]);else{let nt=L.units.get(d.unitId),pt=nt?nt.seg:null,dt=pt&&Math.hypot(pt.dx,pt.dy)||1,mt=pt?(k.r[0]*pt.dx+k.r[1]*pt.dy)/dt:0;O=Math.abs(mt)<.25?0:F/mt}let et=E("start",d);et!=null&&($e.current.grab={tag:d,v0:et,k:O,axis:d.part==="divider"?"x":"z"},O||Y("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if($e.current&&!$e.current.grab&&N&&n&&Re.current==="orbit"&&Vt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=_s(Ai.current,v.x,v.y),k=ji(n,Vt.current),F=!!L&&!L.unitId&&(L.label==="Island"||L.label==="Peninsula")&&re.current.walls.some(O=>!!O.isl&&(O.units||[]).some(et=>et.id===n));if(L&&(L.unitId===n||F)&&N.ok(n)){let O=re.current.walls.flatMap(mt=>mt.units||[]).find(mt=>mt.id===n),et=O&&(O.kind==="wall"||O.kind==="wfiller")?1800:450,nt=Al(),pt=null,dt=et;if(nt)for(let mt of[450,et,900,1400,1800,2e3]){let zt=ua(nt,v.x,v.y,mt);if(zt){pt=zt,dt=mt;break}}$e.current.mv={p0:pt||[0,0],sx:v.x,sy:v.y,on:!1,z:dt,screen:!pt}}}if($e.current&&!$e.current.grab&&!$e.current.mv&&ne.current.on&&Re.current==="orbit"&&Vt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=_s(Ai.current,v.x,v.y),k=L&&L.part==="person"&&L.unitId?ne.current.figs.find(F=>"person:"+F.id===L.unitId):null;if(k){let F=Al(),O=k.h*.5,et=F?ua(F,v.x,v.y,O):null;et&&($e.current.fig={id:k.id,p0:et,x0:k.x,y0:k.y,z:O,sx:v.x,sy:v.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&$e.current&&($e.current.pan=!0)}else Ux()},lp=(0,X.useRef)(0),Ox=a=>{if(!On.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let F=performance.now();if(F-lp.current<16)return;lp.current=F}let v=Tl(a);Ot.current&&$e.current&&$e.current.moved&&(clearTimeout(Ot.current),Ot.current=0),On.current.set(a.pointerId,v);let d=$e.current;if(!d)return;if(On.current.size>=2&&d.pinch){let F=[...On.current.values()],O=Math.hypot(F[0].x-F[1].x,F[0].y-F[1].y)||1,et=O/d.pinch.d;if(Re.current==="orbit"&&Vt.current){let nt=Ie.current,pt=Vt.current,dt=_n(d.pinch.dist/et,350,nt.radius*6+4e3),mt=op(pt,d.pinch.target,d.pinch.dist,dt,d.pinch.mx,d.pinch.my);pt.dist=dt;let zt=(F[0].x+F[1].x)/2-d.pinch.mx,Yt=(F[0].y+F[1].y)/2-d.pinch.my;pt.target=El(pt,mt,zt,Yt)}else if(Fe.current&&Ie.current){let nt=d.pinch.last??d.pinch.d;ah.current(Fe.current,Ie.current,(O-nt)*6),d.pinch.last=O,Vr.current=ca}Qn();return}let L=v.x-d.x,k=v.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(v.x-d.fig.sx,v.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let F=Al(),O=F?ua(F,v.x,v.y,d.fig.z):null,et=Ie.current;if(O&&et){let nt=Math.round(d.fig.x0+(O[0]-d.fig.p0[0])),pt=Math.round(d.fig.y0-(O[1]-d.fig.p0[1]));if(im(et,nt,pt,e.ceiling,150)){let dt=ne.current;ne.current={...dt,figs:dt.figs.map(mt=>mt.id===d.fig.id?{...mt,x:nt,y:pt}:mt)},yt(ne.current)}}return}if(d.mv&&N){if(!d.mv.on&&Math.hypot(v.x-d.mv.sx,v.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let F=Al(),O=null;if(d.mv.screen||!F){let et=Qi.current,nt=Ie.current,pt=et&&nt?nt.units.get(et):void 0,dt=pt&&nt?nt.segs.find(mt=>mt.wi===pt.wi):void 0;if(F&&dt&&pt){let mt=pt.u.from+pt.u.width/2,zt=vs(pt.u,re.current.ceiling),Yt=zt.bottom+zt.height/2,Ut=ha(F,[dt.a[0]+dt.dir[0]*mt,dt.a[1]+dt.dir[1]*mt,Yt]),Q=ha(F,[dt.a[0]+dt.dir[0]*(mt+100),dt.a[1]+dt.dir[1]*(mt+100),Yt]);if(Ut&&Q){let gt=Q[0]-Ut[0],bt=Q[1]-Ut[1],Ht=Math.hypot(gt,bt)||1,Zt=((v.x-d.mv.sx)*gt+(v.y-d.mv.sy)*bt)/Ht*(100/Ht);O=N.move(dt.dir[0]*Zt,-dt.dir[1]*Zt)}}}else{let et=ua(F,v.x,v.y,d.mv.z||450);et&&(O=N.move(et[0]-d.mv.p0[0],-(et[1]-d.mv.p0[1])))}O!==null&&Y(O),Qn();return}if(d.grab){if(!d.moved&&Math.hypot(L,k)>4&&(d.moved=!0),!d.moved||!d.grab.k||!E)return;let F=d.grab.v0+(d.grab.axis==="z"?k:L)*d.grab.k,O=E("move",d.grab.tag,F);O!=null&&Y(d.grab.tag.part==="seam"?jt(d.grab.tag,O):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(O)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(L,k)>8&&(d.moved=!0),!!d.moved){if(ri.current=!0,d.pan&&Re.current==="orbit"&&Vt.current&&d.o)Vt.current.target=El(Vt.current,d.o.target,L,k);else if(Re.current==="orbit"&&Vt.current&&d.o){Vt.current.yaw=d.o.yaw-L*mx,Vt.current.elev=_n(d.o.elev+k*gx,xx,Of),Ep();let F=performance.now(),O=fh.current;if(O.t&&F-O.t>0){let et=F-O.t;O.vx=O.vx*.5+(v.x-O.x)/et*.5,O.vy=O.vy*.5+(v.y-O.y)/et*.5}O.t=F,O.x=v.x,O.y=v.y}else Fe.current&&d.k&&(Fe.current.yaw=d.k.yaw+L*.005,Fe.current.pitch=_n(d.k.pitch+k*.004,-1.1,1.1));Qn()}},Bx=(a,v)=>{Jf.current=[a,v];let d=_s(Ai.current,a,v);if(d&&d.part==="person")return;if(d&&d.part==="switch"){ee.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let F=re.current.walls.flatMap(O=>O.units||[]).find(O=>O.id===d.unitId);if(F&&F.ward&&F.ward.doorMode==="sliding"){for(let dt of Object.keys(fn.current)){if(fn.current[dt].to===0||dt===F.id+"#s"+d.front)continue;let mt=Jf.current;if(!mt)break;let zt=(Mr.current?.__hits||[]).filter(Ut=>Ut.tag&&Ut.tag.unitId===dt.slice(0,dt.lastIndexOf("#s"))&&Ut.tag.part==="front"&&"#s"+Ut.tag.front===dt.slice(dt.lastIndexOf("#s"))&&Ut.pts.length>=3),Yt=Ut=>{let Q=!1;for(let gt=0,bt=Ut.length-1;gt<Ut.length;bt=gt++){let[Ht,Zt]=Ut[gt],[be,ie]=Ut[bt];Zt>mt[1]!=ie>mt[1]&&mt[0]<(be-Ht)*(mt[1]-Zt)/(ie-Zt)+Ht&&(Q=!Q)}return Q};if(zt.some(Ut=>Yt(Ut.pts))){fn.current[dt]={from:Ki(fn.current[dt],1),to:0,t0:Gr(),ms:900},Yo(),r(d.wi,d.unitId);return}}let O=F.id+"#s"+d.front,et=Ki(fn.current[O],0),nt=fn.current[O]?fn.current[O].to:0,pt=0;if(nt===0)pt=1;else if(nt>0){let dt=lh().find(mt=>mt.firstId===F.id);if(dt){let mt=sm(dt.a0,dt.a1,dt.nP),zt=Number(d.front),Yt=-om(mt,zt);am(mt,zt,Yt,dt.a0,dt.a1)!==0&&(pt=-1)}}fn.current[O]={from:et,to:pt,t0:Gr(),ms:900},Yo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let F=Ie.current&&Ie.current.units.get(d.unitId);F&&F.u.kind==="hob"&&K(O=>O.includes(d.unitId)?O.filter(et=>et!==d.unitId):[...O,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&re.current.walls[d.wi]?.isl){let F=re.current.walls.map((O,et)=>[O,et]).filter(([O])=>!!O.isl&&(O.units||[]).length);if(F.length){let[O,et]=F.find(([,nt])=>nt===d.wi)||F[0];ip.current=!0,r(et,O.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(Qi.current&&!g&&Re.current==="orbit"){Sl();return}_t||fe("peek");return}let L=d.wi!==void 0&&d.wi>=0&&!!(re.current.walls[d.wi]&&re.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),ip.current=L,L)return;if(!d.unitId){hh(d);return}if(Wr.current=!0,Yi(yx(re.current,d)),!(typeof window<"u"&&window.innerWidth<ih)){let F=d.unitId;setTimeout(()=>kx(F),420)}},kx=a=>{let v=Vt.current;if(!v||Re.current!=="orbit"||Ri.current)return;let d=ji(a,v);if(!d)return;let{w:L}=pe.current,k=pe.current.h/2+Fn.current,F=40,O=2*k-12;try{let zt=document.getElementById("unit-pop"),Yt=Mr.current;if(zt&&Yt){let Ut=zt.getBoundingClientRect().top-Yt.getBoundingClientRect().top-8;Ut>F+40&&(O=Math.min(O,Ut))}}catch{}let et=(d[0]+d[2])/2,nt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>L-12||d[3]<F||d[1]>O||et<.1*L||et>.9*L||d[3]>O+4||d[1]<F-4&&d[3]-d[1]<O-F))return;if(d[3]>O&&d[1]-(d[3]-O)>=F&&d[2]>=12&&d[0]<=L-12&&et>=.1*L&&et<=.9*L){Ci({...v,target:El(v,v.target,0,O-d[3])},450);return}let dt=L/2-et,mt=Math.min(Math.max(k-nt,-.5*(O-F)),.5*(O-F));Ci({...v,target:El(v,v.target,dt,mt)},450)},zx=()=>{if(Re.current==="walk"&&Fe.current&&Ie.current){let d=Fe.current,L=d.pos[0]+Math.cos(d.yaw)*900,k=d.pos[1]+Math.sin(d.yaw)*900;Vh(Ie.current,re.current,L,k)&&(Fe.current={...d,pos:[L,k,d.pos[2]]},Xr());return}let a=Vt.current,v=Kn.current;!a||!v||Ci({...a,dist:a.dist<v.dist*.3?v.dist:a.dist*.5},350)},Hx=(a,v)=>{Ii.current&&cancelAnimationFrame(Ii.current);let d=Math.max(-2.5,Math.min(2.5,a)),L=Math.max(-2.5,Math.min(2.5,v)),k=performance.now();ri.current=!0;let F=O=>{let et=Vt.current,nt=Math.min(40,O-k);if(k=O,!et||Re.current!=="orbit"){Ii.current=0,ri.current=!1;return}et.yaw-=d*nt*mx,et.elev=_n(et.elev+L*nt*gx,xx,Of),Ep();let pt=Math.exp(-nt/260);if(d*=pt,L*=pt,Xr(),Math.hypot(d,L)<.02){Ii.current=0,ri.current=!1,Qn();return}Ii.current=requestAnimationFrame(F)};Ii.current=requestAnimationFrame(F)},cp=a=>{if(Ot.current&&(clearTimeout(Ot.current),Ot.current=0),Tt.current){Tt.current=!1,On.current.delete(a.pointerId),$e.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&$e.current&&!$e.current.moved&&On.current.size===1){let O=Tl(a);On.current.delete(a.pointerId),$e.current=null,Nt(O.x,O.y);return}let v=On.current.size;On.current.delete(a.pointerId),On.current.size===0&&ri.current&&(ri.current=!1,Qn());let d=$e.current;if(v>=2){let O=[...On.current.values()];O.length===1?ap(O[0],!0):$e.current=null;return}if($e.current=null,d&&d.fig&&d.fig.on){kh(ne.current);return}if(d&&d.mv&&d.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>Y(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&v===1&&Re.current==="orbit"&&Vt.current&&a.type!=="pointercancel"){let O=fh.current;performance.now()-O.t<90&&Math.hypot(O.vx,O.vy)>.25&&Hx(O.vx,O.vy)}if(d&&d.grab&&E){E("end",d.grab.tag),setTimeout(()=>Y(""),1200),!d.moved&&a.type!=="pointercancel"&&E("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let L=Tl(a),k=performance.now(),F=dh.current;if(F&&k-F.t<320&&Math.hypot(L.x-F.x,L.y-F.y)<30){dh.current=null,fs.current&&(clearTimeout(fs.current),fs.current=0),zx();return}dh.current={x:L.x,y:L.y,t:k},fs.current&&clearTimeout(fs.current),fs.current=window.setTimeout(()=>{fs.current=0,Bx(L.x,L.y)},260)};(0,X.useEffect)(()=>{let a=Mr.current;if(!a)return;let v=d=>{if(d.preventDefault(),Re.current==="orbit"&&Vt.current){let L=Vt.current,k=a.getBoundingClientRect(),F=_n(L.dist*Math.exp(d.deltaY*.0012),350,4e4);L.target=op(L,L.target,L.dist,F,d.clientX-k.left,d.clientY-k.top),L.dist=F}else Fe.current&&Ie.current&&(ah.current(Fe.current,Ie.current,-d.deltaY*2.5),Vr.current=ca);$o.current()};return a.addEventListener("wheel",v,{passive:!1}),()=>a.removeEventListener("wheel",v)},[Tr]),(0,X.useEffect)(()=>{let a=Mr.current;if(!a)return;let v=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",v,{passive:!1}),a.addEventListener("gesturestart",v,{passive:!1}),a.addEventListener("gesturechange",v,{passive:!1}),()=>{a.removeEventListener("touchmove",v),a.removeEventListener("gesturestart",v),a.removeEventListener("gesturechange",v)}},[Tr]),(0,X.useEffect)(()=>()=>{Ii.current&&cancelAnimationFrame(Ii.current)},[]);let Rl=(0,X.useRef)(0);ah.current=(a,v,d)=>Cl(a,v,d);let Cl=(a,v,d)=>{let L=(F,O)=>Vh(v,re.current,F,O),k=!L(a.pos[0],a.pos[1]);for(let F of[1,.5,.25]){let O=d*F,et=[[Math.cos(a.yaw)*O,Math.sin(a.yaw)*O],[Math.cos(a.yaw)*O,0],[0,Math.sin(a.yaw)*O],...[.5,-.5,1,-1].map(nt=>[Math.cos(a.yaw+nt)*O*.8,Math.sin(a.yaw+nt)*O*.8])];for(let nt=0;nt<et.length;nt++){let[pt,dt]=et[nt];if(Math.abs(pt)+Math.abs(dt)<.01)continue;let mt=a.pos[0]+pt,zt=a.pos[1]+dt;if(L(mt,zt)||k&&!L(a.pos[0],a.pos[1])&&Math.hypot(pt,dt)>0){if(nt>0&&nt<=2&&d>0){let Ut=Math.atan2(dt,pt)-a.yaw;Ut=Math.atan2(Math.sin(Ut),Math.cos(Ut)),a.yaw+=Ut*.5}return a.pos=[mt,zt,a.pos[2]],!0}}}for(let F of[1.5,-1.5,2.2,-2.2,Math.PI]){let O=d*.6,et=Math.cos(a.yaw+F)*O,nt=Math.sin(a.yaw+F)*O;if(L(a.pos[0]+et,a.pos[1]+nt))return a.pos=[a.pos[0]+et,a.pos[1]+nt,a.pos[2]],a.yaw+=F*.5,!0}return!1},Vx=()=>{if(Rl.current)return;let a=performance.now(),v=d=>{let L=Math.min(.05,(d-a)/1e3);a=d;let k=Fe.current,F=Ie.current;if(!k||!F||wr.current.size===0){Rl.current=0;return}wr.current.has("left")&&(k.yaw+=1.5*L),wr.current.has("right")&&(k.yaw-=1.5*L);let O=(wr.current.has("fwd")?1:0)-(wr.current.has("back")?1:0);O&&Cl(k,F,1e3*L*O),Xr(),Rl.current=requestAnimationFrame(v)};Rl.current=requestAnimationFrame(v)},Zo=(a,v)=>{if(v){let d=Fe.current;d&&Ie.current&&Re.current==="walk"&&!wr.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?Cl(d,Ie.current,250):a==="back"&&Cl(d,Ie.current,-380),Xr()),wr.current.add(a),Vx()}else wr.current.delete(a)},Il=(a,v)=>{let L={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!L||Re.current!=="walk"||(a.preventDefault(),Zo(L,v))},ph=(0,X.useRef)(Il);ph.current=Il,(0,X.useEffect)(()=>{if(ht!=="walk")return;let a=L=>{let k=L.target;return!!k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA"||k.tagName==="SELECT"||k.isContentEditable||k.tagName==="CANVAS")},v=L=>{a(L)||ph.current(L,!0)},d=L=>{a(L)||ph.current(L,!1)};return window.addEventListener("keydown",v),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",v),window.removeEventListener("keyup",d),wr.current.clear()}},[ht]);let Gx=a=>{a!==ht&&(Yi(""),hs(!1),fi.current=null,a==="walk"&&Ie.current&&!Fe.current&&(Fe.current=Wl(Ie.current,re.current)),ft(a))},Fw=()=>{!Ar||!Vt.current||(me(!0),setTimeout(()=>{try{let k=document.createElement("canvas");k.width=2400,k.height=1630;let F=k.getContext("2d"),O=la(e,{legs:it,lights:J,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:xt}),et=ht==="orbit"?rr(Vt.current,2400,1500):Gl(Fe.current,2400,1500,Vr.current),nt={shadows:ce.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Pn.copperBtn,dark:!1,lights:J,level:$/100,scale:2},pt=!1;if(Ei.current&&!Be.current)try{let mt=Ei.current.capture(O,et,nt,2400,1500);F.drawImage(mt,0,0,2400,1500),ys(F,O,et,{...nt,glOverlay:!0,glKeep:!0}),pt=!0,requestAnimationFrame(()=>Sr.current&&Sr.current())}catch{pt=!1}pt||ys(F,O,et,nt),window.__millcutPicGl=pt,F.fillStyle="#ffffff",F.fillRect(0,1500,2400,130),F.fillStyle="#151515",F.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let dt=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";F.fillText(dt,40,1552),F.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",F.fillStyle="#555",F.fillText(`Fronts: ${$s(e.finishes,"fronts")} \xB7 Worktop: ${$s(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${$s(e.finishes,"splashback")}`:""} \xB7 ${it?"Legs":"Plinth"}${J?` \xB7 Lights ${$}%`:""}`,40,1596),F.textAlign="right",F.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",F.fillStyle=Pn.copperBtn,F.fillText("Millcut",2360,1552),F.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",F.fillStyle="#777",F.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),k.toBlob(mt=>{if(me(!1),!mt){B("Sorry, this phone couldn't make the picture.");return}let zt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Me({url:URL.createObjectURL(mt),blob:mt,name:`millcut-${zt}.png`}),window.__millcutPic={blob:mt,name:`millcut-${zt}.png`},B("")},"image/png")}catch{me(!1),B("Sorry, this phone couldn't make the picture.")}},30))},Jo=()=>{let a=Mr.current;if(!a||!Ar||!Vt.current||Mn)return;let d=Math.max(200,a.clientWidth||te.w),L=Math.max(150,a.clientHeight||te.h),F=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,O=Math.min(2,F/Math.max(d,L)),et=Math.round(d*O),nt=Math.round(L*O),pt=ht==="orbit"?rr({...Vt.current},et,nt):Gl({...Fe.current},et,nt,Vr.current),dt={legs:it,lights:J,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:xt},mt=++hi.current,zt=Vm(e,Qh(it,J,xt));Pe.current={cam:pt,W:et,H:nt,opts:dt,dopts:{shadows:ce.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Pn.copperBtn,dark:!1,lights:J,level:$/100,scale:O},extra:Qh(it,J,xt)},un(!0),B("");let Yt=()=>{hi.current===mt&&(un(!1),B("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(hi.current!==mt)return;let Ut;try{Ut=la(e,dt)}catch{Yt();return}setTimeout(()=>{if(hi.current===mt)try{let Q=document.createElement("canvas");Q.width=et,Q.height=nt;let gt=Q.getContext("2d");if(!gt){Yt();return}let bt={shadows:ce.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Pn.copperBtn,dark:!1,lights:J,level:$/100,scale:O},Ht=!1;if(Ei.current&&!Be.current)try{let Zt=Ei.current.capture(Ut,pt,bt,et,nt);gt.drawImage(Zt,0,0,et,nt),ys(gt,Ut,pt,{...bt,glOverlay:!0,glKeep:!0}),Ht=!0,requestAnimationFrame(()=>Sr.current&&Sr.current())}catch{Ht=!1}Ht||ys(gt,Ut,pt,bt),window.__millcutPicGl=Ht,setTimeout(()=>{hi.current===mt&&Q.toBlob(Zt=>{if(hi.current!==mt)return;if(!Zt){Yt();return}let be=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ke(ie=>(ie&&URL.revokeObjectURL(ie.url),{url:URL.createObjectURL(Zt),blob:Zt,name:`millcut-render-${be}.png`,w:et,h:nt,hash:zt})),un(!1)},"image/png")},0)}catch{Yt()}},20)},20))},Pl=(0,X.useRef)([]);Pl.current=gn;let Ko=()=>{Pl.current.forEach(a=>URL.revokeObjectURL(a.url)),Pl.current=[],He([]),Ti(null)},Wx=()=>{Ae&&(Pl.current.forEach(a=>{a.url!==Ae.url&&URL.revokeObjectURL(a.url)}),He([Ae]),Cn(!0))},Xx=a=>new Promise((v,d)=>{let L=Pe.current;if(!L){d(new Error("no render"));return}try{let k=a==="open"?zm(e):e,F=la(k,{...L.opts,openId:null,openFronts:[]}),O=document.createElement("canvas");O.width=L.W,O.height=L.H;let et=O.getContext("2d");if(!et){d(new Error("no canvas"));return}let nt=ys(et,F,L.cam,L.dopts)||[],pt=new Set;nt.forEach(mt=>{let zt=mt.tag&&mt.tag.unitId;zt&&!pt.has(zt)&&mt.pts.some(([Yt,Ut])=>Yt>=0&&Yt<=L.W&&Ut>=0&&Ut<=L.H)&&pt.add(zt)});let dt={};(F.appFaces||[]).forEach(mt=>{pt.has(mt.unitId)&&(dt[mt.kind]=(dt[mt.kind]||0)+1)}),O.toBlob(mt=>mt?v({blob:mt,inFrame:[...pt],drawn:dt}):d(new Error("blob")),"image/png")}catch(k){d(k)}}),Ll=async a=>{let v=[];for(let d of a.images)try{v.push(d.dataUri?Jm(d.dataUri):await(await fetch(d.url)).blob())}catch{}return v},up=async a=>{if(!xe||ge)return;Jn(""),Se("");let v=$l();if(!v){Jn(qm);return}if(typeof navigator<"u"&&navigator.onLine===!1){Jn(Ym);return}let d=Pe.current;if(!d||jh(xe.hash,e,d.extra)){Jn(Gm);return}let L=ze,k=Jh(L).calls;if(a!==!0){let et=Xm(k);if(et){Se(et);return}}on(!0);let F=!!d.opts.lights,O=async(et,nt,pt)=>{let dt=await Zm(et),mt=await $m({job:e,image:dt,key:v,prompt:nt,n:pt});return mt.ok&&Zl()&&Wm(1),mt};try{let et=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",nt=Yt=>/png/.test(Yt.type)?"png":"jpg",pt=[],dt={mode:L,prompts:[],drawn:[],named:[]},mt=async(Yt,Ut)=>{let Q=await Xx(Yt),gt=Kh(e,{mode:Yt,lights:F,inFrame:Q.inFrame});return dt.prompts.push(gt),dt.drawn.push(Q.drawn),dt.named.push(Hm(e,Yt,Q.inFrame).byKind),{cap:Q,prompt:gt,r:await O(Q.blob,gt,Ut)}};if(L==="closed"||L==="open"){let{r:Yt}=await mt(L);if(!Yt.ok){Jn(Yt.msg);return}pt=(await Ll(Yt)).map(Ut=>({blob:Ut}))}else{let Yt=L==="compare"?1:void 0,[Ut,Q]=await Promise.all([mt("closed",Yt),mt("open",Yt)]),gt=[Ut.r,Q.r].find(Ht=>!Ht.ok),bt=null;if(L==="compare"){let Ht=await Qm(Ut.cap.blob,Q.cap.blob),Zt=Kh(e,{mode:"side",lights:F,inFrame:Ut.cap.inFrame,inFrameOpen:Q.cap.inFrame});dt.prompts.push(Zt);let be=await O(Ht,Zt,1);if(be.ok){let ie=await Ll(be);ie[0]&&(bt=await jm(ie[0]))}else if(!gt){Jn(be.msg);return}}if(gt&&!bt){Jn(gt.msg);return}if(!gt){let Ht=await Ll(Ut.r),Zt=await Ll(Q.r);for(let be=0;be<Math.min(Ht.length,Zt.length);be++)pt.push({blob:await Km(Ht[be],Zt[be]),label:L==="compare"?"Two renders joined":void 0})}bt&&pt.unshift({blob:bt,label:"One render, both halves"}),gt&&Jn("Only the one-render picture came back: "+gt.msg)}window.__millcutAiLast=dt;let zt=pt.map((Yt,Ut)=>({url:URL.createObjectURL(Yt.blob),blob:Yt.blob,label:Yt.label,name:`millcut-ai-render-${et}${L==="closed"?"":"-"+L}${pt.length>1?"-"+(Ut+1):""}.${nt(Yt.blob)}`}));if(!zt.length){Jn("Couldn't make the AI picture. Try again.");return}Ko(),Cn(!1),He(zt),Ti(zt[0])}catch{Jn("Couldn't make the AI picture. Try again.")}finally{on(!1)}},qx=()=>{Ko(),Cn(!1),Jn(""),Se(""),Jo()},Yx=()=>{Cn(!1),Ko(),on(!1),Jn(""),hi.current++,un(!1),ke(a=>(a&&URL.revokeObjectURL(a.url),null))},Dl=typeof navigator<"u"?navigator:{},Ow=(()=>{if(!Qt||!Dl.canShare||typeof File>"u")return!1;try{return Dl.canShare({files:[new File([Qt.blob],Qt.name,{type:"image/png"})]})}catch{return!1}})(),hp=a=>{a&&Um(a.blob,a.name,"Kitchen design")},dp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Yh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[fp,pp]=(0,X.useState)(!1),[mh,$x]=(0,X.useState)(!0),[gh,Zx]=(0,X.useState)(!1),Jx=async()=>{if(!xe)return;let a=[...mh?id(e.finishes):[],...gh?["Coating: "+Wh(e.finishes,e.walls.flatMap(v=>v.units||[]))]:[]];try{let v=a.length?await rg(xe.blob,a):xe.blob,d=xe.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:v}],Yh(d,v,v.type||"image/png"),pp(!1)}catch{B("Sorry, this phone couldn't make the supplier picture.")}},Bw=()=>hp(Qt),kw=()=>dp(Qt),Pi=!!Ae&&!hn,Kx=(()=>{let a=Ae||xe;if(Pi)return!1;if(a&&Nm())return!0;if(!a||!Dl.canShare||typeof File>"u")return!1;try{return Dl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,X.useEffect)(()=>{if(_t||_e!=="half"){ln&&qe(!1);return}let a=document.getElementById("three-body"),v=()=>{let L=document.getElementById("three-body"),k=!!L&&L.scrollHeight-L.clientHeight-L.scrollTop>24;qe(F=>F===k?F:k)};v();let d=setTimeout(v,300);return a&&a.addEventListener("scroll",v,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",v)}}),(0,X.useEffect)(()=>{if(!xe)return;let a=()=>{let d=document.getElementById("render-overlay"),L=document.getElementById("view3d-wrap");if(!d||!L)return;let k=L.getBoundingClientRect(),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,O=document.getElementById("tab-bar"),et=O&&getComputedStyle(O).display!=="none"?O.getBoundingClientRect():null,nt=et&&et.top>F/2?Math.min(F,et.top):F,pt=Math.max(0,-k.top),dt=Math.round(Math.min(k.bottom,nt)-Math.max(0,k.top));dt>=200&&Math.round(k.height)-dt>1?(d.style.bottom="auto",d.style.top=pt+"px",d.style.height=dt+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let v=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(v),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[xe,Ae]),!Tr||!Ar)return(0,T.jsx)("div",{style:{color:b.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let Qx={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},wn=44,[Rr,xh]=(0,X.useState)(!1),[Nl,mp]=(0,X.useState)(!1);(0,X.useEffect)(()=>{mp(!1)},[n,at]);let[yh,jx]=(0,X.useState)(70);(0,X.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),v=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,L=v&&d>v*.5?0:d;Math.abs(L-yh)>1&&jx(L)});let Ke=!_t&&!h&&te.w>=280,Bn={width:52,height:52,borderRadius:26,border:"none",background:W?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:b.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Ul=(a,v,d)=>(0,T.jsx)("button",{type:"button","aria-label":d,style:{...Bn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:L=>{L.preventDefault(),Zo(a,!0)},onPointerUp:()=>Zo(a,!1),onPointerLeave:()=>Zo(a,!1),onPointerCancel:()=>Zo(a,!1),children:v}),zw=e.walls.some(a=>(a.units||[]).length>0),gp={width:44,height:44,borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},_h=a=>s({lights:!0,lightLevel:_n(Math.round(a),0,100)}),ty=(0,T.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,T.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:gp,onClick:()=>_h($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,T.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>_h(+a.target.value),style:{width:110,height:44,accentColor:Pn.copperBtn,touchAction:"pan-y",margin:0}}),(0,T.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:gp,onClick:()=>_h(Math.floor($/10)*10+10),children:"+"})]}),vh=typeof window<"u"&&window.innerHeight<700,ps=typeof window<"u"&&window.innerHeight<500,bh=()=>{c&&c(),Wr.current=!0},Mh=(0,X.useRef)(null),[Hs,ey]=(0,X.useState)(44),Fl=(0,X.useRef)(null),[xp,yp]=(0,X.useState)(!1);(0,X.useEffect)(()=>{let a=Fl.current;if(!a){yp(!1);return}let v=0,d=()=>{let F=a.scrollWidth-a.clientWidth-a.scrollLeft>2;yp(O=>O===F?O:F)};d();let L=()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)};a.addEventListener("scroll",L,{passive:!0});let k=typeof ResizeObserver<"u"?new ResizeObserver(L):null;if(k){k.observe(a);for(let F of Array.from(a.children))k.observe(F)}return window.addEventListener("resize",L),()=>{cancelAnimationFrame(v),a.removeEventListener("scroll",L),k&&k.disconnect(),window.removeEventListener("resize",L)}}),(0,X.useEffect)(()=>{if(!pn)return;let a=Mh.current;if(!a)return;let v=0,d=()=>{let k=Math.round(a.getBoundingClientRect().height);k>0&&ey(F=>Math.abs(F-k)>1?k:F)};d();let L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)}):null;return L&&L.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(v),L&&L.disconnect(),window.removeEventListener("resize",d)}});let en={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:b.font.family},_p=e.walls.flatMap((a,v)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:v}))).map((a,v)=>({...a,n:v+1})),Sh=(a,v)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(L=>L.id===a?{...L,...v}:L)}))}),vp=(a,v)=>s({finishes:{...e.finishes||sr,[a]:v}}),[wh,bp]=(0,X.useState)(0);(0,X.useEffect)(()=>{if(_t){bp(0);return}let a=()=>{let F=document.getElementById("zoom-extra-3d"),O=F&&F.parentElement;if(!O)return;let et=O.getBoundingClientRect().top,nt=0;for(let dt of["tab-tip","top-bar"]){let mt=document.getElementById(dt);if(!mt)continue;let zt=mt.getBoundingClientRect();zt.height>0&&zt.bottom>et&&zt.top<et+120&&(nt=Math.max(nt,zt.bottom))}let pt=Math.max(0,Math.round(nt-et));bp(dt=>Math.abs(dt-pt)>1?pt:dt)};a();let v=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,k=document.getElementById("tab-tip");return L&&k&&L.observe(k),()=>{cancelAnimationFrame(d),clearTimeout(v),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),L&&L.disconnect()}});let ms={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:b.fill.secondary,color:b.text.primary,fontSize:16,fontWeight:600,fontFamily:b.font.family,cursor:"pointer"},Qe=a=>({...ms,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${b.text.accent}`:"2px solid transparent",background:a?b.fill.accentSubtle:b.fill.secondary}),tr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Th=_t&&!h&&ht==="orbit",ny=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),pn=Th&&(te.h>=480||ny),Li=pn&&te.w>0&&te.w<760&&te.h<480,er=pn&&(typeof window>"u"||window.innerWidth>=ih),[Eh,Mp]=(0,X.useState)(0),[gs,qr]=(0,X.useState)(!1),[Sp,iy]=(0,X.useState)(0),wp=(0,X.useRef)({});(0,X.useLayoutEffect)(()=>{let a=Mh.current,v=Fl.current;if(!er||!a||!v){Eh!==0&&Mp(0),gs&&qr(!1);return}let d=()=>{let O=a.offsetParent;if(!O)return;let et=O.getBoundingClientRect(),nt=a.getBoundingClientRect();if(!et.width)return;let pt=et.left+O.clientLeft+O.clientWidth-10;for(let Jt of["view3d-full-btn","back-btn"]){let Te=O.querySelector("#"+Jt);if(!Te)continue;let Le=Te.getBoundingClientRect();Le.width>0&&Le.height>0&&Le.left>nt.left+100&&Le.top<nt.top+44&&Le.bottom>nt.top&&(pt=Math.min(pt,Le.left-8))}let dt=Math.max(1,Math.floor(pt-nt.left)),mt=Array.from(v.querySelectorAll("button"));for(let Jt of mt){let Te=Jt.getBoundingClientRect().width;Jt.id&&Te>0&&(wp.current[Jt.id]=Te)}let zt=Jt=>wp.current[Jt]||0,Yt=mt.filter(Jt=>Jt.id!=="pin-more-btn"),Ut=Yt.filter(Jt=>!!Jt.closest("#pin-3d")),Q=Yt.filter(Jt=>!Jt.closest("#pin-3d")),gt=Li?6:8,bt=Ut.reduce((Jt,Te)=>Jt+zt(Te.id),0)+Math.max(0,Ut.length-1)*gt,Ht=(Jt,Te)=>{let Le=Jt.length+(Te?1:0),In=Li?6:4;return bt+(Le?6:0)+Jt.reduce((gi,xi)=>gi+zt(xi.id),0)+(Te?Math.max(88,zt("pin-more-btn")):0)+Math.max(0,Le-1)*In},Zt=Ht(Q,!1),be=Ht(Q.filter(Jt=>!dx.includes(Jt.id)),!0),ie=Zt<=dt+.5?0:be<=dt+.5?1:2;v.scrollLeft=0,iy(Jt=>Jt===dt?Jt:dt),Mp(Jt=>Jt===ie?Jt:ie),ie===0&&qr(Jt=>Jt&&!1)};d();let L=0,k=()=>{cancelAnimationFrame(L),L=requestAnimationFrame(d)},F=typeof ResizeObserver<"u"?new ResizeObserver(k):null;if(F){a.offsetParent&&F.observe(a.offsetParent),F.observe(v);for(let O of Array.from(v.querySelectorAll("button")))F.observe(O)}return window.addEventListener("resize",k),()=>{cancelAnimationFrame(L),F&&F.disconnect(),window.removeEventListener("resize",k)}}),(0,X.useEffect)(()=>{if(!gs)return;let a=d=>{let L=document.getElementById("pin-more-wrap");L&&!L.contains(d.target)&&qr(!1)},v=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),qr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",v,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",v,!0)}},[gs]);let Yr=!_t&&!h&&!at&&Ke&&typeof window<"u"&&window.innerHeight>=window.innerWidth;Z.current=pn&&!Li?10+Hs+12:0,ym(pn?Li?56:62:0),Li&&!ii&&(Fn.current=14),(0,X.useEffect)(()=>{let a=Vt.current,v=Kn.current;if(!a||!v||a.dist!==v.dist||a.yaw!==v.yaw||a.elev!==v.elev)return;let d=Ie.current;if(!d)return;Ys(Z.current);let L=Qs(d,re.current,qs(d,re.current,pe.current.w,Hr(pe.current.w,pe.current.h)),pe.current.w,Hr(pe.current.w,pe.current.h));Vt.current=L,Kn.current={...L},Qn()},[pn,Hs]);let Qo=(a,v,d)=>{let L=_t?ei===a:En===a||a==="lights"&&En==="view";return(0,T.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":v,"data-active":L?"1":"0",style:{display:_t||L?"block":"none",marginTop:!_t&&a==="lights"?12:void 0,borderBottom:_t?`1px solid ${b.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,T.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":L,onClick:()=>dn(k=>k===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:b.text.primary,fontSize:15.5,fontWeight:700,fontFamily:b.font.family,textAlign:"left"},children:[(0,T.jsx)("span",{children:v}),(0,T.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:b.text.secondary},children:L?"\u25BE":"\u25B8"})]}):a==="lights"?(0,T.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:b.text.primary},children:v}):null,!_t||L?(0,T.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},Tp=(0,T.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[Qo("colours","Colours",(0,T.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Rm.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:v})=>[a==="floor"?(0,T.jsx)(Dm,{finishes:e.finishes,onPick:d=>vp(a,d)},a):(0,T.jsx)(ng,{surface:a,label:v,finishes:e.finishes,wrap:!0,onPick:d=>vp(a,d)},a),a==="fronts"||a==="ends"?(0,T.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,T.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:Am(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||sr,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Em.map(d=>(0,T.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),Im.map(d=>(0,T.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Xh(e)===d,onClick:()=>s({wtBoard:d}),style:Qe(Xh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),Op.map(d=>(0,T.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Dh(e)===d,onClick:()=>s({wtT:d}),style:Qe(Dh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,T.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:Qe((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),_p.length?(0,T.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,T.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),_p.map(({o:a,wi:v,n:d})=>{let L=Kp(a);return(0,T.jsxs)("div",{"data-door":a.id,"data-door-col":L.col,"data-grain":L.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,T.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",sa(v),": ",(Oh.find(k=>k.v===L.col)||{label:"Your colour"}).label]}),(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[ql(Oh,k=>k.label).map(k=>(0,T.jsx)("button",{type:"button","data-leaf-pick":k.v,"aria-pressed":L.col===k.v,"aria-label":k.label+" door",title:k.label,onClick:()=>Sh(a.id,{leafCol:k.v}),style:{width:44,height:44,borderRadius:10,background:k.hex,cursor:"pointer",border:L.col===k.v?"3px solid "+b.text.accent:"1px solid "+b.border.strong,padding:0}},k.v)),(0,T.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,T.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:L.hex,onChange:k=>Sh(a.id,{leafCol:k.target.value}),style:{width:44,height:44,padding:2}})]}),(0,T.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":L.grain,onClick:()=>Sh(a.id,{grain:L.grain?void 0:!0}),style:Qe(L.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),Qo("view","View",(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,T.jsx)(qh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ht,onChange:a=>Gx(a)}),(0,T.jsx)(Js,{label:"Reset view",onClick:wl}),(0,T.jsx)(Ks,{label:"Show inside",value:Mt,onChange:Rt}),ii?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Js,{label:"Open wardrobe",onClick:Bs}),(0,T.jsx)(Js,{label:"Close wardrobe",onClick:ch}),(0,T.jsx)(Ks,{id:"ward-elev-toggle",label:"Inside elevation",value:pi,onChange:ds})]}):null,(0,T.jsx)(Ks,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:xt,onChange:Lt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,T.jsx)(Ks,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,T.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600,color:b.text.primary},children:"Base"}),(0,T.jsx)(qh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:it?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,T.jsx)("span",{style:{fontSize:13,color:b.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),it?(0,T.jsx)(Js,{label:"Look under",onClick:Nx}):null,(0,T.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,T.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,T.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:b.text.primary,strokeWidth:"1.6"}),(0,T.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:b.text.secondary,opacity:".5"})]}),(0,T.jsx)("span",{style:{fontSize:15,fontWeight:600,color:b.text.primary},children:"Shadows"}),(0,T.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Ft===0,onClick:()=>st(0),style:Qe(Ft===0),children:"Off"}),(0,T.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Ft===Xs,onClick:()=>st(Xs),style:Qe(Ft===Xs),children:"Soft"}),(0,T.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Ft,"aria-label":"Shadow strength","aria-valuetext":Ft+"%",onChange:a=>st(+a.target.value),style:{width:110,height:44,accentColor:Pn.copperBtn,touchAction:"pan-y",margin:0}}),(0,T.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:b.text.secondary,minWidth:36},children:[Ft,"%"]})]}),x?(0,T.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":ot,title:"Wireframe: show edges only",onClick:()=>Et(!ot),style:Qe(ot),children:[(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:b.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),Qo("people","People",(0,T.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,T.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,T.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,T.jsx)(Ks,{label:"People for scale",value:kt.on,onChange:a=>It(a)})}),(0,T.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsx)("div",{style:{fontSize:14,color:b.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,T.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:zl.map(a=>{let v=kt.figs.filter(d=>d.type===a.type).length;return(0,T.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":v,"aria-label":"Add a "+a.label.toLowerCase()+" ("+v+" now)",disabled:kt.figs.length>=Bh,style:{...ms,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ie.current,L=d?Vl(d,kt.figs,e.ceiling):{x:0,y:0},k={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(L.x),y:Math.round(L.y),h:a.h};Wt({on:!0,figs:[...kt.figs,k]})},children:["+ ",a.label,v?(0,T.jsxs)("span",{style:{fontWeight:700,color:b.text.accent},children:[" \xB7 ",v]}):null]},a.type)})}),kt.figs.length?(0,T.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:kt.figs.map(a=>(0,T.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,T.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Hl(a,kt.figs)}),(0,T.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Hl(a,kt.figs)+" height in mm",defaultValue:String(a.h),onFocus:v=>v.target.select(),onBlur:v=>{let d=Math.round(Number(v.target.value));isFinite(d)&&d>=tm&&d<=em?Wt({...kt,figs:kt.figs.map(L=>L.id===a.id?{...L,h:d}:L)}):v.target.value=String(a.h)},onKeyDown:v=>{v.key==="Enter"&&v.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,T.jsx)("span",{style:{fontSize:13,color:b.text.secondary},children:"mm"}),(0,T.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Hl(a,kt.figs),style:ms,onClick:()=>{let v=kt.figs.filter(d=>d.id!==a.id);Wt({...kt,figs:v,on:v.length?kt.on:!1})},children:"Delete"})]},a.id))}):null,(0,T.jsxs)("details",{id:"people-src",children:[(0,T.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:b.text.secondary},children:"Where the starting sizes come from"}),(0,T.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:b.text.secondary},children:zl.map(a=>(0,T.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),Qo("lights","Lights",(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[Th?null:(0,T.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":J,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:e.lightLevel})||100}),style:Qe(J),children:[(0,T.jsx)(_x,{on:J,color:b.text.primary})," ",J?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),ty,(0,T.jsxs)("div",{style:{width:"100%"},children:[(0,T.jsx)(Yl,{id:"lp-main",label:"Room lights",on:J,onChange:()=>ee.current("main")}),(0,T.jsx)("div",{style:{height:8}}),(0,T.jsx)(Fm,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:Wp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,T.jsx)("div",{style:{height:8}}),(0,T.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+b.border.default,background:"transparent",color:b.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),Qo("picture","Picture",(0,T.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Th?(0,T.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,T.jsx)(Js,{id:"make-picture-btn",label:Mn?"Making picture\u2026":"Make picture",variant:"primary",disabled:Mn,onClick:Jo}),(0,T.jsxs)("div",{style:{fontSize:14,color:b.text.secondary},children:["Draws this view as a finished picture you can save or share",x?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),ry=(0,T.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-ctl",onClick:()=>q(!M),style:{...Qe(M),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:b.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),M?"Hide controls":"Controls"]}),sy=()=>Mr.current,Ep=()=>{let a=Vt.current,v=Ie.current;if(!a||!v)return;let d=sy(),L=d&&d.clientWidth||800,k=d&&d.clientHeight||600;for(let F=0;F<10;F++){if(!gm(v,rr(a,L,k).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(Of,Math.max(a.elev,.3))}},oy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){vn.current=null;return}let v=performance.now();vn.current={y:a.clientY,h:xl,cur:xl,vy:0,lastY:a.clientY,lastT:v,moved:!1,from:_e}},ay=a=>{let v=vn.current;if(!v)return;let d=a.clientY-v.y;if(!v.moved){if(Math.abs(d)<8)return;v.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let L=performance.now();v.vy=(a.clientY-v.lastY)/Math.max(1,L-v.lastT),v.lastY=a.clientY,v.lastT=L,v.cur=_n(v.h-d,Ho,rh),ae(v.cur)},Ap=(a,v)=>{let d=vn.current;if(vn.current=null,!d||!d.moved)return;De.current=!0,setTimeout(()=>{De.current=!1},0);let L;!v&&d.vy>.5?L="peek":!v&&d.vy<-.5?L=d.from==="peek"?"half":"full":L=[["peek",Ho],["half",zf],["full",rh]].reduce((F,O)=>Math.abs(O[1]-d.cur)<Math.abs(F[1]-d.cur)?O:F)[0],fe(L),ae(null)},ly=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Ol=a=>a==="lights"||a==="picture",jo=Ye&&(_e!=="peek"||!!g),Vs=!_t&&!h?(0,T.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":M||jo?"1":"0","data-snap":_e,"data-phone-sheet":jo?"1":"0",style:Ye&&(jo||!ni)?{position:"fixed",inset:0,display:jo?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:b.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:b.font.family,color:b.text.primary}:ni?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Vo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:b.bg.base,borderRadius:16,border:"1px solid "+b.border.default,overscrollBehavior:"contain",fontFamily:b.font.family,color:b.text.primary}:{position:"absolute",left:0,right:0,bottom:Xf,height:Kt!==null?Kt:xl,display:Vo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:b.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Kt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:b.font.family,color:b.text.primary},children:[(0,T.jsxs)("div",{id:"ctl-head",onPointerDown:oy,onPointerMove:ay,onPointerUp:a=>Ap(a),onPointerCancel:a=>Ap(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,T.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-body","aria-label":M?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{De.current||fe(_e==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,T.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:b.border.strong}})}),(0,T.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:te.w<353||Ye?"wrap":void 0},children:[ly.map(([a,v])=>(0,T.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Ol(a),"aria-hidden":Ol(a)?"true":void 0,tabIndex:Ol(a)?-1:void 0,"aria-pressed":_e!=="peek"&&En===a,onClick:()=>{De.current||(Ve(a),_e==="peek"&&fe("half"))},style:{...Qe(_e!=="peek"&&En===a),...Ol(a)?{display:"none"}:{},flex:te.w<353||Ye?"1 1 22%":"1 1 0",minWidth:Ye?64:te.w<353?44:0,minHeight:44,justifyContent:"center",padding:Ye?"0 8px":"0 2px",fontSize:te.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+b.border.default},children:v},a)),(0,T.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{De.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...Qe(!1),flex:te.w<353||Ye?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:te.w<420?13:15,border:"1px solid "+b.border.default},children:"+ Add"}),_e!=="peek"||Ye?(0,T.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{De.current||fe("peek")},style:{...Qe(!1),flex:Ye?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Ye?56:44,justifyContent:"center",padding:0,fontSize:Ye?18:20,fontWeight:700},children:Ye?"Done":"\xD7"}):null]})]}),(0,T.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:_e==="half"&&ln&&Kt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:_e==="peek"&&Kt===null&&!ni?"none":"block"},children:Tp}),_e==="half"&&ln&&Kt===null?(0,T.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+b.border.default,background:b.bg.base},children:(0,T.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{De.current||fe("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontFamily:b.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,ta=Math.max(Ns,Math.floor((At.w||1200)*.5)),$r=_n(Xn,Ns,ta),Gs=a=>{let v=Math.round(_n(a,Ns,ta));qn(v),je("millcut-3d-panel-w",String(v))},cy=a=>{let v=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Gs($r+v)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Gs($r-v)):a.key==="Home"?(a.preventDefault(),Gs(Ns)):a.key==="End"?(a.preventDefault(),Gs(ta)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),q(!1))},uy=_t&&!h?(0,T.jsxs)(T.Fragment,{children:[An?(0,T.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Ns,"aria-valuemax":ta,"aria-valuenow":Math.round($r),onKeyDown:cy,onPointerDown:a=>{Ue.current={x:a.clientX,w:$r,cur:$r};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let v=Ue.current;v&&(v.cur=_n(v.w-(a.clientX-v.x),Ns,ta),qn(v.cur))},onPointerUp:()=>{let a=Ue.current;Ue.current=null,a&&Gs(a.cur)},onPointerCancel:()=>{let a=Ue.current;Ue.current=null,a&&Gs(a.cur)},onDoubleClick:()=>q(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,T.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,T.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:b.border.strong}})]}):(0,T.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>q(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:16,fontWeight:700,fontFamily:b.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,T.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":An?"1":"0","data-width":Math.round($r),style:{display:An?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round($r)}px`,width:Math.round($r),minWidth:0,boxSizing:"border-box",background:b.bg.base,border:`1px solid ${b.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:b.font.family,color:b.text.primary},children:[(0,T.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${b.border.default}`},children:[(0,T.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,T.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,v])=>(0,T.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!ne.current.on&&It(!0),dn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...ms,minHeight:44,padding:"0 8px",fontSize:14},children:v},a))}),(0,T.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>q(!1),style:{...ms,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,T.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Tp})]})]}):null,mi=Si&&n&&Ar?Ar.units.get(n):null,hy=a=>{Fs(!0),window.setTimeout(()=>{let v=document.getElementById("unit-panel-3d");if(!v)return;let d=[...v.querySelectorAll("label")].find(et=>a.test((et.textContent||"").trim())&&et.querySelector("input, select, button")),L=d?d.querySelector("input, select, button"):null,k=L||[...v.querySelectorAll("div, span")].find(et=>et.children.length===0&&a.test((et.textContent||"").trim()));if(!k)return;if(k.scrollIntoView({block:"center",behavior:"smooth"}),L)try{L.focus({preventScroll:!0}),L.select&&L.select()}catch{}let F=L&&L.closest("label")||k,O=F.style.boxShadow;F.style.boxShadow="0 0 0 3px "+b.text.accent,window.setTimeout(()=>{F.style.boxShadow=O},1200)},60)},Ws=(a,v,d,L)=>(0,T.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>hy(L),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontFamily:b.font.family,cursor:"pointer",textAlign:"left"},children:[(0,T.jsx)("span",{style:{fontSize:12,color:b.text.secondary,lineHeight:"14px"},children:v}),(0,T.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),dy=Si?(0,T.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":kr?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+_n(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:_n(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:b.bg.base,border:"1px solid "+b.border.default,borderRadius:14,overflow:"hidden",fontFamily:b.font.family,color:b.text.primary,animation:"side-in .18s ease-out"},children:[(0,T.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,T.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+b.border.default},children:[(0,T.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:mi?"Unit "+da(e,mi.u.id)+" \xB7 "+Xl(mi.u):"Unit"}),(0,T.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":kr,onClick:()=>Fs(!kr),style:{...ms,fontSize:14},children:kr?"Fewer options":"All options"}),(0,T.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>Sl(),style:{...ms,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),mi?(()=>{let a=vs(mi.u,e.ceiling),v=(mi.u.fittings||[]).length+wm(mi.u,e.ceiling);return(0,T.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+b.border.default},children:[Ws("width","Width",Math.round(mi.u.width)+" mm",/^Width/),Ws("height","Height",Math.round(a.height)+" mm",/^Height/),Ws("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),Nh(mi.u.kind)&&!Uh(mi.u)?null:(0,T.jsxs)(T.Fragment,{children:[Ws("style","Door style",zp(Bp(e,mi.u)),/Door style|Doors and drawers/),Ws("handle","Handle",Hp(kp(e,mi.u)),/Handle|Doors and drawers/)]}),Ws("extras","Extras",v?v+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,T.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,T.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,T.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,ea=!!(N&&n&&!tt&&ht==="orbit"&&N.ok(n)),na=_t&&!h&&ht==="orbit",Ah=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,Rh={width:Ah,height:Ah,minWidth:Ah,opacity:.9},Rp=(0,T.jsxs)("div",{id:"zoom-extra-3d","data-cover":wh,style:Yr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+wh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,T.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Turn lights off":"Turn lights on",title:J?"Turn lights off":"Turn lights on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Bn,width:"auto",minWidth:wn,height:wn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?b.fill.primary:b.bg.base,color:J?b.text.onPrimary:b.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,T.jsx)("span",{children:J?"Turn lights off":"Turn lights on"})]}),(0,T.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:Mn,onClick:Jo,style:{...Bn,width:"auto",minWidth:wn,height:wn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[Mn?"\u2026":"\u{1F4F7}",(0,T.jsx)("span",{children:"Picture"})]})]}),Cp=(0,T.jsxs)("div",{id:"zoom-stack-3d","data-slim":Ke?"1":"0","data-edge":na?"1":void 0,style:Yr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:na?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Ke?6:10,bottom:(Ke?6:10)+(sn?di+(at?0:br):Rn&&!Ji&&!Sn?($n?$n+14:66)+Yn:Yn),display:"flex",flexDirection:Ke&&!h?"column":h||Ke||!_t?"row":"column",flexWrap:Ke&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Ke&&!h?Math.max(96,te.h-58-((Ke?6:10)+(sn?di+(at?0:br):Rn&&!Ji&&!Sn?($n?$n+14:66)+Yn:Yn))):void 0,gap:Ke||!_t?3:8,zIndex:5},children:[(0,T.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:na?{...Bn,...Rh,fontSize:19}:Ke?{...Bn,width:wn,height:wn,fontSize:wn<44?16:19,opacity:.9}:Bn,onClick:()=>{let a=Vt.current;a&&Ci({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,T.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:na?{...Bn,...Rh,fontSize:19}:Ke?{...Bn,width:wn,height:wn,fontSize:wn<44?16:19,opacity:.9}:Bn,onClick:()=>{let a=Vt.current;a&&Ci({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,T.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:na?{...Bn,...Rh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Ke?{...Bn,width:wn,height:wn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Bn,fontSize:13,fontWeight:700},onClick:wl,children:"Reset"}),!_t&&!h&&(n||G)?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Bn,width:wn,height:wn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?b.fill.primary:b.bg.base,color:J?b.text.onPrimary:b.text.primary},children:"\u{1F4A1}"}),(0,T.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:Mn,onClick:Jo,style:{...Bn,width:wn,height:wn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:Mn?"\u2026":"\u{1F4F7}"})]}):null]}),Ip=ht==="orbit"&&!h&&!(G&&!_t)?(0,T.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Yr?{display:sn&&te.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:pn?{position:"absolute",left:10,bottom:10+(Rn&&!Sn?$n?$n+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Ke?{position:"absolute",left:6,bottom:6+(sn?di+(at?0:br):Rn&&!Ji&&!Sn?($n?$n+14:66)+Yn:Yn),display:sn&&te.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(sn?di+(at?0:br):Rn&&!Ji&&!Sn?($n?$n+14:66)+Yn:Yn)+56,display:sn&&te.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Li?(0,T.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Rr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>xh(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Rr?b.fill.primary:b.bg.base,color:Rr?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:["Views ",Rr?"\u25B4":"\u25BE"]}):null,Ke&&!h?(0,T.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Rr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>xh(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Rr?b.fill.primary:b.bg.base,color:Rr?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer",order:2},children:["Views ",Rr?"\u25B4":"\u25BE"]}):null,!Ke&&!Li||h||Rr?(0,T.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,v])=>(0,T.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Bo===a,onClick:d=>{Dx(a),xh(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${v.toLowerCase()}`,style:{minWidth:wn,height:wn,padding:Ke?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ke?.95:1,background:Bo===a?b.fill.primary:b.bg.base,color:Bo===a?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:v},a))}):null]}):null,Pp=ii&&!h&&(!pn||at),Ch=at&&!h,ia=Ch&&Sn,Lp=(0,T.jsxs)("div",{id:"unit-pop",ref:qf,"data-docked":Sn?"1":void 0,"data-collapsed":ia&&!Nl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,yh+16),bottom:10+Yn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:b.bg.base,border:`1px solid ${b.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:b.font.family,...Sn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:ia?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Ji?{left:"auto",right:Math.max(56,yh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[ia?(0,T.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,T.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:b.fill.secondary,fontSize:13.5,fontWeight:600,color:b.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:cn||"Selected unit"}),(0,T.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":Nl,onClick:()=>mp(a=>!a),style:{...en,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:Nl?"Hide \u25BE":"Options \u25B4"}),(0,T.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>Sl(),children:"\xD7"})]}):Sn&&(cn||ea)?(0,T.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[cn?(0,T.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:b.fill.secondary,fontSize:14,fontWeight:600,color:b.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:cn}):null,ea?(0,T.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:b.fill.primary,color:b.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,T.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,T.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!ia||Nl?(0,T.jsxs)(T.Fragment,{children:[!_t||te.h<500?(0,T.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>rp(),style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ii?"room":"kitchen"]}):null,p&&n?(0,T.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&Kf(n)&&Qf(n),p(n)},style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ii&&!Pp?(0,T.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Bs,children:"Open wardrobe"}):null,ii&&!Pp?(0,T.jsx)("button",{type:"button",id:"change-inside-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:_l,children:"Change the inside"}):null,Ch?null:(0,T.jsx)("button",{type:"button",id:"open-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:bh,children:"Open all"}),Ch?null:(0,T.jsx)("button",{type:"button",id:"close-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,T.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...en,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{$i(!1),m&&m()},children:"Edit"}),ia?null:(0,T.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,position:Ji||Sn?Sn?"absolute":"static":"absolute",top:4,right:4,width:Ji?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>Sl(),children:"\xD7"}),w?(0,T.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:w}):null]}):null]}),fy=(0,T.jsxs)("div",{ref:Go,id:at?"view3d-wrap-full":"view3d-wrap","data-port-h":ni?zo:void 0,style:ni?{position:"relative",flex:"0 0 auto",height:zo,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:at?"60%":0,width:"100%",overflow:"hidden"},children:[(0,T.jsx)("canvas",{ref:oh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:at?0:12,pointerEvents:"none"}}),(0,T.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Mr,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:at?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:Fx,onPointerMove:Ox,onPointerUp:cp,onPointerCancel:cp,onKeyDown:a=>Il(a,!0),onKeyUp:a=>Il(a,!1),onContextMenu:a=>a.preventDefault()}),(0,T.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),G?(()=>{let a=e.walls.flatMap(dt=>dt.units||[]).find(dt=>dt.id===G.id);if(!a)return null;let v=Nh(a.kind)&&!Uh(a),d=Math.max(160,Math.min(280,te.w-16)),L=Math.max(8,Math.min(te.w-d-8,G.x+8)),k=Math.max(120,te.h-16),F=Math.max(8,Math.min(te.h-8-Math.min(k,v?220:400),G.y+8)),O=Math.max(100,te.h-F-8),et=(dt,mt)=>{let zt=0,Yt=[];z(Q=>{let gt=Gp(Q,G.id,dt,mt);return zt=gt.n,Yt=gt.kept,gt.job});let Ut=()=>Yt.length?" Kept its own "+(dt==="handle"?"handle":"style")+": "+Yt.map(Q=>"unit "+da(e,Q)).join(", ")+".":"";setTimeout(()=>wt({...G,done:(dt==="handle"?"Handles":dt==="height"?"Handle height":"Door style")+" copied to "+(mt==="all"?"every unit":mt+" units")+" ("+zt+")."+Ut()+" Undo puts it back."}),0)},nt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:14,cursor:"pointer"},pt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,T.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:dt=>dt.stopPropagation(),"data-app":v?"1":void 0,style:{position:"absolute",left:L,top:F,width:d,maxHeight:O,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:b.bg.base,border:"1px solid "+b.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,T.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",da(e,a.id)," \xB7 ",Xl(a)]}),(0,T.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>wt(null),style:{...nt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),P?P(a.id):null,G.done&&G.done!=="remove?"?(0,T.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:b.text.secondary},children:G.done}):null,v?(0,T.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsx)("div",{style:{fontSize:14,color:b.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{wt(null);let dt=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(dt,a.id)},style:nt,children:"Colour, type or size\u2026"}),(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(G.done!=="remove?"){wt({...G,done:"remove?"});return}let dt=a.id;wt(null),z(mt=>({...mt,walls:mt.walls.map(zt=>({...zt,units:(zt.units||[]).filter(Yt=>Yt.id!==dt)}))}))},style:{...nt,color:b.text.danger||b.text.primary},children:G.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(v?[]:["handle","height","door"]).map(dt=>(0,T.jsxs)("div",{children:[(0,T.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:dt==="handle"?"Use this handle on":dt==="height"?"Use this handle height on":"Use this door style on"}),(0,T.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:pt.map(([mt,zt])=>(0,T.jsx)("button",{type:"button",role:"menuitem","data-what":dt,"data-group":mt,onClick:()=>et(dt,mt),style:nt,children:zt},mt))})]},dt)),v?null:(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{wt(null);let dt=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(dt,a.id)},style:nt,children:"Change just this unit\u2026"})]})})():null,!at&&!h?(0,T.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Gt(!0),style:{position:"absolute",top:_t?8:10+wh,right:Ye?92:10,minWidth:44,height:Ye?36:44,padding:_t?"0 12px":Ye?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,T.jsx)(Om,{color:b.text.primary}),(0,T.jsx)("span",{style:Ye?{fontSize:12}:void 0,children:"Full view"})]}):null,cn&&!Wf&&!Sn?(0,T.jsx)("div",{id:"focus-label",style:{position:"absolute",left:us&&Ke&&!h?116:10,top:pn?10+Hs+8:_t&&!h&&ht==="orbit"||Ke&&!h?62:10,right:pn&&ea?"auto":us&&!(Ke&&!h)?at?122:176:at?10:58,maxWidth:pn&&ea?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:b.font.family,background:W?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:b.text.primary,pointerEvents:"none"},children:cn}):null,us?(0,T.jsx)("button",{type:"button",id:"back-btn",onClick:rp,style:{...Bn,position:"absolute",...Ke&&!h?{left:10}:{right:at?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ni?null:Vs,Mn&&!xe?(0,T.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:b.fill.primary,color:b.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:b.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,xe?(0,T.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:at?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,T.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,T.jsx)("img",{id:"render-img",src:(Ae||xe).url,"data-ai":Ae?"1":void 0,alt:Ae?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":xe.w,"data-h":xe.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),ge?(0,T.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:b.fill.primary,color:b.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,T.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:b.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Pi&&gn.length>1?(0,T.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:gn.map((a,v)=>(0,T.jsx)("button",{type:"button",id:`ai-pick-${v+1}`,role:"radio","aria-checked":!!Ae&&Ae.url===a.url,"aria-label":`Picture ${v+1} of ${gn.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>Ti(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Ae&&Ae.url===a.url?`3px solid ${Pn.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,T.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Pi?(0,T.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Ae&&Ae.label?(0,T.jsxs)("b",{id:"ai-pick-label",children:[Ae.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",gn.length>1?` Pick the best of the ${gn.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,x&&!Pi&&!ge&&vh?(0,T.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,T.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,T.jsx)("select",{id:"ai-mode-select",value:ze,onChange:a=>{Xt(a.target.value),Se("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:Zh.map(a=>(0,T.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,T.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[ze==="side"?"about 50p":ze==="compare"?"about 20p":"about 25p",Zl()?" \xB7 "+ed()+"/"+td+" used":""]})]}):null,x&&!Pi&&!ge&&!vh?(0,T.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,T.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),Zh.map(a=>(0,T.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":ze===a.id,onClick:()=>{Xt(a.id),Se("")},style:{...en,minHeight:ps?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:ze===a.id?`3px solid ${Pn.copperBtn}`:"1px solid #9a948c",background:ze===a.id?"#fff":"#3a3836",color:ze===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,T.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,x&&!Pi&&!ge&&!vh?(0,T.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[ze==="closed"||ze==="open"?(0,T.jsxs)(T.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",km]}):ze==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",ze==="open"?" "+Jh("open").note:"",Zl()?` Test renders used: ${ed()} of ${td}.`:""]}):null,bn?(0,T.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,T.jsx)("span",{style:{flex:"1 1 220px"},children:bn}),(0,T.jsx)("button",{type:"button",id:"ai-cap-go",style:{...en,minHeight:44,border:"none",background:Pn.copperBtn,color:"#fff",fontWeight:700},onClick:()=>up(!0),children:"Carry on"}),(0,T.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...en,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Se(""),children:"Cancel"})]}):null,xe&&Pe.current&&jh(xe.hash,e,Pe.current.extra)&&!ge?(0,T.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,T.jsxs)("span",{style:{flex:"1 1 220px"},children:[Ae?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,T.jsx)("button",{type:"button",id:"ai-rerender",style:{...en,minHeight:44,border:"none",background:Pn.copperBtn,color:"#fff",fontWeight:700},onClick:qx,children:"Re-render"})]}):null,ko?(0,T.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:ko}):null,(0,T.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Pi?null:(0,T.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...en,flex:"1 1 100%",minHeight:ps?56:60,fontSize:20,fontWeight:800,border:"none",background:Pn.copperBtn,color:"#fff"},onClick:()=>dp(Ae||xe),children:["\u2B07 ",$h(Ae?"Save picture":"Download picture","Save / share picture")]}),Pi?(0,T.jsx)("button",{type:"button",id:"ai-keep",style:{...en,flex:"1 1 auto",minHeight:ps?44:52,fontSize:17,fontWeight:700,border:"none",background:Pn.copperBtn,color:"#fff"},onClick:Wx,children:"\u2713 Keep this picture"}):null,Pi?(0,T.jsx)("button",{type:"button",id:"ai-discard",style:{...en,flex:"1 1 auto",minHeight:ps?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Ko(),Cn(!1),Jn("")},children:gn.length>1?"Discard all":"Discard"}):null,x?(0,T.jsx)("button",{type:"button",id:"ai-render-btn",disabled:ge,style:{...en,flex:"1 1 auto",minHeight:ps?44:52,fontSize:17,fontWeight:700,...Ae?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:Pn.copperBtn,color:"#fff"}},onClick:()=>up(!1),children:Ae?"Try again":$l()?"Photo render":"Photo render (needs your own key)"}):null,x&&!Ae&&!ge&&!$l()?(0,T.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Ae&&!Pi?(0,T.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Ko(),Cn(!1),Jn("")},children:"Plain render"}):null,Kx?(0,T.jsx)("button",{type:"button",id:"render-share",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>hp(Ae||xe),children:"Share"}):null,x&&!Pi&&!Ae?(0,T.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":fp,"aria-describedby":"export-supplier-why",style:{...en,flex:"1 1 auto",minHeight:ps?44:52,border:"2px solid "+Pn.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>pp(a=>!a),children:["Export for supplier",(0,T.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,x&&fp&&!Ae?(0,T.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,T.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,T.jsx)(Yl,{id:"sup-brand-switch",label:"Show worktop brand",on:mh,onChange:$x,hint:mh?id(e.finishes)[0]:void 0}),(0,T.jsx)(Yl,{id:"sup-coat-switch",label:"Show door coating",on:gh,onChange:Zx,hint:gh?Wh(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,T.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,T.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,T.jsx)("input",{id:"sup-brand",defaultValue:Jl(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||sr,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,T.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,T.jsx)("input",{id:"sup-range",defaultValue:Jl(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||sr,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,T.jsxs)("button",{type:"button",id:"sup-export-go",style:{...en,minHeight:52,fontWeight:700,border:"none",background:Pn.copperBtn,color:"#fff"},onClick:Jx,children:["\u2B07 ",$h("Download supplier picture","Save / share supplier picture")]})]}):null,(0,T.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...en,flex:"1 1 auto",minHeight:ps?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:Yx,children:[(0,T.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,ea&&!Sn?(0,T.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:pn?10+Hs+8:_t&&!h&&ht==="orbit"&&cn?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:b.fill.primary,color:b.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:b.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,T.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,T.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,tt?(0,T.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:pn?10+Hs+8+(cn?48:0):_t&&!h&&ht==="orbit"&&cn?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:tt.includes("\u26A0")?"#c0392b":b.fill.primary,color:b.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:b.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:tt}):null,Rn?Sn?Hf?(0,Bf.createPortal)(Lp,Hf):null:Lp:null,sn?(0,T.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":te.h<320?"1":"0","data-size":Ye?"full":Mi?"big":"peek",style:Ye?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:b.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:b.font.family,color:b.text.primary}:{position:"absolute",left:0,right:0,bottom:at?0:br,height:di,display:"flex",flexDirection:"column",zIndex:6,background:b.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:b.font.family,color:b.text.primary},children:[(0,T.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,T.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,T.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Mi?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Us.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let v=Us.current;if(Us.current=null,v===null)return;let d=a.clientY-v;d<-20?$i(!0):d>20?$i(!1):$i(!Mi)},children:(0,T.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:b.border.strong}})}),(0,T.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Mi,onClick:()=>{if(Ye){f&&f();return}$i(!Mi)},style:{flex:"0 0 auto",minHeight:Ye?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:Ye?"Done":Mi?"Smaller":"Expand"})]}),(0,T.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,T.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:at?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,T.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,_t&&!h&&ht==="orbit"?(0,T.jsxs)(T.Fragment,{children:[pn?(0,T.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,er?(0,T.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,Li?(0,T.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,T.jsxs)("div",{id:"pin-top-3d",ref:Mh,"data-compact":Li?"1":void 0,style:pn?{position:"absolute",left:10,top:10,...Li?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:er?Sp?Sp+"px":"calc(100% - 132px)":us?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,T.jsxs)("div",{id:"pin-actions-3d",ref:Fl,className:"pin-scroll-3d",style:er?{display:"flex",flexWrap:"wrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:pn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...xp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,T.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:pn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,T.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:Mn,onClick:Jo,style:{...Qe(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:Mn?"Making picture\u2026":"Make picture"}),(0,T.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Qe(J),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,T.jsx)(_x,{on:J,color:b.text.primary})," ",J?"Turn lights off":"Turn lights on"]})]}),pn?(()=>{let a=[ii?(0,T.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":Ax(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Bs,style:{...Qe(!1),...tr},children:"Open wardrobe"}):null,ii?(0,T.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:_l,style:{...Qe(!1),...tr},children:"Change the inside"}):null,(0,T.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:bh,style:{...Qe(!1),...tr},children:"Open doors"}),ii?(0,T.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":pi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ds(!pi),style:{...Qe(pi),...tr},children:"Inside elevation"}):null,(0,T.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...Qe(!1),...tr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,T.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...Qe(!!i),...tr},children:"Sizes"}):null,(0,T.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>Rt(!Mt),style:{...Qe(Mt),...tr},children:"Units"}),(0,T.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":kt.on,title:"People for scale",onClick:()=>It(!kt.on),style:{...Qe(kt.on),...tr},children:"People"}),(0,T.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:wl,style:{...Qe(!1),...tr},children:"Reset view"})].filter(Boolean),v=er&&Eh>0,d=L=>v&&dx.includes(L.props.id);return(0,T.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:er&&Eh===2?"contents":"flex",flexWrap:er?"wrap":"nowrap",flex:er?"0 1 auto":"0 0 auto",maxWidth:er?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter(L=>!d(L)),v?(0,T.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:L=>{let k=L.relatedTarget;k&&!L.currentTarget.contains(k)&&qr(!1)},children:[(0,T.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":gs,"aria-controls":"pin-more-menu",onClick:()=>qr(L=>!L),onKeyDown:L=>{L.key==="ArrowDown"&&(L.preventDefault(),qr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...Qe(gs),...tr},children:"More \u25BE"}),(0,T.jsx)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!gs,onClick:L=>{let k=L.target.closest("button");k&&!k.disabled&&(qr(!1),requestAnimationFrame(()=>{let F=document.activeElement;(!F||F===document.body||F===k)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:gs?"flex":"none",position:"absolute",right:0,top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:210,maxWidth:"100%",maxHeight:Math.max(160,(te.h||600)-Hs-90),overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:a.filter(d)})]}):null]})})():null]}),pn&&!er&&xp?(0,T.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=Fl.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Li?38:44,width:34,borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Yr?null:Ip,ht==="orbit"?(0,T.jsxs)(T.Fragment,{children:[Yr?null:Cp,!_t&&!h&&!Yr&&V&&!n&&!G&&!(te.w>0&&te.w<300)?(0,T.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Ke?84:10,bottom:(Ke?6:10)+(sn?di+(at?0:br):Rn&&!Ji&&!Sn?($n?$n+14:66)+Yn:Yn),zIndex:5},children:V}):null,!Yr&&!_t&&!h&&!n&&!G&&!M?Rp:null]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":zs==="small"?"Map. Tap to enlarge":zs==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:Px,style:zs==="off"?{...Bn,position:"absolute",...te.w>te.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...te.w>te.h?{right:64}:{left:10},top:10,width:zs==="small"?Math.min(100,te.w*.28):150,height:zs==="small"?Math.min(80,te.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:zs==="off"?"\u{1F5FA}":""}),(0,T.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(sn?di+(at?0:br):Yn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Ul("left","\u25C0","Turn left"),Ul("fwd","\u25B2","Walk forward"),Ul("back","\u25BC","Walk back"),Ul("right","\u25B6","Turn right")]})]})]}),Bl=!_t&&!h&&x?(0,T.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,T.jsx)(tg,{id:"phone-price-job",compact:!0})}):null,py=!at&&(!_t||R)?(0,T.jsxs)("div",{id:"three-top","data-phone-price":Bl?"1":void 0,style:{...Qx,margin:"0 0 6px",flex:"0 0 auto"},children:[Bl?(0,T.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,R,Bl]}):null,Dp=(0,T.jsxs)("div",{id:"view3d-layout",ref:D,style:h?{display:"flex",width:"100%",height:"100%"}:at?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Ye?"calc(100dvh - 140px)":At.h||520},children:[(0,T.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:py,fy,Yr&&ht==="orbit"&&!(G&&!_t)?(0,T.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,T.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,T.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Ip}),V&&!n&&!G?(0,T.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:V}):null,(0,T.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Cp}),!n&&!G&&!M?(0,T.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":qt,onClick:()=>Dt(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${b.border.default}`,background:qt?b.fill.primary:b.bg.base,color:qt?b.text.onPrimary:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",qt?"\u25B4":"\u25BE"]}):null]}),qt&&!n&&!G&&!M?(0,T.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${b.border.default}`,background:b.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Rp,(0,T.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Dt(!1),Gt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ii&&!h&&!pn&&!at?(0,T.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,T.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Bs,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,T.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:_l,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,T.jsx)("button",{type:"button",id:"ward-close-phone",onClick:ch,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,T.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":pi,onClick:()=>ds(!pi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:pi?b.fill.accentSubtle:b.bg.base,color:b.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ni&&Vs?(0,T.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Ye&&jo&&typeof document<"u"?(0,Bf.createPortal)(Vs,document.body):Vs}):null,Ye&&!h&&!at?(0,T.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Ve("colours"),fe("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Ye&&!ni&&Vs?Vs:null,at&&!h?(0,T.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+b.border.weak,background:b.bg.base,boxSizing:"border-box",width:"100%"},children:ii?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"full-ward-open",onClick:Bs,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,T.jsx)("button",{type:"button",id:"full-ward-close",onClick:ch,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,T.jsx)("button",{type:"button",id:"full-ward-inside",onClick:_l,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,T.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":pi,onClick:()=>ds(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:pi?b.fill.primary:b.fill.secondary,color:pi?b.text.onPrimary:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"full-open-all",onClick:bh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,T.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,T.jsx)("button",{type:"button",id:"full-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ui({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:J?b.fill.accentSubtle:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:J?"Lights off":"Lights on"}),(0,T.jsx)("button",{type:"button",id:"full-reset",onClick:()=>wl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,yl?(0,T.jsx)("div",{id:"unit-pop-dock",ref:bx,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:Sn?at?"0 6px 6px":"6px 0 78px":0}}):null,ii&&!h&&!at&&pi&&yl?(0,T.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,T.jsx)(rd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ds(!1)})}):null]}),Si?dy:uy]});return(0,T.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!at&&!_t&&!h&&V&&te.w>0&&te.w<300?(0,T.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,at?(0,T.jsx)(Bm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Gt(!1),$i(!1)},title:(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?ry:null,R,Bl]}),children:Dp}):Dp,S?(0,T.jsx)("div",{style:{fontSize:15,color:b.text.danger,marginTop:6},children:S}):null,ii&&!h&&!at&&pi&&!yl?(0,T.jsx)(rd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ds(!1)}):null]})}var X,Bf,T,dx,_n,ih,Ns,fx,px,mx,gx,xx,Of,Iw,fl,Dw=Zr(()=>{Ty();Pm();Iy();Cy();X=ir(Ih()),Bf=ir(my());Lm();Qp();Ry();gy();pa();xy();ig();wy();sg();pa();Ay();_y();vy();yy();Sy();by();og();vm();Ey();hx();T=ir(Zs()),dx=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],_n=(i,t,e)=>Math.max(t,Math.min(e,i)),ih=900,Ns=240,fx=72,px=264,mx=.006,gx=.005,xx=.22,Of=1.4,Iw=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,fl=(i,t,e)=>i+(t-i)*e});Dw();export{Of as ELEV_MAX,xx as ELEV_MIN,gx as ORBIT_ELEV,mx as ORBIT_YAW,Lw as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

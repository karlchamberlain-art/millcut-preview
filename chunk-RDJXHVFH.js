import{$ as _m,B as om,C as zx,D as am,E as Nl,I as Ch,J as Ih,K as lm,L as cm,M as Ph,N as um,O as Lh,P as Dh,Q as hm,R as Nh,S as Ul,T as Uh,U as dm,V as fm,W as pm,X as mm,Y as gm,Z as xm,_ as ym,a as Dl,aa as vm,b as rm,ba as bm,c as kx,ca as Hx,ga as Mm,ia as Vx,z as sm}from"./chunk-ZMGOT6PN.js?v=v4af52cc";import{a as Rx,b as Ll,ba as nm,d as jp,da as Ah,ea as im,ga as Rh,ha as Bx,y as em,z as Ox}from"./chunk-ZP6MFH4A.js?v=v4af52cc";import"./chunk-RE5BFZP5.js?v=v4af52cc";import{$b as xh,$c as Tp,Aa as gp,Ad as Cp,Ah as Jp,Ba as Px,Bd as _h,Be as Ko,Bh as ia,Cd as Ip,Ce as Np,Dd as Rl,Dh as Kp,Ed as Dx,Ee as Qo,Eh as ji,F as up,Fd as Pp,Fe as wr,Gd as Nx,Ge as jo,Gh as zs,He as Cl,Hg as Yp,Ie as Up,Ig as na,Je as Fp,Ke as Os,Le as Op,Me as Bp,Nb as xp,Nd as vh,Ne as ds,Nf as Pl,Ob as yp,Oc as Jo,Oe as fs,Oh as Qp,Pb as _p,Pc as Ii,Pd as bh,Pe as kp,Ph as Th,Qe as Bs,R as fh,Re as ks,Sb as vp,Se as zp,Tb as bp,Te as Hp,Tf as Gp,Ue as Mh,V as Cx,Vd as Lp,Ve as Il,Vf as Sh,Wb as Mp,We as ta,Xb as Sp,Xe as ea,Xh as ra,Yb as Lx,Yd as Ux,Ye as Vp,_ as ph,_f as Wp,a as uh,aa as mh,ac as wp,bg as Xp,bi as Hs,cg as ps,di as An,ea as gh,ei as sa,fg as qp,ja as Ix,l as hh,li as Vs,m as ap,n as lp,o as dh,oc as Zo,oi as Eh,p as cp,pi as Gs,qi as tm,ra as hp,re as Dp,sa as dp,ta as fp,ua as pp,ud as yh,vd as El,wd as Ep,we as Fx,wh as $p,xd as Ap,yd as Rp,yh as Zp,za as mp,zd as Al,zh as wh}from"./chunk-RUEZFGNF.js?v=v4af52cc";import{a as Gr,c as Qi,d as an}from"./chunk-AZRONB6N.js?v=v4af52cc";function Sm(i,t,e){if(t==="match"){let r=e&&e.fronts||ji.fronts;return/^(tex|metal|glass|tng):/.test(r)?ji.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?dh(t,lp,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):dh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Kp(t))}function Gx({surface:i,c:t,finishes:e,style:n}){let r=(0,Wr.useRef)(null),[s,o]=(0,Wr.useState)(typeof IntersectionObserver>"u");return(0,Wr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Rn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?Sm(i,t,e):"#d9d5cc"}})}function Wx({surface:i,label:t,cur:e,onPick:n}){let r=sa(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!ia[i].some(g=>g.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Wr.useState)(o);(0,Wr.useEffect)(()=>{u(o)},[o]);let p=(g,f=s)=>{let x=Fh(g);x&&n(i==="walls"&&f?"tng:"+x:x)};return(0,Rn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Rn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Rn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onChange:g=>{u(g.target.value),p(g.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Rn.jsx)("span",{children:"Pick any colour"})]}),(0,Rn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:g=>{let f=g.target.value;u(f);let x=Fh(f);x&&p(x)},onBlur:()=>{let g=Fh(c);g?(u(g),p(g)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Rn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>p(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function wm({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=sa(),o=((e||ji)[i]||ji[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=Ll(ia[i].filter(f=>!f.dup||f.c.toLowerCase()===o),f=>f.name),g=i==="walls"||i==="fronts";return(0,Rn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Rn.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Rn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(f=>{let x=f.c.toLowerCase()===o;return(0,Rn.jsxs)("button",{type:"button","data-swatch":i,"data-value":f.c,"aria-pressed":x,"aria-label":`${t}: ${f.name}`,onClick:()=>r(f.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Rn.jsx)(Gx,{surface:i,c:f.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Rn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:Sm(i,f.c,e),border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Rn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:x?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:f.name})]},f.c)})}),g?(0,Rn.jsx)(Wx,{surface:i,label:t,cur:o,onPick:r}):null]})}var Wr,Rn,Fh,Tm=Gr(()=>{Wr=Qi(uh());jp();tm();ra();cp();Rn=Qi(Hs());Fh=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function Fl(i){let t=(i&&i.worktop||"").toLowerCase(),e=ia.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:zs(i,"worktop")}}function Oh(i){let t=Fl(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Xx(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),x=g+o*2,_=s+o*2,T=Math.round(8*r);i.beginPath(),i.moveTo(f+T,c),i.arcTo(f+x,c,f+x,c+_,T),i.arcTo(f+x,c+_,f,c+_,T),i.arcTo(f,c+_,f,c,T),i.arcTo(f,c,f+x,c,T),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+o,c+o),c+=_+l}),i.restore()}function Em(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),Xx(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var Am=Gr(()=>{ra()});function Bh({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>vh(R))),[s,o]=(0,oa.useState)(-1);(0,oa.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,oa.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,me.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,f=Math.max(1,g.length),x=Math.max(i.ceiling,1),_=640,T=40,m=16,y=26,E=Math.min((_-T-12)/f,300/x),L=m+x*E+y,A=h=>T+h*E,P=h=>m+(x-h)*E,C=(g.units||[]).filter(h=>vh(h)).slice().sort((h,R)=>h.from-R.from);return(0,me.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,me.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,me.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,me.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",Zo(h)]},h)),(0,me.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,me.jsxs)("svg",{viewBox:"0 0 "+_+" "+L,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+Zo(u.wi),children:[(0,me.jsx)("line",{x1:A(0),y1:P(0),x2:A(f),y2:P(0),stroke:"#555",strokeWidth:1.5}),(0,me.jsx)("line",{className:"ward-elev-scale",x1:A(0)-6,y1:P(0),x2:A(0)-6,y2:P(x),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(x/500)+1},(h,R)=>R*500).map(h=>(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:A(0)-10,y1:P(h),x2:A(0)-6,y2:P(h),stroke:"#1f4f7a"}),(0,me.jsx)("text",{x:A(0)-12,y:P(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,me.jsx)("line",{x1:A(0),y1:P(x),x2:A(f),y2:P(x),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),C.map(h=>{let R=ps(h,i.ceiling),G=R.bottom,U=R.bottom+R.height,V=18,Z=h.from+V,v=h.from+h.width-V,X=G+V,et=U-V,J=bh(h,i.ceiling),$=v-Z;return(0,me.jsxs)("g",{className:"ward-elev-bay","data-items":J.length,children:[(0,me.jsx)("rect",{x:A(h.from),y:P(U),width:h.width*E,height:R.height*E,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,me.jsx)("rect",{x:A(Z),y:P(et),width:$*E,height:(et-X)*E,fill:"#fbf8f2"}),J.map(j=>{let K=Z+(j.x??0),ct=j.w!==void 0||j.x!==void 0?Math.min(v,K+(j.w??$)):v,vt=X+j.z;if(j.kind==="shelf")return(0,me.jsx)("rect",{x:A(K),y:P(vt+18),width:(ct-K)*E,height:Math.max(1.5,18*E),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,me.jsxs)("g",{className:"ward-elev-rail",children:[(0,me.jsx)("line",{x1:A(K),y1:P(vt),x2:A(ct),y2:P(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,me.jsx)("circle",{cx:A(K),cy:P(vt),r:2.5,fill:"#5d6770"}),(0,me.jsx)("circle",{cx:A(ct),cy:P(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,jt=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(at,ot)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+6),y:P(vt+(ot+1)*jt-8),width:(ct-K-12)*E,height:(jt-8)*E,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,me.jsx)("rect",{x:A((K+ct)/2-40),y:P(vt+ot*jt+jt*.6),width:80*E,height:Math.max(1,12*E),fill:"#7e858c"})]},ot))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,jt=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(at,ot)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K),y:P(vt+ot*jt+16),width:(ct-K)*E,height:Math.max(1.2,16*E),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ct-K)/150)))},(zt,Yt)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+16+Yt*150),y:P(vt+ot*jt+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]}),(0,me.jsx)("rect",{x:A(K+74+Yt*150),y:P(vt+ot*jt+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]})]},Yt))]},ot))},j.id)}if(j.kind==="basket")return(0,me.jsx)("rect",{x:A(K+10),y:P(vt+(j.h??160)),width:(ct-K-20)*E,height:(j.h??160)*E,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+6),y:P(vt+18),width:(ct-K-12)*E,height:18*E,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ct-K)/70)))},(Pt,jt)=>(0,me.jsx)("rect",{x:A(K+24+jt*((ct-K-48)/Math.max(3,Math.min(8,Math.floor((ct-K)/70))))),y:P(vt+10),width:24*E,height:Math.min(520,vt-X-30)*E,fill:["#2e3948","#4d5259","#9e8f77"][jt%3]},jt))]},j.id);if(j.kind==="divider"){let Pt=Z+(j.x??$/2);return(0,me.jsx)("rect",{x:A(Pt-9),y:P(vt+(j.h??960)),width:18*E,height:(j.h??960)*E,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),J.filter(j=>j.kind!=="divider").map(j=>(0,me.jsx)("text",{className:"ward-elev-h",x:A(v)-3,y:P(X+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(X+j.z)},"h"+j.id)),(0,me.jsx)("text",{x:A(h.from+h.width/2),y:P(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,me.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:C.map(h=>h.width+" mm: "+bh(h,i.ceiling).map(R=>Lp(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var oa,me,Rm=Gr(()=>{oa=Qi(uh());Tp();ra();Ux();me=Qi(Hs())});function qx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $x(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Og(){let i=lo("canvas");return i.style.display="block",i}function Hd(...i){let t="THREE."+i.shift();co?co("log",t,...i):console.log(t,...i)}function Bg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Bg(i);let t="THREE."+i.shift();if(co)co("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Bg(i);let t="THREE."+i.shift();if(co)co("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in Cm||(Cm[t]=!0,se(...i))}function kg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function $a(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Zx(i,t){return(i%t+t)%t}function zh(i,t,e){return(1-e)*i+e*t}function Ru(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Qx(){let i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Pm,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}function Ir(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}function $h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function nd(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xs.fromArray(i,s);let l=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=t.dot(xs),u=e.dot(xs),p=n.dot(xs);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function my(i,t,e,n,r,s,o,l){let c;if(t.side===Pn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===ur,l),c===null)return null;ec.copy(l),ec.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ec);return u<e.near||u>e.far?null:{distance:u,point:ec.clone(),object:i}}function nc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,$l),i.getVertexAttribute("position",c,Zl),i.getVertexAttribute("position",u,Jl);let p=my(i,t,e,n,$l,Zl,Jl,qm);if(p){let g=new nt;ya.getBarycoord(qm,$l,Zl,Jl,g),r&&(i.getVertexAttribute("uv",l,Kl),i.getVertexAttribute("uv",c,Ql),i.getVertexAttribute("uv",u,jl),p.uv=new fe().addScaledVector(Kl,g.x).addScaledVector(Ql,g.y).addScaledVector(jl,g.z)),s&&(i.getVertexAttribute("uv1",l,Kl),i.getVertexAttribute("uv1",c,Ql),i.getVertexAttribute("uv1",u,jl),p.uv1=new fe().addScaledVector(Kl,g.x).addScaledVector(Ql,g.y).addScaledVector(jl,g.z)),o&&(i.getVertexAttribute("normal",l,Gm),i.getVertexAttribute("normal",c,Wm),i.getVertexAttribute("normal",u,Xm),p.normal=new nt().addScaledVector(Gm,g.x).addScaledVector(Wm,g.y).addScaledVector(Xm,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new nt,materialIndex:0};ya.getNormal($l,Zl,Jl,f.normal),p.face=f,p.barycoord=g}return p}function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Jm(r))r.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Jm(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let r in n)t[r]=n[r]}return t}function Jm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function eo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Gg(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function by(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function My(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=Gg(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=by(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Km(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function jm(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function qd(i,t,e,n){let r=Py(n);switch(e){case Ud:return i*t;case $c:return i*t/r.components*r.byteLength;case Zc:return i*t/r.components*r.byteLength;case ns:return i*t*2/r.components*r.byteLength;case Jc:return i*t*2/r.components*r.byteLength;case Fd:return i*t*3/r.components*r.byteLength;case Hi:return i*t*4/r.components*r.byteLength;case Kc:return i*t*4/r.components*r.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case eu:return Math.max(i,16)*Math.max(t,8)/4;case Qc:case tu:return Math.max(i,8)*Math.max(t,8)/2;case nu:case iu:case su:case ou:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ru:case Xa:case au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mu:case Su:case wu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tu:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case Au:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Py(i){switch(i){case Kn:case Pd:return{byteLength:1,components:1};case _o:case Ld:case zi:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case ki:case Xc:case li:return{byteLength:4,components:1};case Dd:case Nd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var rg,xd,sg,bs,og,xo,ur,Pn,ai,Ms,yo,yd,_d,vd,ag,Ss,lg,cg,ug,hg,dg,fg,pg,mg,bd,Md,gg,xg,yg,_g,vg,bg,Mg,Sg,wg,dc,fc,pc,oo,mc,gc,xc,yc,Gc,Tg,Eg,hr,Sd,wd,Td,Ba,Ed,Ad,Rd,Cd,Nr,es,ka,za,Bi,nr,_c,nn,Wc,Id,$n,Ag,ws,Kn,Pd,Ld,_o,Xc,ki,li,zi,qc,Yc,Ts,Dd,Nd,Ud,Fd,Hi,ir,dr,$c,Zc,ns,Jc,Kc,Ha,Va,Ga,Wa,Qc,jc,tu,eu,nu,iu,ru,su,ou,Xa,au,lu,cu,uu,hu,du,fu,pu,mu,gu,xu,yu,_u,vu,bu,Mu,Su,wu,Tu,Eu,qa,Au,fa,vc,cc,cd,ud,hd,dd,Rg,Ya,Cg,Vi,Cn,pa,ma,Ne,uc,Ig,Pg,Lg,Dg,Od,Ng,Ug,Bd,kd,Fg,zd,xi,ao,Yx,Cm,co,zg,rr,Fn,kh,bc,Yd,fe,sr,$d,nt,Hh,Im,Zd,he,Vh,Pm,Lm,Se,Ws,Mc,jx,uo,ty,Wh,kn,Jd,Ve,Sc,si,ga,wc,Vc,ke,Xs,Pi,ey,ny,Xr,Ol,ii,Dm,Nm,or,xa,iy,Um,qs,Tr,Bl,aa,ry,sy,Fm,Om,Bm,km,oy,Ys,Xh,qh,Yh,zn,Fi,ay,ho,Hg,Li,ms,ie,On,vs,Di,Er,Zh,Ar,$s,Zs,zm,Jh,Kh,Qh,jh,td,ed,ya,ar,Rr,Ni,kl,Js,Ks,Qs,qr,Yr,gs,la,zl,Hl,xs,ly,pn,Vl,cy,Oi,_a,va,In,uy,ca,id,Zr,hy,gi,rd,js,ri,ua,tr,Gl,Wl,lr,sd,dy,fy,Ui,py,Pr,Cr,od,Xl,ql,Tc,Ec,Hm,ys,Yl,Vm,$l,Zl,Jl,Gm,Wm,Xm,Kl,Ql,jl,ad,tc,qm,ec,ln,ba,Ma,to,Ym,ic,$m,gy,ha,da,Sa,_s,xy,rc,Jr,Zm,Ac,wa,Ta,Lr,Ea,Aa,Kr,Ra,Vg,_y,vy,cr,Rc,Dr,Ca,Ia,Cc,Ic,Qr,Pc,Lc,Dc,Nc,oi,jr,Uc,Fc,Oc,Pa,ts,Bc,hc,kc,Wg,fo,no,zc,La,po,Da,ld,tg,eg,Na,oc,ac,er,Ua,$r,ng,ig,Bn,fd,Fa,Oa,pd,mo,io,ro,go,Hc,Wd,Sy,Xd,wy,Ty,Ey,Ay,Ry,Cy,Iy,lc,md,Ye,JS,Kd,gd,Qd=Gr(()=>{rg=0,xd=1,sg=2,bs=1,og=2,xo=3,ur=0,Pn=1,ai=2,Ms=0,yo=1,yd=2,_d=3,vd=4,ag=5,Ss=100,lg=101,cg=102,ug=103,hg=104,dg=200,fg=201,pg=202,mg=203,bd=204,Md=205,gg=206,xg=207,yg=208,_g=209,vg=210,bg=211,Mg=212,Sg=213,wg=214,dc=0,fc=1,pc=2,oo=3,mc=4,gc=5,xc=6,yc=7,Gc=0,Tg=1,Eg=2,hr=0,Sd=1,wd=2,Td=3,Ba=4,Ed=5,Ad=6,Rd=7,Cd=300,Nr=301,es=302,ka=303,za=304,Bi=1e3,nr=1001,_c=1002,nn=1003,Wc=1004,Id=1005,$n=1006,Ag=1007,ws=1008,Kn=1009,Pd=1010,Ld=1011,_o=1012,Xc=1013,ki=1014,li=1015,zi=1016,qc=1017,Yc=1018,Ts=1020,Dd=35902,Nd=35899,Ud=1021,Fd=1022,Hi=1023,ir=1026,dr=1027,$c=1028,Zc=1029,ns=1030,Jc=1031,Kc=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Qc=35840,jc=35841,tu=35842,eu=35843,nu=36196,iu=37492,ru=37496,su=37488,ou=37489,Xa=37490,au=37491,lu=37808,cu=37809,uu=37810,hu=37811,du=37812,fu=37813,pu=37814,mu=37815,gu=37816,xu=37817,yu=37818,_u=37819,vu=37820,bu=37821,Mu=36492,Su=36494,wu=36495,Tu=36283,Eu=36284,qa=36285,Au=36286,fa=2300,vc=2301,cc=2302,cd=2303,ud=2400,hd=2401,dd=2402,Rg=3200,Ya=0,Cg=1,Vi="",Cn="srgb",pa="srgb-linear",ma="linear",Ne="srgb",uc=7680,Ig=519,Pg=512,Lg=513,Dg=514,Od=515,Ng=516,Ug=517,Bd=518,kd=519,Fg=35044,zd="300 es",xi=2e3,ao=2001;Yx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yx.Float16Array=Float16Array);Cm={},co=null;zg={[dc]:dc,[pc]:xc,[mc]:mc,[oo]:gc,[fc]:fc,[xc]:pc,[yc]:yc,[gc]:oo},rr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kh=Math.PI/180,bc=180/Math.PI;Yd=class Yd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yd.prototype.isVector2=!0;fe=Yd,sr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],p=n[r+2],g=n[r+3],f=s[o+0],x=s[o+1],_=s[o+2],T=s[o+3];if(g!==T||c!==f||u!==x||p!==_){let m=c*f+u*x+p*_+g*T;m<0&&(f=-f,x=-x,_=-_,T=-T,m=-m);let y=1-l;if(m<.9995){let E=Math.acos(m),L=Math.sin(E);y=Math.sin(y*E)/L,l=Math.sin(l*E)/L,c=c*y+f*l,u=u*y+x*l,p=p*y+_*l,g=g*y+T*l}else{c=c*y+f*l,u=u*y+x*l,p=p*y+_*l,g=g*y+T*l;let E=1/Math.sqrt(c*c+u*u+p*p+g*g);c*=E,u*=E,p*=E,g*=E}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],g=s[o],f=s[o+1],x=s[o+2],_=s[o+3];return t[e]=l*_+p*g+c*x-u*f,t[e+1]=c*_+p*f+u*g-l*x,t[e+2]=u*_+p*x+l*f-c*g,t[e+3]=p*_-l*g-c*f-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),g=l(s/2),f=c(n/2),x=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*p*g+u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g-f*x*_;break;case"YXZ":this._x=f*p*g+u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g+f*x*_;break;case"ZXY":this._x=f*p*g-u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g-f*x*_;break;case"ZYX":this._x=f*p*g-u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g+f*x*_;break;case"YZX":this._x=f*p*g+u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g-f*x*_;break;case"XZY":this._x=f*p*g-u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g+f*x*_;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],p=e[6],g=e[10],f=n+l+g;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(p-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(p-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+p)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+o*l+r*u-s*c,this._y=r*p+o*c+s*l-n*u,this._z=s*p+o*u+n*c-r*l,this._w=o*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$d=class $d{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),p=2*(l*e-s*r),g=2*(s*n-o*e);return this.x=e+c*u+o*g-l*p,this.y=n+c*p+l*u-s*g,this.z=r+c*g+s*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hh.copy(this).projectOnVector(t),this.sub(Hh)}reflect(t){return this.sub(Hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$d.prototype.isVector3=!0;nt=$d,Hh=new nt,Im=new sr,Zd=class Zd{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],p=n[4],g=n[7],f=n[2],x=n[5],_=n[8],T=r[0],m=r[3],y=r[6],E=r[1],L=r[4],A=r[7],P=r[2],C=r[5],h=r[8];return s[0]=o*T+l*E+c*P,s[3]=o*m+l*L+c*C,s[6]=o*y+l*A+c*h,s[1]=u*T+p*E+g*P,s[4]=u*m+p*L+g*C,s[7]=u*y+p*A+g*h,s[2]=f*T+x*E+_*P,s[5]=f*m+x*L+_*C,s[8]=f*y+x*A+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*o*p-e*l*u-n*s*p+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=p*o-l*u,f=l*c-p*s,x=u*s-o*c,_=e*g+n*f+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=g*T,t[1]=(r*u-p*n)*T,t[2]=(l*n-r*o)*T,t[3]=f*T,t[4]=(p*e-r*c)*T,t[5]=(r*s-l*e)*T,t[6]=x*T,t[7]=(n*c-u*e)*T,t[8]=(o*e-n*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vh.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vh.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zd.prototype.isMatrix3=!0;he=Zd,Vh=new he,Pm=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=Qx();Mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=lo("canvas")),Ws.width=t.width,Ws.height=t.height;let r=Ws.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ir(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ir(e[n]/255)*255):e[n]=Ir(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jx=0,uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=$a(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Gh(r[o].image)):s.push(Gh(r[o]))}else s=Gh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};ty=0,Wh=new nt,kn=class i extends rr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=nr,r=nr,s=$n,o=ws,l=Hi,c=Kn,u=i.DEFAULT_ANISOTROPY,p=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=$a(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Cd;kn.DEFAULT_ANISOTROPY=1;Jd=class Jd{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],g=c[8],f=c[1],x=c[5],_=c[9],T=c[2],m=c[6],y=c[10];if(Math.abs(p-f)<.01&&Math.abs(g-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+T)<.1&&Math.abs(_+m)<.1&&Math.abs(u+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(u+1)/2,A=(x+1)/2,P=(y+1)/2,C=(p+f)/4,h=(g+T)/4,R=(_+m)/4;return L>A&&L>P?L<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(L),r=C/n,s=h/n):A>P?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=C/r,s=R/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=h/s,r=R/s),this.set(n,r,s,e),this}let E=Math.sqrt((m-_)*(m-_)+(g-T)*(g-T)+(f-p)*(f-p));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(g-T)/E,this.z=(f-p)/E,this.w=Math.acos((u+x+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;Ve=Jd,Sc=class extends rr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends kn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},wc=class extends kn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Vc=class Vc{constructor(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m)}set(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=p,y[10]=g,y[14]=f,y[3]=x,y[7]=_,y[11]=T,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Xs.setFromMatrixColumn(t,0).length(),s=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let f=o*p,x=o*g,_=l*p,T=l*g;e[0]=c*p,e[4]=-c*g,e[8]=u,e[1]=x+_*u,e[5]=f-T*u,e[9]=-l*c,e[2]=T-f*u,e[6]=_+x*u,e[10]=o*c}else if(t.order==="YXZ"){let f=c*p,x=c*g,_=u*p,T=u*g;e[0]=f+T*l,e[4]=_*l-x,e[8]=o*u,e[1]=o*g,e[5]=o*p,e[9]=-l,e[2]=x*l-_,e[6]=T+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*p,x=c*g,_=u*p,T=u*g;e[0]=f-T*l,e[4]=-o*g,e[8]=_+x*l,e[1]=x+_*l,e[5]=o*p,e[9]=T-f*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*p,x=o*g,_=l*p,T=l*g;e[0]=c*p,e[4]=_*u-x,e[8]=f*u+T,e[1]=c*g,e[5]=T*u+f,e[9]=x*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*u,_=l*c,T=l*u;e[0]=c*p,e[4]=T-f*g,e[8]=_*g+x,e[1]=g,e[5]=o*p,e[9]=-l*p,e[2]=-u*p,e[6]=x*g+_,e[10]=f-T*g}else if(t.order==="XZY"){let f=o*c,x=o*u,_=l*c,T=l*u;e[0]=c*p,e[4]=-g,e[8]=u*p,e[1]=f*g+T,e[5]=o*p,e[9]=x*g-_,e[2]=_*g-x,e[6]=l*p,e[10]=T*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ey,t,ny)}lookAt(t,e,n){let r=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Xr.crossVectors(n,ii),Xr.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Xr.crossVectors(n,ii)),Xr.normalize(),Ol.crossVectors(ii,Xr),r[0]=Xr.x,r[4]=Ol.x,r[8]=ii.x,r[1]=Xr.y,r[5]=Ol.y,r[9]=ii.y,r[2]=Xr.z,r[6]=Ol.z,r[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],p=n[1],g=n[5],f=n[9],x=n[13],_=n[2],T=n[6],m=n[10],y=n[14],E=n[3],L=n[7],A=n[11],P=n[15],C=r[0],h=r[4],R=r[8],G=r[12],U=r[1],V=r[5],Z=r[9],v=r[13],X=r[2],et=r[6],J=r[10],$=r[14],j=r[3],K=r[7],ct=r[11],vt=r[15];return s[0]=o*C+l*U+c*X+u*j,s[4]=o*h+l*V+c*et+u*K,s[8]=o*R+l*Z+c*J+u*ct,s[12]=o*G+l*v+c*$+u*vt,s[1]=p*C+g*U+f*X+x*j,s[5]=p*h+g*V+f*et+x*K,s[9]=p*R+g*Z+f*J+x*ct,s[13]=p*G+g*v+f*$+x*vt,s[2]=_*C+T*U+m*X+y*j,s[6]=_*h+T*V+m*et+y*K,s[10]=_*R+T*Z+m*J+y*ct,s[14]=_*G+T*v+m*$+y*vt,s[3]=E*C+L*U+A*X+P*j,s[7]=E*h+L*V+A*et+P*K,s[11]=E*R+L*Z+A*J+P*ct,s[15]=E*G+L*v+A*$+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],p=t[2],g=t[6],f=t[10],x=t[14],_=t[3],T=t[7],m=t[11],y=t[15],E=c*x-u*f,L=l*x-u*g,A=l*f-c*g,P=o*x-u*p,C=o*f-c*p,h=o*g-l*p;return e*(T*E-m*L+y*A)-n*(_*E-m*P+y*C)+r*(_*L-T*P+y*h)-s*(_*A-T*C+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(o*p-l*u)-n*(s*p-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=t[9],f=t[10],x=t[11],_=t[12],T=t[13],m=t[14],y=t[15],E=e*l-n*o,L=e*c-r*o,A=e*u-s*o,P=n*c-r*l,C=n*u-s*l,h=r*u-s*c,R=p*T-g*_,G=p*m-f*_,U=p*y-x*_,V=g*m-f*T,Z=g*y-x*T,v=f*y-x*m,X=E*v-L*Z+A*V+P*U-C*G+h*R;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/X;return t[0]=(l*v-c*Z+u*V)*et,t[1]=(r*Z-n*v-s*V)*et,t[2]=(T*h-m*C+y*P)*et,t[3]=(f*C-g*h-x*P)*et,t[4]=(c*U-o*v-u*G)*et,t[5]=(e*v-r*U+s*G)*et,t[6]=(m*A-_*h-y*L)*et,t[7]=(p*h-f*A+x*L)*et,t[8]=(o*Z-l*U+u*R)*et,t[9]=(n*U-e*Z-s*R)*et,t[10]=(_*C-T*A+y*E)*et,t[11]=(g*A-p*C-x*E)*et,t[12]=(l*G-o*V-c*R)*et,t[13]=(e*V-n*G+r*R)*et,t[14]=(T*L-_*P-m*E)*et,t[15]=(p*P-g*L+f*E)*et,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,p=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*o,0,u*c-r*l,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,p=o+o,g=l+l,f=s*u,x=s*p,_=s*g,T=o*p,m=o*g,y=l*g,E=c*u,L=c*p,A=c*g,P=n.x,C=n.y,h=n.z;return r[0]=(1-(T+y))*P,r[1]=(x+A)*P,r[2]=(_-L)*P,r[3]=0,r[4]=(x-A)*C,r[5]=(1-(f+y))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(_+L)*h,r[9]=(m-E)*h,r[10]=(1-(f+T))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(r[0],r[1],r[2]).length(),l=Xs.set(r[4],r[5],r[6]).length(),c=Xs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Pi.copy(this);let u=1/o,p=1/l,g=1/c;return Pi.elements[0]*=u,Pi.elements[1]*=u,Pi.elements[2]*=u,Pi.elements[4]*=p,Pi.elements[5]*=p,Pi.elements[6]*=p,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,e.setFromRotationMatrix(Pi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=xi,c=!1){let u=this.elements,p=2*s/(e-t),g=2*s/(n-r),f=(e+t)/(e-t),x=(n+r)/(n-r),_,T;if(c)_=s/(o-s),T=o*s/(o-s);else if(l===xi)_=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(l===ao)_=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=xi,c=!1){let u=this.elements,p=2/(e-t),g=2/(n-r),f=-(e+t)/(e-t),x=-(n+r)/(n-r),_,T;if(c)_=1/(o-s),T=o/(o-s);else if(l===xi)_=-2/(o-s),T=-(o+s)/(o-s);else if(l===ao)_=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vc.prototype.isMatrix4=!0;ke=Vc,Xs=new nt,Pi=new ke,ey=new nt(0,0,0),ny=new nt(1,1,1),Xr=new nt,Ol=new nt,ii=new nt,Dm=new ke,Nm=new sr,or=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],p=r[9],g=r[2],f=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER="XYZ";xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iy=0,Um=new nt,qs=new sr,Tr=new ke,Bl=new nt,aa=new nt,ry=new nt,sy=new sr,Fm=new nt(1,0,0),Om=new nt(0,1,0),Bm=new nt(0,0,1),km={type:"added"},oy={type:"removed"},Ys={type:"childadded",child:null},Xh={type:"childremoved",child:null},qh=!0,Yh=!0,zn=class i extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new or,n=new sr,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new he}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Yh,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Om,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Om,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bl.copy(t):Bl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(aa,Bl,this.up):Tr.lookAt(Bl,aa,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(Tr),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(oy),Xh.child=t,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,ry),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,sy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),p=o(t.images),g=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh=t}};zn.DEFAULT_UP=new nt(0,1,0);Fi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let T of t.hand.values()){let m=e.getJointPose(T,n),y=this._getHandJoint(u,T);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let p=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=p.position.distanceTo(g.position),x=.02,_=.005;u.inputState.pinching&&f>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ms={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Se.workingColorSpace){if(t=Zx(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=$h(o,s,t+1/3),this.g=$h(o,s,t),this.b=$h(o,s,t-1/3)}return Se.colorSpaceToWorking(this,r),this}setStyle(t,e=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=Hg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Se.workingToColorSpace(On.copy(this),t),Math.round(Me(On.r*255,0,255))*65536+Math.round(Me(On.g*255,0,255))*256+Math.round(Me(On.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(On.copy(this),e);let n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+o)/2;if(l===o)c=0,u=0;else{let g=o-l;switch(u=p<=.5?g/(o+l):g/(2-o-l),o){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Cn){Se.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,r=On.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ms),Li.s===0&&(Li.h=ms.h),ms.s===0&&(ms.h=Li.h);let n=zh(Li.h,ms.h,e),r=zh(Li.s,ms.s,e),s=zh(Li.l,ms.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new ie;ie.NAMES=Hg;vs=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new or,this.environmentIntensity=1,this.environmentRotation=new or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new nt,Er=new nt,Zh=new nt,Ar=new nt,$s=new nt,Zs=new nt,zm=new nt,Jh=new nt,Kh=new nt,Qh=new nt,jh=new Ve,td=new Ve,ed=new Ve,ya=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Di.subVectors(t,e),r.cross(Di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Di.subVectors(r,e),Er.subVectors(n,e),Zh.subVectors(t,e);let o=Di.dot(Di),l=Di.dot(Er),c=Di.dot(Zh),u=Er.dot(Er),p=Er.dot(Zh),g=o*u-l*l;if(g===0)return s.set(0,0,0),null;let f=1/g,x=(u*c-l*p)*f,_=(o*p-l*c)*f;return s.set(1-x-_,_,x)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Ar)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ar.x),c.addScaledVector(o,Ar.y),c.addScaledVector(l,Ar.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return jh.setScalar(0),td.setScalar(0),ed.setScalar(0),jh.fromBufferAttribute(t,e),td.fromBufferAttribute(t,n),ed.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(jh,s.x),o.addScaledVector(td,s.y),o.addScaledVector(ed,s.z),o}static isFrontFacing(t,e,n,r){return Di.subVectors(n,e),Er.subVectors(t,e),Di.cross(Er).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Di.cross(Er).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;$s.subVectors(r,n),Zs.subVectors(s,n),Jh.subVectors(t,n);let c=$s.dot(Jh),u=Zs.dot(Jh);if(c<=0&&u<=0)return e.copy(n);Kh.subVectors(t,r);let p=$s.dot(Kh),g=Zs.dot(Kh);if(p>=0&&g<=p)return e.copy(r);let f=c*g-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return o=c/(c-p),e.copy(n).addScaledVector($s,o);Qh.subVectors(t,s);let x=$s.dot(Qh),_=Zs.dot(Qh);if(_>=0&&x<=_)return e.copy(s);let T=x*u-c*_;if(T<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(Zs,l);let m=p*_-x*g;if(m<=0&&g-p>=0&&x-_>=0)return zm.subVectors(s,r),l=(g-p)/(g-p+(x-_)),e.copy(r).addScaledVector(zm,l);let y=1/(m+T+f);return o=T*y,l=f*y,e.copy(n).addScaledVector($s,o).addScaledVector(Zs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ar=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(t.matrixWorld),this.union(kl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(la),zl.subVectors(this.max,la),Js.subVectors(t.a,la),Ks.subVectors(t.b,la),Qs.subVectors(t.c,la),!nd(ly,Js,Ks,Qs,zl)))return!1;qr.subVectors(Ks,Js),Yr.subVectors(Qs,Ks),gs.subVectors(Js,Qs);let e=[0,-qr.z,qr.y,0,-Yr.z,Yr.y,0,-gs.z,gs.y,qr.z,0,-qr.x,Yr.z,0,-Yr.x,gs.z,0,-gs.x,-qr.y,qr.x,0,-Yr.y,Yr.x,0,-gs.y,gs.x,0];return nd(e,Js,Ks,Qs,zl)?(Hl.crossVectors(qr,Yr),e=[Hl.x,Hl.y,Hl.z],nd(e,Js,Ks,Qs,zl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rr=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ni=new nt,kl=new ar,Js=new nt,Ks=new nt,Qs=new nt,qr=new nt,Yr=new nt,gs=new nt,la=new nt,zl=new nt,Hl=new nt,xs=new nt,ly=[1,0,0,0,1,0,0,0,1];pn=new nt,Vl=new fe,cy=0,Oi=class extends rr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fg,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Vd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vl.fromBufferAttribute(this,e),Vl.applyMatrix3(t),this.setXY(e,Vl.x,Vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kx(t,this.array)}},_a=class extends Oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},va=class extends Oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},In=class extends Oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},uy=new ar,ca=new nt,id=new nt,Zr=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ca,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(id)),this.expandByPoint(ca.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hy=0,gi=new ke,rd=new zn,js=new nt,ri=new ar,ua=new ar,tr=new nt,Gl=new nt,Wl=new nt,lr=class i extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qx(t)?va:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return rd.lookAt(t),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new In(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,ri.min),Wl.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Wl)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];ua.setFromBufferAttribute(l),this.morphTargetsRelative?(Gl.addVectors(ri.min,ua.min),Wl.addVectors(ri.max,ua.max),ri.expandByPoint(Gl),ri.expandByPoint(Wl)):(ri.expandByPoint(ua.min),ri.expandByPoint(ua.max))}ri.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)tr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(tr));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)tr.fromBufferAttribute(l,u),c&&(js.fromBufferAttribute(t,u),tr.add(js)),r=Math.max(r,n.distanceToSquared(tr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new nt,c[G]=new nt;let p=new nt,g=new nt,f=new nt,x=new fe,_=new fe,T=new fe,m=new nt,y=new nt;function E(G,U,V){u[G]=u[U]=u[V]=1,p.fromBufferAttribute(n,G),g.fromBufferAttribute(n,U),f.fromBufferAttribute(n,V),x.fromBufferAttribute(s,G),_.fromBufferAttribute(s,U),T.fromBufferAttribute(s,V),g.sub(p),f.sub(p),_.sub(x),T.sub(x);let Z=1/(_.x*T.y-T.x*_.y);isFinite(Z)&&(m.copy(g).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(Z),y.copy(f).multiplyScalar(_.x).addScaledVector(g,-T.x).multiplyScalar(Z),l[G].add(m),l[U].add(m),l[V].add(m),c[G].add(y),c[U].add(y),c[V].add(y))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let G=0,U=L.length;G<U;++G){let V=L[G],Z=V.start,v=V.count;for(let X=Z,et=Math.min(t.count,Z+v);X<et;X+=3)E(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new nt,P=new nt,C=new nt,h=new nt;function R(G){C.fromBufferAttribute(r,G),h.copy(C);let U=l[G];A.copy(U),A.sub(C.multiplyScalar(C.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),P.crossVectors(h,U);let Z=P.dot(c[G])<0?-1:1;o.setXYZW(G,A.x,A.y,A.z,Z)}for(let G=0,U=n.count;G<U;++G)u[G]&&R(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let r=new nt,s=new nt,o=new nt,l=new nt,c=new nt,u=new nt,p=new nt,g=new nt;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),T=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,T),o.fromBufferAttribute(e,m),p.subVectors(o,s),g.subVectors(r,s),p.cross(g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,m),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,x=e.count;f<x;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,s),g.subVectors(r,s),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tr.fromBufferAttribute(t,e),tr.normalize(),t.setXYZ(e,tr.x,tr.y,tr.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,g=l.normalized,f=new u.constructor(c.length*p),x=0,_=0;for(let T=0,m=c.length;T<m;T++){l.isInterleavedBufferAttribute?x=c[T]*l.data.stride+l.offset:x=c[T]*p;for(let y=0;y<p;y++)f[_++]=u[x++]}return new Oi(f,p,g)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,g=u.length;p<g;p++){let f=u[p],x=t(f,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let g=0,f=u.length;g<f;g++){let x=u[g];p.push(x.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],g=s[u];for(let f=0,x=g.length;f<x;f++)p.push(g[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new nt,dy=new nt,fy=new he,Ui=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=sd.subVectors(n,e).cross(dy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(sd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fy.getNormalMatrix(t),r=this.coplanarPoint(sd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},py=0,Pr=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=yo,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=Md,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cr=new nt,od=new nt,Xl=new nt,ql=new nt,Tc=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cr.copy(this.origin).addScaledVector(this.direction,e),Cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){od.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),ql.copy(this.origin).sub(od);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),l=ql.dot(this.direction),c=-ql.dot(Xl),u=ql.lengthSq(),p=Math.abs(1-o*o),g,f,x,_;if(p>0)if(g=o*c-l,f=o*l-c,_=s*p,g>=0)if(f>=-_)if(f<=_){let T=1/p;g*=T,f*=T,x=g*(g+o*f+2*l)+f*(o*g+f+2*c)+u}else f=s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;else f=-s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;else f<=-_?(g=Math.max(0,-(-o*s+l)),f=g>0?-s:Math.min(Math.max(-s,-c),s),x=-g*g+f*(f+2*c)+u):f<=_?(g=0,f=Math.min(Math.max(-s,-c),s),x=f*(f+2*c)+u):(g=Math.max(0,-(o*s+l)),f=g>0?s:Math.min(Math.max(-s,-c),s),x=-g*g+f*(f+2*c)+u);else f=o>0?-s:s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(od).addScaledVector(Xl,f),x}intersectSphere(t,e){if(t.radius<0)return null;Cr.subVectors(t.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),g>=0?(l=(t.min.z-f.z)*g,c=(t.max.z-f.z)*g):(l=(t.max.z-f.z)*g,c=(t.min.z-f.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,g=t.x-o.x,f=t.y-o.y,x=t.z-o.z,_=e.x-o.x,T=e.y-o.y,m=e.z-o.z,y=n.x-o.x,E=n.y-o.y,L=n.z-o.z,A=Math.abs(c),P=Math.abs(u),C=Math.abs(p),h,R,G,U,V,Z,v,X,et,J,$,j;if(A>=P&&A>=C?(G=c,Z=g,et=_,j=y,c>=0?(h=u,R=p,U=f,V=x,v=T,X=m,J=E,$=L):(h=p,R=u,U=x,V=f,v=m,X=T,J=L,$=E)):P>=C?(G=u,Z=f,et=T,j=E,u>=0?(h=p,R=c,U=x,V=g,v=m,X=_,J=L,$=y):(h=c,R=p,U=g,V=x,v=_,X=m,J=y,$=L)):(G=p,Z=x,et=m,j=L,p>=0?(h=c,R=u,U=g,V=f,v=_,X=T,J=y,$=E):(h=u,R=c,U=f,V=g,v=T,X=_,J=E,$=y)),G===0)return null;let K=h/G,ct=R/G,vt=1/G,Pt=U-K*Z,jt=V-ct*Z,at=v-K*et,ot=X-ct*et,zt=J-K*j,Yt=$-ct*j,Dt=zt*ot-Yt*at,ae=Pt*Yt-jt*zt,Ke=at*jt-ot*Pt;if(r){if(Dt<0||ae<0||Ke<0)return null}else if((Dt<0||ae<0||Ke<0)&&(Dt>0||ae>0||Ke>0))return null;let _t=Dt+ae+Ke;if(_t===0)return null;let Ie=vt*(Dt*Z+ae*et+Ke*j);return(_t>0?Ie<0:Ie>0)?null:this.at(Ie/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ec=class extends Pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hm=new ke,ys=new Tc,Yl=new Zr,Vm=new nt,$l=new nt,Zl=new nt,Jl=new nt,Gm=new nt,Wm=new nt,Xm=new nt,Kl=new fe,Ql=new fe,jl=new fe,ad=new Ve,tc=new Ve,qm=new nt,ec=new nt,ln=class extends zn{constructor(t=new lr,e=new Ec){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){tc.setScalar(0);for(let u=0,p=o.length;u<p;u++){let g=c[u];g!==0&&(ad.fromBufferAttribute(o[u],e),l?tc.addScaledVector(ad,g):tc.addScaledVector(ad.sub(n),g))}n.add(tc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),ys.copy(t.ray).recast(t.near),!(Yl.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Yl,Vm)===null||ys.origin.distanceToSquared(Vm)>(t.far-t.near)**2))&&(Hm.copy(s).invert(),ys.copy(t.ray).applyMatrix4(Hm),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,f=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let m=f[_],y=o[m.materialIndex],E=Math.max(m.start,x.start),L=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let A=E,P=L;A<P;A+=3){let C=l.getX(A),h=l.getX(A+1),R=l.getX(A+2);r=nc(this,y,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let m=_,y=T;m<y;m+=3){let E=l.getX(m),L=l.getX(m+1),A=l.getX(m+2);r=nc(this,o,t,n,u,p,g,E,L,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let m=f[_],y=o[m.materialIndex],E=Math.max(m.start,x.start),L=Math.min(c.count,Math.min(m.start+m.count,x.start+x.count));for(let A=E,P=L;A<P;A+=3){let C=A,h=A+1,R=A+2;r=nc(this,y,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),T=Math.min(c.count,x.start+x.count);for(let m=_,y=T;m<y;m+=3){let E=m,L=m+1,A=m+2;r=nc(this,o,t,n,u,p,g,E,L,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};ba=class extends kn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=nn,p=nn,g,f){super(null,o,l,c,u,p,r,s,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ma=class extends Oi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},to=new ke,Ym=new ke,ic=[],$m=new ar,gy=new ke,ha=new ln,da=new Zr,Sa=class extends ln{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,gy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),$m.copy(t.boundingBox).applyMatrix4(to),this.boundingBox.union($m)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),da.copy(t.boundingSphere).applyMatrix4(to),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,to),Ym.multiplyMatrices(n,to),ha.matrixWorld=Ym,ha.raycast(t,ic);for(let o=0,l=ic.length;o<l;o++){let c=ic[o];c.instanceId=s,c.object=this,e.push(c)}ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(r*this.count),r,this.count,$c,li));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Zr,xy=new fe(.5,.5),rc=new nt,Jr=class{constructor(t=new Ui,e=new Ui,n=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],p=s[4],g=s[5],f=s[6],x=s[7],_=s[8],T=s[9],m=s[10],y=s[11],E=s[12],L=s[13],A=s[14],P=s[15];if(r[0].setComponents(u-o,x-p,y-_,P-E).normalize(),r[1].setComponents(u+o,x+p,y+_,P+E).normalize(),r[2].setComponents(u+l,x+g,y+T,P+L).normalize(),r[3].setComponents(u-l,x-g,y-T,P-L).normalize(),n)r[4].setComponents(c,f,m,A).normalize(),r[5].setComponents(u-c,x-f,y-m,P-A).normalize();else if(r[4].setComponents(u-c,x-f,y-m,P-A).normalize(),e===xi)r[5].setComponents(u+c,x+f,y+m,P+A).normalize();else if(e===ao)r[5].setComponents(c,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=xy.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(rc.x=r.normal.x>0?t.max.x:t.min.x,rc.y=r.normal.y>0?t.max.y:t.min.y,rc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zm=new ke,Ac=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Zm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Jr),n[r].setFromProjectionMatrix(Zm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Jr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},wa=class extends kn{constructor(t=[],e=Nr,n,r,s,o,l,c,u,p){super(t,e,n,r,s,o,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ta=class extends kn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends kn{constructor(t,e,n=ki,r,s,o,l=nn,c=nn,u,p=ir,g=1){if(p!==ir&&p!==dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,r,s,o,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Lr{constructor(t,e=ki,n=Nr,r,s,o=nn,l=nn,c,u=ir){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,r,s,o,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kr=class i extends lr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],p=[],g=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new In(u,3)),this.setAttribute("normal",new In(p,3)),this.setAttribute("uv",new In(g,2));function _(T,m,y,E,L,A,P,C,h,R,G){let U=A/h,V=P/R,Z=A/2,v=P/2,X=C/2,et=h+1,J=R+1,$=0,j=0,K=new nt;for(let ct=0;ct<J;ct++){let vt=ct*V-v;for(let Pt=0;Pt<et;Pt++){let jt=Pt*U-Z;K[T]=jt*E,K[m]=vt*L,K[y]=X,u.push(K.x,K.y,K.z),K[T]=0,K[m]=0,K[y]=C>0?1:-1,p.push(K.x,K.y,K.z),g.push(Pt/h),g.push(1-ct/R),$+=1}}for(let ct=0;ct<R;ct++)for(let vt=0;vt<h;vt++){let Pt=f+vt+et*ct,jt=f+vt+et*(ct+1),at=f+(vt+1)+et*(ct+1),ot=f+(vt+1)+et*ct;c.push(Pt,jt,ot),c.push(jt,at,ot),j+=6}l.addGroup(x,j,G),x+=j,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ra=class i extends lr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,g=t/l,f=e/c,x=[],_=[],T=[],m=[];for(let y=0;y<p;y++){let E=y*f-o;for(let L=0;L<u;L++){let A=L*g-s;_.push(A,-E,0),T.push(0,0,1),m.push(L/l),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let E=0;E<l;E++){let L=E+u*y,A=E+u*(y+1),P=E+1+u*(y+1),C=E+1+u*y;x.push(L,A,C),x.push(A,P,C)}this.setIndex(x),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(T,3)),this.setAttribute("uv",new In(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};Vg={clone:Es,merge:Hn},_y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cr=class extends Pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_y,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=yy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new he().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rc=class extends cr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends Dr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ia=class extends Pr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=Gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cc=class extends Pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Qr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Qr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case hd:s=t,l=2*e-n;break;case dd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hd:o=t,c=2*n-e;break;case dd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=o*p}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(r-e),T=_*_,m=T*_,y=-f*m+2*f*T-f*_,E=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*_+1,L=(-1-x)*m+(1.5+x)*T+.5*_,A=x*m-x*T;for(let P=0;P!==l;++P)s[P]=y*o[p+P]+E*o[u+P]+L*o[c+P]+A*o[g+P];return s}},Lc=class extends Qr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),g=1-p;for(let f=0;f!==l;++f)s[f]=o[u+f]*g+o[c+f]*p;return s}},Dc=class extends Qr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Nc=class extends Qr{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,g=this.outTangents;if(!p||!g){let _=(n-e)/(r-e),T=1-_;for(let m=0;m!==l;++m)s[m]=o[u+m]*T+o[c+m]*_;return s}let f=l*2,x=t-1;for(let _=0;_!==l;++_){let T=o[u+_],m=o[c+_],y=x*f+_*2,E=g[y],L=g[y+1],A=t*f+_*2,P=p[A],C=p[A+1],h=My(n,e,E,P,r);s[_]=Gg(h,T,L,C,m)}return s}};oi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),sc(t.settings)&&(n.settings={inTangents:eo(t.settings.inTangents,Array),outTangents:eo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case cd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return cd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;sc(this.settings)&&(Km(this.settings.inTangents,t),Km(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;sc(this.settings)&&(Qm(this.settings.inTangents,t),Qm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ne("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&$x(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ne("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,f=g-n,x=g+n;for(let _=0;_!==n;++_){let T=e[g+_];if(T!==e[f+_]||T!==e[x+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let g=l*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[g+x]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,sc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=vc;jr=class extends oi{constructor(t,e,n){super(t,e,n)}};jr.prototype.ValueTypeName="bool";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=fa;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;Uc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Uc.prototype.ValueTypeName="color";Fc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Fc.prototype.ValueTypeName="number";Oc=class extends Qr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)sr.slerpFlat(s,0,o,u-l,o,u,c);return s}},Pa=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;ts=class extends oi{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=fa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Bc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Bc.prototype.ValueTypeName="vector";hc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(jm(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!jm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};kc=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,l),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,g){return u.push(p,g),this},this.removeHandler=function(p){let g=u.indexOf(p);return g!==-1&&u.splice(g,2),this},this.getHandler=function(p){for(let g=0,f=u.length;g<f;g+=2){let x=u[g],_=u[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wg=new kc,fo=class{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";no=new WeakMap,zc=class extends fo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=hc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let g=no.get(o);g===void 0&&(g=[],no.set(o,g)),g.push({onLoad:e,onError:r})}return o}let l=lo("img");function c(){p(),e&&e(this);let g=no.get(this)||[];for(let f=0;f<g.length;f++){let x=g[f];x.onLoad&&x.onLoad(this)}no.delete(this),s.manager.itemEnd(t)}function u(g){p(),r&&r(g),hc.remove(`image:${t}`);let f=no.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(g)}no.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),hc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},La=class extends fo{constructor(t){super(t)}load(t,e,n,r){let s=new kn,o=new zc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},po=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ld=new ke,tg=new nt,eg=new nt,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tg.setFromMatrixPosition(t.matrixWorld),e.position.copy(tg),eg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ld,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new nt,ac=new sr,er=new nt,Ua=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,ac,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,er.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oc,ac,er),er.x===1&&er.y===1&&er.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,er.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},$r=new nt,ng=new fe,ig=new fe,Bn=class extends Ua{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($r.x,$r.y).multiplyScalar(-t/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($r.x,$r.y).multiplyScalar(-t/$r.z)}getViewSize(t,e){return this.getViewBounds(t,ng,ig),e.subVectors(ig,ng)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kh*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fd=class extends Na{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},Fa=class extends po{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Oa=class extends Ua{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pd=class extends Na{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new pd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},io=-90,ro=1,go=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(io,ro,t,e);r.layers=this.layers,this.add(r);let s=new Bn(io,ro,t,e);s.layers=this.layers,this.add(s);let o=new Bn(io,ro,t,e);o.layers=this.layers,this.add(o);let l=new Bn(io,ro,t,e);l.layers=this.layers,this.add(l);let c=new Bn(io,ro,t,e);c.layers=this.layers,this.add(c);let u=new Bn(io,ro,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,p]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Hc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Wd="\\[\\]\\.:\\/",Sy=new RegExp("["+Wd+"]","g"),Xd="[^"+Wd+"]",wy="[^"+Wd.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",Xd),Ey=/(WCOD+)?/.source.replace("WCOD",wy),Ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xd),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xd),Cy=new RegExp("^"+Ty+Ey+Ay+Ry+"$"),Iy=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],md=class{constructor(t,e,n){let r=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sy,"")}static parseTrackName(t){let e=Cy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Iy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(n)||lc.includes(e.objectIndex)||lc.includes(r)||lc.includes(s)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=md;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];JS=new Float32Array(1),Kd=class Kd{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Kd.prototype.isMatrix2=!0;gd=Kd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function d0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Dy(i){let t=new WeakMap;function e(c,u){let p=c.array,g=c.usage,f=p.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,p,g),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let g=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,g);else{f.sort(r);let x=0;for(let _=1;_<f.length;_++){let T=f[x],m=f[_];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++x,f[x]=m)}f.length=x+1;for(let _=0,T=f.length;_<T;_++){let m=f[_];i.bufferSubData(p,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:o,update:l}}function Lu(i,t,e){return new Ka(i,{minFilter:ws,generateMipmaps:t,type:zi,colorSpace:pa,depthBuffer:e})}function Mo(i,t,e){return new cr({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Pn,blending:Ms,depthTest:!1,depthWrite:!1})}function Xg(i){return Mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qg(i){return Mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function mb(){return Mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function xb(i,t,e,n,r,s){let o=new ie(0),l=r===!0?0:1,c,u,p=null,g=0,f=null,x=new WeakMap,_=null;function T(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Nr||h===es||h===ka||h===za)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=m(P):C=t.get(C)}return C}function m(P){let C=P.background,h=x.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(P,h));let R=P.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==R){let G=C.image;if(!(G&&(C.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;_===null&&(_=new ef(i)),h.renderTarget=_.fromTexture(C,R,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function y(P){let C=!1,h=T(P);h===null?L(o,l):h&&h.isColor&&(L(h,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,C){let h=T(C);h&&h.isCubeTexture?(u===void 0&&(u=new ln(new Kr(1,1,1),new cr({name:"BackgroundCubeMaterial",uniforms:Es(pr.backgroundCube.uniforms),vertexShader:pr.backgroundCube.vertexShader,fragmentShader:pr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(f0),u.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,(p!==h||g!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new ln(new Ra(2,2),new cr({name:"BackgroundMaterial",uniforms:Es(pr.background.uniforms),vertexShader:pr.background.vertexShader,fragmentShader:pr.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||g!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function L(P,C){P.getRGB(Cu,Gd(i)),e.buffers.color.setClear(Cu.r,Cu.g,Cu.b,C,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(P,C=1){o.set(P),l=C,L(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,L(o,l)},render:y,addToRenderList:E,dispose:A}}function yb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function l(V,Z,v,X,et){let J=!1,$=g(V,X,v,Z);s!==$&&(s=$,u(s.object)),J=x(V,X,v,et),J&&_(V,X,v,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,A(V,Z,v,X),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function g(V,Z,v,X){let et=X.wireframe===!0,J=n[Z.id];J===void 0&&(J={},n[Z.id]=J);let $=V.isInstancedMesh===!0?V.id:0,j=J[$];j===void 0&&(j={},J[$]=j);let K=j[v.id];K===void 0&&(K={},j[v.id]=K);let ct=K[et];return ct===void 0&&(ct=f(c()),K[et]=ct),ct}function f(V){let Z=[],v=[],X=[];for(let et=0;et<e;et++)Z[et]=0,v[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:v,attributeDivisors:X,object:V,attributes:{},index:null}}function x(V,Z,v,X){let et=s.attributes,J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=et[K],Pt=J[K];if(Pt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;$++}return s.attributesNum!==$||s.index!==X}function _(V,Z,v,X){let et={},J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=J[K];vt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),et[K]=Pt,$++}s.attributes=et,s.attributesNum=$,s.index=X}function T(){let V=s.newAttributes;for(let Z=0,v=V.length;Z<v;Z++)V[Z]=0}function m(V){y(V,0)}function y(V,Z){let v=s.newAttributes,X=s.enabledAttributes,et=s.attributeDivisors;v[V]=1,X[V]===0&&(i.enableVertexAttribArray(V),X[V]=1),et[V]!==Z&&(i.vertexAttribDivisor(V,Z),et[V]=Z)}function E(){let V=s.newAttributes,Z=s.enabledAttributes;for(let v=0,X=Z.length;v<X;v++)Z[v]!==V[v]&&(i.disableVertexAttribArray(v),Z[v]=0)}function L(V,Z,v,X,et,J,$){$===!0?i.vertexAttribIPointer(V,Z,v,et,J):i.vertexAttribPointer(V,Z,v,X,et,J)}function A(V,Z,v,X){T();let et=X.attributes,J=v.getAttributes(),$=Z.defaultAttributeValues;for(let j in J){let K=J[j];if(K.location>=0){let ct=et[j];if(ct===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(ct=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(ct=V.instanceColor)),ct!==void 0){let vt=ct.normalized,Pt=ct.itemSize,jt=t.get(ct);if(jt===void 0)continue;let at=jt.buffer,ot=jt.type,zt=jt.bytesPerElement,Yt=ot===i.INT||ot===i.UNSIGNED_INT||ct.gpuType===Xc;if(ct.isInterleavedBufferAttribute){let Dt=ct.data,ae=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Ke=ct.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)y(K.location+_t,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<K.locationSize;_t++)m(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,at);for(let _t=0;_t<K.locationSize;_t++)L(K.location+_t,Pt/K.locationSize,ot,vt,ae*zt,(Ke+Pt/K.locationSize*_t)*zt,Yt)}else{if(ct.isInstancedBufferAttribute){for(let Dt=0;Dt<K.locationSize;Dt++)y(K.location+Dt,ct.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)m(K.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Dt=0;Dt<K.locationSize;Dt++)L(K.location+Dt,Pt/K.locationSize,ot,vt,Pt*zt,Pt/K.locationSize*Dt*zt,Yt)}}else if($!==void 0){let vt=$[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}E()}function P(){G();for(let V in n){let Z=n[V];for(let v in Z){let X=Z[v];for(let et in X){let J=X[et];for(let $ in J)p(J[$].object),delete J[$];delete X[et]}}delete n[V]}}function C(V){if(n[V.id]===void 0)return;let Z=n[V.id];for(let v in Z){let X=Z[v];for(let et in X){let J=X[et];for(let $ in J)p(J[$].object),delete J[$];delete X[et]}}delete n[V.id]}function h(V){for(let Z in n){let v=n[Z];for(let X in v){let et=v[X];if(et[V.id]===void 0)continue;let J=et[V.id];for(let $ in J)p(J[$].object),delete J[$];delete et[V.id]}}}function R(V){for(let Z in n){let v=n[Z],X=V.isInstancedMesh===!0?V.id:0,et=v[X];if(et!==void 0){for(let J in et){let $=et[J];for(let j in $)p($[j].object),delete $[j];delete et[J]}delete v[X],Object.keys(v).length===0&&delete n[Z]}}}function G(){U(),o=!0,s!==r&&(s=r,u(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:T,enableAttribute:m,disableUnusedAttributes:E}}function _b(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let x=0;x<p;x++)f+=u[x];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function vb(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Hi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Kn&&h!==li&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(se("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:A,maxSamples:P,samples:C}}function bb(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ui,l=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let x=g.length!==0||f||n!==0||r;return r=f,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){e=p(g,f,0)},this.setState=function(g,f,x){let _=g.clippingPlanes,T=g.clipIntersection,m=g.clipShadows,y=i.get(g);if(!r||_===null||_.length===0||s&&!m)s?p(null):u();else{let E=s?0:n,L=E*4,A=y.clippingState||null;c.value=A,A=p(_,f,L,x);for(let P=0;P!==L;++P)A[P]=e[P];y.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,f,x,_){let T=g!==null?g.length:0,m=null;if(T!==0){if(m=c.value,_!==!0||m===null){let y=x+T*4,E=f.matrixWorldInverse;l.getNormalMatrix(E),(m===null||m.length<y)&&(m=new Float32Array(y));for(let L=0,A=x;L!==T;++L,A+=4)o.copy(g[L]).applyMatrix4(E,l),o.normal.toArray(m,A),m[A+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}function Ab(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`)}function Rb(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`)}function Cb(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sb}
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
	`)}function Ib(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,x=!1){return f==null?null:x?o(f):s(f)}function s(f){if(f&&f.isTexture){let x=f.mapping;if(x===ka||x===za)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new Ka(_.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",u),l(T.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===ka||x===za,T=x===Nr||x===es;if(_||T){let m=e.get(f),y=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==y)return n===null&&(n=new bo(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return _&&E&&E.height>0||T&&E&&c(E)?(n===null&&(n=new bo(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",p),m.texture):null}}}return f}function l(f,x){return x===ka?f.mapping=Nr:x===za&&(f.mapping=es),f}function c(f){let x=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&x++;return x===_}function u(f){let x=f.target;x.removeEventListener("dispose",u);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function p(f){let x=f.target;x.removeEventListener("dispose",p);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function Pb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&yi("WebGLRenderer: "+n+" extension not supported."),r}}}function Lb(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let T=s.get(_);T&&(t.remove(T),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),o.register(T,T.id,T),e.memory.geometries++),T}function p(_){let T=_.attributes;for(let m in T)t.update(T[m],i.ARRAY_BUFFER)}function g(_){let T=_.index,m=_.attributes.position,y=0;if(m===void 0)return;let E=T!==null?T.count:m.count-1,L=m.count>=65535?va:_a,A=new L(Math.ceil(E/3)*6,1),P=A.array;if(T!==null){let h=T.array;y=T.version;for(let R=0,G=0;R<E;R+=3){let U=h[R+0],V=h[R+1],Z=h[R+2];P[G++]=U,P[G++]=V,P[G++]=V,P[G++]=Z,P[G++]=Z,P[G++]=U}}else{y=m.version;for(let h=0,R=0;h<E;h+=3){let G=h+0,U=h+1,V=h+2;P[R++]=G,P[R++]=U,P[R++]=U,P[R++]=V,P[R++]=V,P[R++]=G}}A.version=y;let C=s.get(_);C&&t.remove(C),s.set(_,A)}function f(_){let T=s.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&g(_)}else g(_);return s.get(_)}function x(){for(let _ in r){let T=r[_].deref();T!==void 0&&c(T)}}return{get:u,update:p,getWireframeAttribute:f,dispose:x}}function Db(i,t,e){let n;function r(g){n=g}let s,o;function l(g){s=g.type,o=g.bytesPerElement}function c(g,f){i.drawElements(n,f,s,g*o),e.update(f,n,1)}function u(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,g*o,x),e.update(f,n,x))}function p(g,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,g,0,x);let T=0;for(let m=0;m<x;m++)T+=f[m];e.update(T,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function Nb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Ub(i,t,e){let n=new WeakMap,r=new Ve;function s(o,l,c){let u=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==g){let G=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],L=0;x===!0&&(L=1),_===!0&&(L=2),T===!0&&(L=3);let A=l.attributes.position.count*L,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*P*4*g),h=new ga(C,A,P,g);h.type=li,h.needsUpdate=!0;let R=L*4;for(let U=0;U<g;U++){let V=m[U],Z=y[U],v=E[U],X=A*P*4*U;for(let et=0;et<V.count;et++){let J=et*R;x===!0&&(r.fromBufferAttribute(V,et),C[X+J+0]=r.x,C[X+J+1]=r.y,C[X+J+2]=r.z,C[X+J+3]=0),_===!0&&(r.fromBufferAttribute(Z,et),C[X+J+4]=r.x,C[X+J+5]=r.y,C[X+J+6]=r.z,C[X+J+7]=0),T===!0&&(r.fromBufferAttribute(v,et),C[X+J+8]=r.x,C[X+J+9]=r.y,C[X+J+10]=r.z,C[X+J+11]=v.itemSize===4?r.w:1)}}f={count:g,texture:h,size:new fe(A,P)},n.set(l,f),l.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let T=0;T<u.length;T++)x+=u[T];let _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Fb(i,t,e,n,r){let s=new WeakMap;function o(u){let p=r.render.frame,g=u.geometry,f=t.get(u,g);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let x=u.skeleton;s.get(x)!==p&&(x.update(),s.set(x,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:l}}function Bb(i,t,e,n,r,s){let o=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new lr;p.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new In([0,2,0,0,2,0],2));let g=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ln(p,g),x=new Oa(-1,1,1,-1,0,1),_=null,T=null,m=!1,y,E=null,L=[],A=!1,P=performance.now();this.setSize=function(C,h){o.setSize(C,h),l!==null&&l.setSize(C,h),c!==null&&c.setSize(C,h);for(let R=0;R<L.length;R++){let G=L[R];G.setSize&&G.setSize(C,h)}},this.setEffects=function(C){L=C,A=L.length>0&&L[0].isRenderPass===!0;let h=o.width,R=o.height;L.length>0&&l===null&&(l=new si(h,R,{type:zi,depthBuffer:!1,stencilBuffer:!1}),c=new si(h,R,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&L.some(U=>U.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&u===null&&(u=new Lr(h,R),s===!0&&(u.format=dr,u.type=Ts)),o.dispose(),o.depthTexture=G?u:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let U=0;U<L.length;U++){let V=L[U];V.setSize&&V.setSize(h,R),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(C,h){if(m||C.toneMapping===hr&&L.length===0)return!1;if(E=h,h!==null){let R=h.width,G=h.height;(o.width!==R||o.height!==G)&&this.setSize(R,G)}return A===!1&&C.setRenderTarget(o),y=C.toneMapping,C.toneMapping=hr,!0},this.hasRenderPass=function(){return A},this.end=function(C){C.toneMapping=y,m=!0;let h=performance.now(),R=(h-P)/1e3;P=h;let G=o,U=l;for(let V=0;V<L.length;V++){let Z=L[V];Z.enabled!==!1&&(Z.render(C,U,G,R),Z.needsSwap!==!1&&(G=U,U=U===l?c:l))}if(_!==C.outputColorSpace||T!==C.toneMapping){_=C.outputColorSpace,T=C.toneMapping,g.defines={},Se.getTransfer(_)===Ne&&(g.defines.SRGB_TRANSFER="");let V=Ob[T];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=G.texture,C.setRenderTarget(E),C.render(f,x),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),g.dispose()}}function So(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Zg[r];if(s===void 0&&(s=new Float32Array(r),Zg[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nu(i,t){let e=Jg[t];e===void 0&&(e=new Int32Array(t),Jg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function Gb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;jg.set(n),i.uniformMatrix2fv(this.addr,!1,jg),xn(e,n)}}function Wb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Qg.set(n),i.uniformMatrix3fv(this.addr,!1,Qg),xn(e,n)}}function Xb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Kg.set(n),i.uniformMatrix4fv(this.addr,!1,Kg),xn(e,n)}}function qb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function $b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function Zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Jb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Uu(i){return i.version===0&&(i.compareFunction=kd,i.needsUpdate=!0),i}function tM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Uu(x0):s=g0,e.setTexture2D(t||s,r)}function eM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||v0,r)}function nM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Uu(y0):s=b0,e.setTextureCube(t||s,r)}function iM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||_0,r)}function rM(i){switch(i){case 5126:return kb;case 35664:return zb;case 35665:return Hb;case 35666:return Vb;case 35674:return Gb;case 35675:return Wb;case 35676:return Xb;case 5124:case 35670:return qb;case 35667:case 35671:return Yb;case 35668:case 35672:return $b;case 35669:case 35673:return Zb;case 5125:return Jb;case 36294:return Kb;case 36295:return Qb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function sM(i,t){i.uniform1fv(this.addr,t)}function oM(i,t){let e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function aM(i,t){let e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function lM(i,t){let e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function cM(i,t){let e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function uM(i,t){let e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hM(i,t){let e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dM(i,t){i.uniform1iv(this.addr,t)}function fM(i,t){i.uniform2iv(this.addr,t)}function pM(i,t){i.uniform3iv(this.addr,t)}function mM(i,t){i.uniform4iv(this.addr,t)}function gM(i,t){i.uniform1uiv(this.addr,t)}function xM(i,t){i.uniform2uiv(this.addr,t)}function yM(i,t){i.uniform3uiv(this.addr,t)}function _M(i,t){i.uniform4uiv(this.addr,t)}function vM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uu(x0):o=g0;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function bM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||v0,s[o])}function MM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uu(y0):o=b0;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function SM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||_0,s[o])}function wM(i){switch(i){case 5126:return sM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return hM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return yM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return SM}}function t0(i,t){i.seq.push(t),i.map[t.id]=t}function TM(i,t,e){let n=i.name,r=n.length;for(jd.lastIndex=0;;){let s=jd.exec(n),o=jd.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){t0(e,u===void 0?new nf(l,i,t):new rf(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new sf(l),t0(e,g)),e=g}}}function e0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function RM(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function CM(i){Se._getMatrix(n0,Se.workingColorSpace,i);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function i0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+RM(i.getShaderSource(t),l)}else return s}function IM(i,t){let e=CM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function LM(i,t){let e=PM[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function DM(){Se.getLuminanceCoefficients(Iu);let i=Iu.x.toFixed(4),t=Iu.y.toFixed(4),e=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function UM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function FM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ja(i){return i!==""}function r0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function of(i){return i.replace(OM,BM)}function BM(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return of(e)}function o0(i){return i.replace(kM,zM)}function zM(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function a0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function VM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function WM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function qM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":XM[i.combine]||"ENVMAP_BLENDING_NONE"}function YM(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=VM(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=WM(e),g=qM(e),f=NM(e),x=UM(s),_=r.createProgram(),T,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ja).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(T=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?ye.tonemapping_pars_fragment:"",e.toneMapping!==hr?LM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,IM("linearToOutputTexel",e.outputColorSpace),DM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),o=of(o),o=r0(o,e),o=s0(o,e),l=of(l),l=r0(l,e),l=s0(l,e),o=o0(o),l=o0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=y+T+o,L=y+m+l,A=e0(r,r.VERTEX_SHADER,E),P=e0(r,r.FRAGMENT_SHADER,L);r.attachShader(_,A),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",Z=r.getShaderInfoLog(A)||"",v=r.getShaderInfoLog(P)||"",X=V.trim(),et=Z.trim(),J=v.trim(),$=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,P);else{let K=i0(r,A,"vertex"),ct=i0(r,P,"fragment");ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+K+`
`+ct)}else X!==""?se("WebGLProgram: Program Info Log:",X):(et===""||J==="")&&(j=!1);j&&(U.diagnostics={runnable:$,programLog:X,vertexShader:{log:et,prefix:T},fragmentShader:{log:J,prefix:m}})}r.deleteShader(A),r.deleteShader(P),h=new vo(r,_),R=FM(r,_)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(_,EM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=AM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=P,this}function ZM(i){return i===ns||i===Xa||i===qa}function JM(i,t,e,n,r,s){let o=new xa,l=new af,c=new Set,u=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,R,G,U,V,Z){let v=U.fog,X=V.geometry,et=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,$=t.get(h.envMap||et,J),j=f[h.type],K=n.precision;h.precision!==null&&(K=n.getMaxPrecision(h.precision),K!==h.precision&&se("WebGLProgram.getParameters:",h.precision,"not supported, using",K,"instead."));let ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=ct!==void 0?ct.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let jt,at,ot,zt;if(j){let It=pr[j];jt=It.vertexShader,at=It.fragmentShader}else{jt=h.vertexShader,at=h.fragmentShader;let It=l.getVertexShaderStage(h),oe=l.getFragmentShaderStage(h);l.update(h,It,oe),ot=It.id,zt=oe.id}let Yt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),ae=V.isInstancedMesh===!0,Ke=V.isBatchedMesh===!0,_t=!!h.map,Ie=!!h.matcap,ge=!!$,de=ge&&$.isPMREMTexture===!0,cn=!!h.aoMap,Ge=!!h.lightMap,Mn=!!h.bumpMap&&h.wireframe===!1,Oe=!!h.normalMap,Qn=!!h.displacementMap,hn=!!h.emissiveMap,Vn=!!h.metalnessMap,Gn=!!h.roughnessMap,Sn=h.anisotropy>0,k=h.clearcoat>0,wn=h.diffuseRoughness>0,Re=h.dispersion>0,Pe=h.retroreflectivity>0,Et=h.iridescence>0,Qe=h.sheen>0,Jt=h.transmission>0,re=Sn&&!!h.anisotropyMap,I=k&&!!h.clearcoatMap,b=k&&!!h.clearcoatNormalMap,W=k&&!!h.clearcoatRoughnessMap,ut=wn&&!!h.diffuseRoughnessMap,ht=Et&&!!h.iridescenceMap,Mt=Et&&!!h.iridescenceThicknessMap,At=Qe&&!!h.sheenColorMap,st=Qe&&!!h.sheenRoughnessMap,lt=!!h.specularMap,Tt=!!h.specularColorMap,Nt=!!h.specularIntensityMap,N=Jt&&!!h.transmissionMap,rt=Jt&&!!h.thicknessMap,ft=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Lt=!!h.alphaHash,Ot=!!h.extensions,gt=hr;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let te=de?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Vt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:jt,fragmentShader:at,defines:h.defines,customVertexShaderID:ot,customFragmentShaderID:zt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:K,batching:Ke,batchingColor:Ke&&V._colorsTexture!==null,instancing:ae,instancingColor:ae&&V.instanceColor!==null,instancingMorph:ae&&V.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:Ie,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:de,envMapMaxLod:de?te.length-1:null,envMapSize:de?te[0].width:null,aoMap:cn,lightMap:Ge,bumpMap:Mn,normalMap:Oe,displacementMap:Qn,emissiveMap:hn,normalMapObjectSpace:Oe&&h.normalMapType===Cg,normalMapTangentSpace:Oe&&h.normalMapType===Ya,packedNormalMap:Oe&&h.normalMapType===Ya&&ZM(h.normalMap.format),metalnessMap:Vn,roughnessMap:Gn,anisotropy:Sn,anisotropyMap:re,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:wn,diffuseRoughnessMap:ut,dispersion:Re,retroreflection:Pe,iridescence:Et,iridescenceMap:ht,iridescenceThicknessMap:Mt,sheen:Qe,sheenColorMap:At,sheenRoughnessMap:st,specularMap:lt,specularColorMap:Tt,specularIntensityMap:Nt,transmission:Jt,transmissionMap:N,thicknessMap:rt,gradientMap:ft,opaque:h.transparent===!1&&h.blending===yo&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Lt,combine:h.combine,mapUv:_t&&x(h.map.channel),aoMapUv:cn&&x(h.aoMap.channel),lightMapUv:Ge&&x(h.lightMap.channel),bumpMapUv:Mn&&x(h.bumpMap.channel),normalMapUv:Oe&&x(h.normalMap.channel),displacementMapUv:Qn&&x(h.displacementMap.channel),emissiveMapUv:hn&&x(h.emissiveMap.channel),metalnessMapUv:Vn&&x(h.metalnessMap.channel),roughnessMapUv:Gn&&x(h.roughnessMap.channel),anisotropyMapUv:re&&x(h.anisotropyMap.channel),clearcoatMapUv:I&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:st&&x(h.sheenRoughnessMap.channel),specularMapUv:lt&&x(h.specularMap.channel),specularColorMapUv:Tt&&x(h.specularColorMap.channel),specularIntensityMapUv:Nt&&x(h.specularIntensityMap.channel),transmissionMapUv:N&&x(h.transmissionMap.channel),thicknessMapUv:rt&&x(h.thicknessMap.channel),alphaMapUv:St&&x(h.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Oe||Sn),vertexNormals:!!X.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(_t||St),fog:!!v,useFog:h.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||X.attributes.normal===void 0&&Oe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(It=>It.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Se.getTransfer(h.map.colorSpace)===Ne,decodeVideoTextureEmissive:hn&&h.emissiveMap.isVideoTexture===!0&&Se.getTransfer(h.emissiveMap.colorSpace)===Ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ai,flipSided:h.side===Pn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ot&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&h.extensions.multiDraw===!0||Ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function T(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let G in h.defines)R.push(G),R.push(h.defines[G]);return h.isRawShaderMaterial===!1&&(m(R,h),y(R,h)),R.push(h.customProgramCacheKey),R.join()}function m(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function y(h,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function E(h){let R=f[h.type],G;if(R){let U=pr[R];G=Vg.clone(U.uniforms)}else G=h.uniforms;return G}function L(h,R){let G=p.get(R);return G!==void 0?++G.usedTimes:(G=new YM(i,R,h,r),u.push(G),p.set(R,G)),G}function A(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function P(h){l.remove(h)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:E,acquireProgram:L,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:C}}function KM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function QM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function l0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function c0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function l(f,x,_,T,m,y){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:y},i[t]=E):(E.id=f.id,E.object=f,E.geometry=x,E.material=_,E.materialVariant=o(f),E.groupOrder=T,E.renderOrder=f.renderOrder,E.z=m,E.group=y),t++,E}function c(f,x,_,T,m,y,E){E.reversedDepth===!0&&(m=-m);let L=l(f,x,_,T,m,y);_.transmission>0?n.push(L):_.transparent===!0?r.push(L):e.push(L)}function u(f,x,_,T,m,y){let E=l(f,x,_,T,m,y);_.transmission>0?n.unshift(E):_.transparent===!0?r.unshift(E):e.unshift(E)}function p(f,x){e.length>1&&e.sort(f||QM),n.length>1&&n.sort(x||l0),r.length>1&&r.sort(x||l0)}function g(){for(let f=t,x=i.length;f<x;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:p}}function jM(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new c0,i.set(n,[o])):r>=s.length?(o=new c0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ie};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function eS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function iS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rS(i){let t=new tS,e=eS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new nt,s=new ke,o=new ke;function l(u){let p=0,g=0,f=0,x=0,_=0,T=0,m=0,y=0,E=0,L=0,A=0,P=0,C=0,h=0,R=0,G=0;u.sort(iS);for(let V=0,Z=u.length;V<Z;V++){let v=u[V],X=v.color,et=v.intensity,J=v.distance,$=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===ns?$=v.shadow.map.texture:$=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)p+=X.r*et,g+=X.g*et,f+=X.b*et;else if(v.isSunLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ct=e.get(v);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ct,n.sunShadowMap[_]=$;let vt=K.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[T+Pt]=K.getMatrix(Pt),n.sunShadowCascade[T+Pt]=K._cascadeData[Pt];T+=vt,_++}n.sun[x]=j,x++}else if(v.isDirectionalLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ct=e.get(v);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,n.directionalShadow[m]=ct,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=v.shadow.matrix,P++}n.directional[m]=j,m++}else if(v.isSpotLight){let j=t.get(v);j.position.setFromMatrixPosition(v.matrixWorld),j.color.copy(X).multiplyScalar(et),j.distance=J,j.coneCos=Math.cos(v.angle),j.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),j.decay=v.decay,n.spot[E]=j;let K=v.shadow;if(v.map&&(n.spotLightMap[R]=v.map,R++,K.updateMatrices(v),v.castShadow&&G++),n.spotLightMatrix[E]=K.matrix,v.castShadow){let ct=e.get(v);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,n.spotShadow[E]=ct,n.spotShadowMap[E]=$,h++}E++}else if(v.isRectAreaLight){let j=t.get(v);j.color.copy(X).multiplyScalar(et),j.halfWidth.set(v.width*.5,0,0),j.halfHeight.set(0,v.height*.5,0),n.rectArea[L]=j,L++}else if(v.isPointLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),j.distance=v.distance,j.decay=v.decay,v.castShadow){let K=v.shadow,ct=e.get(v);ct.shadowIntensity=K.intensity,ct.shadowBias=K.bias,ct.shadowNormalBias=K.normalBias,ct.shadowRadius=K.radius,ct.shadowMapSize=K.mapSize,ct.shadowCameraNear=K.camera.near,ct.shadowCameraFar=K.camera.far,n.pointShadow[y]=ct,n.pointShadowMap[y]=$,n.pointShadowMatrix[y]=v.shadow.matrix,C++}n.point[y]=j,y++}else if(v.isHemisphereLight){let j=t.get(v);j.skyColor.copy(v.color).multiplyScalar(et),j.groundColor.copy(v.groundColor).multiplyScalar(et),n.hemi[A]=j,A++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;let U=n.hash;(U.sunLength!==x||U.directionalLength!==m||U.pointLength!==y||U.spotLength!==E||U.rectAreaLength!==L||U.hemiLength!==A||U.numSunShadows!==_||U.numDirectionalShadows!==P||U.numPointShadows!==C||U.numSpotShadows!==h||U.numSpotMaps!==R)&&(n.sun.length=x,n.directional.length=m,n.spot.length=E,n.rectArea.length=L,n.point.length=y,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,U.sunLength=x,U.directionalLength=m,U.pointLength=y,U.spotLength=E,U.rectAreaLength=L,U.hemiLength=A,U.numSunShadows=_,U.numDirectionalShadows=P,U.numPointShadows=C,U.numSpotShadows=h,U.numSpotMaps=R,n.version=nS++)}function c(u,p){let g=0,f=0,x=0,_=0,T=0,m=0,y=p.matrixWorldInverse;for(let E=0,L=u.length;E<L;E++){let A=u[E];if(A.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(y),g++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),f++}else if(A.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),_++}else if(A.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),o.identity(),s.copy(A.matrixWorld),s.premultiply(y),o.extractRotation(s),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),T++}else if(A.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),x++}else if(A.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:n}}function u0(i){let t=new rS(i),e=[],n=[],r=[];function s(g){p.camera=g,e.length=0,n.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function sS(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new u0(i),t.set(r,[l])):s>=o.length?(l=new u0(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function uS(i,t,e){let n=new Jr,r=new fe,s=new fe,o=new Ve,l=new Cc,c=new Ic,u={},p=e.maxTextureSize,g={[ur]:Pn,[Pn]:ur,[ai]:ai},f=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:oS,fragmentShader:aS}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new lr;_.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ln(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let y=this.type;this.render=function(C,h,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===og&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let G=i.getRenderTarget(),U=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ms),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let v=y!==this.type;v&&h.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(et=>et.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,et=C.length;X<et;X++){let J=C[X],$=J.shadow;if($===void 0){se("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let j=$.getFrameExtents();r.multiply(j),s.copy($.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,$.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||v===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===xo){if(J.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new si(r.x,r.y,{format:ns,type:zi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Lr(r.x,r.y,li),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=ir,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn}else J.isPointLight?($.map=new Ka(r.x),$.map.depthTexture=new Ea(r.x,ki)):($.map=new si(r.x,r.y),$.map.depthTexture=new Lr(r.x,r.y,ki)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=ir,this.type===bs?($.map.depthTexture.compareFunction=K?Bd:Od,$.map.depthTexture.minFilter=$n,$.map.depthTexture.magFilter=$n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ct=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,R);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Pt=0;Pt<ct;Pt++){let jt=$.getCamera(Pt);if(J.isPointLight){let at=$.camera,ot=$.matrix,zt=J.distance||at.far;zt!==at.far&&(at.far=zt,at.updateProjectionMatrix()),Za.setFromMatrixPosition(J.matrixWorld),at.position.copy(Za),tf.copy(at.position),tf.add(lS[Pt]),at.up.copy(cS[Pt]),at.lookAt(tf),at.updateMatrixWorld(),ot.makeTranslation(-Za.x,-Za.y,-Za.z),h0.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),$._frustum.setFromProjectionMatrix(h0,at.coordinateSystem,at.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget($.map),i.clear());let at=$.getViewport(Pt);o.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),Z.viewport(o)}n=$.getFrustum(Pt),A(h,R,jt,J,vt,this.type)}$.isPointLightShadow!==!0&&this.type===xo&&E($,R),$.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(G,U,V)};function E(C,h){let R=t.update(T);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null?C.mapPass=new si(r.x,r.y,{format:ns,type:zi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(h,null,R,f,T,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value.set(C.map.width,C.map.height),x.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(h,null,R,x,T,null)}function L(C,h,R,G){let U=null,V=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)U=V;else if(U=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Z=U.uuid,v=h.uuid,X=u[Z];X===void 0&&(X={},u[Z]=X);let et=X[v];et===void 0&&(et=U.clone(),X[v]=et,h.addEventListener("dispose",P)),U=et}if(U.visible=h.visible,U.wireframe=h.wireframe,G===xo?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:g[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=R}return U}function A(C,h,R,G,U,V){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===xo)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let X=t.update(C),et=C.material;if(Array.isArray(et)){let J=X.groups;for(let $=0,j=J.length;$<j;$++){let K=J[$],ct=et[K.materialIndex];if(ct&&ct.visible){let vt=L(C,ct,G,V);C.onBeforeShadow(i,C,h,R,X,vt,K),i.renderBufferDirect(R,null,X,vt,C,K),C.onAfterShadow(i,C,h,R,X,vt,K)}}}else if(et.visible){let J=L(C,et,G,V);C.onBeforeShadow(i,C,h,R,X,J,null),i.renderBufferDirect(R,null,X,J,C,null),C.onAfterShadow(i,C,h,R,X,J,null)}}let v=C.children;for(let X=0,et=v.length;X<et;X++)A(v[X],h,R,G,U,V)}function P(C){C.target.removeEventListener("dispose",P);for(let R in u){let G=u[R],U=C.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function hS(i,t){function e(){let N=!1,rt=new Ve,ft=null,St=new Ve(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,Ot,gt,te){te===!0&&(Ct*=gt,Lt*=gt,Ot*=gt),rt.set(Ct,Lt,Ot,gt),St.equals(rt)===!1&&(i.clearColor(Ct,Lt,Ot,gt),St.copy(rt))},reset:function(){N=!1,ft=null,St.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,ft=null,St=null,Ct=null;return{setReversed:function(Lt){if(rt!==Lt){let Ot=t.get("EXT_clip_control");Lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),rt=Lt;let gt=Ct;Ct=null,this.setClear(gt)}},getReversed:function(){return rt},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Lt){ft!==Lt&&!N&&(i.depthMask(Lt),ft=Lt)},setFunc:function(Lt){if(rt&&(Lt=zg[Lt]),St!==Lt){switch(Lt){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,rt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,ft=null,St=null,Ct=null,rt=!1}}}function r(){let N=!1,rt=null,ft=null,St=null,Ct=null,Lt=null,Ot=null,gt=null,te=null;return{setTest:function(Vt){N||(Vt?Dt(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!N&&(i.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,It,oe){(ft!==Vt||St!==It||Ct!==oe)&&(i.stencilFunc(Vt,It,oe),ft=Vt,St=It,Ct=oe)},setOp:function(Vt,It,oe){(Lt!==Vt||Ot!==It||gt!==oe)&&(i.stencilOp(Vt,It,oe),Lt=Vt,Ot=It,gt=oe)},setLocked:function(Vt){N=Vt},setClear:function(Vt){te!==Vt&&(i.clearStencil(Vt),te=Vt)},reset:function(){N=!1,rt=null,ft=null,St=null,Ct=null,Lt=null,Ot=null,gt=null,te=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,p={},g={},f={},x=new WeakMap,_=[],T=null,m=!1,y=null,E=null,L=null,A=null,P=null,C=null,h=null,R=new ie(0,0,0),G=0,U=!1,V=null,Z=null,v=null,X=null,et=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=j>=2);let ct=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),at=new Ve().fromArray(Pt),ot=new Ve().fromArray(jt);function zt(N,rt,ft,St){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ft;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(rt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Yt={};Yt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(oo),Oe(!1),Qn(xd),Dt(i.CULL_FACE),Ge(Ms);function Dt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function ae(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function Ke(N,rt){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===rt&&f[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),f[i.DRAW_FRAMEBUFFER]=rt,f[i.READ_FRAMEBUFFER]=rt,!0):f[N]===rt?!1:(i.bindFramebuffer(N,rt),f[N]=rt,!0)}function _t(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Ie(N,rt){let ft=_,St=!1;if(N){ft=x.get(rt),ft===void 0&&(ft=[],x.set(rt,ft));let Ct=N.textures;if(ft.length!==Ct.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ot=Ct.length;Lt<Ot;Lt++)ft[Lt]=i.COLOR_ATTACHMENT0+Lt;ft.length=Ct.length,St=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,St=!0);St&&i.drawBuffers(ft)}function ge(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let de={[Ss]:i.FUNC_ADD,[lg]:i.FUNC_SUBTRACT,[cg]:i.FUNC_REVERSE_SUBTRACT};de[ug]=i.MIN,de[hg]=i.MAX;let cn={[dg]:i.ZERO,[fg]:i.ONE,[pg]:i.SRC_COLOR,[bd]:i.SRC_ALPHA,[vg]:i.SRC_ALPHA_SATURATE,[yg]:i.DST_COLOR,[gg]:i.DST_ALPHA,[mg]:i.ONE_MINUS_SRC_COLOR,[Md]:i.ONE_MINUS_SRC_ALPHA,[_g]:i.ONE_MINUS_DST_COLOR,[xg]:i.ONE_MINUS_DST_ALPHA,[bg]:i.CONSTANT_COLOR,[Mg]:i.ONE_MINUS_CONSTANT_COLOR,[Sg]:i.CONSTANT_ALPHA,[wg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,rt,ft,St,Ct,Lt,Ot,gt,te,Vt){if(N===Ms){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(Dt(i.BLEND),m=!0),N!==ag){if(N!==y||Vt!==U){if((E!==Ss||P!==Ss)&&(i.blendEquation(i.FUNC_ADD),E=Ss,P=Ss),Vt)switch(N){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yd:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _d:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}L=null,A=null,C=null,h=null,R.set(0,0,0),G=0,y=N,U=Vt}return}Ct=Ct||rt,Lt=Lt||ft,Ot=Ot||St,(rt!==E||Ct!==P)&&(i.blendEquationSeparate(de[rt],de[Ct]),E=rt,P=Ct),(ft!==L||St!==A||Lt!==C||Ot!==h)&&(i.blendFuncSeparate(cn[ft],cn[St],cn[Lt],cn[Ot]),L=ft,A=St,C=Lt,h=Ot),(gt.equals(R)===!1||te!==G)&&(i.blendColor(gt.r,gt.g,gt.b,te),R.copy(gt),G=te),y=N,U=!1}function Mn(N,rt){N.side===ai?ae(i.CULL_FACE):Dt(i.CULL_FACE);let ft=N.side===Pn;rt&&(ft=!ft),Oe(ft),N.blending===yo&&N.transparent===!1?Ge(Ms):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;l.setTest(St),St&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){V!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),V=N)}function Qn(N){N!==rg?(Dt(i.CULL_FACE),N!==Z&&(N===xd?i.cullFace(i.BACK):N===sg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),Z=N}function hn(N){N!==v&&($&&i.lineWidth(N),v=N)}function Vn(N,rt,ft){N?(Dt(i.POLYGON_OFFSET_FILL),(X!==rt||et!==ft)&&(X=rt,et=ft,o.getReversed()&&(rt=-rt,ft=-ft),i.polygonOffset(rt,ft))):ae(i.POLYGON_OFFSET_FILL)}function Gn(N){N?Dt(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Sn(N){N===void 0&&(N=i.TEXTURE0+J-1),ct!==N&&(i.activeTexture(N),ct=N)}function k(N,rt,ft){ft===void 0&&(ct===null?ft=i.TEXTURE0+J-1:ft=ct);let St=vt[ft];St===void 0&&(St={type:void 0,texture:void 0},vt[ft]=St),(St.type!==N||St.texture!==rt)&&(ct!==ft&&(i.activeTexture(ft),ct=ft),i.bindTexture(N,rt||Yt[N]),St.type=N,St.texture=rt)}function wn(){let N=vt[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function b(){try{i.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ut(){try{i.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function ht(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function Mt(N,rt){g[N]!==rt&&(i.pixelStorei(N,rt),g[N]=rt)}function At(N){at.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function st(N){ot.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ot.copy(N))}function lt(N,rt){let ft=u.get(rt);ft===void 0&&(ft=new WeakMap,u.set(rt,ft));let St=ft.get(N);St===void 0&&(St=i.getUniformBlockIndex(rt,N.name),i.uniformBlockBinding(rt,St,St),ft.set(N,St))}function Tt(N,rt,ft){let Ct=u.get(rt).get(N);c[Ct]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ft),c[Ct]=ft)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},ct=null,vt={},f={},c={},x=new WeakMap,_=[],T=null,m=!1,y=null,E=null,L=null,A=null,P=null,C=null,h=null,R=new ie(0,0,0),G=0,U=!1,V=null,Z=null,v=null,X=null,et=null,at.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Dt,disable:ae,bindFramebuffer:Ke,getBoundFramebuffer:_t,drawBuffers:Ie,useProgram:ge,setBlending:Ge,setMaterial:Mn,setFlipSided:Oe,setCullFace:Qn,setLineWidth:hn,setPolygonOffset:Vn,setScissorTest:Gn,activeTexture:Sn,bindTexture:k,unbindTexture:wn,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:W,texImage3D:ut,pixelStorei:Mt,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:Tt,texStorage2D:I,texStorage3D:b,texSubImage2D:Et,texSubImage3D:Qe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:re,scissor:At,viewport:st,reset:Nt}}function dS(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,p=new WeakMap,g=new Set,f,x=new WeakMap,_=new Set,T=new FinalizationRegistry(I=>_.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,b){return m?new OffscreenCanvas(I,b):lo("canvas")}function E(I,b,W){let ut=1,ht=re(I);if((ht.width>W||ht.height>W)&&(ut=W/Math.max(ht.width,ht.height)),ut<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(ut*ht.width),At=Math.floor(ut*ht.height);f===void 0&&(f=y(Mt,At));let st=b?y(Mt,At):f;return st.width=Mt,st.height=At,st.getContext("2d").drawImage(I,0,0,Mt,At),se("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Mt+"x"+At+")."),st}else return"data"in I&&se("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function L(I){return I.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function A(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,b,W,ut,ht,Mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===i.RED&&(W===i.FLOAT&&(st=i.R32F),W===i.HALF_FLOAT&&(st=i.R16F),W===i.UNSIGNED_BYTE&&(st=i.R8),W===i.UNSIGNED_SHORT&&At&&(st=At.R16_EXT),W===i.SHORT&&At&&(st=At.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.R8UI),W===i.UNSIGNED_SHORT&&(st=i.R16UI),W===i.UNSIGNED_INT&&(st=i.R32UI),W===i.BYTE&&(st=i.R8I),W===i.SHORT&&(st=i.R16I),W===i.INT&&(st=i.R32I)),b===i.RG&&(W===i.FLOAT&&(st=i.RG32F),W===i.HALF_FLOAT&&(st=i.RG16F),W===i.UNSIGNED_BYTE&&(st=i.RG8),W===i.UNSIGNED_SHORT&&At&&(st=At.RG16_EXT),W===i.SHORT&&At&&(st=At.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RG8UI),W===i.UNSIGNED_SHORT&&(st=i.RG16UI),W===i.UNSIGNED_INT&&(st=i.RG32UI),W===i.BYTE&&(st=i.RG8I),W===i.SHORT&&(st=i.RG16I),W===i.INT&&(st=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGB8UI),W===i.UNSIGNED_SHORT&&(st=i.RGB16UI),W===i.UNSIGNED_INT&&(st=i.RGB32UI),W===i.BYTE&&(st=i.RGB8I),W===i.SHORT&&(st=i.RGB16I),W===i.INT&&(st=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),W===i.UNSIGNED_INT&&(st=i.RGBA32UI),W===i.BYTE&&(st=i.RGBA8I),W===i.SHORT&&(st=i.RGBA16I),W===i.INT&&(st=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(st=At.RGB16_EXT),W===i.SHORT&&At&&(st=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),b===i.RGBA){let lt=Mt?ma:Se.getTransfer(ht);W===i.FLOAT&&(st=i.RGBA32F),W===i.HALF_FLOAT&&(st=i.RGBA16F),W===i.UNSIGNED_BYTE&&(st=lt===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(st=At.RGBA16_EXT),W===i.SHORT&&At&&(st=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function h(I,b){let W;return I?b===null||b===ki||b===Ts?W=i.DEPTH24_STENCIL8:b===li?W=i.DEPTH32F_STENCIL8:b===_o&&(W=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ki||b===Ts?W=i.DEPTH_COMPONENT24:b===li?W=i.DEPTH_COMPONENT32F:b===_o&&(W=i.DEPTH_COMPONENT16),W}function R(I,b){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==nn&&I.minFilter!==$n?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function G(I){let b=new WeakRef(I);n.get(I).__ref=b,_.add(b),T.register(I,b,b)}function U(I){let b=n.get(I).__ref;b!==void 0&&(_.delete(b),T.unregister(b))}function V(I){v(I.target)}function Z(I){X(I.target)}function v(I){I.removeEventListener("dispose",V),U(I),J(I),I.isVideoTexture&&p.delete(I),I.isHTMLTexture&&g.delete(I)}function X(I){I.removeEventListener("dispose",Z),U(I),j(I)}function et(){for(let I of _){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?X(b):v(b))}_.clear(),g.clear()}function J(I){let b=n.get(I);if(b.__webglInit===void 0)return;let W=I.source,ut=x.get(W);if(ut){let ht=ut[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&$(I),Object.keys(ut).length===0&&x.delete(W)}n.remove(I)}function $(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let W=I.source,ut=x.get(W);delete ut[b.__cacheKey],o.memory.textures--}function j(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&v(W),I.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let Mt=0;Mt<b.__webglFramebuffer[ht].length;Mt++)i.deleteFramebuffer(b.__webglFramebuffer[ht][Mt]);else i.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[ht]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ut=I.textures;for(let ht=0,Mt=ut.length;ht<Mt;ht++){let At=n.get(ut[ht]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ut[ht])}n.remove(I)}let K=0;function ct(){K=0}function vt(){return K}function Pt(I){K=I}function jt(){let I=K;return I>=r.maxTextures&&se("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,I}function at(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ot(I,b){let W=n.get(I);if(I.isVideoTexture&&Qe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ut=I.image;if(ut===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function zt(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,b);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function Yt(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function Dt(I,b){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Mn(W,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let ae={[Bi]:i.REPEAT,[nr]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},Ke={[nn]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[Id]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Ag]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},_t={[Pg]:i.NEVER,[kd]:i.ALWAYS,[Lg]:i.LESS,[Od]:i.LEQUAL,[Dg]:i.EQUAL,[Bd]:i.GEQUAL,[Ng]:i.GREATER,[Ug]:i.NOTEQUAL};function Ie(I,b){let W=b.magFilter,ut=b.minFilter;if(b.type===li&&b.format!==ir&&b.format!==dr&&t.has("OES_texture_float_linear")===!1&&((W!==nn||ut!==nn&&ut!==Wc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=nn,ut=ut!==nn&&ut!==$n&&b.mipmaps.length>0?Wc:nn),i.texParameteri(I,i.TEXTURE_WRAP_S,ae[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ae[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ae[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ke[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ke[ut]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==Id&&b.minFilter!==ws||b.type===li&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",V),G(b));let ut=b.source,ht=x.get(ut);ht===void 0&&(ht={},x.set(ut,ht));let Mt=at(b);if(Mt!==I.__cacheKey){ht[Mt]===void 0&&(ht[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ht[Mt].usedTimes++;let At=ht[I.__cacheKey];At!==void 0&&(ht[I.__cacheKey].usedTimes--,At.usedTimes===0&&$(b)),I.__cacheKey=Mt,I.__webglTexture=ht[Mt].texture}return W}function de(I,b,W){return Math.floor(Math.floor(I/W)/b)}function cn(I,b,W,ut){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ut,b.data);else{Mt.sort((Nt,N)=>Nt.start-N.start);let At=0;for(let Nt=1;Nt<Mt.length;Nt++){let N=Mt[At],rt=Mt[Nt],ft=N.start+N.count,St=de(rt.start,b.width,4),Ct=de(N.start,b.width,4);rt.start<=ft+1&&St===Ct&&de(rt.start+rt.count-1,b.width,4)===St?N.count=Math.max(N.count,rt.start+rt.count-N.start):(++At,Mt[At]=rt)}Mt.length=At+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,N=Mt.length;Nt<N;Nt++){let rt=Mt[Nt],ft=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),Ct=ft%b.width,Lt=Math.floor(ft/b.width),Ot=St,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,Ot,gt,W,ut,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ge(I,b,W){let ut=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ut=i.TEXTURE_3D);let ht=ge(I,b),Mt=b.source;e.bindTexture(ut,I.__webglTexture,i.TEXTURE0+W);let At=n.get(Mt);if(Mt.version!==At.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let gt=Se.getPrimaries(Se.workingColorSpace),te=b.colorSpace===Vi?null:Se.getPrimaries(b.colorSpace),Vt=b.colorSpace===Vi||gt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let lt=E(b.image,!1,r.maxTextureSize);lt=Jt(b,lt);let Tt=s.convert(b.format,b.colorSpace),Nt=s.convert(b.type),N=C(b.internalFormat,Tt,Nt,b.normalized,b.colorSpace,b.isVideoTexture);Ie(ut,b);let rt,ft=b.mipmaps,St=b.isVideoTexture!==!0,Ct=At.__version===void 0||ht===!0,Lt=Mt.dataReady,Ot=R(b,lt);if(b.isDepthTexture)N=h(b.format===dr,b.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,N,lt.width,lt.height,0,Tt,Nt,null));else if(b.isDataTexture)if(ft.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ft[0].width,ft[0].height);for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,Tt,Nt,rt.data);b.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,lt.width,lt.height),Lt&&cn(b,lt,Tt,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,lt.width,lt.height,0,Tt,Nt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,ft[0].width,ft[0].height,lt.depth);for(let gt=0,te=ft.length;gt<te;gt++)if(rt=ft[gt],b.format!==Hi)if(Tt!==null)if(St){if(Lt)if(b.layerUpdates.size>0){let Vt=qd(rt.width,rt.height,b.format,b.type);for(let It of b.layerUpdates){let oe=rt.data.subarray(It*Vt/rt.data.BYTES_PER_ELEMENT,(It+1)*Vt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,It,rt.width,rt.height,1,Tt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,lt.depth,Tt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,N,rt.width,rt.height,lt.depth,0,rt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,lt.depth,Tt,Nt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,N,rt.width,rt.height,lt.depth,0,Tt,Nt,rt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ft[0].width,ft[0].height);for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],b.format!==Hi?Tt!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,rt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,Tt,Nt,rt.data)}else if(b.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,lt.width,lt.height,lt.depth),Lt)if(b.layerUpdates.size>0){let gt=qd(lt.width,lt.height,b.format,b.type);for(let te of b.layerUpdates){let Vt=lt.data.subarray(te*gt/lt.data.BYTES_PER_ELEMENT,(te+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,lt.width,lt.height,1,Tt,Nt,Vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Nt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,lt.width,lt.height,lt.depth,0,Tt,Nt,lt.data);else if(b.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,Ot,N,lt.width,lt.height,lt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,Nt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,N,lt.width,lt.height,lt.depth,0,Tt,Nt,lt.data);else if(b.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,Ot,N,lt.width,lt.height);else{let gt=lt.width,te=lt.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,N,gt,te,0,Tt,Nt,null),gt>>=1,te>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),g.add(b),gt.onpaint=oe=>{let Ue=oe.changedElements;for(let un of g)Ue.includes(un.image)&&(un.needsUpdate=!0)},gt.requestPaint();return}let te;try{te=gt.getElementImageDefaultSize(lt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;gt.requestPaint();return}let Vt=Math.ceil(te.width),It=Math.ceil(te.height);if(Vt===0||It===0)return;(Ct||I.__width!==Vt||I.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Vt,I.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Vt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(St&&Ct){let gt=re(ft[0]);e.texStorage2D(i.TEXTURE_2D,Ot,N,gt.width,gt.height)}for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt,Nt,rt):e.texImage2D(i.TEXTURE_2D,gt,N,Tt,Nt,rt);b.generateMipmaps=!1}else if(St){if(Ct){let gt=re(lt);e.texStorage2D(i.TEXTURE_2D,Ot,N,gt.width,gt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,lt)}else e.texImage2D(i.TEXTURE_2D,0,N,Tt,Nt,lt);L(b)&&b.mipmapsAutoUpdate===!0&&A(ut),At.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Mn(I,b,W){if(b.image.length!==6)return;let ut=ge(I,b),ht=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let Mt=n.get(ht);if(ht.version!==Mt.__version||ut===!0){e.activeTexture(i.TEXTURE0+W);let At=Se.getPrimaries(Se.workingColorSpace),st=b.colorSpace===Vi?null:Se.getPrimaries(b.colorSpace),lt=b.colorSpace===Vi||At===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Tt&&!Nt?N[It]=E(b.image[It],!0,r.maxCubemapSize):N[It]=Nt?b.image[It].image:b.image[It],N[It]=Jt(b,N[It]);let rt=N[0],ft=s.convert(b.format,b.colorSpace),St=s.convert(b.type),Ct=C(b.internalFormat,ft,St,b.normalized,b.colorSpace),Lt=b.isVideoTexture!==!0,Ot=Mt.__version===void 0||ut===!0,gt=ht.dataReady,te=R(b,rt);Ie(i.TEXTURE_CUBE_MAP,b);let Vt;if(b.isDepthTexture){if(Ct=h(b.format===dr,b.type),Ot)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,rt.width,rt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,rt.width,rt.height,0,ft,St,null)}else if(Tt){Lt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,rt.width,rt.height);for(let It=0;It<6;It++){Vt=N[It].mipmaps;for(let oe=0;oe<Vt.length;oe++){let Ue=Vt[oe];b.format!==Hi?ft!==null?Lt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,0,0,Ue.width,Ue.height,ft,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,Ct,Ue.width,Ue.height,0,Ue.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,0,0,Ue.width,Ue.height,ft,St,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe,Ct,Ue.width,Ue.height,0,ft,St,Ue.data)}}}else{if(Vt=b.mipmaps,Lt&&Ot){Vt.length>0&&te++;let It=re(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Nt){Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,ft,St,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,N[It].width,N[It].height,0,ft,St,N[It].data);for(let oe=0;oe<Vt.length;oe++){let un=Vt[oe].image[It].image;Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,0,0,un.width,un.height,ft,St,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,Ct,un.width,un.height,0,ft,St,un.data)}}else{Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ft,St,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,ft,St,N[It]);for(let oe=0;oe<Vt.length;oe++){let Ue=Vt[oe];Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,0,0,ft,St,Ue.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,oe+1,Ct,ft,St,Ue.image[It])}}}L(b)&&b.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Mt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Oe(I,b,W,ut,ht,Mt){let At=s.convert(W.format,W.colorSpace),st=s.convert(W.type),lt=C(W.internalFormat,At,st,W.normalized,W.colorSpace),Tt=n.get(b),Nt=n.get(W);if(Nt.__renderTarget=b,!Tt.__hasExternalTextures){let N=Math.max(1,b.width>>Mt),rt=Math.max(1,b.height>>Mt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Mt,lt,N,rt,b.depth,0,At,st,null):e.texImage2D(ht,Mt,lt,N,rt,0,At,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ht,Nt.__webglTexture,0,Pe(b)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ht,Nt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ut=b.depthTexture,ht=ut&&ut.isDepthTexture?ut.type:null,Mt=h(b.stencilBuffer,ht),At=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),Mt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let ut=b.textures;for(let ht=0;ht<ut.length;ht++){let Mt=ut[ht],At=s.convert(Mt.format,Mt.colorSpace),st=s.convert(Mt.type),lt=C(Mt.internalFormat,At,st,Mt.normalized,Mt.colorSpace);Et(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),lt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(I,b,W){let ut=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(b.depthTexture);ht.__renderTarget=b;let Mt=ut?b.depthTexture.image[0]:b.depthTexture.image;(!ht.__webglTexture||Mt.width!==b.width||Mt.height!==b.height)&&(Mt.width=b.width,Mt.height=b.height,b.depthTexture.needsUpdate=!0),ut?Dt(b.depthTexture,0):ot(b.depthTexture,0);let At=ht.__webglTexture,st=Pe(b),lt=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Tt=b.depthTexture.format===dr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ir)Et(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,lt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,lt,At,0);else if(b.depthTexture.format===dr)Et(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,lt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,lt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(I){let b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ut=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ut){let ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ut.removeEventListener("dispose",ht)};ut.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=ut}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let ut=0;ut<6;ut++)hn(b.__webglFramebuffer[ut],I,ut);else I.texture.mipmaps.length>0?hn(b.__webglFramebuffer[0],I,0):hn(b.__webglFramebuffer,I,0);else if(W){b.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ut]),b.__webglDepthbuffer[ut]===void 0)b.__webglDepthbuffer[ut]=i.createRenderbuffer(),Qn(b.__webglDepthbuffer[ut],I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Qn(b.__webglDepthbuffer,I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(I,b,W){let ut=n.get(I);b!==void 0&&Oe(ut.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Vn(I)}function Sn(I){let b=I.texture,W=n.get(I),ut=n.get(b);I.addEventListener("dispose",Z),G(I);let ht=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,At=ht.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=b.version,o.memory.textures++),Mt){W.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps.length>0){W.__webglFramebuffer[st]=[];for(let lt=0;lt<b.mipmaps.length;lt++)W.__webglFramebuffer[st][lt]=i.createFramebuffer()}else W.__webglFramebuffer[st]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)W.__webglFramebuffer[st]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let st=0,lt=ht.length;st<lt;st++){let Tt=n.get(ht[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let lt=ht[st];W.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[st]);let Tt=s.convert(lt.format,lt.colorSpace),Nt=s.convert(lt.type),N=C(lt.internalFormat,Tt,Nt,lt.normalized,lt.colorSpace,I.isXRRenderTarget===!0),rt=Pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,W.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qn(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Oe(W.__webglFramebuffer[st][lt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else Oe(W.__webglFramebuffer[st],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);L(b)?A(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(At){for(let st=0,lt=ht.length;st<lt;st++){let Tt=ht[st],Nt=n.get(Tt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),Ie(N,Tt),Oe(W.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+st,N,0),L(Tt)&&A(N)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ut.__webglTexture),Ie(st,b),b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)Oe(W.__webglFramebuffer[lt],I,b,i.COLOR_ATTACHMENT0,st,lt);else Oe(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,st,0);L(b)?A(st):b.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Vn(I)}function k(I){let b=I.textures;for(let W=0,ut=b.length;W<ut;W++){let ht=b[W];if(L(ht)&&ht.mipmapsAutoUpdate===!0){let Mt=P(I),At=n.get(ht).__webglTexture;e.bindTexture(Mt,At),A(Mt),e.unbindTexture()}}}let wn=[];function Re(I){if(I.samples>0){if(Et(I)===!1){let b=I.textures,W=I.width,ut=I.height,ht=i.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),st=b.length>1;if(st)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,ut,0,0,W,ut,ht,i.NEAREST),c===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&wn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(I){return Math.min(r.maxSamples,I.samples)}function Et(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(I){let b=o.render.frame;p.get(I)!==b&&(p.set(I,b),I.update())}function Jt(I,b){let W=I.colorSpace,ut=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==pa&&W!==Vi&&(Se.getTransfer(W)===Ne?(ut!==Hi||ht!==Kn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",W)),b}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=jt,this.resetTextureUnits=ct,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=ot,this.setTexture2DArray=zt,this.setTexture3D=Yt,this.setTextureCube=Dt,this.rebindTextures=Gn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Et,this.dispose=et}function fS(i,t){function e(n,r=Vi){let s,o=Se.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pd)return i.BYTE;if(n===Ld)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Ud)return i.ALPHA;if(n===Fd)return i.RGB;if(n===Hi)return i.RGBA;if(n===ir)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===jc||n===tu||n===eu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===iu||n===ru||n===su||n===ou||n===Xa||n===au)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===iu)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ru)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===su)return s.COMPRESSED_R11_EAC;if(n===ou)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return s.COMPRESSED_RG11_EAC;if(n===au)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===yu||n===_u||n===vu||n===bu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===du)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_u)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mu||n===Su||n===wu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Mu)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Su)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===Eu||n===qa||n===Au)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function xS(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Gd(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,E,L,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(m,y):y.isMeshLambertMaterial?(s(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(m,y),g(m,y)):y.isMeshPhongMaterial?(s(m,y),p(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(m,y),f(m,y),y.isMeshPhysicalMaterial&&x(m,y,A)):y.isMeshMatcapMaterial?(s(m,y),_(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),T(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&l(m,y)):y.isPointsMaterial?c(m,y,E,L):y.isSpriteMaterial?u(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Pn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Pn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let E=t.get(y),L=E.envMap,A=E.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(M0),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function l(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,E,L){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*E,m.scale.value=L*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function p(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function g(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function f(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function x(m,y,E){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Pn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,y){y.matcap&&(m.matcap.value=y.matcap)}function T(m,y){let E=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yS(i,t,e,n){let r={},s={};function o(E,L){let A=L.program;n.uniformBlockBinding(E,A,r[E.id])}function l(E,L){let A=r[E.id];A===void 0&&(_(E),A=c(E),r[E.id]=A,E.addEventListener("dispose",m));let P=L.program;n.updateUBOMapping(E,P);let C=t.render.frame;s[E.id]!==C&&(u(E),s[E.id]=C)}function c(E){let L=i.createBuffer(),A=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function u(E){let L=r[E.id],A=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let C=0,h=A.length;C<h;C++){let R=A[C];if(Array.isArray(R))for(let G=0,U=R.length;G<U;G++)p(R[G],C,G,P);else p(R,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,L,A,P){if(f(E,L,A,P)===!0){let C=E.__offset,h=E.value;if(Array.isArray(h)){let R=0;for(let G=0;G<h.length;G++){let U=h[G],V=T(U,!0);g(U,E.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,E.__data)}}function g(E,L,A){typeof E=="number"||typeof E=="boolean"?L[A]=E:E.isMatrix3?(L[A]=E.elements[0],L[A+1]=E.elements[1],L[A+2]=E.elements[2],L[A+3]=0,L[A+4]=E.elements[3],L[A+5]=E.elements[4],L[A+6]=E.elements[5],L[A+7]=0,L[A+8]=E.elements[6],L[A+9]=E.elements[7],L[A+10]=E.elements[8],L[A+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-A),A):E.toArray(L,A)}function f(E,L,A,P){let C=E.value,h=L+"_"+A;if(Array.isArray(C)){P[h]===void 0&&(P[h]=[]);let R=P[h],G=!1;for(let U=0;U<C.length;U++)x(C[U],R,U)===!0&&(G=!0);return G}return x(C,P,h)}function x(E,L,A){if(L[A]===void 0)return typeof E=="number"||typeof E=="boolean"?L[A]=E:ArrayBuffer.isView(E)?L[A]=E.slice():L[A]=E.clone(),!0;{let P=L[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return L[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function _(E){let L=E.uniforms,A=0,P=16;for(let h=0,R=L.length;h<R;h++){let G=Array.isArray(L[h])?L[h]:[L[h]];for(let U=0,V=G.length;U<V;U++){let Z=G[U],v=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(L[h])||Array.isArray(Z.value),et=A;for(let $=0,j=v.length;$<j;$++){let K=v[$],ct=T(K,X),vt=A%P,Pt=vt%ct.boundary,jt=vt+Pt;A+=Pt,jt!==0&&P-jt<ct.storage&&(A+=P-jt),$===0&&(et=A),A+=ct.storage}let J=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new J((A-et)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=et}}let C=A%P;return C>0&&(A+=P-C),E.__size=A,E.__cache={},this}function T(E,L){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):se("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let L=E.target;L.removeEventListener("dispose",m),i.deleteBuffer(r[L.id]),delete r[L.id],delete s[L.id]}function y(){for(let E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:o,update:l,dispose:y}}function vS(){return fr===null&&(fr=new ba(_S,16,16,ns,zi),fr.name="DFG_LUT",fr.minFilter=$n,fr.magFilter=$n,fr.wrapS=nr,fr.wrapT=nr,fr.generateMipmaps=!1,fr.needsUpdate=!0),fr}var Ny,Uy,Fy,Oy,By,ky,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,Qy,jy,t_,e_,n_,i_,r_,s_,o_,a_,l_,c_,u_,h_,d_,f_,p_,m_,g_,x_,y_,__,v_,b_,M_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,ye,Ka,Pu,fb,Yg,pb,ef,Ft,pr,Cu,gb,f0,$g,Mb,Sb,p0,m0,wb,Tb,Eb,bo,Ob,g0,x0,y0,_0,v0,b0,Zg,Jg,Kg,Qg,jg,nf,rf,sf,jd,vo,EM,AM,n0,PM,Iu,OM,kM,HM,GM,XM,$M,af,lf,nS,oS,aS,lS,cS,h0,Za,tf,pS,mS,cf,uf,gS,M0,_S,fr,Du,hf=Gr(()=>{Qd();Qd();Ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uy=`#ifdef USE_ALPHAHASH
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
#endif`,Fy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,By=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zy=`#ifdef USE_AOMAP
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
#endif`,Hy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vy=`#ifdef USE_BATCHING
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
#endif`,Gy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yy=`#ifdef USE_IRIDESCENCE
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
#endif`,$y=`#ifdef USE_BUMPMAP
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
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i_=`#define PI 3.141592653589793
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
} // validated`,r_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",u_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v_=`#ifdef USE_GRADIENTMAP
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
}`,b_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ANISOTROPY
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
#endif`,E_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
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
#endif`,P_=`uniform sampler2D dfgLUT;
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
}`,L_=`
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y_=`#if defined( USE_MORPHCOLORS )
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
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`#ifdef USE_MORPHTARGETS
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
#endif`,J_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nv=`#ifdef USE_NORMALMAP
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
#endif`,iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nv=`uniform sampler2D t2D;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform float backgroundBlurriness;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,zv=`#if DEPTH_PACKING == 3200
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
}`,Hv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`uniform float scale;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,$v=`uniform vec3 diffuse;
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
}`,Zv=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,Qv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,tb=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,nb=`#define PHONG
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
}`,ib=`#define STANDARD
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
}`,rb=`#define STANDARD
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
}`,sb=`#define TOON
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
}`,ob=`#define TOON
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
}`,ab=`uniform float size;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,ub=`uniform vec3 color;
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
}`,hb=`uniform float rotation;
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
}`,db=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Ny,alphahash_pars_fragment:Uy,alphamap_fragment:Fy,alphamap_pars_fragment:Oy,alphatest_fragment:By,alphatest_pars_fragment:ky,aomap_fragment:zy,aomap_pars_fragment:Hy,batching_pars_vertex:Vy,batching_vertex:Gy,begin_vertex:Wy,beginnormal_vertex:Xy,bsdfs:qy,iridescence_fragment:Yy,bumpmap_pars_fragment:$y,clipping_planes_fragment:Zy,clipping_planes_pars_fragment:Jy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:Qy,color_fragment:jy,color_pars_fragment:t_,color_pars_vertex:e_,color_vertex:n_,common:i_,defaultnormal_vertex:r_,displacementmap_pars_vertex:s_,displacementmap_vertex:o_,emissivemap_fragment:a_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:u_,envmap_fragment:h_,envmap_common_pars_fragment:d_,envmap_pars_fragment:f_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:x_,fog_fragment:y_,fog_pars_fragment:__,gradientmap_pars_fragment:v_,lightmap_pars_fragment:b_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:S_,lights_pars_begin:w_,lights_toon_fragment:E_,lights_toon_pars_fragment:A_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:I_,lights_physical_pars_fragment:P_,lights_fragment_begin:L_,lights_fragment_maps:D_,lights_fragment_end:N_,lightprobes_pars_fragment:U_,logdepthbuf_fragment:F_,logdepthbuf_pars_fragment:O_,logdepthbuf_pars_vertex:B_,logdepthbuf_vertex:k_,map_fragment:z_,map_pars_fragment:H_,map_particle_fragment:V_,map_particle_pars_fragment:G_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:X_,morphinstance_vertex:q_,morphcolor_vertex:Y_,morphnormal_vertex:$_,morphtarget_pars_vertex:Z_,morphtarget_vertex:J_,normal_fragment_begin:K_,normal_fragment_maps:Q_,normal_pars_fragment:j_,normal_pars_vertex:tv,normal_vertex:ev,normalmap_pars_fragment:nv,clearcoat_normal_fragment_begin:iv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:sv,iridescence_pars_fragment:ov,opaque_fragment:av,packing:lv,premultiplied_alpha_fragment:cv,project_vertex:uv,dithering_fragment:hv,dithering_pars_fragment:dv,roughnessmap_fragment:fv,roughnessmap_pars_fragment:pv,shadowmap_pars_fragment:mv,shadowmap_pars_vertex:gv,shadowmap_vertex:xv,shadowmask_pars_fragment:yv,skinbase_vertex:_v,skinning_pars_vertex:vv,skinning_vertex:bv,skinnormal_vertex:Mv,specularmap_fragment:Sv,specularmap_pars_fragment:wv,tonemapping_fragment:Tv,tonemapping_pars_fragment:Ev,transmission_fragment:Av,transmission_pars_fragment:Rv,uv_pars_fragment:Cv,uv_pars_vertex:Iv,uv_vertex:Pv,worldpos_vertex:Lv,background_vert:Dv,background_frag:Nv,backgroundCube_vert:Uv,backgroundCube_frag:Fv,cube_vert:Ov,cube_frag:Bv,depth_vert:kv,depth_frag:zv,distance_vert:Hv,distance_frag:Vv,equirect_vert:Gv,equirect_frag:Wv,linedashed_vert:Xv,linedashed_frag:qv,meshbasic_vert:Yv,meshbasic_frag:$v,meshlambert_vert:Zv,meshlambert_frag:Jv,meshmatcap_vert:Kv,meshmatcap_frag:Qv,meshnormal_vert:jv,meshnormal_frag:tb,meshphong_vert:eb,meshphong_frag:nb,meshphysical_vert:ib,meshphysical_frag:rb,meshtoon_vert:sb,meshtoon_frag:ob,points_vert:ab,points_frag:lb,shadow_vert:cb,shadow_frag:ub,sprite_vert:hb,sprite_frag:db},Ka=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kr(5,5,5),s=new cr({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ms});s.uniforms.tEquirect.value=e;let o=new ln(r,s),l=e.minFilter;return e.minFilter===ws&&(e.minFilter=$n),new go(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Pu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new go(1,10,null),this._boxMesh=new ln(new Kr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Nr||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};fb=256,Yg=256,pb=512,ef=class{constructor(t){this._cubeMapGenerator=new Pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ru(6/s),16),fb),l=Math.min(2*o,Yg),c=2/l,u=2/o,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lu(o,!1,!1),n.texture.minFilter=$n);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mb());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(g.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Nr||t.mapping===es?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ru(r),Yg),pb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},pr={basic:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Hn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Hn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Hn([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Hn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Hn([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Hn([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Hn([Ft.common,Ft.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Hn([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};pr.physical={uniforms:Hn([pr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};Cu={r:0,b:0,g:0},gb=new ke,f0=new he;f0.set(-1,0,0,0,1,0,0,0,1);$g=256,Mb=3,Sb=20,p0=256,m0=16,wb=3,Tb=new nt,Eb=new ie,bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=Tb}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,f=c.autoClearColor,x=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(Eb));let m=new go(n,r,p);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=x,c.autoClearStencil=_,t.background=T,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($g,Ru(t))}_fromTexture(t,e){t.mapping===Nr||t.mapping===es?this._setSize(t.image.length===0?$g:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lu(t,!1,!1),n=Math.log2(t)-Mb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ab(),this._integrationMaterial=Rb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/m0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-wb)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(p0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};Ob={[Sd]:"LINEAR_TONE_MAPPING",[wd]:"REINHARD_TONE_MAPPING",[Td]:"CINEON_TONE_MAPPING",[Ba]:"ACES_FILMIC_TONE_MAPPING",[Ad]:"AGX_TONE_MAPPING",[Rd]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};g0=new kn,x0=new Lr(1,1),y0=new Ea(1),_0=new ga,v0=new wc,b0=new wa,Zg=[],Jg=[],Kg=new Float32Array(16),Qg=new Float32Array(9),jg=new Float32Array(4);nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rM(e.type)}},rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wM(e.type)}},sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);TM(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};EM=37297,AM=0;n0=new he;PM={[Sd]:"Linear",[wd]:"Reinhard",[Td]:"Cineon",[Ba]:"ACESFilmic",[Ad]:"AgX",[Rd]:"Neutral",[Ed]:"Custom"};Iu=new nt;OM=/^[ \t]*#include +<([\w\d./]+)>/gm;kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;HM={[bs]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};GM={[es]:"ENVMAP_MODE_REFRACTION"};XM={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[Tg]:"ENVMAP_BLENDING_MIX",[Eg]:"ENVMAP_BLENDING_ADD"};$M=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lf(t),e.set(t,n)),n}},lf=class{constructor(t){this.id=$M++,this.code=t,this.usedTimes=0}};nS=0;oS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aS=`uniform sampler2D shadow_pass;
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
}`,lS=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],cS=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],h0=new ke,Za=new nt,tf=new nt;pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cr({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uf=class extends rr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,p=null,g=null,f=null,x=null,_=null,T=typeof XRWebGLBinding<"u",m=new cf,y={},E=e.getContextAttributes(),L=null,A=null,P=[],C=[],h=new fe,R=null,G=null,U=new Bn;U.viewport=new Ve;let V=new Bn;V.viewport=new Ve;let Z=[U,V],v=new Hc,X=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ot=P[at];return ot===void 0&&(ot=new ho,P[at]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(at){let ot=P[at];return ot===void 0&&(ot=new ho,P[at]=ot),ot.getGripSpace()},this.getHand=function(at){let ot=P[at];return ot===void 0&&(ot=new ho,P[at]=ot),ot.getHandSpace()};function J(at){let ot=C.indexOf(at.inputSource);if(ot===-1)return;let zt=P[ot];zt!==void 0&&(zt.update(at.inputSource,at.frame,u||o),zt.dispatchEvent({type:at.type,data:at.inputSource}))}function $(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",j);for(let at=0;at<P.length;at++){let ot=C[at];ot!==null&&(C[at]=null,P[at].disconnect(ot))}X=null,et=null,m.reset();for(let at in y)delete y[at];if(t.setRenderTarget(L),x=null,f=null,g=null,r=null,A=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),G!==null){let at=G.camera;at.fov=G.fov,at.zoom=G.zoom,at.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){s=at,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){l=at,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(at){u=at},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(at){if(r=at,r!==null){if(L=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",$),r.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Yt=null,Dt=null;E.depth&&(Dt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=E.stencil?dr:ir,Yt=E.stencil?Ts:ki);let ae={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(ae),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new si(f.textureWidth,f.textureHeight,{format:Hi,type:Kn,depthTexture:new Lr(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let zt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new si(x.framebufferWidth,x.framebufferHeight,{format:Hi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),jt.setContext(r),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(at){for(let ot=0;ot<at.removed.length;ot++){let zt=at.removed[ot],Yt=C.indexOf(zt);Yt>=0&&(C[Yt]=null,P[Yt].disconnect(zt))}for(let ot=0;ot<at.added.length;ot++){let zt=at.added[ot],Yt=C.indexOf(zt);if(Yt===-1){for(let ae=0;ae<P.length;ae++)if(ae>=C.length){C.push(zt),Yt=ae;break}else if(C[ae]===null){C[ae]=zt,Yt=ae;break}if(Yt===-1)break}let Dt=P[Yt];Dt&&Dt.connect(zt)}}function K(at,ot){ot===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ot.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(r===null)return;let ot=at.near,zt=at.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(zt=m.depthFar)),v.near=V.near=U.near=ot,v.far=V.far=U.far=zt,(X!==v.near||et!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),X=v.near,et=v.far),v.layers.mask=at.layers.mask|6,U.layers.mask=v.layers.mask&-5,V.layers.mask=v.layers.mask&-3;let Yt=at.parent,Dt=v.cameras;K(v,Yt);for(let ae=0;ae<Dt.length;ae++)K(Dt[ae],Yt);v.projectionMatrix.copy(U.projectionMatrix),v.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&at.isPerspectiveCamera&&(G={camera:at,fov:at.fov,zoom:at.zoom}),ct(at,v,Yt)};function ct(at,ot,zt){zt===null?at.matrix.copy(ot.matrixWorld):(at.matrix.copy(zt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ot.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ot.projectionMatrix),at.projectionMatrixInverse.copy(ot.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=bc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(v)},this.getCameraTexture=function(at){return y[at]};let vt=null;function Pt(at,ot){if(p=ot.getViewerPose(u||o),_=ot,p!==null){let zt=p.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let Yt=!1;zt.length!==v.cameras.length&&(v.cameras.length=0,Yt=!0);for(let _t=0;_t<zt.length;_t++){let Ie=zt[_t],ge=null;if(x!==null)ge=x.getViewport(Ie);else{let cn=g.getViewSubImage(f,Ie);ge=cn.viewport,_t===0&&(t.setRenderTargetTextures(A,cn.colorTexture,cn.depthStencilTexture),t.setRenderTarget(A))}let de=Z[_t];de===void 0&&(de=new Bn,de.layers.enable(_t),de.viewport=new Ve,Z[_t]=de),de.matrix.fromArray(Ie.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Ie.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ge.x,ge.y,ge.width,ge.height),_t===0&&(v.matrix.copy(de.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Yt===!0&&v.cameras.push(de)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let _t=g.getDepthInformation(zt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let _t=0;_t<zt.length;_t++){let Ie=zt[_t].camera;if(Ie){let ge=y[Ie];ge||(ge=new Aa,y[Ie]=ge);let de=g.getCameraImage(Ie);ge.sourceTexture=de}}}}for(let zt=0;zt<P.length;zt++){let Yt=C[zt],Dt=P[zt];Yt!==null&&Dt!==void 0&&Dt.update(Yt,ot,u||o)}vt&&vt(at,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),_=null}let jt=new d0;jt.setAnimationLoop(Pt),this.setAnimationLoop=function(at){vt=at},this.dispose=function(){}}},gS=new ke,M0=new he;M0.set(-1,0,0,0,1,0,0,0,1);_S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fr=null;Du=class{constructor(t={}){let{canvas:e=Og(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:x=Kn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let T=x,m=new Set([Kc,Jc,Zc]),y=new Set([Kn,ki,_o,Ts,qc,Yc]),E=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,h=[],R=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,V=!1,Z=null,v=null,X=null,et=null;this._outputColorSpace=Cn;let J=0,$=0,j=null,K=-1,ct=null,vt=new Ve,Pt=new Ve,jt=null,at=new ie(0),ot=0,zt=e.width,Yt=e.height,Dt=1,ae=null,Ke=null,_t=new Ve(0,0,zt,Yt),Ie=new Ve(0,0,zt,Yt),ge=!1,de=new Jr,cn=new Ac,Ge=!1,Mn=!1,Oe=new ke,Qn=new nt,hn=new Ve,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function Sn(){return j===null?Dt:1}let k=n;function wn(S,F){return e.getContext(S,F)}let Re,Pe,Et,Qe,Jt,re,I,b,W,ut,ht,Mt,At,st,lt,Tt,Nt,N,rt,ft,St,Ct,Lt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",It,!1),k===null){let F="webgl2";if(k=wn(F,S),k===null)throw wn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(S){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ne("WebGLRenderer: "+S.message),S}function Ot(){Re=new Pb(k),Re.init(),St=new fS(k,Re),Pe=new vb(k,Re,t,St),Et=new hS(k,Re),Pe.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),v=k.createFramebuffer(),X=k.createFramebuffer(),et=k.createFramebuffer(),Qe=new Nb(k),Jt=new KM,re=new dS(k,Re,Et,Jt,Pe,St,Qe),I=new Ib(U),b=new Dy(k),Ct=new yb(k,b),W=new Lb(k,b,Qe,Ct),ut=new Fb(k,W,b,Ct,Qe),N=new Ub(k,Pe,re),lt=new bb(Jt),ht=new JM(U,I,Re,Pe,Ct,lt),Mt=new xS(U,Jt),At=new jM,st=new sS(Re),Nt=new xb(U,I,Et,ut,_,c),Tt=new uS(U,ut,Pe),Lt=new yS(k,Qe,Pe,Et),rt=new _b(k,Re,Qe),ft=new Db(k,Re,Qe),Qe.programs=ht.programs,U.capabilities=Pe,U.extensions=Re,U.properties=Jt,U.renderLists=At,U.shadowMap=Tt,U.state=Et,U.info=Qe}T!==Kn&&(G=new Bb(T,e.width,e.height,l,r,s));let gt=new uf(U,k);this.xr=gt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(S){S===void 0||S===Dt||(Dt=S,this.setSize(zt,Yt,!1))},this.getSize=function(S){return S.set(zt,Yt)},this.setSize=function(S,F,Q=!0){if(gt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=S,Yt=F,e.width=Math.floor(S*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=S+"px",e.style.height=F+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(zt*Dt,Yt*Dt).floor()},this.setDrawingBufferSize=function(S,F,Q){zt=S,Yt=F,Dt=Q,e.width=Math.floor(S*Q),e.height=Math.floor(F*Q),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(T===Kn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,F,Q,z){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,F,Q,z),Et.viewport(vt.copy(_t).multiplyScalar(Sn()).round())},this.getScissor=function(S){return S.copy(Ie)},this.setScissor=function(S,F,Q,z){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,F,Q,z),Et.scissor(Pt.copy(Ie).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(S){Et.setScissorTest(ge=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){Ke=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Q=!0){let z=0;if(S){let q=!1;if(j!==null){let bt=j.texture.format;q=m.has(bt)}if(q){let bt=j.texture.type,Ht=y.has(bt),Rt=Nt.getClearColor(),Ut=Nt.getClearAlpha(),$t=Rt.r,ee=Rt.g,ve=Rt.b;Ht?(E[0]=$t,E[1]=ee,E[2]=ve,E[3]=Ut,k.clearBufferuiv(k.COLOR,0,E)):(L[0]=$t,L[1]=ee,L[2]=ve,L[3]=Ut,k.clearBufferiv(k.COLOR,0,L))}else z|=k.COLOR_BUFFER_BIT}F&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),G!==null&&G.dispose(),Nt.dispose(),At.dispose(),st.dispose(),re.dispose(),Jt.dispose(),I.dispose(),ut.dispose(),W.dispose(),Ct.dispose(),Lt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Rs),gt.removeEventListener("sessionend",Eo),vi.stop()};function te(S){S.preventDefault(),Hd("WebGLRenderer: Context Lost."),V=!0}function Vt(){Hd("WebGLRenderer: Context Restored."),V=!1;let S=Qe.autoReset,F=Tt.enabled,Q=Tt.autoUpdate,z=Tt.needsUpdate,q=Tt.type;Ot(),Qe.autoReset=S,Tt.enabled=F,Tt.autoUpdate=Q,Tt.needsUpdate=z,Tt.type=q}function It(S){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function oe(S){let F=S.target;F.removeEventListener("dispose",oe),Ue(F)}function Ue(S){un(S),Jt.remove(S)}function un(S){let F=Jt.get(S).programs;F!==void 0&&(F.forEach(function(Q){ht.releaseProgram(Q)}),(S.isShaderMaterial||S.isNodeMaterial)&&ht.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Q,z,q,bt){F===null&&(F=Vn);let Ht=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=ss(S,F,Q,z,q);Et.setMaterial(z,Ht);let Ut=Q.index,$t=1;if(z.wireframe===!0){if(Ut=W.getWireframeAttribute(Q),Ut===void 0)return;$t=2}let ee=Q.drawRange,ve=Q.attributes.position,qt=ee.start*$t,Kt=(ee.start+ee.count)*$t;bt!==null&&(qt=Math.max(qt,bt.start*$t),Kt=Math.min(Kt,(bt.start+bt.count)*$t)),Ut!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,Ut.count)):ve!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,ve.count));let We=Kt-qt;if(We<0||We===1/0)return;Ct.setup(q,z,Rt,Q,Ut);let Ce,xe=rt;if(Ut!==null&&(Ce=b.get(Ut),xe=ft,xe.setIndex(Ce)),q.isMesh)z.wireframe===!0?(Et.setLineWidth(z.wireframeLinewidth*Sn()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(q.isLine){let mn=z.linewidth;mn===void 0&&(mn=1),Et.setLineWidth(mn*Sn()),q.isLineSegments?xe.setMode(k.LINES):q.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else q.isPoints?xe.setMode(k.POINTS):q.isSprite&&xe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mn=q._multiDrawStarts,Gt=q._multiDrawCounts,sn=q._multiDrawCount,pe=Ut?b.get(Ut).bytesPerElement:1,ci=Jt.get(z).currentProgram.getUniforms();for(let Ze=0;Ze<sn;Ze++)ci.setValue(k,"_gl_DrawID",Ze),xe.render(mn[Ze]/pe,Gt[Ze])}else if(q.isInstancedMesh)xe.renderInstances(qt,We,q.count);else if(Q.isInstancedBufferGeometry){let mn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Gt=Math.min(Q.instanceCount,mn);xe.renderInstances(qt,We,Gt)}else xe.render(qt,We)};function Gi(S,F,Q,z){Z!==null&&S.isNodeMaterial&&Z.setObject(z,S),Ge===!0&&lt.setState(S,Q,!1),S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=Pn,S.needsUpdate=!0,Ln(S,F,z),S.side=ur,S.needsUpdate=!0,Ln(S,F,z),S.side=ai):Ln(S,F,z)}this.compile=function(S,F,Q=null){Q===null&&(Q=S),Z!==null&&Z.renderStart(S,F,Q),C=st.get(Q),C.init(F),R.push(C),Q.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),S!==Q&&S.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),C.setupLights(),Z!==null&&Z.updateLights(C.state.lightsArray),Mn=this.localClippingEnabled,Ge=lt.init(this.clippingPlanes,Mn),Ge===!0&&lt.setGlobalState(this.clippingPlanes,F),Z!==null&&Tt.render(C.state.shadowsArray,Q,F);let z=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ht=0;Ht<bt.length;Ht++){let Rt=bt[Ht];Gi(Rt,Q,F,q),z.add(Rt)}else Gi(bt,Q,F,q),z.add(bt)}),C=R.pop(),Z!==null&&Z.renderEnd(),z},this.compileAsync=function(S,F,Q=null){let z=this.compile(S,F,Q);return new Promise(q=>{function bt(){if(z.forEach(function(Ht){let Ut=Jt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&z.delete(Ht)}),z.size===0){q(S);return}setTimeout(bt,10)}Re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let _i=null;function Wi(S){_i&&_i(S)}function Rs(){vi.stop()}function Eo(){vi.start()}let vi=new d0;vi.setAnimationLoop(Wi),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(S){_i=S,gt.setAnimationLoop(S),S===null?vi.stop():vi.start()},gt.addEventListener("sessionstart",Rs),gt.addEventListener("sessionend",Eo),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(S,F);let Q=gt.enabled===!0&&gt.isPresenting===!0,z=G!==null&&(j===null||Q)&&G.begin(U,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,F,j),C=st.get(S,R.length),C.init(F),C.state.textureUnits=re.getTextureUnits(),R.push(C),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?cn.setFromArrayCamera(F):de.setFromProjectionMatrix(Oe,xi,F.reversedDepth),Mn=this.localClippingEnabled,Ge=lt.init(this.clippingPlanes,Mn),P=At.get(S,h.length),P.init(),h.push(P),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ht=U.xr.getDepthSensingMesh();Ht!==null&&Ur(Ht,F,-1/0,U.sortObjects)}Ur(S,F,0,U.sortObjects),P.finish(),Z!==null&&Z.updateLights(C.state.lightsArray),U.sortObjects===!0&&P.sort(ae,Ke),Gn=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Gn&&Nt.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&lt.beginShadows();let q=C.state.shadowsArray;if(Tt.render(q,S,F),Ge===!0&&lt.endShadows(),(z&&G.hasRenderPass())===!1){let Ht=P.opaque,Rt=P.transmissive;if(C.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Rt.length>0)for(let $t=0,ee=Ut.length;$t<ee;$t++){let ve=Ut[$t];rn(Ht,Rt,S,ve)}Gn&&Nt.render(S);for(let $t=0,ee=Ut.length;$t<ee;$t++){let ve=Ut[$t];Cs(P,S,ve,ve.viewport)}}else Rt.length>0&&rn(Ht,Rt,S,F),Gn&&Nt.render(S),Cs(P,S,F)}j!==null&&$===0&&(re.updateMultisampleRenderTarget(j),re.updateRenderTargetMipmap(j)),z&&G.end(U),S.isScene===!0&&S.onAfterRender(U,S,F),Ct.resetDefaultState(),K=-1,ct=null,R.pop(),R.length>0?(C=R[R.length-1],re.setTextureUnits(C.state.textureUnits),Ge===!0&&lt.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,Z!==null&&Z.renderEnd()};function Ur(S,F,Q,z){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){let Ht=F.isArrayCamera?cn:de;if(!S.frustumCulled||S.intersectsFrustum(Ht)){z&&hn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let Rt=ut.update(S),Ut=S.material;Ut.visible&&P.push(S,Rt,Ut,Q,hn.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Ht=F.isArrayCamera?cn:de;if(!S.frustumCulled||S.intersectsFrustum(Ht)){let Rt=ut.update(S),Ut=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),hn.copy(S.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),hn.copy(Rt.boundingSphere.center)),hn.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ut)){let $t=Rt.groups;for(let ee=0,ve=$t.length;ee<ve;ee++){let qt=$t[ee],Kt=Ut[qt.materialIndex];Kt&&Kt.visible&&P.push(S,Rt,Kt,Q,hn.z,qt,F)}}else Ut.visible&&P.push(S,Rt,Ut,Q,hn.z,null,F)}}}let bt=S.children;for(let Ht=0,Rt=bt.length;Ht<Rt;Ht++)Ur(bt[Ht],F,Q,z)}function Cs(S,F,Q,z){let{opaque:q,transmissive:bt,transparent:Ht}=S;C.setupLightsView(Q),Ge===!0&&lt.setGlobalState(U.clippingPlanes,Q),z&&Et.viewport(vt.copy(z)),q.length>0&&is(q,F,Q),bt.length>0&&is(bt,F,Q),Ht.length>0&&is(Ht,F,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function rn(S,F,Q,z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[z.id]===void 0){let qt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[z.id]=new si(1,1,{generateMipmaps:!0,type:qt?zi:Kn,minFilter:ws,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=C.state.transmissionRenderTarget[z.id],Ht=z.viewport||vt;bt.setSize(Ht.z*U.transmissionResolutionScale,Ht.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(at),ot=U.getClearAlpha(),ot<1&&U.setClearColor(16777215,.5),U.clear(),Gn&&Nt.render(Q);let ee=U.toneMapping;U.toneMapping=hr;let ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),C.setupLightsView(z),Ge===!0&&lt.setGlobalState(U.clippingPlanes,z),is(S,Q,z),re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Kt=0,We=F.length;Kt<We;Kt++){let Ce=F[Kt],{object:xe,geometry:mn,material:Gt,group:sn}=Ce;if(Gt.side===ai&&xe.layers.test(z.layers)){let pe=Gt.side;Gt.side=Pn,Gt.needsUpdate=!0,tl(xe,Q,z,mn,Gt,sn),Gt.side=pe,Gt.needsUpdate=!0,qt=!0}}qt===!0&&(re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt))}U.setRenderTarget(Rt,Ut,$t),U.setClearColor(at,ot),ve!==void 0&&(z.viewport=ve),U.toneMapping=ee}function is(S,F,Q){let z=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=S.length;q<bt;q++){let Ht=S[q],{object:Rt,geometry:Ut,group:$t}=Ht,ee=Ht.material;ee.allowOverride===!0&&z!==null&&(ee=z),Rt.layers.test(Q.layers)&&tl(Rt,F,Q,Ut,ee,$t)}}function tl(S,F,Q,z,q,bt){Z!==null&&q.isNodeMaterial&&Z.setObject(S,q),S.onBeforeRender(U,F,Q,z,q,bt),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(U,F,Q,z,S,bt),q.transparent===!0&&q.side===ai&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,U.renderBufferDirect(Q,F,z,q,S,bt),q.side=ur,q.needsUpdate=!0,U.renderBufferDirect(Q,F,z,q,S,bt),q.side=ai):U.renderBufferDirect(Q,F,z,q,S,bt),S.onAfterRender(U,F,Q,z,q,bt)}function Tn(S){let F=0;for(let Q of S)Q.texture!==null&&F++;return F}function Ln(S,F,Q){F.isScene!==!0&&(F=Vn);let z=Jt.get(S),q=C.state.lights,bt=C.state.shadowsArray,Ht=q.state.version,Rt=ht.getParameters(S,q.state,bt,F,Q,C.state.lightProbeGridArray),Ut=ht.getProgramCacheKey(Rt),$t=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let ee=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=I.get(S.envMap||z.environment,ee),z.envMapRotation=z.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",oe),$t=new Map,z.programs=$t,z.programVariants=new Map);let ve=$t.get(Ut);if(ve!==void 0){if(z.currentProgram===ve&&z.lightsStateVersion===Ht)return rs(S,Rt),ve}else Rt.uniforms=ht.getUniforms(S),Z!==null&&S.isNodeMaterial&&Z.build(S,Q,Rt),S.onBeforeCompile(Rt,U),ve=ht.acquireProgram(Rt,Ut),$t.set(Ut,ve),z.uniforms=Rt.uniforms;let qt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qt.clippingPlanes=lt.uniform),rs(S,Rt),z.needsLights=Fr(S),z.lightsStateVersion=Ht,z.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),z.numLightProbeGrids=Tn(C.state.lightProbeGridArray),z.currentProgram=ve,z.uniformsList=null,ve}function bi(S,F,Q,z,q){let bt=Jt.get(S),Ht=bt.currentProgram.id+","+z+","+q,Rt=bt.programVariants.get(Ht);return Rt===void 0?(Rt=Ln(S,F,Q),bt.programVariants.set(Ht,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=z,bt.toneMapping=q),Rt}function Is(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=vo.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function rs(S,F){let Q=Jt.get(S);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function ss(S,F,Q,z,q){F.isScene!==!0&&(F=Vn),re.resetTextureUnits();let bt=F.fog,Ht=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Rt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Se.workingColorSpace,Ut=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,$t=I.get(z.envMap||Ht,Ut),ee=z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ve=!!Q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),qt=!!Q.morphAttributes.position,Kt=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,Ce=hr;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let xe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mn=xe!==void 0?xe.length:0,Gt=Jt.get(z),sn=C.state.lights;if(Ge===!0&&(Mn===!0||S!==ct)){let Be=S===ct&&z.id===K;lt.setState(z,S,Be)}let pe=!1,ci=!1;z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==sn.state.version||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==$t||z.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==lt.numPlanes||Gt.numIntersection!==lt.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==ve||Gt.morphTargets!==qt||Gt.morphNormals!==Kt||Gt.morphColors!==We||Gt.morphTargetsCount!==mn||Gt.numLightProbeGrids!==Tn(C.state.lightProbeGridArray)?pe=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==Ce)&&(ci=!0):(pe=!0,Gt.__version=z.version);let Ze=Gt.currentProgram;(pe===!0||ci===!0)&&(Ze=ci===!0?bi(z,F,q,Rt,Ce):Ln(z,F,q),Z&&z.isNodeMaterial&&Z.onUpdateProgram(z,Ze,Gt));let Le=!1,ui=!1,Dn=!1,be=Ze.getUniforms(),ze=Gt.uniforms;if(Et.useProgram(Ze.program)&&(Le=!0,ui=!0,Dn=!0),z.id!==K&&(K=z.id,ui=!0),Le||ct!==S){Et.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",S.projectionMatrix),be.setValue(k,"viewMatrix",S.matrixWorldInverse);let He=be.map.cameraPosition;He!==void 0&&He.setValue(k,Qn.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&be.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),ct!==S&&(ct=S,ui=!0,Dn=!0)}if(Gt.needsLights&&(sn.state.sunShadowMap.length>0&&be.setValue(k,"sunShadowMap",sn.state.sunShadowMap,re),sn.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",sn.state.directionalShadowMap,re),sn.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",sn.state.spotShadowMap,re),sn.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",sn.state.pointShadowMap,re)),q.isSkinnedMesh){be.setOptional(k,q,"bindMatrix"),be.setOptional(k,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),be.setValue(k,"boneTexture",Be.boneTexture,re))}q.isBatchedMesh&&(be.setOptional(k,q,"batchingTexture"),be.setValue(k,"batchingTexture",q._matricesTexture,re),be.setOptional(k,q,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",q._indirectTexture,re),be.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",q._colorsTexture,re));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&N.update(q,Q,Ze),(ui||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,be.setValue(k,"receiveShadow",q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=vS()),ui){if(be.setValue(k,"toneMappingExposure",U.toneMappingExposure),Gt.needsLights&&Ao(ze,Dn),bt&&z.fog===!0&&Mt.refreshFogUniforms(ze,bt),Mt.refreshMaterialUniforms(ze,z,Dt,Yt,C.state.transmissionRenderTarget[S.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=A,He=0;for(let jn of C.state.lightProbeGridArray)jn.texture!==null&&(Be.textures[He]=jn.texture,Be.min[He]=jn.boundingBox.min,Be.max[He]=jn.boundingBox.max,Be.resolution[He]=jn.resolution,Be.intensity[He]=jn.intensity,He++);for(let jn in Be)Be[jn].length=He;ze.probesSH.value=Be.textures,ze.probesMin.value=Be.min,ze.probesMax.value=Be.max,ze.probesResolution.value=Be.resolution,ze.probesIntensity.value=Be.intensity}vo.upload(k,Is(Gt),ze,re)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vo.upload(k,Is(Gt),ze,re),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&be.setValue(k,"center",q.center),be.setValue(k,"modelViewMatrix",q.modelViewMatrix),be.setValue(k,"normalMatrix",q.normalMatrix),be.setValue(k,"modelMatrix",q.matrixWorld),z.uniformsGroups!==void 0){let Be=z.uniformsGroups;for(let He=0,jn=Be.length;He<jn;He++){let En=Be[He];Lt.update(En,Ze),Lt.bind(En,Ze)}}return Ze}function Ao(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Fr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,F,Q){let z=Jt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Jt.get(S.texture).__webglTexture=F,Jt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Q=Jt.get(S);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Q=0){j=S,J=F,$=Q;let z=null,q=!1,bt=!1;if(S){let Rt=Jt.get(S);if(Rt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(S.viewport),Pt.copy(S.scissor),jt=S.scissorTest,Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(jt),K=-1;return}else if(Rt.__webglFramebuffer===void 0)re.setupRenderTarget(S);else if(Rt.__hasExternalTextures)re.rebindTextures(S,Jt.get(S.texture).__webglTexture,Jt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ee=S.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&Jt.has(ee)&&(S.width!==ee.image.width||S.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(S)}}let Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(bt=!0);let $t=Jt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[F])?z=$t[F][Q]:z=$t[F],q=!0):S.samples>0&&re.useMultisampledRTT(S)===!1?z=Jt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[Q]:z=$t,vt.copy(S.viewport),Pt.copy(S.scissor),jt=S.scissorTest}else vt.copy(_t).multiplyScalar(Dt).round(),Pt.copy(Ie).multiplyScalar(Dt).round(),jt=ge;if(Q!==0&&(z=v),Et.bindFramebuffer(k.FRAMEBUFFER,z)&&Et.drawBuffers(S,z),Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(jt),q){let Rt=Jt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,Q)}else if(bt){let Rt=F;for(let Ut=0;Ut<S.textures.length;Ut++){let $t=Jt.get(S.textures[Ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,Q,Rt)}}else if(S!==null&&Q!==0){let Rt=Jt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,Q)}K=-1};function Ro(S){let F=Jt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Pe.textureFormatReadable(S.format),F.__typeReadable=Pe.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Q,z,q,bt,Ht,Rt=0){if(!(S&&S.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Jt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);try{let ee=S.textures[Rt],ve=ee.format,qt=ee.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Rt);let Kt=Ro(ee);if(Kt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-z&&Q>=0&&Q<=S.height-q&&k.readPixels(F,Q,z,q,St.convert(ve),St.convert(qt),bt)}finally{Et.bindFramebuffer(k.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,F,Q,z,q,bt,Ht,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Jt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=S.width-z&&Q>=0&&Q<=S.height-q){let $t=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let ee=S.textures[Rt],ve=ee.format,qt=ee.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Rt);let Kt=Ro(ee);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(F,Q,z,q,St.convert(ve),St.convert(qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(k.READ_FRAMEBUFFER,$t);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await kg(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(We),k.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Q=0){let z=Math.pow(2,-Q),q=Math.floor(S.image.width*z),bt=Math.floor(S.image.height*z),Ht=F!==null?F.x:0,Rt=F!==null?F.y:0;re.setTexture2D(S,0),Et.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ht,Rt,q,bt),Et.unbindTexture()},this.copyTextureToTexture=function(S,F,Q=null,z=null,q=0,bt=0){let Ht,Rt,Ut,$t,ee,ve,qt,Kt,We,Ce=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(Q!==null)Ht=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,ee=Q.min.y,ve=Q.isBox3?Q.min.z:0;else{let be=Math.pow(2,-q);Ht=Math.floor(S.width*be),Rt=Math.floor(S.height*be),S.isDataArrayTexture?Ut=Ce.depth:S.isData3DTexture?Ut=Math.floor(Ce.depth*be):Ut=1,$t=0,ee=0,ve=0}z!==null?(qt=z.x,Kt=z.y,We=z.z):(qt=0,Kt=0,We=0);let xe=St.convert(F.format),mn=St.convert(F.type),Gt;F.isData3DTexture?(re.setTexture3D(F,0),Gt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(re.setTexture2DArray(F,0),Gt=k.TEXTURE_2D_ARRAY):(re.setTexture2D(F,0),Gt=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let sn=Et.getParameter(k.UNPACK_ROW_LENGTH),pe=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),ci=Et.getParameter(k.UNPACK_SKIP_PIXELS),Ze=Et.getParameter(k.UNPACK_SKIP_ROWS),Le=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),Et.pixelStorei(k.UNPACK_SKIP_ROWS,ee),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let ui=S.isDataArrayTexture||S.isData3DTexture,Dn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let be=Jt.get(S),ze=Jt.get(F),Wn=Jt.get(be.__renderTarget),Be=Jt.get(ze.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<Ut;He++)ui&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(S).__webglTexture,q,ve+He),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,bt,We+He)),k.blitFramebuffer($t,ee,$t+Ht,ee+Rt,qt,Kt,qt+Ht,Kt+Rt,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Jt.has(S)){let be=Jt.get(S),ze=Jt.get(F);Et.bindFramebuffer(k.READ_FRAMEBUFFER,X),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,et);for(let Wn=0;Wn<Ut;Wn++)ui?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.__webglTexture,q,ve+Wn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,q),Dn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.__webglTexture,bt,We+Wn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,bt),q!==0?k.blitFramebuffer($t,ee,$t+Ht,ee+Rt,qt,Kt,qt+Ht,Kt+Rt,k.COLOR_BUFFER_BIT,k.NEAREST):Dn?k.copyTexSubImage3D(Gt,bt,qt,Kt,We+Wn,$t,ee,Ht,Rt):k.copyTexSubImage2D(Gt,bt,qt,Kt,$t,ee,Ht,Rt);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Dn?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Gt,bt,qt,Kt,We,Ht,Rt,Ut,xe,mn,Ce.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,bt,qt,Kt,We,Ce.width,Ce.height,Ut,xe,Ce.data):k.texSubImage3D(Gt,bt,qt,Kt,We,Ht,Rt,Ut,xe,mn,Ce):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ht,Rt,xe,mn,Ce.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ce.width,Ce.height,xe,Ce.data):k.texSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ht,Rt,xe,mn,Ce);Et.pixelStorei(k.UNPACK_ROW_LENGTH,sn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,ci),Et.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,Le),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),Et.unbindTexture()},this.initRenderTarget=function(S){Jt.get(S).__webglFramebuffer===void 0&&re.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?re.setTextureCube(S,0):S.isData3DTexture?re.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?re.setTexture2DArray(S,0):re.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){J=0,$=0,j=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}});function wo(i){return new Ia({color:0,emissive:16777215,emissiveIntensity:i})}var Fu,S0=Gr(()=>{hf();Fu=class extends vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Kr;t.deleteAttribute("uv");let e=new Dr({side:Pn}),n=new Dr,r=new Fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ln(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Sa(t,n,6),l=new zn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new ln(t,wo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new ln(t,wo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new ln(t,wo(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new ln(t,wo(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let f=new ln(t,wo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let x=new ln(t,wo(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function E0(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function df(i){let t=E0(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return Ou[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":/^metro/.test(n)?"metro":null}function MS(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function w0(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":""].join("|")}function SS(i,t){let e=MS(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=E0(i.tex),o=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!s&&!o&&!l),u=!s&&!c&&!o&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:o,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c||!i.n||i.carcSide),decal:c,wallPlaster:u},vColor:r.hex}}function T0(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Qa(i,t,e,n,r,s,o,l,c,u,p){let g=e[0]-t[0],f=e[1]-t[1],x=e[2]-t[2],_=n[0]-t[0],T=n[1]-t[1],m=n[2]-t[2],y=f*m-x*T,E=x*_-g*m,L=g*T-f*_;if(y*r+E*s+L*o<0){let h=e;e=n,n=h}let A=l(t),P=l(e),C=l(n);i.pos.push(t[0]*$e,t[1]*$e,t[2]*$e,e[0]*$e,e[1]*$e,e[2]*$e,n[0]*$e,n[1]*$e,n[2]*$e),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(A[0],A[1],P[0],P[1],C[0],C[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function wS(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let L=r[1][0]-r[0][0],A=r[1][1]-r[0][1],P=r[1][2]-r[0][2],C=r[2][0]-r[0][0],h=r[2][1]-r[0][1],R=r[2][2]-r[0][2],G=A*R-P*h,U=P*C-L*R,V=L*h-A*C,Z=Math.hypot(G,U,V);Z>1e-6&&(s=G/Z,o=U/Z,l=V/Z)}let c=Math.abs(s),u=Math.abs(o),p=Math.abs(l),g=1/Math.max(.05,e),f=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,x=L=>{if(f){let h=(L[0]-f.o[0])*$e,R=(L[1]-f.o[1])*$e,G=(L[2]-f.o[2])*$e,U=(h*f.ux[0]+R*f.ux[1]+G*f.ux[2])*g,V=(h*f.uy[0]+R*f.uy[1]+G*f.uy[2])*g;return[U,V]}let A=L[0]*$e,P=L[1]*$e,C=L[2]*$e;return p>=c&&p>=u?[A*g,P*g]:c>=u?[P*g,C*g]:[A*g,C*g]},_=1,T=1,m=1;if(i.matSpec.vertexColors&&(To.set(n),t.tag?.part==="front"&&!T0(r)&&!t.hole&&(t.stroke?To.multiplyScalar(.92):t.fine&&t.noEdge&&To.multiplyScalar(.82)),_=To.r,T=To.g,m=To.b),T0(r)){let L=[r[0],r[1],r[2],r[3]],A=[r[5],r[8],r[7],r[6]];for(let P=0;P<4;P++){let C=(P+1)%4;Qa(i,L[P],L[C],A[C],s,o,l,x,_,T,m),Qa(i,L[P],A[C],A[P],s,o,l,x,_,T,m)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let L=r.map(A=>{let P=y[0],C=1/0;for(let h of y){let R=(h[0]-A[0])**2+(h[1]-A[1])**2+(h[2]-A[2])**2;R<C&&(C=R,P=h)}return P});for(let A=0;A<4;A++){let P=(A+1)%4;Qa(i,r[A],r[P],L[P],s,o,l,x,_,T,m),Qa(i,r[A],L[P],L[A],s,o,l,x,_,T,m)}return}let E=r[0];for(let L=1;L<r.length-1;L++)Qa(i,E,r[L],r[L+1],s,o,l,x,_,T,m)}var $e,Ou,To,Bu,A0=Gr(()=>{hf();S0();Vp();cp();$e=.001,Ou={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},metro:{file:"tex/metro.jpg",tileM:.7},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};To=new ie;Bu=class{constructor(t,e){an(this,"renderer");an(this,"threeScene");an(this,"camera");an(this,"pmrem");an(this,"envRT");an(this,"keyLight");an(this,"hemiLight");an(this,"fillLight");an(this,"loader");an(this,"texCache",new Map);an(this,"roughCache",new Map);an(this,"matCache",new Map);an(this,"rootGroup",new Fi);an(this,"wallGroups",new Map);an(this,"stubGroups",new Map);an(this,"builtFor",null);an(this,"lastDark",null);an(this,"lastLights",null);an(this,"lastLevel",-1);an(this,"onTexReady");an(this,"drawCalls",0);this.onTexReady=e;let n=new Du({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=Cn,n.toneMapping=Ba,n.toneMappingExposure=.98,n.shadowMap.enabled=!0,n.shadowMap.type=bs,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new vs;r.background=new ie("#f3efe8"),this.threeScene=r,this.pmrem=new bo(n),this.envRT=this.pmrem.fromScene(new Fu,.04),r.environment=this.envRT.texture,r.environmentIntensity=.44,this.camera=new Bn(40,1,.08,45),this.hemiLight=new Da("#fbf8f2","#d8cfc2",.56),r.add(this.hemiLight),this.keyLight=new mo("#fff7eb",1.04),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.015,this.keyLight.shadow.radius=2.5,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new mo("#e6eef8",.32),this.fillLight.castShadow=!1,r.add(this.fillLight),r.add(this.rootGroup),this.loader=new La}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=df(t);if(n){let s=Ou[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});return o.colorSpace=Cn,o.wrapS=Bi,o.wrapT=Bi,o.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(hh(t)&&typeof document<"u"){let s=ap(t);if(s){let o=new Ta(s);return o.colorSpace=Cn,o.wrapS=Bi,o.wrapT=Bi,o.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=Ou[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});return r.colorSpace=Vi,r.wrapS=Bi,r.wrapT=Bi,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=w0(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?df(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=new Dr({color:new ie(t.color),emissive:new ie(t.color),emissiveIntensity:1.35,roughness:.4,metalness:0,side:ai});return this.matCache.set(e,g),g}let l=t.alpha<.95&&!t.decal&&!t.texKey&&!t.metal,c=t.metal?.24:l?.14:t.wallPlaster?.9:t.flatCoat?.84:t.gloss>0?Math.max(.14,Math.min(.75,.7-t.gloss*.5)):t.texKey?.52:.62,u=t.metal?0:l?.6:t.gloss>.3?t.gloss*.85:s==="marble"?.35:.04,p=new Ca({color:new ie(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o?{roughnessMap:o}:{},roughness:c,metalness:t.metal?.88:0,clearcoat:u,clearcoatRoughness:.16,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?ai:ur,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-1:0,polygonOffsetUnits:t.decal?-1:0});return this.matCache.set(e,p),p}clearSceneMeshes(){(e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()})(this.rootGroup),this.wallGroups.clear(),this.stubGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=(m,y)=>{let E=m.get(y);return E||(E=new Map,m.set(y,E)),E},o=(m,y,E)=>{if(y.hitOnly||y.ao)return;let{spec:L,vColor:A}=SS(y,E);if(L.alpha<=.01)return;let P=w0(L),C=m.get(P);C||(C={pos:[],norm:[],uv:[],col:[],matSpec:L},m.set(P,C));let h=L.texKey?df(L.texKey):null,R=h?Ou[h].tileM:L.texKey?(hh(L.texKey)?.def?.tileW||600)*$e:1;wS(C,y,R,A)};for(let m of t.objs){let y=!!(m.dress&&m.dress.startsWith("led:")),E=m.wi!==void 0?m.wi:m.faces.find(P=>P.tag&&P.tag.wi!==void 0)?.tag?.wi,A=(m.layer===1||m.layer===1.5)&&!m.unitId&&E!==void 0?s(n,E):e;for(let P of m.faces)o(A,P,y)}for(let m of t.trim){let y=s(n,m.wi);for(let E of m.faces)o(y,E,!1)}for(let m of t.segs){if(m.isl)continue;let y=(L,A,P)=>[m.a[0]+m.dir[0]*L+m.n[0]*A,m.a[1]+m.dir[1]*L+m.n[1]*A,P],E=s(r,m.wi);for(let L of Op(m,y))o(E,L,!1)}let l=(m,y,E)=>{for(let L of m.values()){if(L.pos.length===0)continue;let A=new lr;A.setAttribute("position",new In(L.pos,3)),A.setAttribute("normal",new In(L.norm,3)),A.setAttribute("uv",new In(L.uv,2)),L.matSpec.vertexColors&&L.col.length===L.pos.length&&A.setAttribute("color",new In(L.col,3));let P=this.getMaterial(L.matSpec),C=new ln(A,P);C.castShadow=E&&!L.matSpec.decal&&L.matSpec.alpha>=.95&&!L.matSpec.emissive,C.receiveShadow=!L.matSpec.emissive,y.add(C)}};l(e,this.rootGroup,!0);for(let[m,y]of n){let E=new Fi;l(y,E,!1),this.wallGroups.set(m,E),this.rootGroup.add(E)}for(let[m,y]of r){let E=new Fi;E.visible=!1,l(y,E,!1),this.stubGroups.set(m,E),this.rootGroup.add(E)}let[c,u,p,g]=t.bbox,f=(c+p)*.5*$e,x=(u+g)*.5*$e,_=Math.max(2.5,Math.hypot(p-c,g-u)*$e*.72);this.keyLight.position.set(f-_*.65,x-_*.85,3.6),this.keyLight.target.position.set(f,x,.9),this.keyLight.target.updateMatrixWorld();let T=this.keyLight.shadow.camera;T.left=-_,T.right=_,T.top=_,T.bottom=-_,T.near=.5,T.far=16,T.updateProjectionMatrix(),this.fillLight.position.set(f+_*.8,x+_*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1);let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new ie(n.dark?"#1e1d1b":"#f3efe8");let T=g?1+.16*p:1;this.keyLight.intensity=1.04*T,this.hemiLight.intensity=(n.dark?.38:.62)*T,this.threeScene.environmentIntensity=(n.dark?.36:.5)*(g?1+.1*p:1);let m=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=m>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let T of t.segs)if(!T.isl){let m=e.pos[0]-T.a[0],y=e.pos[1]-T.a[1],E=e.pos[2]-T.a[2];m*T.n[0]+y*T.n[1]+E*T.n[2]<=0&&f.add(T.wi)}}for(let[T,m]of this.wallGroups)m.visible=!f.has(T);for(let[T,m]of this.stubGroups)m.visible=f.has(T);let x=this.camera;x.position.set(e.pos[0]*$e,e.pos[1]*$e,e.pos[2]*$e),x.up.set(e.u[0],e.u[1],e.u[2]),x.lookAt((e.pos[0]+e.f[0]*1e3)*$e,(e.pos[1]+e.f[1]*1e3)*$e,(e.pos[2]+e.f[2]*1e3)*$e);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;x.fov=_,x.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?x.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):x.clearViewOffset(),x.updateProjectionMatrix(),this.renderer.render(this.threeScene,x),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function ES(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function N0(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?gh(e)==="freezer"?"Freezer":gh(e)==="fridge"?"Fridge":"Fridge freezer":Pl(e);return`Unit ${na(i,e.id)} \xB7 ${r} ${e.width}${n}`}function U0({on:i,color:t}){return(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function AS({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:g,onCloseUnit:f,panel:x,tools:_,total:T,trade:m=!0,fill:y,finishes:E,grab:L,interior:A,faces:P,seamLabel:C,preview:h,onBlank:R,onJob:G,moveIsland:U,autoBtn:V}){let Z=(0,Y.useRef)(0),v=sa(),X=v.kind==="dark",et=e.legs===!0,J=e.lights===!0,$=Ii(e),[j,K]=(0,Y.useState)([]),ct=(0,Y.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,Y.useRef)(e.lights===!0?1:0),Pt=(0,Y.useRef)(Ii(e)||100);e.lights===!0&&(Pt.current=Ii(e)||Pt.current);let jt=(0,Y.useRef)(()=>{}),at=(0,Y.useRef)({hob:[],open:[]});at.current={hob:j,open:l||[]};let[ot,zt]=(0,Y.useState)(!1),[Yt,Dt]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=()=>{if(!h){zt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ae=(a,M)=>{try{let d=localStorage.getItem(a);return d===null?M:d}catch{return M}},Ke=(a,M)=>{try{localStorage.setItem(a,M)}catch{}},[_t,Ie]=(0,Y.useState)(()=>typeof window<"u"&&window.innerWidth>=pf),[ge,de]=(0,Y.useState)("peek"),[cn,Ge]=(0,Y.useState)(!1),[Mn,Oe]=(0,Y.useState)("colours"),[Qn,hn]=(0,Y.useState)(null),[Vn,Gn]=(0,Y.useState)(()=>yn(Number(ae("millcut-3d-panel-w",String(C0)))||C0,As,4e3)),[Sn,k]=(0,Y.useState)(()=>ae("millcut-3d-panel","1")!=="0"),wn=(0,Y.useRef)(null),Re=(0,Y.useRef)(!1),Pe=(0,Y.useRef)(null),[Et,Qe]=(0,Y.useState)({w:0,h:0}),[Jt,re]=(0,Y.useState)(null),I=(0,Y.useRef)(null),b=_t?Sn:ge!=="peek",W=a=>{let M=typeof a=="function"?a(b):a;_t?(k(M),Ke("millcut-3d-panel",M?"1":"0")):de(M?"half":"peek")},[ut,ht]=(0,Y.useState)("orbit"),[Mt,At]=(0,Y.useState)(!1),[st,lt]=(0,Y.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Tt=a=>{lt(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[Nt,N]=(0,Y.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:Os}catch{return Os}}),rt=a=>{let M=Math.max(0,Math.min(100,Math.round(a)));N(M);try{localStorage.setItem("millcut-shadow-level",String(M))}catch{}},[ft,St]=(0,Y.useState)(()=>Mp()),Ct=(0,Y.useRef)(ft);Ct.current=ft;let Lt=a=>{Ct.current=a,St(a),Sp(a)},[Ot,gt]=(0,Y.useState)(()=>Cp()),te=(0,Y.useRef)(Ot);te.current=Ot,(0,Y.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let D=Ae.current,H=te.current;d.forEach(O=>{let B=El.find(pt=>pt.type===O);if(!B||H.figs.length>=yh)return;let it=D?Rl(D,H.figs,e.ceiling):{x:0,y:0};H={on:!0,figs:[...H.figs,{id:Math.random().toString(36).slice(2,8),type:B.type,x:Math.round(it.x),y:Math.round(it.y),h:B.h}]}}),Vt(H)},M=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(M),window.removeEventListener("millcut-people-drain",a)}},[]);let Vt=a=>{te.current=a,gt(a),_h(a)},It=a=>{let M=te.current;if(a&&!M.figs.length){let d=Ae.current,D=d?Rl(d,[],e.ceiling):{x:0,y:0};Vt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:Ep("man").h}]})}else Vt({...M,on:a})},oe=(0,Y.useRef)(Nt);oe.current=Nt;let Ue=(0,Y.useRef)(st);Ue.current=st&&m;let[un,Gi]=(0,Y.useState)(""),[_i,Wi]=(0,Y.useState)(!1),Rs=(0,Y.useRef)(null),Eo=_t&&!ot&&!h,vi=!!x&&Eo,[Ur,Cs]=(0,Y.useState)(!0),rn=!!x&&!Eo,is=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),tl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(is(a),Math.min(a*.7,a-260))),Tn=!!n&&!x&&ut!=="walk"&&(_t||!b)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(M=>M.id===n))),Ln=(0,Y.useRef)(0),bi=(0,Y.useRef)(1),Is=0,[rs,ss]=(0,Y.useState)(!1),[Ao,Fr]=(0,Y.useState)(null),[Ro,S]=(0,Y.useState)(""),[F,Q]=(0,Y.useState)(""),[z,q]=(0,Y.useState)(null),bt=(0,Y.useRef)(0),Ht=(0,Y.useRef)(!1),Rt=(a,M)=>{if(!G||h)return!1;let d=fs(Si.current,a,M);if(!d||!d.unitId)return!1;let D=e.walls.flatMap(H=>H.units||[]).find(H=>H.id===d.unitId);return!D||!mp(D)?!1:(q({x:a,y:M,id:D.id}),!0)};(0,Y.useLayoutEffect)(()=>{if(!z)return;let a=document.getElementById("unit-menu"),M=Lo.current;if(!a||!M)return;let d=M.clientWidth,D=M.clientHeight,H=M.getBoundingClientRect(),O=8,B=d-8,it=8,pt=D-8;M.querySelectorAll("button, [role=button], select").forEach(yt=>{if(a.contains(yt))return;let Wt=yt.getBoundingClientRect();if(Wt.width<2||Wt.height<2)return;let Xt=Wt.left-H.left,ce=Wt.right-H.left,tt=Wt.top-H.top,dt=Wt.bottom-H.top,wt=(Xt+ce)/2,kt=(tt+dt)/2;wt>d*.62?B=Math.min(B,Xt-6):kt<D*.4?it=Math.max(it,dt+6):kt>D*.6?pt=Math.min(pt,tt-6):wt<d*.3&&(O=Math.max(O,ce+6))}),B-O<170&&(O=8,B=d-8),pt-it<110&&(it=8,pt=D-8);let mt=Math.max(150,Math.min(280,B-O));a.style.width=mt+"px",a.style.maxHeight=Math.max(100,pt-it)+"px";let xt=Math.min(a.scrollHeight,pt-it);a.style.left=Math.round(Math.max(O,Math.min(B-mt,z.x+8)))+"px",a.style.top=Math.round(Math.max(it,Math.min(pt-xt,z.y+8)))+"px"});let Ut=(a,M)=>C?C(a):`Line at ${Math.round(M)} mm`,[$t,ee]=(0,Y.useState)(null),[ve,qt]=(0,Y.useState)(!1),[Kt,We]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),[xe,mn]=(0,Y.useState)("closed"),[Gt,sn]=(0,Y.useState)(""),[pe,ci]=(0,Y.useState)(!1),Ze=(0,Y.useRef)(0),[Le,ui]=(0,Y.useState)(null),[Dn,be]=(0,Y.useState)(!1),[ze,Wn]=(0,Y.useState)([]),[Be,He]=(0,Y.useState)(!1),[jn,En]=(0,Y.useState)(""),[Zt,F0]=(0,Y.useState)({w:360,h:300}),[Co,gf]=(0,Y.useState)(0),el=(0,Y.useRef)(0),nl=(0,Y.useRef)(0),on=typeof window<"u"&&window.innerWidth<600,ti=!_t&&!ot&&!h&&Co>0,il=(a,M)=>ti&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(M,Math.ceil(a*1.2)):M,Ee=(0,Y.useRef)(Zt);Ee.current=Zt;let Io=Zt.w<353?R0+50:R0,xf=Math.max(Io+100,Math.round(Zt.h*(Zt.h<400?.55:.3))),zu=Math.round(Zt.h*(Zt.h<400?.78:.6)),rl=ge==="peek"?Io:ge==="half"?xf:zu,sl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,_n=sl&&Tn,[yf,O0]=(0,Y.useState)(null),Po=!_t&&(!!x||_n||Tn&&Zt.w>Zt.h&&Zt.h<360),_f=_t||Po||ti?0:Io,vf=_t||Po||ti?0:Jt!==null?Jt:rl,hi=rn?_i?tl(Zt.h):is(Zt.h):0,bf=Zt.h?hi/Zt.h:0,[mr,Hu]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let a=()=>{if(ot){Hu(0);return}let M=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!M||!d||getComputedStyle(d).display==="none"||Jo()){Hu(0);return}let D=Math.round(M.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);Hu(H=>H===Math.max(0,D)?H:Math.max(0,D))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[ot,rn,hi,Zt.h,vf]);let Mf=!_t&&!Po&&!rn&&!ot?mr:0,Xn=vf+Mf;(0,Y.useEffect)(()=>{if(!x){Wi(!1);return}if(ot)return;let a=window.setTimeout(()=>{let M=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!M)return;let D=d&&getComputedStyle(d).display!=="none"&&!Jo()?d.getBoundingClientRect().top:window.innerHeight,H=M.getBoundingClientRect();H.bottom>D-8&&window.scrollBy({top:H.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!x,ot,hi]);let Sf=(0,Y.useRef)(null),[qn,wf]=(0,Y.useState)(0),[B0,k0]=(0,Y.useState)(0),Xi=!!Tn&&!A&&!_t&&!h&&Zt.w>=340&&Zt.w>Zt.h&&!rn,Tf=rn?hi+mr:Tn&&!Xi&&!_n?(qn?Math.max(0,qn-B0)+14:A?100:66)+Xn:Xn;Ln.current=ti?-Math.round(Ee.current.h*.0245):(Is-Math.max(Tf,_f))/2,bi.current=ti?1.12*(nl.current>0&&Co>nl.current?Co/nl.current:1):Math.max(.3,Math.min(1,(Ee.current.h-Is-Math.max(Tf,_f))/Math.max(1,Ee.current.h))),(0,Y.useEffect)(()=>{let a=No.current;if(!a||!di.current||we.current!=="orbit")return;let M=window.setTimeout(()=>{No.current===a&&di.current&&Ti(Lf(a.f0,a.id),400)},80);return()=>window.clearTimeout(M)},[rn,hi,Xi]);let Lo=(0,Y.useRef)(null),Or=(0,Y.useRef)(null),Vu=(0,Y.useRef)(null),Mi=(0,Y.useRef)(null),Do=(0,Y.useRef)("");(0,Y.useEffect)(()=>{let a=Vu.current;if(!a){Do.current="no-glCv";return}let M=null;try{M=new Bu(a,()=>{requestAnimationFrame(()=>gr.current&&gr.current())}),Mi.current=M,Do.current="",requestAnimationFrame(()=>gr.current&&gr.current())}catch(d){Do.current="init:"+(d?.message||String(d)),Mi.current=null}return()=>{M&&M.dispose(),Mi.current===M&&(Mi.current=null)}},[ot]);let gr=(0,Y.useRef)(null),Bt=(0,Y.useRef)(null),Zn=(0,Y.useRef)(null),di=(0,Y.useRef)(null),No=(0,Y.useRef)(null),De=(0,Y.useRef)(null),Br=(0,Y.useRef)(jo),Gu=(0,Y.useRef)(()=>{}),Si=(0,Y.useRef)([]),Uo=(0,Y.useRef)(0),wi=(0,Y.useRef)(0),xr=(0,Y.useRef)(new Set),we=(0,Y.useRef)("orbit");we.current=ut;let yr=e.walls.some(a=>a.length>0),Ef=L?n:null,[z0,H0]=(0,Y.useState)(0),Af=(0,Y.useRef)(null),_r=(0,Y.useRef)({}),dn=(0,Y.useRef)({}),[fi,os]=(0,Y.useState)(!1),ei=e.side==="wardrobe",Rf=()=>{let a=[];for(let M of le.current.walls){let d=(M.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,B)=>O.from-B.from),D=null,H=-1e9;for(let O of d){if(!D||O.from>H+2){D=O;let B=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let it=0;it<B;it++)a.push(D.id+"#s"+it)}H=Math.max(H,O.from+O.width)}}return a},V0=()=>Rf().some(a=>dn.current[a]&&dn.current[a].to===1)||!!(l&&l.length),Ps=()=>{let a=as();for(let M of Rf()){let d=/#s(\d+)$/.exec(M),D=d?Number(d[1]):0;dn.current[M]={from:qi(dn.current[M],0),to:D%2===0?1:0,t0:a,ms:900}}Fo(),c&&c()},ol=()=>{Ps();let a=[];le.current.walls.forEach((d,D)=>(d.units||[]).forEach(H=>{H.ward&&(H.ward.role==="wardrobe"||H.ward.role==="corner")&&!H.ward.cornerPost&&!H.ward.cornerBay&&a.push({wi:D,u:H})}));let M=a.find(d=>d.u.id===n)||a[0];M&&(r(M.wi,M.u.id),Cs(!0),Wi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:M.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Wu=()=>{let a=as();for(let M of Object.keys(dn.current))dn.current[M]={from:qi(dn.current[M],0),to:0,t0:a,ms:900};Fo(),os(!1),u&&u()},al=(0,Y.useRef)(0),Xu=(0,Y.useRef)(null),as=()=>typeof performance<"u"?performance.now():Date.now(),qi=(a,M)=>{if(!a)return M;let d=(as()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*Pp(d)},Fo=()=>{if(al.current)return;let a=()=>{al.current=0,H0(d=>d+1),[...Object.values(_r.current),...Object.values(dn.current)].some(d=>as()-d.t0<d.ms)&&(al.current=requestAnimationFrame(a))};al.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let M=Xu.current;if(M===null)Xu.current=a;else if(M.join("|")!==a.join("|")){let d=as(),D=pt=>{let mt=[];for(let xt of e.walls){let yt=(xt.units||[]).find(Wt=>Wt.id===pt);if(yt)try{Dp(e,yt,yt.width,ps(yt,e.ceiling).height).forEach((Wt,Xt)=>mt.push(pt+"#"+Xt))}catch{}}return mt},H=pt=>{let mt=new Set;for(let xt of pt)xt.startsWith("@")?D(xt.slice(1)).forEach(yt=>mt.add(yt)):mt.add(xt);return mt},O=H(M),B=H(a),it=!1;for(let pt of B)O.has(pt)||(_r.current[pt]={from:qi(_r.current[pt],0),to:1,t0:d,ms:900},it=!0);for(let pt of O)B.has(pt)||(_r.current[pt]={from:qi(_r.current[pt],1),to:0,t0:d,ms:900},it=!0);Xu.current=a,it&&Fo()}}let Cf=Object.keys(_r.current).filter(a=>qi(_r.current[a],0)>.001||_r.current[a].to===1),ll={};for(let a of Cf)ll[a]=qi(_r.current[a],1);let If={};for(let a of Object.keys(dn.current))If[a]=qi(dn.current[a],0);let G0=[...new Set([...l||[],...Cf])],vr=(0,Y.useMemo)(()=>yr?Qo(e,{legs:et,lights:J,inside:Mt,finishes:e.finishes,dark:X,openId:o||null,openFronts:G0,openFrac:ll,slideFrac:If,seamsFor:Ef,people:Ot.on&&Ot.figs.length?Ot.figs:void 0,ledAlways:!1,hobOn:j,fillCupboards:ft}):null,[e,et,J,Mt,X,yr,o,l,Ef,Ot,j,ft,z0]),Ae=(0,Y.useRef)(null);Ae.current=vr;let kr=(0,Y.useRef)(!1),W0=vr?`${vr.bbox.map(Math.round).join(",")}|${e.ceiling}|${Zt.w}x${Zt.h}`:"",le=(0,Y.useRef)(e);le.current=e;let Yi=(0,Y.useRef)(n);Yi.current=n;let ni=(0,Y.useRef)(!1),Pf=(0,Y.useRef)(!1);Pf.current=!!i,(0,Y.useEffect)(()=>{Oo.current()},[i]);let Ls=(0,Y.useRef)("small"),[Ds,X0]=(0,Y.useState)("small"),q0=()=>{let a=Ls.current==="small"?"big":Ls.current==="big"?"off":"small";Ls.current=a,X0(a),Oo.current()},zr=()=>{let a=Or.current,M=Ae.current;if(!a||!M)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let D=Ee.current.w,H=Ee.current.h,O=Np(D,H,window.devicePixelRatio||1,ni.current);(a.width!==Math.round(D*O)||a.height!==Math.round(H*O))&&(a.width=Math.round(D*O),a.height=Math.round(H*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=Ko.engine,a.dataset.toneMapping=Ko.toneMapping,a.dataset.colorSpace=Ko.outputColorSpace,a.dataset.lighting=Ko.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Bt.current||(ks(Z.current),Bt.current=Bs(M,le.current,D,H),Zn.current={...Bt.current}),Bt.current&&(a.dataset.camDist=String(Math.round(Bt.current.dist)),a.dataset.camHome=Zn.current?String(Math.round(Zn.current.dist)):""),window.__unitBoxOf=tt=>Bt.current?$i(tt,Bt.current):null,window.__aim=(tt,dt,wt,kt,Qt,_e)=>{let ue=M.segs.find(Fe=>Fe.wi===tt);return ue?(Bt.current={target:[ue.a[0]+ue.dir[0]*dt,ue.a[1]+ue.dir[1]*dt,wt],yaw:Math.atan2(ue.n[1],ue.n[0])+Qt,elev:_e,dist:kt},setTimeout(()=>Jn(),0),!0):!1},a.dataset.fov=String(we.current==="walk"?Br.current:40),De.current&&(a.dataset.walk=`${Math.round(De.current.pos[0])},${Math.round(De.current.pos[1])},${De.current.yaw.toFixed(3)}`),De.current||(De.current=Il(M,le.current));let B=we.current==="orbit"?wr(Bt.current,D,H):Cl(De.current,D,H,Br.current),it=Ln.current||bi.current!==1?{...B,oy:Ln.current,focal:B.focal*bi.current}:B;{let tt=le.current.walls.flatMap(wt=>wt.units||[])[0],dt=tt&&we.current==="orbit"&&Bt.current?$i(tt.id,Bt.current):null;a.dataset.firstUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round((dt[1]+dt[3])/2):""}{let tt=le.current.walls.filter(wt=>!!wt.isl).flatMap(wt=>wt.units||[])[0],dt=tt&&we.current==="orbit"&&Bt.current?$i(tt.id,Bt.current):null;a.dataset.islUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round(dt[1]+(dt[3]-dt[1])*.12):""}{let tt=Yi.current,dt=tt&&we.current==="orbit"&&Bt.current?$i(tt,Bt.current):null;a.dataset.unitBox=dt?dt.map(wt=>Math.round(wt)).join(","):""}a.dataset.cam=it.pos.map(tt=>Math.round(tt)).join(","),a.dataset.fast=ni.current?"1":"0";{let tt=le.current.island;if(tt&&tt.kind==="island"&&we.current==="orbit"){let dt=tt.rot*Math.PI/180,wt=Math.cos(dt),kt=Math.sin(dt),Qt=tt.length/2,_e=ea(it,[tt.x+wt*Qt-kt*560,-(tt.y+kt*Qt+wt*560),420]);a.dataset.islPx=_e?_e.map(ue=>Math.round(ue)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Ue.current?"1":"0";{let tt=window.__probeUnit,dt=tt&&we.current==="orbit"&&Bt.current?$i(tt,Bt.current):null;tt&&(a.dataset.probePx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round((dt[1]+dt[3])/2):"")}{let tt=le.current;a.dataset.dressProps=String(bp(tt).length),a.dataset.dressPend=String(vp(tt).length),a.dataset.cupboardDress=String(M.objs.reduce((dt,wt)=>dt+wt.faces.filter(kt=>kt.cupboardDress).length,0)),a.dataset.fillCupboards=Ct.current?"1":"0"}a.dataset.ledAlpha=ct.current.toFixed(3),a.dataset.mainFade=vt.current.toFixed(3),a.dataset.hobOn=at.current.hob.join(","),a.dataset.openFronts=at.current.open.join(",");{let tt=window.__probeTag;if(tt){let dt=kt=>tt.startsWith("sw:")?kt.part==="switch"&&kt.label===tt:tt.startsWith("hob:")?kt.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let Qt=tt.split(":");return kt.part==="front"&&kt.unitId===Qt[1]&&kt.front===Number(Qt[2])})():!1,wt="";for(let kt of Si.current){if(!dt(kt.tag)||kt.pts.length<3)continue;let Qt=kt.pts.reduce((Fe,qe)=>Fe+qe[0],0)/kt.pts.length,_e=kt.pts.reduce((Fe,qe)=>Fe+qe[1],0)/kt.pts.length,ue=fs(Si.current,Qt,_e);if(ue&&dt(ue)){wt=Math.round(Qt)+","+Math.round(_e);break}}a.dataset.probeTagPx=wt}}{let tt=le.current.walls.filter(wt=>wt.isl).flatMap(wt=>wt.units||[])[0],dt=tt&&le.current.island&&le.current.island.kind!=="island"&&we.current==="orbit"&&Bt.current?$i(tt.id,Bt.current):null;a.dataset.islUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round(dt[1]+(dt[3]-dt[1])*.12):""}we.current==="orbit"&&Bt.current&&(a.dataset.target=Bt.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(Bt.current.dist)),a.dataset.shadows=String(oe.current);{let tt=new Set(le.current.walls.filter(wt=>wt.isl).flatMap(wt=>(wt.units||[]).map(kt=>kt.id))),dt=M.objs.find(wt=>wt.unitId&&tt.has(wt.unitId)&&wt.fwd&&(le.current.walls.find(kt=>kt.isl==="front"),!0));a.dataset.islFwd=dt&&dt.fwd?Math.round((Math.atan2(dt.fwd[1],dt.fwd[0])*180/Math.PI+360)%360)+"":""}let pt=Bt.current&&Zn.current?Bt.current.yaw-Zn.current.yaw:0,mt=we.current==="orbit"&&!Yi.current&&!!Bt.current&&!!Zn.current&&Bt.current.dist>Zn.current.dist*.7&&Bt.current.elev<1&&Math.abs(Math.sin(pt))>.8,xt=typeof window<"u"&&window.innerWidth<600?.45:1,yt={fadeNear:mt,shadows:oe.current/100*xt,cutaway:we.current==="orbit",nice:!1,selected:Yi.current,accent:An.draftCopper,dark:X,lights:le.current.lights===!0||vt.current>.001,level:(le.current.lights===!0?Ii(le.current):Pt.current)/100*vt.current,ledAlpha:ct.current,fast:ni.current,walk:we.current==="walk",wire:Ue.current};if(!!Mi.current&&!Ue.current)try{Mi.current.render(M,it,yt,D,H,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Mi.current.drawCalls)}catch(tt){a.dataset.glActive="0",a.dataset.glErr="render:"+(tt?.message||String(tt))}else a.dataset.glActive="0",Do.current&&(a.dataset.glErr=Do.current);let Xt=a.dataset.glActive==="1";Xt&&ni.current?d.clearRect(0,0,D,H):Si.current=ds(d,M,it,Xt?{...yt,glOverlay:!0}:yt);{let tt=Bp;a.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(dt=>dt[0])))+","+Math.round(Math.min(...tt.map(dt=>dt[1])))+","+Math.round(Math.max(...tt.map(dt=>dt[0])))+","+Math.round(Math.max(...tt.map(dt=>dt[1]))):""}a.__hits=Si.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(dn.current).map(tt=>tt+"="+qi(dn.current[tt],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(ll).map(tt=>tt+"="+ll[tt].toFixed(2)).join(",");{let tt=Lo.current;if(tt&&tt.id==="view3d-wrap"&&!_t&&!ot&&!h&&we.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(I.current?I.current.clientHeight:0)>tt.clientWidth*1.15){let wt=a.width/Math.max(1,a.clientWidth||tt.clientWidth),kt=1e9,Qt=-1e9,_e=1e9,ue=-1e9;for(let qe of Si.current)if(!(!qe.tag||!qe.tag.unitId))for(let en of qe.pts)kt=Math.min(kt,en[0]),Qt=Math.max(Qt,en[0]),_e=Math.min(_e,en[1]),ue=Math.max(ue,en[1]);let Fe=I.current?I.current.clientHeight:tt.clientHeight;if(Qt>kt&&ue>_e&&Fe>0){let qe=tt.clientWidth,en=Math.round(Math.max(Fe*.45,Math.min(Fe*.6,qe*((ue-_e)/(Qt-kt))*1.12)));nl.current=en;let Yn=typeof window<"u"&&window.innerWidth<600?Math.max(en,Math.min(361,Math.round(Fe-120))):en;Math.abs(Yn-el.current)>3&&(el.current=Yn,gf(Yn))}}else el.current&&(el.current=0,gf(0))}if(a.__sizeLabs=[],Pf.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,dt=Up(M,it,le.current.ceiling,Yi.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let wt=we.current==="walk",kt=Ls.current==="big",Qt=[],_e=[];if(dt.slice().sort((ue,Fe)=>(Fe.unitId===Yi.current?1:0)-(ue.unitId===Yi.current?1:0)||Fe.pxW-ue.pxW).forEach(ue=>{let Fe=d.measureText(ue.text).width+12*tt,qe=20*tt,en=ue.x,Yn=ue.y;if(!(en<0||en>it.w||Yn<0||Yn>it.h)){{let Zi=Si.current||[],Ji=null;for(let mi=Zi.length-1;mi>=0;mi--){let bn=Zi[mi].pts,hs=!1;for(let Ri=0,Ki=bn.length-1;Ri<bn.length;Ki=Ri++)bn[Ri][1]>Yn!=bn[Ki][1]>Yn&&en<(bn[Ki][0]-bn[Ri][0])*(Yn-bn[Ri][1])/(bn[Ki][1]-bn[Ri][1]||1e-9)+bn[Ri][0]&&(hs=!hs);if(hs){Ji=Zi[mi].tag;break}}if(Ji&&Ji.unitId&&Ji.unitId!==ue.unitId||Ji&&!Ji.unitId&&Ji.part==="wall")return}wt&&(en-Fe/2<200*tt&&Yn+qe/2>it.h-120*tt||Ls.current!=="off"&&en-Fe/2<(kt?165:115)*tt&&Yn-qe/2<(kt?135:95)*tt)||Qt.some(Zi=>Math.abs(Zi[0]-en)<Zi[2]+Fe/2+2&&Math.abs(Zi[1]-Yn)<Zi[3]+qe/2+1)||(Qt.push([en,Yn,Fe/2,qe/2]),_e.push(ue))}}),d.restore(),dt=_e,dt.length&&!dt.some(ue=>/ x /.test(ue.text))){let ue=dt.reduce((Fe,qe)=>qe.pxW>Fe.pxW?qe:Fe);ue.full&&(ue.text=ue.full)}}dt.sort((wt,kt)=>wt.text.length-kt.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=dt.map(wt=>({x:wt.x/tt,y:wt.y/tt,unitId:wt.unitId,text:wt.text})),window.__unitBoxOf=wt=>Bt.current?$i(wt,Bt.current):null,dt.forEach((wt,kt)=>{let Qt=d.measureText(wt.text).width+12*tt,_e=20*tt,ue=wt.x-Qt/2,Fe=wt.y-_e/2;if(d.fillStyle=X?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=X?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ue,Fe,Qt,_e,6*tt):d.rect(ue,Fe,Qt,_e),d.fill(),d.stroke(),d.fillStyle=X?"#fff":"#222",d.fillText(wt.text,wt.x,wt.y+1*tt),kt===0){let qe=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((ue+4*tt)*qe)+","+Math.round(wt.y*qe)}}),d.restore(),a.dataset.sizeLabels=String(dt.length),a.dataset.sizeText=dt.slice(0,12).map(wt=>wt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let ce=()=>{let tt=Vu.current;if(!(!tt||tt===a)){for(let dt of Object.keys(a.dataset)){let wt=a.dataset[dt];tt.dataset[dt]!==wt&&(tt.dataset[dt]=wt)}for(let dt of Object.keys(tt.dataset))dt in a.dataset||delete tt.dataset[dt]}};{let tt=Fp(M,it),dt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*dt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(wt=>{let kt=d.measureText("Boiler").width+12*dt,Qt=20*dt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(wt.x-kt/2,wt.y-Qt/2,kt,Qt),d.strokeRect(wt.x-kt/2,wt.y-Qt/2,kt,Qt),d.fillStyle="#1d1d1f",d.fillText("Boiler",wt.x,wt.y)}),d.restore(),a.__boilerLabs=tt.map(wt=>({x:wt.x/dt,y:wt.y/dt,unitId:wt.unitId})),a.dataset.boilerLabels=String(tt.length)}if(we.current==="walk"&&De.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,dt=Ls.current;if(dt==="off"){d.restore?.(),ce();return}let wt=dt==="small",kt=a.clientWidth||360,Qt=De.current,_e=(wt?Math.min(100,kt*.28):150)*tt,ue=(wt?Math.min(80,kt*.22):120)*tt,Fe=kt>(a.clientHeight||0)?(kt-64)*tt-_e:10*tt,qe=10*tt,en=M.bbox,Yn=(_e-16*tt)/Math.max(1,en[2]-en[0]),Zi=(ue-30*tt)/Math.max(1,en[3]-en[1]),Ji=Math.min(Yn,Zi),mi=Te=>Fe+8*tt+(Te-en[0])*Ji,bn=Te=>qe+20*tt+(Te-en[1])*Ji;d.save(),d.fillStyle=X?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=X?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Fe,qe,_e,ue,8):d.rect(Fe,qe,_e,ue),d.fill(),d.stroke(),d.fillStyle=X?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",wt||d.fillText("You are here",Fe+8*tt,qe+4*tt),d.strokeStyle=X?"#ddd":"#444",d.lineWidth=2,d.beginPath(),M.segs.forEach(Te=>{Te.isl||(d.moveTo(mi(Te.a[0]),bn(Te.a[1])),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len),bn(Te.a[1]+Te.dir[1]*Te.len)))}),d.stroke(),d.fillStyle=X?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",M.segs.forEach(Te=>{if(!Te.isl)return;let Tl=600;d.beginPath(),d.moveTo(mi(Te.a[0]),bn(Te.a[1])),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len),bn(Te.a[1]+Te.dir[1]*Te.len)),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len+Te.n[0]*Tl),bn(Te.a[1]+Te.dir[1]*Te.len+Te.n[1]*Tl)),d.lineTo(mi(Te.a[0]+Te.n[0]*Tl),bn(Te.a[1]+Te.n[1]*Tl)),d.closePath(),d.fill()});let hs=mi(Qt.pos[0]),Ri=bn(Qt.pos[1]),Ki=Math.cos(Qt.yaw),$o=Math.sin(Qt.yaw),Ci=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Ci,d.beginPath(),d.moveTo(hs+Ki*15*Ci,Ri+$o*15*Ci),d.lineTo(hs-Ki*8*Ci-$o*9*Ci,Ri-$o*8*Ci+Ki*9*Ci),d.lineTo(hs-Ki*8*Ci+$o*9*Ci,Ri-$o*8*Ci-Ki*9*Ci),d.closePath(),d.stroke(),d.fill(),d.restore()}ce()},cl=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,M=e.lights===!0?1:0;if(Math.abs(ct.current-a)<.001&&Math.abs(vt.current-M)<.001)return;let d=performance.now(),D=ct.current,H=vt.current;cancelAnimationFrame(cl.current);let O=B=>{let it=Math.min(1,(B-d)/300);ct.current=D+(a-D)*it,vt.current=H+(M-H)*it,zr(),it<1&&(cl.current=requestAnimationFrame(O))};return cl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(cl.current)},[e.dress&&e.dress.led,e.lights]);let Jn=()=>{Uo.current||(Uo.current=requestAnimationFrame(()=>{Uo.current=0,zr()}))};gr.current=Jn;let Oo=(0,Y.useRef)(Jn);Oo.current=Jn,(0,Y.useEffect)(()=>{let a=()=>Oo.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,Y.useEffect)(()=>{let a=Sf.current;if(!Tn||!a){wf(0);return}let M=()=>{wf(Math.round(a.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),H=document.getElementById("open-unit-btn");k0((D?D.getBoundingClientRect().height+4:0)+(H?H.getBoundingClientRect().height+4:0))};if(M(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(M);return d.observe(a),()=>d.disconnect()},[Tn,!!A,n]),(0,Y.useEffect)(()=>{let a=Ae.current;!a||kr.current||!Bt.current||wi.current||(ks(Z.current),Bt.current=Bs(a,le.current,Ee.current.w,il(Ee.current.w,Ee.current.h)),Zn.current={...Bt.current},Jn())},[W0]),(0,Y.useEffect)(()=>{Jn()},[vr,Zt,ut,n,X,$,ot,st,Nt,m,bf,Is,Tn,qn,Xn,_t]),(0,Y.useEffect)(()=>{let a=Lo.current;if(!a)return;let M=()=>{let D=Math.max(h?60:200,Math.round(a.clientWidth)),H=Math.max(h?60:200,Math.round(a.clientHeight));F0(O=>O.w===D&&O.h===H?O:{w:D,h:H})};M();let d=null;return typeof ResizeObserver<"u"?(d=new ResizeObserver(M),d.observe(a)):window.addEventListener("resize",M),()=>{d?d.disconnect():window.removeEventListener("resize",M)}},[yr,ot]),(0,Y.useEffect)(()=>{let a=I.current;if(!a)return;let M=()=>{let D=window.innerWidth>=pf;if(Ie(mt=>mt===D?mt:D),ot){Qe(mt=>mt.w===a.clientWidth&&mt.h===a.clientHeight?mt:{w:a.clientWidth,h:a.clientHeight});return}if(h){Qe(mt=>mt.w===a.clientWidth&&mt.h===a.clientHeight?mt:{w:a.clientWidth,h:a.clientHeight});return}let H=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),B=window.visualViewport&&window.visualViewport.height||window.innerHeight,it=O&&getComputedStyle(O).display!=="none"&&!Jo()?O.getBoundingClientRect().top:B,pt=Math.round(yn(Math.min(it,B)-(H-window.scrollY)-(Jo()?30:10),D?420:300,4e3));Qe(mt=>mt.w===a.clientWidth&&mt.h===pt?mt:{w:a.clientWidth,h:pt})};M(),window.addEventListener("resize",M);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(M),d.observe(a),a.parentElement&&d.observe(a.parentElement),!ot&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",M),d&&d.disconnect()}},[ot,yr,h]),(0,Y.useEffect)(()=>()=>{Uo.current&&cancelAnimationFrame(Uo.current),wi.current&&cancelAnimationFrame(wi.current)},[]),(0,Y.useEffect)(()=>{if(!h)return;Jn();let a=setTimeout(()=>{let M=Lo.current;!yr||!M||M.clientWidth<80||M.clientHeight<80?R&&R():Jn()},700);return()=>clearTimeout(a)},[h,yr]),(0,Y.useEffect)(()=>()=>{$t&&URL.revokeObjectURL($t.url)},[$t]);let Ti=(a,M=700)=>{wi.current&&cancelAnimationFrame(wi.current);let d=Bt.current?{...Bt.current,target:[...Bt.current.target]}:a,D=performance.now(),H=O=>{let B=TS(yn((O-D)/M,0,1));Bt.current={target:[ja(d.target[0],a.target[0],B),ja(d.target[1],a.target[1],B),ja(d.target[2],a.target[2],B)],yaw:ES(d.yaw,a.yaw,B),elev:ja(d.elev,a.elev,B),dist:ja(d.dist,a.dist,B)},ni.current=B<1,zr(),wi.current=B<1?requestAnimationFrame(H):0};wi.current=requestAnimationFrame(H)},Y0=()=>{let a=De.current;if(a){let M=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Bt.current={target:[a.pos[0]+M[0]*1500,a.pos[1]+M[1]*1500,a.pos[2]+M[2]*1500],yaw:Math.atan2(-M[1],-M[0]),elev:Math.asin(yn(-M[2],-1,1)),dist:1500}}ht("orbit"),we.current="orbit"},$i=(a,M)=>{let d=Ae.current;if(!d)return null;let D=d.units.get(a);if(!D)return null;let H=ps(D.u,le.current.ceiling),O=le.current.walls[D.wi],B=d.segs.find(dt=>dt.wi===D.wi);if(!B)return null;let it=O&&Xp(O.units||[],D.u)?{...H,height:Wp(le.current.ceiling)-H.bottom}:H,{w:pt,h:mt}=Ee.current,xt=wr(M,pt,mt),yt={...xt,oy:Ln.current,focal:xt.focal*bi.current},Wt=1e9,Xt=1e9,ce=-1e9,tt=-1e9;for(let dt of[D.u.from,D.u.from+D.u.width])for(let wt of[0,it.depth])for(let kt of[it.bottom,it.bottom+it.height]){let Qt=ea(yt,[B.a[0]+B.dir[0]*dt+B.n[0]*wt,B.a[1]+B.dir[1]*dt+B.n[1]*wt,kt]);if(!Qt)return null;Wt=Math.min(Wt,Qt[0]),ce=Math.max(ce,Qt[0]),Xt=Math.min(Xt,Qt[1]),tt=Math.max(tt,Qt[1])}return[Wt,Xt,ce,tt]},Lf=(a,M)=>{let{w:d,h:D}=Ee.current,H=Ae.current&&Ae.current.units.get(M);if(!H)return a;let O=Sh(H.u.kind),B={...a,elev:O?Math.min(a.elev,.14):a.elev},it=D/2+Ln.current,pt=36,mt=D-Math.max(8,D-it-(it-pt));for(let xt=0;xt<6;xt++){let yt=$i(M,B);if(!yt)break;let Wt=Math.max((yt[2]-yt[0])/((rn?.6:.9)*d),(yt[3]-yt[1])/Math.max(60,2*Math.min(it-pt,mt-it)*(rn?2*Math.min(it-pt,mt-it)<240?.97:.86:.98)));if(!isFinite(Wt)||Wt<=0||(B={...B,dist:Math.max(600,Math.min(a.dist*(rn?3:1.05),B.dist*Wt))},Math.abs(Wt-1)<.03))break}return B},CS=a=>{for(let M of le.current.walls){let d=(M.units||[]).find(D=>D.id===a);if(d)return Sh(d.kind)}return!1},Df=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{!n&&!di.current&&Gi("")},[n]);let qu=a=>{let M=Ae.current;if(!M)return;let d=Hp(M,a,le.current);if(!d)return;let{w:D,h:H}=Ee.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(D,H)<500,B=O?Lf(d,a.unitId):d;No.current=O?{id:a.unitId,f0:d}:null,Fr(null),we.current==="walk"&&Y0(),!di.current&&Bt.current&&(di.current={...Bt.current}),ss(!0),Gi(N0(le.current,a)),kr.current=!0,Ti(B)};(0,Y.useEffect)(()=>{if(!o||di.current&&No.current&&No.current.id===o)return;let a=le.current.walls.findIndex(d=>(d.units||[]).some(D=>D.id===o));if(a<0)return;let M=setTimeout(()=>qu({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(M)},[o]);let Nf=()=>{Fr(null);let a=di.current||Zn.current;di.current=null,ss(!1),Gi(""),a&&Ti(a),f&&f()},ul=()=>{di.current=null,ss(!1),Gi(""),f&&f()},IS=()=>{let a=Ae.current;a&&we.current!=="walk"&&(di.current||(kr.current=!0,Fr(null),ks(Z.current),Ti(Bs(a,le.current,Ee.current.w,il(Ee.current.w,Ee.current.h)),600)))};jt.current=a=>{let M=le.current;if(a==="main")s(M.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:M.lightLevel})||100});else if(a==="led"){let d=!_p(M);s({dress:{...M.dress||{},led:d},lighting:{...M.lighting||{},underCab:d}})}else if(a==="pend"){let d=!yp(M);s({dress:{...M.dress||{},pendants:d},lighting:{...M.lighting||{},pendants:d}})}};let $0=a=>{let M=Ae.current;M&&(kr.current=!0,Fr(a),Ti(kp(M,le.current,a,Ee.current.w,Ee.current.h),600))},hl=()=>{Fr(null),di.current=null,ss(!1),Gi("");let a=Ae.current;if(a){if(we.current==="walk"){De.current=Il(a,le.current),Br.current=jo,zr();return}ks(Z.current),Zn.current=Bs(a,le.current,Ee.current.w,il(Ee.current.w,Ee.current.h)),kr.current=!1,Ti(Zn.current)}},Z0=()=>{let a=le.current,M=Yp(a).filter(D=>Gp(D.unit.kind)&&D.unit.kind!=="filler"),d=M.find(D=>D.unit.id===Yi.current)||M[0];if(!d){S("Add a base unit first, then Look under shows its legs.");return}S(""),qu({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Nn=(0,Y.useRef)(new Map),Xe=(0,Y.useRef)(null),Yu=(0,Y.useRef)(null),Ei=(0,Y.useRef)(0),$u=(0,Y.useRef)({vx:0,vy:0,t:0,x:0,y:0}),ls=(0,Y.useRef)(0),dl=a=>{let M=Or.current.getBoundingClientRect();return{x:a.clientX-M.left,y:a.clientY-M.top}},Uf=a=>{let M=Ae.current;if(!M)return a;let d=1500,D=M.bbox;return[yn(a[0],D[0]-d,D[2]+d),yn(a[1],D[1]-d,D[3]+d),yn(a[2],0,le.current.ceiling)]},fl=(a,M,d,D)=>{let H=wr({...a,target:M},Ee.current.w,Ee.current.h),O=a.dist/(H.focal*bi.current);return Uf([M[0]-H.r[0]*d*O+H.u[0]*D*O,M[1]-H.r[1]*d*O+H.u[1]*D*O,M[2]-H.r[2]*d*O+H.u[2]*D*O])},Ff=(a,M,d,D,H,O)=>{let B=Ee.current.w,it=Ee.current.h,pt=wr({...a,target:M,dist:d},B,it),mt=H-B/2,xt=O-it/2-Ln.current,yt=(d-D)/(pt.focal*bi.current);return Uf([M[0]+(pt.r[0]*mt-pt.u[0]*xt)*yt,M[1]+(pt.r[1]*mt-pt.u[1]*xt)*yt,M[2]+(pt.r[2]*mt-pt.u[2]*xt)*yt])},pl=()=>{let a=Bt.current;if(!a)return null;let M=wr(a,Ee.current.w,Ee.current.h);return Ln.current||bi.current<1?{...M,oy:Ln.current,focal:M.focal*bi.current}:M},Of=(a,M)=>{$u.current={vx:0,vy:0,t:0,x:a.x,y:a.y},Xe.current={x:a.x,y:a.y,t:performance.now(),moved:M,o:Bt.current?{...Bt.current}:void 0,k:De.current?{...De.current,pos:[...De.current.pos]}:void 0}},J0=()=>{let a=[...Nn.current.values()];if(a.length<2)return;let M=Bt.current;Xe.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:M?M.dist:3e3,fov:Br.current,target:M?[...M.target]:[0,0,0]}}},K0=a=>{wi.current&&(cancelAnimationFrame(wi.current),wi.current=0),Ei.current&&(cancelAnimationFrame(Ei.current),Ei.current=0,ni.current=!1),kr.current=!0,Fr(null);try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let M=dl(a);if(Nn.current.set(a.pointerId,M),ni.current=!0,bt.current&&(clearTimeout(bt.current),bt.current=0),Ht.current=!1,Nn.current.size===1&&a.pointerType!=="mouse"&&(bt.current=window.setTimeout(()=>{bt.current=0;let d=Xe.current;d&&!d.moved&&!d.grab&&Nn.current.size===1&&Rt(M.x,M.y)&&(Ht.current=!0,Xe.current=null)},550)),Nn.current.size===1){Of(M,!1);let d=L&&we.current==="orbit"&&Bt.current?fs(Si.current,M.x,M.y):null;if(d&&Xe.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let D=Ae.current,H=wr(Bt.current,Ee.current.w,Ee.current.h),O=Bt.current.dist/(H.focal*bi.current),B=0;if(d.part==="shelf"||d.part==="seam")B=-O/Math.max(.35,H.u[2]);else{let pt=D.units.get(d.unitId),mt=pt?pt.seg:null,xt=mt&&Math.hypot(mt.dx,mt.dy)||1,yt=mt?(H.r[0]*mt.dx+H.r[1]*mt.dy)/xt:0;B=Math.abs(yt)<.25?0:O/yt}let it=L("start",d);it!=null&&(Xe.current.grab={tag:d,v0:it,k:B,axis:d.part==="divider"?"x":"z"},B||Q("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(Xe.current&&!Xe.current.grab&&U&&n&&we.current==="orbit"&&Bt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=fs(Si.current,M.x,M.y),H=$i(n,Bt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&le.current.walls.some(B=>!!B.isl&&(B.units||[]).some(it=>it.id===n));if(D&&(D.unitId===n||O)&&U.ok(n)){let B=le.current.walls.flatMap(yt=>yt.units||[]).find(yt=>yt.id===n),it=B&&(B.kind==="wall"||B.kind==="wfiller")?1800:450,pt=pl(),mt=null,xt=it;if(pt)for(let yt of[450,it,900,1400,1800,2e3]){let Wt=ta(pt,M.x,M.y,yt);if(Wt){mt=Wt,xt=yt;break}}Xe.current.mv={p0:mt||[0,0],sx:M.x,sy:M.y,on:!1,z:xt,screen:!mt}}}if(Xe.current&&!Xe.current.grab&&!Xe.current.mv&&te.current.on&&we.current==="orbit"&&Bt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=fs(Si.current,M.x,M.y),H=D&&D.part==="person"&&D.unitId?te.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(H){let O=pl(),B=H.h*.5,it=O?ta(O,M.x,M.y,B):null;it&&(Xe.current.fig={id:H.id,p0:it,x0:H.x,y0:H.y,z:B,sx:M.x,sy:M.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&Xe.current&&(Xe.current.pan=!0)}else J0()},Bf=(0,Y.useRef)(0),Q0=a=>{if(!Nn.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-Bf.current<16)return;Bf.current=O}let M=dl(a);bt.current&&Xe.current&&Xe.current.moved&&(clearTimeout(bt.current),bt.current=0),Nn.current.set(a.pointerId,M);let d=Xe.current;if(!d)return;if(Nn.current.size>=2&&d.pinch){let O=[...Nn.current.values()],B=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,it=B/d.pinch.d;if(we.current==="orbit"&&Bt.current){let pt=Ae.current,mt=Bt.current,xt=yn(d.pinch.dist/it,350,pt.radius*6+4e3),yt=Ff(mt,d.pinch.target,d.pinch.dist,xt,d.pinch.mx,d.pinch.my);mt.dist=xt;let Wt=(O[0].x+O[1].x)/2-d.pinch.mx,Xt=(O[0].y+O[1].y)/2-d.pinch.my;mt.target=fl(mt,yt,Wt,Xt)}else if(De.current&&Ae.current){let pt=d.pinch.last??d.pinch.d;Gu.current(De.current,Ae.current,(B-pt)*6),d.pinch.last=B,Br.current=jo}Jn();return}let D=M.x-d.x,H=M.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(M.x-d.fig.sx,M.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=pl(),B=O?ta(O,M.x,M.y,d.fig.z):null,it=Ae.current;if(B&&it){let pt=Math.round(d.fig.x0+(B[0]-d.fig.p0[0])),mt=Math.round(d.fig.y0-(B[1]-d.fig.p0[1]));if(Ip(it,pt,mt,e.ceiling,150)){let xt=te.current;te.current={...xt,figs:xt.figs.map(yt=>yt.id===d.fig.id?{...yt,x:pt,y:mt}:yt)},gt(te.current)}}return}if(d.mv&&U){if(!d.mv.on&&Math.hypot(M.x-d.mv.sx,M.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=pl(),B=null;if(d.mv.screen||!O){let it=Yi.current,pt=Ae.current,mt=it&&pt?pt.units.get(it):void 0,xt=mt&&pt?pt.segs.find(yt=>yt.wi===mt.wi):void 0;if(O&&xt&&mt){let yt=mt.u.from+mt.u.width/2,Wt=ps(mt.u,le.current.ceiling),Xt=Wt.bottom+Wt.height/2,ce=ea(O,[xt.a[0]+xt.dir[0]*yt,xt.a[1]+xt.dir[1]*yt,Xt]),tt=ea(O,[xt.a[0]+xt.dir[0]*(yt+100),xt.a[1]+xt.dir[1]*(yt+100),Xt]);if(ce&&tt){let dt=tt[0]-ce[0],wt=tt[1]-ce[1],kt=Math.hypot(dt,wt)||1,Qt=((M.x-d.mv.sx)*dt+(M.y-d.mv.sy)*wt)/kt*(100/kt);B=U.move(xt.dir[0]*Qt,-xt.dir[1]*Qt)}}}else{let it=ta(O,M.x,M.y,d.mv.z||450);it&&(B=U.move(it[0]-d.mv.p0[0],-(it[1]-d.mv.p0[1])))}B!==null&&Q(B),Jn();return}if(d.grab){if(!d.moved&&Math.hypot(D,H)>4&&(d.moved=!0),!d.moved||!d.grab.k||!L)return;let O=d.grab.v0+(d.grab.axis==="z"?H:D)*d.grab.k,B=L("move",d.grab.tag,O);B!=null&&Q(d.grab.tag.part==="seam"?Ut(d.grab.tag,B):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(B)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(D,H)>8&&(d.moved=!0),!!d.moved){if(ni.current=!0,d.pan&&we.current==="orbit"&&Bt.current&&d.o)Bt.current.target=fl(Bt.current,d.o.target,D,H);else if(we.current==="orbit"&&Bt.current&&d.o){Bt.current.yaw=d.o.yaw-D*I0,Bt.current.elev=yn(d.o.elev+H*P0,L0,D0);let O=performance.now(),B=$u.current;if(B.t&&O-B.t>0){let it=O-B.t;B.vx=B.vx*.5+(M.x-B.x)/it*.5,B.vy=B.vy*.5+(M.y-B.y)/it*.5}B.t=O,B.x=M.x,B.y=M.y}else De.current&&d.k&&(De.current.yaw=d.k.yaw+D*.005,De.current.pitch=yn(d.k.pitch+H*.004,-1.1,1.1));Jn()}},j0=(a,M)=>{Af.current=[a,M];let d=fs(Si.current,a,M);if(d&&d.part==="person")return;if(d&&d.part==="switch"){jt.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=le.current.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let mt of Object.keys(dn.current)){if(dn.current[mt].to!==1||mt===O.id+"#s"+d.front)continue;let xt=Af.current;if(!xt)break;let yt=(Or.current?.__hits||[]).filter(Xt=>Xt.tag&&Xt.tag.unitId===mt.slice(0,mt.lastIndexOf("#s"))&&Xt.tag.part==="front"&&"#s"+Xt.tag.front===mt.slice(mt.lastIndexOf("#s"))&&Xt.pts.length>=3),Wt=Xt=>{let ce=!1;for(let tt=0,dt=Xt.length-1;tt<Xt.length;dt=tt++){let[wt,kt]=Xt[tt],[Qt,_e]=Xt[dt];kt>xt[1]!=_e>xt[1]&&xt[0]<(Qt-wt)*(xt[1]-kt)/(_e-kt)+wt&&(ce=!ce)}return ce};if(yt.some(Xt=>Wt(Xt.pts))){dn.current[mt]={from:qi(dn.current[mt],1),to:0,t0:as(),ms:900},Fo(),r(d.wi,d.unitId);return}}let B=O.id+"#s"+d.front,it=qi(dn.current[B],0),pt=(dn.current[B]?dn.current[B].to:0)===1;dn.current[B]={from:it,to:pt?0:1,t0:as(),ms:900},Fo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ae.current&&Ae.current.units.get(d.unitId);O&&O.u.kind==="hob"&&K(B=>B.includes(d.unitId)?B.filter(it=>it!==d.unitId):[...B,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&le.current.walls[d.wi]?.isl){let O=le.current.walls.map((B,it)=>[B,it]).filter(([B])=>!!B.isl&&(B.units||[]).length);if(O.length){let[B,it]=O.find(([,pt])=>pt===d.wi)||O[0];Df.current=!0,r(it,B.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(Yi.current&&!x&&we.current==="orbit"){ul();return}_t||de("peek");return}let D=d.wi!==void 0&&d.wi>=0&&!!(le.current.walls[d.wi]&&le.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Df.current=D,D)return;if(!d.unitId){qu(d);return}if(kr.current=!0,Gi(N0(le.current,d)),!(typeof window<"u"&&window.innerWidth<pf)){let O=d.unitId;setTimeout(()=>tx(O),420)}},tx=a=>{let M=Bt.current;if(!M||we.current!=="orbit"||wi.current)return;let d=$i(a,M);if(!d)return;let{w:D}=Ee.current,H=Ee.current.h/2+Ln.current,O=40,B=2*H-12;try{let Wt=document.getElementById("unit-pop"),Xt=Or.current;if(Wt&&Xt){let ce=Wt.getBoundingClientRect().top-Xt.getBoundingClientRect().top-8;ce>O+40&&(B=Math.min(B,ce))}}catch{}let it=(d[0]+d[2])/2,pt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>D-12||d[3]<O||d[1]>B||it<.1*D||it>.9*D||d[3]>B+4||d[1]<O-4&&d[3]-d[1]<B-O))return;if(d[3]>B&&d[1]-(d[3]-B)>=O&&d[2]>=12&&d[0]<=D-12&&it>=.1*D&&it<=.9*D){Ti({...M,target:fl(M,M.target,0,B-d[3])},450);return}let xt=D/2-it,yt=Math.min(Math.max(H-pt,-.5*(B-O)),.5*(B-O));Ti({...M,target:fl(M,M.target,xt,yt)},450)},ex=()=>{if(we.current==="walk"&&De.current&&Ae.current){let d=De.current,D=d.pos[0]+Math.cos(d.yaw)*900,H=d.pos[1]+Math.sin(d.yaw)*900;Mh(Ae.current,le.current,D,H)&&(De.current={...d,pos:[D,H,d.pos[2]]},zr());return}let a=Bt.current,M=Zn.current;!a||!M||Ti({...a,dist:a.dist<M.dist*.3?M.dist:a.dist*.5},350)},nx=(a,M)=>{Ei.current&&cancelAnimationFrame(Ei.current);let d=Math.max(-2.5,Math.min(2.5,a)),D=Math.max(-2.5,Math.min(2.5,M)),H=performance.now();ni.current=!0;let O=B=>{let it=Bt.current,pt=Math.min(40,B-H);if(H=B,!it||we.current!=="orbit"){Ei.current=0,ni.current=!1;return}it.yaw-=d*pt*I0,it.elev=yn(it.elev+D*pt*P0,L0,D0);let mt=Math.exp(-pt/260);if(d*=mt,D*=mt,zr(),Math.hypot(d,D)<.02){Ei.current=0,ni.current=!1,Jn();return}Ei.current=requestAnimationFrame(O)};Ei.current=requestAnimationFrame(O)},kf=a=>{if(bt.current&&(clearTimeout(bt.current),bt.current=0),Ht.current){Ht.current=!1,Nn.current.delete(a.pointerId),Xe.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&Xe.current&&!Xe.current.moved&&Nn.current.size===1){let B=dl(a);Nn.current.delete(a.pointerId),Xe.current=null,Rt(B.x,B.y);return}let M=Nn.current.size;Nn.current.delete(a.pointerId),Nn.current.size===0&&ni.current&&(ni.current=!1,Jn());let d=Xe.current;if(M>=2){let B=[...Nn.current.values()];B.length===1?Of(B[0],!0):Xe.current=null;return}if(Xe.current=null,d&&d.fig&&d.fig.on){_h(te.current);return}if(d&&d.mv&&d.mv.on&&U){U.end(a.type!=="pointercancel"),setTimeout(()=>Q(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&M===1&&we.current==="orbit"&&Bt.current&&a.type!=="pointercancel"){let B=$u.current;performance.now()-B.t<90&&Math.hypot(B.vx,B.vy)>.25&&nx(B.vx,B.vy)}if(d&&d.grab&&L){L("end",d.grab.tag),setTimeout(()=>Q(""),1200),!d.moved&&a.type!=="pointercancel"&&L("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let D=dl(a),H=performance.now(),O=Yu.current;if(O&&H-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){Yu.current=null,ls.current&&(clearTimeout(ls.current),ls.current=0),ex();return}Yu.current={x:D.x,y:D.y,t:H},ls.current&&clearTimeout(ls.current),ls.current=window.setTimeout(()=>{ls.current=0,j0(D.x,D.y)},260)};(0,Y.useEffect)(()=>{let a=Or.current;if(!a)return;let M=d=>{if(d.preventDefault(),we.current==="orbit"&&Bt.current){let D=Bt.current,H=a.getBoundingClientRect(),O=yn(D.dist*Math.exp(d.deltaY*.0012),350,4e4);D.target=Ff(D,D.target,D.dist,O,d.clientX-H.left,d.clientY-H.top),D.dist=O}else De.current&&Ae.current&&(Gu.current(De.current,Ae.current,-d.deltaY*2.5),Br.current=jo);Oo.current()};return a.addEventListener("wheel",M,{passive:!1}),()=>a.removeEventListener("wheel",M)},[yr]),(0,Y.useEffect)(()=>{let a=Or.current;if(!a)return;let M=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",M,{passive:!1}),a.addEventListener("gesturestart",M,{passive:!1}),a.addEventListener("gesturechange",M,{passive:!1}),()=>{a.removeEventListener("touchmove",M),a.removeEventListener("gesturestart",M),a.removeEventListener("gesturechange",M)}},[yr]),(0,Y.useEffect)(()=>()=>{Ei.current&&cancelAnimationFrame(Ei.current)},[]);let ml=(0,Y.useRef)(0);Gu.current=(a,M,d)=>gl(a,M,d);let gl=(a,M,d)=>{let D=(O,B)=>Mh(M,le.current,O,B),H=!D(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let B=d*O,it=[[Math.cos(a.yaw)*B,Math.sin(a.yaw)*B],[Math.cos(a.yaw)*B,0],[0,Math.sin(a.yaw)*B],...[.5,-.5,1,-1].map(pt=>[Math.cos(a.yaw+pt)*B*.8,Math.sin(a.yaw+pt)*B*.8])];for(let pt=0;pt<it.length;pt++){let[mt,xt]=it[pt];if(Math.abs(mt)+Math.abs(xt)<.01)continue;let yt=a.pos[0]+mt,Wt=a.pos[1]+xt;if(D(yt,Wt)||H&&!D(a.pos[0],a.pos[1])&&Math.hypot(mt,xt)>0){if(pt>0&&pt<=2&&d>0){let ce=Math.atan2(xt,mt)-a.yaw;ce=Math.atan2(Math.sin(ce),Math.cos(ce)),a.yaw+=ce*.5}return a.pos=[yt,Wt,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let B=d*.6,it=Math.cos(a.yaw+O)*B,pt=Math.sin(a.yaw+O)*B;if(D(a.pos[0]+it,a.pos[1]+pt))return a.pos=[a.pos[0]+it,a.pos[1]+pt,a.pos[2]],a.yaw+=O*.5,!0}return!1},ix=()=>{if(ml.current)return;let a=performance.now(),M=d=>{let D=Math.min(.05,(d-a)/1e3);a=d;let H=De.current,O=Ae.current;if(!H||!O||xr.current.size===0){ml.current=0;return}xr.current.has("left")&&(H.yaw+=1.5*D),xr.current.has("right")&&(H.yaw-=1.5*D);let B=(xr.current.has("fwd")?1:0)-(xr.current.has("back")?1:0);B&&gl(H,O,1e3*D*B),zr(),ml.current=requestAnimationFrame(M)};ml.current=requestAnimationFrame(M)},Bo=(a,M)=>{if(M){let d=De.current;d&&Ae.current&&we.current==="walk"&&!xr.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?gl(d,Ae.current,250):a==="back"&&gl(d,Ae.current,-380),zr()),xr.current.add(a),ix()}else xr.current.delete(a)},xl=(a,M)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!D||we.current!=="walk"||(a.preventDefault(),Bo(D,M))},Zu=(0,Y.useRef)(xl);Zu.current=xl,(0,Y.useEffect)(()=>{if(ut!=="walk")return;let a=D=>{let H=D.target;return!!H&&(H.tagName==="INPUT"||H.tagName==="TEXTAREA"||H.tagName==="SELECT"||H.isContentEditable||H.tagName==="CANVAS")},M=D=>{a(D)||Zu.current(D,!0)},d=D=>{a(D)||Zu.current(D,!1)};return window.addEventListener("keydown",M),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",M),window.removeEventListener("keyup",d),xr.current.clear()}},[ut]);let rx=a=>{a!==ut&&(Gi(""),ss(!1),di.current=null,a==="walk"&&Ae.current&&!De.current&&(De.current=Il(Ae.current,le.current)),ht(a))},PS=()=>{!vr||!Bt.current||(qt(!0),setTimeout(()=>{try{let H=document.createElement("canvas");H.width=2400,H.height=1630;let O=H.getContext("2d"),B=Qo(e,{legs:et,lights:J,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:ft}),it=ut==="orbit"?wr(Bt.current,2400,1500):Cl(De.current,2400,1500,Br.current),pt={shadows:oe.current/100,cutaway:ut==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:2},mt=!1;if(Mi.current&&!Ue.current)try{let yt=Mi.current.capture(B,it,pt,2400,1500);O.drawImage(yt,0,0,2400,1500),ds(O,B,it,{...pt,glOverlay:!0,glKeep:!0}),mt=!0,requestAnimationFrame(()=>gr.current&&gr.current())}catch{mt=!1}mt||ds(O,B,it,pt),window.__millcutPicGl=mt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let xt=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(xt,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${zs(e.finishes,"fronts")} \xB7 Worktop: ${zs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${zs(e.finishes,"splashback")}`:""} \xB7 ${et?"Legs":"Plinth"}${J?` \xB7 Lights ${$}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=An.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),H.toBlob(yt=>{if(qt(!1),!yt){S("Sorry, this phone couldn't make the picture.");return}let Wt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ee({url:URL.createObjectURL(yt),blob:yt,name:`millcut-${Wt}.png`}),window.__millcutPic={blob:yt,name:`millcut-${Wt}.png`},S("")},"image/png")}catch{qt(!1),S("Sorry, this phone couldn't make the picture.")}},30))},ko=()=>{let a=Or.current;if(!a||!vr||!Bt.current||pe)return;let d=Math.max(200,a.clientWidth||Zt.w),D=Math.max(150,a.clientHeight||Zt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,B=Math.min(2,O/Math.max(d,D)),it=Math.round(d*B),pt=Math.round(D*B),mt=ut==="orbit"?wr({...Bt.current},it,pt):Cl({...De.current},it,pt,Br.current),xt={legs:et,lights:J,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:ft},yt=++Ze.current,Wt=um(e,Lh(et,J,ft));Ce.current={cam:mt,W:it,H:pt,opts:xt,dopts:{shadows:oe.current/100,cutaway:ut==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:B},extra:Lh(et,J,ft)},ci(!0),S("");let Xt=()=>{Ze.current===yt&&(ci(!1),S("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Ze.current!==yt)return;let ce;try{ce=Qo(e,xt)}catch{Xt();return}setTimeout(()=>{if(Ze.current===yt)try{let tt=document.createElement("canvas");tt.width=it,tt.height=pt;let dt=tt.getContext("2d");if(!dt){Xt();return}let wt={shadows:oe.current/100,cutaway:ut==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:B},kt=!1;if(Mi.current&&!Ue.current)try{let Qt=Mi.current.capture(ce,mt,wt,it,pt);dt.drawImage(Qt,0,0,it,pt),ds(dt,ce,mt,{...wt,glOverlay:!0,glKeep:!0}),kt=!0,requestAnimationFrame(()=>gr.current&&gr.current())}catch{kt=!1}kt||ds(dt,ce,mt,wt),window.__millcutPicGl=kt,setTimeout(()=>{Ze.current===yt&&tt.toBlob(Qt=>{if(Ze.current!==yt)return;if(!Qt){Xt();return}let _e=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";We(ue=>(ue&&URL.revokeObjectURL(ue.url),{url:URL.createObjectURL(Qt),blob:Qt,name:`millcut-render-${_e}.png`,w:it,h:pt,hash:Wt})),ci(!1)},"image/png")},0)}catch{Xt()}},20)},20))},yl=(0,Y.useRef)([]);yl.current=ze;let zo=()=>{yl.current.forEach(a=>URL.revokeObjectURL(a.url)),yl.current=[],Wn([]),ui(null)},sx=()=>{Le&&(yl.current.forEach(a=>{a.url!==Le.url&&URL.revokeObjectURL(a.url)}),Wn([Le]),He(!0))},ox=a=>new Promise((M,d)=>{let D=Ce.current;if(!D){d(new Error("no render"));return}try{let H=a==="open"?lm(e):e,O=Qo(H,{...D.opts,openId:null,openFronts:[]}),B=document.createElement("canvas");B.width=D.W,B.height=D.H;let it=B.getContext("2d");if(!it){d(new Error("no canvas"));return}let pt=ds(it,O,D.cam,D.dopts)||[],mt=new Set;pt.forEach(yt=>{let Wt=yt.tag&&yt.tag.unitId;Wt&&!mt.has(Wt)&&yt.pts.some(([Xt,ce])=>Xt>=0&&Xt<=D.W&&ce>=0&&ce<=D.H)&&mt.add(Wt)});let xt={};(O.appFaces||[]).forEach(yt=>{mt.has(yt.unitId)&&(xt[yt.kind]=(xt[yt.kind]||0)+1)}),B.toBlob(yt=>yt?M({blob:yt,inFrame:[...mt],drawn:xt}):d(new Error("blob")),"image/png")}catch(H){d(H)}}),_l=async a=>{let M=[];for(let d of a.images)try{M.push(d.dataUri?ym(d.dataUri):await(await fetch(d.url)).blob())}catch{}return M},zf=async a=>{if(!Kt||Dn)return;En(""),sn("");let M=Nl();if(!M){En(pm);return}if(typeof navigator<"u"&&navigator.onLine===!1){En(mm);return}let d=Ce.current;if(!d||Dh(Kt.hash,e,d.extra)){En(hm);return}let D=xe,H=Ih(D).calls;if(a!==!0){let it=fm(H);if(it){sn(it);return}}be(!0);let O=!!d.opts.lights,B=async(it,pt,mt)=>{let xt=await xm(it),yt=await gm({job:e,image:xt,key:M,prompt:pt,n:mt});return yt.ok&&Ul()&&dm(1),yt};try{let it=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",pt=Xt=>/png/.test(Xt.type)?"png":"jpg",mt=[],xt={mode:D,prompts:[],drawn:[],named:[]},yt=async(Xt,ce)=>{let tt=await ox(Xt),dt=Ph(e,{mode:Xt,lights:O,inFrame:tt.inFrame});return xt.prompts.push(dt),xt.drawn.push(tt.drawn),xt.named.push(cm(e,Xt,tt.inFrame).byKind),{cap:tt,prompt:dt,r:await B(tt.blob,dt,ce)}};if(D==="closed"||D==="open"){let{r:Xt}=await yt(D);if(!Xt.ok){En(Xt.msg);return}mt=(await _l(Xt)).map(ce=>({blob:ce}))}else{let Xt=D==="compare"?1:void 0,[ce,tt]=await Promise.all([yt("closed",Xt),yt("open",Xt)]),dt=[ce.r,tt.r].find(kt=>!kt.ok),wt=null;if(D==="compare"){let kt=await vm(ce.cap.blob,tt.cap.blob),Qt=Ph(e,{mode:"side",lights:O,inFrame:ce.cap.inFrame,inFrameOpen:tt.cap.inFrame});xt.prompts.push(Qt);let _e=await B(kt,Qt,1);if(_e.ok){let ue=await _l(_e);ue[0]&&(wt=await bm(ue[0]))}else if(!dt){En(_e.msg);return}}if(dt&&!wt){En(dt.msg);return}if(!dt){let kt=await _l(ce.r),Qt=await _l(tt.r);for(let _e=0;_e<Math.min(kt.length,Qt.length);_e++)mt.push({blob:await _m(kt[_e],Qt[_e]),label:D==="compare"?"Two renders joined":void 0})}wt&&mt.unshift({blob:wt,label:"One render, both halves"}),dt&&En("Only the one-render picture came back: "+dt.msg)}window.__millcutAiLast=xt;let Wt=mt.map((Xt,ce)=>({url:URL.createObjectURL(Xt.blob),blob:Xt.blob,label:Xt.label,name:`millcut-ai-render-${it}${D==="closed"?"":"-"+D}${mt.length>1?"-"+(ce+1):""}.${pt(Xt.blob)}`}));if(!Wt.length){En("Couldn't make the AI picture. Try again.");return}zo(),He(!1),Wn(Wt),ui(Wt[0])}catch{En("Couldn't make the AI picture. Try again.")}finally{be(!1)}},ax=()=>{zo(),He(!1),En(""),sn(""),ko()},lx=()=>{He(!1),zo(),be(!1),En(""),Ze.current++,ci(!1),We(a=>(a&&URL.revokeObjectURL(a.url),null))},vl=typeof navigator<"u"?navigator:{},LS=(()=>{if(!$t||!vl.canShare||typeof File>"u")return!1;try{return vl.canShare({files:[new File([$t.blob],$t.name,{type:"image/png"})]})}catch{return!1}})(),Hf=a=>{a&&im(a.blob,a.name,"Kitchen design")},Vf=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Ah(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[Gf,Wf]=(0,Y.useState)(!1),[Ju,cx]=(0,Y.useState)(!0),[Ku,ux]=(0,Y.useState)(!1),hx=async()=>{if(!Kt)return;let a=[...Ju?Oh(e.finishes):[],...Ku?["Coating: "+wh(e.finishes,e.walls.flatMap(M=>M.units||[]))]:[]];try{let M=a.length?await Em(Kt.blob,a):Kt.blob,d=Kt.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:M}],Ah(d,M,M.type||"image/png"),Wf(!1)}catch{S("Sorry, this phone couldn't make the supplier picture.")}},DS=()=>Hf($t),NS=()=>Vf($t),Ai=!!Le&&!Be,dx=(()=>{let a=Le||Kt;if(Ai)return!1;if(a&&nm())return!0;if(!a||!vl.canShare||typeof File>"u")return!1;try{return vl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,Y.useEffect)(()=>{if(_t||ge!=="half"){cn&&Ge(!1);return}let a=document.getElementById("three-body"),M=()=>{let D=document.getElementById("three-body"),H=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;Ge(O=>O===H?O:H)};M();let d=setTimeout(M,300);return a&&a.addEventListener("scroll",M,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",M)}}),(0,Y.useEffect)(()=>{if(!Kt)return;let a=()=>{let d=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!d||!D)return;let H=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,B=document.getElementById("tab-bar"),it=B&&getComputedStyle(B).display!=="none"?B.getBoundingClientRect():null,pt=it&&it.top>O/2?Math.min(O,it.top):O,mt=Math.max(0,-H.top),xt=Math.round(Math.min(H.bottom,pt)-Math.max(0,H.top));xt>=200&&Math.round(H.height)-xt>1?(d.style.bottom="auto",d.style.top=mt+"px",d.style.height=xt+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let M=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(M),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[Kt,Le]),!yr||!vr)return(0,w.jsx)("div",{style:{color:v.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let fx={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},vn=44,[br,Qu]=(0,Y.useState)(!1),[bl,Xf]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{Xf(!1)},[n,ot]);let[ju,px]=(0,Y.useState)(70);(0,Y.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),M=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,D=M&&d>M*.5?0:d;Math.abs(D-ju)>1&&px(D)});let Je=!_t&&!h&&Zt.w>=280,Un={width:52,height:52,borderRadius:26,border:"none",background:X?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:v.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Ml=(a,M,d)=>(0,w.jsx)("button",{type:"button","aria-label":d,style:{...Un,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),Bo(a,!0)},onPointerUp:()=>Bo(a,!1),onPointerLeave:()=>Bo(a,!1),onPointerCancel:()=>Bo(a,!1),children:M}),US=e.walls.some(a=>(a.units||[]).length>0),qf={width:44,height:44,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},th=a=>s({lights:!0,lightLevel:yn(Math.round(a),0,100)}),mx=(0,w.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,w.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:qf,onClick:()=>th($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,w.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>th(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:qf,onClick:()=>th(Math.floor($/10)*10+10),children:"+"})]}),eh=typeof window<"u"&&window.innerHeight<700,cs=typeof window<"u"&&window.innerHeight<500,nh=()=>{c&&c(),kr.current=!0},Yf=(0,Y.useRef)(null),[Ho,gx]=(0,Y.useState)(44),ih=(0,Y.useRef)(null),[$f,Zf]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=ih.current;if(!a){Zf(!1);return}let M=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Zf(B=>B===O?B:O)};d();let D=()=>{cancelAnimationFrame(M),M=requestAnimationFrame(d)};a.addEventListener("scroll",D,{passive:!0});let H=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(H){H.observe(a);for(let O of Array.from(a.children))H.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(M),a.removeEventListener("scroll",D),H&&H.disconnect(),window.removeEventListener("resize",D)}}),(0,Y.useEffect)(()=>{if(!fn)return;let a=Yf.current;if(!a)return;let M=0,d=()=>{let H=Math.round(a.getBoundingClientRect().height);H>0&&gx(O=>Math.abs(O-H)>1?H:O)};d();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(M),M=requestAnimationFrame(d)}):null;return D&&D.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(M),D&&D.disconnect(),window.removeEventListener("resize",d)}});let je={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:v.font.family},Jf=e.walls.flatMap((a,M)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:M}))).map((a,M)=>({...a,n:M+1})),rh=(a,M)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(D=>D.id===a?{...D,...M}:D)}))}),Kf=(a,M)=>s({finishes:{...e.finishes||ji,[a]:M}}),[sh,Qf]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(_t){Qf(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),B=O&&O.parentElement;if(!B)return;let it=B.getBoundingClientRect().top,pt=0;for(let xt of["tab-tip","top-bar"]){let yt=document.getElementById(xt);if(!yt)continue;let Wt=yt.getBoundingClientRect();Wt.height>0&&Wt.bottom>it&&Wt.top<it+120&&(pt=Math.max(pt,Wt.bottom))}let mt=Math.max(0,Math.round(pt-it));Qf(xt=>Math.abs(xt-mt)>1?mt:xt)};a();let M=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,H=document.getElementById("tab-tip");return D&&H&&D.observe(H),()=>{cancelAnimationFrame(d),clearTimeout(M),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),D&&D.disconnect()}});let us={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:600,fontFamily:v.font.family,cursor:"pointer"},tn=a=>({...us,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${v.text.accent}`:"2px solid transparent",background:a?v.fill.accentSubtle:v.fill.secondary}),Mr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},oh=_t&&!h&&ut==="orbit",xx=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),fn=oh&&(Zt.h>=480||xx),Sr=fn&&Zt.w>0&&Zt.w<760&&Zt.h<480,Hr=!_t&&!h&&!ot&&Je&&typeof window<"u"&&window.innerHeight>=window.innerWidth;Z.current=fn&&!Sr?10+Ho+12:0,zp(fn?Sr?56:62:0),Sr&&!ei&&(Ln.current=14),(0,Y.useEffect)(()=>{let a=Bt.current,M=Zn.current;if(!a||!M||a.dist!==M.dist||a.yaw!==M.yaw||a.elev!==M.elev)return;let d=Ae.current;if(!d)return;ks(Z.current);let D=Bs(d,le.current,Ee.current.w,il(Ee.current.w,Ee.current.h));Bt.current=D,Zn.current={...D},Jn()},[fn,Ho]);let Vo=(a,M,d)=>{let D=_t?Qn===a:Mn===a||a==="lights"&&Mn==="view";return(0,w.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":M,"data-active":D?"1":"0",style:{display:_t||D?"block":"none",marginTop:!_t&&a==="lights"?12:void 0,borderBottom:_t?`1px solid ${v.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,w.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":D,onClick:()=>hn(H=>H===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:v.text.primary,fontSize:15.5,fontWeight:700,fontFamily:v.font.family,textAlign:"left"},children:[(0,w.jsx)("span",{children:M}),(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:v.text.secondary},children:D?"\u25BE":"\u25B8"})]}):a==="lights"?(0,w.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:v.text.primary},children:M}):null,!_t||D?(0,w.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},jf=(0,w.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[Vo("colours","Colours",(0,w.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Jp.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:M})=>[a==="floor"?(0,w.jsx)(em,{finishes:e.finishes,onPick:d=>Kf(a,d)},a):(0,w.jsx)(wm,{surface:a,label:M,finishes:e.finishes,wrap:!0,onPick:d=>Kf(a,d)},a),a==="fronts"||a==="ends"?(0,w.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,w.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:Zp(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||ji,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:$p.map(d=>(0,w.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),Qp.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Th(e)===d,onClick:()=>s({wtBoard:d}),style:tn(Th(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),up.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":fh(e)===d,onClick:()=>s({wtT:d}),style:tn(fh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,w.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:tn((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Jf.length?(0,w.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,w.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),Jf.map(({o:a,wi:M,n:d})=>{let D=wp(a);return(0,w.jsxs)("div",{"data-door":a.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,w.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",Zo(M),": ",(xh.find(H=>H.v===D.col)||{label:"Your colour"}).label]}),(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Ll(xh,H=>H.label).map(H=>(0,w.jsx)("button",{type:"button","data-leaf-pick":H.v,"aria-pressed":D.col===H.v,"aria-label":H.label+" door",title:H.label,onClick:()=>rh(a.id,{leafCol:H.v}),style:{width:44,height:44,borderRadius:10,background:H.hex,cursor:"pointer",border:D.col===H.v?"3px solid "+v.text.accent:"1px solid "+v.border.strong,padding:0}},H.v)),(0,w.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,w.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:H=>rh(a.id,{leafCol:H.target.value}),style:{width:44,height:44,padding:2}})]}),(0,w.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":D.grain,onClick:()=>rh(a.id,{grain:D.grain?void 0:!0}),style:tn(D.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),Vo("view","View",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,w.jsx)(Eh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ut,onChange:a=>rx(a)}),(0,w.jsx)(Vs,{label:"Reset view",onClick:hl}),(0,w.jsx)(Gs,{label:"Show inside",value:Mt,onChange:At}),ei?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Vs,{label:"Open wardrobe",onClick:Ps}),(0,w.jsx)(Vs,{label:"Close wardrobe",onClick:Wu}),(0,w.jsx)(Gs,{id:"ward-elev-toggle",label:"Inside elevation",value:fi,onChange:os})]}):null,(0,w.jsx)(Gs,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:ft,onChange:Lt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,w.jsx)(Gs,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,w.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600,color:v.text.primary},children:"Base"}),(0,w.jsx)(Eh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:et?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,w.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),et?(0,w.jsx)(Vs,{label:"Look under",onClick:Z0}):null,(0,w.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,w.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,w.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6"}),(0,w.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:v.text.secondary,opacity:".5"})]}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,color:v.text.primary},children:"Shadows"}),(0,w.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Nt===0,onClick:()=>rt(0),style:tn(Nt===0),children:"Off"}),(0,w.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Nt===Os,onClick:()=>rt(Os),style:tn(Nt===Os),children:"Soft"}),(0,w.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Nt,"aria-label":"Shadow strength","aria-valuetext":Nt+"%",onChange:a=>rt(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:v.text.secondary,minWidth:36},children:[Nt,"%"]})]}),m?(0,w.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":st,title:"Wireframe: show edges only",onClick:()=>Tt(!st),style:tn(st),children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),Vo("people","People",(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,w.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,w.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,w.jsx)(Gs,{label:"People for scale",value:Ot.on,onChange:a=>It(a)})}),(0,w.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:El.map(a=>{let M=Ot.figs.filter(d=>d.type===a.type).length;return(0,w.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":M,"aria-label":"Add a "+a.label.toLowerCase()+" ("+M+" now)",disabled:Ot.figs.length>=yh,style:{...us,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ae.current,D=d?Rl(d,Ot.figs,e.ceiling):{x:0,y:0},H={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(D.x),y:Math.round(D.y),h:a.h};Vt({on:!0,figs:[...Ot.figs,H]})},children:["+ ",a.label,M?(0,w.jsxs)("span",{style:{fontWeight:700,color:v.text.accent},children:[" \xB7 ",M]}):null]},a.type)})}),Ot.figs.length?(0,w.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:Ot.figs.map(a=>(0,w.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Al(a,Ot.figs)}),(0,w.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Al(a,Ot.figs)+" height in mm",defaultValue:String(a.h),onFocus:M=>M.target.select(),onBlur:M=>{let d=Math.round(Number(M.target.value));isFinite(d)&&d>=Ap&&d<=Rp?Vt({...Ot,figs:Ot.figs.map(D=>D.id===a.id?{...D,h:d}:D)}):M.target.value=String(a.h)},onKeyDown:M=>{M.key==="Enter"&&M.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,w.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"mm"}),(0,w.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Al(a,Ot.figs),style:us,onClick:()=>{let M=Ot.figs.filter(d=>d.id!==a.id);Vt({...Ot,figs:M,on:M.length?Ot.on:!1})},children:"Delete"})]},a.id))}):null,(0,w.jsxs)("details",{id:"people-src",children:[(0,w.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:v.text.secondary},children:"Where the starting sizes come from"}),(0,w.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:v.text.secondary},children:El.map(a=>(0,w.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),Vo("lights","Lights",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[oh?null:(0,w.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":J,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:tn(J),children:[(0,w.jsx)(U0,{on:J,color:v.text.primary})," ",J?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),mx,(0,w.jsxs)("div",{style:{width:"100%"},children:[(0,w.jsx)(Dl,{id:"lp-main",label:"Room lights",on:J,onChange:()=>jt.current("main")}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)(rm,{dress:e.dress,hasIsland:xp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+v.border.default,background:"transparent",color:v.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),Vo("picture","Picture",(0,w.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[oh?(0,w.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,w.jsx)(Vs,{id:"make-picture-btn",label:pe?"Making picture\u2026":"Make picture",variant:"primary",disabled:pe,onClick:ko}),(0,w.jsxs)("div",{style:{fontSize:14,color:v.text.secondary},children:["Draws this view as a finished picture you can save or share",m?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),yx=(0,w.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":b,"aria-controls":"three-ctl",onClick:()=>W(!b),style:{...tn(b),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:v.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),b?"Hide controls":"Controls"]}),_x=a=>{let M=performance.now();wn.current={y:a.clientY,h:rl,cur:rl,vy:0,lastY:a.clientY,lastT:M,moved:!1,from:ge}},vx=a=>{let M=wn.current;if(!M)return;let d=a.clientY-M.y;if(!M.moved){if(Math.abs(d)<8)return;M.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let D=performance.now();M.vy=(a.clientY-M.lastY)/Math.max(1,D-M.lastT),M.lastY=a.clientY,M.lastT=D,M.cur=yn(M.h-d,Io,zu),re(M.cur)},tp=(a,M)=>{let d=wn.current;if(wn.current=null,!d||!d.moved)return;Re.current=!0,setTimeout(()=>{Re.current=!1},0);let D;!M&&d.vy>.5?D="peek":!M&&d.vy<-.5?D=d.from==="peek"?"half":"full":D=[["peek",Io],["half",xf],["full",zu]].reduce((O,B)=>Math.abs(B[1]-d.cur)<Math.abs(O[1]-d.cur)?B:O)[0],de(D),re(null)},bx=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Sl=a=>a==="lights"||a==="picture",Go=on&&(ge!=="peek"||!!x),Ns=!_t&&!h?(0,w.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":b||Go?"1":"0","data-snap":ge,"data-phone-sheet":Go?"1":"0",style:on&&(Go||!ti)?{position:"fixed",inset:0,display:Go?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:v.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:v.font.family,color:v.text.primary}:ti?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Po?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:16,border:"1px solid "+v.border.default,overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:Mf,height:Jt!==null?Jt:rl,display:Po?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Jt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",onPointerDown:_x,onPointerMove:vx,onPointerUp:a=>tp(a),onPointerCancel:a=>tp(a,!0),style:{flex:"0 0 auto",touchAction:"none",userSelect:"none",WebkitUserSelect:"none"},children:[(0,w.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":b,"aria-controls":"three-body","aria-label":b?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Re.current||de(ge==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,w.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,w.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:Zt.w<353||on?"wrap":void 0},children:[bx.map(([a,M])=>(0,w.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Sl(a),"aria-hidden":Sl(a)?"true":void 0,tabIndex:Sl(a)?-1:void 0,"aria-pressed":ge!=="peek"&&Mn===a,onClick:()=>{Re.current||(Oe(a),ge==="peek"&&de("half"))},style:{...tn(ge!=="peek"&&Mn===a),...Sl(a)?{display:"none"}:{},flex:Zt.w<353||on?"1 1 22%":"1 1 0",minWidth:on?64:Zt.w<353?44:0,minHeight:44,justifyContent:"center",padding:on?"0 8px":"0 2px",fontSize:Zt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+v.border.default},children:M},a)),(0,w.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Re.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...tn(!1),flex:Zt.w<353||on?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:Zt.w<420?13:15,border:"1px solid "+v.border.default},children:"+ Add"}),ge!=="peek"||on?(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Re.current||de("peek")},style:{...tn(!1),flex:on?"1 1 100%":"0 0 44px",minWidth:44,minHeight:on?56:44,justifyContent:"center",padding:0,fontSize:on?18:20,fontWeight:700},children:on?"Done":"\xD7"}):null]})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:ge==="half"&&cn&&Jt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:ge==="peek"&&Jt===null&&!ti?"none":"block"},children:jf}),ge==="half"&&cn&&Jt===null?(0,w.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+v.border.default,background:v.bg.base},children:(0,w.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Re.current||de("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,Wo=Math.max(As,Math.floor((Et.w||1200)*.5)),Vr=yn(Vn,As,Wo),Us=a=>{let M=Math.round(yn(a,As,Wo));Gn(M),Ke("millcut-3d-panel-w",String(M))},Mx=a=>{let M=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Us(Vr+M)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Us(Vr-M)):a.key==="Home"?(a.preventDefault(),Us(As)):a.key==="End"?(a.preventDefault(),Us(Wo)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),W(!1))},Sx=_t&&!h?(0,w.jsxs)(w.Fragment,{children:[Sn?(0,w.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":As,"aria-valuemax":Wo,"aria-valuenow":Math.round(Vr),onKeyDown:Mx,onPointerDown:a=>{Pe.current={x:a.clientX,w:Vr,cur:Vr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let M=Pe.current;M&&(M.cur=yn(M.w-(a.clientX-M.x),As,Wo),Gn(M.cur))},onPointerUp:()=>{let a=Pe.current;Pe.current=null,a&&Us(a.cur)},onPointerCancel:()=>{let a=Pe.current;Pe.current=null,a&&Us(a.cur)},onDoubleClick:()=>W(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:v.border.strong}})]}):(0,w.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>W(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,w.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Sn?"1":"0","data-width":Math.round(Vr),style:{display:Sn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Vr)}px`,width:Math.round(Vr),minWidth:0,boxSizing:"border-box",background:v.bg.base,border:`1px solid ${v.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${v.border.default}`},children:[(0,w.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,w.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,M])=>(0,w.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!te.current.on&&It(!0),hn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...us,minHeight:44,padding:"0 8px",fontSize:14},children:M},a))}),(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>W(!1),style:{...us,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:jf})]})]}):null,pi=vi&&n&&vr?vr.units.get(n):null,wx=a=>{Cs(!0),window.setTimeout(()=>{let M=document.getElementById("unit-panel-3d");if(!M)return;let d=[...M.querySelectorAll("label")].find(it=>a.test((it.textContent||"").trim())&&it.querySelector("input, select, button")),D=d?d.querySelector("input, select, button"):null,H=D||[...M.querySelectorAll("div, span")].find(it=>it.children.length===0&&a.test((it.textContent||"").trim()));if(!H)return;if(H.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||H,B=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+v.text.accent,window.setTimeout(()=>{O.style.boxShadow=B},1200)},60)},Fs=(a,M,d,D)=>(0,w.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>wx(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,cursor:"pointer",textAlign:"left"},children:[(0,w.jsx)("span",{style:{fontSize:12,color:v.text.secondary,lineHeight:"14px"},children:M}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),Tx=vi?(0,w.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":Ur?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary,animation:"side-in .18s ease-out"},children:[(0,w.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+v.border.default},children:[(0,w.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:pi?"Unit "+na(e,pi.u.id)+" \xB7 "+Pl(pi.u):"Unit"}),(0,w.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":Ur,onClick:()=>Cs(!Ur),style:{...us,fontSize:14},children:Ur?"Fewer options":"All options"}),(0,w.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>ul(),style:{...us,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),pi?(()=>{let a=ps(pi.u,e.ceiling),M=(pi.u.fittings||[]).length+qp(pi.u,e.ceiling);return(0,w.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+v.border.default},children:[Fs("width","Width",Math.round(pi.u.width)+" mm",/^Width/),Fs("height","Height",Math.round(a.height)+" mm",/^Height/),Fs("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),ph(pi.u.kind)&&!mh(pi.u)?null:(0,w.jsxs)(w.Fragment,{children:[Fs("style","Door style",fp(hp(e,pi.u)),/Door style|Doors and drawers/),Fs("handle","Handle",pp(dp(e,pi.u)),/Handle|Doors and drawers/)]}),Fs("extras","Extras",M?M+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,Xo=!!(U&&n&&!F&&ut==="orbit"&&U.ok(n)),qo=_t&&!h&&ut==="orbit",ah=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,lh={width:ah,height:ah,minWidth:ah,opacity:.9},ep=(0,w.jsxs)("div",{id:"zoom-extra-3d","data-cover":sh,style:Hr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+sh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,w.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Turn lights off":"Turn lights on",title:J?"Turn lights off":"Turn lights on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:"auto",minWidth:vn,height:vn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,w.jsx)("span",{children:J?"Turn lights off":"Turn lights on"})]}),(0,w.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:pe,onClick:ko,style:{...Un,width:"auto",minWidth:vn,height:vn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[pe?"\u2026":"\u{1F4F7}",(0,w.jsx)("span",{children:"Picture"})]})]}),np=(0,w.jsxs)("div",{id:"zoom-stack-3d","data-slim":Je?"1":"0","data-edge":qo?"1":void 0,style:Hr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:qo?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Je?6:10,bottom:(Je?6:10)+(rn?hi+(ot?0:mr):Tn&&!Xi&&!_n?(qn?qn+14:66)+Xn:Xn),display:"flex",flexDirection:Je&&!h?"column":h||Je||!_t?"row":"column",flexWrap:Je&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Je&&!h?Math.max(96,Zt.h-58-((Je?6:10)+(rn?hi+(ot?0:mr):Tn&&!Xi&&!_n?(qn?qn+14:66)+Xn:Xn))):void 0,gap:Je||!_t?3:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:qo?{...Un,...lh,fontSize:19}:Je?{...Un,width:vn,height:vn,fontSize:vn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=Bt.current;a&&Ti({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,w.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:qo?{...Un,...lh,fontSize:19}:Je?{...Un,width:vn,height:vn,fontSize:vn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=Bt.current;a&&Ti({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,w.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:qo?{...Un,...lh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Je?{...Un,width:vn,height:vn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Un,fontSize:13,fontWeight:700},onClick:hl,children:"Reset"}),!_t&&!h&&(n||z)?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:vn,height:vn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary},children:"\u{1F4A1}"}),(0,w.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:pe,onClick:ko,style:{...Un,width:vn,height:vn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:pe?"\u2026":"\u{1F4F7}"})]}):null]}),ip=ut==="orbit"&&!h&&!(z&&!_t)?(0,w.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Hr?{display:rn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:fn?{position:"absolute",left:10,bottom:10+(Tn&&!_n?qn?qn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Je?{position:"absolute",left:6,bottom:6+(rn?hi+(ot?0:mr):Tn&&!Xi&&!_n?(qn?qn+14:66)+Xn:Xn),display:rn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(rn?hi+(ot?0:mr):Tn&&!Xi&&!_n?(qn?qn+14:66)+Xn:Xn)+56,display:rn&&Zt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Sr?(0,w.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":br,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Qu(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:br?v.fill.primary:v.bg.base,color:br?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:["Views ",br?"\u25B4":"\u25BE"]}):null,Je&&!h?(0,w.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":br,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Qu(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:br?v.fill.primary:v.bg.base,color:br?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",order:2},children:["Views ",br?"\u25B4":"\u25BE"]}):null,!Je&&!Sr||h||br?(0,w.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,M])=>(0,w.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Ao===a,onClick:d=>{$0(a),Qu(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${M.toLowerCase()}`,style:{minWidth:vn,height:vn,padding:Je?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Je?.95:1,background:Ao===a?v.fill.primary:v.bg.base,color:Ao===a?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:M},a))}):null]}):null,rp=ei&&!h&&(!fn||ot),ch=ot&&!h,Yo=ch&&_n,sp=(0,w.jsxs)("div",{id:"unit-pop",ref:Sf,"data-docked":_n?"1":void 0,"data-collapsed":Yo&&!bl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,ju+16),bottom:10+Xn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:v.bg.base,border:`1px solid ${v.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:v.font.family,..._n?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:Yo?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Xi?{left:"auto",right:Math.max(56,ju+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[Yo?(0,w.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,w.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:v.fill.secondary,fontSize:13.5,fontWeight:600,color:v.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:un||"Selected unit"}),(0,w.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":bl,onClick:()=>Xf(a=>!a),style:{...je,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:bl?"Hide \u25BE":"Options \u25B4"}),(0,w.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...je,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>ul(),children:"\xD7"})]}):_n&&(un||Xo)?(0,w.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[un?(0,w.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:v.fill.secondary,fontSize:14,fontWeight:600,color:v.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:un}):null,Xo?(0,w.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!Yo||bl?(0,w.jsxs)(w.Fragment,{children:[!_t||Zt.h<500?(0,w.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>Nf(),style:{...je,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ei?"room":"kitchen"]}):null,p&&n?(0,w.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>p(n),style:{...je,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ei&&!rp?(0,w.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...je,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ps,children:"Open wardrobe"}):null,ei&&!rp?(0,w.jsx)("button",{type:"button",id:"change-inside-btn",style:{...je,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:ol,children:"Change the inside"}):null,ch?null:(0,w.jsx)("button",{type:"button",id:"open-all-btn",style:{...je,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:nh,children:"Open all"}),ch?null:(0,w.jsx)("button",{type:"button",id:"close-all-btn",style:{...je,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,w.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...je,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Wi(!1),g&&g()},children:"Edit"}),Yo?null:(0,w.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...je,position:Xi||_n?_n?"absolute":"static":"absolute",top:4,right:4,width:Xi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>ul(),children:"\xD7"}),A?(0,w.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:A}):null]}):null]}),Ex=(0,w.jsxs)("div",{ref:Lo,id:ot?"view3d-wrap-full":"view3d-wrap","data-port-h":ti?Co:void 0,style:ti?{position:"relative",flex:"0 0 auto",height:Co,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:ot?"60%":0,width:"100%",overflow:"hidden"},children:[(0,w.jsx)("canvas",{ref:Vu,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:ot?0:12,pointerEvents:"none"}}),(0,w.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Or,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:ot?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:K0,onPointerMove:Q0,onPointerUp:kf,onPointerCancel:kf,onKeyDown:a=>xl(a,!0),onKeyUp:a=>xl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,w.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),z?(()=>{let a=e.walls.flatMap(xt=>xt.units||[]).find(xt=>xt.id===z.id);if(!a)return null;let M=ph(a.kind)&&!mh(a),d=Math.max(160,Math.min(280,Zt.w-16)),D=Math.max(8,Math.min(Zt.w-d-8,z.x+8)),H=Math.max(120,Zt.h-16),O=Math.max(8,Math.min(Zt.h-8-Math.min(H,M?220:400),z.y+8)),B=Math.max(100,Zt.h-O-8),it=(xt,yt)=>{let Wt=0,Xt=[];G(tt=>{let dt=gp(tt,z.id,xt,yt);return Wt=dt.n,Xt=dt.kept,dt.job});let ce=()=>Xt.length?" Kept its own "+(xt==="handle"?"handle":"style")+": "+Xt.map(tt=>"unit "+na(e,tt)).join(", ")+".":"";setTimeout(()=>q({...z,done:(xt==="handle"?"Handles":xt==="height"?"Handle height":"Door style")+" copied to "+(yt==="all"?"every unit":yt+" units")+" ("+Wt+")."+ce()+" Undo puts it back."}),0)},pt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:14,cursor:"pointer"},mt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,w.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:xt=>xt.stopPropagation(),"data-app":M?"1":void 0,style:{position:"absolute",left:D,top:O,width:d,maxHeight:B,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,w.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",na(e,a.id)," \xB7 ",Pl(a)]}),(0,w.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>q(null),style:{...pt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),P?P(a.id):null,z.done&&z.done!=="remove?"?(0,w.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:v.text.secondary},children:z.done}):null,M?(0,w.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{q(null);let xt=e.walls.findIndex(yt=>(yt.units||[]).some(Wt=>Wt.id===a.id));r(xt,a.id)},style:pt,children:"Colour, type or size\u2026"}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(z.done!=="remove?"){q({...z,done:"remove?"});return}let xt=a.id;q(null),G(yt=>({...yt,walls:yt.walls.map(Wt=>({...Wt,units:(Wt.units||[]).filter(Xt=>Xt.id!==xt)}))}))},style:{...pt,color:v.text.danger||v.text.primary},children:z.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(M?[]:["handle","height","door"]).map(xt=>(0,w.jsxs)("div",{children:[(0,w.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:xt==="handle"?"Use this handle on":xt==="height"?"Use this handle height on":"Use this door style on"}),(0,w.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:mt.map(([yt,Wt])=>(0,w.jsx)("button",{type:"button",role:"menuitem","data-what":xt,"data-group":yt,onClick:()=>it(xt,yt),style:pt,children:Wt},yt))})]},xt)),M?null:(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{q(null);let xt=e.walls.findIndex(yt=>(yt.units||[]).some(Wt=>Wt.id===a.id));r(xt,a.id)},style:pt,children:"Change just this unit\u2026"})]})})():null,!ot&&!h?(0,w.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>zt(!0),style:{position:"absolute",top:_t?8:10+sh,right:on?98:10,minWidth:44,height:44,padding:_t?"0 12px":"0 10px",borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,w.jsx)(sm,{color:v.text.primary}),(0,w.jsx)("span",{children:"Full view"})]}):null,un&&!bf&&!_n?(0,w.jsx)("div",{id:"focus-label",style:{position:"absolute",left:rs&&Je&&!h?116:10,top:fn?10+Ho+8:_t&&!h&&ut==="orbit"||Je&&!h?62:10,right:fn&&Xo?"auto":rs&&!(Je&&!h)?ot?122:176:ot?10:58,maxWidth:fn&&Xo?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:v.font.family,background:X?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:v.text.primary,pointerEvents:"none"},children:un}):null,rs?(0,w.jsx)("button",{type:"button",id:"back-btn",onClick:Nf,style:{...Un,position:"absolute",...Je&&!h?{left:10}:{right:ot?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ti?null:Ns,pe&&!Kt?(0,w.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:v.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,Kt?(0,w.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:ot?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,w.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,w.jsx)("img",{id:"render-img",src:(Le||Kt).url,"data-ai":Le?"1":void 0,alt:Le?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":Kt.w,"data-h":Kt.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Dn?(0,w.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,w.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:v.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Ai&&ze.length>1?(0,w.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:ze.map((a,M)=>(0,w.jsx)("button",{type:"button",id:`ai-pick-${M+1}`,role:"radio","aria-checked":!!Le&&Le.url===a.url,"aria-label":`Picture ${M+1} of ${ze.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>ui(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Le&&Le.url===a.url?`3px solid ${An.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,w.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Ai?(0,w.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Le&&Le.label?(0,w.jsxs)("b",{id:"ai-pick-label",children:[Le.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",ze.length>1?` Pick the best of the ${ze.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,m&&!Ai&&!Dn&&eh?(0,w.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,w.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,w.jsx)("select",{id:"ai-mode-select",value:xe,onChange:a=>{mn(a.target.value),sn("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:Ch.map(a=>(0,w.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,w.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[xe==="side"?"about 50p":xe==="compare"?"about 20p":"about 25p",Ul()?" \xB7 "+Uh()+"/"+Nh+" used":""]})]}):null,m&&!Ai&&!Dn&&!eh?(0,w.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,w.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),Ch.map(a=>(0,w.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":xe===a.id,onClick:()=>{mn(a.id),sn("")},style:{...je,minHeight:cs?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:xe===a.id?`3px solid ${An.copperBtn}`:"1px solid #9a948c",background:xe===a.id?"#fff":"#3a3836",color:xe===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,w.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,m&&!Ai&&!Dn&&!eh?(0,w.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[xe==="closed"||xe==="open"?(0,w.jsxs)(w.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",am]}):xe==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",xe==="open"?" "+Ih("open").note:"",Ul()?` Test renders used: ${Uh()} of ${Nh}.`:""]}):null,Gt?(0,w.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsx)("span",{style:{flex:"1 1 220px"},children:Gt}),(0,w.jsx)("button",{type:"button",id:"ai-cap-go",style:{...je,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:()=>zf(!0),children:"Carry on"}),(0,w.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...je,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>sn(""),children:"Cancel"})]}):null,Kt&&Ce.current&&Dh(Kt.hash,e,Ce.current.extra)&&!Dn?(0,w.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsxs)("span",{style:{flex:"1 1 220px"},children:[Le?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,w.jsx)("button",{type:"button",id:"ai-rerender",style:{...je,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:ax,children:"Re-render"})]}):null,jn?(0,w.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:jn}):null,(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Ai?null:(0,w.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...je,flex:"1 1 100%",minHeight:cs?56:60,fontSize:20,fontWeight:800,border:"none",background:An.copperBtn,color:"#fff"},onClick:()=>Vf(Le||Kt),children:["\u2B07 ",Rh(Le?"Save picture":"Download picture","Save / share picture")]}),Ai?(0,w.jsx)("button",{type:"button",id:"ai-keep",style:{...je,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:sx,children:"\u2713 Keep this picture"}):null,Ai?(0,w.jsx)("button",{type:"button",id:"ai-discard",style:{...je,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{zo(),He(!1),En("")},children:ze.length>1?"Discard all":"Discard"}):null,m?(0,w.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Dn,style:{...je,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,...Le?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:An.copperBtn,color:"#fff"}},onClick:()=>zf(!1),children:Le?"Try again":Nl()?"Photo render":"Photo render (needs your own key)"}):null,m&&!Le&&!Dn&&!Nl()?(0,w.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Le&&!Ai?(0,w.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...je,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{zo(),He(!1),En("")},children:"Plain render"}):null,dx?(0,w.jsx)("button",{type:"button",id:"render-share",style:{...je,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Hf(Le||Kt),children:"Share"}):null,m&&!Ai&&!Le?(0,w.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Gf,"aria-describedby":"export-supplier-why",style:{...je,flex:"1 1 auto",minHeight:cs?44:52,border:"2px solid "+An.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Wf(a=>!a),children:["Export for supplier",(0,w.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,m&&Gf&&!Le?(0,w.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,w.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,w.jsx)(Dl,{id:"sup-brand-switch",label:"Show worktop brand",on:Ju,onChange:cx,hint:Ju?Oh(e.finishes)[0]:void 0}),(0,w.jsx)(Dl,{id:"sup-coat-switch",label:"Show door coating",on:Ku,onChange:ux,hint:Ku?wh(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,w.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,w.jsx)("input",{id:"sup-brand",defaultValue:Fl(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||ji,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,w.jsx)("input",{id:"sup-range",defaultValue:Fl(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||ji,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,w.jsxs)("button",{type:"button",id:"sup-export-go",style:{...je,minHeight:52,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:hx,children:["\u2B07 ",Rh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,w.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...je,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:lx,children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,Xo&&!_n?(0,w.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:fn?10+Ho+8:_t&&!h&&ut==="orbit"&&un?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:v.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,F?(0,w.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:fn?10+Ho+8+(un?48:0):_t&&!h&&ut==="orbit"&&un?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:F.includes("\u26A0")?"#c0392b":v.fill.primary,color:v.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:v.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:F}):null,Tn?_n?yf?(0,mf.createPortal)(sp,yf):null:sp:null,rn?(0,w.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":Zt.h<320?"1":"0","data-size":on?"full":_i?"big":"peek",style:on?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:v.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:ot?0:mr,height:hi,display:"flex",flexDirection:"column",zIndex:6,background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,w.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,w.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":_i?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Rs.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let M=Rs.current;if(Rs.current=null,M===null)return;let d=a.clientY-M;d<-20?Wi(!0):d>20?Wi(!1):Wi(!_i)},children:(0,w.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,w.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":_i,onClick:()=>{if(on){f&&f();return}Wi(!_i)},style:{flex:"0 0 auto",minHeight:on?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:on?"Done":_i?"Smaller":"Expand"})]}),(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:ot?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,_t&&!h&&ut==="orbit"?(0,w.jsxs)(w.Fragment,{children:[fn?(0,w.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Sr?(0,w.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,w.jsxs)("div",{id:"pin-top-3d",ref:Yf,"data-compact":Sr?"1":void 0,style:fn?{position:"absolute",left:10,top:10,...Sr?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:rs?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-actions-3d",ref:ih,className:"pin-scroll-3d",style:fn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...$f?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:fn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:pe,onClick:ko,style:{...tn(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:pe?"Making picture\u2026":"Make picture"}),(0,w.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...tn(J),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,w.jsx)(U0,{on:J,color:v.text.primary})," ",J?"Turn lights off":"Turn lights on"]})]}),fn?(0,w.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:fn?"nowrap":"wrap",flex:"0 0 auto",gap:4,pointerEvents:"auto"},children:[ei?(0,w.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":V0(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Ps,style:{...tn(!1),...Mr},children:"Open wardrobe"}):null,ei?(0,w.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:ol,style:{...tn(!1),...Mr},children:"Change the inside"}):null,(0,w.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:nh,style:{...tn(!1),...Mr},children:"Open doors"}),ei?(0,w.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":fi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>os(!fi),style:{...tn(fi),...Mr},children:"Inside elevation"}):null,(0,w.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...tn(!1),...Mr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,w.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...tn(!!i),...Mr},children:"Sizes"}):null,(0,w.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>At(!Mt),style:{...tn(Mt),...Mr},children:"Inside"}),(0,w.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":Ot.on,title:"People for scale",onClick:()=>It(!Ot.on),style:{...tn(Ot.on),...Mr},children:"People"}),(0,w.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:hl,style:{...tn(!1),...Mr},children:"Reset view"})]}):null]}),fn&&$f?(0,w.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=ih.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Sr?38:44,width:34,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Hr?null:ip,ut==="orbit"?(0,w.jsxs)(w.Fragment,{children:[Hr?null:np,!_t&&!h&&!Hr&&V&&!n&&!z&&!(Zt.w>0&&Zt.w<300)?(0,w.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Je?84:10,bottom:(Je?6:10)+(rn?hi+(ot?0:mr):Tn&&!Xi&&!_n?(qn?qn+14:66)+Xn:Xn),zIndex:5},children:V}):null,!Hr&&!_t&&!h&&!n&&!z&&!b?ep:null]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Ds==="small"?"Map. Tap to enlarge":Ds==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:q0,style:Ds==="off"?{...Un,position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:Ds==="small"?Math.min(100,Zt.w*.28):150,height:Ds==="small"?Math.min(80,Zt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Ds==="off"?"\u{1F5FA}":""}),(0,w.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(rn?hi+(ot?0:mr):Xn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Ml("left","\u25C0","Turn left"),Ml("fwd","\u25B2","Walk forward"),Ml("back","\u25BC","Walk back"),Ml("right","\u25B6","Turn right")]})]})]}),wl=!_t&&!h&&m?(0,w.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,w.jsx)(Mm,{id:"phone-price-job",compact:!0})}):null,Ax=!ot&&(!_t||T)?(0,w.jsxs)("div",{id:"three-top","data-phone-price":wl?"1":void 0,style:{...fx,margin:"0 0 6px",flex:"0 0 auto"},children:[wl?(0,w.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,T,wl]}):null,op=(0,w.jsxs)("div",{id:"view3d-layout",ref:I,style:h?{display:"flex",width:"100%",height:"100%"}:ot?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:on?"calc(100dvh - 140px)":Et.h||520},children:[(0,w.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:Ax,Ex,Hr&&ut==="orbit"&&!(z&&!_t)?(0,w.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,w.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:ip}),V&&!n&&!z?(0,w.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:V}):null,(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:np}),!n&&!z&&!b?(0,w.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":Yt,onClick:()=>Dt(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:Yt?v.fill.primary:v.bg.base,color:Yt?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",Yt?"\u25B4":"\u25BE"]}):null]}),Yt&&!n&&!z&&!b?(0,w.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[ep,(0,w.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Dt(!1),zt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ei&&!h&&!fn&&!ot?(0,w.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,w.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Ps,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:ol,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,w.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Wu,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":fi,onClick:()=>os(!fi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:fi?v.fill.accentSubtle:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ti&&Ns?(0,w.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:on&&Go&&typeof document<"u"?(0,mf.createPortal)(Ns,document.body):Ns}):null,on&&!h&&!ot?(0,w.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Oe("colours"),de("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,on&&!ti&&Ns?Ns:null,ot&&!h?(0,w.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+v.border.weak,background:v.bg.base,boxSizing:"border-box",width:"100%"},children:ei?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"full-ward-open",onClick:Ps,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,w.jsx)("button",{type:"button",id:"full-ward-close",onClick:Wu,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,w.jsx)("button",{type:"button",id:"full-ward-inside",onClick:ol,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,w.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":fi,onClick:()=>os(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:fi?v.fill.primary:v.fill.secondary,color:fi?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"full-open-all",onClick:nh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,w.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,w.jsx)("button",{type:"button",id:"full-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:J?v.fill.accentSubtle:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:J?"Lights off":"Lights on"}),(0,w.jsx)("button",{type:"button",id:"full-reset",onClick:()=>hl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,sl?(0,w.jsx)("div",{id:"unit-pop-dock",ref:O0,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:_n?ot?"0 6px 6px":"6px 0 78px":0}}):null,ei&&!h&&!ot&&fi&&sl?(0,w.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,w.jsx)(Bh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(M=>M.id===n)):-1,selId:n,onClose:()=>os(!1)})}):null]}),vi?Tx:Sx]});return(0,w.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!ot&&!_t&&!h&&V&&Zt.w>0&&Zt.w<300?(0,w.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,ot?(0,w.jsx)(om,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{zt(!1),Wi(!1)},title:(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?yx:null,T,wl]}),children:op}):op,Ro?(0,w.jsx)("div",{style:{fontSize:15,color:v.text.danger,marginTop:6},children:Ro}):null,ei&&!h&&!ot&&fi&&!sl?(0,w.jsx)(Bh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(M=>M.id===n)):-1,selId:n,onClose:()=>os(!1)}):null]})}var Y,mf,w,yn,pf,As,R0,C0,I0,P0,L0,D0,TS,ja,RS=Gr(()=>{Bx();jp();Vx();Hx();Y=Qi(uh()),mf=Qi(Rx());tm();Tp();zx();Cx();ra();Ix();Tm();Ox();Am();ra();kx();Lx();Dx();Px();Fx();Nx();Rm();Vp();A0();w=Qi(Hs()),yn=(i,t,e)=>Math.max(t,Math.min(e,i)),pf=900,As=240,R0=72,C0=264,I0=.006,P0=.005,L0=.05,D0=1.4,TS=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,ja=(i,t,e)=>i+(t-i)*e});RS();export{D0 as ELEV_MAX,L0 as ELEV_MIN,P0 as ORBIT_ELEV,I0 as ORBIT_YAW,AS as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

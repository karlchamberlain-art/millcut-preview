import{$ as Rm,B as mm,C as Jx,D as gm,E as Nl,I as Ih,J as Ph,K as xm,L as ym,M as Lh,N as _m,O as Dh,P as Nh,Q as vm,R as Uh,S as Ul,T as Fh,U as bm,V as Mm,W as Sm,X as wm,Y as Tm,Z as Em,_ as Am,a as Dl,aa as Cm,b as fm,ba as Im,c as Zx,ca as Kx,ga as Pm,ia as Qx,z as pm}from"./chunk-R5IVHIZL.js?v=vf36c44f";import{H as um,I as Yx,a as Bx,k as Ll,ka as hm,m as lm,ma as Rh,na as dm,pa as Ch,qa as $x}from"./chunk-QCUHFGIE.js?v=vf36c44f";import"./chunk-C26M2FBR.js?v=vf36c44f";import{$b as yh,$c as Cp,$e as $p,$h as Eh,Aa as vp,Ad as Dp,Ai as Ah,Ba as Hx,Bd as vh,Bi as Gs,Cd as Np,Ce as Hp,Ci as cm,Dd as Rl,Ed as Gx,F as pp,Fd as Up,Gd as Fp,Hd as Op,He as qx,Id as Bp,Ih as im,Jd as kp,Kh as rm,Lh as Th,Md as Wx,Me as Ko,Mh as sm,Nb as bp,Ne as Vp,Nh as ia,Ob as Mp,Oc as Jo,Pb as Sp,Pc as Ii,Pe as Qo,Ph as om,Qe as ji,Qh as tr,R as ph,Re as jo,Sb as wp,Se as Cl,Sh as zs,Tb as Tp,Te as Gp,Tg as nm,Ue as Wp,Ug as na,V as kx,Ve as Os,Wb as Ep,We as Xp,Xb as Ap,Xd as bh,Xe as qp,Yb as Vx,Ye as ds,Ze as fs,Zf as Pl,_ as mh,_d as Mh,_e as Yp,_h as am,a as hh,aa as gh,ac as Rp,af as Bs,bf as ks,cf as Zp,df as Jp,dg as Qp,ea as xh,ee as zp,ef as Sh,ff as Il,fg as wh,gf as ta,he as Xx,hf as ea,hi as ra,if as Kp,ja as zx,kg as jp,l as dh,m as hp,n as dp,ng as tm,ni as Hs,o as fh,oc as Zo,og as ps,p as fp,pi as An,qi as sa,ra as mp,rg as em,sa as gp,ta as xp,ua as yp,ud as _h,vd as El,wd as Ip,xd as Pp,xi as Vs,yd as Lp,za as _p,zd as Al}from"./chunk-RGDQRDJS.js?v=vf36c44f";import{a as Wr,c as Qi,d as an}from"./chunk-AZRONB6N.js?v=vf36c44f";function Lm(i,t,e){if(t==="match"){let r=e&&e.fronts||tr.fronts;return/^(tex|metal|glass|tng):/.test(r)?tr.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?fh(t,dp,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):fh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:om(t))}function jx({surface:i,c:t,finishes:e,style:n}){let r=(0,Xr.useRef)(null),[s,o]=(0,Xr.useState)(typeof IntersectionObserver>"u");return(0,Xr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Rn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?Lm(i,t,e):"#d9d5cc"}})}function ty({surface:i,label:t,cur:e,onPick:n}){let r=sa(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!ia[i].some(g=>g.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Xr.useState)(o);(0,Xr.useEffect)(()=>{u(o)},[o]);let p=(g,f=s)=>{let x=Oh(g);x&&n(i==="walls"&&f?"tng:"+x:x)};return(0,Rn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Rn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Rn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:g=>{u(g.target.value),p(g.target.value)},onChange:g=>{u(g.target.value),p(g.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Rn.jsx)("span",{children:"Pick any colour"})]}),(0,Rn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:g=>{let f=g.target.value;u(f);let x=Oh(f);x&&p(x)},onBlur:()=>{let g=Oh(c);g?(u(g),p(g)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Rn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>p(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function Dm({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=sa(),o=((e||tr)[i]||tr[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=Ll(ia[i].filter(f=>!f.dup||f.c.toLowerCase()===o),f=>f.name),g=i==="walls"||i==="fronts";return(0,Rn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Rn.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Rn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(f=>{let x=f.c.toLowerCase()===o;return(0,Rn.jsxs)("button",{type:"button","data-swatch":i,"data-value":f.c,"aria-pressed":x,"aria-label":`${t}: ${f.name}`,onClick:()=>r(f.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Rn.jsx)(jx,{surface:i,c:f.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Rn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:Lm(i,f.c,e),border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Rn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:x?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:f.name})]},f.c)})}),g?(0,Rn.jsx)(ty,{surface:i,label:t,cur:o,onPick:r}):null]})}var Xr,Rn,Oh,Nm=Wr(()=>{Xr=Qi(hh());lm();cm();ra();fp();Rn=Qi(Hs());Oh=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function Fl(i){let t=(i&&i.worktop||"").toLowerCase(),e=ia.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:zs(i,"worktop")}}function Bh(i){let t=Fl(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function ey(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),x=g+o*2,_=s+o*2,T=Math.round(8*r);i.beginPath(),i.moveTo(f+T,c),i.arcTo(f+x,c,f+x,c+_,T),i.arcTo(f+x,c+_,f,c+_,T),i.arcTo(f,c+_,f,c,T),i.arcTo(f,c,f+x,c,T),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+o,c+o),c+=_+l}),i.restore()}function Um(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),ey(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var Fm=Wr(()=>{ra()});function kh({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>bh(R))),[s,o]=(0,oa.useState)(-1);(0,oa.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,oa.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,me.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,f=Math.max(1,g.length),x=Math.max(i.ceiling,1),_=640,T=40,m=16,y=26,E=Math.min((_-T-12)/f,300/x),D=m+x*E+y,A=h=>T+h*E,P=h=>m+(x-h)*E,C=(g.units||[]).filter(h=>bh(h)).slice().sort((h,R)=>h.from-R.from);return(0,me.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,me.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,me.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,me.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",Zo(h)]},h)),(0,me.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,me.jsxs)("svg",{viewBox:"0 0 "+_+" "+D,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+Zo(u.wi),children:[(0,me.jsx)("line",{x1:A(0),y1:P(0),x2:A(f),y2:P(0),stroke:"#555",strokeWidth:1.5}),(0,me.jsx)("line",{className:"ward-elev-scale",x1:A(0)-6,y1:P(0),x2:A(0)-6,y2:P(x),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(x/500)+1},(h,R)=>R*500).map(h=>(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:A(0)-10,y1:P(h),x2:A(0)-6,y2:P(h),stroke:"#1f4f7a"}),(0,me.jsx)("text",{x:A(0)-12,y:P(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,me.jsx)("line",{x1:A(0),y1:P(x),x2:A(f),y2:P(x),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),C.map(h=>{let R=ps(h,i.ceiling),G=R.bottom,U=R.bottom+R.height,V=18,Z=h.from+V,v=h.from+h.width-V,X=G+V,nt=U-V,J=Mh(h,i.ceiling),$=v-Z;return(0,me.jsxs)("g",{className:"ward-elev-bay","data-items":J.length,children:[(0,me.jsx)("rect",{x:A(h.from),y:P(U),width:h.width*E,height:R.height*E,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,me.jsx)("rect",{x:A(Z),y:P(nt),width:$*E,height:(nt-X)*E,fill:"#fbf8f2"}),J.map(j=>{let K=Z+(j.x??0),ut=j.w!==void 0||j.x!==void 0?Math.min(v,K+(j.w??$)):v,vt=X+j.z;if(j.kind==="shelf")return(0,me.jsx)("rect",{x:A(K),y:P(vt+18),width:(ut-K)*E,height:Math.max(1.5,18*E),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,me.jsxs)("g",{className:"ward-elev-rail",children:[(0,me.jsx)("line",{x1:A(K),y1:P(vt),x2:A(ut),y2:P(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,me.jsx)("circle",{cx:A(K),cy:P(vt),r:2.5,fill:"#5d6770"}),(0,me.jsx)("circle",{cx:A(ut),cy:P(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,te=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+6),y:P(vt+(at+1)*te-8),width:(ut-K-12)*E,height:(te-8)*E,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,me.jsx)("rect",{x:A((K+ut)/2-40),y:P(vt+at*te+te*.6),width:80*E,height:Math.max(1,12*E),fill:"#7e858c"})]},at))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,te=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K),y:P(vt+at*te+16),width:(ut-K)*E,height:Math.max(1.2,16*E),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-K)/150)))},(Vt,Yt)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+16+Yt*150),y:P(vt+at*te+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]}),(0,me.jsx)("rect",{x:A(K+74+Yt*150),y:P(vt+at*te+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]})]},Yt))]},at))},j.id)}if(j.kind==="basket")return(0,me.jsx)("rect",{x:A(K+10),y:P(vt+(j.h??160)),width:(ut-K-20)*E,height:(j.h??160)*E,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(K+6),y:P(vt+18),width:(ut-K-12)*E,height:18*E,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-K)/70)))},(Pt,te)=>(0,me.jsx)("rect",{x:A(K+24+te*((ut-K-48)/Math.max(3,Math.min(8,Math.floor((ut-K)/70))))),y:P(vt+10),width:24*E,height:Math.min(520,vt-X-30)*E,fill:["#2e3948","#4d5259","#9e8f77"][te%3]},te))]},j.id);if(j.kind==="divider"){let Pt=Z+(j.x??$/2);return(0,me.jsx)("rect",{x:A(Pt-9),y:P(vt+(j.h??960)),width:18*E,height:(j.h??960)*E,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),J.filter(j=>j.kind!=="divider").map(j=>(0,me.jsx)("text",{className:"ward-elev-h",x:A(v)-3,y:P(X+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(X+j.z)},"h"+j.id)),(0,me.jsx)("text",{x:A(h.from+h.width/2),y:P(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,me.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:C.map(h=>h.width+" mm: "+Mh(h,i.ceiling).map(R=>zp(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var oa,me,Om=Wr(()=>{oa=Qi(hh());Cp();ra();Xx();me=Qi(Hs())});function ny(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ry(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qg(){let i=lo("canvas");return i.style.display="block",i}function Vd(...i){let t="THREE."+i.shift();co?co("log",t,...i):console.log(t,...i)}function Yg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Yg(i);let t="THREE."+i.shift();if(co)co("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Yg(i);let t="THREE."+i.shift();if(co)co("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in Bm||(Bm[t]=!0,ae(...i))}function $g(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function $a(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function sy(i,t){return(i%t+t)%t}function Hh(i,t,e){return(1-e)*i+e*t}function Ru(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ay(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function ly(){let i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:zm,fromXYZ:Hm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:zm,fromXYZ:Hm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}function Pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function Zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function id(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xs.fromArray(i,s);let l=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=t.dot(xs),u=e.dot(xs),p=n.dot(xs);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function Ty(i,t,e,n,r,s,o,l){let c;if(t.side===Pn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===hr,l),c===null)return null;ec.copy(l),ec.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ec);return u<e.near||u>e.far?null:{distance:u,point:ec.clone(),object:i}}function nc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,$l),i.getVertexAttribute("position",c,Zl),i.getVertexAttribute("position",u,Jl);let p=Ty(i,t,e,n,$l,Zl,Jl,eg);if(p){let g=new it;ya.getBarycoord(eg,$l,Zl,Jl,g),r&&(i.getVertexAttribute("uv",l,Kl),i.getVertexAttribute("uv",c,Ql),i.getVertexAttribute("uv",u,jl),p.uv=new fe().addScaledVector(Kl,g.x).addScaledVector(Ql,g.y).addScaledVector(jl,g.z)),s&&(i.getVertexAttribute("uv1",l,Kl),i.getVertexAttribute("uv1",c,Ql),i.getVertexAttribute("uv1",u,jl),p.uv1=new fe().addScaledVector(Kl,g.x).addScaledVector(Ql,g.y).addScaledVector(jl,g.z)),o&&(i.getVertexAttribute("normal",l,Qm),i.getVertexAttribute("normal",c,jm),i.getVertexAttribute("normal",u,tg),p.normal=new it().addScaledVector(Qm,g.x).addScaledVector(jm,g.y).addScaledVector(tg,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new it,materialIndex:0};ya.getNormal($l,Zl,Jl,f.normal),p.face=f,p.barycoord=g}return p}function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(sg(r))r.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(sg(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let r in n)t[r]=n[r]}return t}function sg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ry(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function eo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qg(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function Py(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Ly(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=Qg(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=Py(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function og(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ag(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function lg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Yd(i,t,e,n){let r=Hy(n);switch(e){case Fd:return i*t;case $c:return i*t/r.components*r.byteLength;case Zc:return i*t/r.components*r.byteLength;case is:return i*t*2/r.components*r.byteLength;case Jc:return i*t*2/r.components*r.byteLength;case Od:return i*t*3/r.components*r.byteLength;case Hi:return i*t*4/r.components*r.byteLength;case Kc:return i*t*4/r.components*r.byteLength;case Ha:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:case eu:return Math.max(i,16)*Math.max(t,8)/4;case Qc:case tu:return Math.max(i,8)*Math.max(t,8)/2;case nu:case iu:case su:case ou:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ru:case Xa:case au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _u:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mu:case Su:case wu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tu:case Eu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case Au:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hy(i){switch(i){case Kn:case Ld:return{byteLength:1,components:1};case _o:case Dd:case zi:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case ki:case Xc:case li:return{byteLength:4,components:1};case Nd:case Ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var fg,yd,pg,bs,mg,xo,hr,Pn,ai,Ms,yo,_d,vd,bd,gg,Ss,xg,yg,_g,vg,bg,Mg,Sg,wg,Md,Sd,Tg,Eg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,dc,fc,pc,oo,mc,gc,xc,yc,Gc,Ng,Ug,dr,wd,Td,Ed,Ba,Ad,Rd,Cd,Id,Ur,ns,ka,za,Bi,ir,_c,rn,Wc,Pd,$n,Fg,ws,Kn,Ld,Dd,_o,Xc,ki,li,zi,qc,Yc,Ts,Nd,Ud,Fd,Od,Hi,rr,fr,$c,Zc,is,Jc,Kc,Ha,Va,Ga,Wa,Qc,jc,tu,eu,nu,iu,ru,su,ou,Xa,au,lu,cu,uu,hu,du,fu,pu,mu,gu,xu,yu,_u,vu,bu,Mu,Su,wu,Tu,Eu,qa,Au,fa,vc,cc,ud,hd,dd,fd,Og,Ya,Bg,Vi,Cn,pa,ma,Ne,uc,kg,zg,Hg,Vg,Bd,Gg,Wg,kd,zd,Xg,Hd,xi,ao,iy,Bm,co,Zg,sr,Fn,zh,bc,$d,fe,or,Zd,it,Vh,km,Jd,he,Gh,zm,Hm,Se,Ws,Mc,cy,uo,uy,Xh,kn,Kd,Ve,Sc,si,ga,wc,Vc,ke,Xs,Pi,hy,dy,qr,Ol,ii,Vm,Gm,ar,xa,fy,Wm,qs,Er,Bl,aa,py,my,Xm,qm,Ym,$m,gy,Ys,qh,Yh,$h,zn,Fi,xy,ho,Jg,Li,ms,se,On,vs,Di,Ar,Jh,Rr,$s,Zs,Zm,Kh,Qh,jh,td,ed,nd,ya,lr,Cr,Ni,kl,Js,Ks,Qs,Yr,$r,gs,la,zl,Hl,xs,yy,pn,Vl,_y,Oi,_a,va,In,vy,ca,rd,Jr,by,gi,sd,js,ri,ua,er,Gl,Wl,cr,od,My,Sy,Ui,wy,Lr,Ir,ad,Xl,ql,Tc,Ec,Jm,ys,Yl,Km,$l,Zl,Jl,Qm,jm,tg,Kl,Ql,jl,ld,tc,eg,ec,ln,ba,Ma,to,ng,ic,ig,Ey,ha,da,Sa,_s,Ay,rc,Kr,rg,Ac,wa,Ta,Dr,Ea,Aa,Qr,Ra,Kg,Cy,Iy,ur,Rc,Nr,Ca,Ia,Cc,Ic,jr,Pc,Lc,Dc,Nc,oi,ts,Uc,Fc,Oc,Pa,es,Bc,hc,kc,jg,fo,no,zc,La,po,Da,cd,cg,ug,Na,oc,ac,nr,Ua,Zr,hg,dg,Bn,pd,Fa,Oa,md,mo,io,ro,go,Hc,Xd,Dy,qd,Ny,Uy,Fy,Oy,By,ky,zy,lc,gd,$e,ow,Qd,xd,jd=Wr(()=>{fg=0,yd=1,pg=2,bs=1,mg=2,xo=3,hr=0,Pn=1,ai=2,Ms=0,yo=1,_d=2,vd=3,bd=4,gg=5,Ss=100,xg=101,yg=102,_g=103,vg=104,bg=200,Mg=201,Sg=202,wg=203,Md=204,Sd=205,Tg=206,Eg=207,Ag=208,Rg=209,Cg=210,Ig=211,Pg=212,Lg=213,Dg=214,dc=0,fc=1,pc=2,oo=3,mc=4,gc=5,xc=6,yc=7,Gc=0,Ng=1,Ug=2,dr=0,wd=1,Td=2,Ed=3,Ba=4,Ad=5,Rd=6,Cd=7,Id=300,Ur=301,ns=302,ka=303,za=304,Bi=1e3,ir=1001,_c=1002,rn=1003,Wc=1004,Pd=1005,$n=1006,Fg=1007,ws=1008,Kn=1009,Ld=1010,Dd=1011,_o=1012,Xc=1013,ki=1014,li=1015,zi=1016,qc=1017,Yc=1018,Ts=1020,Nd=35902,Ud=35899,Fd=1021,Od=1022,Hi=1023,rr=1026,fr=1027,$c=1028,Zc=1029,is=1030,Jc=1031,Kc=1033,Ha=33776,Va=33777,Ga=33778,Wa=33779,Qc=35840,jc=35841,tu=35842,eu=35843,nu=36196,iu=37492,ru=37496,su=37488,ou=37489,Xa=37490,au=37491,lu=37808,cu=37809,uu=37810,hu=37811,du=37812,fu=37813,pu=37814,mu=37815,gu=37816,xu=37817,yu=37818,_u=37819,vu=37820,bu=37821,Mu=36492,Su=36494,wu=36495,Tu=36283,Eu=36284,qa=36285,Au=36286,fa=2300,vc=2301,cc=2302,ud=2303,hd=2400,dd=2401,fd=2402,Og=3200,Ya=0,Bg=1,Vi="",Cn="srgb",pa="srgb-linear",ma="linear",Ne="srgb",uc=7680,kg=519,zg=512,Hg=513,Vg=514,Bd=515,Gg=516,Wg=517,kd=518,zd=519,Xg=35044,Hd="300 es",xi=2e3,ao=2001;iy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(iy.Float16Array=Float16Array);Bm={},co=null;Zg={[dc]:dc,[pc]:xc,[mc]:mc,[oo]:gc,[fc]:fc,[xc]:pc,[yc]:yc,[gc]:oo},sr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=Math.PI/180,bc=180/Math.PI;$d=class $d{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$d.prototype.isVector2=!0;fe=$d,or=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],p=n[r+2],g=n[r+3],f=s[o+0],x=s[o+1],_=s[o+2],T=s[o+3];if(g!==T||c!==f||u!==x||p!==_){let m=c*f+u*x+p*_+g*T;m<0&&(f=-f,x=-x,_=-_,T=-T,m=-m);let y=1-l;if(m<.9995){let E=Math.acos(m),D=Math.sin(E);y=Math.sin(y*E)/D,l=Math.sin(l*E)/D,c=c*y+f*l,u=u*y+x*l,p=p*y+_*l,g=g*y+T*l}else{c=c*y+f*l,u=u*y+x*l,p=p*y+_*l,g=g*y+T*l;let E=1/Math.sqrt(c*c+u*u+p*p+g*g);c*=E,u*=E,p*=E,g*=E}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],g=s[o],f=s[o+1],x=s[o+2],_=s[o+3];return t[e]=l*_+p*g+c*x-u*f,t[e+1]=c*_+p*f+u*g-l*x,t[e+2]=u*_+p*x+l*f-c*g,t[e+3]=p*_-l*g-c*f-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),g=l(s/2),f=c(n/2),x=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*p*g+u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g-f*x*_;break;case"YXZ":this._x=f*p*g+u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g+f*x*_;break;case"ZXY":this._x=f*p*g-u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g-f*x*_;break;case"ZYX":this._x=f*p*g-u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g+f*x*_;break;case"YZX":this._x=f*p*g+u*x*_,this._y=u*x*g+f*p*_,this._z=u*p*_-f*x*g,this._w=u*p*g-f*x*_;break;case"XZY":this._x=f*p*g-u*x*_,this._y=u*x*g-f*p*_,this._z=u*p*_+f*x*g,this._w=u*p*g+f*x*_;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],p=e[6],g=e[10],f=n+l+g;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(p-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(p-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+p)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+o*l+r*u-s*c,this._y=r*p+o*c+s*l-n*u,this._z=s*p+o*u+n*c-r*l,this._w=o*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zd=class Zd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(km.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(km.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),p=2*(l*e-s*r),g=2*(s*n-o*e);return this.x=e+c*u+o*g-l*p,this.y=n+c*p+l*u-s*g,this.z=r+c*g+s*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zd.prototype.isVector3=!0;it=Zd,Vh=new it,km=new or,Jd=class Jd{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],p=n[4],g=n[7],f=n[2],x=n[5],_=n[8],T=r[0],m=r[3],y=r[6],E=r[1],D=r[4],A=r[7],P=r[2],C=r[5],h=r[8];return s[0]=o*T+l*E+c*P,s[3]=o*m+l*D+c*C,s[6]=o*y+l*A+c*h,s[1]=u*T+p*E+g*P,s[4]=u*m+p*D+g*C,s[7]=u*y+p*A+g*h,s[2]=f*T+x*E+_*P,s[5]=f*m+x*D+_*C,s[8]=f*y+x*A+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*o*p-e*l*u-n*s*p+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=p*o-l*u,f=l*c-p*s,x=u*s-o*c,_=e*g+n*f+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=g*T,t[1]=(r*u-p*n)*T,t[2]=(l*n-r*o)*T,t[3]=f*T,t[4]=(p*e-r*c)*T,t[5]=(r*s-l*e)*T,t[6]=x*T,t[7]=(n*c-u*e)*T,t[8]=(o*e-n*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jd.prototype.isMatrix3=!0;he=Jd,Gh=new he,zm=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hm=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=ly();Mc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=lo("canvas")),Ws.width=t.width,Ws.height=t.height;let r=Ws.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pr(e[n]/255)*255):e[n]=Pr(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cy=0,uo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=$a(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Wh(r[o].image)):s.push(Wh(r[o]))}else s=Wh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};uy=0,Xh=new it,kn=class i extends sr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ir,r=ir,s=$n,o=ws,l=Hi,c=Kn,u=i.DEFAULT_ANISOTROPY,p=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=$a(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Id;kn.DEFAULT_ANISOTROPY=1;Kd=class Kd{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],g=c[8],f=c[1],x=c[5],_=c[9],T=c[2],m=c[6],y=c[10];if(Math.abs(p-f)<.01&&Math.abs(g-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+T)<.1&&Math.abs(_+m)<.1&&Math.abs(u+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(u+1)/2,A=(x+1)/2,P=(y+1)/2,C=(p+f)/4,h=(g+T)/4,R=(_+m)/4;return D>A&&D>P?D<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(D),r=C/n,s=h/n):A>P?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=C/r,s=R/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=h/s,r=R/s),this.set(n,r,s,e),this}let E=Math.sqrt((m-_)*(m-_)+(g-T)*(g-T)+(f-p)*(f-p));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(g-T)/E,this.z=(f-p)/E,this.w=Math.acos((u+x+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kd.prototype.isVector4=!0;Ve=Kd,Sc=class extends sr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new uo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends kn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},wc=class extends kn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Vc=class Vc{constructor(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m)}set(t,e,n,r,s,o,l,c,u,p,g,f,x,_,T,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=p,y[10]=g,y[14]=f,y[3]=x,y[7]=_,y[11]=T,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Xs.setFromMatrixColumn(t,0).length(),s=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let f=o*p,x=o*g,_=l*p,T=l*g;e[0]=c*p,e[4]=-c*g,e[8]=u,e[1]=x+_*u,e[5]=f-T*u,e[9]=-l*c,e[2]=T-f*u,e[6]=_+x*u,e[10]=o*c}else if(t.order==="YXZ"){let f=c*p,x=c*g,_=u*p,T=u*g;e[0]=f+T*l,e[4]=_*l-x,e[8]=o*u,e[1]=o*g,e[5]=o*p,e[9]=-l,e[2]=x*l-_,e[6]=T+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*p,x=c*g,_=u*p,T=u*g;e[0]=f-T*l,e[4]=-o*g,e[8]=_+x*l,e[1]=x+_*l,e[5]=o*p,e[9]=T-f*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*p,x=o*g,_=l*p,T=l*g;e[0]=c*p,e[4]=_*u-x,e[8]=f*u+T,e[1]=c*g,e[5]=T*u+f,e[9]=x*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*u,_=l*c,T=l*u;e[0]=c*p,e[4]=T-f*g,e[8]=_*g+x,e[1]=g,e[5]=o*p,e[9]=-l*p,e[2]=-u*p,e[6]=x*g+_,e[10]=f-T*g}else if(t.order==="XZY"){let f=o*c,x=o*u,_=l*c,T=l*u;e[0]=c*p,e[4]=-g,e[8]=u*p,e[1]=f*g+T,e[5]=o*p,e[9]=x*g-_,e[2]=_*g-x,e[6]=l*p,e[10]=T*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hy,t,dy)}lookAt(t,e,n){let r=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),qr.crossVectors(n,ii),qr.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),qr.crossVectors(n,ii)),qr.normalize(),Ol.crossVectors(ii,qr),r[0]=qr.x,r[4]=Ol.x,r[8]=ii.x,r[1]=qr.y,r[5]=Ol.y,r[9]=ii.y,r[2]=qr.z,r[6]=Ol.z,r[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],p=n[1],g=n[5],f=n[9],x=n[13],_=n[2],T=n[6],m=n[10],y=n[14],E=n[3],D=n[7],A=n[11],P=n[15],C=r[0],h=r[4],R=r[8],G=r[12],U=r[1],V=r[5],Z=r[9],v=r[13],X=r[2],nt=r[6],J=r[10],$=r[14],j=r[3],K=r[7],ut=r[11],vt=r[15];return s[0]=o*C+l*U+c*X+u*j,s[4]=o*h+l*V+c*nt+u*K,s[8]=o*R+l*Z+c*J+u*ut,s[12]=o*G+l*v+c*$+u*vt,s[1]=p*C+g*U+f*X+x*j,s[5]=p*h+g*V+f*nt+x*K,s[9]=p*R+g*Z+f*J+x*ut,s[13]=p*G+g*v+f*$+x*vt,s[2]=_*C+T*U+m*X+y*j,s[6]=_*h+T*V+m*nt+y*K,s[10]=_*R+T*Z+m*J+y*ut,s[14]=_*G+T*v+m*$+y*vt,s[3]=E*C+D*U+A*X+P*j,s[7]=E*h+D*V+A*nt+P*K,s[11]=E*R+D*Z+A*J+P*ut,s[15]=E*G+D*v+A*$+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],p=t[2],g=t[6],f=t[10],x=t[14],_=t[3],T=t[7],m=t[11],y=t[15],E=c*x-u*f,D=l*x-u*g,A=l*f-c*g,P=o*x-u*p,C=o*f-c*p,h=o*g-l*p;return e*(T*E-m*D+y*A)-n*(_*E-m*P+y*C)+r*(_*D-T*P+y*h)-s*(_*A-T*C+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(o*p-l*u)-n*(s*p-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=t[9],f=t[10],x=t[11],_=t[12],T=t[13],m=t[14],y=t[15],E=e*l-n*o,D=e*c-r*o,A=e*u-s*o,P=n*c-r*l,C=n*u-s*l,h=r*u-s*c,R=p*T-g*_,G=p*m-f*_,U=p*y-x*_,V=g*m-f*T,Z=g*y-x*T,v=f*y-x*m,X=E*v-D*Z+A*V+P*U-C*G+h*R;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/X;return t[0]=(l*v-c*Z+u*V)*nt,t[1]=(r*Z-n*v-s*V)*nt,t[2]=(T*h-m*C+y*P)*nt,t[3]=(f*C-g*h-x*P)*nt,t[4]=(c*U-o*v-u*G)*nt,t[5]=(e*v-r*U+s*G)*nt,t[6]=(m*A-_*h-y*D)*nt,t[7]=(p*h-f*A+x*D)*nt,t[8]=(o*Z-l*U+u*R)*nt,t[9]=(n*U-e*Z-s*R)*nt,t[10]=(_*C-T*A+y*E)*nt,t[11]=(g*A-p*C-x*E)*nt,t[12]=(l*G-o*V-c*R)*nt,t[13]=(e*V-n*G+r*R)*nt,t[14]=(T*D-_*P-m*E)*nt,t[15]=(p*P-g*D+f*E)*nt,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,p=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*o,0,u*c-r*l,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,p=o+o,g=l+l,f=s*u,x=s*p,_=s*g,T=o*p,m=o*g,y=l*g,E=c*u,D=c*p,A=c*g,P=n.x,C=n.y,h=n.z;return r[0]=(1-(T+y))*P,r[1]=(x+A)*P,r[2]=(_-D)*P,r[3]=0,r[4]=(x-A)*C,r[5]=(1-(f+y))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(_+D)*h,r[9]=(m-E)*h,r[10]=(1-(f+T))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(r[0],r[1],r[2]).length(),l=Xs.set(r[4],r[5],r[6]).length(),c=Xs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Pi.copy(this);let u=1/o,p=1/l,g=1/c;return Pi.elements[0]*=u,Pi.elements[1]*=u,Pi.elements[2]*=u,Pi.elements[4]*=p,Pi.elements[5]*=p,Pi.elements[6]*=p,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,e.setFromRotationMatrix(Pi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=xi,c=!1){let u=this.elements,p=2*s/(e-t),g=2*s/(n-r),f=(e+t)/(e-t),x=(n+r)/(n-r),_,T;if(c)_=s/(o-s),T=o*s/(o-s);else if(l===xi)_=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(l===ao)_=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=xi,c=!1){let u=this.elements,p=2/(e-t),g=2/(n-r),f=-(e+t)/(e-t),x=-(n+r)/(n-r),_,T;if(c)_=1/(o-s),T=o/(o-s);else if(l===xi)_=-2/(o-s),T=-(o+s)/(o-s);else if(l===ao)_=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Vc.prototype.isMatrix4=!0;ke=Vc,Xs=new it,Pi=new ke,hy=new it(0,0,0),dy=new it(1,1,1),qr=new it,Ol=new it,ii=new it,Vm=new ke,Gm=new or,ar=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],p=r[9],g=r[2],f=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ar.DEFAULT_ORDER="XYZ";xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fy=0,Wm=new it,qs=new or,Er=new ke,Bl=new it,aa=new it,py=new it,my=new or,Xm=new it(1,0,0),qm=new it(0,1,0),Ym=new it(0,0,1),$m={type:"added"},gy={type:"removed"},Ys={type:"childadded",child:null},qh={type:"childremoved",child:null},Yh=!0,$h=!0,zn=class i extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new ar,n=new or,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new he}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Yh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Xm,t)}rotateY(t){return this.rotateOnAxis(qm,t)}rotateZ(t){return this.rotateOnAxis(Ym,t)}translateOnAxis(t,e){return Wm.copy(t).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xm,t)}translateY(t){return this.translateOnAxis(qm,t)}translateZ(t){return this.translateOnAxis(Ym,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bl.copy(t):Bl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(aa,Bl,this.up):Er.lookAt(Bl,aa,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(Er),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($m),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gy),qh.child=t,this.dispatchEvent(qh),qh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Er.multiply(t.parent.matrixWorld)),t.applyMatrix4(Er),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($m),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,py),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,my,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),p=o(t.images),g=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=t}};zn.DEFAULT_UP=new it(0,1,0);Fi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let T of t.hand.values()){let m=e.getJointPose(T,n),y=this._getHandJoint(u,T);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let p=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=p.position.distanceTo(g.position),x=.02,_=.005;u.inputState.pinching&&f>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ms={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Se.workingColorSpace){if(t=sy(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Zh(o,s,t+1/3),this.g=Zh(o,s,t),this.b=Zh(o,s,t-1/3)}return Se.colorSpaceToWorking(this,r),this}setStyle(t,e=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=Jg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Se.workingToColorSpace(On.copy(this),t),Math.round(Me(On.r*255,0,255))*65536+Math.round(Me(On.g*255,0,255))*256+Math.round(Me(On.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(On.copy(this),e);let n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+o)/2;if(l===o)c=0,u=0;else{let g=o-l;switch(u=p<=.5?g/(o+l):g/(2-o-l),o){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Cn){Se.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,r=On.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ms),Li.s===0&&(Li.h=ms.h),ms.s===0&&(ms.h=Li.h);let n=Hh(Li.h,ms.h,e),r=Hh(Li.s,ms.s,e),s=Hh(Li.l,ms.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new se;se.NAMES=Jg;vs=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new it,Ar=new it,Jh=new it,Rr=new it,$s=new it,Zs=new it,Zm=new it,Kh=new it,Qh=new it,jh=new it,td=new Ve,ed=new Ve,nd=new Ve,ya=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Di.subVectors(t,e),r.cross(Di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Di.subVectors(r,e),Ar.subVectors(n,e),Jh.subVectors(t,e);let o=Di.dot(Di),l=Di.dot(Ar),c=Di.dot(Jh),u=Ar.dot(Ar),p=Ar.dot(Jh),g=o*u-l*l;if(g===0)return s.set(0,0,0),null;let f=1/g,x=(u*c-l*p)*f,_=(o*p-l*c)*f;return s.set(1-x-_,_,x)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Rr)===null?!1:Rr.x>=0&&Rr.y>=0&&Rr.x+Rr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Rr.x),c.addScaledVector(o,Rr.y),c.addScaledVector(l,Rr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return td.setScalar(0),ed.setScalar(0),nd.setScalar(0),td.fromBufferAttribute(t,e),ed.fromBufferAttribute(t,n),nd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(td,s.x),o.addScaledVector(ed,s.y),o.addScaledVector(nd,s.z),o}static isFrontFacing(t,e,n,r){return Di.subVectors(n,e),Ar.subVectors(t,e),Di.cross(Ar).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),Di.cross(Ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;$s.subVectors(r,n),Zs.subVectors(s,n),Kh.subVectors(t,n);let c=$s.dot(Kh),u=Zs.dot(Kh);if(c<=0&&u<=0)return e.copy(n);Qh.subVectors(t,r);let p=$s.dot(Qh),g=Zs.dot(Qh);if(p>=0&&g<=p)return e.copy(r);let f=c*g-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return o=c/(c-p),e.copy(n).addScaledVector($s,o);jh.subVectors(t,s);let x=$s.dot(jh),_=Zs.dot(jh);if(_>=0&&x<=_)return e.copy(s);let T=x*u-c*_;if(T<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(Zs,l);let m=p*_-x*g;if(m<=0&&g-p>=0&&x-_>=0)return Zm.subVectors(s,r),l=(g-p)/(g-p+(x-_)),e.copy(r).addScaledVector(Zm,l);let y=1/(m+T+f);return o=T*y,l=f*y,e.copy(n).addScaledVector($s,o).addScaledVector(Zs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kl.copy(n.boundingBox)),kl.applyMatrix4(t.matrixWorld),this.union(kl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(la),zl.subVectors(this.max,la),Js.subVectors(t.a,la),Ks.subVectors(t.b,la),Qs.subVectors(t.c,la),!id(yy,Js,Ks,Qs,zl)))return!1;Yr.subVectors(Ks,Js),$r.subVectors(Qs,Ks),gs.subVectors(Js,Qs);let e=[0,-Yr.z,Yr.y,0,-$r.z,$r.y,0,-gs.z,gs.y,Yr.z,0,-Yr.x,$r.z,0,-$r.x,gs.z,0,-gs.x,-Yr.y,Yr.x,0,-$r.y,$r.x,0,-gs.y,gs.x,0];return id(e,Js,Ks,Qs,zl)?(Hl.crossVectors(Yr,$r),e=[Hl.x,Hl.y,Hl.z],id(e,Js,Ks,Qs,zl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cr=[new it,new it,new it,new it,new it,new it,new it,new it],Ni=new it,kl=new lr,Js=new it,Ks=new it,Qs=new it,Yr=new it,$r=new it,gs=new it,la=new it,zl=new it,Hl=new it,xs=new it,yy=[1,0,0,0,1,0,0,0,1];pn=new it,Vl=new fe,_y=0,Oi=class extends sr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_y++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xg,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Gd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vl.fromBufferAttribute(this,e),Vl.applyMatrix3(t),this.setXY(e,Vl.x,Vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):oy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ay(t,this.array)}},_a=class extends Oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},va=class extends Oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},In=class extends Oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},vy=new lr,ca=new it,rd=new it,Jr=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);let e=ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ca,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(rd)),this.expandByPoint(ca.copy(t.center).sub(rd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},by=0,gi=new ke,sd=new zn,js=new it,ri=new lr,ua=new lr,er=new it,Gl=new it,Wl=new it,cr=class i extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ny(t)?va:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return sd.lookAt(t),sd.updateMatrix(),this.applyMatrix4(sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new In(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Gl.addVectors(this.boundingBox.min,ri.min),Wl.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Gl),this.boundingBox.expandByPoint(Wl)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];ua.setFromBufferAttribute(l),this.morphTargetsRelative?(Gl.addVectors(ri.min,ua.min),Wl.addVectors(ri.max,ua.max),ri.expandByPoint(Gl),ri.expandByPoint(Wl)):(ri.expandByPoint(ua.min),ri.expandByPoint(ua.max))}ri.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)er.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(er));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)er.fromBufferAttribute(l,u),c&&(js.fromBufferAttribute(t,u),er.add(js)),r=Math.max(r,n.distanceToSquared(er))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new it,c[G]=new it;let p=new it,g=new it,f=new it,x=new fe,_=new fe,T=new fe,m=new it,y=new it;function E(G,U,V){u[G]=u[U]=u[V]=1,p.fromBufferAttribute(n,G),g.fromBufferAttribute(n,U),f.fromBufferAttribute(n,V),x.fromBufferAttribute(s,G),_.fromBufferAttribute(s,U),T.fromBufferAttribute(s,V),g.sub(p),f.sub(p),_.sub(x),T.sub(x);let Z=1/(_.x*T.y-T.x*_.y);isFinite(Z)&&(m.copy(g).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(Z),y.copy(f).multiplyScalar(_.x).addScaledVector(g,-T.x).multiplyScalar(Z),l[G].add(m),l[U].add(m),l[V].add(m),c[G].add(y),c[U].add(y),c[V].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let G=0,U=D.length;G<U;++G){let V=D[G],Z=V.start,v=V.count;for(let X=Z,nt=Math.min(t.count,Z+v);X<nt;X+=3)E(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new it,P=new it,C=new it,h=new it;function R(G){C.fromBufferAttribute(r,G),h.copy(C);let U=l[G];A.copy(U),A.sub(C.multiplyScalar(C.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),P.crossVectors(h,U);let Z=P.dot(c[G])<0?-1:1;o.setXYZW(G,A.x,A.y,A.z,Z)}for(let G=0,U=n.count;G<U;++G)u[G]&&R(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,p=new it,g=new it;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),T=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,T),o.fromBufferAttribute(e,m),p.subVectors(o,s),g.subVectors(r,s),p.cross(g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,m),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,x=e.count;f<x;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,s),g.subVectors(r,s),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)er.fromBufferAttribute(t,e),er.normalize(),t.setXYZ(e,er.x,er.y,er.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,g=l.normalized,f=new u.constructor(c.length*p),x=0,_=0;for(let T=0,m=c.length;T<m;T++){l.isInterleavedBufferAttribute?x=c[T]*l.data.stride+l.offset:x=c[T]*p;for(let y=0;y<p;y++)f[_++]=u[x++]}return new Oi(f,p,g)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,g=u.length;p<g;p++){let f=u[p],x=t(f,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let g=0,f=u.length;g<f;g++){let x=u[g];p.push(x.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],g=s[u];for(let f=0,x=g.length;f<x;f++)p.push(g[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new it,My=new it,Sy=new he,Ui=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=od.subVectors(n,e).cross(My.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(od),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sy.getNormalMatrix(t),r=this.coplanarPoint(od).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wy=0,Lr=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=yo,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Sd,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ir=new it,ad=new it,Xl=new it,ql=new it,Tc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ir)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ir.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ir.copy(this.origin).addScaledVector(this.direction,e),Ir.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ad.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),ql.copy(this.origin).sub(ad);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),l=ql.dot(this.direction),c=-ql.dot(Xl),u=ql.lengthSq(),p=Math.abs(1-o*o),g,f,x,_;if(p>0)if(g=o*c-l,f=o*l-c,_=s*p,g>=0)if(f>=-_)if(f<=_){let T=1/p;g*=T,f*=T,x=g*(g+o*f+2*l)+f*(o*g+f+2*c)+u}else f=s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;else f=-s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;else f<=-_?(g=Math.max(0,-(-o*s+l)),f=g>0?-s:Math.min(Math.max(-s,-c),s),x=-g*g+f*(f+2*c)+u):f<=_?(g=0,f=Math.min(Math.max(-s,-c),s),x=f*(f+2*c)+u):(g=Math.max(0,-(o*s+l)),f=g>0?s:Math.min(Math.max(-s,-c),s),x=-g*g+f*(f+2*c)+u);else f=o>0?-s:s,g=Math.max(0,-(o*f+l)),x=-g*g+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(ad).addScaledVector(Xl,f),x}intersectSphere(t,e){if(t.radius<0)return null;Ir.subVectors(t.center,this.origin);let n=Ir.dot(this.direction),r=Ir.dot(Ir)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),g>=0?(l=(t.min.z-f.z)*g,c=(t.max.z-f.z)*g):(l=(t.max.z-f.z)*g,c=(t.min.z-f.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ir)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,g=t.x-o.x,f=t.y-o.y,x=t.z-o.z,_=e.x-o.x,T=e.y-o.y,m=e.z-o.z,y=n.x-o.x,E=n.y-o.y,D=n.z-o.z,A=Math.abs(c),P=Math.abs(u),C=Math.abs(p),h,R,G,U,V,Z,v,X,nt,J,$,j;if(A>=P&&A>=C?(G=c,Z=g,nt=_,j=y,c>=0?(h=u,R=p,U=f,V=x,v=T,X=m,J=E,$=D):(h=p,R=u,U=x,V=f,v=m,X=T,J=D,$=E)):P>=C?(G=u,Z=f,nt=T,j=E,u>=0?(h=p,R=c,U=x,V=g,v=m,X=_,J=D,$=y):(h=c,R=p,U=g,V=x,v=_,X=m,J=y,$=D)):(G=p,Z=x,nt=m,j=D,p>=0?(h=c,R=u,U=g,V=f,v=_,X=T,J=y,$=E):(h=u,R=c,U=f,V=g,v=T,X=_,J=E,$=y)),G===0)return null;let K=h/G,ut=R/G,vt=1/G,Pt=U-K*Z,te=V-ut*Z,lt=v-K*nt,at=X-ut*nt,Vt=J-K*j,Yt=$-ut*j,Dt=Vt*at-Yt*lt,ue=Pt*Yt-te*Vt,Qe=lt*te-at*Pt;if(r){if(Dt<0||ue<0||Qe<0)return null}else if((Dt<0||ue<0||Qe<0)&&(Dt>0||ue>0||Qe>0))return null;let _t=Dt+ue+Qe;if(_t===0)return null;let Ie=vt*(Dt*Z+ue*nt+Qe*j);return(_t>0?Ie<0:Ie>0)?null:this.at(Ie/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ec=class extends Lr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jm=new ke,ys=new Tc,Yl=new Jr,Km=new it,$l=new it,Zl=new it,Jl=new it,Qm=new it,jm=new it,tg=new it,Kl=new fe,Ql=new fe,jl=new fe,ld=new Ve,tc=new Ve,eg=new it,ec=new it,ln=class extends zn{constructor(t=new cr,e=new Ec){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){tc.setScalar(0);for(let u=0,p=o.length;u<p;u++){let g=c[u];g!==0&&(ld.fromBufferAttribute(o[u],e),l?tc.addScaledVector(ld,g):tc.addScaledVector(ld.sub(n),g))}n.add(tc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),ys.copy(t.ray).recast(t.near),!(Yl.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Yl,Km)===null||ys.origin.distanceToSquared(Km)>(t.far-t.near)**2))&&(Jm.copy(s).invert(),ys.copy(t.ray).applyMatrix4(Jm),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,f=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let m=f[_],y=o[m.materialIndex],E=Math.max(m.start,x.start),D=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let A=E,P=D;A<P;A+=3){let C=l.getX(A),h=l.getX(A+1),R=l.getX(A+2);r=nc(this,y,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),T=Math.min(l.count,x.start+x.count);for(let m=_,y=T;m<y;m+=3){let E=l.getX(m),D=l.getX(m+1),A=l.getX(m+2);r=nc(this,o,t,n,u,p,g,E,D,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,T=f.length;_<T;_++){let m=f[_],y=o[m.materialIndex],E=Math.max(m.start,x.start),D=Math.min(c.count,Math.min(m.start+m.count,x.start+x.count));for(let A=E,P=D;A<P;A+=3){let C=A,h=A+1,R=A+2;r=nc(this,y,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),T=Math.min(c.count,x.start+x.count);for(let m=_,y=T;m<y;m+=3){let E=m,D=m+1,A=m+2;r=nc(this,o,t,n,u,p,g,E,D,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};ba=class extends kn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=rn,p=rn,g,f){super(null,o,l,c,u,p,r,s,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ma=class extends Oi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},to=new ke,ng=new ke,ic=[],ig=new lr,Ey=new ke,ha=new ln,da=new Jr,Sa=class extends ln{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ey)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),ig.copy(t.boundingBox).applyMatrix4(to),this.boundingBox.union(ig)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),da.copy(t.boundingSphere).applyMatrix4(to),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,to),ng.multiplyMatrices(n,to),ha.matrixWorld=ng,ha.raycast(t,ic);for(let o=0,l=ic.length;o<l;o++){let c=ic[o];c.instanceId=s,c.object=this,e.push(c)}ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ba(new Float32Array(r*this.count),r,this.count,$c,li));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Jr,Ay=new fe(.5,.5),rc=new it,Kr=class{constructor(t=new Ui,e=new Ui,n=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],p=s[4],g=s[5],f=s[6],x=s[7],_=s[8],T=s[9],m=s[10],y=s[11],E=s[12],D=s[13],A=s[14],P=s[15];if(r[0].setComponents(u-o,x-p,y-_,P-E).normalize(),r[1].setComponents(u+o,x+p,y+_,P+E).normalize(),r[2].setComponents(u+l,x+g,y+T,P+D).normalize(),r[3].setComponents(u-l,x-g,y-T,P-D).normalize(),n)r[4].setComponents(c,f,m,A).normalize(),r[5].setComponents(u-c,x-f,y-m,P-A).normalize();else if(r[4].setComponents(u-c,x-f,y-m,P-A).normalize(),e===xi)r[5].setComponents(u+c,x+f,y+m,P+A).normalize();else if(e===ao)r[5].setComponents(c,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Ay.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(rc.x=r.normal.x>0?t.max.x:t.min.x,rc.y=r.normal.y>0?t.max.y:t.min.y,rc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rg=new ke,Ac=class i{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];rg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Kr),n[r].setFromProjectionMatrix(rg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Kr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},wa=class extends kn{constructor(t=[],e=Ur,n,r,s,o,l,c,u,p){super(t,e,n,r,s,o,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ta=class extends kn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends kn{constructor(t,e,n=ki,r,s,o,l=rn,c=rn,u,p=rr,g=1){if(p!==rr&&p!==fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,r,s,o,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ea=class extends Dr{constructor(t,e=ki,n=Ur,r,s,o=rn,l=rn,c,u=rr){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,r,s,o,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qr=class i extends cr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],p=[],g=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new In(u,3)),this.setAttribute("normal",new In(p,3)),this.setAttribute("uv",new In(g,2));function _(T,m,y,E,D,A,P,C,h,R,G){let U=A/h,V=P/R,Z=A/2,v=P/2,X=C/2,nt=h+1,J=R+1,$=0,j=0,K=new it;for(let ut=0;ut<J;ut++){let vt=ut*V-v;for(let Pt=0;Pt<nt;Pt++){let te=Pt*U-Z;K[T]=te*E,K[m]=vt*D,K[y]=X,u.push(K.x,K.y,K.z),K[T]=0,K[m]=0,K[y]=C>0?1:-1,p.push(K.x,K.y,K.z),g.push(Pt/h),g.push(1-ut/R),$+=1}}for(let ut=0;ut<R;ut++)for(let vt=0;vt<h;vt++){let Pt=f+vt+nt*ut,te=f+vt+nt*(ut+1),lt=f+(vt+1)+nt*(ut+1),at=f+(vt+1)+nt*ut;c.push(Pt,te,at),c.push(te,lt,at),j+=6}l.addGroup(x,j,G),x+=j,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ra=class i extends cr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,g=t/l,f=e/c,x=[],_=[],T=[],m=[];for(let y=0;y<p;y++){let E=y*f-o;for(let D=0;D<u;D++){let A=D*g-s;_.push(A,-E,0),T.push(0,0,1),m.push(D/l),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let E=0;E<l;E++){let D=E+u*y,A=E+u*(y+1),P=E+1+u*(y+1),C=E+1+u*y;x.push(D,A,C),x.push(A,P,C)}this.setIndex(x),this.setAttribute("position",new In(_,3)),this.setAttribute("normal",new In(T,3)),this.setAttribute("uv",new In(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};Kg={clone:Es,merge:Hn},Cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ur=class extends Lr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cy,this.fragmentShader=Iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Ry(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new he().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rc=class extends ur{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nr=class extends Lr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends Nr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ia=class extends Lr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Cc=class extends Lr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Lr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};jr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends jr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case dd:s=t,l=2*e-n;break;case fd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dd:o=t,c=2*n-e;break;case fd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=o*p}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(r-e),T=_*_,m=T*_,y=-f*m+2*f*T-f*_,E=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*_+1,D=(-1-x)*m+(1.5+x)*T+.5*_,A=x*m-x*T;for(let P=0;P!==l;++P)s[P]=y*o[p+P]+E*o[u+P]+D*o[c+P]+A*o[g+P];return s}},Lc=class extends jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),g=1-p;for(let f=0;f!==l;++f)s[f]=o[u+f]*g+o[c+f]*p;return s}},Dc=class extends jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Nc=class extends jr{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,g=this.outTangents;if(!p||!g){let _=(n-e)/(r-e),T=1-_;for(let m=0;m!==l;++m)s[m]=o[u+m]*T+o[c+m]*_;return s}let f=l*2,x=t-1;for(let _=0;_!==l;++_){let T=o[u+_],m=o[c+_],y=x*f+_*2,E=g[y],D=g[y+1],A=t*f+_*2,P=p[A],C=p[A+1],h=Ly(n,e,E,P,r);s[_]=Qg(h,T,D,C,m)}return s}};oi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eo(e,this.TimeBufferType),this.values=eo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:eo(t.times,Array),values:eo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),sc(t.settings)&&(n.settings={inTangents:eo(t.settings.inTangents,Array),outTangents:eo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case vc:e=this.InterpolantFactoryMethodLinear;break;case cc:e=this.InterpolantFactoryMethodSmooth;break;case ud:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return cc;case this.InterpolantFactoryMethodBezier:return ud}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;sc(this.settings)&&(og(this.settings.inTangents,t),og(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;sc(this.settings)&&(ag(this.settings.inTangents,t),ag(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){re("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){re("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&ry(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){re("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,f=g-n,x=g+n;for(let _=0;_!==n;++_){let T=e[g+_];if(T!==e[f+_]||T!==e[x+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let g=l*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[g+x]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,sc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=vc;ts=class extends oi{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=fa;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;Uc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Uc.prototype.ValueTypeName="color";Fc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Fc.prototype.ValueTypeName="number";Oc=class extends jr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)or.slerpFlat(s,0,o,u-l,o,u,c);return s}},Pa=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;es=class extends oi{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=fa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;Bc=class extends oi{constructor(t,e,n,r){super(t,e,n,r)}};Bc.prototype.ValueTypeName="vector";hc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(lg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!lg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};kc=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,l),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,g){return u.push(p,g),this},this.removeHandler=function(p){let g=u.indexOf(p);return g!==-1&&u.splice(g,2),this},this.getHandler=function(p){for(let g=0,f=u.length;g<f;g+=2){let x=u[g],_=u[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jg=new kc,fo=class{constructor(t){this.manager=t!==void 0?t:jg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";no=new WeakMap,zc=class extends fo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=hc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let g=no.get(o);g===void 0&&(g=[],no.set(o,g)),g.push({onLoad:e,onError:r})}return o}let l=lo("img");function c(){p(),e&&e(this);let g=no.get(this)||[];for(let f=0;f<g.length;f++){let x=g[f];x.onLoad&&x.onLoad(this)}no.delete(this),s.manager.itemEnd(t)}function u(g){p(),r&&r(g),hc.remove(`image:${t}`);let f=no.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(g)}no.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),hc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},La=class extends fo{constructor(t){super(t)}load(t,e,n,r){let s=new kn,o=new zc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},po=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Da=class extends po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cd=new ke,cg=new it,ug=new it,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cg.setFromMatrixPosition(t.matrixWorld),e.position.copy(cg),ug.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ug),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){cd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===ao||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=new it,ac=new or,nr=new it,Ua=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oc,ac,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,nr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oc,ac,nr),nr.x===1&&nr.y===1&&nr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,ac,nr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Zr=new it,hg=new fe,dg=new fe,Bn=class extends Ua{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zr.x,Zr.y).multiplyScalar(-t/Zr.z),Zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zr.x,Zr.y).multiplyScalar(-t/Zr.z)}getViewSize(t,e){return this.getViewBounds(t,hg,dg),e.subVectors(dg,hg)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zh*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pd=class extends Na{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},Fa=class extends po{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Oa=class extends Ua{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},md=class extends Na{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new md}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},io=-90,ro=1,go=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bn(io,ro,t,e);r.layers=this.layers,this.add(r);let s=new Bn(io,ro,t,e);s.layers=this.layers,this.add(s);let o=new Bn(io,ro,t,e);o.layers=this.layers,this.add(o);let l=new Bn(io,ro,t,e);l.layers=this.layers,this.add(l);let c=new Bn(io,ro,t,e);c.layers=this.layers,this.add(c);let u=new Bn(io,ro,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,p]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Hc=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Xd="\\[\\]\\.:\\/",Dy=new RegExp("["+Xd+"]","g"),qd="[^"+Xd+"]",Ny="[^"+Xd.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",qd),Fy=/(WCOD+)?/.source.replace("WCOD",Ny),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),ky=new RegExp("^"+Uy+Fy+Oy+By+"$"),zy=["material","materials","bones","map"],lc=["__proto__","constructor","prototype"],gd=class{constructor(t,e,n){let r=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(t){let e=ky.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);zy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(lc.includes(n)||lc.includes(e.objectIndex)||lc.includes(r)||lc.includes(s)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;re("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=gd;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ow=new Float32Array(1),Qd=class Qd{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Qd.prototype.isMatrix2=!0;xd=Qd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function b0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Gy(i){let t=new WeakMap;function e(c,u){let p=c.array,g=c.usage,f=p.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,p,g),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let g=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,g);else{f.sort(r);let x=0;for(let _=1;_<f.length;_++){let T=f[x],m=f[_];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++x,f[x]=m)}f.length=x+1;for(let _=0,T=f.length;_<T;_++){let m=f[_];i.bufferSubData(p,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:o,update:l}}function Lu(i,t,e){return new Ka(i,{minFilter:ws,generateMipmaps:t,type:zi,colorSpace:pa,depthBuffer:e})}function Mo(i,t,e){return new ur({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Pn,blending:Ms,depthTest:!1,depthWrite:!1})}function t0(i){return Mo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function e0(i){return Mo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Tb(){return Mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Ab(i,t,e,n,r,s){let o=new se(0),l=r===!0?0:1,c,u,p=null,g=0,f=null,x=new WeakMap,_=null;function T(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Ur||h===ns||h===ka||h===za)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=m(P):C=t.get(C)}return C}function m(P){let C=P.background,h=x.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(P,h));let R=P.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==R){let G=C.image;if(!(G&&(C.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;_===null&&(_=new nf(i)),h.renderTarget=_.fromTexture(C,R,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function y(P){let C=!1,h=T(P);h===null?D(o,l):h&&h.isColor&&(D(h,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,C){let h=T(C);h&&h.isCubeTexture?(u===void 0&&(u=new ln(new Qr(1,1,1),new ur({name:"BackgroundCubeMaterial",uniforms:Es(mr.backgroundCube.uniforms),vertexShader:mr.backgroundCube.vertexShader,fragmentShader:mr.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(M0),u.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,(p!==h||g!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new ln(new Ra(2,2),new ur({name:"BackgroundMaterial",uniforms:Es(mr.background.uniforms),vertexShader:mr.background.vertexShader,fragmentShader:mr.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||g!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function D(P,C){P.getRGB(Cu,Wd(i)),e.buffers.color.setClear(Cu.r,Cu.g,Cu.b,C,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(P,C=1){o.set(P),l=C,D(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,D(o,l)},render:y,addToRenderList:E,dispose:A}}function Rb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function l(V,Z,v,X,nt){let J=!1,$=g(V,X,v,Z);s!==$&&(s=$,u(s.object)),J=x(V,X,v,nt),J&&_(V,X,v,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,A(V,Z,v,X),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function g(V,Z,v,X){let nt=X.wireframe===!0,J=n[Z.id];J===void 0&&(J={},n[Z.id]=J);let $=V.isInstancedMesh===!0?V.id:0,j=J[$];j===void 0&&(j={},J[$]=j);let K=j[v.id];K===void 0&&(K={},j[v.id]=K);let ut=K[nt];return ut===void 0&&(ut=f(c()),K[nt]=ut),ut}function f(V){let Z=[],v=[],X=[];for(let nt=0;nt<e;nt++)Z[nt]=0,v[nt]=0,X[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:v,attributeDivisors:X,object:V,attributes:{},index:null}}function x(V,Z,v,X){let nt=s.attributes,J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=nt[K],Pt=J[K];if(Pt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;$++}return s.attributesNum!==$||s.index!==X}function _(V,Z,v,X){let nt={},J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=J[K];vt===void 0&&(K==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),K==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),nt[K]=Pt,$++}s.attributes=nt,s.attributesNum=$,s.index=X}function T(){let V=s.newAttributes;for(let Z=0,v=V.length;Z<v;Z++)V[Z]=0}function m(V){y(V,0)}function y(V,Z){let v=s.newAttributes,X=s.enabledAttributes,nt=s.attributeDivisors;v[V]=1,X[V]===0&&(i.enableVertexAttribArray(V),X[V]=1),nt[V]!==Z&&(i.vertexAttribDivisor(V,Z),nt[V]=Z)}function E(){let V=s.newAttributes,Z=s.enabledAttributes;for(let v=0,X=Z.length;v<X;v++)Z[v]!==V[v]&&(i.disableVertexAttribArray(v),Z[v]=0)}function D(V,Z,v,X,nt,J,$){$===!0?i.vertexAttribIPointer(V,Z,v,nt,J):i.vertexAttribPointer(V,Z,v,X,nt,J)}function A(V,Z,v,X){T();let nt=X.attributes,J=v.getAttributes(),$=Z.defaultAttributeValues;for(let j in J){let K=J[j];if(K.location>=0){let ut=nt[j];if(ut===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){let vt=ut.normalized,Pt=ut.itemSize,te=t.get(ut);if(te===void 0)continue;let lt=te.buffer,at=te.type,Vt=te.bytesPerElement,Yt=at===i.INT||at===i.UNSIGNED_INT||ut.gpuType===Xc;if(ut.isInterleavedBufferAttribute){let Dt=ut.data,ue=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Qe=ut.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)y(K.location+_t,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<K.locationSize;_t++)m(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let _t=0;_t<K.locationSize;_t++)D(K.location+_t,Pt/K.locationSize,at,vt,ue*Vt,(Qe+Pt/K.locationSize*_t)*Vt,Yt)}else{if(ut.isInstancedBufferAttribute){for(let Dt=0;Dt<K.locationSize;Dt++)y(K.location+Dt,ut.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)m(K.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Dt=0;Dt<K.locationSize;Dt++)D(K.location+Dt,Pt/K.locationSize,at,vt,Pt*Vt,Pt/K.locationSize*Dt*Vt,Yt)}}else if($!==void 0){let vt=$[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}E()}function P(){G();for(let V in n){let Z=n[V];for(let v in Z){let X=Z[v];for(let nt in X){let J=X[nt];for(let $ in J)p(J[$].object),delete J[$];delete X[nt]}}delete n[V]}}function C(V){if(n[V.id]===void 0)return;let Z=n[V.id];for(let v in Z){let X=Z[v];for(let nt in X){let J=X[nt];for(let $ in J)p(J[$].object),delete J[$];delete X[nt]}}delete n[V.id]}function h(V){for(let Z in n){let v=n[Z];for(let X in v){let nt=v[X];if(nt[V.id]===void 0)continue;let J=nt[V.id];for(let $ in J)p(J[$].object),delete J[$];delete nt[V.id]}}}function R(V){for(let Z in n){let v=n[Z],X=V.isInstancedMesh===!0?V.id:0,nt=v[X];if(nt!==void 0){for(let J in nt){let $=nt[J];for(let j in $)p($[j].object),delete $[j];delete nt[J]}delete v[X],Object.keys(v).length===0&&delete n[Z]}}}function G(){U(),o=!0,s!==r&&(s=r,u(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:T,enableAttribute:m,disableUnusedAttributes:E}}function Cb(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let x=0;x<p;x++)f+=u[x];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function Ib(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Hi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Kn&&h!==li&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(ae("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:A,maxSamples:P,samples:C}}function Pb(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ui,l=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let x=g.length!==0||f||n!==0||r;return r=f,n=g.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){e=p(g,f,0)},this.setState=function(g,f,x){let _=g.clippingPlanes,T=g.clipIntersection,m=g.clipShadows,y=i.get(g);if(!r||_===null||_.length===0||s&&!m)s?p(null):u();else{let E=s?0:n,D=E*4,A=y.clippingState||null;c.value=A,A=p(_,f,D,x);for(let P=0;P!==D;++P)A[P]=e[P];y.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,f,x,_){let T=g!==null?g.length:0,m=null;if(T!==0){if(m=c.value,_!==!0||m===null){let y=x+T*4,E=f.matrixWorldInverse;l.getNormalMatrix(E),(m===null||m.length<y)&&(m=new Float32Array(y));for(let D=0,A=x;D!==T;++D,A+=4)o.copy(g[D]).applyMatrix4(E,l),o.normal.toArray(m,A),m[A+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}function Ob(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function Bb(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w0}},`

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
	`)}function kb(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Db}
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
	`)}function zb(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,x=!1){return f==null?null:x?o(f):s(f)}function s(f){if(f&&f.isTexture){let x=f.mapping;if(x===ka||x===za)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new Ka(_.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",u),l(T.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===ka||x===za,T=x===Ur||x===ns;if(_||T){let m=e.get(f),y=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==y)return n===null&&(n=new bo(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return _&&E&&E.height>0||T&&E&&c(E)?(n===null&&(n=new bo(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",p),m.texture):null}}}return f}function l(f,x){return x===ka?f.mapping=Ur:x===za&&(f.mapping=ns),f}function c(f){let x=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&x++;return x===_}function u(f){let x=f.target;x.removeEventListener("dispose",u);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function p(f){let x=f.target;x.removeEventListener("dispose",p);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function Hb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&yi("WebGLRenderer: "+n+" extension not supported."),r}}}function Vb(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let T=s.get(_);T&&(t.remove(T),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),o.register(T,T.id,T),e.memory.geometries++),T}function p(_){let T=_.attributes;for(let m in T)t.update(T[m],i.ARRAY_BUFFER)}function g(_){let T=_.index,m=_.attributes.position,y=0;if(m===void 0)return;let E=T!==null?T.count:m.count-1,D=m.count>=65535?va:_a,A=new D(Math.ceil(E/3)*6,1),P=A.array;if(T!==null){let h=T.array;y=T.version;for(let R=0,G=0;R<E;R+=3){let U=h[R+0],V=h[R+1],Z=h[R+2];P[G++]=U,P[G++]=V,P[G++]=V,P[G++]=Z,P[G++]=Z,P[G++]=U}}else{y=m.version;for(let h=0,R=0;h<E;h+=3){let G=h+0,U=h+1,V=h+2;P[R++]=G,P[R++]=U,P[R++]=U,P[R++]=V,P[R++]=V,P[R++]=G}}A.version=y;let C=s.get(_);C&&t.remove(C),s.set(_,A)}function f(_){let T=s.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&g(_)}else g(_);return s.get(_)}function x(){for(let _ in r){let T=r[_].deref();T!==void 0&&c(T)}}return{get:u,update:p,getWireframeAttribute:f,dispose:x}}function Gb(i,t,e){let n;function r(g){n=g}let s,o;function l(g){s=g.type,o=g.bytesPerElement}function c(g,f){i.drawElements(n,f,s,g*o),e.update(f,n,1)}function u(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,g*o,x),e.update(f,n,x))}function p(g,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,g,0,x);let T=0;for(let m=0;m<x;m++)T+=f[m];e.update(T,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function Wb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Xb(i,t,e){let n=new WeakMap,r=new Ve;function s(o,l,c){let u=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==g){let G=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],D=0;x===!0&&(D=1),_===!0&&(D=2),T===!0&&(D=3);let A=l.attributes.position.count*D,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*P*4*g),h=new ga(C,A,P,g);h.type=li,h.needsUpdate=!0;let R=D*4;for(let U=0;U<g;U++){let V=m[U],Z=y[U],v=E[U],X=A*P*4*U;for(let nt=0;nt<V.count;nt++){let J=nt*R;x===!0&&(r.fromBufferAttribute(V,nt),C[X+J+0]=r.x,C[X+J+1]=r.y,C[X+J+2]=r.z,C[X+J+3]=0),_===!0&&(r.fromBufferAttribute(Z,nt),C[X+J+4]=r.x,C[X+J+5]=r.y,C[X+J+6]=r.z,C[X+J+7]=0),T===!0&&(r.fromBufferAttribute(v,nt),C[X+J+8]=r.x,C[X+J+9]=r.y,C[X+J+10]=r.z,C[X+J+11]=v.itemSize===4?r.w:1)}}f={count:g,texture:h,size:new fe(A,P)},n.set(l,f),l.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let T=0;T<u.length;T++)x+=u[T];let _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function qb(i,t,e,n,r){let s=new WeakMap;function o(u){let p=r.render.frame,g=u.geometry,f=t.get(u,g);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let x=u.skeleton;s.get(x)!==p&&(x.update(),s.set(x,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:l}}function $b(i,t,e,n,r,s){let o=new si(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new cr;p.setAttribute("position",new In([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new In([0,2,0,0,2,0],2));let g=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ln(p,g),x=new Oa(-1,1,1,-1,0,1),_=null,T=null,m=!1,y,E=null,D=[],A=!1,P=performance.now();this.setSize=function(C,h){o.setSize(C,h),l!==null&&l.setSize(C,h),c!==null&&c.setSize(C,h);for(let R=0;R<D.length;R++){let G=D[R];G.setSize&&G.setSize(C,h)}},this.setEffects=function(C){D=C,A=D.length>0&&D[0].isRenderPass===!0;let h=o.width,R=o.height;D.length>0&&l===null&&(l=new si(h,R,{type:zi,depthBuffer:!1,stencilBuffer:!1}),c=new si(h,R,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&D.some(U=>U.needsDepthTexture===!0);G!==(o.depthTexture!==null)&&(G===!0&&u===null&&(u=new Dr(h,R),s===!0&&(u.format=fr,u.type=Ts)),o.dispose(),o.depthTexture=G?u:null,o.resolveDepthBuffer=G,o.storeMultisampledDepthBuffer=G);for(let U=0;U<D.length;U++){let V=D[U];V.setSize&&V.setSize(h,R),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(C,h){if(m||C.toneMapping===dr&&D.length===0)return!1;if(E=h,h!==null){let R=h.width,G=h.height;(o.width!==R||o.height!==G)&&this.setSize(R,G)}return A===!1&&C.setRenderTarget(o),y=C.toneMapping,C.toneMapping=dr,!0},this.hasRenderPass=function(){return A},this.end=function(C){C.toneMapping=y,m=!0;let h=performance.now(),R=(h-P)/1e3;P=h;let G=o,U=l;for(let V=0;V<D.length;V++){let Z=D[V];Z.enabled!==!1&&(Z.render(C,U,G,R),Z.needsSwap!==!1&&(G=U,U=U===l?c:l))}if(_!==C.outputColorSpace||T!==C.toneMapping){_=C.outputColorSpace,T=C.toneMapping,g.defines={},Se.getTransfer(_)===Ne&&(g.defines.SRGB_TRANSFER="");let V=Yb[T];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=G.texture,C.setRenderTarget(E),C.render(f,x),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),g.dispose()}}function So(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=r0[r];if(s===void 0&&(s=new Float32Array(r),r0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Nu(i,t){let e=s0[t];e===void 0&&(e=new Int32Array(t),s0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function Kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function Qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function jb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;l0.set(n),i.uniformMatrix2fv(this.addr,!1,l0),xn(e,n)}}function tM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;a0.set(n),i.uniformMatrix3fv(this.addr,!1,a0),xn(e,n)}}function eM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;o0.set(n),i.uniformMatrix4fv(this.addr,!1,o0),xn(e,n)}}function nM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function iM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function oM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function aM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function lM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function cM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Uu(i){return i.version===0&&(i.compareFunction=zd,i.needsUpdate=!0),i}function uM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Uu(E0):s=T0,e.setTexture2D(t||s,r)}function hM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||C0,r)}function dM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Uu(A0):s=I0,e.setTextureCube(t||s,r)}function fM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||R0,r)}function pM(i){switch(i){case 5126:return Zb;case 35664:return Jb;case 35665:return Kb;case 35666:return Qb;case 35674:return jb;case 35675:return tM;case 35676:return eM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return uM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return fM}}function mM(i,t){i.uniform1fv(this.addr,t)}function gM(i,t){let e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function xM(i,t){let e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function yM(i,t){let e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function _M(i,t){let e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vM(i,t){let e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bM(i,t){let e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function MM(i,t){i.uniform1iv(this.addr,t)}function SM(i,t){i.uniform2iv(this.addr,t)}function wM(i,t){i.uniform3iv(this.addr,t)}function TM(i,t){i.uniform4iv(this.addr,t)}function EM(i,t){i.uniform1uiv(this.addr,t)}function AM(i,t){i.uniform2uiv(this.addr,t)}function RM(i,t){i.uniform3uiv(this.addr,t)}function CM(i,t){i.uniform4uiv(this.addr,t)}function IM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uu(E0):o=T0;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function PM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||C0,s[o])}function LM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uu(A0):o=I0;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function DM(i,t,e){let n=this.cache,r=t.length,s=Nu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||R0,s[o])}function NM(i){switch(i){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return yM;case 35674:return _M;case 35675:return vM;case 35676:return bM;case 5124:case 35670:return MM;case 35667:case 35671:return SM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return EM;case 36294:return AM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return DM}}function c0(i,t){i.seq.push(t),i.map[t.id]=t}function UM(i,t,e){let n=i.name,r=n.length;for(tf.lastIndex=0;;){let s=tf.exec(n),o=tf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){c0(e,u===void 0?new rf(l,i,t):new sf(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new of(l),c0(e,g)),e=g}}}function u0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function BM(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function kM(i){Se._getMatrix(h0,Se.workingColorSpace,i);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function d0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+BM(i.getShaderSource(t),l)}else return s}function zM(i,t){let e=kM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function VM(i,t){let e=HM[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function GM(){Se.getLuminanceCoefficients(Iu);let i=Iu.x.toFixed(4),t=Iu.y.toFixed(4),e=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function XM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ja(i){return i!==""}function f0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function af(i){return i.replace(YM,$M)}function $M(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return af(e)}function m0(i){return i.replace(ZM,JM)}function JM(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function g0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function QM(i){return KM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function tS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function nS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eS[i.combine]||"ENVMAP_BLENDING_NONE"}function iS(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=QM(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=tS(e),g=nS(e),f=WM(e),x=XM(s),_=r.createProgram(),T,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ja).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(T=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[g0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==dr?"#define TONE_MAPPING":"",e.toneMapping!==dr?ye.tonemapping_pars_fragment:"",e.toneMapping!==dr?VM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,zM("linearToOutputTexel",e.outputColorSpace),GM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),o=af(o),o=f0(o,e),o=p0(o,e),l=af(l),l=f0(l,e),l=p0(l,e),o=m0(o),l=m0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===Hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=y+T+o,D=y+m+l,A=u0(r,r.VERTEX_SHADER,E),P=u0(r,r.FRAGMENT_SHADER,D);r.attachShader(_,A),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",Z=r.getShaderInfoLog(A)||"",v=r.getShaderInfoLog(P)||"",X=V.trim(),nt=Z.trim(),J=v.trim(),$=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,P);else{let K=d0(r,A,"vertex"),ut=d0(r,P,"fragment");re("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+K+`
`+ut)}else X!==""?ae("WebGLProgram: Program Info Log:",X):(nt===""||J==="")&&(j=!1);j&&(U.diagnostics={runnable:$,programLog:X,vertexShader:{log:nt,prefix:T},fragmentShader:{log:J,prefix:m}})}r.deleteShader(A),r.deleteShader(P),h=new vo(r,_),R=qM(r,_)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(_,FM)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=OM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=P,this}function sS(i){return i===is||i===Xa||i===qa}function oS(i,t,e,n,r,s){let o=new xa,l=new lf,c=new Set,u=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,R,G,U,V,Z){let v=U.fog,X=V.geometry,nt=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,$=t.get(h.envMap||nt,J),j=f[h.type],K=n.precision;h.precision!==null&&(K=n.getMaxPrecision(h.precision),K!==h.precision&&ae("WebGLProgram.getParameters:",h.precision,"not supported, using",K,"instead."));let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=ut!==void 0?ut.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let te,lt,at,Vt;if(j){let It=mr[j];te=It.vertexShader,lt=It.fragmentShader}else{te=h.vertexShader,lt=h.fragmentShader;let It=l.getVertexShaderStage(h),le=l.getFragmentShaderStage(h);l.update(h,It,le),at=It.id,Vt=le.id}let Yt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),ue=V.isInstancedMesh===!0,Qe=V.isBatchedMesh===!0,_t=!!h.map,Ie=!!h.matcap,ge=!!$,de=ge&&$.isPMREMTexture===!0,cn=!!h.aoMap,Ge=!!h.lightMap,Sn=!!h.bumpMap&&h.wireframe===!1,Oe=!!h.normalMap,Qn=!!h.displacementMap,hn=!!h.emissiveMap,Vn=!!h.metalnessMap,Gn=!!h.roughnessMap,wn=h.anisotropy>0,z=h.clearcoat>0,_n=h.diffuseRoughness>0,Re=h.dispersion>0,Pe=h.retroreflectivity>0,Et=h.iridescence>0,je=h.sheen>0,Kt=h.transmission>0,oe=wn&&!!h.anisotropyMap,I=z&&!!h.clearcoatMap,M=z&&!!h.clearcoatNormalMap,W=z&&!!h.clearcoatRoughnessMap,ht=_n&&!!h.diffuseRoughnessMap,dt=Et&&!!h.iridescenceMap,Mt=Et&&!!h.iridescenceThicknessMap,At=je&&!!h.sheenColorMap,ot=je&&!!h.sheenRoughnessMap,ct=!!h.specularMap,Tt=!!h.specularColorMap,Nt=!!h.specularIntensityMap,N=Kt&&!!h.transmissionMap,st=Kt&&!!h.thicknessMap,xt=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Lt=!!h.alphaHash,Ot=!!h.extensions,yt=dr;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ee=de?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Wt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:te,fragmentShader:lt,defines:h.defines,customVertexShaderID:at,customFragmentShaderID:Vt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:K,batching:Qe,batchingColor:Qe&&V._colorsTexture!==null,instancing:ue,instancingColor:ue&&V.instanceColor!==null,instancingMorph:ue&&V.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:Ie,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:de,envMapMaxLod:de?ee.length-1:null,envMapSize:de?ee[0].width:null,aoMap:cn,lightMap:Ge,bumpMap:Sn,normalMap:Oe,displacementMap:Qn,emissiveMap:hn,normalMapObjectSpace:Oe&&h.normalMapType===Bg,normalMapTangentSpace:Oe&&h.normalMapType===Ya,packedNormalMap:Oe&&h.normalMapType===Ya&&sS(h.normalMap.format),metalnessMap:Vn,roughnessMap:Gn,anisotropy:wn,anisotropyMap:oe,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:_n,diffuseRoughnessMap:ht,dispersion:Re,retroreflection:Pe,iridescence:Et,iridescenceMap:dt,iridescenceThicknessMap:Mt,sheen:je,sheenColorMap:At,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Tt,specularIntensityMap:Nt,transmission:Kt,transmissionMap:N,thicknessMap:st,gradientMap:xt,opaque:h.transparent===!1&&h.blending===yo&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Lt,combine:h.combine,mapUv:_t&&x(h.map.channel),aoMapUv:cn&&x(h.aoMap.channel),lightMapUv:Ge&&x(h.lightMap.channel),bumpMapUv:Sn&&x(h.bumpMap.channel),normalMapUv:Oe&&x(h.normalMap.channel),displacementMapUv:Qn&&x(h.displacementMap.channel),emissiveMapUv:hn&&x(h.emissiveMap.channel),metalnessMapUv:Vn&&x(h.metalnessMap.channel),roughnessMapUv:Gn&&x(h.roughnessMap.channel),anisotropyMapUv:oe&&x(h.anisotropyMap.channel),clearcoatMapUv:I&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:M&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(h.sheenRoughnessMap.channel),specularMapUv:ct&&x(h.specularMap.channel),specularColorMapUv:Tt&&x(h.specularColorMap.channel),specularIntensityMapUv:Nt&&x(h.specularIntensityMap.channel),transmissionMapUv:N&&x(h.transmissionMap.channel),thicknessMapUv:st&&x(h.thicknessMap.channel),alphaMapUv:St&&x(h.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Oe||wn),vertexNormals:!!X.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(_t||St),fog:!!v,useFog:h.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||X.attributes.normal===void 0&&Oe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(It=>It.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Se.getTransfer(h.map.colorSpace)===Ne,decodeVideoTextureEmissive:hn&&h.emissiveMap.isVideoTexture===!0&&Se.getTransfer(h.emissiveMap.colorSpace)===Ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ai,flipSided:h.side===Pn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ot&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&h.extensions.multiDraw===!0||Qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function T(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let G in h.defines)R.push(G),R.push(h.defines[G]);return h.isRawShaderMaterial===!1&&(m(R,h),y(R,h)),R.push(h.customProgramCacheKey),R.join()}function m(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function y(h,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function E(h){let R=f[h.type],G;if(R){let U=mr[R];G=Kg.clone(U.uniforms)}else G=h.uniforms;return G}function D(h,R){let G=p.get(R);return G!==void 0?++G.usedTimes:(G=new iS(i,R,h,r),u.push(G),p.set(R,G)),G}function A(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function P(h){l.remove(h)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:E,acquireProgram:D,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:C}}function aS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function lS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function x0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function y0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function l(f,x,_,T,m,y){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:y},i[t]=E):(E.id=f.id,E.object=f,E.geometry=x,E.material=_,E.materialVariant=o(f),E.groupOrder=T,E.renderOrder=f.renderOrder,E.z=m,E.group=y),t++,E}function c(f,x,_,T,m,y,E){E.reversedDepth===!0&&(m=-m);let D=l(f,x,_,T,m,y);_.transmission>0?n.push(D):_.transparent===!0?r.push(D):e.push(D)}function u(f,x,_,T,m,y){let E=l(f,x,_,T,m,y);_.transmission>0?n.unshift(E):_.transparent===!0?r.unshift(E):e.unshift(E)}function p(f,x){e.length>1&&e.sort(f||lS),n.length>1&&n.sort(x||x0),r.length>1&&r.sort(x||x0)}function g(){for(let f=t,x=i.length;f<x;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:p}}function cS(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new y0,i.set(n,[o])):r>=s.length?(o=new y0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new se};break;case"SpotLight":e={position:new it,direction:new it,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function hS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function fS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pS(i){let t=new uS,e=hS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new ke,o=new ke;function l(u){let p=0,g=0,f=0,x=0,_=0,T=0,m=0,y=0,E=0,D=0,A=0,P=0,C=0,h=0,R=0,G=0;u.sort(fS);for(let V=0,Z=u.length;V<Z;V++){let v=u[V],X=v.color,nt=v.intensity,J=v.distance,$=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===is?$=v.shadow.map.texture:$=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)p+=X.r*nt,g+=X.g*nt,f+=X.b*nt;else if(v.isSunLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=$;let vt=K.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[T+Pt]=K.getMatrix(Pt),n.sunShadowCascade[T+Pt]=K._cascadeData[Pt];T+=vt,_++}n.sun[x]=j,x++}else if(v.isDirectionalLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=v.shadow.matrix,P++}n.directional[m]=j,m++}else if(v.isSpotLight){let j=t.get(v);j.position.setFromMatrixPosition(v.matrixWorld),j.color.copy(X).multiplyScalar(nt),j.distance=J,j.coneCos=Math.cos(v.angle),j.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),j.decay=v.decay,n.spot[E]=j;let K=v.shadow;if(v.map&&(n.spotLightMap[R]=v.map,R++,K.updateMatrices(v),v.castShadow&&G++),n.spotLightMatrix[E]=K.matrix,v.castShadow){let ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.spotShadow[E]=ut,n.spotShadowMap[E]=$,h++}E++}else if(v.isRectAreaLight){let j=t.get(v);j.color.copy(X).multiplyScalar(nt),j.halfWidth.set(v.width*.5,0,0),j.halfHeight.set(0,v.height*.5,0),n.rectArea[D]=j,D++}else if(v.isPointLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),j.distance=v.distance,j.decay=v.decay,v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,ut.shadowCameraNear=K.camera.near,ut.shadowCameraFar=K.camera.far,n.pointShadow[y]=ut,n.pointShadowMap[y]=$,n.pointShadowMatrix[y]=v.shadow.matrix,C++}n.point[y]=j,y++}else if(v.isHemisphereLight){let j=t.get(v);j.skyColor.copy(v.color).multiplyScalar(nt),j.groundColor.copy(v.groundColor).multiplyScalar(nt),n.hemi[A]=j,A++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;let U=n.hash;(U.sunLength!==x||U.directionalLength!==m||U.pointLength!==y||U.spotLength!==E||U.rectAreaLength!==D||U.hemiLength!==A||U.numSunShadows!==_||U.numDirectionalShadows!==P||U.numPointShadows!==C||U.numSpotShadows!==h||U.numSpotMaps!==R)&&(n.sun.length=x,n.directional.length=m,n.spot.length=E,n.rectArea.length=D,n.point.length=y,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,U.sunLength=x,U.directionalLength=m,U.pointLength=y,U.spotLength=E,U.rectAreaLength=D,U.hemiLength=A,U.numSunShadows=_,U.numDirectionalShadows=P,U.numPointShadows=C,U.numSpotShadows=h,U.numSpotMaps=R,n.version=dS++)}function c(u,p){let g=0,f=0,x=0,_=0,T=0,m=0,y=p.matrixWorldInverse;for(let E=0,D=u.length;E<D;E++){let A=u[E];if(A.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(y),g++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),f++}else if(A.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(y),_++}else if(A.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),o.identity(),s.copy(A.matrixWorld),s.premultiply(y),o.extractRotation(s),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),T++}else if(A.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(y),x++}else if(A.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:n}}function _0(i){let t=new pS(i),e=[],n=[],r=[];function s(g){p.camera=g,e.length=0,n.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function mS(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new _0(i),t.set(r,[l])):s>=o.length?(l=new _0(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function vS(i,t,e){let n=new Kr,r=new fe,s=new fe,o=new Ve,l=new Cc,c=new Ic,u={},p=e.maxTextureSize,g={[hr]:Pn,[Pn]:hr,[ai]:ai},f=new ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:gS,fragmentShader:xS}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new cr;_.setAttribute("position",new Oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ln(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let y=this.type;this.render=function(C,h,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===mg&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let G=i.getRenderTarget(),U=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Ms),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let v=y!==this.type;v&&h.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(nt=>nt.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,nt=C.length;X<nt;X++){let J=C[X],$=J.shadow;if($===void 0){ae("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let j=$.getFrameExtents();r.multiply(j),s.copy($.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,$.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||v===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===xo){if(J.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new si(r.x,r.y,{format:is,type:zi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Dr(r.x,r.y,li),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=rr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn}else J.isPointLight?($.map=new Ka(r.x),$.map.depthTexture=new Ea(r.x,ki)):($.map=new si(r.x,r.y),$.map.depthTexture=new Dr(r.x,r.y,ki)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=rr,this.type===bs?($.map.depthTexture.compareFunction=K?kd:Bd,$.map.depthTexture.minFilter=$n,$.map.depthTexture.magFilter=$n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=rn,$.map.depthTexture.magFilter=rn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ut=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,R);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Pt=0;Pt<ut;Pt++){let te=$.getCamera(Pt);if(J.isPointLight){let lt=$.camera,at=$.matrix,Vt=J.distance||lt.far;Vt!==lt.far&&(lt.far=Vt,lt.updateProjectionMatrix()),Za.setFromMatrixPosition(J.matrixWorld),lt.position.copy(Za),ef.copy(lt.position),ef.add(yS[Pt]),lt.up.copy(_S[Pt]),lt.lookAt(ef),lt.updateMatrixWorld(),at.makeTranslation(-Za.x,-Za.y,-Za.z),v0.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(v0,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget($.map),i.clear());let lt=$.getViewport(Pt);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),Z.viewport(o)}n=$.getFrustum(Pt),A(h,R,te,J,vt,this.type)}$.isPointLightShadow!==!0&&this.type===xo&&E($,R),$.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(G,U,V)};function E(C,h){let R=t.update(T);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null?C.mapPass=new si(r.x,r.y,{format:is,type:zi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(h,null,R,f,T,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value.set(C.map.width,C.map.height),x.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(h,null,R,x,T,null)}function D(C,h,R,G){let U=null,V=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)U=V;else if(U=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Z=U.uuid,v=h.uuid,X=u[Z];X===void 0&&(X={},u[Z]=X);let nt=X[v];nt===void 0&&(nt=U.clone(),X[v]=nt,h.addEventListener("dispose",P)),U=nt}if(U.visible=h.visible,U.wireframe=h.wireframe,G===xo?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:g[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=R}return U}function A(C,h,R,G,U,V){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===xo)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let X=t.update(C),nt=C.material;if(Array.isArray(nt)){let J=X.groups;for(let $=0,j=J.length;$<j;$++){let K=J[$],ut=nt[K.materialIndex];if(ut&&ut.visible){let vt=D(C,ut,G,V);C.onBeforeShadow(i,C,h,R,X,vt,K),i.renderBufferDirect(R,null,X,vt,C,K),C.onAfterShadow(i,C,h,R,X,vt,K)}}}else if(nt.visible){let J=D(C,nt,G,V);C.onBeforeShadow(i,C,h,R,X,J,null),i.renderBufferDirect(R,null,X,J,C,null),C.onAfterShadow(i,C,h,R,X,J,null)}}let v=C.children;for(let X=0,nt=v.length;X<nt;X++)A(v[X],h,R,G,U,V)}function P(C){C.target.removeEventListener("dispose",P);for(let R in u){let G=u[R],U=C.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function bS(i,t){function e(){let N=!1,st=new Ve,xt=null,St=new Ve(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,Ot,yt,ee){ee===!0&&(Ct*=yt,Lt*=yt,Ot*=yt),st.set(Ct,Lt,Ot,yt),St.equals(st)===!1&&(i.clearColor(Ct,Lt,Ot,yt),St.copy(st))},reset:function(){N=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,xt=null,St=null,Ct=null;return{setReversed:function(Lt){if(st!==Lt){let Ot=t.get("EXT_clip_control");Lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let yt=Ct;Ct=null,this.setClear(yt)}},getReversed:function(){return st},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!N&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(st&&(Lt=Zg[Lt]),St!==Lt){switch(Lt){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,xt=null,St=null,Ct=null,st=!1}}}function r(){let N=!1,st=null,xt=null,St=null,Ct=null,Lt=null,Ot=null,yt=null,ee=null;return{setTest:function(Wt){N||(Wt?Dt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Wt){st!==Wt&&!N&&(i.stencilMask(Wt),st=Wt)},setFunc:function(Wt,It,le){(xt!==Wt||St!==It||Ct!==le)&&(i.stencilFunc(Wt,It,le),xt=Wt,St=It,Ct=le)},setOp:function(Wt,It,le){(Lt!==Wt||Ot!==It||yt!==le)&&(i.stencilOp(Wt,It,le),Lt=Wt,Ot=It,yt=le)},setLocked:function(Wt){N=Wt},setClear:function(Wt){ee!==Wt&&(i.clearStencil(Wt),ee=Wt)},reset:function(){N=!1,st=null,xt=null,St=null,Ct=null,Lt=null,Ot=null,yt=null,ee=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,p={},g={},f={},x=new WeakMap,_=[],T=null,m=!1,y=null,E=null,D=null,A=null,P=null,C=null,h=null,R=new se(0,0,0),G=0,U=!1,V=null,Z=null,v=null,X=null,nt=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=j>=2);let ut=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),lt=new Ve().fromArray(Pt),at=new Ve().fromArray(te);function Vt(N,st,xt,St){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<xt;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(st+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Yt={};Yt[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(oo),Oe(!1),Qn(yd),Dt(i.CULL_FACE),Ge(Ms);function Dt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function ue(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function Qe(N,st){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[N]===st?!1:(i.bindFramebuffer(N,st),f[N]=st,!0)}function _t(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Ie(N,st){let xt=_,St=!1;if(N){xt=x.get(st),xt===void 0&&(xt=[],x.set(st,xt));let Ct=N.textures;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ot=Ct.length;Lt<Ot;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=Ct.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function ge(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let de={[Ss]:i.FUNC_ADD,[xg]:i.FUNC_SUBTRACT,[yg]:i.FUNC_REVERSE_SUBTRACT};de[_g]=i.MIN,de[vg]=i.MAX;let cn={[bg]:i.ZERO,[Mg]:i.ONE,[Sg]:i.SRC_COLOR,[Md]:i.SRC_ALPHA,[Cg]:i.SRC_ALPHA_SATURATE,[Ag]:i.DST_COLOR,[Tg]:i.DST_ALPHA,[wg]:i.ONE_MINUS_SRC_COLOR,[Sd]:i.ONE_MINUS_SRC_ALPHA,[Rg]:i.ONE_MINUS_DST_COLOR,[Eg]:i.ONE_MINUS_DST_ALPHA,[Ig]:i.CONSTANT_COLOR,[Pg]:i.ONE_MINUS_CONSTANT_COLOR,[Lg]:i.CONSTANT_ALPHA,[Dg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,st,xt,St,Ct,Lt,Ot,yt,ee,Wt){if(N===Ms){m===!0&&(ue(i.BLEND),m=!1);return}if(m===!1&&(Dt(i.BLEND),m=!0),N!==gg){if(N!==y||Wt!==U){if((E!==Ss||P!==Ss)&&(i.blendEquation(i.FUNC_ADD),E=Ss,P=Ss),Wt)switch(N){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _d:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",N);break}else switch(N){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _d:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vd:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",N);break}D=null,A=null,C=null,h=null,R.set(0,0,0),G=0,y=N,U=Wt}return}Ct=Ct||st,Lt=Lt||xt,Ot=Ot||St,(st!==E||Ct!==P)&&(i.blendEquationSeparate(de[st],de[Ct]),E=st,P=Ct),(xt!==D||St!==A||Lt!==C||Ot!==h)&&(i.blendFuncSeparate(cn[xt],cn[St],cn[Lt],cn[Ot]),D=xt,A=St,C=Lt,h=Ot),(yt.equals(R)===!1||ee!==G)&&(i.blendColor(yt.r,yt.g,yt.b,ee),R.copy(yt),G=ee),y=N,U=!1}function Sn(N,st){N.side===ai?ue(i.CULL_FACE):Dt(i.CULL_FACE);let xt=N.side===Pn;st&&(xt=!xt),Oe(xt),N.blending===yo&&N.transparent===!1?Ge(Ms):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;l.setTest(St),St&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){V!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),V=N)}function Qn(N){N!==fg?(Dt(i.CULL_FACE),N!==Z&&(N===yd?i.cullFace(i.BACK):N===pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),Z=N}function hn(N){N!==v&&($&&i.lineWidth(N),v=N)}function Vn(N,st,xt){N?(Dt(i.POLYGON_OFFSET_FILL),(X!==st||nt!==xt)&&(X=st,nt=xt,o.getReversed()&&(st=-st,xt=-xt),i.polygonOffset(st,xt))):ue(i.POLYGON_OFFSET_FILL)}function Gn(N){N?Dt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function wn(N){N===void 0&&(N=i.TEXTURE0+J-1),ut!==N&&(i.activeTexture(N),ut=N)}function z(N,st,xt){xt===void 0&&(ut===null?xt=i.TEXTURE0+J-1:xt=ut);let St=vt[xt];St===void 0&&(St={type:void 0,texture:void 0},vt[xt]=St),(St.type!==N||St.texture!==st)&&(ut!==xt&&(i.activeTexture(xt),ut=xt),i.bindTexture(N,st||Yt[N]),St.type=N,St.texture=st)}function _n(){let N=vt[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function je(){try{i.texSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){re("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){re("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function ht(){try{i.texImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function dt(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function Mt(N,st){g[N]!==st&&(i.pixelStorei(N,st),g[N]=st)}function At(N){lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ot(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function ct(N,st){let xt=u.get(st);xt===void 0&&(xt=new WeakMap,u.set(st,xt));let St=xt.get(N);St===void 0&&(St=i.getUniformBlockIndex(st,N.name),i.uniformBlockBinding(st,St,St),xt.set(N,St))}function Tt(N,st,xt){let Ct=u.get(st).get(N);c[Ct]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,xt),c[Ct]=xt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},ut=null,vt={},f={},c={},x=new WeakMap,_=[],T=null,m=!1,y=null,E=null,D=null,A=null,P=null,C=null,h=null,R=new se(0,0,0),G=0,U=!1,V=null,Z=null,v=null,X=null,nt=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Dt,disable:ue,bindFramebuffer:Qe,getBoundFramebuffer:_t,drawBuffers:Ie,useProgram:ge,setBlending:Ge,setMaterial:Sn,setFlipSided:Oe,setCullFace:Qn,setLineWidth:hn,setPolygonOffset:Vn,setScissorTest:Gn,activeTexture:wn,bindTexture:z,unbindTexture:_n,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:W,texImage3D:ht,pixelStorei:Mt,getParameter:dt,updateUBOMapping:ct,uniformBlockBinding:Tt,texStorage2D:I,texStorage3D:M,texSubImage2D:Et,texSubImage3D:je,compressedTexSubImage2D:Kt,compressedTexSubImage3D:oe,scissor:At,viewport:ot,reset:Nt}}function MS(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,p=new WeakMap,g=new Set,f,x=new WeakMap,_=new Set,T=new FinalizationRegistry(I=>_.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,M){return m?new OffscreenCanvas(I,M):lo("canvas")}function E(I,M,W){let ht=1,dt=oe(I);if((dt.width>W||dt.height>W)&&(ht=W/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(ht*dt.width),At=Math.floor(ht*dt.height);f===void 0&&(f=y(Mt,At));let ot=M?y(Mt,At):f;return ot.width=Mt,ot.height=At,ot.getContext("2d").drawImage(I,0,0,Mt,At),ae("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Mt+"x"+At+")."),ot}else return"data"in I&&ae("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function D(I){return I.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function A(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,M,W,ht,dt,Mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let At;ht&&(At=t.get("EXT_texture_norm16"),At||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=M;if(M===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8),W===i.UNSIGNED_SHORT&&At&&(ot=At.R16_EXT),W===i.SHORT&&At&&(ot=At.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),M===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8),W===i.UNSIGNED_SHORT&&At&&(ot=At.RG16_EXT),W===i.SHORT&&At&&(ot=At.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(ot=At.RGB16_EXT),W===i.SHORT&&At&&(ot=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),M===i.RGBA){let ct=Mt?ma:Se.getTransfer(dt);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=ct===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(ot=At.RGBA16_EXT),W===i.SHORT&&At&&(ot=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function h(I,M){let W;return I?M===null||M===ki||M===Ts?W=i.DEPTH24_STENCIL8:M===li?W=i.DEPTH32F_STENCIL8:M===_o&&(W=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ki||M===Ts?W=i.DEPTH_COMPONENT24:M===li?W=i.DEPTH_COMPONENT32F:M===_o&&(W=i.DEPTH_COMPONENT16),W}function R(I,M){return D(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function G(I){let M=new WeakRef(I);n.get(I).__ref=M,_.add(M),T.register(I,M,M)}function U(I){let M=n.get(I).__ref;M!==void 0&&(_.delete(M),T.unregister(M))}function V(I){v(I.target)}function Z(I){X(I.target)}function v(I){I.removeEventListener("dispose",V),U(I),J(I),I.isVideoTexture&&p.delete(I),I.isHTMLTexture&&g.delete(I)}function X(I){I.removeEventListener("dispose",Z),U(I),j(I)}function nt(){for(let I of _){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?X(M):v(M))}_.clear(),g.clear()}function J(I){let M=n.get(I);if(M.__webglInit===void 0)return;let W=I.source,ht=x.get(W);if(ht){let dt=ht[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&$(I),Object.keys(ht).length===0&&x.delete(W)}n.remove(I)}function $(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let W=I.source,ht=x.get(W);delete ht[M.__cacheKey],o.memory.textures--}function j(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&v(W),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let Mt=0;Mt<M.__webglFramebuffer[dt].length;Mt++)i.deleteFramebuffer(M.__webglFramebuffer[dt][Mt]);else i.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[dt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ht=I.textures;for(let dt=0,Mt=ht.length;dt<Mt;dt++){let At=n.get(ht[dt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ht[dt])}n.remove(I)}let K=0;function ut(){K=0}function vt(){return K}function Pt(I){K=I}function te(){let I=K;return I>=r.maxTextures&&ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,I}function lt(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function at(I,M){let W=n.get(I);if(I.isVideoTexture&&je(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ht=I.image;if(ht===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,I,M);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function Vt(I,M){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,M);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Yt(I,M){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Dt(I,M){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Sn(W,I,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let ue={[Bi]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},Qe={[rn]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[Pd]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Fg]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},_t={[zg]:i.NEVER,[zd]:i.ALWAYS,[Hg]:i.LESS,[Bd]:i.LEQUAL,[Vg]:i.EQUAL,[kd]:i.GEQUAL,[Gg]:i.GREATER,[Wg]:i.NOTEQUAL};function Ie(I,M){let W=M.magFilter,ht=M.minFilter;if(M.type===li&&M.format!==rr&&M.format!==fr&&t.has("OES_texture_float_linear")===!1&&((W!==rn||ht!==rn&&ht!==Wc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=rn,ht=ht!==rn&&ht!==$n&&M.mipmaps.length>0?Wc:rn),i.texParameteri(I,i.TEXTURE_WRAP_S,ue[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ue[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ue[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Qe[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Qe[ht]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===rn||M.minFilter!==Pd&&M.minFilter!==ws||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(I,M){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",V),G(M));let ht=M.source,dt=x.get(ht);dt===void 0&&(dt={},x.set(ht,dt));let Mt=lt(M);if(Mt!==I.__cacheKey){dt[Mt]===void 0&&(dt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),dt[Mt].usedTimes++;let At=dt[I.__cacheKey];At!==void 0&&(dt[I.__cacheKey].usedTimes--,At.usedTimes===0&&$(M)),I.__cacheKey=Mt,I.__webglTexture=dt[Mt].texture}return W}function de(I,M,W){return Math.floor(Math.floor(I/W)/M)}function cn(I,M,W,ht){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ht,M.data);else{Mt.sort((Nt,N)=>Nt.start-N.start);let At=0;for(let Nt=1;Nt<Mt.length;Nt++){let N=Mt[At],st=Mt[Nt],xt=N.start+N.count,St=de(st.start,M.width,4),Ct=de(N.start,M.width,4);st.start<=xt+1&&St===Ct&&de(st.start+st.count-1,M.width,4)===St?N.count=Math.max(N.count,st.start+st.count-N.start):(++At,Mt[At]=st)}Mt.length=At+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Nt=0,N=Mt.length;Nt<N;Nt++){let st=Mt[Nt],xt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Ct=xt%M.width,Lt=Math.floor(xt/M.width),Ot=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,Ot,yt,W,ht,M.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ge(I,M,W){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=ge(I,M),Mt=M.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+W);let At=n.get(Mt);if(Mt.version!==At.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=Se.getPrimaries(Se.workingColorSpace),ee=M.colorSpace===Vi?null:Se.getPrimaries(M.colorSpace),Wt=M.colorSpace===Vi||yt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ct=E(M.image,!1,r.maxTextureSize);ct=Kt(M,ct);let Tt=s.convert(M.format,M.colorSpace),Nt=s.convert(M.type),N=C(M.internalFormat,Tt,Nt,M.normalized,M.colorSpace,M.isVideoTexture);Ie(ht,M);let st,xt=M.mipmaps,St=M.isVideoTexture!==!0,Ct=At.__version===void 0||dt===!0,Lt=Mt.dataReady,Ot=R(M,ct);if(M.isDepthTexture)N=h(M.format===fr,M.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Tt,Nt,null));else if(M.isDataTexture)if(xt.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,xt[0].width,xt[0].height);for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,Nt,st.data):e.texImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,Tt,Nt,st.data);M.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ct.width,ct.height),Lt&&cn(M,ct,Tt,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Tt,Nt,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,xt[0].width,xt[0].height,ct.depth);for(let yt=0,ee=xt.length;yt<ee;yt++)if(st=xt[yt],M.format!==Hi)if(Tt!==null)if(St){if(Lt)if(M.layerUpdates.size>0){let Wt=Yd(st.width,st.height,M.format,M.type);for(let It of M.layerUpdates){let le=st.data.subarray(It*Wt/st.data.BYTES_PER_ELEMENT,(It+1)*Wt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,It,st.width,st.height,1,Tt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Tt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,N,st.width,st.height,ct.depth,0,st.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Tt,Nt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,N,st.width,st.height,ct.depth,0,Tt,Nt,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,xt[0].width,xt[0].height);for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],M.format!==Hi?Tt!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,st.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,Nt,st.data):e.texImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,Tt,Nt,st.data)}else if(M.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,ct.width,ct.height,ct.depth),Lt)if(M.layerUpdates.size>0){let yt=Yd(ct.width,ct.height,M.format,M.type);for(let ee of M.layerUpdates){let Wt=ct.data.subarray(ee*yt/ct.data.BYTES_PER_ELEMENT,(ee+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ct.width,ct.height,1,Tt,Nt,Wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(M.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,Ot,N,ct.width,ct.height,ct.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,N,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(M.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,Ot,N,ct.width,ct.height);else{let yt=ct.width,ee=ct.height;for(let Wt=0;Wt<Ot;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,N,yt,ee,0,Tt,Nt,null),yt>>=1,ee>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==yt){yt.appendChild(ct),g.add(M),yt.onpaint=le=>{let Ue=le.changedElements;for(let un of g)Ue.includes(un.image)&&(un.needsUpdate=!0)},yt.requestPaint();return}let ee;try{ee=yt.getElementImageDefaultSize(ct)}catch(le){if(le.name!=="InvalidStateError")throw le;yt.requestPaint();return}let Wt=Math.ceil(ee.width),It=Math.ceil(ee.height);if(Wt===0||It===0)return;(Ct||I.__width!==Wt||I.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Wt,I.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Wt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&Ct){let yt=oe(xt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,N,yt.width,yt.height)}for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt,Nt,st):e.texImage2D(i.TEXTURE_2D,yt,N,Tt,Nt,st);M.generateMipmaps=!1}else if(St){if(Ct){let yt=oe(ct);e.texStorage2D(i.TEXTURE_2D,Ot,N,yt.width,yt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,N,Tt,Nt,ct);D(M)&&M.mipmapsAutoUpdate===!0&&A(ht),At.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Sn(I,M,W){if(M.image.length!==6)return;let ht=ge(I,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let Mt=n.get(dt);if(dt.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let At=Se.getPrimaries(Se.workingColorSpace),ot=M.colorSpace===Vi?null:Se.getPrimaries(M.colorSpace),ct=M.colorSpace===Vi||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,Nt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Tt&&!Nt?N[It]=E(M.image[It],!0,r.maxCubemapSize):N[It]=Nt?M.image[It].image:M.image[It],N[It]=Kt(M,N[It]);let st=N[0],xt=s.convert(M.format,M.colorSpace),St=s.convert(M.type),Ct=C(M.internalFormat,xt,St,M.normalized,M.colorSpace),Lt=M.isVideoTexture!==!0,Ot=Mt.__version===void 0||ht===!0,yt=dt.dataReady,ee=R(M,st);Ie(i.TEXTURE_CUBE_MAP,M);let Wt;if(M.isDepthTexture){if(Ct=h(M.format===fr,M.type),Ot)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,st.width,st.height,0,xt,St,null)}else if(Tt){Lt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ct,st.width,st.height);for(let It=0;It<6;It++){Wt=N[It].mipmaps;for(let le=0;le<Wt.length;le++){let Ue=Wt[le];M.format!==Hi?xt!==null?Lt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ue.width,Ue.height,xt,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Ct,Ue.width,Ue.height,0,Ue.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ue.width,Ue.height,xt,St,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Ct,Ue.width,Ue.height,0,xt,St,Ue.data)}}}else{if(Wt=M.mipmaps,Lt&&Ot){Wt.length>0&&ee++;let It=oe(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Nt){Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,xt,St,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,N[It].width,N[It].height,0,xt,St,N[It].data);for(let le=0;le<Wt.length;le++){let un=Wt[le].image[It].image;Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,un.width,un.height,xt,St,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Ct,un.width,un.height,0,xt,St,un.data)}}else{Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,xt,St,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,xt,St,N[It]);for(let le=0;le<Wt.length;le++){let Ue=Wt[le];Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,xt,St,Ue.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Ct,xt,St,Ue.image[It])}}}D(M)&&M.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Mt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Oe(I,M,W,ht,dt,Mt){let At=s.convert(W.format,W.colorSpace),ot=s.convert(W.type),ct=C(W.internalFormat,At,ot,W.normalized,W.colorSpace),Tt=n.get(M),Nt=n.get(W);if(Nt.__renderTarget=M,!Tt.__hasExternalTextures){let N=Math.max(1,M.width>>Mt),st=Math.max(1,M.height>>Mt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Mt,ct,N,st,M.depth,0,At,ot,null):e.texImage2D(dt,Mt,ct,N,st,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,Nt.__webglTexture,0,Pe(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,Nt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qn(I,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ht=M.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,Mt=h(M.stencilBuffer,dt),At=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),Mt,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let ht=M.textures;for(let dt=0;dt<ht.length;dt++){let Mt=ht[dt],At=s.convert(Mt.format,Mt.colorSpace),ot=s.convert(Mt.type),ct=C(Mt.internalFormat,At,ot,Mt.normalized,Mt.colorSpace);Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),ct,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(I,M,W){let ht=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(M.depthTexture);dt.__renderTarget=M;let Mt=ht?M.depthTexture.image[0]:M.depthTexture.image;(!dt.__webglTexture||Mt.width!==M.width||Mt.height!==M.height)&&(Mt.width=M.width,Mt.height=M.height,M.depthTexture.needsUpdate=!0),ht?Dt(M.depthTexture,0):at(M.depthTexture,0);let At=dt.__webglTexture,ot=Pe(M),ct=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Tt=M.depthTexture.format===fr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===rr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else if(M.depthTexture.format===fr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vn(I){let M=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=ht}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)hn(M.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?hn(M.__webglFramebuffer[0],I,0):hn(M.__webglFramebuffer,I,0);else if(W){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),Qn(M.__webglDepthbuffer[ht],I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Qn(M.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gn(I,M,W){let ht=n.get(I);M!==void 0&&Oe(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Vn(I)}function wn(I){let M=I.texture,W=n.get(I),ht=n.get(M);I.addEventListener("dispose",Z),G(I);let dt=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,At=dt.length>1;if(At||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,o.memory.textures++),Mt){W.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0){W.__webglFramebuffer[ot]=[];for(let ct=0;ct<M.mipmaps.length;ct++)W.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else W.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)W.__webglFramebuffer[ot]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,ct=dt.length;ot<ct;ot++){let Tt=n.get(dt[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Et(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let ct=dt[ot];W.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ot]);let Tt=s.convert(ct.format,ct.colorSpace),Nt=s.convert(ct.type),N=C(ct.internalFormat,Tt,Nt,ct.normalized,ct.colorSpace,I.isXRRenderTarget===!0),st=Pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,W.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qn(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Oe(W.__webglFramebuffer[ot][ct],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Oe(W.__webglFramebuffer[ot],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);D(M)?A(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ot=0,ct=dt.length;ot<ct;ot++){let Tt=dt[ot],Nt=n.get(Tt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),Ie(N,Tt),Oe(W.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+ot,N,0),D(Tt)&&A(N)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ht.__webglTexture),Ie(ot,M),M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Oe(W.__webglFramebuffer[ct],I,M,i.COLOR_ATTACHMENT0,ot,ct);else Oe(W.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,ot,0);D(M)?A(ot):M.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Vn(I)}function z(I){let M=I.textures;for(let W=0,ht=M.length;W<ht;W++){let dt=M[W];if(D(dt)&&dt.mipmapsAutoUpdate===!0){let Mt=P(I),At=n.get(dt).__webglTexture;e.bindTexture(Mt,At),A(Mt),e.unbindTexture()}}}let _n=[];function Re(I){if(I.samples>0){if(Et(I)===!1){let M=I.textures,W=I.width,ht=I.height,dt=i.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),ot=M.length>1;if(ot)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(M[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,dt,i.NEAREST),c===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_n.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(M[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Pe(I){return Math.min(r.maxSamples,I.samples)}function Et(I){let M=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function je(I){let M=o.render.frame;p.get(I)!==M&&(p.set(I,M),I.update())}function Kt(I,M){let W=I.colorSpace,ht=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==pa&&W!==Vi&&(Se.getTransfer(W)===Ne?(ht!==Hi||dt!==Kn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",W)),M}function oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=ut,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=at,this.setTexture2DArray=Vt,this.setTexture3D=Yt,this.setTextureCube=Dt,this.rebindTextures=Gn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Vn,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Et,this.dispose=nt}function SS(i,t){function e(n,r=Vi){let s,o=Se.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ld)return i.BYTE;if(n===Dd)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Fd)return i.ALPHA;if(n===Od)return i.RGB;if(n===Hi)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===is)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===Ha||n===Va||n===Ga||n===Wa)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===jc||n===tu||n===eu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===iu||n===ru||n===su||n===ou||n===Xa||n===au)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===iu)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ru)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===su)return s.COMPRESSED_R11_EAC;if(n===ou)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return s.COMPRESSED_RG11_EAC;if(n===au)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu||n===xu||n===yu||n===_u||n===vu||n===bu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===du)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_u)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mu||n===Su||n===wu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Mu)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Su)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tu||n===Eu||n===qa||n===Au)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function AS(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Wd(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,E,D,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(m,y):y.isMeshLambertMaterial?(s(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(m,y),g(m,y)):y.isMeshPhongMaterial?(s(m,y),p(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(m,y),f(m,y),y.isMeshPhysicalMaterial&&x(m,y,A)):y.isMeshMatcapMaterial?(s(m,y),_(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),T(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&l(m,y)):y.isPointsMaterial?c(m,y,E,D):y.isSpriteMaterial?u(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Pn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Pn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let E=t.get(y),D=E.envMap,A=E.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(P0),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function l(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,E,D){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*E,m.scale.value=D*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function p(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function g(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function f(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function x(m,y,E){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Pn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,y){y.matcap&&(m.matcap.value=y.matcap)}function T(m,y){let E=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function RS(i,t,e,n){let r={},s={};function o(E,D){let A=D.program;n.uniformBlockBinding(E,A,r[E.id])}function l(E,D){let A=r[E.id];A===void 0&&(_(E),A=c(E),r[E.id]=A,E.addEventListener("dispose",m));let P=D.program;n.updateUBOMapping(E,P);let C=t.render.frame;s[E.id]!==C&&(u(E),s[E.id]=C)}function c(E){let D=i.createBuffer(),A=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function u(E){let D=r[E.id],A=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let C=0,h=A.length;C<h;C++){let R=A[C];if(Array.isArray(R))for(let G=0,U=R.length;G<U;G++)p(R[G],C,G,P);else p(R,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,D,A,P){if(f(E,D,A,P)===!0){let C=E.__offset,h=E.value;if(Array.isArray(h)){let R=0;for(let G=0;G<h.length;G++){let U=h[G],V=T(U,!0);g(U,E.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,E.__data)}}function g(E,D,A){typeof E=="number"||typeof E=="boolean"?D[A]=E:E.isMatrix3?(D[A]=E.elements[0],D[A+1]=E.elements[1],D[A+2]=E.elements[2],D[A+3]=0,D[A+4]=E.elements[3],D[A+5]=E.elements[4],D[A+6]=E.elements[5],D[A+7]=0,D[A+8]=E.elements[6],D[A+9]=E.elements[7],D[A+10]=E.elements[8],D[A+11]=0):ArrayBuffer.isView(E)?D.set(E.subarray(0,D.length-A),A):E.toArray(D,A)}function f(E,D,A,P){let C=E.value,h=D+"_"+A;if(Array.isArray(C)){P[h]===void 0&&(P[h]=[]);let R=P[h],G=!1;for(let U=0;U<C.length;U++)x(C[U],R,U)===!0&&(G=!0);return G}return x(C,P,h)}function x(E,D,A){if(D[A]===void 0)return typeof E=="number"||typeof E=="boolean"?D[A]=E:ArrayBuffer.isView(E)?D[A]=E.slice():D[A]=E.clone(),!0;{let P=D[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return D[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function _(E){let D=E.uniforms,A=0,P=16;for(let h=0,R=D.length;h<R;h++){let G=Array.isArray(D[h])?D[h]:[D[h]];for(let U=0,V=G.length;U<V;U++){let Z=G[U],v=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(D[h])||Array.isArray(Z.value),nt=A;for(let $=0,j=v.length;$<j;$++){let K=v[$],ut=T(K,X),vt=A%P,Pt=vt%ut.boundary,te=vt+Pt;A+=Pt,te!==0&&P-te<ut.storage&&(A+=P-te),$===0&&(nt=A),A+=ut.storage}let J=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new J((A-nt)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=nt}}let C=A%P;return C>0&&(A+=P-C),E.__size=A,E.__cache={},this}function T(E,D){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",E),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let D=E.target;D.removeEventListener("dispose",m),i.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function y(){for(let E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:o,update:l,dispose:y}}function IS(){return pr===null&&(pr=new ba(CS,16,16,is,zi),pr.name="DFG_LUT",pr.minFilter=$n,pr.magFilter=$n,pr.wrapS=ir,pr.wrapT=ir,pr.generateMipmaps=!1,pr.needsUpdate=!0),pr}var Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,Qy,jy,t_,e_,n_,i_,r_,s_,o_,a_,l_,c_,u_,h_,d_,f_,p_,m_,g_,x_,y_,__,v_,b_,M_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,ye,Ka,Pu,Sb,n0,wb,nf,Ft,mr,Cu,Eb,M0,i0,Lb,Db,S0,w0,Nb,Ub,Fb,bo,Yb,T0,E0,A0,R0,C0,I0,r0,s0,o0,a0,l0,rf,sf,of,tf,vo,FM,OM,h0,HM,Iu,YM,ZM,KM,jM,eS,rS,lf,cf,dS,gS,xS,yS,_S,v0,Za,ef,wS,TS,uf,hf,ES,P0,CS,pr,Du,df=Wr(()=>{jd();jd();Wy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xy=`#ifdef USE_ALPHAHASH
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
#endif`,qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$y=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jy=`#ifdef USE_AOMAP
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
#endif`,Ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qy=`#ifdef USE_BATCHING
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
#endif`,jy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,p_=`vec3 transformedNormal = objectNormal;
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
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",v_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U_=`#ifdef USE_ANISOTROPY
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z_=`PhysicalMaterial material;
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
#endif`,H_=`uniform sampler2D dfgLUT;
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
}`,V_=`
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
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
#endif`,ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dv=`#ifdef USE_NORMALMAP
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
#endif`,fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rv=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wv=`uniform sampler2D t2D;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform float backgroundBlurriness;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,Jv=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`uniform float scale;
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
}`,nb=`uniform vec3 diffuse;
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
}`,ib=`#include <common>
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
}`,rb=`uniform vec3 diffuse;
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
}`,sb=`#define LAMBERT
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
}`,ob=`#define LAMBERT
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
}`,ab=`#define MATCAP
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
}`,lb=`#define MATCAP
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
}`,cb=`#define NORMAL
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
}`,ub=`#define NORMAL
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
}`,hb=`#define PHONG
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
}`,db=`#define PHONG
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
}`,fb=`#define STANDARD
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
}`,pb=`#define STANDARD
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
}`,mb=`#define TOON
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
}`,gb=`#define TOON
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
}`,xb=`uniform float size;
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
}`,yb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,vb=`uniform vec3 color;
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
}`,bb=`uniform float rotation;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Wy,alphahash_pars_fragment:Xy,alphamap_fragment:qy,alphamap_pars_fragment:Yy,alphatest_fragment:$y,alphatest_pars_fragment:Zy,aomap_fragment:Jy,aomap_pars_fragment:Ky,batching_pars_vertex:Qy,batching_vertex:jy,begin_vertex:t_,beginnormal_vertex:e_,bsdfs:n_,iridescence_fragment:i_,bumpmap_pars_fragment:r_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:u_,color_pars_vertex:h_,color_vertex:d_,common:f_,defaultnormal_vertex:p_,displacementmap_pars_vertex:m_,displacementmap_vertex:g_,emissivemap_fragment:x_,emissivemap_pars_fragment:y_,colorspace_fragment:__,colorspace_pars_fragment:v_,envmap_fragment:b_,envmap_common_pars_fragment:M_,envmap_pars_fragment:S_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:U_,envmap_vertex:T_,fog_vertex:E_,fog_pars_vertex:A_,fog_fragment:R_,fog_pars_fragment:C_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:P_,lights_lambert_fragment:L_,lights_lambert_pars_fragment:D_,lights_pars_begin:N_,lights_toon_fragment:F_,lights_toon_pars_fragment:O_,lights_phong_fragment:B_,lights_phong_pars_fragment:k_,lights_physical_fragment:z_,lights_physical_pars_fragment:H_,lights_fragment_begin:V_,lights_fragment_maps:G_,lights_fragment_end:W_,lightprobes_pars_fragment:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:$_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:Q_,map_particle_pars_fragment:j_,metalnessmap_fragment:tv,metalnessmap_pars_fragment:ev,morphinstance_vertex:nv,morphcolor_vertex:iv,morphnormal_vertex:rv,morphtarget_pars_vertex:sv,morphtarget_vertex:ov,normal_fragment_begin:av,normal_fragment_maps:lv,normal_pars_fragment:cv,normal_pars_vertex:uv,normal_vertex:hv,normalmap_pars_fragment:dv,clearcoat_normal_fragment_begin:fv,clearcoat_normal_fragment_maps:pv,clearcoat_pars_fragment:mv,iridescence_pars_fragment:gv,opaque_fragment:xv,packing:yv,premultiplied_alpha_fragment:_v,project_vertex:vv,dithering_fragment:bv,dithering_pars_fragment:Mv,roughnessmap_fragment:Sv,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Av,shadowmask_pars_fragment:Rv,skinbase_vertex:Cv,skinning_pars_vertex:Iv,skinning_vertex:Pv,skinnormal_vertex:Lv,specularmap_fragment:Dv,specularmap_pars_fragment:Nv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Fv,transmission_fragment:Ov,transmission_pars_fragment:Bv,uv_pars_fragment:kv,uv_pars_vertex:zv,uv_vertex:Hv,worldpos_vertex:Vv,background_vert:Gv,background_frag:Wv,backgroundCube_vert:Xv,backgroundCube_frag:qv,cube_vert:Yv,cube_frag:$v,depth_vert:Zv,depth_frag:Jv,distance_vert:Kv,distance_frag:Qv,equirect_vert:jv,equirect_frag:tb,linedashed_vert:eb,linedashed_frag:nb,meshbasic_vert:ib,meshbasic_frag:rb,meshlambert_vert:sb,meshlambert_frag:ob,meshmatcap_vert:ab,meshmatcap_frag:lb,meshnormal_vert:cb,meshnormal_frag:ub,meshphong_vert:hb,meshphong_frag:db,meshphysical_vert:fb,meshphysical_frag:pb,meshtoon_vert:mb,meshtoon_frag:gb,points_vert:xb,points_frag:yb,shadow_vert:_b,shadow_frag:vb,sprite_vert:bb,sprite_frag:Mb},Ka=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new wa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qr(5,5,5),s=new ur({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ms});s.uniforms.tEquirect.value=e;let o=new ln(r,s),l=e.minFilter;return e.minFilter===ws&&(e.minFilter=$n),new go(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Pu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new go(1,10,null),this._boxMesh=new ln(new Qr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ur||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Sb=256,n0=256,wb=512,nf=class{constructor(t){this._cubeMapGenerator=new Pu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ru(6/s),16),Sb),l=Math.min(2*o,n0),c=2/l,u=2/o,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Lu(o,!1,!1),n.texture.minFilter=$n);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tb());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(g.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Ur||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ru(r),n0),wb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},mr={basic:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Hn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Hn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Hn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Hn([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Hn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Hn([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Hn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Hn([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Hn([Ft.common,Ft.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Hn([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};mr.physical={uniforms:Hn([mr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};Cu={r:0,b:0,g:0},Eb=new ke,M0=new he;M0.set(-1,0,0,0,1,0,0,0,1);i0=256,Lb=3,Db=20,S0=256,w0=16,Nb=3,Ub=new it,Fb=new se,bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=Ub}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,f=c.autoClearColor,x=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(Fb));let m=new go(n,r,p);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=x,c.autoClearStencil=_,t.background=T,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(i0,Ru(t))}_fromTexture(t,e){t.mapping===Ur||t.mapping===ns?this._setSize(t.image.length===0?i0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lu(t,!1,!1),n=Math.log2(t)-Lb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ob(),this._integrationMaterial=Bb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/w0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Nb)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};Yb={[wd]:"LINEAR_TONE_MAPPING",[Td]:"REINHARD_TONE_MAPPING",[Ed]:"CINEON_TONE_MAPPING",[Ba]:"ACES_FILMIC_TONE_MAPPING",[Rd]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[Ad]:"CUSTOM_TONE_MAPPING"};T0=new kn,E0=new Dr(1,1),A0=new Ea(1),R0=new ga,C0=new wc,I0=new wa,r0=[],s0=[],o0=new Float32Array(16),a0=new Float32Array(9),l0=new Float32Array(4);rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pM(e.type)}},sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=NM(e.type)}},of=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},tf=/(\w+)(\])?(\[|\.)?/g;vo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);UM(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};FM=37297,OM=0;h0=new he;HM={[wd]:"Linear",[Td]:"Reinhard",[Ed]:"Cineon",[Ba]:"ACESFilmic",[Rd]:"AgX",[Cd]:"Neutral",[Ad]:"Custom"};Iu=new it;YM=/^[ \t]*#include +<([\w\d./]+)>/gm;ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;KM={[bs]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};jM={[ns]:"ENVMAP_MODE_REFRACTION"};eS={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[Ng]:"ENVMAP_BLENDING_MIX",[Ug]:"ENVMAP_BLENDING_ADD"};rS=0,lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cf(t),e.set(t,n)),n}},cf=class{constructor(t){this.id=rS++,this.code=t,this.usedTimes=0}};dS=0;gS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xS=`uniform sampler2D shadow_pass;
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
}`,yS=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],_S=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],v0=new ke,Za=new it,ef=new it;wS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TS=`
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

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ur({vertexShader:wS,fragmentShader:TS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends sr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,p=null,g=null,f=null,x=null,_=null,T=typeof XRWebGLBinding<"u",m=new uf,y={},E=e.getContextAttributes(),D=null,A=null,P=[],C=[],h=new fe,R=null,G=null,U=new Bn;U.viewport=new Ve;let V=new Bn;V.viewport=new Ve;let Z=[U,V],v=new Hc,X=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=P[lt];return at===void 0&&(at=new ho,P[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=P[lt];return at===void 0&&(at=new ho,P[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=P[lt];return at===void 0&&(at=new ho,P[lt]=at),at.getHandSpace()};function J(lt){let at=C.indexOf(lt.inputSource);if(at===-1)return;let Vt=P[at];Vt!==void 0&&(Vt.update(lt.inputSource,lt.frame,u||o),Vt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function $(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",j);for(let lt=0;lt<P.length;lt++){let at=C[lt];at!==null&&(C[lt]=null,P[lt].disconnect(at))}X=null,nt=null,m.reset();for(let lt in y)delete y[lt];if(t.setRenderTarget(D),x=null,f=null,g=null,r=null,A=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),G!==null){let lt=G.camera;lt.fov=G.fov,lt.zoom=G.zoom,lt.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(D=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",$),r.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Yt=null,Dt=null;E.depth&&(Dt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=E.stencil?fr:rr,Yt=E.stencil?Ts:ki);let ue={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new si(f.textureWidth,f.textureHeight,{format:Hi,type:Kn,depthTexture:new Dr(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Vt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,e,Vt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new si(x.framebufferWidth,x.framebufferHeight,{format:Hi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(lt){for(let at=0;at<lt.removed.length;at++){let Vt=lt.removed[at],Yt=C.indexOf(Vt);Yt>=0&&(C[Yt]=null,P[Yt].disconnect(Vt))}for(let at=0;at<lt.added.length;at++){let Vt=lt.added[at],Yt=C.indexOf(Vt);if(Yt===-1){for(let ue=0;ue<P.length;ue++)if(ue>=C.length){C.push(Vt),Yt=ue;break}else if(C[ue]===null){C[ue]=Vt,Yt=ue;break}if(Yt===-1)break}let Dt=P[Yt];Dt&&Dt.connect(Vt)}}function K(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let at=lt.near,Vt=lt.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(Vt=m.depthFar)),v.near=V.near=U.near=at,v.far=V.far=U.far=Vt,(X!==v.near||nt!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),X=v.near,nt=v.far),v.layers.mask=lt.layers.mask|6,U.layers.mask=v.layers.mask&-5,V.layers.mask=v.layers.mask&-3;let Yt=lt.parent,Dt=v.cameras;K(v,Yt);for(let ue=0;ue<Dt.length;ue++)K(Dt[ue],Yt);v.projectionMatrix.copy(U.projectionMatrix),v.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&lt.isPerspectiveCamera&&(G={camera:lt,fov:lt.fov,zoom:lt.zoom}),ut(lt,v,Yt)};function ut(lt,at,Vt){Vt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(Vt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=bc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(v)},this.getCameraTexture=function(lt){return y[lt]};let vt=null;function Pt(lt,at){if(p=at.getViewerPose(u||o),_=at,p!==null){let Vt=p.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let Yt=!1;Vt.length!==v.cameras.length&&(v.cameras.length=0,Yt=!0);for(let _t=0;_t<Vt.length;_t++){let Ie=Vt[_t],ge=null;if(x!==null)ge=x.getViewport(Ie);else{let cn=g.getViewSubImage(f,Ie);ge=cn.viewport,_t===0&&(t.setRenderTargetTextures(A,cn.colorTexture,cn.depthStencilTexture),t.setRenderTarget(A))}let de=Z[_t];de===void 0&&(de=new Bn,de.layers.enable(_t),de.viewport=new Ve,Z[_t]=de),de.matrix.fromArray(Ie.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Ie.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ge.x,ge.y,ge.width,ge.height),_t===0&&(v.matrix.copy(de.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Yt===!0&&v.cameras.push(de)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let _t=g.getDepthInformation(Vt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let _t=0;_t<Vt.length;_t++){let Ie=Vt[_t].camera;if(Ie){let ge=y[Ie];ge||(ge=new Aa,y[Ie]=ge);let de=g.getCameraImage(Ie);ge.sourceTexture=de}}}}for(let Vt=0;Vt<P.length;Vt++){let Yt=C[Vt],Dt=P[Vt];Yt!==null&&Dt!==void 0&&Dt.update(Yt,at,u||o)}vt&&vt(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let te=new b0;te.setAnimationLoop(Pt),this.setAnimationLoop=function(lt){vt=lt},this.dispose=function(){}}},ES=new ke,P0=new he;P0.set(-1,0,0,0,1,0,0,0,1);CS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pr=null;Du=class{constructor(t={}){let{canvas:e=qg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:x=Kn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let T=x,m=new Set([Kc,Jc,Zc]),y=new Set([Kn,ki,_o,Ts,qc,Yc]),E=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,h=[],R=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,V=!1,Z=null,v=null,X=null,nt=null;this._outputColorSpace=Cn;let J=0,$=0,j=null,K=-1,ut=null,vt=new Ve,Pt=new Ve,te=null,lt=new se(0),at=0,Vt=e.width,Yt=e.height,Dt=1,ue=null,Qe=null,_t=new Ve(0,0,Vt,Yt),Ie=new Ve(0,0,Vt,Yt),ge=!1,de=new Kr,cn=new Ac,Ge=!1,Sn=!1,Oe=new ke,Qn=new it,hn=new Ve,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gn=!1;function wn(){return j===null?Dt:1}let z=n;function _n(S,F){return e.getContext(S,F)}let Re,Pe,Et,je,Kt,oe,I,M,W,ht,dt,Mt,At,ot,ct,Tt,Nt,N,st,xt,St,Ct,Lt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){let F="webgl2";if(z=_n(F,S),z===null)throw _n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(S){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),re("WebGLRenderer: "+S.message),S}function Ot(){Re=new Hb(z),Re.init(),St=new SS(z,Re),Pe=new Ib(z,Re,t,St),Et=new bS(z,Re),Pe.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),v=z.createFramebuffer(),X=z.createFramebuffer(),nt=z.createFramebuffer(),je=new Wb(z),Kt=new aS,oe=new MS(z,Re,Et,Kt,Pe,St,je),I=new zb(U),M=new Gy(z),Ct=new Rb(z,M),W=new Vb(z,M,je,Ct),ht=new qb(z,W,M,Ct,je),N=new Xb(z,Pe,oe),ct=new Pb(Kt),dt=new oS(U,I,Re,Pe,Ct,ct),Mt=new AS(U,Kt),At=new cS,ot=new mS(Re),Nt=new Ab(U,I,Et,ht,_,c),Tt=new vS(U,ht,Pe),Lt=new RS(z,je,Pe,Et),st=new Cb(z,Re,je),xt=new Gb(z,Re,je),je.programs=dt.programs,U.capabilities=Pe,U.extensions=Re,U.properties=Kt,U.renderLists=At,U.shadowMap=Tt,U.state=Et,U.info=je}T!==Kn&&(G=new $b(T,e.width,e.height,l,r,s));let yt=new hf(U,z);this.xr=yt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(S){S===void 0||S===Dt||(Dt=S,this.setSize(Vt,Yt,!1))},this.getSize=function(S){return S.set(Vt,Yt)},this.setSize=function(S,F,Q=!0){if(yt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=S,Yt=F,e.width=Math.floor(S*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=S+"px",e.style.height=F+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Vt*Dt,Yt*Dt).floor()},this.setDrawingBufferSize=function(S,F,Q){Vt=S,Yt=F,Dt=Q,e.width=Math.floor(S*Q),e.height=Math.floor(F*Q),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(T===Kn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,F,Q,H){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,F,Q,H),Et.viewport(vt.copy(_t).multiplyScalar(wn()).round())},this.getScissor=function(S){return S.copy(Ie)},this.setScissor=function(S,F,Q,H){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,F,Q,H),Et.scissor(Pt.copy(Ie).multiplyScalar(wn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(S){Et.setScissorTest(ge=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){Qe=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Q=!0){let H=0;if(S){let q=!1;if(j!==null){let bt=j.texture.format;q=m.has(bt)}if(q){let bt=j.texture.type,Gt=y.has(bt),Rt=Nt.getClearColor(),Ut=Nt.getClearAlpha(),$t=Rt.r,ne=Rt.g,_e=Rt.b;Gt?(E[0]=$t,E[1]=ne,E[2]=_e,E[3]=Ut,z.clearBufferuiv(z.COLOR,0,E)):(D[0]=$t,D[1]=ne,D[2]=_e,D[3]=Ut,z.clearBufferiv(z.COLOR,0,D))}else H|=z.COLOR_BUFFER_BIT}F&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),G!==null&&G.dispose(),Nt.dispose(),At.dispose(),ot.dispose(),oe.dispose(),Kt.dispose(),I.dispose(),ht.dispose(),W.dispose(),Ct.dispose(),Lt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Rs),yt.removeEventListener("sessionend",Eo),vi.stop()};function ee(S){S.preventDefault(),Vd("WebGLRenderer: Context Lost."),V=!0}function Wt(){Vd("WebGLRenderer: Context Restored."),V=!1;let S=je.autoReset,F=Tt.enabled,Q=Tt.autoUpdate,H=Tt.needsUpdate,q=Tt.type;Ot(),je.autoReset=S,Tt.enabled=F,Tt.autoUpdate=Q,Tt.needsUpdate=H,Tt.type=q}function It(S){re("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function le(S){let F=S.target;F.removeEventListener("dispose",le),Ue(F)}function Ue(S){un(S),Kt.remove(S)}function un(S){let F=Kt.get(S).programs;F!==void 0&&(F.forEach(function(Q){dt.releaseProgram(Q)}),(S.isShaderMaterial||S.isNodeMaterial)&&dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Q,H,q,bt){F===null&&(F=Vn);let Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=os(S,F,Q,H,q);Et.setMaterial(H,Gt);let Ut=Q.index,$t=1;if(H.wireframe===!0){if(Ut=W.getWireframeAttribute(Q),Ut===void 0)return;$t=2}let ne=Q.drawRange,_e=Q.attributes.position,qt=ne.start*$t,Qt=(ne.start+ne.count)*$t;bt!==null&&(qt=Math.max(qt,bt.start*$t),Qt=Math.min(Qt,(bt.start+bt.count)*$t)),Ut!==null?(qt=Math.max(qt,0),Qt=Math.min(Qt,Ut.count)):_e!=null&&(qt=Math.max(qt,0),Qt=Math.min(Qt,_e.count));let We=Qt-qt;if(We<0||We===1/0)return;Ct.setup(q,H,Rt,Q,Ut);let Ce,xe=st;if(Ut!==null&&(Ce=M.get(Ut),xe=xt,xe.setIndex(Ce)),q.isMesh)H.wireframe===!0?(Et.setLineWidth(H.wireframeLinewidth*wn()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(q.isLine){let mn=H.linewidth;mn===void 0&&(mn=1),Et.setLineWidth(mn*wn()),q.isLineSegments?xe.setMode(z.LINES):q.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else q.isPoints?xe.setMode(z.POINTS):q.isSprite&&xe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mn=q._multiDrawStarts,Xt=q._multiDrawCounts,on=q._multiDrawCount,pe=Ut?M.get(Ut).bytesPerElement:1,ci=Kt.get(H).currentProgram.getUniforms();for(let Je=0;Je<on;Je++)ci.setValue(z,"_gl_DrawID",Je),xe.render(mn[Je]/pe,Xt[Je])}else if(q.isInstancedMesh)xe.renderInstances(qt,We,q.count);else if(Q.isInstancedBufferGeometry){let mn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xt=Math.min(Q.instanceCount,mn);xe.renderInstances(qt,We,Xt)}else xe.render(qt,We)};function Gi(S,F,Q,H){Z!==null&&S.isNodeMaterial&&Z.setObject(H,S),Ge===!0&&ct.setState(S,Q,!1),S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=Pn,S.needsUpdate=!0,Ln(S,F,H),S.side=hr,S.needsUpdate=!0,Ln(S,F,H),S.side=ai):Ln(S,F,H)}this.compile=function(S,F,Q=null){Q===null&&(Q=S),Z!==null&&Z.renderStart(S,F,Q),C=ot.get(Q),C.init(F),R.push(C),Q.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),S!==Q&&S.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),C.setupLights(),Z!==null&&Z.updateLights(C.state.lightsArray),Sn=this.localClippingEnabled,Ge=ct.init(this.clippingPlanes,Sn),Ge===!0&&ct.setGlobalState(this.clippingPlanes,F),Z!==null&&Tt.render(C.state.shadowsArray,Q,F);let H=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Gt=0;Gt<bt.length;Gt++){let Rt=bt[Gt];Gi(Rt,Q,F,q),H.add(Rt)}else Gi(bt,Q,F,q),H.add(bt)}),C=R.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(S,F,Q=null){let H=this.compile(S,F,Q);return new Promise(q=>{function bt(){if(H.forEach(function(Gt){let Ut=Kt.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&H.delete(Gt)}),H.size===0){q(S);return}setTimeout(bt,10)}Re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let _i=null;function Wi(S){_i&&_i(S)}function Rs(){vi.stop()}function Eo(){vi.start()}let vi=new b0;vi.setAnimationLoop(Wi),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(S){_i=S,yt.setAnimationLoop(S),S===null?vi.stop():vi.start()},yt.addEventListener("sessionstart",Rs),yt.addEventListener("sessionend",Eo),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(S,F);let Q=yt.enabled===!0&&yt.isPresenting===!0,H=G!==null&&(j===null||Q)&&G.begin(U,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(F),F=yt.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,F,j),C=ot.get(S,R.length),C.init(F),C.state.textureUnits=oe.getTextureUnits(),R.push(C),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?cn.setFromArrayCamera(F):de.setFromProjectionMatrix(Oe,xi,F.reversedDepth),Sn=this.localClippingEnabled,Ge=ct.init(this.clippingPlanes,Sn),P=At.get(S,h.length),P.init(),h.push(P),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Gt=U.xr.getDepthSensingMesh();Gt!==null&&Fr(Gt,F,-1/0,U.sortObjects)}Fr(S,F,0,U.sortObjects),P.finish(),Z!==null&&Z.updateLights(C.state.lightsArray),U.sortObjects===!0&&P.sort(ue,Qe),Gn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Gn&&Nt.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ct.beginShadows();let q=C.state.shadowsArray;if(Tt.render(q,S,F),Ge===!0&&ct.endShadows(),(H&&G.hasRenderPass())===!1){let Gt=P.opaque,Rt=P.transmissive;if(C.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Rt.length>0)for(let $t=0,ne=Ut.length;$t<ne;$t++){let _e=Ut[$t];sn(Gt,Rt,S,_e)}Gn&&Nt.render(S);for(let $t=0,ne=Ut.length;$t<ne;$t++){let _e=Ut[$t];Cs(P,S,_e,_e.viewport)}}else Rt.length>0&&sn(Gt,Rt,S,F),Gn&&Nt.render(S),Cs(P,S,F)}j!==null&&$===0&&(oe.updateMultisampleRenderTarget(j),oe.updateRenderTargetMipmap(j)),H&&G.end(U),S.isScene===!0&&S.onAfterRender(U,S,F),Ct.resetDefaultState(),K=-1,ut=null,R.pop(),R.length>0?(C=R[R.length-1],oe.setTextureUnits(C.state.textureUnits),Ge===!0&&ct.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,Z!==null&&Z.renderEnd()};function Fr(S,F,Q,H){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){let Gt=F.isArrayCamera?cn:de;if(!S.frustumCulled||S.intersectsFrustum(Gt)){H&&hn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let Rt=ht.update(S),Ut=S.material;Ut.visible&&P.push(S,Rt,Ut,Q,hn.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Gt=F.isArrayCamera?cn:de;if(!S.frustumCulled||S.intersectsFrustum(Gt)){let Rt=ht.update(S),Ut=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),hn.copy(S.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),hn.copy(Rt.boundingSphere.center)),hn.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ut)){let $t=Rt.groups;for(let ne=0,_e=$t.length;ne<_e;ne++){let qt=$t[ne],Qt=Ut[qt.materialIndex];Qt&&Qt.visible&&P.push(S,Rt,Qt,Q,hn.z,qt,F)}}else Ut.visible&&P.push(S,Rt,Ut,Q,hn.z,null,F)}}}let bt=S.children;for(let Gt=0,Rt=bt.length;Gt<Rt;Gt++)Fr(bt[Gt],F,Q,H)}function Cs(S,F,Q,H){let{opaque:q,transmissive:bt,transparent:Gt}=S;C.setupLightsView(Q),Ge===!0&&ct.setGlobalState(U.clippingPlanes,Q),H&&Et.viewport(vt.copy(H)),q.length>0&&rs(q,F,Q),bt.length>0&&rs(bt,F,Q),Gt.length>0&&rs(Gt,F,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function sn(S,F,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[H.id]===void 0){let qt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[H.id]=new si(1,1,{generateMipmaps:!0,type:qt?zi:Kn,minFilter:ws,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=C.state.transmissionRenderTarget[H.id],Gt=H.viewport||vt;bt.setSize(Gt.z*U.transmissionResolutionScale,Gt.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(lt),at=U.getClearAlpha(),at<1&&U.setClearColor(16777215,.5),U.clear(),Gn&&Nt.render(Q);let ne=U.toneMapping;U.toneMapping=dr;let _e=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),C.setupLightsView(H),Ge===!0&&ct.setGlobalState(U.clippingPlanes,H),rs(S,Q,H),oe.updateMultisampleRenderTarget(bt),oe.updateRenderTargetMipmap(bt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Qt=0,We=F.length;Qt<We;Qt++){let Ce=F[Qt],{object:xe,geometry:mn,material:Xt,group:on}=Ce;if(Xt.side===ai&&xe.layers.test(H.layers)){let pe=Xt.side;Xt.side=Pn,Xt.needsUpdate=!0,tl(xe,Q,H,mn,Xt,on),Xt.side=pe,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(oe.updateMultisampleRenderTarget(bt),oe.updateRenderTargetMipmap(bt))}U.setRenderTarget(Rt,Ut,$t),U.setClearColor(lt,at),_e!==void 0&&(H.viewport=_e),U.toneMapping=ne}function rs(S,F,Q){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=S.length;q<bt;q++){let Gt=S[q],{object:Rt,geometry:Ut,group:$t}=Gt,ne=Gt.material;ne.allowOverride===!0&&H!==null&&(ne=H),Rt.layers.test(Q.layers)&&tl(Rt,F,Q,Ut,ne,$t)}}function tl(S,F,Q,H,q,bt){Z!==null&&q.isNodeMaterial&&Z.setObject(S,q),S.onBeforeRender(U,F,Q,H,q,bt),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(U,F,Q,H,S,bt),q.transparent===!0&&q.side===ai&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,U.renderBufferDirect(Q,F,H,q,S,bt),q.side=hr,q.needsUpdate=!0,U.renderBufferDirect(Q,F,H,q,S,bt),q.side=ai):U.renderBufferDirect(Q,F,H,q,S,bt),S.onAfterRender(U,F,Q,H,q,bt)}function Tn(S){let F=0;for(let Q of S)Q.texture!==null&&F++;return F}function Ln(S,F,Q){F.isScene!==!0&&(F=Vn);let H=Kt.get(S),q=C.state.lights,bt=C.state.shadowsArray,Gt=q.state.version,Rt=dt.getParameters(S,q.state,bt,F,Q,C.state.lightProbeGridArray),Ut=dt.getProgramCacheKey(Rt),$t=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let ne=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=I.get(S.envMap||H.environment,ne),H.envMapRotation=H.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",le),$t=new Map,H.programs=$t,H.programVariants=new Map);let _e=$t.get(Ut);if(_e!==void 0){if(H.currentProgram===_e&&H.lightsStateVersion===Gt)return ss(S,Rt),_e}else Rt.uniforms=dt.getUniforms(S),Z!==null&&S.isNodeMaterial&&Z.build(S,Q,Rt),S.onBeforeCompile(Rt,U),_e=dt.acquireProgram(Rt,Ut),$t.set(Ut,_e),H.uniforms=Rt.uniforms;let qt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qt.clippingPlanes=ct.uniform),ss(S,Rt),H.needsLights=Or(S),H.lightsStateVersion=Gt,H.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Tn(C.state.lightProbeGridArray),H.currentProgram=_e,H.uniformsList=null,_e}function bi(S,F,Q,H,q){let bt=Kt.get(S),Gt=bt.currentProgram.id+","+H+","+q,Rt=bt.programVariants.get(Gt);return Rt===void 0?(Rt=Ln(S,F,Q),bt.programVariants.set(Gt,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=q),Rt}function Is(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=vo.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ss(S,F){let Q=Kt.get(S);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function os(S,F,Q,H,q){F.isScene!==!0&&(F=Vn),oe.resetTextureUnits();let bt=F.fog,Gt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Rt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Se.workingColorSpace,Ut=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,$t=I.get(H.envMap||Gt,Ut),ne=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_e=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qt=!!Q.morphAttributes.position,Qt=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,Ce=dr;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let xe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mn=xe!==void 0?xe.length:0,Xt=Kt.get(H),on=C.state.lights;if(Ge===!0&&(Sn===!0||S!==ut)){let Be=S===ut&&H.id===K;ct.setState(H,S,Be)}let pe=!1,ci=!1;H.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==on.state.version||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==$t||H.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ct.numPlanes||Xt.numIntersection!==ct.numIntersection)||Xt.vertexAlphas!==ne||Xt.vertexTangents!==_e||Xt.morphTargets!==qt||Xt.morphNormals!==Qt||Xt.morphColors!==We||Xt.morphTargetsCount!==mn||Xt.numLightProbeGrids!==Tn(C.state.lightProbeGridArray)?pe=!0:(Xt.outputColorSpace!==Rt||Xt.toneMapping!==Ce)&&(ci=!0):(pe=!0,Xt.__version=H.version);let Je=Xt.currentProgram;(pe===!0||ci===!0)&&(Je=ci===!0?bi(H,F,q,Rt,Ce):Ln(H,F,q),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,Je,Xt));let Le=!1,ui=!1,Dn=!1,ve=Je.getUniforms(),ze=Xt.uniforms;if(Et.useProgram(Je.program)&&(Le=!0,ui=!0,Dn=!0),H.id!==K&&(K=H.id,ui=!0),Le||ut!==S){Et.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",S.projectionMatrix),ve.setValue(z,"viewMatrix",S.matrixWorldInverse);let He=ve.map.cameraPosition;He!==void 0&&He.setValue(z,Qn.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),ut!==S&&(ut=S,ui=!0,Dn=!0)}if(Xt.needsLights&&(on.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",on.state.sunShadowMap,oe),on.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",on.state.directionalShadowMap,oe),on.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",on.state.spotShadowMap,oe),on.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",on.state.pointShadowMap,oe)),q.isSkinnedMesh){ve.setOptional(z,q,"bindMatrix"),ve.setOptional(z,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(z,"boneTexture",Be.boneTexture,oe))}q.isBatchedMesh&&(ve.setOptional(z,q,"batchingTexture"),ve.setValue(z,"batchingTexture",q._matricesTexture,oe),ve.setOptional(z,q,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",q._indirectTexture,oe),ve.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",q._colorsTexture,oe));let Wn=Q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&N.update(q,Q,Je),(ui||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,ve.setValue(z,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=IS()),ui){if(ve.setValue(z,"toneMappingExposure",U.toneMappingExposure),Xt.needsLights&&Ao(ze,Dn),bt&&H.fog===!0&&Mt.refreshFogUniforms(ze,bt),Mt.refreshMaterialUniforms(ze,H,Dt,Yt,C.state.transmissionRenderTarget[S.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Be=A,He=0;for(let jn of C.state.lightProbeGridArray)jn.texture!==null&&(Be.textures[He]=jn.texture,Be.min[He]=jn.boundingBox.min,Be.max[He]=jn.boundingBox.max,Be.resolution[He]=jn.resolution,Be.intensity[He]=jn.intensity,He++);for(let jn in Be)Be[jn].length=He;ze.probesSH.value=Be.textures,ze.probesMin.value=Be.min,ze.probesMax.value=Be.max,ze.probesResolution.value=Be.resolution,ze.probesIntensity.value=Be.intensity}vo.upload(z,Is(Xt),ze,oe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(vo.upload(z,Is(Xt),ze,oe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(z,"center",q.center),ve.setValue(z,"modelViewMatrix",q.modelViewMatrix),ve.setValue(z,"normalMatrix",q.normalMatrix),ve.setValue(z,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Be=H.uniformsGroups;for(let He=0,jn=Be.length;He<jn;He++){let En=Be[He];Lt.update(En,Je),Lt.bind(En,Je)}}return Je}function Ao(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Or(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,F,Q){let H=Kt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Kt.get(S.texture).__webglTexture=F,Kt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Q=Kt.get(S);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Q=0){j=S,J=F,$=Q;let H=null,q=!1,bt=!1;if(S){let Rt=Kt.get(S);if(Rt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(z.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest,Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(te),K=-1;return}else if(Rt.__webglFramebuffer===void 0)oe.setupRenderTarget(S);else if(Rt.__hasExternalTextures)oe.rebindTextures(S,Kt.get(S.texture).__webglTexture,Kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ne=S.depthTexture;if(Rt.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(S.width!==ne.image.width||S.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(S)}}let Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(bt=!0);let $t=Kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[F])?H=$t[F][Q]:H=$t[F],q=!0):S.samples>0&&oe.useMultisampledRTT(S)===!1?H=Kt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[Q]:H=$t,vt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest}else vt.copy(_t).multiplyScalar(Dt).round(),Pt.copy(Ie).multiplyScalar(Dt).round(),te=ge;if(Q!==0&&(H=v),Et.bindFramebuffer(z.FRAMEBUFFER,H)&&Et.drawBuffers(S,H),Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(te),q){let Rt=Kt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,Q)}else if(bt){let Rt=F;for(let Ut=0;Ut<S.textures.length;Ut++){let $t=Kt.get(S.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,Q,Rt)}}else if(S!==null&&Q!==0){let Rt=Kt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,Q)}K=-1};function Ro(S){let F=Kt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Pe.textureFormatReadable(S.format),F.__typeReadable=Pe.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Q,H,q,bt,Gt,Rt=0){if(!(S&&S.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);try{let ne=S.textures[Rt],_e=ne.format,qt=ne.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Qt=Ro(ne);if(Qt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-H&&Q>=0&&Q<=S.height-q&&z.readPixels(F,Q,H,q,St.convert(_e),St.convert(qt),bt)}finally{Et.bindFramebuffer(z.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,F,Q,H,q,bt,Gt,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=S.width-H&&Q>=0&&Q<=S.height-q){let $t=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);let ne=S.textures[Rt],_e=ne.format,qt=ne.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Qt=Ro(ne);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(F,Q,H,q,St.convert(_e),St.convert(qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(z.READ_FRAMEBUFFER,$t);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $g(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(We),z.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Q=0){let H=Math.pow(2,-Q),q=Math.floor(S.image.width*H),bt=Math.floor(S.image.height*H),Gt=F!==null?F.x:0,Rt=F!==null?F.y:0;oe.setTexture2D(S,0),Et.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Gt,Rt,q,bt),Et.unbindTexture()},this.copyTextureToTexture=function(S,F,Q=null,H=null,q=0,bt=0){let Gt,Rt,Ut,$t,ne,_e,qt,Qt,We,Ce=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(Q!==null)Gt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,ne=Q.min.y,_e=Q.isBox3?Q.min.z:0;else{let ve=Math.pow(2,-q);Gt=Math.floor(S.width*ve),Rt=Math.floor(S.height*ve),S.isDataArrayTexture?Ut=Ce.depth:S.isData3DTexture?Ut=Math.floor(Ce.depth*ve):Ut=1,$t=0,ne=0,_e=0}H!==null?(qt=H.x,Qt=H.y,We=H.z):(qt=0,Qt=0,We=0);let xe=St.convert(F.format),mn=St.convert(F.type),Xt;F.isData3DTexture?(oe.setTexture3D(F,0),Xt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(oe.setTexture2DArray(F,0),Xt=z.TEXTURE_2D_ARRAY):(oe.setTexture2D(F,0),Xt=z.TEXTURE_2D),Et.activeTexture(z.TEXTURE0),Et.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),Et.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Et.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let on=Et.getParameter(z.UNPACK_ROW_LENGTH),pe=Et.getParameter(z.UNPACK_IMAGE_HEIGHT),ci=Et.getParameter(z.UNPACK_SKIP_PIXELS),Je=Et.getParameter(z.UNPACK_SKIP_ROWS),Le=Et.getParameter(z.UNPACK_SKIP_IMAGES);Et.pixelStorei(z.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,$t),Et.pixelStorei(z.UNPACK_SKIP_ROWS,ne),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let ui=S.isDataArrayTexture||S.isData3DTexture,Dn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let ve=Kt.get(S),ze=Kt.get(F),Wn=Kt.get(ve.__renderTarget),Be=Kt.get(ze.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<Ut;He++)ui&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(S).__webglTexture,q,_e+He),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,bt,We+He)),z.blitFramebuffer($t,ne,$t+Gt,ne+Rt,qt,Qt,qt+Gt,Qt+Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Kt.has(S)){let ve=Kt.get(S),ze=Kt.get(F);Et.bindFramebuffer(z.READ_FRAMEBUFFER,X),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,nt);for(let Wn=0;Wn<Ut;Wn++)ui?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,q,_e+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,q),Dn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.__webglTexture,bt,We+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ze.__webglTexture,bt),q!==0?z.blitFramebuffer($t,ne,$t+Gt,ne+Rt,qt,Qt,qt+Gt,Qt+Rt,z.COLOR_BUFFER_BIT,z.NEAREST):Dn?z.copyTexSubImage3D(Xt,bt,qt,Qt,We+Wn,$t,ne,Gt,Rt):z.copyTexSubImage2D(Xt,bt,qt,Qt,$t,ne,Gt,Rt);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Dn?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Xt,bt,qt,Qt,We,Gt,Rt,Ut,xe,mn,Ce.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,bt,qt,Qt,We,Ce.width,Ce.height,Ut,xe,Ce.data):z.texSubImage3D(Xt,bt,qt,Qt,We,Gt,Rt,Ut,xe,mn,Ce):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Gt,Rt,xe,mn,Ce.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Ce.width,Ce.height,xe,Ce.data):z.texSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Gt,Rt,xe,mn,Ce);Et.pixelStorei(z.UNPACK_ROW_LENGTH,on),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,ci),Et.pixelStorei(z.UNPACK_SKIP_ROWS,Je),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,Le),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),Et.unbindTexture()},this.initRenderTarget=function(S){Kt.get(S).__webglFramebuffer===void 0&&oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?oe.setTextureCube(S,0):S.isData3DTexture?oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?oe.setTexture2DArray(S,0):oe.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){J=0,$=0,j=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}});function wo(i){return new Ia({color:0,emissive:16777215,emissiveIntensity:i})}var Fu,L0=Wr(()=>{df();Fu=class extends vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Qr;t.deleteAttribute("uv");let e=new Nr({side:Pn}),n=new Nr,r=new Fa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ln(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Sa(t,n,6),l=new zn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new ln(t,wo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new ln(t,wo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new ln(t,wo(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new ln(t,wo(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let f=new ln(t,wo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let x=new ln(t,wo(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function U0(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function ff(i){let t=U0(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return Ou[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function LS(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function D0(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":""].join("|")}function DS(i,t){let e=LS(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=U0(i.tex),o=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!o&&!l),u=!s&&!c&&!o&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:o,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c||!i.n||i.carcSide),decal:c,wallPlaster:u},vColor:r.hex}}function N0(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Qa(i,t,e,n,r,s,o,l,c,u,p){let g=e[0]-t[0],f=e[1]-t[1],x=e[2]-t[2],_=n[0]-t[0],T=n[1]-t[1],m=n[2]-t[2],y=f*m-x*T,E=x*_-g*m,D=g*T-f*_;if(y*r+E*s+D*o<0){let h=e;e=n,n=h}let A=l(t),P=l(e),C=l(n);i.pos.push(t[0]*Ze,t[1]*Ze,t[2]*Ze,e[0]*Ze,e[1]*Ze,e[2]*Ze,n[0]*Ze,n[1]*Ze,n[2]*Ze),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(A[0],A[1],P[0],P[1],C[0],C[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function NS(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let D=r[1][0]-r[0][0],A=r[1][1]-r[0][1],P=r[1][2]-r[0][2],C=r[2][0]-r[0][0],h=r[2][1]-r[0][1],R=r[2][2]-r[0][2],G=A*R-P*h,U=P*C-D*R,V=D*h-A*C,Z=Math.hypot(G,U,V);Z>1e-6&&(s=G/Z,o=U/Z,l=V/Z)}let c=Math.abs(s),u=Math.abs(o),p=Math.abs(l),g=1/Math.max(.05,e),f=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,x=D=>{if(f){let h=(D[0]-f.o[0])*Ze,R=(D[1]-f.o[1])*Ze,G=(D[2]-f.o[2])*Ze,U=(h*f.ux[0]+R*f.ux[1]+G*f.ux[2])*g,V=(h*f.uy[0]+R*f.uy[1]+G*f.uy[2])*g;return[U,V]}let A=D[0]*Ze,P=D[1]*Ze,C=D[2]*Ze;return p>=c&&p>=u?[A*g,P*g]:c>=u?[P*g,C*g]:[A*g,C*g]},_=1,T=1,m=1;if(i.matSpec.vertexColors&&(To.set(n),t.tag?.part==="front"&&!N0(r)&&!t.hole&&(t.stroke?To.multiplyScalar(.92):t.fine&&t.noEdge&&To.multiplyScalar(.82)),_=To.r,T=To.g,m=To.b),N0(r)){let D=[r[0],r[1],r[2],r[3]],A=[r[5],r[8],r[7],r[6]];for(let P=0;P<4;P++){let C=(P+1)%4;Qa(i,D[P],D[C],A[C],s,o,l,x,_,T,m),Qa(i,D[P],A[C],A[P],s,o,l,x,_,T,m)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let D=r.map(A=>{let P=y[0],C=1/0;for(let h of y){let R=(h[0]-A[0])**2+(h[1]-A[1])**2+(h[2]-A[2])**2;R<C&&(C=R,P=h)}return P});for(let A=0;A<4;A++){let P=(A+1)%4;Qa(i,r[A],r[P],D[P],s,o,l,x,_,T,m),Qa(i,r[A],D[P],D[A],s,o,l,x,_,T,m)}return}let E=r[0];for(let D=1;D<r.length-1;D++)Qa(i,E,r[D],r[D+1],s,o,l,x,_,T,m)}var Ze,Ou,To,Bu,F0=Wr(()=>{df();L0();Kp();fp();Ze=.001,Ou={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};To=new se;Bu=class{constructor(t,e){an(this,"renderer");an(this,"threeScene");an(this,"camera");an(this,"pmrem");an(this,"envRT");an(this,"keyLight");an(this,"hemiLight");an(this,"fillLight");an(this,"loader");an(this,"texCache",new Map);an(this,"roughCache",new Map);an(this,"matCache",new Map);an(this,"rootGroup",new Fi);an(this,"wallGroups",new Map);an(this,"stubGroups",new Map);an(this,"builtFor",null);an(this,"lastDark",null);an(this,"lastLights",null);an(this,"lastLevel",-1);an(this,"onTexReady");an(this,"drawCalls",0);this.onTexReady=e;let n=new Du({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=Cn,n.toneMapping=Ba,n.toneMappingExposure=.98,n.shadowMap.enabled=!0,n.shadowMap.type=bs,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new vs;r.background=new se("#f3efe8"),this.threeScene=r,this.pmrem=new bo(n),this.envRT=this.pmrem.fromScene(new Fu,.04),r.environment=this.envRT.texture,r.environmentIntensity=.44,this.camera=new Bn(40,1,.08,45),this.hemiLight=new Da("#fbf8f2","#d8cfc2",.56),r.add(this.hemiLight),this.keyLight=new mo("#fff7eb",1.04),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.015,this.keyLight.shadow.radius=2.5,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new mo("#e6eef8",.32),this.fillLight.castShadow=!1,r.add(this.fillLight),r.add(this.rootGroup),this.loader=new La}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=ff(t);if(n){let s=Ou[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});return o.colorSpace=Cn,o.wrapS=Bi,o.wrapT=Bi,o.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(dh(t)&&typeof document<"u"){let s=hp(t);if(s){let o=new Ta(s);return o.colorSpace=Cn,o.wrapS=Bi,o.wrapT=Bi,o.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=Ou[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});return r.colorSpace=Vi,r.wrapS=Bi,r.wrapT=Bi,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=D0(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?ff(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=new Nr({color:new se(t.color),emissive:new se(t.color),emissiveIntensity:1.35,roughness:.4,metalness:0,side:ai});return this.matCache.set(e,g),g}let l=t.alpha<.95&&!t.decal&&!t.texKey&&!t.metal,c=t.metal?.24:l?.14:t.wallPlaster?.9:t.flatCoat?.84:t.gloss>0?Math.max(.14,Math.min(.75,.7-t.gloss*.5)):t.texKey?.52:.62,u=t.metal?0:l?.6:t.gloss>.3?t.gloss*.85:s==="marble"?.35:.04,p=new Ca({color:new se(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o?{roughnessMap:o}:{},roughness:c,metalness:t.metal?.88:0,clearcoat:u,clearcoatRoughness:.16,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?ai:hr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,p),p}clearSceneMeshes(){(e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()})(this.rootGroup),this.wallGroups.clear(),this.stubGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=(m,y)=>{let E=m.get(y);return E||(E=new Map,m.set(y,E)),E},o=(m,y,E)=>{if(y.hitOnly||y.ao)return;let{spec:D,vColor:A}=DS(y,E);if(D.alpha<=.01)return;let P=D0(D),C=m.get(P);C||(C={pos:[],norm:[],uv:[],col:[],matSpec:D},m.set(P,C));let h=D.texKey?ff(D.texKey):null,R=h?Ou[h].tileM:D.texKey?(dh(D.texKey)?.def?.tileW||600)*Ze:1;NS(C,y,R,A)};for(let m of t.objs){let y=!!(m.dress&&m.dress.startsWith("led:")),E=m.wi!==void 0?m.wi:m.faces.find(P=>P.tag&&P.tag.wi!==void 0)?.tag?.wi,A=(m.layer===1||m.layer===1.5)&&!m.unitId&&E!==void 0?s(n,E):e;for(let P of m.faces)o(A,P,y)}for(let m of t.trim){let y=s(n,m.wi);for(let E of m.faces)o(y,E,!1)}for(let m of t.segs){if(m.isl)continue;let y=(D,A,P)=>[m.a[0]+m.dir[0]*D+m.n[0]*A,m.a[1]+m.dir[1]*D+m.n[1]*A,P],E=s(r,m.wi);for(let D of Xp(m,y))o(E,D,!1)}let l=(m,y,E)=>{for(let D of m.values()){if(D.pos.length===0)continue;let A=new cr;A.setAttribute("position",new In(D.pos,3)),A.setAttribute("normal",new In(D.norm,3)),A.setAttribute("uv",new In(D.uv,2)),D.matSpec.vertexColors&&D.col.length===D.pos.length&&A.setAttribute("color",new In(D.col,3));let P=this.getMaterial(D.matSpec),C=new ln(A,P);C.castShadow=E&&!D.matSpec.decal&&D.matSpec.alpha>=.95&&!D.matSpec.emissive,C.receiveShadow=!D.matSpec.emissive,y.add(C)}};l(e,this.rootGroup,!0);for(let[m,y]of n){let E=new Fi;l(y,E,!1),this.wallGroups.set(m,E),this.rootGroup.add(E)}for(let[m,y]of r){let E=new Fi;E.visible=!1,l(y,E,!1),this.stubGroups.set(m,E),this.rootGroup.add(E)}let[c,u,p,g]=t.bbox,f=(c+p)*.5*Ze,x=(u+g)*.5*Ze,_=Math.max(2.5,Math.hypot(p-c,g-u)*Ze*.72);this.keyLight.position.set(f-_*.65,x-_*.85,3.6),this.keyLight.target.position.set(f,x,.9),this.keyLight.target.updateMatrixWorld();let T=this.keyLight.shadow.camera;T.left=-_,T.right=_,T.top=_,T.bottom=-_,T.near=.5,T.far=16,T.updateProjectionMatrix(),this.fillLight.position.set(f+_*.8,x+_*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1);let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new se(n.dark?"#1e1d1b":"#f3efe8");let T=g?1+.16*p:1;this.keyLight.intensity=1.04*T,this.hemiLight.intensity=(n.dark?.38:.62)*T,this.threeScene.environmentIntensity=(n.dark?.36:.5)*(g?1+.1*p:1);let m=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=m>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let T of t.segs)if(!T.isl){let m=e.pos[0]-T.a[0],y=e.pos[1]-T.a[1],E=e.pos[2]-T.a[2];m*T.n[0]+y*T.n[1]+E*T.n[2]<=0&&f.add(T.wi)}}for(let[T,m]of this.wallGroups)m.visible=!f.has(T);for(let[T,m]of this.stubGroups)m.visible=f.has(T);let x=this.camera;x.position.set(e.pos[0]*Ze,e.pos[1]*Ze,e.pos[2]*Ze),x.up.set(e.u[0],e.u[1],e.u[2]),x.lookAt((e.pos[0]+e.f[0]*1e3)*Ze,(e.pos[1]+e.f[1]*1e3)*Ze,(e.pos[2]+e.f[2]*1e3)*Ze);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;x.fov=_,x.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?x.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):x.clearViewOffset(),x.updateProjectionMatrix(),this.renderer.render(this.threeScene,x),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function FS(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function V0(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?xh(e)==="freezer"?"Freezer":xh(e)==="fridge"?"Fridge":"Fridge freezer":Pl(e);return`Unit ${na(i,e.id)} \xB7 ${r} ${e.width}${n}`}function G0({on:i,color:t}){return(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function OS({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:g,onCloseUnit:f,panel:x,tools:_,total:T,trade:m=!0,fill:y,finishes:E,grab:D,interior:A,faces:P,seamLabel:C,preview:h,onBlank:R,onJob:G,moveIsland:U,autoBtn:V}){let Z=(0,Y.useRef)(0),v=sa(),X=v.kind==="dark",nt=e.legs===!0,J=e.lights===!0,$=Ii(e),[j,K]=(0,Y.useState)([]),ut=(0,Y.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,Y.useRef)(e.lights===!0?1:0),Pt=(0,Y.useRef)(Ii(e)||100);e.lights===!0&&(Pt.current=Ii(e)||Pt.current);let te=(0,Y.useRef)(()=>{}),lt=(0,Y.useRef)({hob:[],open:[]});lt.current={hob:j,open:l||[]};let[at,Vt]=(0,Y.useState)(!1),[Yt,Dt]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=()=>{if(!h){Vt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ue=(a,b)=>{try{let d=localStorage.getItem(a);return d===null?b:d}catch{return b}},Qe=(a,b)=>{try{localStorage.setItem(a,b)}catch{}},[_t,Ie]=(0,Y.useState)(()=>typeof window<"u"&&window.innerWidth>=mf),[ge,de]=(0,Y.useState)("peek"),[cn,Ge]=(0,Y.useState)(!1),[Sn,Oe]=(0,Y.useState)("colours"),[Qn,hn]=(0,Y.useState)(null),[Vn,Gn]=(0,Y.useState)(()=>yn(Number(ue("millcut-3d-panel-w",String(B0)))||B0,As,4e3)),[wn,z]=(0,Y.useState)(()=>ue("millcut-3d-panel","1")!=="0"),_n=(0,Y.useRef)(null),Re=(0,Y.useRef)(!1),Pe=(0,Y.useRef)(null),[Et,je]=(0,Y.useState)({w:0,h:0}),[Kt,oe]=(0,Y.useState)(null),I=(0,Y.useRef)(null),M=_t?wn:ge!=="peek",W=a=>{let b=typeof a=="function"?a(M):a;_t?(z(b),Qe("millcut-3d-panel",b?"1":"0")):de(b?"half":"peek")},[ht,dt]=(0,Y.useState)("orbit"),[Mt,At]=(0,Y.useState)(!1),[ot,ct]=(0,Y.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Tt=a=>{ct(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[Nt,N]=(0,Y.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:Os}catch{return Os}}),st=a=>{let b=Math.max(0,Math.min(100,Math.round(a)));N(b);try{localStorage.setItem("millcut-shadow-level",String(b))}catch{}},[xt,St]=(0,Y.useState)(()=>Ep()),Ct=(0,Y.useRef)(xt);Ct.current=xt;let Lt=a=>{Ct.current=a,St(a),Ap(a)},[Ot,yt]=(0,Y.useState)(()=>Dp()),ee=(0,Y.useRef)(Ot);ee.current=Ot,(0,Y.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let L=Ee.current,k=ee.current;d.forEach(O=>{let B=El.find(rt=>rt.type===O);if(!B||k.figs.length>=_h)return;let et=L?Rl(L,k.figs,e.ceiling):{x:0,y:0};k={on:!0,figs:[...k.figs,{id:Math.random().toString(36).slice(2,8),type:B.type,x:Math.round(et.x),y:Math.round(et.y),h:B.h}]}}),Wt(k)},b=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(b),window.removeEventListener("millcut-people-drain",a)}},[]);let Wt=a=>{ee.current=a,yt(a),vh(a)},It=a=>{let b=ee.current;if(a&&!b.figs.length){let d=Ee.current,L=d?Rl(d,[],e.ceiling):{x:0,y:0};Wt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(L.x),y:Math.round(L.y),h:Ip("man").h}]})}else Wt({...b,on:a})},le=(0,Y.useRef)(Nt);le.current=Nt;let Ue=(0,Y.useRef)(ot);Ue.current=ot&&m;let[un,Gi]=(0,Y.useState)(""),[_i,Wi]=(0,Y.useState)(!1),Rs=(0,Y.useRef)(null),Eo=_t&&!at&&!h,vi=!!x&&Eo,[Fr,Cs]=(0,Y.useState)(!0),sn=!!x&&!Eo,rs=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),tl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(rs(a),Math.min(a*.7,a-260))),Tn=!!n&&!x&&ht!=="walk"&&(_t||!M)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(b=>b.id===n))),Ln=(0,Y.useRef)(0),bi=(0,Y.useRef)(1),Is=0,[ss,os]=(0,Y.useState)(!1),[Ao,Or]=(0,Y.useState)(null),[Ro,S]=(0,Y.useState)(""),[F,Q]=(0,Y.useState)(""),[H,q]=(0,Y.useState)(null),bt=(0,Y.useRef)(0),Gt=(0,Y.useRef)(!1),Rt=(a,b)=>{if(!G||h)return!1;let d=fs(Si.current,a,b);if(!d||!d.unitId)return!1;let L=e.walls.flatMap(k=>k.units||[]).find(k=>k.id===d.unitId);return!L||!_p(L)?!1:(q({x:a,y:b,id:L.id}),!0)};(0,Y.useLayoutEffect)(()=>{if(!H)return;let a=document.getElementById("unit-menu"),b=Lo.current;if(!a||!b)return;let d=b.clientWidth,L=b.clientHeight,k=b.getBoundingClientRect(),O=8,B=d-8,et=8,rt=L-8;b.querySelectorAll("button, [role=button], select").forEach(mt=>{if(a.contains(mt))return;let zt=mt.getBoundingClientRect();if(zt.width<2||zt.height<2)return;let Jt=zt.left-k.left,Bt=zt.right-k.left,tt=zt.top-k.top,gt=zt.bottom-k.top,wt=(Jt+Bt)/2,Ht=(tt+gt)/2;wt>d*.62?B=Math.min(B,Jt-6):Ht<L*.4?et=Math.max(et,gt+6):Ht>L*.6?rt=Math.min(rt,tt-6):wt<d*.3&&(O=Math.max(O,Bt+6))}),B-O<170&&(O=8,B=d-8),rt-et<110&&(et=8,rt=L-8);let pt=Math.max(150,Math.min(280,B-O));a.style.width=pt+"px",a.style.maxHeight=Math.max(100,rt-et)+"px";let ft=Math.min(a.scrollHeight,rt-et);a.style.left=Math.round(Math.max(O,Math.min(B-pt,H.x+8)))+"px",a.style.top=Math.round(Math.max(et,Math.min(rt-ft,H.y+8)))+"px"});let Ut=(a,b)=>C?C(a):`Line at ${Math.round(b)} mm`,[$t,ne]=(0,Y.useState)(null),[_e,qt]=(0,Y.useState)(!1),[Qt,We]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),[xe,mn]=(0,Y.useState)("closed"),[Xt,on]=(0,Y.useState)(""),[pe,ci]=(0,Y.useState)(!1),Je=(0,Y.useRef)(0),[Le,ui]=(0,Y.useState)(null),[Dn,ve]=(0,Y.useState)(!1),[ze,Wn]=(0,Y.useState)([]),[Be,He]=(0,Y.useState)(!1),[jn,En]=(0,Y.useState)(""),[Zt,W0]=(0,Y.useState)({w:360,h:300}),[Co,yf]=(0,Y.useState)(0),el=(0,Y.useRef)(0),nl=(0,Y.useRef)(0),Xe=typeof window<"u"&&window.innerWidth<600,ti=!_t&&!at&&!h&&Co>0,il=(a,b)=>ti&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(b,Math.ceil(a*1.2)):b,Ae=(0,Y.useRef)(Zt);Ae.current=Zt;let Io=Zt.w<353?O0+50:O0,_f=Math.max(Io+100,Math.round(Zt.h*(Zt.h<400?.55:.3))),zu=Math.round(Zt.h*(Zt.h<400?.78:.6)),rl=ge==="peek"?Io:ge==="half"?_f:zu,sl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,vn=sl&&Tn,[vf,X0]=(0,Y.useState)(null),Po=!_t&&(!!x||vn||Tn&&Zt.w>Zt.h&&Zt.h<360),bf=_t||Po||ti?0:Io,Mf=_t||Po||ti?0:Kt!==null?Kt:rl,hi=sn?_i?tl(Zt.h):rs(Zt.h):0,Sf=Zt.h?hi/Zt.h:0,[gr,Hu]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let a=()=>{if(at){Hu(0);return}let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b||!d||getComputedStyle(d).display==="none"||Jo()){Hu(0);return}let L=Math.round(b.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);Hu(k=>k===Math.max(0,L)?k:Math.max(0,L))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[at,sn,hi,Zt.h,Mf]);let wf=!_t&&!Po&&!sn&&!at?gr:0,Xn=Mf+wf;(0,Y.useEffect)(()=>{if(!x){Wi(!1);return}if(at)return;let a=window.setTimeout(()=>{let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b)return;let L=d&&getComputedStyle(d).display!=="none"&&!Jo()?d.getBoundingClientRect().top:window.innerHeight,k=b.getBoundingClientRect();k.bottom>L-8&&window.scrollBy({top:k.bottom-L+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!x,at,hi]);let Tf=(0,Y.useRef)(null),[qn,Ef]=(0,Y.useState)(0),[q0,Y0]=(0,Y.useState)(0),Xi=!!Tn&&!A&&!_t&&!h&&Zt.w>=340&&Zt.w>Zt.h&&!sn,Af=sn?hi+gr:Tn&&!Xi&&!vn?(qn?Math.max(0,qn-q0)+14:A?100:66)+Xn:Xn;Ln.current=ti?-Math.round(Ae.current.h*.0245):(Is-Math.max(Af,bf))/2,bi.current=ti?1.12*(nl.current>0&&Co>nl.current?Co/nl.current:1):Math.max(.3,Math.min(1,(Ae.current.h-Is-Math.max(Af,bf))/Math.max(1,Ae.current.h))),(0,Y.useEffect)(()=>{let a=No.current;if(!a||!di.current||we.current!=="orbit")return;let b=window.setTimeout(()=>{No.current===a&&di.current&&Ti(Uf(a.f0,a.id),400)},80);return()=>window.clearTimeout(b)},[sn,hi,Xi]);let Lo=(0,Y.useRef)(null),xr=(0,Y.useRef)(null),Vu=(0,Y.useRef)(null),Mi=(0,Y.useRef)(null),Do=(0,Y.useRef)("");(0,Y.useEffect)(()=>{let a=Vu.current;if(!a){Do.current="no-glCv";return}let b=null;try{b=new Bu(a,()=>{requestAnimationFrame(()=>yr.current&&yr.current())}),Mi.current=b,Do.current="",requestAnimationFrame(()=>yr.current&&yr.current())}catch(d){Do.current="init:"+(d?.message||String(d)),Mi.current=null}return()=>{b&&b.dispose(),Mi.current===b&&(Mi.current=null)}},[at]);let yr=(0,Y.useRef)(null),kt=(0,Y.useRef)(null),Zn=(0,Y.useRef)(null),di=(0,Y.useRef)(null),No=(0,Y.useRef)(null),De=(0,Y.useRef)(null),Br=(0,Y.useRef)(jo),Gu=(0,Y.useRef)(()=>{}),Si=(0,Y.useRef)([]),Uo=(0,Y.useRef)(0),wi=(0,Y.useRef)(0),_r=(0,Y.useRef)(new Set),we=(0,Y.useRef)("orbit");we.current=ht;let vr=e.walls.some(a=>a.length>0),Rf=D?n:null,[$0,Z0]=(0,Y.useState)(0),Cf=(0,Y.useRef)(null),br=(0,Y.useRef)({}),dn=(0,Y.useRef)({}),[fi,as]=(0,Y.useState)(!1),ei=e.side==="wardrobe",Wu=()=>{let a=[],b=ce.current.walls,d=b.length;return b.forEach((L,k)=>{let O=(L.units||[]).filter(rt=>rt.ward?.doorMode==="sliding"&&(rt.ward.role==="wardrobe"||rt.ward.role==="corner")).slice().sort((rt,pt)=>rt.from-pt.from),B=[];for(let rt of O){let pt=B[B.length-1];pt&&Math.abs(rt.from-pt.a1)<=10?(pt.a1=Math.max(pt.a1,rt.from+rt.width),pt.bays.push({id:rt.id,a0:rt.from,a1:rt.from+rt.width})):B.push({a0:rt.from,a1:rt.from+rt.width,firstId:rt.id,nP:Math.max(2,Math.min(5,rt.ward?.slidePanels||2)),bays:[{id:rt.id,a0:rt.from,a1:rt.from+rt.width}]})}let et=O.find(rt=>rt.ward?.cornerKind==="sliding"&&rt.ward?.leg==="A"&&rt.ward?.cornerId);if(et&&et.ward?.cornerId){let rt=et.ward.cornerId,pt=k+1<d?b[k+1]:d>=3?b[0]:void 0,ft=k>0?b[k-1]:d>=3?b[d-1]:void 0,mt=!!(pt&&(pt.units||[]).some(Bt=>Bt.ward?.cornerId===rt&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from<800)),zt=!!(ft&&(ft.units||[]).some(Bt=>Bt.ward?.cornerId===rt&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from+Bt.width>ft.length-800)),Jt=et.depth??650;for(let Bt of B)mt&&Bt.a1>=L.length-20&&(Bt.a1=Math.max(Bt.a0+400,L.length-Jt)),zt&&Bt.a0<=20&&(Bt.a0=Math.min(Bt.a1-400,Jt))}a.push(...B)}),a},If=a=>a?Wu().find(b=>b.bays.some(d=>d.id===a)):void 0,Pf=a=>{let b=kr(),d=Wu(),L=a?d.find(k=>k.bays.some(O=>O.id===a)):void 0;for(let k of d){let O=kp(k.a0,k.a1,k.nP,k.bays,L&&k===L?a:null);for(let B=0;B<k.nP;B++){let et=k.firstId+"#s"+B;dn.current[et]={from:qi(dn.current[et],0),to:O[B]||0,t0:b,ms:900}}}Fo()},J0=()=>{let a=[];for(let b of ce.current.walls){let d=(b.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,B)=>O.from-B.from),L=null,k=-1e9;for(let O of d){if(!L||O.from>k+2){L=O;let B=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let et=0;et<B;et++)a.push(L.id+"#s"+et)}k=Math.max(k,O.from+O.width)}}return a},K0=()=>J0().some(a=>dn.current[a]&&dn.current[a].to===1)||!!(l&&l.length),Ps=()=>{let a=kr(),b=n&&If(n)?n:null;Pf(b),c&&c()},ol=()=>{Ps();let a=[];ce.current.walls.forEach((d,L)=>(d.units||[]).forEach(k=>{k.ward&&(k.ward.role==="wardrobe"||k.ward.role==="corner")&&!k.ward.cornerPost&&!k.ward.cornerBay&&a.push({wi:L,u:k})}));let b=a.find(d=>d.u.id===n)||a[0];b&&(r(b.wi,b.u.id),Cs(!0),Wi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:b.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Xu=()=>{let a=kr();for(let b of Object.keys(dn.current))dn.current[b]={from:qi(dn.current[b],0),to:0,t0:a,ms:900};Fo(),as(!1),u&&u()},al=(0,Y.useRef)(0),qu=(0,Y.useRef)(null),kr=()=>typeof performance<"u"?performance.now():Date.now(),qi=(a,b)=>{if(!a)return b;let d=(kr()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*Up(d)},Fo=()=>{if(al.current)return;let a=()=>{al.current=0,Z0(d=>d+1),[...Object.values(br.current),...Object.values(dn.current)].some(d=>kr()-d.t0<d.ms)&&(al.current=requestAnimationFrame(a))};al.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let b=qu.current;if(b===null)qu.current=a;else if(b.join("|")!==a.join("|")){let d=kr(),L=rt=>{let pt=[];for(let ft of e.walls){let mt=(ft.units||[]).find(zt=>zt.id===rt);if(mt)try{Hp(e,mt,mt.width,ps(mt,e.ceiling).height).forEach((zt,Jt)=>pt.push(rt+"#"+Jt))}catch{}}return pt},k=rt=>{let pt=new Set;for(let ft of rt)ft.startsWith("@")?L(ft.slice(1)).forEach(mt=>pt.add(mt)):pt.add(ft);return pt},O=k(b),B=k(a),et=!1;for(let rt of B)O.has(rt)||(br.current[rt]={from:qi(br.current[rt],0),to:1,t0:d,ms:900},et=!0);for(let rt of O)B.has(rt)||(br.current[rt]={from:qi(br.current[rt],1),to:0,t0:d,ms:900},et=!0);qu.current=a,et&&Fo()}}let Lf=Object.keys(br.current).filter(a=>qi(br.current[a],0)>.001||br.current[a].to===1),ll={};for(let a of Lf)ll[a]=qi(br.current[a],1);let Df={};for(let a of Object.keys(dn.current))Df[a]=qi(dn.current[a],0);let Q0=[...new Set([...l||[],...Lf])],Mr=(0,Y.useMemo)(()=>vr?Qo(e,{legs:nt,lights:J,inside:Mt,finishes:e.finishes,dark:X,openId:o||null,openFronts:Q0,openFrac:ll,slideFrac:Df,seamsFor:Rf,people:Ot.on&&Ot.figs.length?Ot.figs:void 0,ledAlways:!1,hobOn:j,fillCupboards:xt}):null,[e,nt,J,Mt,X,vr,o,l,Rf,Ot,j,xt,$0]),Ee=(0,Y.useRef)(null);Ee.current=Mr;let zr=(0,Y.useRef)(!1),j0=Mr?`${Mr.bbox.map(Math.round).join(",")}|${e.ceiling}|${Zt.w}x${Zt.h}`:"",ce=(0,Y.useRef)(e);ce.current=e;let Yi=(0,Y.useRef)(n);Yi.current=n;let ni=(0,Y.useRef)(!1),Nf=(0,Y.useRef)(!1);Nf.current=!!i,(0,Y.useEffect)(()=>{Oo.current()},[i]);let Ls=(0,Y.useRef)("small"),[Ds,tx]=(0,Y.useState)("small"),ex=()=>{let a=Ls.current==="small"?"big":Ls.current==="big"?"off":"small";Ls.current=a,tx(a),Oo.current()},Hr=()=>{let a=xr.current,b=Ee.current;if(!a||!b)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let L=Ae.current.w,k=Ae.current.h,O=Vp(L,k,window.devicePixelRatio||1,ni.current);(a.width!==Math.round(L*O)||a.height!==Math.round(k*O))&&(a.width=Math.round(L*O),a.height=Math.round(k*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=Ko.engine,a.dataset.toneMapping=Ko.toneMapping,a.dataset.colorSpace=Ko.outputColorSpace,a.dataset.lighting=Ko.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),kt.current||(ks(Z.current),kt.current=Bs(b,ce.current,L,k),Zn.current={...kt.current}),kt.current&&(a.dataset.camDist=String(Math.round(kt.current.dist)),a.dataset.camHome=Zn.current?String(Math.round(Zn.current.dist)):""),window.__unitBoxOf=tt=>kt.current?$i(tt,kt.current):null,window.__aim=(tt,gt,wt,Ht,jt,be)=>{let ie=b.segs.find(Fe=>Fe.wi===tt);return ie?(kt.current={target:[ie.a[0]+ie.dir[0]*gt,ie.a[1]+ie.dir[1]*gt,wt],yaw:Math.atan2(ie.n[1],ie.n[0])+jt,elev:be,dist:Ht},setTimeout(()=>Jn(),0),!0):!1},a.dataset.fov=String(we.current==="walk"?Br.current:40),De.current&&(a.dataset.walk=`${Math.round(De.current.pos[0])},${Math.round(De.current.pos[1])},${De.current.yaw.toFixed(3)}`),De.current||(De.current=Il(b,ce.current));let B=we.current==="orbit"?ji(kt.current,L,k):Cl(De.current,L,k,Br.current),et=Ln.current||bi.current!==1?{...B,oy:Ln.current,focal:B.focal*bi.current}:B;{let tt=ce.current.walls.flatMap(wt=>wt.units||[])[0],gt=tt&&we.current==="orbit"&&kt.current?$i(tt.id,kt.current):null;a.dataset.firstUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):""}{let tt=ce.current.walls.filter(wt=>!!wt.isl).flatMap(wt=>wt.units||[])[0],gt=tt&&we.current==="orbit"&&kt.current?$i(tt.id,kt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}{let tt=Yi.current,gt=tt&&we.current==="orbit"&&kt.current?$i(tt,kt.current):null;a.dataset.unitBox=gt?gt.map(wt=>Math.round(wt)).join(","):""}a.dataset.cam=et.pos.map(tt=>Math.round(tt)).join(","),a.dataset.fast=ni.current?"1":"0";{let tt=ce.current.island;if(tt&&tt.kind==="island"&&we.current==="orbit"){let gt=tt.rot*Math.PI/180,wt=Math.cos(gt),Ht=Math.sin(gt),jt=tt.length/2,be=ea(et,[tt.x+wt*jt-Ht*560,-(tt.y+Ht*jt+wt*560),420]);a.dataset.islPx=be?be.map(ie=>Math.round(ie)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Ue.current?"1":"0";{let tt=window.__probeUnit,gt=tt&&we.current==="orbit"&&kt.current?$i(tt,kt.current):null;tt&&(a.dataset.probePx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):"")}{let tt=ce.current;a.dataset.dressProps=String(Tp(tt).length),a.dataset.dressPend=String(wp(tt).length),a.dataset.cupboardDress=String(b.objs.reduce((gt,wt)=>gt+wt.faces.filter(Ht=>Ht.cupboardDress).length,0)),a.dataset.fillCupboards=Ct.current?"1":"0"}a.dataset.ledAlpha=ut.current.toFixed(3),a.dataset.mainFade=vt.current.toFixed(3),a.dataset.hobOn=lt.current.hob.join(","),a.dataset.openFronts=lt.current.open.join(",");{let tt=window.__probeTag;if(tt){let gt=Ht=>tt.startsWith("sw:")?Ht.part==="switch"&&Ht.label===tt:tt.startsWith("hob:")?Ht.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let jt=tt.split(":");return Ht.part==="front"&&Ht.unitId===jt[1]&&Ht.front===Number(jt[2])})():!1,wt="";for(let Ht of Si.current){if(!gt(Ht.tag)||Ht.pts.length<3)continue;let jt=Ht.pts.reduce((Fe,Ye)=>Fe+Ye[0],0)/Ht.pts.length,be=Ht.pts.reduce((Fe,Ye)=>Fe+Ye[1],0)/Ht.pts.length,ie=fs(Si.current,jt,be);if(ie&&gt(ie)){wt=Math.round(jt)+","+Math.round(be);break}}a.dataset.probeTagPx=wt}}{let tt=ce.current.walls.filter(wt=>wt.isl).flatMap(wt=>wt.units||[])[0],gt=tt&&ce.current.island&&ce.current.island.kind!=="island"&&we.current==="orbit"&&kt.current?$i(tt.id,kt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}we.current==="orbit"&&kt.current&&(a.dataset.target=kt.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(kt.current.dist)),a.dataset.shadows=String(le.current);{let tt=new Set(ce.current.walls.filter(wt=>wt.isl).flatMap(wt=>(wt.units||[]).map(Ht=>Ht.id))),gt=b.objs.find(wt=>wt.unitId&&tt.has(wt.unitId)&&wt.fwd&&(ce.current.walls.find(Ht=>Ht.isl==="front"),!0));a.dataset.islFwd=gt&&gt.fwd?Math.round((Math.atan2(gt.fwd[1],gt.fwd[0])*180/Math.PI+360)%360)+"":""}let rt=kt.current&&Zn.current?kt.current.yaw-Zn.current.yaw:0,pt=we.current==="orbit"&&!Yi.current&&!!kt.current&&!!Zn.current&&kt.current.dist>Zn.current.dist*.7&&kt.current.elev<1&&Math.abs(Math.sin(rt))>.8,ft=typeof window<"u"&&window.innerWidth<600?.45:1,mt={fadeNear:pt,shadows:le.current/100*ft,cutaway:we.current==="orbit",nice:!1,selected:Yi.current,accent:An.draftCopper,dark:X,lights:ce.current.lights===!0||vt.current>.001,level:(ce.current.lights===!0?Ii(ce.current):Pt.current)/100*vt.current,ledAlpha:ut.current,fast:ni.current,walk:we.current==="walk",wire:Ue.current};if(!!Mi.current&&!Ue.current)try{Mi.current.render(b,et,mt,L,k,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Mi.current.drawCalls)}catch(tt){a.dataset.glActive="0",a.dataset.glErr="render:"+(tt?.message||String(tt))}else a.dataset.glActive="0",Do.current&&(a.dataset.glErr=Do.current);let Jt=a.dataset.glActive==="1";Jt&&ni.current?d.clearRect(0,0,L,k):Si.current=ds(d,b,et,Jt?{...mt,glOverlay:!0}:mt);{let tt=qp;a.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(gt=>gt[0])))+","+Math.round(Math.min(...tt.map(gt=>gt[1])))+","+Math.round(Math.max(...tt.map(gt=>gt[0])))+","+Math.round(Math.max(...tt.map(gt=>gt[1]))):""}a.__hits=Si.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(dn.current).map(tt=>tt+"="+qi(dn.current[tt],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(ll).map(tt=>tt+"="+ll[tt].toFixed(2)).join(",");{let tt=Lo.current;if(tt&&tt.id==="view3d-wrap"&&!_t&&!at&&!h&&we.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(I.current?I.current.clientHeight:0)>tt.clientWidth*1.15){let wt=a.width/Math.max(1,a.clientWidth||tt.clientWidth),Ht=1e9,jt=-1e9,be=1e9,ie=-1e9;for(let Ye of Si.current)if(!(!Ye.tag||!Ye.tag.unitId))for(let nn of Ye.pts)Ht=Math.min(Ht,nn[0]),jt=Math.max(jt,nn[0]),be=Math.min(be,nn[1]),ie=Math.max(ie,nn[1]);let Fe=I.current?I.current.clientHeight:tt.clientHeight;if(jt>Ht&&ie>be&&Fe>0){let Ye=tt.clientWidth,nn=Math.round(Math.max(Fe*.45,Math.min(Fe*.6,Ye*((ie-be)/(jt-Ht))*1.12)));nl.current=nn;let Yn=typeof window<"u"&&window.innerWidth<600?Math.max(nn,Math.min(361,Math.round(Fe-120))):nn;Math.abs(Yn-el.current)>3&&(el.current=Yn,yf(Yn))}}else el.current&&(el.current=0,yf(0))}if(a.__sizeLabs=[],Nf.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=Gp(b,et,ce.current.ceiling,Yi.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let wt=we.current==="walk",Ht=Ls.current==="big",jt=[],be=[];if(gt.slice().sort((ie,Fe)=>(Fe.unitId===Yi.current?1:0)-(ie.unitId===Yi.current?1:0)||Fe.pxW-ie.pxW).forEach(ie=>{let Fe=d.measureText(ie.text).width+12*tt,Ye=20*tt,nn=ie.x,Yn=ie.y;if(!(nn<0||nn>et.w||Yn<0||Yn>et.h)){{let Zi=Si.current||[],Ji=null;for(let mi=Zi.length-1;mi>=0;mi--){let Mn=Zi[mi].pts,hs=!1;for(let Ri=0,Ki=Mn.length-1;Ri<Mn.length;Ki=Ri++)Mn[Ri][1]>Yn!=Mn[Ki][1]>Yn&&nn<(Mn[Ki][0]-Mn[Ri][0])*(Yn-Mn[Ri][1])/(Mn[Ki][1]-Mn[Ri][1]||1e-9)+Mn[Ri][0]&&(hs=!hs);if(hs){Ji=Zi[mi].tag;break}}if(Ji&&Ji.unitId&&Ji.unitId!==ie.unitId||Ji&&!Ji.unitId&&Ji.part==="wall")return}wt&&(nn-Fe/2<200*tt&&Yn+Ye/2>et.h-120*tt||Ls.current!=="off"&&nn-Fe/2<(Ht?165:115)*tt&&Yn-Ye/2<(Ht?135:95)*tt)||jt.some(Zi=>Math.abs(Zi[0]-nn)<Zi[2]+Fe/2+2&&Math.abs(Zi[1]-Yn)<Zi[3]+Ye/2+1)||(jt.push([nn,Yn,Fe/2,Ye/2]),be.push(ie))}}),d.restore(),gt=be,gt.length&&!gt.some(ie=>/ x /.test(ie.text))){let ie=gt.reduce((Fe,Ye)=>Ye.pxW>Fe.pxW?Ye:Fe);ie.full&&(ie.text=ie.full)}}gt.sort((wt,Ht)=>wt.text.length-Ht.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=gt.map(wt=>({x:wt.x/tt,y:wt.y/tt,unitId:wt.unitId,text:wt.text})),window.__unitBoxOf=wt=>kt.current?$i(wt,kt.current):null,gt.forEach((wt,Ht)=>{let jt=d.measureText(wt.text).width+12*tt,be=20*tt,ie=wt.x-jt/2,Fe=wt.y-be/2;if(d.fillStyle=X?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=X?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ie,Fe,jt,be,6*tt):d.rect(ie,Fe,jt,be),d.fill(),d.stroke(),d.fillStyle=X?"#fff":"#222",d.fillText(wt.text,wt.x,wt.y+1*tt),Ht===0){let Ye=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((ie+4*tt)*Ye)+","+Math.round(wt.y*Ye)}}),d.restore(),a.dataset.sizeLabels=String(gt.length),a.dataset.sizeText=gt.slice(0,12).map(wt=>wt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Bt=()=>{let tt=Vu.current;if(!(!tt||tt===a)){for(let gt of Object.keys(a.dataset)){let wt=a.dataset[gt];tt.dataset[gt]!==wt&&(tt.dataset[gt]=wt)}for(let gt of Object.keys(tt.dataset))gt in a.dataset||delete tt.dataset[gt]}};{let tt=Wp(b,et),gt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*gt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(wt=>{let Ht=d.measureText("Boiler").width+12*gt,jt=20*gt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(wt.x-Ht/2,wt.y-jt/2,Ht,jt),d.strokeRect(wt.x-Ht/2,wt.y-jt/2,Ht,jt),d.fillStyle="#1d1d1f",d.fillText("Boiler",wt.x,wt.y)}),d.restore(),a.__boilerLabs=tt.map(wt=>({x:wt.x/gt,y:wt.y/gt,unitId:wt.unitId})),a.dataset.boilerLabels=String(tt.length)}if(we.current==="walk"&&De.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=Ls.current;if(gt==="off"){d.restore?.(),Bt();return}let wt=gt==="small",Ht=a.clientWidth||360,jt=De.current,be=(wt?Math.min(100,Ht*.28):150)*tt,ie=(wt?Math.min(80,Ht*.22):120)*tt,Fe=Ht>(a.clientHeight||0)?(Ht-64)*tt-be:10*tt,Ye=10*tt,nn=b.bbox,Yn=(be-16*tt)/Math.max(1,nn[2]-nn[0]),Zi=(ie-30*tt)/Math.max(1,nn[3]-nn[1]),Ji=Math.min(Yn,Zi),mi=Te=>Fe+8*tt+(Te-nn[0])*Ji,Mn=Te=>Ye+20*tt+(Te-nn[1])*Ji;d.save(),d.fillStyle=X?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=X?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Fe,Ye,be,ie,8):d.rect(Fe,Ye,be,ie),d.fill(),d.stroke(),d.fillStyle=X?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",wt||d.fillText("You are here",Fe+8*tt,Ye+4*tt),d.strokeStyle=X?"#ddd":"#444",d.lineWidth=2,d.beginPath(),b.segs.forEach(Te=>{Te.isl||(d.moveTo(mi(Te.a[0]),Mn(Te.a[1])),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len),Mn(Te.a[1]+Te.dir[1]*Te.len)))}),d.stroke(),d.fillStyle=X?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",b.segs.forEach(Te=>{if(!Te.isl)return;let Tl=600;d.beginPath(),d.moveTo(mi(Te.a[0]),Mn(Te.a[1])),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len),Mn(Te.a[1]+Te.dir[1]*Te.len)),d.lineTo(mi(Te.a[0]+Te.dir[0]*Te.len+Te.n[0]*Tl),Mn(Te.a[1]+Te.dir[1]*Te.len+Te.n[1]*Tl)),d.lineTo(mi(Te.a[0]+Te.n[0]*Tl),Mn(Te.a[1]+Te.n[1]*Tl)),d.closePath(),d.fill()});let hs=mi(jt.pos[0]),Ri=Mn(jt.pos[1]),Ki=Math.cos(jt.yaw),$o=Math.sin(jt.yaw),Ci=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Ci,d.beginPath(),d.moveTo(hs+Ki*15*Ci,Ri+$o*15*Ci),d.lineTo(hs-Ki*8*Ci-$o*9*Ci,Ri-$o*8*Ci+Ki*9*Ci),d.lineTo(hs-Ki*8*Ci+$o*9*Ci,Ri-$o*8*Ci-Ki*9*Ci),d.closePath(),d.stroke(),d.fill(),d.restore()}Bt()},cl=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,b=e.lights===!0?1:0;if(Math.abs(ut.current-a)<.001&&Math.abs(vt.current-b)<.001)return;let d=performance.now(),L=ut.current,k=vt.current;cancelAnimationFrame(cl.current);let O=B=>{let et=Math.min(1,(B-d)/300);ut.current=L+(a-L)*et,vt.current=k+(b-k)*et,Hr(),et<1&&(cl.current=requestAnimationFrame(O))};return cl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(cl.current)},[e.dress&&e.dress.led,e.lights]);let Jn=()=>{Uo.current||(Uo.current=requestAnimationFrame(()=>{Uo.current=0,Hr()}))};yr.current=Jn;let Oo=(0,Y.useRef)(Jn);Oo.current=Jn,(0,Y.useEffect)(()=>{let a=()=>Oo.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,Y.useEffect)(()=>{let a=Tf.current;if(!Tn||!a){Ef(0);return}let b=()=>{Ef(Math.round(a.getBoundingClientRect().height));let L=document.getElementById("unit-back-btn"),k=document.getElementById("open-unit-btn");Y0((L?L.getBoundingClientRect().height+4:0)+(k?k.getBoundingClientRect().height+4:0))};if(b(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(b);return d.observe(a),()=>d.disconnect()},[Tn,!!A,n]),(0,Y.useEffect)(()=>{let a=Ee.current;!a||zr.current||!kt.current||wi.current||(ks(Z.current),kt.current=Bs(a,ce.current,Ae.current.w,il(Ae.current.w,Ae.current.h)),Zn.current={...kt.current},Jn())},[j0]),(0,Y.useEffect)(()=>{Jn()},[Mr,Zt,ht,n,X,$,at,ot,Nt,m,Sf,Is,Tn,qn,Xn,_t]),(0,Y.useEffect)(()=>{let a=Lo.current;if(!a)return;let b=()=>{let L=Math.max(h?60:200,Math.round(a.clientWidth)),k=Math.max(h?60:200,Math.round(a.clientHeight));W0(O=>O.w===L&&O.h===k?O:{w:L,h:k})};b();let d=null;return typeof ResizeObserver<"u"?(d=new ResizeObserver(b),d.observe(a)):window.addEventListener("resize",b),()=>{d?d.disconnect():window.removeEventListener("resize",b)}},[vr,at]),(0,Y.useEffect)(()=>{let a=I.current;if(!a)return;let b=()=>{let L=window.innerWidth>=mf;if(Ie(pt=>pt===L?pt:L),at){je(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}if(h){je(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}let k=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),B=window.visualViewport&&window.visualViewport.height||window.innerHeight,et=O&&getComputedStyle(O).display!=="none"&&!Jo()?O.getBoundingClientRect().top:B,rt=Math.round(yn(Math.min(et,B)-(k-window.scrollY)-(Jo()?30:10),L?420:300,4e3));je(pt=>pt.w===a.clientWidth&&pt.h===rt?pt:{w:a.clientWidth,h:rt})};b(),window.addEventListener("resize",b);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(b),d.observe(a),a.parentElement&&d.observe(a.parentElement),!at&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",b),d&&d.disconnect()}},[at,vr,h]),(0,Y.useEffect)(()=>()=>{Uo.current&&cancelAnimationFrame(Uo.current),wi.current&&cancelAnimationFrame(wi.current)},[]),(0,Y.useEffect)(()=>{if(!h)return;Jn();let a=setTimeout(()=>{let b=Lo.current;!vr||!b||b.clientWidth<80||b.clientHeight<80?R&&R():Jn()},700);return()=>clearTimeout(a)},[h,vr]),(0,Y.useEffect)(()=>()=>{$t&&URL.revokeObjectURL($t.url)},[$t]);let Ti=(a,b=700)=>{wi.current&&cancelAnimationFrame(wi.current);let d=kt.current?{...kt.current,target:[...kt.current.target]}:a,L=performance.now(),k=O=>{let B=US(yn((O-L)/b,0,1));kt.current={target:[ja(d.target[0],a.target[0],B),ja(d.target[1],a.target[1],B),ja(d.target[2],a.target[2],B)],yaw:FS(d.yaw,a.yaw,B),elev:ja(d.elev,a.elev,B),dist:ja(d.dist,a.dist,B)},ni.current=B<1,Hr(),wi.current=B<1?requestAnimationFrame(k):0};wi.current=requestAnimationFrame(k)},nx=()=>{let a=De.current;if(a){let b=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];kt.current={target:[a.pos[0]+b[0]*1500,a.pos[1]+b[1]*1500,a.pos[2]+b[2]*1500],yaw:Math.atan2(-b[1],-b[0]),elev:Math.asin(yn(-b[2],-1,1)),dist:1500}}dt("orbit"),we.current="orbit"},$i=(a,b)=>{let d=Ee.current;if(!d)return null;let L=d.units.get(a);if(!L)return null;let k=ps(L.u,ce.current.ceiling),O=ce.current.walls[L.wi],B=d.segs.find(gt=>gt.wi===L.wi);if(!B)return null;let et=O&&tm(O.units||[],L.u)?{...k,height:jp(ce.current.ceiling)-k.bottom}:k,{w:rt,h:pt}=Ae.current,ft=ji(b,rt,pt),mt={...ft,oy:Ln.current,focal:ft.focal*bi.current},zt=1e9,Jt=1e9,Bt=-1e9,tt=-1e9;for(let gt of[L.u.from,L.u.from+L.u.width])for(let wt of[0,et.depth])for(let Ht of[et.bottom,et.bottom+et.height]){let jt=ea(mt,[B.a[0]+B.dir[0]*gt+B.n[0]*wt,B.a[1]+B.dir[1]*gt+B.n[1]*wt,Ht]);if(!jt)return null;zt=Math.min(zt,jt[0]),Bt=Math.max(Bt,jt[0]),Jt=Math.min(Jt,jt[1]),tt=Math.max(tt,jt[1])}return[zt,Jt,Bt,tt]},Uf=(a,b)=>{let{w:d,h:L}=Ae.current,k=Ee.current&&Ee.current.units.get(b);if(!k)return a;let O=wh(k.u.kind),B={...a,elev:O?Math.min(a.elev,.14):a.elev},et=L/2+Ln.current,rt=36,pt=L-Math.max(8,L-et-(et-rt));for(let ft=0;ft<6;ft++){let mt=$i(b,B);if(!mt)break;let zt=Math.max((mt[2]-mt[0])/((sn?.6:.9)*d),(mt[3]-mt[1])/Math.max(60,2*Math.min(et-rt,pt-et)*(sn?2*Math.min(et-rt,pt-et)<240?.97:.86:.98)));if(!isFinite(zt)||zt<=0||(B={...B,dist:Math.max(600,Math.min(a.dist*(sn?3:1.05),B.dist*zt))},Math.abs(zt-1)<.03))break}return B},kS=a=>{for(let b of ce.current.walls){let d=(b.units||[]).find(L=>L.id===a);if(d)return wh(d.kind)}return!1},Ff=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{!n&&!di.current&&Gi("")},[n]);let Yu=a=>{let b=Ee.current;if(!b)return;let d=Jp(b,a,ce.current);if(!d)return;let{w:L,h:k}=Ae.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(L,k)<500,B=O?Uf(d,a.unitId):d;No.current=O?{id:a.unitId,f0:d}:null,Or(null),we.current==="walk"&&nx(),!di.current&&kt.current&&(di.current={...kt.current}),os(!0),Gi(V0(ce.current,a)),zr.current=!0,Ti(B)};(0,Y.useEffect)(()=>{if(!o||di.current&&No.current&&No.current.id===o)return;let a=ce.current.walls.findIndex(d=>(d.units||[]).some(L=>L.id===o));if(a<0)return;let b=setTimeout(()=>Yu({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(b)},[o]);let Of=()=>{Or(null);let a=di.current||Zn.current;di.current=null,os(!1),Gi(""),a&&Ti(a),f&&f()},ul=()=>{di.current=null,os(!1),Gi(""),f&&f()},zS=()=>{let a=Ee.current;a&&we.current!=="walk"&&(di.current||(zr.current=!0,Or(null),ks(Z.current),Ti(Bs(a,ce.current,Ae.current.w,il(Ae.current.w,Ae.current.h)),600)))};te.current=a=>{let b=ce.current;if(a==="main")s(b.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:b.lightLevel})||100});else if(a==="led"){let d=!Sp(b);s({dress:{...b.dress||{},led:d},lighting:{...b.lighting||{},underCab:d}})}else if(a==="pend"){let d=!Mp(b);s({dress:{...b.dress||{},pendants:d},lighting:{...b.lighting||{},pendants:d}})}};let ix=a=>{let b=Ee.current;b&&(zr.current=!0,Or(a),Ti($p(b,ce.current,a,Ae.current.w,Ae.current.h),600))},hl=()=>{Or(null),di.current=null,os(!1),Gi("");let a=Ee.current;if(a){if(we.current==="walk"){De.current=Il(a,ce.current),Br.current=jo,Hr();return}ks(Z.current),Zn.current=Bs(a,ce.current,Ae.current.w,il(Ae.current.w,Ae.current.h)),zr.current=!1,Ti(Zn.current)}},rx=()=>{let a=ce.current,b=nm(a).filter(L=>Qp(L.unit.kind)&&L.unit.kind!=="filler"),d=b.find(L=>L.unit.id===Yi.current)||b[0];if(!d){S("Add a base unit first, then Look under shows its legs.");return}S(""),Yu({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Nn=(0,Y.useRef)(new Map),qe=(0,Y.useRef)(null),$u=(0,Y.useRef)(null),Ei=(0,Y.useRef)(0),Zu=(0,Y.useRef)({vx:0,vy:0,t:0,x:0,y:0}),ls=(0,Y.useRef)(0),dl=a=>{let b=xr.current.getBoundingClientRect();return{x:a.clientX-b.left,y:a.clientY-b.top}},Bf=a=>{let b=Ee.current;if(!b)return a;let d=1500,L=b.bbox;return[yn(a[0],L[0]-d,L[2]+d),yn(a[1],L[1]-d,L[3]+d),yn(a[2],0,ce.current.ceiling)]},fl=(a,b,d,L)=>{let k=ji({...a,target:b},Ae.current.w,Ae.current.h),O=a.dist/(k.focal*bi.current);return Bf([b[0]-k.r[0]*d*O+k.u[0]*L*O,b[1]-k.r[1]*d*O+k.u[1]*L*O,b[2]-k.r[2]*d*O+k.u[2]*L*O])},kf=(a,b,d,L,k,O)=>{let B=Ae.current.w,et=Ae.current.h,rt=ji({...a,target:b,dist:d},B,et),pt=k-B/2,ft=O-et/2-Ln.current,mt=(d-L)/(rt.focal*bi.current);return Bf([b[0]+(rt.r[0]*pt-rt.u[0]*ft)*mt,b[1]+(rt.r[1]*pt-rt.u[1]*ft)*mt,b[2]+(rt.r[2]*pt-rt.u[2]*ft)*mt])},pl=()=>{let a=kt.current;if(!a)return null;let b=ji(a,Ae.current.w,Ae.current.h);return Ln.current||bi.current<1?{...b,oy:Ln.current,focal:b.focal*bi.current}:b},zf=(a,b)=>{Zu.current={vx:0,vy:0,t:0,x:a.x,y:a.y},qe.current={x:a.x,y:a.y,t:performance.now(),moved:b,o:kt.current?{...kt.current}:void 0,k:De.current?{...De.current,pos:[...De.current.pos]}:void 0}},sx=()=>{let a=[...Nn.current.values()];if(a.length<2)return;let b=kt.current;qe.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:b?b.dist:3e3,fov:Br.current,target:b?[...b.target]:[0,0,0]}}},ox=a=>{wi.current&&(cancelAnimationFrame(wi.current),wi.current=0),Ei.current&&(cancelAnimationFrame(Ei.current),Ei.current=0,ni.current=!1),zr.current=!0,Or(null);try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let b=dl(a);if(Nn.current.set(a.pointerId,b),ni.current=!0,bt.current&&(clearTimeout(bt.current),bt.current=0),Gt.current=!1,Nn.current.size===1&&a.pointerType!=="mouse"&&(bt.current=window.setTimeout(()=>{bt.current=0;let d=qe.current;d&&!d.moved&&!d.grab&&Nn.current.size===1&&Rt(b.x,b.y)&&(Gt.current=!0,qe.current=null)},550)),Nn.current.size===1){zf(b,!1);let d=D&&we.current==="orbit"&&kt.current?fs(Si.current,b.x,b.y):null;if(d&&qe.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let L=Ee.current,k=ji(kt.current,Ae.current.w,Ae.current.h),O=kt.current.dist/(k.focal*bi.current),B=0;if(d.part==="shelf"||d.part==="seam")B=-O/Math.max(.35,k.u[2]);else{let rt=L.units.get(d.unitId),pt=rt?rt.seg:null,ft=pt&&Math.hypot(pt.dx,pt.dy)||1,mt=pt?(k.r[0]*pt.dx+k.r[1]*pt.dy)/ft:0;B=Math.abs(mt)<.25?0:O/mt}let et=D("start",d);et!=null&&(qe.current.grab={tag:d,v0:et,k:B,axis:d.part==="divider"?"x":"z"},B||Q("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(qe.current&&!qe.current.grab&&U&&n&&we.current==="orbit"&&kt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=fs(Si.current,b.x,b.y),k=$i(n,kt.current),O=!!L&&!L.unitId&&(L.label==="Island"||L.label==="Peninsula")&&ce.current.walls.some(B=>!!B.isl&&(B.units||[]).some(et=>et.id===n));if(L&&(L.unitId===n||O)&&U.ok(n)){let B=ce.current.walls.flatMap(mt=>mt.units||[]).find(mt=>mt.id===n),et=B&&(B.kind==="wall"||B.kind==="wfiller")?1800:450,rt=pl(),pt=null,ft=et;if(rt)for(let mt of[450,et,900,1400,1800,2e3]){let zt=ta(rt,b.x,b.y,mt);if(zt){pt=zt,ft=mt;break}}qe.current.mv={p0:pt||[0,0],sx:b.x,sy:b.y,on:!1,z:ft,screen:!pt}}}if(qe.current&&!qe.current.grab&&!qe.current.mv&&ee.current.on&&we.current==="orbit"&&kt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=fs(Si.current,b.x,b.y),k=L&&L.part==="person"&&L.unitId?ee.current.figs.find(O=>"person:"+O.id===L.unitId):null;if(k){let O=pl(),B=k.h*.5,et=O?ta(O,b.x,b.y,B):null;et&&(qe.current.fig={id:k.id,p0:et,x0:k.x,y0:k.y,z:B,sx:b.x,sy:b.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&qe.current&&(qe.current.pan=!0)}else sx()},Hf=(0,Y.useRef)(0),ax=a=>{if(!Nn.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-Hf.current<16)return;Hf.current=O}let b=dl(a);bt.current&&qe.current&&qe.current.moved&&(clearTimeout(bt.current),bt.current=0),Nn.current.set(a.pointerId,b);let d=qe.current;if(!d)return;if(Nn.current.size>=2&&d.pinch){let O=[...Nn.current.values()],B=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,et=B/d.pinch.d;if(we.current==="orbit"&&kt.current){let rt=Ee.current,pt=kt.current,ft=yn(d.pinch.dist/et,350,rt.radius*6+4e3),mt=kf(pt,d.pinch.target,d.pinch.dist,ft,d.pinch.mx,d.pinch.my);pt.dist=ft;let zt=(O[0].x+O[1].x)/2-d.pinch.mx,Jt=(O[0].y+O[1].y)/2-d.pinch.my;pt.target=fl(pt,mt,zt,Jt)}else if(De.current&&Ee.current){let rt=d.pinch.last??d.pinch.d;Gu.current(De.current,Ee.current,(B-rt)*6),d.pinch.last=B,Br.current=jo}Jn();return}let L=b.x-d.x,k=b.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(b.x-d.fig.sx,b.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=pl(),B=O?ta(O,b.x,b.y,d.fig.z):null,et=Ee.current;if(B&&et){let rt=Math.round(d.fig.x0+(B[0]-d.fig.p0[0])),pt=Math.round(d.fig.y0-(B[1]-d.fig.p0[1]));if(Np(et,rt,pt,e.ceiling,150)){let ft=ee.current;ee.current={...ft,figs:ft.figs.map(mt=>mt.id===d.fig.id?{...mt,x:rt,y:pt}:mt)},yt(ee.current)}}return}if(d.mv&&U){if(!d.mv.on&&Math.hypot(b.x-d.mv.sx,b.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=pl(),B=null;if(d.mv.screen||!O){let et=Yi.current,rt=Ee.current,pt=et&&rt?rt.units.get(et):void 0,ft=pt&&rt?rt.segs.find(mt=>mt.wi===pt.wi):void 0;if(O&&ft&&pt){let mt=pt.u.from+pt.u.width/2,zt=ps(pt.u,ce.current.ceiling),Jt=zt.bottom+zt.height/2,Bt=ea(O,[ft.a[0]+ft.dir[0]*mt,ft.a[1]+ft.dir[1]*mt,Jt]),tt=ea(O,[ft.a[0]+ft.dir[0]*(mt+100),ft.a[1]+ft.dir[1]*(mt+100),Jt]);if(Bt&&tt){let gt=tt[0]-Bt[0],wt=tt[1]-Bt[1],Ht=Math.hypot(gt,wt)||1,jt=((b.x-d.mv.sx)*gt+(b.y-d.mv.sy)*wt)/Ht*(100/Ht);B=U.move(ft.dir[0]*jt,-ft.dir[1]*jt)}}}else{let et=ta(O,b.x,b.y,d.mv.z||450);et&&(B=U.move(et[0]-d.mv.p0[0],-(et[1]-d.mv.p0[1])))}B!==null&&Q(B),Jn();return}if(d.grab){if(!d.moved&&Math.hypot(L,k)>4&&(d.moved=!0),!d.moved||!d.grab.k||!D)return;let O=d.grab.v0+(d.grab.axis==="z"?k:L)*d.grab.k,B=D("move",d.grab.tag,O);B!=null&&Q(d.grab.tag.part==="seam"?Ut(d.grab.tag,B):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(B)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(L,k)>8&&(d.moved=!0),!!d.moved){if(ni.current=!0,d.pan&&we.current==="orbit"&&kt.current&&d.o)kt.current.target=fl(kt.current,d.o.target,L,k);else if(we.current==="orbit"&&kt.current&&d.o){kt.current.yaw=d.o.yaw-L*k0,kt.current.elev=yn(d.o.elev+k*z0,H0,gf),ip();let O=performance.now(),B=Zu.current;if(B.t&&O-B.t>0){let et=O-B.t;B.vx=B.vx*.5+(b.x-B.x)/et*.5,B.vy=B.vy*.5+(b.y-B.y)/et*.5}B.t=O,B.x=b.x,B.y=b.y}else De.current&&d.k&&(De.current.yaw=d.k.yaw+L*.005,De.current.pitch=yn(d.k.pitch+k*.004,-1.1,1.1));Jn()}},lx=(a,b)=>{Cf.current=[a,b];let d=fs(Si.current,a,b);if(d&&d.part==="person")return;if(d&&d.part==="switch"){te.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=ce.current.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let ft of Object.keys(dn.current)){if(dn.current[ft].to===0||ft===O.id+"#s"+d.front)continue;let mt=Cf.current;if(!mt)break;let zt=(xr.current?.__hits||[]).filter(Bt=>Bt.tag&&Bt.tag.unitId===ft.slice(0,ft.lastIndexOf("#s"))&&Bt.tag.part==="front"&&"#s"+Bt.tag.front===ft.slice(ft.lastIndexOf("#s"))&&Bt.pts.length>=3),Jt=Bt=>{let tt=!1;for(let gt=0,wt=Bt.length-1;gt<Bt.length;wt=gt++){let[Ht,jt]=Bt[gt],[be,ie]=Bt[wt];jt>mt[1]!=ie>mt[1]&&mt[0]<(be-Ht)*(mt[1]-jt)/(ie-jt)+Ht&&(tt=!tt)}return tt};if(zt.some(Bt=>Jt(Bt.pts))){dn.current[ft]={from:qi(dn.current[ft],1),to:0,t0:kr(),ms:900},Fo(),r(d.wi,d.unitId);return}}let B=O.id+"#s"+d.front,et=qi(dn.current[B],0),rt=dn.current[B]?dn.current[B].to:0,pt=0;if(rt===0)pt=1;else if(rt>0){let ft=Wu().find(mt=>mt.firstId===O.id);if(ft){let mt=Fp(ft.a0,ft.a1,ft.nP),zt=Number(d.front),Jt=-Op(mt,zt);Bp(mt,zt,Jt,ft.a0,ft.a1)!==0&&(pt=-1)}}dn.current[B]={from:et,to:pt,t0:kr(),ms:900},Fo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ee.current&&Ee.current.units.get(d.unitId);O&&O.u.kind==="hob"&&K(B=>B.includes(d.unitId)?B.filter(et=>et!==d.unitId):[...B,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&ce.current.walls[d.wi]?.isl){let O=ce.current.walls.map((B,et)=>[B,et]).filter(([B])=>!!B.isl&&(B.units||[]).length);if(O.length){let[B,et]=O.find(([,rt])=>rt===d.wi)||O[0];Ff.current=!0,r(et,B.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(Yi.current&&!x&&we.current==="orbit"){ul();return}_t||de("peek");return}let L=d.wi!==void 0&&d.wi>=0&&!!(ce.current.walls[d.wi]&&ce.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Ff.current=L,L)return;if(!d.unitId){Yu(d);return}if(zr.current=!0,Gi(V0(ce.current,d)),!(typeof window<"u"&&window.innerWidth<mf)){let O=d.unitId;setTimeout(()=>cx(O),420)}},cx=a=>{let b=kt.current;if(!b||we.current!=="orbit"||wi.current)return;let d=$i(a,b);if(!d)return;let{w:L}=Ae.current,k=Ae.current.h/2+Ln.current,O=40,B=2*k-12;try{let zt=document.getElementById("unit-pop"),Jt=xr.current;if(zt&&Jt){let Bt=zt.getBoundingClientRect().top-Jt.getBoundingClientRect().top-8;Bt>O+40&&(B=Math.min(B,Bt))}}catch{}let et=(d[0]+d[2])/2,rt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>L-12||d[3]<O||d[1]>B||et<.1*L||et>.9*L||d[3]>B+4||d[1]<O-4&&d[3]-d[1]<B-O))return;if(d[3]>B&&d[1]-(d[3]-B)>=O&&d[2]>=12&&d[0]<=L-12&&et>=.1*L&&et<=.9*L){Ti({...b,target:fl(b,b.target,0,B-d[3])},450);return}let ft=L/2-et,mt=Math.min(Math.max(k-rt,-.5*(B-O)),.5*(B-O));Ti({...b,target:fl(b,b.target,ft,mt)},450)},ux=()=>{if(we.current==="walk"&&De.current&&Ee.current){let d=De.current,L=d.pos[0]+Math.cos(d.yaw)*900,k=d.pos[1]+Math.sin(d.yaw)*900;Sh(Ee.current,ce.current,L,k)&&(De.current={...d,pos:[L,k,d.pos[2]]},Hr());return}let a=kt.current,b=Zn.current;!a||!b||Ti({...a,dist:a.dist<b.dist*.3?b.dist:a.dist*.5},350)},hx=(a,b)=>{Ei.current&&cancelAnimationFrame(Ei.current);let d=Math.max(-2.5,Math.min(2.5,a)),L=Math.max(-2.5,Math.min(2.5,b)),k=performance.now();ni.current=!0;let O=B=>{let et=kt.current,rt=Math.min(40,B-k);if(k=B,!et||we.current!=="orbit"){Ei.current=0,ni.current=!1;return}et.yaw-=d*rt*k0,et.elev=yn(et.elev+L*rt*z0,H0,gf),ip();let pt=Math.exp(-rt/260);if(d*=pt,L*=pt,Hr(),Math.hypot(d,L)<.02){Ei.current=0,ni.current=!1,Jn();return}Ei.current=requestAnimationFrame(O)};Ei.current=requestAnimationFrame(O)},Vf=a=>{if(bt.current&&(clearTimeout(bt.current),bt.current=0),Gt.current){Gt.current=!1,Nn.current.delete(a.pointerId),qe.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&qe.current&&!qe.current.moved&&Nn.current.size===1){let B=dl(a);Nn.current.delete(a.pointerId),qe.current=null,Rt(B.x,B.y);return}let b=Nn.current.size;Nn.current.delete(a.pointerId),Nn.current.size===0&&ni.current&&(ni.current=!1,Jn());let d=qe.current;if(b>=2){let B=[...Nn.current.values()];B.length===1?zf(B[0],!0):qe.current=null;return}if(qe.current=null,d&&d.fig&&d.fig.on){vh(ee.current);return}if(d&&d.mv&&d.mv.on&&U){U.end(a.type!=="pointercancel"),setTimeout(()=>Q(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&b===1&&we.current==="orbit"&&kt.current&&a.type!=="pointercancel"){let B=Zu.current;performance.now()-B.t<90&&Math.hypot(B.vx,B.vy)>.25&&hx(B.vx,B.vy)}if(d&&d.grab&&D){D("end",d.grab.tag),setTimeout(()=>Q(""),1200),!d.moved&&a.type!=="pointercancel"&&D("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let L=dl(a),k=performance.now(),O=$u.current;if(O&&k-O.t<320&&Math.hypot(L.x-O.x,L.y-O.y)<30){$u.current=null,ls.current&&(clearTimeout(ls.current),ls.current=0),ux();return}$u.current={x:L.x,y:L.y,t:k},ls.current&&clearTimeout(ls.current),ls.current=window.setTimeout(()=>{ls.current=0,lx(L.x,L.y)},260)};(0,Y.useEffect)(()=>{let a=xr.current;if(!a)return;let b=d=>{if(d.preventDefault(),we.current==="orbit"&&kt.current){let L=kt.current,k=a.getBoundingClientRect(),O=yn(L.dist*Math.exp(d.deltaY*.0012),350,4e4);L.target=kf(L,L.target,L.dist,O,d.clientX-k.left,d.clientY-k.top),L.dist=O}else De.current&&Ee.current&&(Gu.current(De.current,Ee.current,-d.deltaY*2.5),Br.current=jo);Oo.current()};return a.addEventListener("wheel",b,{passive:!1}),()=>a.removeEventListener("wheel",b)},[vr]),(0,Y.useEffect)(()=>{let a=xr.current;if(!a)return;let b=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",b,{passive:!1}),a.addEventListener("gesturestart",b,{passive:!1}),a.addEventListener("gesturechange",b,{passive:!1}),()=>{a.removeEventListener("touchmove",b),a.removeEventListener("gesturestart",b),a.removeEventListener("gesturechange",b)}},[vr]),(0,Y.useEffect)(()=>()=>{Ei.current&&cancelAnimationFrame(Ei.current)},[]);let ml=(0,Y.useRef)(0);Gu.current=(a,b,d)=>gl(a,b,d);let gl=(a,b,d)=>{let L=(O,B)=>Sh(b,ce.current,O,B),k=!L(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let B=d*O,et=[[Math.cos(a.yaw)*B,Math.sin(a.yaw)*B],[Math.cos(a.yaw)*B,0],[0,Math.sin(a.yaw)*B],...[.5,-.5,1,-1].map(rt=>[Math.cos(a.yaw+rt)*B*.8,Math.sin(a.yaw+rt)*B*.8])];for(let rt=0;rt<et.length;rt++){let[pt,ft]=et[rt];if(Math.abs(pt)+Math.abs(ft)<.01)continue;let mt=a.pos[0]+pt,zt=a.pos[1]+ft;if(L(mt,zt)||k&&!L(a.pos[0],a.pos[1])&&Math.hypot(pt,ft)>0){if(rt>0&&rt<=2&&d>0){let Bt=Math.atan2(ft,pt)-a.yaw;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),a.yaw+=Bt*.5}return a.pos=[mt,zt,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let B=d*.6,et=Math.cos(a.yaw+O)*B,rt=Math.sin(a.yaw+O)*B;if(L(a.pos[0]+et,a.pos[1]+rt))return a.pos=[a.pos[0]+et,a.pos[1]+rt,a.pos[2]],a.yaw+=O*.5,!0}return!1},dx=()=>{if(ml.current)return;let a=performance.now(),b=d=>{let L=Math.min(.05,(d-a)/1e3);a=d;let k=De.current,O=Ee.current;if(!k||!O||_r.current.size===0){ml.current=0;return}_r.current.has("left")&&(k.yaw+=1.5*L),_r.current.has("right")&&(k.yaw-=1.5*L);let B=(_r.current.has("fwd")?1:0)-(_r.current.has("back")?1:0);B&&gl(k,O,1e3*L*B),Hr(),ml.current=requestAnimationFrame(b)};ml.current=requestAnimationFrame(b)},Bo=(a,b)=>{if(b){let d=De.current;d&&Ee.current&&we.current==="walk"&&!_r.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?gl(d,Ee.current,250):a==="back"&&gl(d,Ee.current,-380),Hr()),_r.current.add(a),dx()}else _r.current.delete(a)},xl=(a,b)=>{let L={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!L||we.current!=="walk"||(a.preventDefault(),Bo(L,b))},Ju=(0,Y.useRef)(xl);Ju.current=xl,(0,Y.useEffect)(()=>{if(ht!=="walk")return;let a=L=>{let k=L.target;return!!k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA"||k.tagName==="SELECT"||k.isContentEditable||k.tagName==="CANVAS")},b=L=>{a(L)||Ju.current(L,!0)},d=L=>{a(L)||Ju.current(L,!1)};return window.addEventListener("keydown",b),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",d),_r.current.clear()}},[ht]);let fx=a=>{a!==ht&&(Gi(""),os(!1),di.current=null,a==="walk"&&Ee.current&&!De.current&&(De.current=Il(Ee.current,ce.current)),dt(a))},HS=()=>{!Mr||!kt.current||(qt(!0),setTimeout(()=>{try{let k=document.createElement("canvas");k.width=2400,k.height=1630;let O=k.getContext("2d"),B=Qo(e,{legs:nt,lights:J,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:xt}),et=ht==="orbit"?ji(kt.current,2400,1500):Cl(De.current,2400,1500,Br.current),rt={shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:2},pt=!1;if(Mi.current&&!Ue.current)try{let mt=Mi.current.capture(B,et,rt,2400,1500);O.drawImage(mt,0,0,2400,1500),ds(O,B,et,{...rt,glOverlay:!0,glKeep:!0}),pt=!0,requestAnimationFrame(()=>yr.current&&yr.current())}catch{pt=!1}pt||ds(O,B,et,rt),window.__millcutPicGl=pt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let ft=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(ft,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${zs(e.finishes,"fronts")} \xB7 Worktop: ${zs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${zs(e.finishes,"splashback")}`:""} \xB7 ${nt?"Legs":"Plinth"}${J?` \xB7 Lights ${$}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=An.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),k.toBlob(mt=>{if(qt(!1),!mt){S("Sorry, this phone couldn't make the picture.");return}let zt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ne({url:URL.createObjectURL(mt),blob:mt,name:`millcut-${zt}.png`}),window.__millcutPic={blob:mt,name:`millcut-${zt}.png`},S("")},"image/png")}catch{qt(!1),S("Sorry, this phone couldn't make the picture.")}},30))},ko=()=>{let a=xr.current;if(!a||!Mr||!kt.current||pe)return;let d=Math.max(200,a.clientWidth||Zt.w),L=Math.max(150,a.clientHeight||Zt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,B=Math.min(2,O/Math.max(d,L)),et=Math.round(d*B),rt=Math.round(L*B),pt=ht==="orbit"?ji({...kt.current},et,rt):Cl({...De.current},et,rt,Br.current),ft={legs:nt,lights:J,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:xt},mt=++Je.current,zt=_m(e,Dh(nt,J,xt));Ce.current={cam:pt,W:et,H:rt,opts:ft,dopts:{shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:B},extra:Dh(nt,J,xt)},ci(!0),S("");let Jt=()=>{Je.current===mt&&(ci(!1),S("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Je.current!==mt)return;let Bt;try{Bt=Qo(e,ft)}catch{Jt();return}setTimeout(()=>{if(Je.current===mt)try{let tt=document.createElement("canvas");tt.width=et,tt.height=rt;let gt=tt.getContext("2d");if(!gt){Jt();return}let wt={shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:J,level:$/100,scale:B},Ht=!1;if(Mi.current&&!Ue.current)try{let jt=Mi.current.capture(Bt,pt,wt,et,rt);gt.drawImage(jt,0,0,et,rt),ds(gt,Bt,pt,{...wt,glOverlay:!0,glKeep:!0}),Ht=!0,requestAnimationFrame(()=>yr.current&&yr.current())}catch{Ht=!1}Ht||ds(gt,Bt,pt,wt),window.__millcutPicGl=Ht,setTimeout(()=>{Je.current===mt&&tt.toBlob(jt=>{if(Je.current!==mt)return;if(!jt){Jt();return}let be=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";We(ie=>(ie&&URL.revokeObjectURL(ie.url),{url:URL.createObjectURL(jt),blob:jt,name:`millcut-render-${be}.png`,w:et,h:rt,hash:zt})),ci(!1)},"image/png")},0)}catch{Jt()}},20)},20))},yl=(0,Y.useRef)([]);yl.current=ze;let zo=()=>{yl.current.forEach(a=>URL.revokeObjectURL(a.url)),yl.current=[],Wn([]),ui(null)},px=()=>{Le&&(yl.current.forEach(a=>{a.url!==Le.url&&URL.revokeObjectURL(a.url)}),Wn([Le]),He(!0))},mx=a=>new Promise((b,d)=>{let L=Ce.current;if(!L){d(new Error("no render"));return}try{let k=a==="open"?xm(e):e,O=Qo(k,{...L.opts,openId:null,openFronts:[]}),B=document.createElement("canvas");B.width=L.W,B.height=L.H;let et=B.getContext("2d");if(!et){d(new Error("no canvas"));return}let rt=ds(et,O,L.cam,L.dopts)||[],pt=new Set;rt.forEach(mt=>{let zt=mt.tag&&mt.tag.unitId;zt&&!pt.has(zt)&&mt.pts.some(([Jt,Bt])=>Jt>=0&&Jt<=L.W&&Bt>=0&&Bt<=L.H)&&pt.add(zt)});let ft={};(O.appFaces||[]).forEach(mt=>{pt.has(mt.unitId)&&(ft[mt.kind]=(ft[mt.kind]||0)+1)}),B.toBlob(mt=>mt?b({blob:mt,inFrame:[...pt],drawn:ft}):d(new Error("blob")),"image/png")}catch(k){d(k)}}),_l=async a=>{let b=[];for(let d of a.images)try{b.push(d.dataUri?Am(d.dataUri):await(await fetch(d.url)).blob())}catch{}return b},Gf=async a=>{if(!Qt||Dn)return;En(""),on("");let b=Nl();if(!b){En(Sm);return}if(typeof navigator<"u"&&navigator.onLine===!1){En(wm);return}let d=Ce.current;if(!d||Nh(Qt.hash,e,d.extra)){En(vm);return}let L=xe,k=Ph(L).calls;if(a!==!0){let et=Mm(k);if(et){on(et);return}}ve(!0);let O=!!d.opts.lights,B=async(et,rt,pt)=>{let ft=await Em(et),mt=await Tm({job:e,image:ft,key:b,prompt:rt,n:pt});return mt.ok&&Ul()&&bm(1),mt};try{let et=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",rt=Jt=>/png/.test(Jt.type)?"png":"jpg",pt=[],ft={mode:L,prompts:[],drawn:[],named:[]},mt=async(Jt,Bt)=>{let tt=await mx(Jt),gt=Lh(e,{mode:Jt,lights:O,inFrame:tt.inFrame});return ft.prompts.push(gt),ft.drawn.push(tt.drawn),ft.named.push(ym(e,Jt,tt.inFrame).byKind),{cap:tt,prompt:gt,r:await B(tt.blob,gt,Bt)}};if(L==="closed"||L==="open"){let{r:Jt}=await mt(L);if(!Jt.ok){En(Jt.msg);return}pt=(await _l(Jt)).map(Bt=>({blob:Bt}))}else{let Jt=L==="compare"?1:void 0,[Bt,tt]=await Promise.all([mt("closed",Jt),mt("open",Jt)]),gt=[Bt.r,tt.r].find(Ht=>!Ht.ok),wt=null;if(L==="compare"){let Ht=await Cm(Bt.cap.blob,tt.cap.blob),jt=Lh(e,{mode:"side",lights:O,inFrame:Bt.cap.inFrame,inFrameOpen:tt.cap.inFrame});ft.prompts.push(jt);let be=await B(Ht,jt,1);if(be.ok){let ie=await _l(be);ie[0]&&(wt=await Im(ie[0]))}else if(!gt){En(be.msg);return}}if(gt&&!wt){En(gt.msg);return}if(!gt){let Ht=await _l(Bt.r),jt=await _l(tt.r);for(let be=0;be<Math.min(Ht.length,jt.length);be++)pt.push({blob:await Rm(Ht[be],jt[be]),label:L==="compare"?"Two renders joined":void 0})}wt&&pt.unshift({blob:wt,label:"One render, both halves"}),gt&&En("Only the one-render picture came back: "+gt.msg)}window.__millcutAiLast=ft;let zt=pt.map((Jt,Bt)=>({url:URL.createObjectURL(Jt.blob),blob:Jt.blob,label:Jt.label,name:`millcut-ai-render-${et}${L==="closed"?"":"-"+L}${pt.length>1?"-"+(Bt+1):""}.${rt(Jt.blob)}`}));if(!zt.length){En("Couldn't make the AI picture. Try again.");return}zo(),He(!1),Wn(zt),ui(zt[0])}catch{En("Couldn't make the AI picture. Try again.")}finally{ve(!1)}},gx=()=>{zo(),He(!1),En(""),on(""),ko()},xx=()=>{He(!1),zo(),ve(!1),En(""),Je.current++,ci(!1),We(a=>(a&&URL.revokeObjectURL(a.url),null))},vl=typeof navigator<"u"?navigator:{},VS=(()=>{if(!$t||!vl.canShare||typeof File>"u")return!1;try{return vl.canShare({files:[new File([$t.blob],$t.name,{type:"image/png"})]})}catch{return!1}})(),Wf=a=>{a&&dm(a.blob,a.name,"Kitchen design")},Xf=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Rh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[qf,Yf]=(0,Y.useState)(!1),[Ku,yx]=(0,Y.useState)(!0),[Qu,_x]=(0,Y.useState)(!1),vx=async()=>{if(!Qt)return;let a=[...Ku?Bh(e.finishes):[],...Qu?["Coating: "+Th(e.finishes,e.walls.flatMap(b=>b.units||[]))]:[]];try{let b=a.length?await Um(Qt.blob,a):Qt.blob,d=Qt.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:b}],Rh(d,b,b.type||"image/png"),Yf(!1)}catch{S("Sorry, this phone couldn't make the supplier picture.")}},GS=()=>Wf($t),WS=()=>Xf($t),Ai=!!Le&&!Be,bx=(()=>{let a=Le||Qt;if(Ai)return!1;if(a&&hm())return!0;if(!a||!vl.canShare||typeof File>"u")return!1;try{return vl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,Y.useEffect)(()=>{if(_t||ge!=="half"){cn&&Ge(!1);return}let a=document.getElementById("three-body"),b=()=>{let L=document.getElementById("three-body"),k=!!L&&L.scrollHeight-L.clientHeight-L.scrollTop>24;Ge(O=>O===k?O:k)};b();let d=setTimeout(b,300);return a&&a.addEventListener("scroll",b,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",b)}}),(0,Y.useEffect)(()=>{if(!Qt)return;let a=()=>{let d=document.getElementById("render-overlay"),L=document.getElementById("view3d-wrap");if(!d||!L)return;let k=L.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,B=document.getElementById("tab-bar"),et=B&&getComputedStyle(B).display!=="none"?B.getBoundingClientRect():null,rt=et&&et.top>O/2?Math.min(O,et.top):O,pt=Math.max(0,-k.top),ft=Math.round(Math.min(k.bottom,rt)-Math.max(0,k.top));ft>=200&&Math.round(k.height)-ft>1?(d.style.bottom="auto",d.style.top=pt+"px",d.style.height=ft+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let b=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(b),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[Qt,Le]),!vr||!Mr)return(0,w.jsx)("div",{style:{color:v.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let Mx={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},bn=44,[Sr,ju]=(0,Y.useState)(!1),[bl,$f]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{$f(!1)},[n,at]);let[th,Sx]=(0,Y.useState)(70);(0,Y.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),b=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,L=b&&d>b*.5?0:d;Math.abs(L-th)>1&&Sx(L)});let Ke=!_t&&!h&&Zt.w>=280,Un={width:52,height:52,borderRadius:26,border:"none",background:X?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:v.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Ml=(a,b,d)=>(0,w.jsx)("button",{type:"button","aria-label":d,style:{...Un,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:L=>{L.preventDefault(),Bo(a,!0)},onPointerUp:()=>Bo(a,!1),onPointerLeave:()=>Bo(a,!1),onPointerCancel:()=>Bo(a,!1),children:b}),XS=e.walls.some(a=>(a.units||[]).length>0),Zf={width:44,height:44,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},eh=a=>s({lights:!0,lightLevel:yn(Math.round(a),0,100)}),wx=(0,w.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,w.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:Zf,onClick:()=>eh($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,w.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>eh(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:Zf,onClick:()=>eh(Math.floor($/10)*10+10),children:"+"})]}),nh=typeof window<"u"&&window.innerHeight<700,cs=typeof window<"u"&&window.innerHeight<500,ih=()=>{c&&c(),zr.current=!0},Jf=(0,Y.useRef)(null),[Ho,Tx]=(0,Y.useState)(44),rh=(0,Y.useRef)(null),[Kf,Qf]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=rh.current;if(!a){Qf(!1);return}let b=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Qf(B=>B===O?B:O)};d();let L=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)};a.addEventListener("scroll",L,{passive:!0});let k=typeof ResizeObserver<"u"?new ResizeObserver(L):null;if(k){k.observe(a);for(let O of Array.from(a.children))k.observe(O)}return window.addEventListener("resize",L),()=>{cancelAnimationFrame(b),a.removeEventListener("scroll",L),k&&k.disconnect(),window.removeEventListener("resize",L)}}),(0,Y.useEffect)(()=>{if(!fn)return;let a=Jf.current;if(!a)return;let b=0,d=()=>{let k=Math.round(a.getBoundingClientRect().height);k>0&&Tx(O=>Math.abs(O-k)>1?k:O)};d();let L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)}):null;return L&&L.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(b),L&&L.disconnect(),window.removeEventListener("resize",d)}});let tn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:v.font.family},jf=e.walls.flatMap((a,b)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:b}))).map((a,b)=>({...a,n:b+1})),sh=(a,b)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(L=>L.id===a?{...L,...b}:L)}))}),tp=(a,b)=>s({finishes:{...e.finishes||tr,[a]:b}}),[oh,ep]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(_t){ep(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),B=O&&O.parentElement;if(!B)return;let et=B.getBoundingClientRect().top,rt=0;for(let ft of["tab-tip","top-bar"]){let mt=document.getElementById(ft);if(!mt)continue;let zt=mt.getBoundingClientRect();zt.height>0&&zt.bottom>et&&zt.top<et+120&&(rt=Math.max(rt,zt.bottom))}let pt=Math.max(0,Math.round(rt-et));ep(ft=>Math.abs(ft-pt)>1?pt:ft)};a();let b=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,k=document.getElementById("tab-tip");return L&&k&&L.observe(k),()=>{cancelAnimationFrame(d),clearTimeout(b),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),L&&L.disconnect()}});let us={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:600,fontFamily:v.font.family,cursor:"pointer"},en=a=>({...us,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${v.text.accent}`:"2px solid transparent",background:a?v.fill.accentSubtle:v.fill.secondary}),wr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},ah=_t&&!h&&ht==="orbit",Ex=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),fn=ah&&(Zt.h>=480||Ex),Tr=fn&&Zt.w>0&&Zt.w<760&&Zt.h<480,Vr=!_t&&!h&&!at&&Ke&&typeof window<"u"&&window.innerHeight>=window.innerWidth;Z.current=fn&&!Tr?10+Ho+12:0,Zp(fn?Tr?56:62:0),Tr&&!ei&&(Ln.current=14),(0,Y.useEffect)(()=>{let a=kt.current,b=Zn.current;if(!a||!b||a.dist!==b.dist||a.yaw!==b.yaw||a.elev!==b.elev)return;let d=Ee.current;if(!d)return;ks(Z.current);let L=Bs(d,ce.current,Ae.current.w,il(Ae.current.w,Ae.current.h));kt.current=L,Zn.current={...L},Jn()},[fn,Ho]);let Vo=(a,b,d)=>{let L=_t?Qn===a:Sn===a||a==="lights"&&Sn==="view";return(0,w.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":b,"data-active":L?"1":"0",style:{display:_t||L?"block":"none",marginTop:!_t&&a==="lights"?12:void 0,borderBottom:_t?`1px solid ${v.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,w.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":L,onClick:()=>hn(k=>k===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:v.text.primary,fontSize:15.5,fontWeight:700,fontFamily:v.font.family,textAlign:"left"},children:[(0,w.jsx)("span",{children:b}),(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:v.text.secondary},children:L?"\u25BE":"\u25B8"})]}):a==="lights"?(0,w.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:v.text.primary},children:b}):null,!_t||L?(0,w.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},np=(0,w.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[Vo("colours","Colours",(0,w.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[sm.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:b})=>[a==="floor"?(0,w.jsx)(um,{finishes:e.finishes,onPick:d=>tp(a,d)},a):(0,w.jsx)(Dm,{surface:a,label:b,finishes:e.finishes,wrap:!0,onPick:d=>tp(a,d)},a),a==="fronts"||a==="ends"?(0,w.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,w.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:rm(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||tr,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:im.map(d=>(0,w.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),am.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Eh(e)===d,onClick:()=>s({wtBoard:d}),style:en(Eh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),pp.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":ph(e)===d,onClick:()=>s({wtT:d}),style:en(ph(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,w.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,w.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:en((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),jf.length?(0,w.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,w.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),jf.map(({o:a,wi:b,n:d})=>{let L=Rp(a);return(0,w.jsxs)("div",{"data-door":a.id,"data-door-col":L.col,"data-grain":L.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,w.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",Zo(b),": ",(yh.find(k=>k.v===L.col)||{label:"Your colour"}).label]}),(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Ll(yh,k=>k.label).map(k=>(0,w.jsx)("button",{type:"button","data-leaf-pick":k.v,"aria-pressed":L.col===k.v,"aria-label":k.label+" door",title:k.label,onClick:()=>sh(a.id,{leafCol:k.v}),style:{width:44,height:44,borderRadius:10,background:k.hex,cursor:"pointer",border:L.col===k.v?"3px solid "+v.text.accent:"1px solid "+v.border.strong,padding:0}},k.v)),(0,w.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,w.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:L.hex,onChange:k=>sh(a.id,{leafCol:k.target.value}),style:{width:44,height:44,padding:2}})]}),(0,w.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":L.grain,onClick:()=>sh(a.id,{grain:L.grain?void 0:!0}),style:en(L.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),Vo("view","View",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,w.jsx)(Ah,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ht,onChange:a=>fx(a)}),(0,w.jsx)(Vs,{label:"Reset view",onClick:hl}),(0,w.jsx)(Gs,{label:"Show inside",value:Mt,onChange:At}),ei?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Vs,{label:"Open wardrobe",onClick:Ps}),(0,w.jsx)(Vs,{label:"Close wardrobe",onClick:Xu}),(0,w.jsx)(Gs,{id:"ward-elev-toggle",label:"Inside elevation",value:fi,onChange:as})]}):null,(0,w.jsx)(Gs,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:xt,onChange:Lt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,w.jsx)(Gs,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,w.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600,color:v.text.primary},children:"Base"}),(0,w.jsx)(Ah,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:nt?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,w.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),nt?(0,w.jsx)(Vs,{label:"Look under",onClick:rx}):null,(0,w.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,w.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,w.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6"}),(0,w.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:v.text.secondary,opacity:".5"})]}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,color:v.text.primary},children:"Shadows"}),(0,w.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Nt===0,onClick:()=>st(0),style:en(Nt===0),children:"Off"}),(0,w.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Nt===Os,onClick:()=>st(Os),style:en(Nt===Os),children:"Soft"}),(0,w.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Nt,"aria-label":"Shadow strength","aria-valuetext":Nt+"%",onChange:a=>st(+a.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:v.text.secondary,minWidth:36},children:[Nt,"%"]})]}),m?(0,w.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":ot,title:"Wireframe: show edges only",onClick:()=>Tt(!ot),style:en(ot),children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),Vo("people","People",(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,w.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,w.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,w.jsx)(Gs,{label:"People for scale",value:Ot.on,onChange:a=>It(a)})}),(0,w.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:El.map(a=>{let b=Ot.figs.filter(d=>d.type===a.type).length;return(0,w.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":b,"aria-label":"Add a "+a.label.toLowerCase()+" ("+b+" now)",disabled:Ot.figs.length>=_h,style:{...us,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ee.current,L=d?Rl(d,Ot.figs,e.ceiling):{x:0,y:0},k={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(L.x),y:Math.round(L.y),h:a.h};Wt({on:!0,figs:[...Ot.figs,k]})},children:["+ ",a.label,b?(0,w.jsxs)("span",{style:{fontWeight:700,color:v.text.accent},children:[" \xB7 ",b]}):null]},a.type)})}),Ot.figs.length?(0,w.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:Ot.figs.map(a=>(0,w.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Al(a,Ot.figs)}),(0,w.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Al(a,Ot.figs)+" height in mm",defaultValue:String(a.h),onFocus:b=>b.target.select(),onBlur:b=>{let d=Math.round(Number(b.target.value));isFinite(d)&&d>=Pp&&d<=Lp?Wt({...Ot,figs:Ot.figs.map(L=>L.id===a.id?{...L,h:d}:L)}):b.target.value=String(a.h)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,w.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"mm"}),(0,w.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Al(a,Ot.figs),style:us,onClick:()=>{let b=Ot.figs.filter(d=>d.id!==a.id);Wt({...Ot,figs:b,on:b.length?Ot.on:!1})},children:"Delete"})]},a.id))}):null,(0,w.jsxs)("details",{id:"people-src",children:[(0,w.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:v.text.secondary},children:"Where the starting sizes come from"}),(0,w.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:v.text.secondary},children:El.map(a=>(0,w.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),Vo("lights","Lights",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[ah?null:(0,w.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":J,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:en(J),children:[(0,w.jsx)(G0,{on:J,color:v.text.primary})," ",J?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),wx,(0,w.jsxs)("div",{style:{width:"100%"},children:[(0,w.jsx)(Dl,{id:"lp-main",label:"Room lights",on:J,onChange:()=>te.current("main")}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)(fm,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:bp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+v.border.default,background:"transparent",color:v.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),Vo("picture","Picture",(0,w.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[ah?(0,w.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,w.jsx)(Vs,{id:"make-picture-btn",label:pe?"Making picture\u2026":"Make picture",variant:"primary",disabled:pe,onClick:ko}),(0,w.jsxs)("div",{style:{fontSize:14,color:v.text.secondary},children:["Draws this view as a finished picture you can save or share",m?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),Ax=(0,w.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-ctl",onClick:()=>W(!M),style:{...en(M),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:v.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),M?"Hide controls":"Controls"]}),Rx=()=>xr.current,ip=()=>{let a=kt.current,b=Ee.current;if(!a||!b)return;let d=Rx(),L=d&&d.clientWidth||800,k=d&&d.clientHeight||600;for(let O=0;O<10;O++){if(!Yp(b,ji(a,L,k).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(gf,Math.max(a.elev,.3))}},Cx=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){_n.current=null;return}let b=performance.now();_n.current={y:a.clientY,h:rl,cur:rl,vy:0,lastY:a.clientY,lastT:b,moved:!1,from:ge}},Ix=a=>{let b=_n.current;if(!b)return;let d=a.clientY-b.y;if(!b.moved){if(Math.abs(d)<8)return;b.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let L=performance.now();b.vy=(a.clientY-b.lastY)/Math.max(1,L-b.lastT),b.lastY=a.clientY,b.lastT=L,b.cur=yn(b.h-d,Io,zu),oe(b.cur)},rp=(a,b)=>{let d=_n.current;if(_n.current=null,!d||!d.moved)return;Re.current=!0,setTimeout(()=>{Re.current=!1},0);let L;!b&&d.vy>.5?L="peek":!b&&d.vy<-.5?L=d.from==="peek"?"half":"full":L=[["peek",Io],["half",_f],["full",zu]].reduce((O,B)=>Math.abs(B[1]-d.cur)<Math.abs(O[1]-d.cur)?B:O)[0],de(L),oe(null)},Px=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Sl=a=>a==="lights"||a==="picture",Go=Xe&&(ge!=="peek"||!!x),Ns=!_t&&!h?(0,w.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":M||Go?"1":"0","data-snap":ge,"data-phone-sheet":Go?"1":"0",style:Xe&&(Go||!ti)?{position:"fixed",inset:0,display:Go?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:v.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:v.font.family,color:v.text.primary}:ti?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Po?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:16,border:"1px solid "+v.border.default,overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:wf,height:Kt!==null?Kt:rl,display:Po?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Kt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",onPointerDown:Cx,onPointerMove:Ix,onPointerUp:a=>rp(a),onPointerCancel:a=>rp(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,w.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-body","aria-label":M?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Re.current||de(ge==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,w.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,w.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:Zt.w<353||Xe?"wrap":void 0},children:[Px.map(([a,b])=>(0,w.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Sl(a),"aria-hidden":Sl(a)?"true":void 0,tabIndex:Sl(a)?-1:void 0,"aria-pressed":ge!=="peek"&&Sn===a,onClick:()=>{Re.current||(Oe(a),ge==="peek"&&de("half"))},style:{...en(ge!=="peek"&&Sn===a),...Sl(a)?{display:"none"}:{},flex:Zt.w<353||Xe?"1 1 22%":"1 1 0",minWidth:Xe?64:Zt.w<353?44:0,minHeight:44,justifyContent:"center",padding:Xe?"0 8px":"0 2px",fontSize:Zt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+v.border.default},children:b},a)),(0,w.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Re.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...en(!1),flex:Zt.w<353||Xe?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:Zt.w<420?13:15,border:"1px solid "+v.border.default},children:"+ Add"}),ge!=="peek"||Xe?(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Re.current||de("peek")},style:{...en(!1),flex:Xe?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Xe?56:44,justifyContent:"center",padding:0,fontSize:Xe?18:20,fontWeight:700},children:Xe?"Done":"\xD7"}):null]})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:ge==="half"&&cn&&Kt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:ge==="peek"&&Kt===null&&!ti?"none":"block"},children:np}),ge==="half"&&cn&&Kt===null?(0,w.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+v.border.default,background:v.bg.base},children:(0,w.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Re.current||de("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,Wo=Math.max(As,Math.floor((Et.w||1200)*.5)),Gr=yn(Vn,As,Wo),Us=a=>{let b=Math.round(yn(a,As,Wo));Gn(b),Qe("millcut-3d-panel-w",String(b))},Lx=a=>{let b=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Us(Gr+b)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Us(Gr-b)):a.key==="Home"?(a.preventDefault(),Us(As)):a.key==="End"?(a.preventDefault(),Us(Wo)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),W(!1))},Dx=_t&&!h?(0,w.jsxs)(w.Fragment,{children:[wn?(0,w.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":As,"aria-valuemax":Wo,"aria-valuenow":Math.round(Gr),onKeyDown:Lx,onPointerDown:a=>{Pe.current={x:a.clientX,w:Gr,cur:Gr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let b=Pe.current;b&&(b.cur=yn(b.w-(a.clientX-b.x),As,Wo),Gn(b.cur))},onPointerUp:()=>{let a=Pe.current;Pe.current=null,a&&Us(a.cur)},onPointerCancel:()=>{let a=Pe.current;Pe.current=null,a&&Us(a.cur)},onDoubleClick:()=>W(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:v.border.strong}})]}):(0,w.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>W(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,w.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":wn?"1":"0","data-width":Math.round(Gr),style:{display:wn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Gr)}px`,width:Math.round(Gr),minWidth:0,boxSizing:"border-box",background:v.bg.base,border:`1px solid ${v.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${v.border.default}`},children:[(0,w.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,w.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,b])=>(0,w.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!ee.current.on&&It(!0),hn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...us,minHeight:44,padding:"0 8px",fontSize:14},children:b},a))}),(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>W(!1),style:{...us,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:np})]})]}):null,pi=vi&&n&&Mr?Mr.units.get(n):null,Nx=a=>{Cs(!0),window.setTimeout(()=>{let b=document.getElementById("unit-panel-3d");if(!b)return;let d=[...b.querySelectorAll("label")].find(et=>a.test((et.textContent||"").trim())&&et.querySelector("input, select, button")),L=d?d.querySelector("input, select, button"):null,k=L||[...b.querySelectorAll("div, span")].find(et=>et.children.length===0&&a.test((et.textContent||"").trim()));if(!k)return;if(k.scrollIntoView({block:"center",behavior:"smooth"}),L)try{L.focus({preventScroll:!0}),L.select&&L.select()}catch{}let O=L&&L.closest("label")||k,B=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+v.text.accent,window.setTimeout(()=>{O.style.boxShadow=B},1200)},60)},Fs=(a,b,d,L)=>(0,w.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>Nx(L),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,cursor:"pointer",textAlign:"left"},children:[(0,w.jsx)("span",{style:{fontSize:12,color:v.text.secondary,lineHeight:"14px"},children:b}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),Ux=vi?(0,w.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":Fr?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary,animation:"side-in .18s ease-out"},children:[(0,w.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+v.border.default},children:[(0,w.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:pi?"Unit "+na(e,pi.u.id)+" \xB7 "+Pl(pi.u):"Unit"}),(0,w.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":Fr,onClick:()=>Cs(!Fr),style:{...us,fontSize:14},children:Fr?"Fewer options":"All options"}),(0,w.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>ul(),style:{...us,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),pi?(()=>{let a=ps(pi.u,e.ceiling),b=(pi.u.fittings||[]).length+em(pi.u,e.ceiling);return(0,w.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+v.border.default},children:[Fs("width","Width",Math.round(pi.u.width)+" mm",/^Width/),Fs("height","Height",Math.round(a.height)+" mm",/^Height/),Fs("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),mh(pi.u.kind)&&!gh(pi.u)?null:(0,w.jsxs)(w.Fragment,{children:[Fs("style","Door style",xp(mp(e,pi.u)),/Door style|Doors and drawers/),Fs("handle","Handle",yp(gp(e,pi.u)),/Handle|Doors and drawers/)]}),Fs("extras","Extras",b?b+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,Xo=!!(U&&n&&!F&&ht==="orbit"&&U.ok(n)),qo=_t&&!h&&ht==="orbit",lh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,ch={width:lh,height:lh,minWidth:lh,opacity:.9},sp=(0,w.jsxs)("div",{id:"zoom-extra-3d","data-cover":oh,style:Vr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+oh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,w.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Turn lights off":"Turn lights on",title:J?"Turn lights off":"Turn lights on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:"auto",minWidth:bn,height:bn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,w.jsx)("span",{children:J?"Turn lights off":"Turn lights on"})]}),(0,w.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:pe,onClick:ko,style:{...Un,width:"auto",minWidth:bn,height:bn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[pe?"\u2026":"\u{1F4F7}",(0,w.jsx)("span",{children:"Picture"})]})]}),op=(0,w.jsxs)("div",{id:"zoom-stack-3d","data-slim":Ke?"1":"0","data-edge":qo?"1":void 0,style:Vr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:qo?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Ke?6:10,bottom:(Ke?6:10)+(sn?hi+(at?0:gr):Tn&&!Xi&&!vn?(qn?qn+14:66)+Xn:Xn),display:"flex",flexDirection:Ke&&!h?"column":h||Ke||!_t?"row":"column",flexWrap:Ke&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Ke&&!h?Math.max(96,Zt.h-58-((Ke?6:10)+(sn?hi+(at?0:gr):Tn&&!Xi&&!vn?(qn?qn+14:66)+Xn:Xn))):void 0,gap:Ke||!_t?3:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:qo?{...Un,...ch,fontSize:19}:Ke?{...Un,width:bn,height:bn,fontSize:bn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=kt.current;a&&Ti({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,w.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:qo?{...Un,...ch,fontSize:19}:Ke?{...Un,width:bn,height:bn,fontSize:bn<44?16:19,opacity:.9}:Un,onClick:()=>{let a=kt.current;a&&Ti({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,w.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:qo?{...Un,...ch,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Ke?{...Un,width:bn,height:bn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Un,fontSize:13,fontWeight:700},onClick:hl,children:"Reset"}),!_t&&!h&&(n||H)?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Un,width:bn,height:bn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary},children:"\u{1F4A1}"}),(0,w.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:pe,onClick:ko,style:{...Un,width:bn,height:bn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:pe?"\u2026":"\u{1F4F7}"})]}):null]}),ap=ht==="orbit"&&!h&&!(H&&!_t)?(0,w.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Vr?{display:sn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:fn?{position:"absolute",left:10,bottom:10+(Tn&&!vn?qn?qn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Ke?{position:"absolute",left:6,bottom:6+(sn?hi+(at?0:gr):Tn&&!Xi&&!vn?(qn?qn+14:66)+Xn:Xn),display:sn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(sn?hi+(at?0:gr):Tn&&!Xi&&!vn?(qn?qn+14:66)+Xn:Xn)+56,display:sn&&Zt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Tr?(0,w.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Sr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>ju(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Sr?v.fill.primary:v.bg.base,color:Sr?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:["Views ",Sr?"\u25B4":"\u25BE"]}):null,Ke&&!h?(0,w.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Sr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>ju(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Sr?v.fill.primary:v.bg.base,color:Sr?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",order:2},children:["Views ",Sr?"\u25B4":"\u25BE"]}):null,!Ke&&!Tr||h||Sr?(0,w.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,b])=>(0,w.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Ao===a,onClick:d=>{ix(a),ju(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${b.toLowerCase()}`,style:{minWidth:bn,height:bn,padding:Ke?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ke?.95:1,background:Ao===a?v.fill.primary:v.bg.base,color:Ao===a?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:b},a))}):null]}):null,lp=ei&&!h&&(!fn||at),uh=at&&!h,Yo=uh&&vn,cp=(0,w.jsxs)("div",{id:"unit-pop",ref:Tf,"data-docked":vn?"1":void 0,"data-collapsed":Yo&&!bl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,th+16),bottom:10+Xn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:v.bg.base,border:`1px solid ${v.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:v.font.family,...vn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:Yo?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Xi?{left:"auto",right:Math.max(56,th+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[Yo?(0,w.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,w.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:v.fill.secondary,fontSize:13.5,fontWeight:600,color:v.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:un||"Selected unit"}),(0,w.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":bl,onClick:()=>$f(a=>!a),style:{...tn,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:bl?"Hide \u25BE":"Options \u25B4"}),(0,w.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...tn,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>ul(),children:"\xD7"})]}):vn&&(un||Xo)?(0,w.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[un?(0,w.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:v.fill.secondary,fontSize:14,fontWeight:600,color:v.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:un}):null,Xo?(0,w.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!Yo||bl?(0,w.jsxs)(w.Fragment,{children:[!_t||Zt.h<500?(0,w.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>Of(),style:{...tn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ei?"room":"kitchen"]}):null,p&&n?(0,w.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&If(n)&&Pf(n),p(n)},style:{...tn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ei&&!lp?(0,w.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ps,children:"Open wardrobe"}):null,ei&&!lp?(0,w.jsx)("button",{type:"button",id:"change-inside-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:ol,children:"Change the inside"}):null,uh?null:(0,w.jsx)("button",{type:"button",id:"open-all-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:ih,children:"Open all"}),uh?null:(0,w.jsx)("button",{type:"button",id:"close-all-btn",style:{...tn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,w.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...tn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Wi(!1),g&&g()},children:"Edit"}),Yo?null:(0,w.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...tn,position:Xi||vn?vn?"absolute":"static":"absolute",top:4,right:4,width:Xi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>ul(),children:"\xD7"}),A?(0,w.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:A}):null]}):null]}),Fx=(0,w.jsxs)("div",{ref:Lo,id:at?"view3d-wrap-full":"view3d-wrap","data-port-h":ti?Co:void 0,style:ti?{position:"relative",flex:"0 0 auto",height:Co,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:at?"60%":0,width:"100%",overflow:"hidden"},children:[(0,w.jsx)("canvas",{ref:Vu,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:at?0:12,pointerEvents:"none"}}),(0,w.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:xr,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:at?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:ox,onPointerMove:ax,onPointerUp:Vf,onPointerCancel:Vf,onKeyDown:a=>xl(a,!0),onKeyUp:a=>xl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,w.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),H?(()=>{let a=e.walls.flatMap(ft=>ft.units||[]).find(ft=>ft.id===H.id);if(!a)return null;let b=mh(a.kind)&&!gh(a),d=Math.max(160,Math.min(280,Zt.w-16)),L=Math.max(8,Math.min(Zt.w-d-8,H.x+8)),k=Math.max(120,Zt.h-16),O=Math.max(8,Math.min(Zt.h-8-Math.min(k,b?220:400),H.y+8)),B=Math.max(100,Zt.h-O-8),et=(ft,mt)=>{let zt=0,Jt=[];G(tt=>{let gt=vp(tt,H.id,ft,mt);return zt=gt.n,Jt=gt.kept,gt.job});let Bt=()=>Jt.length?" Kept its own "+(ft==="handle"?"handle":"style")+": "+Jt.map(tt=>"unit "+na(e,tt)).join(", ")+".":"";setTimeout(()=>q({...H,done:(ft==="handle"?"Handles":ft==="height"?"Handle height":"Door style")+" copied to "+(mt==="all"?"every unit":mt+" units")+" ("+zt+")."+Bt()+" Undo puts it back."}),0)},rt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:14,cursor:"pointer"},pt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,w.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:ft=>ft.stopPropagation(),"data-app":b?"1":void 0,style:{position:"absolute",left:L,top:O,width:d,maxHeight:B,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,w.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",na(e,a.id)," \xB7 ",Pl(a)]}),(0,w.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>q(null),style:{...rt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),P?P(a.id):null,H.done&&H.done!=="remove?"?(0,w.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:v.text.secondary},children:H.done}):null,b?(0,w.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{q(null);let ft=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(ft,a.id)},style:rt,children:"Colour, type or size\u2026"}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(H.done!=="remove?"){q({...H,done:"remove?"});return}let ft=a.id;q(null),G(mt=>({...mt,walls:mt.walls.map(zt=>({...zt,units:(zt.units||[]).filter(Jt=>Jt.id!==ft)}))}))},style:{...rt,color:v.text.danger||v.text.primary},children:H.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(b?[]:["handle","height","door"]).map(ft=>(0,w.jsxs)("div",{children:[(0,w.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:ft==="handle"?"Use this handle on":ft==="height"?"Use this handle height on":"Use this door style on"}),(0,w.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:pt.map(([mt,zt])=>(0,w.jsx)("button",{type:"button",role:"menuitem","data-what":ft,"data-group":mt,onClick:()=>et(ft,mt),style:rt,children:zt},mt))})]},ft)),b?null:(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{q(null);let ft=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(ft,a.id)},style:rt,children:"Change just this unit\u2026"})]})})():null,!at&&!h?(0,w.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Vt(!0),style:{position:"absolute",top:_t?8:10+oh,right:Xe?92:10,minWidth:44,height:Xe?36:44,padding:_t?"0 12px":Xe?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,w.jsx)(pm,{color:v.text.primary}),(0,w.jsx)("span",{style:Xe?{fontSize:12}:void 0,children:"Full view"})]}):null,un&&!Sf&&!vn?(0,w.jsx)("div",{id:"focus-label",style:{position:"absolute",left:ss&&Ke&&!h?116:10,top:fn?10+Ho+8:_t&&!h&&ht==="orbit"||Ke&&!h?62:10,right:fn&&Xo?"auto":ss&&!(Ke&&!h)?at?122:176:at?10:58,maxWidth:fn&&Xo?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:v.font.family,background:X?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:v.text.primary,pointerEvents:"none"},children:un}):null,ss?(0,w.jsx)("button",{type:"button",id:"back-btn",onClick:Of,style:{...Un,position:"absolute",...Ke&&!h?{left:10}:{right:at?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ti?null:Ns,pe&&!Qt?(0,w.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:v.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,Qt?(0,w.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:at?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,w.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,w.jsx)("img",{id:"render-img",src:(Le||Qt).url,"data-ai":Le?"1":void 0,alt:Le?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":Qt.w,"data-h":Qt.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Dn?(0,w.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,w.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:v.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Ai&&ze.length>1?(0,w.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:ze.map((a,b)=>(0,w.jsx)("button",{type:"button",id:`ai-pick-${b+1}`,role:"radio","aria-checked":!!Le&&Le.url===a.url,"aria-label":`Picture ${b+1} of ${ze.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>ui(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Le&&Le.url===a.url?`3px solid ${An.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,w.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Ai?(0,w.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Le&&Le.label?(0,w.jsxs)("b",{id:"ai-pick-label",children:[Le.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",ze.length>1?` Pick the best of the ${ze.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,m&&!Ai&&!Dn&&nh?(0,w.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,w.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,w.jsx)("select",{id:"ai-mode-select",value:xe,onChange:a=>{mn(a.target.value),on("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:Ih.map(a=>(0,w.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,w.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[xe==="side"?"about 50p":xe==="compare"?"about 20p":"about 25p",Ul()?" \xB7 "+Fh()+"/"+Uh+" used":""]})]}):null,m&&!Ai&&!Dn&&!nh?(0,w.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,w.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),Ih.map(a=>(0,w.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":xe===a.id,onClick:()=>{mn(a.id),on("")},style:{...tn,minHeight:cs?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:xe===a.id?`3px solid ${An.copperBtn}`:"1px solid #9a948c",background:xe===a.id?"#fff":"#3a3836",color:xe===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,w.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,m&&!Ai&&!Dn&&!nh?(0,w.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[xe==="closed"||xe==="open"?(0,w.jsxs)(w.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",gm]}):xe==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",xe==="open"?" "+Ph("open").note:"",Ul()?` Test renders used: ${Fh()} of ${Uh}.`:""]}):null,Xt?(0,w.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsx)("span",{style:{flex:"1 1 220px"},children:Xt}),(0,w.jsx)("button",{type:"button",id:"ai-cap-go",style:{...tn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:()=>Gf(!0),children:"Carry on"}),(0,w.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...tn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>on(""),children:"Cancel"})]}):null,Qt&&Ce.current&&Nh(Qt.hash,e,Ce.current.extra)&&!Dn?(0,w.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsxs)("span",{style:{flex:"1 1 220px"},children:[Le?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,w.jsx)("button",{type:"button",id:"ai-rerender",style:{...tn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:gx,children:"Re-render"})]}):null,jn?(0,w.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:jn}):null,(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Ai?null:(0,w.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...tn,flex:"1 1 100%",minHeight:cs?56:60,fontSize:20,fontWeight:800,border:"none",background:An.copperBtn,color:"#fff"},onClick:()=>Xf(Le||Qt),children:["\u2B07 ",Ch(Le?"Save picture":"Download picture","Save / share picture")]}),Ai?(0,w.jsx)("button",{type:"button",id:"ai-keep",style:{...tn,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:px,children:"\u2713 Keep this picture"}):null,Ai?(0,w.jsx)("button",{type:"button",id:"ai-discard",style:{...tn,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{zo(),He(!1),En("")},children:ze.length>1?"Discard all":"Discard"}):null,m?(0,w.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Dn,style:{...tn,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,...Le?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:An.copperBtn,color:"#fff"}},onClick:()=>Gf(!1),children:Le?"Try again":Nl()?"Photo render":"Photo render (needs your own key)"}):null,m&&!Le&&!Dn&&!Nl()?(0,w.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Le&&!Ai?(0,w.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...tn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{zo(),He(!1),En("")},children:"Plain render"}):null,bx?(0,w.jsx)("button",{type:"button",id:"render-share",style:{...tn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Wf(Le||Qt),children:"Share"}):null,m&&!Ai&&!Le?(0,w.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":qf,"aria-describedby":"export-supplier-why",style:{...tn,flex:"1 1 auto",minHeight:cs?44:52,border:"2px solid "+An.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Yf(a=>!a),children:["Export for supplier",(0,w.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,m&&qf&&!Le?(0,w.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,w.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,w.jsx)(Dl,{id:"sup-brand-switch",label:"Show worktop brand",on:Ku,onChange:yx,hint:Ku?Bh(e.finishes)[0]:void 0}),(0,w.jsx)(Dl,{id:"sup-coat-switch",label:"Show door coating",on:Qu,onChange:_x,hint:Qu?Th(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,w.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,w.jsx)("input",{id:"sup-brand",defaultValue:Fl(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||tr,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,w.jsx)("input",{id:"sup-range",defaultValue:Fl(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||tr,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,w.jsxs)("button",{type:"button",id:"sup-export-go",style:{...tn,minHeight:52,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:vx,children:["\u2B07 ",Ch("Download supplier picture","Save / share supplier picture")]})]}):null,(0,w.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...tn,flex:"1 1 auto",minHeight:cs?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:xx,children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,Xo&&!vn?(0,w.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:fn?10+Ho+8:_t&&!h&&ht==="orbit"&&un?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:v.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,F?(0,w.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:fn?10+Ho+8+(un?48:0):_t&&!h&&ht==="orbit"&&un?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:F.includes("\u26A0")?"#c0392b":v.fill.primary,color:v.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:v.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:F}):null,Tn?vn?vf?(0,xf.createPortal)(cp,vf):null:cp:null,sn?(0,w.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":Zt.h<320?"1":"0","data-size":Xe?"full":_i?"big":"peek",style:Xe?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:v.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:at?0:gr,height:hi,display:"flex",flexDirection:"column",zIndex:6,background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:v.font.family,color:v.text.primary},children:[(0,w.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,w.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,w.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":_i?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Rs.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let b=Rs.current;if(Rs.current=null,b===null)return;let d=a.clientY-b;d<-20?Wi(!0):d>20?Wi(!1):Wi(!_i)},children:(0,w.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,w.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":_i,onClick:()=>{if(Xe){f&&f();return}Wi(!_i)},style:{flex:"0 0 auto",minHeight:Xe?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:Xe?"Done":_i?"Smaller":"Expand"})]}),(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:at?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,_t&&!h&&ht==="orbit"?(0,w.jsxs)(w.Fragment,{children:[fn?(0,w.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Tr?(0,w.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,w.jsxs)("div",{id:"pin-top-3d",ref:Jf,"data-compact":Tr?"1":void 0,style:fn?{position:"absolute",left:10,top:10,...Tr?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:ss?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-actions-3d",ref:rh,className:"pin-scroll-3d",style:fn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Kf?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:fn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:pe,onClick:ko,style:{...en(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:pe?"Making picture\u2026":"Make picture"}),(0,w.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...en(J),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,w.jsx)(G0,{on:J,color:v.text.primary})," ",J?"Turn lights off":"Turn lights on"]})]}),fn?(0,w.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:fn?"nowrap":"wrap",flex:"0 0 auto",gap:4,pointerEvents:"auto"},children:[ei?(0,w.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":K0(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Ps,style:{...en(!1),...wr},children:"Open wardrobe"}):null,ei?(0,w.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:ol,style:{...en(!1),...wr},children:"Change the inside"}):null,(0,w.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:ih,style:{...en(!1),...wr},children:"Open doors"}),ei?(0,w.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":fi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>as(!fi),style:{...en(fi),...wr},children:"Inside elevation"}):null,(0,w.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...en(!1),...wr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,w.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...en(!!i),...wr},children:"Sizes"}):null,(0,w.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>At(!Mt),style:{...en(Mt),...wr},children:"Inside"}),(0,w.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":Ot.on,title:"People for scale",onClick:()=>It(!Ot.on),style:{...en(Ot.on),...wr},children:"People"}),(0,w.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:hl,style:{...en(!1),...wr},children:"Reset view"})]}):null]}),fn&&Kf?(0,w.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=rh.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Tr?38:44,width:34,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Vr?null:ap,ht==="orbit"?(0,w.jsxs)(w.Fragment,{children:[Vr?null:op,!_t&&!h&&!Vr&&V&&!n&&!H&&!(Zt.w>0&&Zt.w<300)?(0,w.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Ke?84:10,bottom:(Ke?6:10)+(sn?hi+(at?0:gr):Tn&&!Xi&&!vn?(qn?qn+14:66)+Xn:Xn),zIndex:5},children:V}):null,!Vr&&!_t&&!h&&!n&&!H&&!M?sp:null]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Ds==="small"?"Map. Tap to enlarge":Ds==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:ex,style:Ds==="off"?{...Un,position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:Ds==="small"?Math.min(100,Zt.w*.28):150,height:Ds==="small"?Math.min(80,Zt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Ds==="off"?"\u{1F5FA}":""}),(0,w.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(sn?hi+(at?0:gr):Xn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Ml("left","\u25C0","Turn left"),Ml("fwd","\u25B2","Walk forward"),Ml("back","\u25BC","Walk back"),Ml("right","\u25B6","Turn right")]})]})]}),wl=!_t&&!h&&m?(0,w.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,w.jsx)(Pm,{id:"phone-price-job",compact:!0})}):null,Ox=!at&&(!_t||T)?(0,w.jsxs)("div",{id:"three-top","data-phone-price":wl?"1":void 0,style:{...Mx,margin:"0 0 6px",flex:"0 0 auto"},children:[wl?(0,w.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,T,wl]}):null,up=(0,w.jsxs)("div",{id:"view3d-layout",ref:I,style:h?{display:"flex",width:"100%",height:"100%"}:at?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Xe?"calc(100dvh - 140px)":Et.h||520},children:[(0,w.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:Ox,Fx,Vr&&ht==="orbit"&&!(H&&!_t)?(0,w.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,w.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:ap}),V&&!n&&!H?(0,w.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:V}):null,(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:op}),!n&&!H&&!M?(0,w.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":Yt,onClick:()=>Dt(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:Yt?v.fill.primary:v.bg.base,color:Yt?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",Yt?"\u25B4":"\u25BE"]}):null]}),Yt&&!n&&!H&&!M?(0,w.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[sp,(0,w.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Dt(!1),Vt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ei&&!h&&!fn&&!at?(0,w.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,w.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Ps,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:ol,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,w.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Xu,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":fi,onClick:()=>as(!fi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:fi?v.fill.accentSubtle:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ti&&Ns?(0,w.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Xe&&Go&&typeof document<"u"?(0,xf.createPortal)(Ns,document.body):Ns}):null,Xe&&!h&&!at?(0,w.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Oe("colours"),de("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Xe&&!ti&&Ns?Ns:null,at&&!h?(0,w.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+v.border.weak,background:v.bg.base,boxSizing:"border-box",width:"100%"},children:ei?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"full-ward-open",onClick:Ps,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,w.jsx)("button",{type:"button",id:"full-ward-close",onClick:Xu,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,w.jsx)("button",{type:"button",id:"full-ward-inside",onClick:ol,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,w.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":fi,onClick:()=>as(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:fi?v.fill.primary:v.fill.secondary,color:fi?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"full-open-all",onClick:ih,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,w.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,w.jsx)("button",{type:"button",id:"full-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:J?v.fill.accentSubtle:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:J?"Lights off":"Lights on"}),(0,w.jsx)("button",{type:"button",id:"full-reset",onClick:()=>hl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,sl?(0,w.jsx)("div",{id:"unit-pop-dock",ref:X0,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:vn?at?"0 6px 6px":"6px 0 78px":0}}):null,ei&&!h&&!at&&fi&&sl?(0,w.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,w.jsx)(kh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>as(!1)})}):null]}),vi?Ux:Dx]});return(0,w.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!at&&!_t&&!h&&V&&Zt.w>0&&Zt.w<300?(0,w.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,at?(0,w.jsx)(mm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Vt(!1),Wi(!1)},title:(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?Ax:null,T,wl]}),children:up}):up,Ro?(0,w.jsx)("div",{style:{fontSize:15,color:v.text.danger,marginTop:6},children:Ro}):null,ei&&!h&&!at&&fi&&!sl?(0,w.jsx)(kh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>as(!1)}):null]})}var Y,xf,w,yn,mf,As,O0,B0,k0,z0,H0,gf,US,ja,BS=Wr(()=>{$x();lm();Qx();Kx();Y=Qi(hh()),xf=Qi(Bx());cm();Cp();Jx();kx();ra();zx();Nm();Yx();Fm();ra();Zx();Vx();Gx();Hx();qx();Wx();Om();Kp();F0();w=Qi(Hs()),yn=(i,t,e)=>Math.max(t,Math.min(e,i)),mf=900,As=240,O0=72,B0=264,k0=.006,z0=.005,H0=.22,gf=1.4,US=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,ja=(i,t,e)=>i+(t-i)*e});BS();export{gf as ELEV_MAX,H0 as ELEV_MIN,z0 as ORBIT_ELEV,k0 as ORBIT_YAW,OS as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

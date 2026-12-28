import{$ as Vm,B as Cm,C as gy,D as Im,E as Vl,I as Hh,J as Vh,K as Pm,L as Lm,M as Gh,N as Dm,O as Wh,P as Xh,Q as Nm,R as qh,S as Gl,T as Yh,U as Um,V as Fm,W as Om,X as Bm,Y as km,Z as zm,_ as Hm,a as Hl,aa as Gm,b as Am,ba as Wm,c as my,ca as xy,ga as Xm,ia as yy,z as Rm}from"./chunk-MDPY4TPX.js?v=vf925ccb";import{H as wm,I as fy,a as ry,k as zl,ka as Tm,m as Mm,ma as kh,na as Em,pa as zh,qa as py}from"./chunk-5KMFLPSB.js?v=vf925ccb";import"./chunk-AUS76CB7.js?v=vf925ccb";import{$b as Ch,$c as Gp,$e as lm,$h as Oh,Aa as Np,Ad as Yp,Ai as Bh,Ba as ay,Bd as Ph,Bi as Xs,Cd as $p,Ce as em,Ci as Sm,Dd as Fl,Ed as cy,F as Rp,Fd as Zp,Gd as Jp,Hd as Kp,He as dy,Id as Qp,Ih as xm,Jd as jp,Kh as ym,Lh as Fh,Md as uy,Me as ea,Mh as _m,Nb as Up,Ne as nm,Nh as aa,Ob as Fp,Oc as ta,Pb as Op,Pc as Li,Pe as na,Ph as vm,Qe as tr,Qh as er,R as Th,Re as ia,Sb as Bp,Se as Ol,Sh as Vs,Tb as kp,Te as im,Tg as gm,Ue as rm,Ug as oa,V as sy,Ve as ks,Wb as zp,We as sm,Xb as Hp,Xd as Lh,Xe as om,Yb as ly,Ye as fs,Ze as ps,Zf as kl,_ as Eh,_d as Dh,_e as am,_h as bm,a as Mh,aa as Ah,ac as Vp,af as zs,bf as Hs,cf as cm,df as um,dg as dm,ea as Rh,ee as tm,ef as Nh,ff as Bl,fg as Uh,gf as ra,he as hy,hf as sa,hi as la,if as hm,ja as oy,kg as fm,l as Sh,m as Tp,n as Ep,ng as pm,ni as Gs,o as wh,oc as jo,og as ms,p as Ap,pi as Rn,qi as ca,ra as Cp,rg as mm,sa as Ip,ta as Pp,ua as Lp,ud as Ih,vd as Nl,wd as Wp,xd as Xp,xi as Ws,yd as qp,za as Dp,zd as Ul}from"./chunk-2B25ZY7K.js?v=vf925ccb";import{a as Xr,c as ji,d as $e}from"./chunk-AZRONB6N.js?v=vf925ccb";function qm(i,t,e){if(t==="match"){let r=e&&e.fronts||er.fronts;return/^(tex|metal|glass|tng):/.test(r)?er.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?wh(t,Ep,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):wh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:vm(t))}function _y({surface:i,c:t,finishes:e,style:n}){let r=(0,qr.useRef)(null),[s,o]=(0,qr.useState)(typeof IntersectionObserver>"u");return(0,qr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Cn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?qm(i,t,e):"#d9d5cc"}})}function vy({surface:i,label:t,cur:e,onPick:n}){let r=ca(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!aa[i].some(m=>m.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,qr.useState)(o);(0,qr.useEffect)(()=>{u(o)},[o]);let p=(m,f=s)=>{let x=$h(m);x&&n(i==="walls"&&f?"tng:"+x:x)};return(0,Cn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Cn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Cn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:m=>{u(m.target.value),p(m.target.value)},onChange:m=>{u(m.target.value),p(m.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Cn.jsx)("span",{children:"Pick any colour"})]}),(0,Cn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:m=>{let f=m.target.value;u(f);let x=$h(f);x&&p(x)},onBlur:()=>{let m=$h(c);m?(u(m),p(m)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Cn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>p(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function Ym({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=ca(),o=((e||er)[i]||er[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=zl(aa[i].filter(f=>!f.dup||f.c.toLowerCase()===o),f=>f.name),m=i==="walls"||i==="fronts";return(0,Cn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Cn.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Cn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(f=>{let x=f.c.toLowerCase()===o;return(0,Cn.jsxs)("button",{type:"button","data-swatch":i,"data-value":f.c,"aria-pressed":x,"aria-label":`${t}: ${f.name}`,onClick:()=>r(f.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Cn.jsx)(_y,{surface:i,c:f.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Cn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:qm(i,f.c,e),border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Cn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:x?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:f.name})]},f.c)})}),m?(0,Cn.jsx)(vy,{surface:i,label:t,cur:o,onPick:r}):null]})}var qr,Cn,$h,$m=Xr(()=>{qr=ji(Mh());Mm();Sm();la();Ap();Cn=ji(Gs());$h=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function Wl(i){let t=(i&&i.worktop||"").toLowerCase(),e=aa.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:Vs(i,"worktop")}}function Zh(i){let t=Wl(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function by(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),m=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),x=m+o*2,_=s+o*2,E=Math.round(8*r);i.beginPath(),i.moveTo(f+E,c),i.arcTo(f+x,c,f+x,c+_,E),i.arcTo(f+x,c+_,f,c+_,E),i.arcTo(f,c+_,f,c,E),i.arcTo(f,c,f+x,c,E),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+o,c+o),c+=_+l}),i.restore()}function Zm(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),by(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var Jm=Xr(()=>{la()});function Jh({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,I)=>({w:h,wi:I})).filter(({w:h})=>(h.units||[]).some(I=>Lh(I))),[s,o]=(0,ua.useState)(-1);(0,ua.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,ua.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,me.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let m=u.w,f=Math.max(1,m.length),x=Math.max(i.ceiling,1),_=640,E=40,y=16,g=26,R=Math.min((_-E-12)/f,300/x),A=y+x*R+g,w=h=>E+h*R,L=h=>y+(x-h)*R,C=(m.units||[]).filter(h=>Lh(h)).slice().sort((h,I)=>h.from-I.from);return(0,me.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,me.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,me.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,me.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",jo(h)]},h)),(0,me.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,me.jsxs)("svg",{viewBox:"0 0 "+_+" "+A,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+jo(u.wi),children:[(0,me.jsx)("line",{x1:w(0),y1:L(0),x2:w(f),y2:L(0),stroke:"#555",strokeWidth:1.5}),(0,me.jsx)("line",{className:"ward-elev-scale",x1:w(0)-6,y1:L(0),x2:w(0)-6,y2:L(x),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(x/500)+1},(h,I)=>I*500).map(h=>(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:w(0)-10,y1:L(h),x2:w(0)-6,y2:L(h),stroke:"#1f4f7a"}),(0,me.jsx)("text",{x:w(0)-12,y:L(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,me.jsx)("line",{x1:w(0),y1:L(x),x2:w(f),y2:L(x),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),C.map(h=>{let I=ms(h,i.ceiling),V=I.bottom,U=I.bottom+I.height,G=18,Z=h.from+G,v=h.from+h.width-G,X=V+G,nt=U-G,J=Dh(h,i.ceiling),$=v-Z;return(0,me.jsxs)("g",{className:"ward-elev-bay","data-items":J.length,children:[(0,me.jsx)("rect",{x:w(h.from),y:L(U),width:h.width*R,height:I.height*R,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,me.jsx)("rect",{x:w(Z),y:L(nt),width:$*R,height:(nt-X)*R,fill:"#fbf8f2"}),J.map(j=>{let K=Z+(j.x??0),ut=j.w!==void 0||j.x!==void 0?Math.min(v,K+(j.w??$)):v,vt=X+j.z;if(j.kind==="shelf")return(0,me.jsx)("rect",{x:w(K),y:L(vt+18),width:(ut-K)*R,height:Math.max(1.5,18*R),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,me.jsxs)("g",{className:"ward-elev-rail",children:[(0,me.jsx)("line",{x1:w(K),y1:L(vt),x2:w(ut),y2:L(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,me.jsx)("circle",{cx:w(K),cy:L(vt),r:2.5,fill:"#5d6770"}),(0,me.jsx)("circle",{cx:w(ut),cy:L(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,te=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:w(K+6),y:L(vt+(at+1)*te-8),width:(ut-K-12)*R,height:(te-8)*R,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,me.jsx)("rect",{x:w((K+ut)/2-40),y:L(vt+at*te+te*.6),width:80*R,height:Math.max(1,12*R),fill:"#7e858c"})]},at))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,te=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(lt,at)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:w(K),y:L(vt+at*te+16),width:(ut-K)*R,height:Math.max(1.2,16*R),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-K)/150)))},(Vt,Yt)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:w(K+16+Yt*150),y:L(vt+at*te+80),width:50*R,height:64*R,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]}),(0,me.jsx)("rect",{x:w(K+74+Yt*150),y:L(vt+at*te+80),width:50*R,height:64*R,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]})]},Yt))]},at))},j.id)}if(j.kind==="basket")return(0,me.jsx)("rect",{x:w(K+10),y:L(vt+(j.h??160)),width:(ut-K-20)*R,height:(j.h??160)*R,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:w(K+6),y:L(vt+18),width:(ut-K-12)*R,height:18*R,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-K)/70)))},(Pt,te)=>(0,me.jsx)("rect",{x:w(K+24+te*((ut-K-48)/Math.max(3,Math.min(8,Math.floor((ut-K)/70))))),y:L(vt+10),width:24*R,height:Math.min(520,vt-X-30)*R,fill:["#2e3948","#4d5259","#9e8f77"][te%3]},te))]},j.id);if(j.kind==="divider"){let Pt=Z+(j.x??$/2);return(0,me.jsx)("rect",{x:w(Pt-9),y:L(vt+(j.h??960)),width:18*R,height:(j.h??960)*R,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),J.filter(j=>j.kind!=="divider").map(j=>(0,me.jsx)("text",{className:"ward-elev-h",x:w(v)-3,y:L(X+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(X+j.z)},"h"+j.id)),(0,me.jsx)("text",{x:w(h.from+h.width/2),y:L(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,me.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:C.map(h=>h.width+" mm: "+Dh(h,i.ceiling).map(I=>tm(I).toLowerCase()+" "+Math.round(I.z)).join(", ")).join(" \xB7 ")})]})}var ua,me,Km=Xr(()=>{ua=ji(Mh());Gp();la();hy();me=ji(Gs())});function My(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=uo("canvas");return i.style.display="block",i}function nf(...i){let t="THREE."+i.shift();ho?ho("log",t,...i):console.log(t,...i)}function c0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=c0(i);let t="THREE."+i.shift();if(ho)ho("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=c0(i);let t="THREE."+i.shift();if(ho)ho("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in Qm||(Qm[t]=!0,ae(...i))}function u0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function il(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Ty(i,t){return(i%t+t)%t}function Qh(i,t,e){return(1-e)*i+e*t}function ku(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ey(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ay(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Ry(){let i={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?va:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_a]:{primaries:t,whitePoint:n,transfer:va,toXYZ:tg,fromXYZ:eg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:tg,fromXYZ:eg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}function Lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ed(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function od(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function pd(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ys.fromArray(i,s);let l=r.x*Math.abs(ys.x)+r.y*Math.abs(ys.y)+r.z*Math.abs(ys.z),c=t.dot(ys),u=e.dot(ys),p=n.dot(ys);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function Xy(i,t,e,n,r,s,o,l){let c;if(t.side===Ln?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===dr,l),c===null)return null;cc.copy(l),cc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(cc);return u<e.near||u>e.far?null:{distance:u,point:cc.clone(),object:i}}function uc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,nc),i.getVertexAttribute("position",c,ic),i.getVertexAttribute("position",u,rc);let p=Xy(i,t,e,n,nc,ic,rc,mg);if(p){let m=new it;Sa.getBarycoord(mg,nc,ic,rc,m),r&&(i.getVertexAttribute("uv",l,sc),i.getVertexAttribute("uv",c,oc),i.getVertexAttribute("uv",u,ac),p.uv=new he().addScaledVector(sc,m.x).addScaledVector(oc,m.y).addScaledVector(ac,m.z)),s&&(i.getVertexAttribute("uv1",l,sc),i.getVertexAttribute("uv1",c,oc),i.getVertexAttribute("uv1",u,ac),p.uv1=new he().addScaledVector(sc,m.x).addScaledVector(oc,m.y).addScaledVector(ac,m.z)),o&&(i.getVertexAttribute("normal",l,dg),i.getVertexAttribute("normal",c,fg),i.getVertexAttribute("normal",u,pg),p.normal=new it().addScaledVector(dg,m.x).addScaledVector(fg,m.y).addScaledVector(pg,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new it,materialIndex:0};Sa.getNormal(nc,ic,rc,f.normal),p.face=f,p.barycoord=m}return p}function $y(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=f0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=jy(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let p=l,m=c;for(let f=e;f<r;f+=e){let x=i[f],_=i[f+1];x<l&&(l=x),_<c&&(c=_),x>p&&(p=x),_>m&&(m=_)}u=Math.max(p-l,m-c),u=u!==0?32767/u:0}return Da(s,o,e,l,c,u,0),o}function f0(i,t,e,n,r){let s;if(r===u_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=_g(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=_g(o/n|0,i[o],i[o+1],s);return s&&mo(s,s.next)&&(Ua(s),s=s.next),s}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mo(e,e.next)||sn(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Da(i,t,e,n,r,s,o){if(!i)return;!o&&s&&r_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?Jy(i,n,r,s):Zy(i)){t.push(c.i,i.i,u.i),Ua(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=Ky(Ms(i),t),Da(i,t,e,n,r,s,2)):o===2&&Qy(i,t,e,n,r,s):Da(Ms(i),t,e,n,r,s,1);break}}}function Zy(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,p=Math.min(r,s,o),m=Math.min(l,c,u),f=Math.max(r,s,o),x=Math.max(l,c,u),_=n.next;for(;_!==t;){if(_.x>=p&&_.x<=f&&_.y>=m&&_.y<=x&&xa(r,l,s,c,o,u,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Jy(i,t,e,n){let r=i.prev,s=i,o=i.next;if(sn(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,p=r.y,m=s.y,f=o.y,x=Math.min(l,c,u),_=Math.min(p,m,f),E=Math.max(l,c,u),y=Math.max(p,m,f),g=Td(x,_,t,e,n),R=Td(E,y,t,e,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=g&&w&&w.z<=R;){if(A.x>=x&&A.x<=E&&A.y>=_&&A.y<=y&&A!==r&&A!==o&&xa(l,p,c,m,u,f,A.x,A.y)&&sn(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=x&&w.x<=E&&w.y>=_&&w.y<=y&&w!==r&&w!==o&&xa(l,p,c,m,u,f,w.x,w.y)&&sn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=x&&A.x<=E&&A.y>=_&&A.y<=y&&A!==r&&A!==o&&xa(l,p,c,m,u,f,A.x,A.y)&&sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=R;){if(w.x>=x&&w.x<=E&&w.y>=_&&w.y<=y&&w!==r&&w!==o&&xa(l,p,c,m,u,f,w.x,w.y)&&sn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ky(i,t){let e=i;do{let n=e.prev,r=e.next.next;!mo(n,r)&&m0(n,e,e.next,r)&&Na(n,r)&&Na(r,n)&&(t.push(n.i,e.i,r.i),Ua(e),Ua(e.next),e=i=r),e=e.next}while(e!==i);return Ms(e)}function Qy(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&a_(o,l)){let c=g0(o,l);o=Ms(o,o.next),c=Ms(c,c.next),Da(o,t,e,n,r,s,0),Da(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function jy(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=f0(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(o_(u))}r.sort(t_);for(let s=0;s<r.length;s++)e=e_(r[s],e);return e}function t_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function e_(i,t){let e=n_(i,t);if(!e)return t;let n=g0(e,i);return Ms(n,n.next),Ms(e,e.next)}function n_(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(mo(i,e))return e;do{if(mo(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,p=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&p0(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Na(e,i)&&(m<p||m===p&&(e.x>o.x||e.x===o.x&&i_(o,e)))&&(o=e,p=m)}e=e.next}while(e!==l);return o}function i_(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function r_(i,t,e,n){let r=i;do r.z===0&&(r.z=Td(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,s_(r)}function s_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Td(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function p0(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function xa(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&p0(i,t,e,n,r,s,o,l)}function a_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l_(i,t)&&(Na(i,t)&&Na(t,i)&&c_(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||mo(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mo(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){let r=pc(sn(i,t,e)),s=pc(sn(i,t,n)),o=pc(sn(e,n,i)),l=pc(sn(e,n,t));return!!(r!==s&&o!==l||r===0&&fc(i,e,t)||s===0&&fc(i,n,t)||o===0&&fc(e,i,n)||l===0&&fc(e,t,n))}function fc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pc(i){return i>0?1:i<0?-1:0}function l_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Na(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function c_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){let e=Ed(i.i,i.x,i.y),n=Ed(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _g(i,t,e,n){let r=Ed(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ed(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function vg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Mg(r))r.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Mg(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let r in n)t[r]=n[r]}return t}function Mg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function io(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function y0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function p_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function m_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=y0(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=p_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Sg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Tg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function lf(i,t,e,n){let r=w_(n);switch(e){case Jd:return i*t;case su:return i*t/r.components*r.byteLength;case ou:return i*t/r.components*r.byteLength;case rs:return i*t*2/r.components*r.byteLength;case au:return i*t*2/r.components*r.byteLength;case Kd:return i*t*3/r.components*r.byteLength;case Vi:return i*t*4/r.components*r.byteLength;case lu:return i*t*4/r.components*r.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uu:case du:return Math.max(i,16)*Math.max(t,8)/4;case cu:case hu:return Math.max(i,8)*Math.max(t,8)/2;case fu:case pu:case gu:case xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mu:case tl:case yu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _u:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Su:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Au:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Iu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Du:case Nu:case Uu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Ou:return Math.ceil(i/4)*Math.ceil(t/4)*8;case el:case Bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w_(i){switch(i){case Qn:case qd:return{byteLength:1,components:1};case Mo:case Yd:case Hi:return{byteLength:2,components:1};case iu:case ru:return{byteLength:2,components:4};case zi:case nu:case ci:return{byteLength:4,components:1};case $d:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ig,Ld,Pg,qa,jc,vo,dr,Ln,li,ws,bo,Dd,Nd,Ud,Lg,Ts,Dg,Ng,Ug,Fg,Og,Bg,kg,zg,Fd,Od,Hg,Vg,Gg,Wg,Xg,qg,Yg,$g,Zg,Mc,Sc,wc,lo,Tc,Ec,Ac,Rc,tu,Jg,Kg,fr,Bd,kd,zd,Ya,Hd,Vd,Gd,Wd,Fr,is,$a,Za,ki,rr,Cc,on,eu,Xd,Zn,Qg,Es,Qn,qd,Yd,Mo,nu,zi,ci,Hi,iu,ru,As,$d,Zd,Jd,Kd,Vi,sr,pr,su,ou,rs,au,lu,Ja,Ka,Qa,ja,cu,uu,hu,du,fu,pu,mu,gu,xu,tl,yu,_u,vu,bu,Mu,Su,wu,Tu,Eu,Au,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,el,Bu,ya,Ic,_c,bd,Md,Sd,wd,jg,nl,t0,Gi,In,_a,va,Ne,vc,e0,n0,i0,r0,Qd,s0,o0,jd,tf,a0,ef,yi,co,Sy,Qm,ho,h0,or,On,Kh,Pc,cf,he,ar,uf,it,jh,jm,hf,de,td,tg,eg,Se,qs,Lc,Cy,fo,Iy,nd,zn,df,Ve,Dc,oi,ba,Nc,Qc,ke,Ys,Di,Py,Ly,Yr,Xl,ri,ng,ig,lr,Ma,Dy,rg,$s,Ar,ql,ha,Ny,Uy,sg,og,ag,lg,Fy,Zs,id,rd,sd,Hn,vi,Oy,po,d0,Ni,gs,se,Bn,bs,Ui,Rr,ad,Cr,Js,Ks,cg,ld,cd,ud,hd,dd,fd,Sa,cr,Ir,Fi,Yl,Qs,js,to,$r,Zr,xs,da,$l,Zl,ys,By,mn,Jl,ky,Bi,wa,Ta,Pn,zy,fa,md,Kr,Hy,xi,gd,eo,si,pa,nr,Kl,Ql,ur,xd,Vy,Gy,Oi,Wy,Dr,Pr,yd,jl,tc,Uc,Fc,ug,_s,ec,hg,nc,ic,rc,dg,fg,pg,sc,oc,ac,_d,lc,mg,cc,cn,Ea,Aa,no,gg,hc,xg,qy,ma,ga,Ra,vs,Yy,dc,Qr,yg,Oc,Ca,Ia,Nr,Pa,La,jr,Ad,Fa,Oa,x0,d_,f_,hr,Bc,Ur,Ba,ka,kc,zc,ts,Hc,Vc,Gc,Wc,ai,es,Xc,qc,Yc,za,ns,$c,bc,Zc,_0,go,ro,Jc,Ha,xo,Va,vd,Eg,Ag,Ga,gc,xc,ir,Wa,Jr,Rg,Cg,kn,Rd,Ss,Xa,Cd,yo,so,oo,_o,Kc,of,g_,af,x_,y_,__,v_,b_,M_,S_,yc,Id,Ze,Gw,ff,Pd,pf=Xr(()=>{Ig=0,Ld=1,Pg=2,qa=1,jc=2,vo=3,dr=0,Ln=1,li=2,ws=0,bo=1,Dd=2,Nd=3,Ud=4,Lg=5,Ts=100,Dg=101,Ng=102,Ug=103,Fg=104,Og=200,Bg=201,kg=202,zg=203,Fd=204,Od=205,Hg=206,Vg=207,Gg=208,Wg=209,Xg=210,qg=211,Yg=212,$g=213,Zg=214,Mc=0,Sc=1,wc=2,lo=3,Tc=4,Ec=5,Ac=6,Rc=7,tu=0,Jg=1,Kg=2,fr=0,Bd=1,kd=2,zd=3,Ya=4,Hd=5,Vd=6,Gd=7,Wd=300,Fr=301,is=302,$a=303,Za=304,ki=1e3,rr=1001,Cc=1002,on=1003,eu=1004,Xd=1005,Zn=1006,Qg=1007,Es=1008,Qn=1009,qd=1010,Yd=1011,Mo=1012,nu=1013,zi=1014,ci=1015,Hi=1016,iu=1017,ru=1018,As=1020,$d=35902,Zd=35899,Jd=1021,Kd=1022,Vi=1023,sr=1026,pr=1027,su=1028,ou=1029,rs=1030,au=1031,lu=1033,Ja=33776,Ka=33777,Qa=33778,ja=33779,cu=35840,uu=35841,hu=35842,du=35843,fu=36196,pu=37492,mu=37496,gu=37488,xu=37489,tl=37490,yu=37491,_u=37808,vu=37809,bu=37810,Mu=37811,Su=37812,wu=37813,Tu=37814,Eu=37815,Au=37816,Ru=37817,Cu=37818,Iu=37819,Pu=37820,Lu=37821,Du=36492,Nu=36494,Uu=36495,Fu=36283,Ou=36284,el=36285,Bu=36286,ya=2300,Ic=2301,_c=2302,bd=2303,Md=2400,Sd=2401,wd=2402,jg=3200,nl=0,t0=1,Gi="",In="srgb",_a="srgb-linear",va="linear",Ne="srgb",vc=7680,e0=519,n0=512,i0=513,r0=514,Qd=515,s0=516,o0=517,jd=518,tf=519,a0=35044,ef="300 es",yi=2e3,co=2001;Sy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sy.Float16Array=Float16Array);Qm={},ho=null;h0={[Mc]:Mc,[wc]:Ac,[Tc]:Tc,[lo]:Ec,[Sc]:Sc,[Ac]:wc,[Rc]:Rc,[Ec]:lo},or=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=Math.PI/180,Pc=180/Math.PI;cf=class cf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cf.prototype.isVector2=!0;he=cf,ar=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],p=n[r+2],m=n[r+3],f=s[o+0],x=s[o+1],_=s[o+2],E=s[o+3];if(m!==E||c!==f||u!==x||p!==_){let y=c*f+u*x+p*_+m*E;y<0&&(f=-f,x=-x,_=-_,E=-E,y=-y);let g=1-l;if(y<.9995){let R=Math.acos(y),A=Math.sin(R);g=Math.sin(g*R)/A,l=Math.sin(l*R)/A,c=c*g+f*l,u=u*g+x*l,p=p*g+_*l,m=m*g+E*l}else{c=c*g+f*l,u=u*g+x*l,p=p*g+_*l,m=m*g+E*l;let R=1/Math.sqrt(c*c+u*u+p*p+m*m);c*=R,u*=R,p*=R,m*=R}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],m=s[o],f=s[o+1],x=s[o+2],_=s[o+3];return t[e]=l*_+p*m+c*x-u*f,t[e+1]=c*_+p*f+u*m-l*x,t[e+2]=u*_+p*x+l*f-c*m,t[e+3]=p*_-l*m-c*f-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),m=l(s/2),f=c(n/2),x=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*p*m+u*x*_,this._y=u*x*m-f*p*_,this._z=u*p*_+f*x*m,this._w=u*p*m-f*x*_;break;case"YXZ":this._x=f*p*m+u*x*_,this._y=u*x*m-f*p*_,this._z=u*p*_-f*x*m,this._w=u*p*m+f*x*_;break;case"ZXY":this._x=f*p*m-u*x*_,this._y=u*x*m+f*p*_,this._z=u*p*_+f*x*m,this._w=u*p*m-f*x*_;break;case"ZYX":this._x=f*p*m-u*x*_,this._y=u*x*m+f*p*_,this._z=u*p*_-f*x*m,this._w=u*p*m+f*x*_;break;case"YZX":this._x=f*p*m+u*x*_,this._y=u*x*m+f*p*_,this._z=u*p*_-f*x*m,this._w=u*p*m-f*x*_;break;case"XZY":this._x=f*p*m-u*x*_,this._y=u*x*m-f*p*_,this._z=u*p*_+f*x*m,this._w=u*p*m+f*x*_;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],p=e[6],m=e[10],f=n+l+m;if(f>0){let x=.5/Math.sqrt(f+1);this._w=.25/x,this._x=(p-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(n>l&&n>m){let x=2*Math.sqrt(1+n-l-m);this._w=(p-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>m){let x=2*Math.sqrt(1+l-n-m);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+p)/x}else{let x=2*Math.sqrt(1+m-n-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+o*l+r*u-s*c,this._y=r*p+o*c+s*l-n*u,this._z=s*p+o*u+n*c-r*l,this._w=o*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uf=class uf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),p=2*(l*e-s*r),m=2*(s*n-o*e);return this.x=e+c*u+o*m-l*p,this.y=n+c*p+l*u-s*m,this.z=r+c*m+s*p-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jh.copy(this).projectOnVector(t),this.sub(jh)}reflect(t){return this.sub(jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uf.prototype.isVector3=!0;it=uf,jh=new it,jm=new ar,hf=class hf{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=o,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],p=n[4],m=n[7],f=n[2],x=n[5],_=n[8],E=r[0],y=r[3],g=r[6],R=r[1],A=r[4],w=r[7],L=r[2],C=r[5],h=r[8];return s[0]=o*E+l*R+c*L,s[3]=o*y+l*A+c*C,s[6]=o*g+l*w+c*h,s[1]=u*E+p*R+m*L,s[4]=u*y+p*A+m*C,s[7]=u*g+p*w+m*h,s[2]=f*E+x*R+_*L,s[5]=f*y+x*A+_*C,s[8]=f*g+x*w+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*o*p-e*l*u-n*s*p+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],m=p*o-l*u,f=l*c-p*s,x=u*s-o*c,_=e*m+n*f+r*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=m*E,t[1]=(r*u-p*n)*E,t[2]=(l*n-r*o)*E,t[3]=f*E,t[4]=(p*e-r*c)*E,t[5]=(r*s-l*e)*E,t[6]=x*E,t[7]=(n*c-u*e)*E,t[8]=(o*e-n*s)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(td.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(td.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(td.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hf.prototype.isMatrix3=!0;de=hf,td=new de,tg=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eg=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=Ry();Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=uo("canvas")),qs.width=t.width,qs.height=t.height;let r=qs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Lr(e[n]/255)*255):e[n]=Lr(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cy=0,fo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=il(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(ed(r[o].image)):s.push(ed(r[o]))}else s=ed(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Iy=0,nd=new it,zn=class i extends or{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rr,r=rr,s=Zn,o=Es,l=Vi,c=Qn,u=i.DEFAULT_ANISOTROPY,p=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=il(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nd).x}get height(){return this.source.getSize(nd).y}get depth(){return this.source.getSize(nd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case rr:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case rr:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Wd;zn.DEFAULT_ANISOTROPY=1;df=class df{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],m=c[8],f=c[1],x=c[5],_=c[9],E=c[2],y=c[6],g=c[10];if(Math.abs(p-f)<.01&&Math.abs(m-E)<.01&&Math.abs(_-y)<.01){if(Math.abs(p+f)<.1&&Math.abs(m+E)<.1&&Math.abs(_+y)<.1&&Math.abs(u+x+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(u+1)/2,w=(x+1)/2,L=(g+1)/2,C=(p+f)/4,h=(m+E)/4,I=(_+y)/4;return A>w&&A>L?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=C/n,s=h/n):w>L?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=C/r,s=I/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=h/s,r=I/s),this.set(n,r,s,e),this}let R=Math.sqrt((y-_)*(y-_)+(m-E)*(m-E)+(f-p)*(f-p));return Math.abs(R)<.001&&(R=1),this.x=(y-_)/R,this.y=(m-E)/R,this.z=(f-p)/R,this.w=Math.acos((u+x+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};df.prototype.isVector4=!0;Ve=df,Dc=class extends or{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new fo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Nc=class extends zn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Qc=class Qc{constructor(t,e,n,r,s,o,l,c,u,p,m,f,x,_,E,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,p,m,f,x,_,E,y)}set(t,e,n,r,s,o,l,c,u,p,m,f,x,_,E,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=l,g[13]=c,g[2]=u,g[6]=p,g[10]=m,g[14]=f,g[3]=x,g[7]=_,g[11]=E,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Ys.setFromMatrixColumn(t,0).length(),s=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let f=o*p,x=o*m,_=l*p,E=l*m;e[0]=c*p,e[4]=-c*m,e[8]=u,e[1]=x+_*u,e[5]=f-E*u,e[9]=-l*c,e[2]=E-f*u,e[6]=_+x*u,e[10]=o*c}else if(t.order==="YXZ"){let f=c*p,x=c*m,_=u*p,E=u*m;e[0]=f+E*l,e[4]=_*l-x,e[8]=o*u,e[1]=o*m,e[5]=o*p,e[9]=-l,e[2]=x*l-_,e[6]=E+f*l,e[10]=o*c}else if(t.order==="ZXY"){let f=c*p,x=c*m,_=u*p,E=u*m;e[0]=f-E*l,e[4]=-o*m,e[8]=_+x*l,e[1]=x+_*l,e[5]=o*p,e[9]=E-f*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let f=o*p,x=o*m,_=l*p,E=l*m;e[0]=c*p,e[4]=_*u-x,e[8]=f*u+E,e[1]=c*m,e[5]=E*u+f,e[9]=x*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,x=o*u,_=l*c,E=l*u;e[0]=c*p,e[4]=E-f*m,e[8]=_*m+x,e[1]=m,e[5]=o*p,e[9]=-l*p,e[2]=-u*p,e[6]=x*m+_,e[10]=f-E*m}else if(t.order==="XZY"){let f=o*c,x=o*u,_=l*c,E=l*u;e[0]=c*p,e[4]=-m,e[8]=u*p,e[1]=f*m+E,e[5]=o*p,e[9]=x*m-_,e[2]=_*m-x,e[6]=l*p,e[10]=E*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Py,t,Ly)}lookAt(t,e,n){let r=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Yr.crossVectors(n,ri),Yr.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Yr.crossVectors(n,ri)),Yr.normalize(),Xl.crossVectors(ri,Yr),r[0]=Yr.x,r[4]=Xl.x,r[8]=ri.x,r[1]=Yr.y,r[5]=Xl.y,r[9]=ri.y,r[2]=Yr.z,r[6]=Xl.z,r[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],p=n[1],m=n[5],f=n[9],x=n[13],_=n[2],E=n[6],y=n[10],g=n[14],R=n[3],A=n[7],w=n[11],L=n[15],C=r[0],h=r[4],I=r[8],V=r[12],U=r[1],G=r[5],Z=r[9],v=r[13],X=r[2],nt=r[6],J=r[10],$=r[14],j=r[3],K=r[7],ut=r[11],vt=r[15];return s[0]=o*C+l*U+c*X+u*j,s[4]=o*h+l*G+c*nt+u*K,s[8]=o*I+l*Z+c*J+u*ut,s[12]=o*V+l*v+c*$+u*vt,s[1]=p*C+m*U+f*X+x*j,s[5]=p*h+m*G+f*nt+x*K,s[9]=p*I+m*Z+f*J+x*ut,s[13]=p*V+m*v+f*$+x*vt,s[2]=_*C+E*U+y*X+g*j,s[6]=_*h+E*G+y*nt+g*K,s[10]=_*I+E*Z+y*J+g*ut,s[14]=_*V+E*v+y*$+g*vt,s[3]=R*C+A*U+w*X+L*j,s[7]=R*h+A*G+w*nt+L*K,s[11]=R*I+A*Z+w*J+L*ut,s[15]=R*V+A*v+w*$+L*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],p=t[2],m=t[6],f=t[10],x=t[14],_=t[3],E=t[7],y=t[11],g=t[15],R=c*x-u*f,A=l*x-u*m,w=l*f-c*m,L=o*x-u*p,C=o*f-c*p,h=o*m-l*p;return e*(E*R-y*A+g*w)-n*(_*R-y*L+g*C)+r*(_*A-E*L+g*h)-s*(_*w-E*C+y*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(o*p-l*u)-n*(s*p-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],p=t[8],m=t[9],f=t[10],x=t[11],_=t[12],E=t[13],y=t[14],g=t[15],R=e*l-n*o,A=e*c-r*o,w=e*u-s*o,L=n*c-r*l,C=n*u-s*l,h=r*u-s*c,I=p*E-m*_,V=p*y-f*_,U=p*g-x*_,G=m*y-f*E,Z=m*g-x*E,v=f*g-x*y,X=R*v-A*Z+w*G+L*U-C*V+h*I;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/X;return t[0]=(l*v-c*Z+u*G)*nt,t[1]=(r*Z-n*v-s*G)*nt,t[2]=(E*h-y*C+g*L)*nt,t[3]=(f*C-m*h-x*L)*nt,t[4]=(c*U-o*v-u*V)*nt,t[5]=(e*v-r*U+s*V)*nt,t[6]=(y*w-_*h-g*A)*nt,t[7]=(p*h-f*w+x*A)*nt,t[8]=(o*Z-l*U+u*I)*nt,t[9]=(n*U-e*Z-s*I)*nt,t[10]=(_*C-E*w+g*R)*nt,t[11]=(m*w-p*C-x*R)*nt,t[12]=(l*V-o*G-c*I)*nt,t[13]=(e*G-n*V+r*I)*nt,t[14]=(E*A-_*L-y*R)*nt,t[15]=(p*L-m*A+f*R)*nt,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,p=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*o,0,u*c-r*l,p*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,p=o+o,m=l+l,f=s*u,x=s*p,_=s*m,E=o*p,y=o*m,g=l*m,R=c*u,A=c*p,w=c*m,L=n.x,C=n.y,h=n.z;return r[0]=(1-(E+g))*L,r[1]=(x+w)*L,r[2]=(_-A)*L,r[3]=0,r[4]=(x-w)*C,r[5]=(1-(f+g))*C,r[6]=(y+R)*C,r[7]=0,r[8]=(_+A)*h,r[9]=(y-R)*h,r[10]=(1-(f+E))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Ys.set(r[0],r[1],r[2]).length(),l=Ys.set(r[4],r[5],r[6]).length(),c=Ys.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Di.copy(this);let u=1/o,p=1/l,m=1/c;return Di.elements[0]*=u,Di.elements[1]*=u,Di.elements[2]*=u,Di.elements[4]*=p,Di.elements[5]*=p,Di.elements[6]*=p,Di.elements[8]*=m,Di.elements[9]*=m,Di.elements[10]*=m,e.setFromRotationMatrix(Di),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=yi,c=!1){let u=this.elements,p=2*s/(e-t),m=2*s/(n-r),f=(e+t)/(e-t),x=(n+r)/(n-r),_,E;if(c)_=s/(o-s),E=o*s/(o-s);else if(l===yi)_=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(l===co)_=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=m,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=yi,c=!1){let u=this.elements,p=2/(e-t),m=2/(n-r),f=-(e+t)/(e-t),x=-(n+r)/(n-r),_,E;if(c)_=1/(o-s),E=o/(o-s);else if(l===yi)_=-2/(o-s),E=-(o+s)/(o-s);else if(l===co)_=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=m,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qc.prototype.isMatrix4=!0;ke=Qc,Ys=new it,Di=new ke,Py=new it(0,0,0),Ly=new it(1,1,1),Yr=new it,Xl=new it,ri=new it,ng=new ke,ig=new ar,lr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],p=r[9],m=r[2],f=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Me(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ng.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ng,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ig.setFromEuler(this),this.setFromQuaternion(ig,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER="XYZ";Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dy=0,rg=new it,$s=new ar,Ar=new ke,ql=new it,ha=new it,Ny=new it,Uy=new ar,sg=new it(1,0,0),og=new it(0,1,0),ag=new it(0,0,1),lg={type:"added"},Fy={type:"removed"},Zs={type:"childadded",child:null},id={type:"childremoved",child:null},rd=!0,sd=!0,Hn=class i extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dy++}),this.uuid=il(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new lr,n=new ar,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new de}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=rd,this.matrixWorldAutoUpdate=sd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(sg,t)}rotateY(t){return this.rotateOnAxis(og,t)}rotateZ(t){return this.rotateOnAxis(ag,t)}translateOnAxis(t,e){return rg.copy(t).applyQuaternion(this.quaternion),this.position.add(rg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sg,t)}translateY(t){return this.translateOnAxis(og,t)}translateZ(t){return this.translateOnAxis(ag,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ar.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ql.copy(t):ql.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ar.lookAt(ha,ql,this.up):Ar.lookAt(ql,ha,this.up),this.quaternion.setFromRotationMatrix(Ar),r&&(Ar.extractRotation(r.matrixWorld),$s.setFromRotationMatrix(Ar),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lg),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fy),id.child=t,this.dispatchEvent(id),id.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ar.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ar.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ar),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lg),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,Ny),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Uy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),p=o(t.images),m=o(t.shapes),f=o(t.skeletons),x=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sd=t}};Hn.DEFAULT_UP=new it(0,1,0);vi=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let E of t.hand.values()){let y=e.getJointPose(E,n),g=this._getHandJoint(u,E);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],f=p.position.distanceTo(m.position),x=.02,_=.005;u.inputState.pinching&&f>x+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=x-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},gs={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Se.workingColorSpace){if(t=Ty(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=od(o,s,t+1/3),this.g=od(o,s,t),this.b=od(o,s,t-1/3)}return Se.colorSpaceToWorking(this,r),this}setStyle(t,e=In){function n(s){s!==void 0&&parseFloat(s)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Se.workingToColorSpace(Bn.copy(this),t),Math.round(Me(Bn.r*255,0,255))*65536+Math.round(Me(Bn.g*255,0,255))*256+Math.round(Me(Bn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+o)/2;if(l===o)c=0,u=0;else{let m=o-l;switch(u=p<=.5?m/(o+l):m/(2-o-l),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=In){Se.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,r=Bn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(gs),Ni.s===0&&(Ni.h=gs.h),gs.s===0&&(gs.h=Ni.h);let n=Qh(Ni.h,gs.h,e),r=Qh(Ni.s,gs.s,e),s=Qh(Ni.l,gs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new se;se.NAMES=d0;bs=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new it,Rr=new it,ad=new it,Cr=new it,Js=new it,Ks=new it,cg=new it,ld=new it,cd=new it,ud=new it,hd=new Ve,dd=new Ve,fd=new Ve,Sa=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ui.subVectors(t,e),r.cross(Ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ui.subVectors(r,e),Rr.subVectors(n,e),ad.subVectors(t,e);let o=Ui.dot(Ui),l=Ui.dot(Rr),c=Ui.dot(ad),u=Rr.dot(Rr),p=Rr.dot(ad),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;let f=1/m,x=(u*c-l*p)*f,_=(o*p-l*c)*f;return s.set(1-x-_,_,x)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Cr)===null?!1:Cr.x>=0&&Cr.y>=0&&Cr.x+Cr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Cr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Cr.x),c.addScaledVector(o,Cr.y),c.addScaledVector(l,Cr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return hd.setScalar(0),dd.setScalar(0),fd.setScalar(0),hd.fromBufferAttribute(t,e),dd.fromBufferAttribute(t,n),fd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(hd,s.x),o.addScaledVector(dd,s.y),o.addScaledVector(fd,s.z),o}static isFrontFacing(t,e,n,r){return Ui.subVectors(n,e),Rr.subVectors(t,e),Ui.cross(Rr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),Rr.subVectors(this.a,this.b),Ui.cross(Rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;Js.subVectors(r,n),Ks.subVectors(s,n),ld.subVectors(t,n);let c=Js.dot(ld),u=Ks.dot(ld);if(c<=0&&u<=0)return e.copy(n);cd.subVectors(t,r);let p=Js.dot(cd),m=Ks.dot(cd);if(p>=0&&m<=p)return e.copy(r);let f=c*m-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return o=c/(c-p),e.copy(n).addScaledVector(Js,o);ud.subVectors(t,s);let x=Js.dot(ud),_=Ks.dot(ud);if(_>=0&&x<=_)return e.copy(s);let E=x*u-c*_;if(E<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(Ks,l);let y=p*_-x*m;if(y<=0&&m-p>=0&&x-_>=0)return cg.subVectors(s,r),l=(m-p)/(m-p+(x-_)),e.copy(r).addScaledVector(cg,l);let g=1/(y+E+f);return o=E*g,l=f*g,e.copy(n).addScaledVector(Js,o).addScaledVector(Ks,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cr=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yl.copy(n.boundingBox)),Yl.applyMatrix4(t.matrixWorld),this.union(Yl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(da),$l.subVectors(this.max,da),Qs.subVectors(t.a,da),js.subVectors(t.b,da),to.subVectors(t.c,da),!pd(By,Qs,js,to,$l)))return!1;$r.subVectors(js,Qs),Zr.subVectors(to,js),xs.subVectors(Qs,to);let e=[0,-$r.z,$r.y,0,-Zr.z,Zr.y,0,-xs.z,xs.y,$r.z,0,-$r.x,Zr.z,0,-Zr.x,xs.z,0,-xs.x,-$r.y,$r.x,0,-Zr.y,Zr.x,0,-xs.y,xs.x,0];return pd(e,Qs,js,to,$l)?(Zl.crossVectors($r,Zr),e=[Zl.x,Zl.y,Zl.z],pd(e,Qs,js,to,$l)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ir),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ir=[new it,new it,new it,new it,new it,new it,new it,new it],Fi=new it,Yl=new cr,Qs=new it,js=new it,to=new it,$r=new it,Zr=new it,xs=new it,da=new it,$l=new it,Zl=new it,ys=new it,By=[1,0,0,0,1,0,0,0,1];mn=new it,Jl=new he,ky=0,Bi=class extends or{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ky++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=a0,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?rf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ey(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ay(t,this.array)}},wa=class extends Bi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ta=class extends Bi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Pn=class extends Bi{constructor(t,e,n){super(new Float32Array(t),e,n)}},zy=new cr,fa=new it,md=new it,Kr=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(fa,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(md.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(md)),this.expandByPoint(fa.copy(t.center).sub(md))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hy=0,xi=new ke,gd=new Hn,eo=new it,si=new cr,pa=new cr,nr=new it,Kl=new it,Ql=new it,ur=class i extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hy++}),this.uuid=il(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(My(t)?Ta:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new de().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return gd.lookAt(t),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pn(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(Kl.addVectors(this.boundingBox.min,si.min),Ql.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Kl),this.boundingBox.expandByPoint(Ql)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];pa.setFromBufferAttribute(l),this.morphTargetsRelative?(Kl.addVectors(si.min,pa.min),Ql.addVectors(si.max,pa.max),si.expandByPoint(Kl),si.expandByPoint(Ql)):(si.expandByPoint(pa.min),si.expandByPoint(pa.max))}si.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)nr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(nr));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)nr.fromBufferAttribute(l,u),c&&(eo.fromBufferAttribute(t,u),nr.add(eo)),r=Math.max(r,n.distanceToSquared(nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Bi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let V=0;V<n.count;V++)l[V]=new it,c[V]=new it;let p=new it,m=new it,f=new it,x=new he,_=new he,E=new he,y=new it,g=new it;function R(V,U,G){u[V]=u[U]=u[G]=1,p.fromBufferAttribute(n,V),m.fromBufferAttribute(n,U),f.fromBufferAttribute(n,G),x.fromBufferAttribute(s,V),_.fromBufferAttribute(s,U),E.fromBufferAttribute(s,G),m.sub(p),f.sub(p),_.sub(x),E.sub(x);let Z=1/(_.x*E.y-E.x*_.y);isFinite(Z)&&(y.copy(m).multiplyScalar(E.y).addScaledVector(f,-_.y).multiplyScalar(Z),g.copy(f).multiplyScalar(_.x).addScaledVector(m,-E.x).multiplyScalar(Z),l[V].add(y),l[U].add(y),l[G].add(y),c[V].add(g),c[U].add(g),c[G].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let V=0,U=A.length;V<U;++V){let G=A[V],Z=G.start,v=G.count;for(let X=Z,nt=Math.min(t.count,Z+v);X<nt;X+=3)R(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let w=new it,L=new it,C=new it,h=new it;function I(V){C.fromBufferAttribute(r,V),h.copy(C);let U=l[V];w.copy(U),w.sub(C.multiplyScalar(C.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(h.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(h,w).normalize()),L.crossVectors(h,U);let Z=L.dot(c[V])<0?-1:1;o.setXYZW(V,w.x,w.y,w.z,Z)}for(let V=0,U=n.count;V<U;++V)u[V]&&I(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Bi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,x=n.count;f<x;f++)n.setXYZ(f,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,p=new it,m=new it;if(t)for(let f=0,x=t.count;f<x;f+=3){let _=t.getX(f+0),E=t.getX(f+1),y=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,E),o.fromBufferAttribute(e,y),p.subVectors(o,s),m.subVectors(r,s),p.cross(m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(y,u.x,u.y,u.z)}else for(let f=0,x=e.count;f<x;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),p.subVectors(o,s),m.subVectors(r,s),p.cross(m),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nr.fromBufferAttribute(t,e),nr.normalize(),t.setXYZ(e,nr.x,nr.y,nr.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,m=l.normalized,f=new u.constructor(c.length*p),x=0,_=0;for(let E=0,y=c.length;E<y;E++){l.isInterleavedBufferAttribute?x=c[E]*l.data.stride+l.offset:x=c[E]*p;for(let g=0;g<p;g++)f[_++]=u[x++]}return new Bi(f,p,m)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,m=u.length;p<m;p++){let f=u[p],x=t(f,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let m=0,f=u.length;m<f;m++){let x=u[m];p.push(x.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],m=s[u];for(let f=0,x=m.length;f<x;f++)p.push(m[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,p=o.length;u<p;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new it,Vy=new it,Gy=new de,Oi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=xd.subVectors(n,e).cross(Vy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(xd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gy.getNormalMatrix(t),r=this.coplanarPoint(xd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wy=0,Dr=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=il(),this.name="",this.type="Material",this.blending=bo,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=Od,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pr=new it,yd=new it,jl=new it,tc=new it,Uc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pr.copy(this.origin).addScaledVector(this.direction,e),Pr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){yd.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(yd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(jl),l=tc.dot(this.direction),c=-tc.dot(jl),u=tc.lengthSq(),p=Math.abs(1-o*o),m,f,x,_;if(p>0)if(m=o*c-l,f=o*l-c,_=s*p,m>=0)if(f>=-_)if(f<=_){let E=1/p;m*=E,f*=E,x=m*(m+o*f+2*l)+f*(o*m+f+2*c)+u}else f=s,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*c)+u;else f=-s,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*c)+u;else f<=-_?(m=Math.max(0,-(-o*s+l)),f=m>0?-s:Math.min(Math.max(-s,-c),s),x=-m*m+f*(f+2*c)+u):f<=_?(m=0,f=Math.min(Math.max(-s,-c),s),x=f*(f+2*c)+u):(m=Math.max(0,-(o*s+l)),f=m>0?s:Math.min(Math.max(-s,-c),s),x=-m*m+f*(f+2*c)+u);else f=o>0?-s:s,m=Math.max(0,-(o*f+l)),x=-m*m+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(yd).addScaledVector(jl,f),x}intersectSphere(t,e){if(t.radius<0)return null;Pr.subVectors(t.center,this.origin);let n=Pr.dot(this.direction),r=Pr.dot(Pr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,o=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,o=(t.min.y-f.y)*p),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(t.min.z-f.z)*m,c=(t.max.z-f.z)*m):(l=(t.max.z-f.z)*m,c=(t.min.z-f.z)*m),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Pr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,m=t.x-o.x,f=t.y-o.y,x=t.z-o.z,_=e.x-o.x,E=e.y-o.y,y=e.z-o.z,g=n.x-o.x,R=n.y-o.y,A=n.z-o.z,w=Math.abs(c),L=Math.abs(u),C=Math.abs(p),h,I,V,U,G,Z,v,X,nt,J,$,j;if(w>=L&&w>=C?(V=c,Z=m,nt=_,j=g,c>=0?(h=u,I=p,U=f,G=x,v=E,X=y,J=R,$=A):(h=p,I=u,U=x,G=f,v=y,X=E,J=A,$=R)):L>=C?(V=u,Z=f,nt=E,j=R,u>=0?(h=p,I=c,U=x,G=m,v=y,X=_,J=A,$=g):(h=c,I=p,U=m,G=x,v=_,X=y,J=g,$=A)):(V=p,Z=x,nt=y,j=A,p>=0?(h=c,I=u,U=m,G=f,v=_,X=E,J=g,$=R):(h=u,I=c,U=f,G=m,v=E,X=_,J=R,$=g)),V===0)return null;let K=h/V,ut=I/V,vt=1/V,Pt=U-K*Z,te=G-ut*Z,lt=v-K*nt,at=X-ut*nt,Vt=J-K*j,Yt=$-ut*j,Dt=Vt*at-Yt*lt,ue=Pt*Yt-te*Vt,je=lt*te-at*Pt;if(r){if(Dt<0||ue<0||je<0)return null}else if((Dt<0||ue<0||je<0)&&(Dt>0||ue>0||je>0))return null;let _t=Dt+ue+je;if(_t===0)return null;let Ie=vt*(Dt*Z+ue*nt+je*j);return(_t>0?Ie<0:Ie>0)?null:this.at(Ie/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fc=class extends Dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ug=new ke,_s=new Uc,ec=new Kr,hg=new it,nc=new it,ic=new it,rc=new it,dg=new it,fg=new it,pg=new it,sc=new he,oc=new he,ac=new he,_d=new Ve,lc=new Ve,mg=new it,cc=new it,cn=class extends Hn{constructor(t=new ur,e=new Fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){lc.setScalar(0);for(let u=0,p=o.length;u<p;u++){let m=c[u];m!==0&&(_d.fromBufferAttribute(o[u],e),l?lc.addScaledVector(_d,m):lc.addScaledVector(_d.sub(n),m))}n.add(lc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),_s.copy(t.ray).recast(t.near),!(ec.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ec,hg)===null||_s.origin.distanceToSquared(hg)>(t.far-t.near)**2))&&(ug.copy(s).invert(),_s.copy(t.ray).applyMatrix4(ug),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_s)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,f=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,E=f.length;_<E;_++){let y=f[_],g=o[y.materialIndex],R=Math.max(y.start,x.start),A=Math.min(l.count,Math.min(y.start+y.count,x.start+x.count));for(let w=R,L=A;w<L;w+=3){let C=l.getX(w),h=l.getX(w+1),I=l.getX(w+2);r=uc(this,g,t,n,u,p,m,C,h,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),E=Math.min(l.count,x.start+x.count);for(let y=_,g=E;y<g;y+=3){let R=l.getX(y),A=l.getX(y+1),w=l.getX(y+2);r=uc(this,o,t,n,u,p,m,R,A,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,E=f.length;_<E;_++){let y=f[_],g=o[y.materialIndex],R=Math.max(y.start,x.start),A=Math.min(c.count,Math.min(y.start+y.count,x.start+x.count));for(let w=R,L=A;w<L;w+=3){let C=w,h=w+1,I=w+2;r=uc(this,g,t,n,u,p,m,C,h,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let _=Math.max(0,x.start),E=Math.min(c.count,x.start+x.count);for(let y=_,g=E;y<g;y+=3){let R=y,A=y+1,w=y+2;r=uc(this,o,t,n,u,p,m,R,A,w),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}};Ea=class extends zn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=on,p=on,m,f){super(null,o,l,c,u,p,r,s,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Aa=class extends Bi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new ke,gg=new ke,hc=[],xg=new cr,qy=new ke,ma=new cn,ga=new Kr,Ra=class extends cn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,qy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),xg.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(xg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),ga.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(n),t.ray.intersectsSphere(ga)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,no),gg.multiplyMatrices(n,no),ma.matrixWorld=gg,ma.raycast(t,hc);for(let o=0,l=hc.length;o<l;o++){let c=hc[o];c.instanceId=s,c.object=this,e.push(c)}hc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(r*this.count),r,this.count,su,ci));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Kr,Yy=new he(.5,.5),dc=new it,Qr=class{constructor(t=new Oi,e=new Oi,n=new Oi,r=new Oi,s=new Oi,o=new Oi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],p=s[4],m=s[5],f=s[6],x=s[7],_=s[8],E=s[9],y=s[10],g=s[11],R=s[12],A=s[13],w=s[14],L=s[15];if(r[0].setComponents(u-o,x-p,g-_,L-R).normalize(),r[1].setComponents(u+o,x+p,g+_,L+R).normalize(),r[2].setComponents(u+l,x+m,g+E,L+A).normalize(),r[3].setComponents(u-l,x-m,g-E,L-A).normalize(),n)r[4].setComponents(c,f,y,w).normalize(),r[5].setComponents(u-c,x-f,g-y,L-w).normalize();else if(r[4].setComponents(u-c,x-f,g-y,L-w).normalize(),e===yi)r[5].setComponents(u+c,x+f,g+y,L+w).normalize();else if(e===co)r[5].setComponents(c,f,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=Yy.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(dc.x=r.normal.x>0?t.max.x:t.min.x,dc.y=r.normal.y>0?t.max.y:t.min.y,dc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yg=new ke,Oc=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];yg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Qr),n[r].setFromProjectionMatrix(yg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Qr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ca=class extends zn{constructor(t=[],e=Fr,n,r,s,o,l,c,u,p){super(t,e,n,r,s,o,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ia=class extends zn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nr=class extends zn{constructor(t,e,n=zi,r,s,o,l=on,c=on,u,p=sr,m=1){if(p!==sr&&p!==pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,r,s,o,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Nr{constructor(t,e=zi,n=Fr,r,s,o=on,l=on,c,u=sr){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,n,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jr=class i extends ur{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],p=[],m=[],f=0,x=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Pn(u,3)),this.setAttribute("normal",new Pn(p,3)),this.setAttribute("uv",new Pn(m,2));function _(E,y,g,R,A,w,L,C,h,I,V){let U=w/h,G=L/I,Z=w/2,v=L/2,X=C/2,nt=h+1,J=I+1,$=0,j=0,K=new it;for(let ut=0;ut<J;ut++){let vt=ut*G-v;for(let Pt=0;Pt<nt;Pt++){let te=Pt*U-Z;K[E]=te*R,K[y]=vt*A,K[g]=X,u.push(K.x,K.y,K.z),K[E]=0,K[y]=0,K[g]=C>0?1:-1,p.push(K.x,K.y,K.z),m.push(Pt/h),m.push(1-ut/I),$+=1}}for(let ut=0;ut<I;ut++)for(let vt=0;vt<h;vt++){let Pt=f+vt+nt*ut,te=f+vt+nt*(ut+1),lt=f+(vt+1)+nt*(ut+1),at=f+(vt+1)+nt*ut;c.push(Pt,te,at),c.push(te,lt,at),j+=6}l.addGroup(x,j,V),x+=j,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Ad=class{static triangulate(t,e,n=2){return $y(t,e,n)}},Fa=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];vg(t),bg(n,t);let o=t.length;e.forEach(vg);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,bg(n,e[c]);let l=Ad.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Oa=class i extends ur{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,m=t/l,f=e/c,x=[],_=[],E=[],y=[];for(let g=0;g<p;g++){let R=g*f-o;for(let A=0;A<u;A++){let w=A*m-s;_.push(w,-R,0),E.push(0,0,1),y.push(A/l),y.push(1-g/c)}}for(let g=0;g<c;g++)for(let R=0;R<l;R++){let A=R+u*g,w=R+u*(g+1),L=R+1+u*(g+1),C=R+1+u*g;x.push(A,w,C),x.push(w,L,C)}this.setIndex(x),this.setAttribute("position",new Pn(_,3)),this.setAttribute("normal",new Pn(E,3)),this.setAttribute("uv",new Pn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};x0={clone:Rs,merge:Vn},d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hr=class extends Dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=h_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new he().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new de().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bc=class extends hr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ur=class extends Dr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends Ur{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ka=class extends Dr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=tu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kc=class extends Dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends Dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ts=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends ts{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Sd:s=t,l=2*e-n;break;case wd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sd:o=t,c=2*n-e;break;case wd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=o*p}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,x=this._weightNext,_=(n-e)/(r-e),E=_*_,y=E*_,g=-f*y+2*f*E-f*_,R=(1+f)*y+(-1.5-2*f)*E+(-.5+f)*_+1,A=(-1-x)*y+(1.5+x)*E+.5*_,w=x*y-x*E;for(let L=0;L!==l;++L)s[L]=g*o[p+L]+R*o[u+L]+A*o[c+L]+w*o[m+L];return s}},Vc=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),m=1-p;for(let f=0;f!==l;++f)s[f]=o[u+f]*m+o[c+f]*p;return s}},Gc=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends ts{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,m=this.outTangents;if(!p||!m){let _=(n-e)/(r-e),E=1-_;for(let y=0;y!==l;++y)s[y]=o[u+y]*E+o[c+y]*_;return s}let f=l*2,x=t-1;for(let _=0;_!==l;++_){let E=o[u+_],y=o[c+_],g=x*f+_*2,R=m[g],A=m[g+1],w=t*f+_*2,L=p[w],C=p[w+1],h=m_(n,e,R,L,r);s[_]=y0(h,E,A,C,y)}return s}};ai=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),mc(t.settings)&&(n.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break;case bd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;mc(this.settings)&&(Sg(this.settings.inTangents,t),Sg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;mc(this.settings)&&(wg(this.settings.inTangents,t),wg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){re("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){re("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&wy(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){re("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_c,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let m=l*n,f=m-n,x=m+n;for(let _=0;_!==n;++_){let E=e[m+_];if(E!==e[f+_]||E!==e[x+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let m=l*n,f=o*n;for(let x=0;x!==n;++x)e[f+x]=e[m+x]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,mc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ic;es=class extends ai{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ya;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};Xc.prototype.ValueTypeName="color";qc=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};qc.prototype.ValueTypeName="number";Yc=class extends ts{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)ar.slerpFlat(s,0,o,u-l,o,u,c);return s}},za=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends ai{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ya;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;$c=class extends ai{constructor(t,e,n,r){super(t,e,n,r)}};$c.prototype.ValueTypeName="vector";bc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Tg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Tg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Zc=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,o,l),s=!0},this.itemEnd=function(p){o++,r.onProgress!==void 0&&r.onProgress(p,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,m){return u.push(p,m),this},this.removeHandler=function(p){let m=u.indexOf(p);return m!==-1&&u.splice(m,2),this},this.getHandler=function(p){for(let m=0,f=u.length;m<f;m+=2){let x=u[m],_=u[m+1];if(x.global&&(x.lastIndex=0),x.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new Zc,go=class{constructor(t){this.manager=t!==void 0?t:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";ro=new WeakMap,Jc=class extends go{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=bc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let m=ro.get(o);m===void 0&&(m=[],ro.set(o,m)),m.push({onLoad:e,onError:r})}return o}let l=uo("img");function c(){p(),e&&e(this);let m=ro.get(this)||[];for(let f=0;f<m.length;f++){let x=m[f];x.onLoad&&x.onLoad(this)}ro.delete(this),s.manager.itemEnd(t)}function u(m){p(),r&&r(m),bc.remove(`image:${t}`);let f=ro.get(this)||[];for(let x=0;x<f.length;x++){let _=f[x];_.onError&&_.onError(m)}ro.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),bc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Ha=class extends go{constructor(t){super(t)}load(t,e,n,r){let s=new zn,o=new Jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},xo=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Va=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},vd=new ke,Eg=new it,Ag=new it,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eg),Ag.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ag),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===co||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gc=new it,xc=new ar,ir=new it,Wa=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gc,xc,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,ir.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gc,xc,ir),ir.x===1&&ir.y===1&&ir.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,ir.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Jr=new it,Rg=new he,Cg=new he,kn=class extends Wa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(Kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z)}getViewSize(t,e){return this.getViewBounds(t,Rg,Cg),e.subVectors(Cg,Rg)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kh*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rd=class extends Ga{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends xo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xa=class extends Wa{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Cd=class extends Ga{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},so=-90,oo=1,_o=class extends Hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kn(so,oo,t,e);r.layers=this.layers,this.add(r);let s=new kn(so,oo,t,e);s.layers=this.layers,this.add(s);let o=new kn(so,oo,t,e);o.layers=this.layers,this.add(o);let l=new kn(so,oo,t,e);l.layers=this.layers,this.add(l);let c=new kn(so,oo,t,e);c.layers=this.layers,this.add(c);let u=new kn(so,oo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,p]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,f,x),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Kc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},of="\\[\\]\\.:\\/",g_=new RegExp("["+of+"]","g"),af="[^"+of+"]",x_="[^"+of.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",af),__=/(WCOD+)?/.source.replace("WCOD",x_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),M_=new RegExp("^"+y_+__+v_+b_+"$"),S_=["material","materials","bones","map"],yc=["__proto__","constructor","prototype"],Id=class{constructor(t,e,n){let r=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g_,"")}static parseTrackName(t){let e=M_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);S_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(yc.includes(n)||yc.includes(e.objectIndex)||yc.includes(r)||yc.includes(s)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;re("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Id;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Gw=new Float32Array(1),ff=class ff{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};ff.prototype.isMatrix2=!0;Pd=ff;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function H0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function E_(i){let t=new WeakMap;function e(c,u){let p=c.array,m=c.usage,f=p.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,p,m),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let m=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,m);else{f.sort(r);let x=0;for(let _=1;_<f.length;_++){let E=f[x],y=f[_];y.start<=E.start+E.count+1?E.count=Math.max(E.count,y.start+y.count-E.start):(++x,f[x]=y)}f.length=x+1;for(let _=0,E=f.length;_<E;_++){let y=f[_];i.bufferSubData(p,y.start*m.BYTES_PER_ELEMENT,m,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:o,update:l}}function Gu(i,t,e){return new ol(i,{minFilter:Es,generateMipmaps:t,type:Hi,colorSpace:_a,depthBuffer:e})}function To(i,t,e){return new hr({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Ln,blending:ws,depthTest:!1,depthWrite:!1})}function v0(i){return To(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(i){return To(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function lM(){return To("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function uM(i,t,e,n,r,s){let o=new se(0),l=r===!0?0:1,c,u,p=null,m=0,f=null,x=new WeakMap,_=null;function E(L){let C=L.isScene===!0?L.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Fr||h===is||h===$a||h===Za)&&L.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=y(L):C=t.get(C)}return C}function y(L){let C=L.background,h=x.get(L);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(L,h));let I=L.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==I){let V=C.image;if(!(V&&(C.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;_===null&&(_=new xf(i)),h.renderTarget=_.fromTexture(C,I,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=I}return h.renderTarget.texture}function g(L){let C=!1,h=E(L);h===null?A(o,l):h&&h.isColor&&(A(h,1),C=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(L,C){let h=E(C);h&&h.isCubeTexture?(u===void 0&&(u=new cn(new jr(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:Rs(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,V,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cM.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(V0),u.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,(p!==h||m!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,m=h.version,f=i.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new cn(new Oa(2,2),new hr({name:"BackgroundMaterial",uniforms:Rs(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||m!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,m=h.version,f=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null))}function A(L,C){L.getRGB(zu,sf(i)),e.buffers.color.setClear(zu.r,zu.g,zu.b,C,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(L,C=1){o.set(L),l=C,A(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,A(o,l)},render:g,addToRenderList:R,dispose:w}}function hM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function l(G,Z,v,X,nt){let J=!1,$=m(G,X,v,Z);s!==$&&(s=$,u(s.object)),J=x(G,X,v,nt),J&&_(G,X,v,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,w(G,Z,v,X),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return i.createVertexArray()}function u(G){return i.bindVertexArray(G)}function p(G){return i.deleteVertexArray(G)}function m(G,Z,v,X){let nt=X.wireframe===!0,J=n[Z.id];J===void 0&&(J={},n[Z.id]=J);let $=G.isInstancedMesh===!0?G.id:0,j=J[$];j===void 0&&(j={},J[$]=j);let K=j[v.id];K===void 0&&(K={},j[v.id]=K);let ut=K[nt];return ut===void 0&&(ut=f(c()),K[nt]=ut),ut}function f(G){let Z=[],v=[],X=[];for(let nt=0;nt<e;nt++)Z[nt]=0,v[nt]=0,X[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:v,attributeDivisors:X,object:G,attributes:{},index:null}}function x(G,Z,v,X){let nt=s.attributes,J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=nt[K],Pt=J[K];if(Pt===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(Pt=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(Pt=G.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;$++}return s.attributesNum!==$||s.index!==X}function _(G,Z,v,X){let nt={},J=Z.attributes,$=0,j=v.getAttributes();for(let K in j)if(j[K].location>=0){let vt=J[K];vt===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(vt=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(vt=G.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),nt[K]=Pt,$++}s.attributes=nt,s.attributesNum=$,s.index=X}function E(){let G=s.newAttributes;for(let Z=0,v=G.length;Z<v;Z++)G[Z]=0}function y(G){g(G,0)}function g(G,Z){let v=s.newAttributes,X=s.enabledAttributes,nt=s.attributeDivisors;v[G]=1,X[G]===0&&(i.enableVertexAttribArray(G),X[G]=1),nt[G]!==Z&&(i.vertexAttribDivisor(G,Z),nt[G]=Z)}function R(){let G=s.newAttributes,Z=s.enabledAttributes;for(let v=0,X=Z.length;v<X;v++)Z[v]!==G[v]&&(i.disableVertexAttribArray(v),Z[v]=0)}function A(G,Z,v,X,nt,J,$){$===!0?i.vertexAttribIPointer(G,Z,v,nt,J):i.vertexAttribPointer(G,Z,v,X,nt,J)}function w(G,Z,v,X){E();let nt=X.attributes,J=v.getAttributes(),$=Z.defaultAttributeValues;for(let j in J){let K=J[j];if(K.location>=0){let ut=nt[j];if(ut===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(ut=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(ut=G.instanceColor)),ut!==void 0){let vt=ut.normalized,Pt=ut.itemSize,te=t.get(ut);if(te===void 0)continue;let lt=te.buffer,at=te.type,Vt=te.bytesPerElement,Yt=at===i.INT||at===i.UNSIGNED_INT||ut.gpuType===nu;if(ut.isInterleavedBufferAttribute){let Dt=ut.data,ue=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,je=ut.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)g(K.location+_t,Dt.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<K.locationSize;_t++)y(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let _t=0;_t<K.locationSize;_t++)A(K.location+_t,Pt/K.locationSize,at,vt,ue*Vt,(je+Pt/K.locationSize*_t)*Vt,Yt)}else{if(ut.isInstancedBufferAttribute){for(let Dt=0;Dt<K.locationSize;Dt++)g(K.location+Dt,ut.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<K.locationSize;Dt++)y(K.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Dt=0;Dt<K.locationSize;Dt++)A(K.location+Dt,Pt/K.locationSize,at,vt,Pt*Vt,Pt/K.locationSize*Dt*Vt,Yt)}}else if($!==void 0){let vt=$[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}R()}function L(){V();for(let G in n){let Z=n[G];for(let v in Z){let X=Z[v];for(let nt in X){let J=X[nt];for(let $ in J)p(J[$].object),delete J[$];delete X[nt]}}delete n[G]}}function C(G){if(n[G.id]===void 0)return;let Z=n[G.id];for(let v in Z){let X=Z[v];for(let nt in X){let J=X[nt];for(let $ in J)p(J[$].object),delete J[$];delete X[nt]}}delete n[G.id]}function h(G){for(let Z in n){let v=n[Z];for(let X in v){let nt=v[X];if(nt[G.id]===void 0)continue;let J=nt[G.id];for(let $ in J)p(J[$].object),delete J[$];delete nt[G.id]}}}function I(G){for(let Z in n){let v=n[Z],X=G.isInstancedMesh===!0?G.id:0,nt=v[X];if(nt!==void 0){for(let J in nt){let $=nt[J];for(let j in $)p($[j].object),delete $[j];delete nt[J]}delete v[X],Object.keys(v).length===0&&delete n[Z]}}}function V(){U(),o=!0,s!==r&&(s=r,u(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:V,resetDefaultState:U,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfObject:I,releaseStatesOfProgram:h,initAttributes:E,enableAttribute:y,disableUnusedAttributes:R}}function dM(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let x=0;x<p;x++)f+=u[x];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function fM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Vi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let I=h===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Qn&&h!==ci&&!I&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(ae("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:w,maxSamples:L,samples:C}}function pM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Oi,l=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let x=m.length!==0||f||n!==0||r;return r=f,n=m.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,f){e=p(m,f,0)},this.setState=function(m,f,x){let _=m.clippingPlanes,E=m.clipIntersection,y=m.clipShadows,g=i.get(m);if(!r||_===null||_.length===0||s&&!y)s?p(null):u();else{let R=s?0:n,A=R*4,w=g.clippingState||null;c.value=w,w=p(_,f,A,x);for(let L=0;L!==A;++L)w[L]=e[L];g.clippingState=w,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=R}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(m,f,x,_){let E=m!==null?m.length:0,y=null;if(E!==0){if(y=c.value,_!==!0||y===null){let g=x+E*4,R=f.matrixWorldInverse;l.getNormalMatrix(R),(y===null||y.length<g)&&(y=new Float32Array(g));for(let A=0,w=x;A!==E;++A,w+=4)o.copy(m[A]).applyMatrix4(R,l),o.normal.toArray(y,w),y[w+3]=o.constant}c.value=y,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,y}}function vM(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function bM(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function MM(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gM}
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
	`)}function SM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,x=!1){return f==null?null:x?o(f):s(f)}function s(f){if(f&&f.isTexture){let x=f.mapping;if(x===$a||x===Za)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let E=new ol(_.height);return E.fromEquirectangularTexture(i,f),t.set(f,E),f.addEventListener("dispose",u),l(E.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let x=f.mapping,_=x===$a||x===Za,E=x===Fr||x===is;if(_||E){let y=e.get(f),g=y!==void 0?y.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new wo(i)),y=_?n.fromEquirectangular(f,y):n.fromCubemap(f,y),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),y.texture;if(y!==void 0)return y.texture;{let R=f.image;return _&&R&&R.height>0||E&&R&&c(R)?(n===null&&(n=new wo(i)),y=_?n.fromEquirectangular(f):n.fromCubemap(f),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),f.addEventListener("dispose",p),y.texture):null}}}return f}function l(f,x){return x===$a?f.mapping=Fr:x===Za&&(f.mapping=is),f}function c(f){let x=0,_=6;for(let E=0;E<_;E++)f[E]!==void 0&&x++;return x===_}function u(f){let x=f.target;x.removeEventListener("dispose",u);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function p(f){let x=f.target;x.removeEventListener("dispose",p);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function wM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&_i("WebGLRenderer: "+n+" extension not supported."),r}}}function TM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let y in _.attributes)t.remove(_.attributes[y]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let E=s.get(_);E&&(t.remove(E),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,E){return r[E.id]!==void 0||(E.addEventListener("dispose",l),r[E.id]=new WeakRef(E),o.register(E,E.id,E),e.memory.geometries++),E}function p(_){let E=_.attributes;for(let y in E)t.update(E[y],i.ARRAY_BUFFER)}function m(_){let E=_.index,y=_.attributes.position,g=0;if(y===void 0)return;let R=E!==null?E.count:y.count-1,A=y.count>=65535?Ta:wa,w=new A(Math.ceil(R/3)*6,1),L=w.array;if(E!==null){let h=E.array;g=E.version;for(let I=0,V=0;I<R;I+=3){let U=h[I+0],G=h[I+1],Z=h[I+2];L[V++]=U,L[V++]=G,L[V++]=G,L[V++]=Z,L[V++]=Z,L[V++]=U}}else{g=y.version;for(let h=0,I=0;h<R;h+=3){let V=h+0,U=h+1,G=h+2;L[I++]=V,L[I++]=U,L[I++]=U,L[I++]=G,L[I++]=G,L[I++]=V}}w.version=g;let C=s.get(_);C&&t.remove(C),s.set(_,w)}function f(_){let E=s.get(_);if(E){let y=_.index;y!==null&&E.version<y.version&&m(_)}else m(_);return s.get(_)}function x(){for(let _ in r){let E=r[_].deref();E!==void 0&&c(E)}}return{get:u,update:p,getWireframeAttribute:f,dispose:x}}function EM(i,t,e){let n;function r(m){n=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,f){i.drawElements(n,f,s,m*o),e.update(f,n,1)}function u(m,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,m*o,x),e.update(f,n,x))}function p(m,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,m,0,x);let E=0;for(let y=0;y<x;y++)E+=f[y];e.update(E,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function AM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function RM(i,t,e){let n=new WeakMap,r=new Ve;function s(o,l,c){let u=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==m){let V=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",V)};f!==void 0&&f.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],R=l.morphAttributes.color||[],A=0;x===!0&&(A=1),_===!0&&(A=2),E===!0&&(A=3);let w=l.attributes.position.count*A,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let C=new Float32Array(w*L*4*m),h=new ba(C,w,L,m);h.type=ci,h.needsUpdate=!0;let I=A*4;for(let U=0;U<m;U++){let G=y[U],Z=g[U],v=R[U],X=w*L*4*U;for(let nt=0;nt<G.count;nt++){let J=nt*I;x===!0&&(r.fromBufferAttribute(G,nt),C[X+J+0]=r.x,C[X+J+1]=r.y,C[X+J+2]=r.z,C[X+J+3]=0),_===!0&&(r.fromBufferAttribute(Z,nt),C[X+J+4]=r.x,C[X+J+5]=r.y,C[X+J+6]=r.z,C[X+J+7]=0),E===!0&&(r.fromBufferAttribute(v,nt),C[X+J+8]=r.x,C[X+J+9]=r.y,C[X+J+10]=r.z,C[X+J+11]=v.itemSize===4?r.w:1)}}f={count:m,texture:h,size:new he(w,L)},n.set(l,f),l.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let E=0;E<u.length;E++)x+=u[E];let _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function CM(i,t,e,n,r){let s=new WeakMap;function o(u){let p=r.render.frame,m=u.geometry,f=t.get(u,m);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let x=u.skeleton;s.get(x)!==p&&(x.update(),s.set(x,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:o,dispose:l}}function PM(i,t,e,n,r,s){let o=new oi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new ur;p.setAttribute("position",new Pn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Pn([0,2,0,0,2,0],2));let m=new Bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cn(p,m),x=new Xa(-1,1,1,-1,0,1),_=null,E=null,y=!1,g,R=null,A=[],w=!1,L=performance.now();this.setSize=function(C,h){o.setSize(C,h),l!==null&&l.setSize(C,h),c!==null&&c.setSize(C,h);for(let I=0;I<A.length;I++){let V=A[I];V.setSize&&V.setSize(C,h)}},this.setEffects=function(C){A=C,w=A.length>0&&A[0].isRenderPass===!0;let h=o.width,I=o.height;A.length>0&&l===null&&(l=new oi(h,I,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),c=new oi(h,I,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let V=r===!0&&A.some(U=>U.needsDepthTexture===!0);V!==(o.depthTexture!==null)&&(V===!0&&u===null&&(u=new Nr(h,I),s===!0&&(u.format=pr,u.type=As)),o.dispose(),o.depthTexture=V?u:null,o.resolveDepthBuffer=V,o.storeMultisampledDepthBuffer=V);for(let U=0;U<A.length;U++){let G=A[U];G.setSize&&G.setSize(h,I),V&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(u)}},this.begin=function(C,h){if(y||C.toneMapping===fr&&A.length===0)return!1;if(R=h,h!==null){let I=h.width,V=h.height;(o.width!==I||o.height!==V)&&this.setSize(I,V)}return w===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=fr,!0},this.hasRenderPass=function(){return w},this.end=function(C){C.toneMapping=g,y=!0;let h=performance.now(),I=(h-L)/1e3;L=h;let V=o,U=l;for(let G=0;G<A.length;G++){let Z=A[G];Z.enabled!==!1&&(Z.render(C,U,V,I),Z.needsSwap!==!1&&(V=U,U=U===l?c:l))}if(_!==C.outputColorSpace||E!==C.toneMapping){_=C.outputColorSpace,E=C.toneMapping,m.defines={},Se.getTransfer(_)===Ne&&(m.defines.SRGB_TRANSFER="");let G=IM[E];G&&(m.defines[G]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=V.texture,C.setRenderTarget(R),C.render(f,x),R=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),m.dispose()}}function Eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=w0[r];if(s===void 0&&(s=new Float32Array(r),w0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xu(i,t){let e=T0[t];e===void 0&&(e=new Int32Array(t),T0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function LM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function DM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function NM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function UM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function FM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;R0.set(n),i.uniformMatrix2fv(this.addr,!1,R0),yn(e,n)}}function OM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),yn(e,n)}}function BM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(xn(e,n))return;E0.set(n),i.uniformMatrix4fv(this.addr,!1,E0),yn(e,n)}}function kM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function HM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function VM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function GM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function WM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function XM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function qu(i){return i.version===0&&(i.compareFunction=tf,i.needsUpdate=!0),i}function YM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=qu(q0):s=X0,e.setTexture2D(t||s,r)}function $M(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Z0,r)}function ZM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=qu(Y0):s=J0,e.setTextureCube(t||s,r)}function JM(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$0,r)}function KM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return NM;case 35666:return UM;case 35674:return FM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return kM;case 35667:case 35671:return zM;case 35668:case 35672:return HM;case 35669:case 35673:return VM;case 5125:return GM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return JM}}function QM(i,t){i.uniform1fv(this.addr,t)}function jM(i,t){let e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function tS(i,t){let e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function eS(i,t){let e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function nS(i,t){let e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iS(i,t){let e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rS(i,t){let e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sS(i,t){i.uniform1iv(this.addr,t)}function oS(i,t){i.uniform2iv(this.addr,t)}function aS(i,t){i.uniform3iv(this.addr,t)}function lS(i,t){i.uniform4iv(this.addr,t)}function cS(i,t){i.uniform1uiv(this.addr,t)}function uS(i,t){i.uniform2uiv(this.addr,t)}function hS(i,t){i.uniform3uiv(this.addr,t)}function dS(i,t){i.uniform4uiv(this.addr,t)}function fS(i,t,e){let n=this.cache,r=t.length,s=Xu(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=qu(q0):o=X0;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function pS(i,t,e){let n=this.cache,r=t.length,s=Xu(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Z0,s[o])}function mS(i,t,e){let n=this.cache,r=t.length,s=Xu(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qu(Y0):o=J0;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function gS(i,t,e){let n=this.cache,r=t.length,s=Xu(e,r);xn(n,s)||(i.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||$0,s[o])}function xS(i){switch(i){case 5126:return QM;case 35664:return jM;case 35665:return tS;case 35666:return eS;case 35674:return nS;case 35675:return iS;case 35676:return rS;case 5124:case 35670:return sS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return uS;case 36295:return hS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}function C0(i,t){i.seq.push(t),i.map[t.id]=t}function yS(i,t,e){let n=i.name,r=n.length;for(mf.lastIndex=0;;){let s=mf.exec(n),o=mf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){C0(e,u===void 0?new yf(l,i,t):new _f(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new vf(l),C0(e,m)),e=m}}}function I0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function bS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function MS(i){Se._getMatrix(P0,Se.workingColorSpace,i);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case va:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function L0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+bS(i.getShaderSource(t),l)}else return s}function SS(i,t){let e=MS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function TS(i,t){let e=wS[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ES(){Se.getLuminanceCoefficients(Hu);let i=Hu.x.toFixed(4),t=Hu.y.toFixed(4),e=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function RS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function CS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function sl(i){return i!==""}function D0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function bf(i){return i.replace(IS,PS)}function PS(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bf(e)}function U0(i){return i.replace(LS,DS)}function DS(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function US(i){return NS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function OS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":FS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function kS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":BS[i.combine]||"ENVMAP_BLENDING_NONE"}function zS(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=US(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=OS(e),m=kS(e),f=AS(e),x=RS(s),_=r.createProgram(),E,y,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sl).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sl).join(`
`),y.length>0&&(y+=`
`)):(E=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),y=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fr?"#define TONE_MAPPING":"",e.toneMapping!==fr?ye.tonemapping_pars_fragment:"",e.toneMapping!==fr?TS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,SS("linearToOutputTexel",e.outputColorSpace),ES(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),o=bf(o),o=D0(o,e),o=N0(o,e),l=bf(l),l=D0(l,e),l=N0(l,e),o=U0(o),l=U0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,E=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",e.glslVersion===ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let R=g+E+o,A=g+y+l,w=I0(r,r.VERTEX_SHADER,R),L=I0(r,r.FRAGMENT_SHADER,A);r.attachShader(_,w),r.attachShader(_,L),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(_)||"",Z=r.getShaderInfoLog(w)||"",v=r.getShaderInfoLog(L)||"",X=G.trim(),nt=Z.trim(),J=v.trim(),$=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,L);else{let K=L0(r,w,"vertex"),ut=L0(r,L,"fragment");re("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+K+`
`+ut)}else X!==""?ae("WebGLProgram: Program Info Log:",X):(nt===""||J==="")&&(j=!1);j&&(U.diagnostics={runnable:$,programLog:X,vertexShader:{log:nt,prefix:E},fragmentShader:{log:J,prefix:y}})}r.deleteShader(w),r.deleteShader(L),h=new So(r,_),I=CS(r,_)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let I;this.getAttributes=function(){return I===void 0&&C(this),I};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(_,_S)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=L,this}function VS(i){return i===rs||i===tl||i===el}function GS(i,t,e,n,r,s){let o=new Ma,l=new Mf,c=new Set,u=[],p=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,I,V,U,G,Z){let v=U.fog,X=G.geometry,nt=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,J=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,$=t.get(h.envMap||nt,J),j=f[h.type],K=n.precision;h.precision!==null&&(K=n.getMaxPrecision(h.precision),K!==h.precision&&ae("WebGLProgram.getParameters:",h.precision,"not supported, using",K,"instead."));let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=ut!==void 0?ut.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let te,lt,at,Vt;if(j){let It=gr[j];te=It.vertexShader,lt=It.fragmentShader}else{te=h.vertexShader,lt=h.fragmentShader;let It=l.getVertexShaderStage(h),le=l.getFragmentShaderStage(h);l.update(h,It,le),at=It.id,Vt=le.id}let Yt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),ue=G.isInstancedMesh===!0,je=G.isBatchedMesh===!0,_t=!!h.map,Ie=!!h.matcap,ge=!!$,fe=ge&&$.isPMREMTexture===!0,un=!!h.aoMap,Ge=!!h.lightMap,wn=!!h.bumpMap&&h.wireframe===!1,Oe=!!h.normalMap,jn=!!h.displacementMap,dn=!!h.emissiveMap,Gn=!!h.metalnessMap,Wn=!!h.roughnessMap,Tn=h.anisotropy>0,z=h.clearcoat>0,vn=h.diffuseRoughness>0,Re=h.dispersion>0,Pe=h.retroreflectivity>0,Et=h.iridescence>0,tn=h.sheen>0,Kt=h.transmission>0,oe=Tn&&!!h.anisotropyMap,P=z&&!!h.clearcoatMap,M=z&&!!h.clearcoatNormalMap,W=z&&!!h.clearcoatRoughnessMap,ht=vn&&!!h.diffuseRoughnessMap,dt=Et&&!!h.iridescenceMap,Mt=Et&&!!h.iridescenceThicknessMap,At=tn&&!!h.sheenColorMap,ot=tn&&!!h.sheenRoughnessMap,ct=!!h.specularMap,Tt=!!h.specularColorMap,Nt=!!h.specularIntensityMap,N=Kt&&!!h.transmissionMap,st=Kt&&!!h.thicknessMap,xt=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Lt=!!h.alphaHash,Ot=!!h.extensions,yt=fr;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ee=fe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Wt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:te,fragmentShader:lt,defines:h.defines,customVertexShaderID:at,customFragmentShaderID:Vt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:K,batching:je,batchingColor:je&&G._colorsTexture!==null,instancing:ue,instancingColor:ue&&G.instanceColor!==null,instancingMorph:ue&&G.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:Ie,envMap:ge,envMapMode:ge&&$.mapping,envMapPMREM:fe,envMapMaxLod:fe?ee.length-1:null,envMapSize:fe?ee[0].width:null,aoMap:un,lightMap:Ge,bumpMap:wn,normalMap:Oe,displacementMap:jn,emissiveMap:dn,normalMapObjectSpace:Oe&&h.normalMapType===t0,normalMapTangentSpace:Oe&&h.normalMapType===nl,packedNormalMap:Oe&&h.normalMapType===nl&&VS(h.normalMap.format),metalnessMap:Gn,roughnessMap:Wn,anisotropy:Tn,anisotropyMap:oe,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:vn,diffuseRoughnessMap:ht,dispersion:Re,retroreflection:Pe,iridescence:Et,iridescenceMap:dt,iridescenceThicknessMap:Mt,sheen:tn,sheenColorMap:At,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Tt,specularIntensityMap:Nt,transmission:Kt,transmissionMap:N,thicknessMap:st,gradientMap:xt,opaque:h.transparent===!1&&h.blending===bo&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Lt,combine:h.combine,mapUv:_t&&x(h.map.channel),aoMapUv:un&&x(h.aoMap.channel),lightMapUv:Ge&&x(h.lightMap.channel),bumpMapUv:wn&&x(h.bumpMap.channel),normalMapUv:Oe&&x(h.normalMap.channel),displacementMapUv:jn&&x(h.displacementMap.channel),emissiveMapUv:dn&&x(h.emissiveMap.channel),metalnessMapUv:Gn&&x(h.metalnessMap.channel),roughnessMapUv:Wn&&x(h.roughnessMap.channel),anisotropyMapUv:oe&&x(h.anisotropyMap.channel),clearcoatMapUv:P&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:M&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(h.sheenRoughnessMap.channel),specularMapUv:ct&&x(h.specularMap.channel),specularColorMapUv:Tt&&x(h.specularColorMap.channel),specularIntensityMapUv:Nt&&x(h.specularIntensityMap.channel),transmissionMapUv:N&&x(h.transmissionMap.channel),thicknessMapUv:st&&x(h.thicknessMap.channel),alphaMapUv:St&&x(h.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Oe||Tn),vertexNormals:!!X.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(_t||St),fog:!!v,useFog:h.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||X.attributes.normal===void 0&&Oe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Dt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(It=>It.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Se.getTransfer(h.map.colorSpace)===Ne,decodeVideoTextureEmissive:dn&&h.emissiveMap.isVideoTexture===!0&&Se.getTransfer(h.emissiveMap.colorSpace)===Ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===li,flipSided:h.side===Ln,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ot&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&h.extensions.multiDraw===!0||je)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function E(h){let I=[];if(h.shaderID?I.push(h.shaderID):(I.push(h.customVertexShaderID),I.push(h.customFragmentShaderID)),h.defines!==void 0)for(let V in h.defines)I.push(V),I.push(h.defines[V]);return h.isRawShaderMaterial===!1&&(y(I,h),g(I,h)),I.push(h.customProgramCacheKey),I.join()}function y(h,I){h.push(I.precision),h.push(I.outputColorSpace),h.push(I.envMapMode),h.push(I.envMapPMREM),h.push(I.envMapMaxLod),h.push(I.envMapSize),h.push(I.mapUv),h.push(I.alphaMapUv),h.push(I.lightMapUv),h.push(I.aoMapUv),h.push(I.bumpMapUv),h.push(I.normalMapUv),h.push(I.displacementMapUv),h.push(I.emissiveMapUv),h.push(I.metalnessMapUv),h.push(I.roughnessMapUv),h.push(I.anisotropyMapUv),h.push(I.clearcoatMapUv),h.push(I.clearcoatNormalMapUv),h.push(I.clearcoatRoughnessMapUv),h.push(I.diffuseRoughnessMapUv),h.push(I.iridescenceMapUv),h.push(I.iridescenceThicknessMapUv),h.push(I.sheenColorMapUv),h.push(I.sheenRoughnessMapUv),h.push(I.specularMapUv),h.push(I.specularColorMapUv),h.push(I.specularIntensityMapUv),h.push(I.transmissionMapUv),h.push(I.thicknessMapUv),h.push(I.combine),h.push(I.fogExp2),h.push(I.sizeAttenuation),h.push(I.morphTargetsCount),h.push(I.numSunLights),h.push(I.numDirLights),h.push(I.numPointLights),h.push(I.numSpotLights),h.push(I.numSpotLightMaps),h.push(I.numHemiLights),h.push(I.numRectAreaLights),h.push(I.numSunLightShadows),h.push(I.numDirLightShadows),h.push(I.numPointLightShadows),h.push(I.numSpotLightShadows),h.push(I.numSpotLightShadowsWithMaps),h.push(I.numLightProbeGrids),h.push(I.shadowMapType),h.push(I.toneMapping),h.push(I.numClippingPlanes),h.push(I.numClipIntersection),h.push(I.depthPacking)}function g(h,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.diffuseRoughness&&o.enable(25),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function R(h){let I=f[h.type],V;if(I){let U=gr[I];V=x0.clone(U.uniforms)}else V=h.uniforms;return V}function A(h,I){let V=p.get(I);return V!==void 0?++V.usedTimes:(V=new zS(i,I,h,r),u.push(V),p.set(I,V)),V}function w(h){if(--h.usedTimes===0){let I=u.indexOf(h);u[I]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function L(h){l.remove(h)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:R,acquireProgram:A,releaseProgram:w,releaseShaderCache:L,programs:u,dispose:C}}function WS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function XS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let x=0;return f.isInstancedMesh&&(x+=2),f.isSkinnedMesh&&(x+=1),x}function l(f,x,_,E,y,g){let R=i[t];return R===void 0?(R={id:f.id,object:f,geometry:x,material:_,materialVariant:o(f),groupOrder:E,renderOrder:f.renderOrder,z:y,group:g},i[t]=R):(R.id=f.id,R.object=f,R.geometry=x,R.material=_,R.materialVariant=o(f),R.groupOrder=E,R.renderOrder=f.renderOrder,R.z=y,R.group=g),t++,R}function c(f,x,_,E,y,g,R){R.reversedDepth===!0&&(y=-y);let A=l(f,x,_,E,y,g);_.transmission>0?n.push(A):_.transparent===!0?r.push(A):e.push(A)}function u(f,x,_,E,y,g){let R=l(f,x,_,E,y,g);_.transmission>0?n.unshift(R):_.transparent===!0?r.unshift(R):e.unshift(R)}function p(f,x){e.length>1&&e.sort(f||XS),n.length>1&&n.sort(x||O0),r.length>1&&r.sort(x||O0)}function m(){for(let f=t,x=i.length;f<x;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:m,sort:p}}function qS(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new B0,i.set(n,[o])):r>=s.length?(o=new B0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function YS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new se};break;case"SpotLight":e={position:new it,direction:new it,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function $S(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function JS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function KS(i){let t=new YS,e=$S(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new ke,o=new ke;function l(u){let p=0,m=0,f=0,x=0,_=0,E=0,y=0,g=0,R=0,A=0,w=0,L=0,C=0,h=0,I=0,V=0;u.sort(JS);for(let G=0,Z=u.length;G<Z;G++){let v=u[G],X=v.color,nt=v.intensity,J=v.distance,$=null;if(v.shadow&&v.shadow.map&&(v.shadow.map.texture.format===rs?$=v.shadow.map.texture:$=v.shadow.map.depthTexture||v.shadow.map.texture),v.isAmbientLight)p+=X.r*nt,m+=X.g*nt,f+=X.b*nt;else if(v.isSunLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=$;let vt=K.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[E+Pt]=K.getMatrix(Pt),n.sunShadowCascade[E+Pt]=K._cascadeData[Pt];E+=vt,_++}n.sun[x]=j,x++}else if(v.isDirectionalLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.directionalShadow[y]=ut,n.directionalShadowMap[y]=$,n.directionalShadowMatrix[y]=v.shadow.matrix,L++}n.directional[y]=j,y++}else if(v.isSpotLight){let j=t.get(v);j.position.setFromMatrixPosition(v.matrixWorld),j.color.copy(X).multiplyScalar(nt),j.distance=J,j.coneCos=Math.cos(v.angle),j.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),j.decay=v.decay,n.spot[R]=j;let K=v.shadow;if(v.map&&(n.spotLightMap[I]=v.map,I++,K.updateMatrices(v),v.castShadow&&V++),n.spotLightMatrix[R]=K.matrix,v.castShadow){let ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,n.spotShadow[R]=ut,n.spotShadowMap[R]=$,h++}R++}else if(v.isRectAreaLight){let j=t.get(v);j.color.copy(X).multiplyScalar(nt),j.halfWidth.set(v.width*.5,0,0),j.halfHeight.set(0,v.height*.5,0),n.rectArea[A]=j,A++}else if(v.isPointLight){let j=t.get(v);if(j.color.copy(v.color).multiplyScalar(v.intensity),j.distance=v.distance,j.decay=v.decay,v.castShadow){let K=v.shadow,ut=e.get(v);ut.shadowIntensity=K.intensity,ut.shadowBias=K.bias,ut.shadowNormalBias=K.normalBias,ut.shadowRadius=K.radius,ut.shadowMapSize=K.mapSize,ut.shadowCameraNear=K.camera.near,ut.shadowCameraFar=K.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=v.shadow.matrix,C++}n.point[g]=j,g++}else if(v.isHemisphereLight){let j=t.get(v);j.skyColor.copy(v.color).multiplyScalar(nt),j.groundColor.copy(v.groundColor).multiplyScalar(nt),n.hemi[w]=j,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=f;let U=n.hash;(U.sunLength!==x||U.directionalLength!==y||U.pointLength!==g||U.spotLength!==R||U.rectAreaLength!==A||U.hemiLength!==w||U.numSunShadows!==_||U.numDirectionalShadows!==L||U.numPointShadows!==C||U.numSpotShadows!==h||U.numSpotMaps!==I)&&(n.sun.length=x,n.directional.length=y,n.spot.length=R,n.rectArea.length=A,n.point.length=g,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+I-V,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=V,U.sunLength=x,U.directionalLength=y,U.pointLength=g,U.spotLength=R,U.rectAreaLength=A,U.hemiLength=w,U.numSunShadows=_,U.numDirectionalShadows=L,U.numPointShadows=C,U.numSpotShadows=h,U.numSpotMaps=I,n.version=ZS++)}function c(u,p){let m=0,f=0,x=0,_=0,E=0,y=0,g=p.matrixWorldInverse;for(let R=0,A=u.length;R<A;R++){let w=u[R];if(w.isSunLight){let L=n.sun[m];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(g),m++}else if(w.isDirectionalLight){let L=n.directional[f];L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),f++}else if(w.isSpotLight){let L=n.spot[_];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let L=n.rectArea[E];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(o),L.halfHeight.applyMatrix4(o),E++}else if(w.isPointLight){let L=n.point[x];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(g),x++}else if(w.isHemisphereLight){let L=n.hemi[y];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(g),y++}}}return{setup:l,setupView:c,state:n}}function k0(i){let t=new KS(i),e=[],n=[],r=[];function s(m){p.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function l(m){n.push(m)}function c(){t.setup(e),r.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function u(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function QS(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new k0(i),t.set(r,[l])):s>=o.length?(l=new k0(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function iw(i,t,e){let n=new Qr,r=new he,s=new he,o=new Ve,l=new kc,c=new zc,u={},p=e.maxTextureSize,m={[dr]:Ln,[Ln]:dr,[li]:li},f=new hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:jS,fragmentShader:tw}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let _=new ur;_.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new cn(_,f),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let g=this.type;this.render=function(C,h,I){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||C.length===0)return;this.type===jc&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let V=i.getRenderTarget(),U=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ws),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let v=g!==this.type;v&&h.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(nt=>nt.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,nt=C.length;X<nt;X++){let J=C[X],$=J.shadow;if($===void 0){ae("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let j=$.getFrameExtents();r.multiply(j),s.copy($.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,$.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||v===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===vo){if(J.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new oi(r.x,r.y,{format:rs,type:Hi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new Nr(r.x,r.y,ci),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=sr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on}else J.isPointLight?($.map=new ol(r.x),$.map.depthTexture=new Pa(r.x,zi)):($.map=new oi(r.x,r.y),$.map.depthTexture=new Nr(r.x,r.y,zi)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=sr,this.type===qa?($.map.depthTexture.compareFunction=K?jd:Qd,$.map.depthTexture.minFilter=Zn,$.map.depthTexture.magFilter=Zn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ut=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,I);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:I.layers;for(let Pt=0;Pt<ut;Pt++){let te=$.getCamera(Pt);if(J.isPointLight){let lt=$.camera,at=$.matrix,Vt=J.distance||lt.far;Vt!==lt.far&&(lt.far=Vt,lt.updateProjectionMatrix()),rl.setFromMatrixPosition(J.matrixWorld),lt.position.copy(rl),gf.copy(lt.position),gf.add(ew[Pt]),lt.up.copy(nw[Pt]),lt.lookAt(gf),lt.updateMatrixWorld(),at.makeTranslation(-rl.x,-rl.y,-rl.z),z0.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(z0,lt.coordinateSystem,lt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget($.map),i.clear());let lt=$.getViewport(Pt);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),Z.viewport(o)}n=$.getFrustum(Pt),w(h,I,te,J,vt,this.type)}$.isPointLightShadow!==!0&&this.type===vo&&R($,I),$.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(V,U,G)};function R(C,h){let I=t.update(E);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null?C.mapPass=new oi(r.x,r.y,{format:rs,type:Hi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(h,null,I,f,E,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value.set(C.map.width,C.map.height),x.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(h,null,I,x,E,null)}function A(C,h,I,V){let U=null,G=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(G!==void 0)U=G;else if(U=I.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Z=U.uuid,v=h.uuid,X=u[Z];X===void 0&&(X={},u[Z]=X);let nt=X[v];nt===void 0&&(nt=U.clone(),X[v]=nt,h.addEventListener("dispose",L)),U=nt}if(U.visible=h.visible,U.wireframe=h.wireframe,V===vo?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:m[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,I.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=I}return U}function w(C,h,I,V,U,G){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&G===vo)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let X=t.update(C),nt=C.material;if(Array.isArray(nt)){let J=X.groups;for(let $=0,j=J.length;$<j;$++){let K=J[$],ut=nt[K.materialIndex];if(ut&&ut.visible){let vt=A(C,ut,V,G);C.onBeforeShadow(i,C,h,I,X,vt,K),i.renderBufferDirect(I,null,X,vt,C,K),C.onAfterShadow(i,C,h,I,X,vt,K)}}}else if(nt.visible){let J=A(C,nt,V,G);C.onBeforeShadow(i,C,h,I,X,J,null),i.renderBufferDirect(I,null,X,J,C,null),C.onAfterShadow(i,C,h,I,X,J,null)}}let v=C.children;for(let X=0,nt=v.length;X<nt;X++)w(v[X],h,I,V,U,G)}function L(C){C.target.removeEventListener("dispose",L);for(let I in u){let V=u[I],U=C.target.uuid;U in V&&(V[U].dispose(),delete V[U])}}}function rw(i,t){function e(){let N=!1,st=new Ve,xt=null,St=new Ve(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,Ot,yt,ee){ee===!0&&(Ct*=yt,Lt*=yt,Ot*=yt),st.set(Ct,Lt,Ot,yt),St.equals(st)===!1&&(i.clearColor(Ct,Lt,Ot,yt),St.copy(st))},reset:function(){N=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,xt=null,St=null,Ct=null;return{setReversed:function(Lt){if(st!==Lt){let Ot=t.get("EXT_clip_control");Lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let yt=Ct;Ct=null,this.setClear(yt)}},getReversed:function(){return st},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Lt){xt!==Lt&&!N&&(i.depthMask(Lt),xt=Lt)},setFunc:function(Lt){if(st&&(Lt=h0[Lt]),St!==Lt){switch(Lt){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case lo:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,xt=null,St=null,Ct=null,st=!1}}}function r(){let N=!1,st=null,xt=null,St=null,Ct=null,Lt=null,Ot=null,yt=null,ee=null;return{setTest:function(Wt){N||(Wt?Dt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Wt){st!==Wt&&!N&&(i.stencilMask(Wt),st=Wt)},setFunc:function(Wt,It,le){(xt!==Wt||St!==It||Ct!==le)&&(i.stencilFunc(Wt,It,le),xt=Wt,St=It,Ct=le)},setOp:function(Wt,It,le){(Lt!==Wt||Ot!==It||yt!==le)&&(i.stencilOp(Wt,It,le),Lt=Wt,Ot=It,yt=le)},setLocked:function(Wt){N=Wt},setClear:function(Wt){ee!==Wt&&(i.clearStencil(Wt),ee=Wt)},reset:function(){N=!1,st=null,xt=null,St=null,Ct=null,Lt=null,Ot=null,yt=null,ee=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,p={},m={},f={},x=new WeakMap,_=[],E=null,y=!1,g=null,R=null,A=null,w=null,L=null,C=null,h=null,I=new se(0,0,0),V=0,U=!1,G=null,Z=null,v=null,X=null,nt=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,j=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=j>=2);let ut=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),lt=new Ve().fromArray(Pt),at=new Ve().fromArray(te);function Vt(N,st,xt,St){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<xt;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(st+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Yt={};Yt[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(lo),Oe(!1),jn(Ld),Dt(i.CULL_FACE),Ge(ws);function Dt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function ue(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function je(N,st){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[N]===st?!1:(i.bindFramebuffer(N,st),f[N]=st,!0)}function _t(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Ie(N,st){let xt=_,St=!1;if(N){xt=x.get(st),xt===void 0&&(xt=[],x.set(st,xt));let Ct=N.textures;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ot=Ct.length;Lt<Ot;Lt++)xt[Lt]=i.COLOR_ATTACHMENT0+Lt;xt.length=Ct.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function ge(N){return E!==N?(i.useProgram(N),E=N,!0):!1}let fe={[Ts]:i.FUNC_ADD,[Dg]:i.FUNC_SUBTRACT,[Ng]:i.FUNC_REVERSE_SUBTRACT};fe[Ug]=i.MIN,fe[Fg]=i.MAX;let un={[Og]:i.ZERO,[Bg]:i.ONE,[kg]:i.SRC_COLOR,[Fd]:i.SRC_ALPHA,[Xg]:i.SRC_ALPHA_SATURATE,[Gg]:i.DST_COLOR,[Hg]:i.DST_ALPHA,[zg]:i.ONE_MINUS_SRC_COLOR,[Od]:i.ONE_MINUS_SRC_ALPHA,[Wg]:i.ONE_MINUS_DST_COLOR,[Vg]:i.ONE_MINUS_DST_ALPHA,[qg]:i.CONSTANT_COLOR,[Yg]:i.ONE_MINUS_CONSTANT_COLOR,[$g]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,st,xt,St,Ct,Lt,Ot,yt,ee,Wt){if(N===ws){y===!0&&(ue(i.BLEND),y=!1);return}if(y===!1&&(Dt(i.BLEND),y=!0),N!==Lg){if(N!==g||Wt!==U){if((R!==Ts||L!==Ts)&&(i.blendEquation(i.FUNC_ADD),R=Ts,L=Ts),Wt)switch(N){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dd:i.blendFunc(i.ONE,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",N);break}else switch(N){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nd:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",N);break}A=null,w=null,C=null,h=null,I.set(0,0,0),V=0,g=N,U=Wt}return}Ct=Ct||st,Lt=Lt||xt,Ot=Ot||St,(st!==R||Ct!==L)&&(i.blendEquationSeparate(fe[st],fe[Ct]),R=st,L=Ct),(xt!==A||St!==w||Lt!==C||Ot!==h)&&(i.blendFuncSeparate(un[xt],un[St],un[Lt],un[Ot]),A=xt,w=St,C=Lt,h=Ot),(yt.equals(I)===!1||ee!==V)&&(i.blendColor(yt.r,yt.g,yt.b,ee),I.copy(yt),V=ee),g=N,U=!1}function wn(N,st){N.side===li?ue(i.CULL_FACE):Dt(i.CULL_FACE);let xt=N.side===Ln;st&&(xt=!xt),Oe(xt),N.blending===bo&&N.transparent===!1?Ge(ws):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;l.setTest(St),St&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function jn(N){N!==Ig?(Dt(i.CULL_FACE),N!==Z&&(N===Ld?i.cullFace(i.BACK):N===Pg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),Z=N}function dn(N){N!==v&&($&&i.lineWidth(N),v=N)}function Gn(N,st,xt){N?(Dt(i.POLYGON_OFFSET_FILL),(X!==st||nt!==xt)&&(X=st,nt=xt,o.getReversed()&&(st=-st,xt=-xt),i.polygonOffset(st,xt))):ue(i.POLYGON_OFFSET_FILL)}function Wn(N){N?Dt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Tn(N){N===void 0&&(N=i.TEXTURE0+J-1),ut!==N&&(i.activeTexture(N),ut=N)}function z(N,st,xt){xt===void 0&&(ut===null?xt=i.TEXTURE0+J-1:xt=ut);let St=vt[xt];St===void 0&&(St={type:void 0,texture:void 0},vt[xt]=St),(St.type!==N||St.texture!==st)&&(ut!==xt&&(i.activeTexture(xt),ut=xt),i.bindTexture(N,st||Yt[N]),St.type=N,St.texture=st)}function vn(){let N=vt[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function tn(){try{i.texSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){re("WebGLState:",N)}}function M(){try{i.texStorage3D(...arguments)}catch(N){re("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function ht(){try{i.texImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function dt(N){return m[N]!==void 0?m[N]:i.getParameter(N)}function Mt(N,st){m[N]!==st&&(i.pixelStorei(N,st),m[N]=st)}function At(N){lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),lt.copy(N))}function ot(N){at.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),at.copy(N))}function ct(N,st){let xt=u.get(st);xt===void 0&&(xt=new WeakMap,u.set(st,xt));let St=xt.get(N);St===void 0&&(St=i.getUniformBlockIndex(st,N.name),i.uniformBlockBinding(st,St,St),xt.set(N,St))}function Tt(N,st,xt){let Ct=u.get(st).get(N);c[Ct]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,xt),c[Ct]=xt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},ut=null,vt={},f={},c={},x=new WeakMap,_=[],E=null,y=!1,g=null,R=null,A=null,w=null,L=null,C=null,h=null,I=new se(0,0,0),V=0,U=!1,G=null,Z=null,v=null,X=null,nt=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Dt,disable:ue,bindFramebuffer:je,getBoundFramebuffer:_t,drawBuffers:Ie,useProgram:ge,setBlending:Ge,setMaterial:wn,setFlipSided:Oe,setCullFace:jn,setLineWidth:dn,setPolygonOffset:Gn,setScissorTest:Wn,activeTexture:Tn,bindTexture:z,unbindTexture:vn,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:W,texImage3D:ht,pixelStorei:Mt,getParameter:dt,updateUBOMapping:ct,uniformBlockBinding:Tt,texStorage2D:P,texStorage3D:M,texSubImage2D:Et,texSubImage3D:tn,compressedTexSubImage2D:Kt,compressedTexSubImage3D:oe,scissor:At,viewport:ot,reset:Nt}}function sw(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new he,p=new WeakMap,m=new Set,f,x=new WeakMap,_=new Set,E=new FinalizationRegistry(P=>_.delete(P)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return y?new OffscreenCanvas(P,M):uo("canvas")}function R(P,M,W){let ht=1,dt=oe(P);if((dt.width>W||dt.height>W)&&(ht=W/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Mt=Math.floor(ht*dt.width),At=Math.floor(ht*dt.height);f===void 0&&(f=g(Mt,At));let ot=M?g(Mt,At):f;return ot.width=Mt,ot.height=At,ot.getContext("2d").drawImage(P,0,0,Mt,At),ae("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Mt+"x"+At+")."),ot}else return"data"in P&&ae("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function A(P){return P.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function w(P){i.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(P,M,W,ht,dt,Mt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let At;ht&&(At=t.get("EXT_texture_norm16"),At||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=M;if(M===i.RED&&(W===i.FLOAT&&(ot=i.R32F),W===i.HALF_FLOAT&&(ot=i.R16F),W===i.UNSIGNED_BYTE&&(ot=i.R8),W===i.UNSIGNED_SHORT&&At&&(ot=At.R16_EXT),W===i.SHORT&&At&&(ot=At.R16_SNORM_EXT)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.R8UI),W===i.UNSIGNED_SHORT&&(ot=i.R16UI),W===i.UNSIGNED_INT&&(ot=i.R32UI),W===i.BYTE&&(ot=i.R8I),W===i.SHORT&&(ot=i.R16I),W===i.INT&&(ot=i.R32I)),M===i.RG&&(W===i.FLOAT&&(ot=i.RG32F),W===i.HALF_FLOAT&&(ot=i.RG16F),W===i.UNSIGNED_BYTE&&(ot=i.RG8),W===i.UNSIGNED_SHORT&&At&&(ot=At.RG16_EXT),W===i.SHORT&&At&&(ot=At.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RG8UI),W===i.UNSIGNED_SHORT&&(ot=i.RG16UI),W===i.UNSIGNED_INT&&(ot=i.RG32UI),W===i.BYTE&&(ot=i.RG8I),W===i.SHORT&&(ot=i.RG16I),W===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),W===i.UNSIGNED_INT&&(ot=i.RGB32UI),W===i.BYTE&&(ot=i.RGB8I),W===i.SHORT&&(ot=i.RGB16I),W===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),W===i.UNSIGNED_INT&&(ot=i.RGBA32UI),W===i.BYTE&&(ot=i.RGBA8I),W===i.SHORT&&(ot=i.RGBA16I),W===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(ot=At.RGB16_EXT),W===i.SHORT&&At&&(ot=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),M===i.RGBA){let ct=Mt?va:Se.getTransfer(dt);W===i.FLOAT&&(ot=i.RGBA32F),W===i.HALF_FLOAT&&(ot=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ot=ct===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(ot=At.RGBA16_EXT),W===i.SHORT&&At&&(ot=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function h(P,M){let W;return P?M===null||M===zi||M===As?W=i.DEPTH24_STENCIL8:M===ci?W=i.DEPTH32F_STENCIL8:M===Mo&&(W=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===As?W=i.DEPTH_COMPONENT24:M===ci?W=i.DEPTH_COMPONENT32F:M===Mo&&(W=i.DEPTH_COMPONENT16),W}function I(P,M){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==Zn?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function V(P){let M=new WeakRef(P);n.get(P).__ref=M,_.add(M),E.register(P,M,M)}function U(P){let M=n.get(P).__ref;M!==void 0&&(_.delete(M),E.unregister(M))}function G(P){v(P.target)}function Z(P){X(P.target)}function v(P){P.removeEventListener("dispose",G),U(P),J(P),P.isVideoTexture&&p.delete(P),P.isHTMLTexture&&m.delete(P)}function X(P){P.removeEventListener("dispose",Z),U(P),j(P)}function nt(){for(let P of _){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?X(M):v(M))}_.clear(),m.clear()}function J(P){let M=n.get(P);if(M.__webglInit===void 0)return;let W=P.source,ht=x.get(W);if(ht){let dt=ht[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&$(P),Object.keys(ht).length===0&&x.delete(W)}n.remove(P)}function $(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let W=P.source,ht=x.get(W);delete ht[M.__cacheKey],o.memory.textures--}function j(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&v(W),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let Mt=0;Mt<M.__webglFramebuffer[dt].length;Mt++)i.deleteFramebuffer(M.__webglFramebuffer[dt][Mt]);else i.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[dt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ht=P.textures;for(let dt=0,Mt=ht.length;dt<Mt;dt++){let At=n.get(ht[dt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ht[dt])}n.remove(P)}let K=0;function ut(){K=0}function vt(){return K}function Pt(P){K=P}function te(){let P=K;return P>=r.maxTextures&&ae("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,P}function lt(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function at(P,M){let W=n.get(P);if(P.isVideoTexture&&tn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ht=P.image;if(ht===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,P,M);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function Vt(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ge(W,P,M);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function Yt(P,M){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ge(W,P,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function Dt(P,M){let W=n.get(P);if(P.version>0&&W.__version!==P.version){wn(W,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let ue={[ki]:i.REPEAT,[rr]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},je={[on]:i.NEAREST,[eu]:i.NEAREST_MIPMAP_NEAREST,[Xd]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Qg]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},_t={[n0]:i.NEVER,[tf]:i.ALWAYS,[i0]:i.LESS,[Qd]:i.LEQUAL,[r0]:i.EQUAL,[jd]:i.GEQUAL,[s0]:i.GREATER,[o0]:i.NOTEQUAL};function Ie(P,M){let W=M.magFilter,ht=M.minFilter;if(M.type===ci&&M.format!==sr&&M.format!==pr&&t.has("OES_texture_float_linear")===!1&&((W!==on||ht!==on&&ht!==eu)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=on,ht=ht!==on&&ht!==Zn&&M.mipmaps.length>0?eu:on),i.texParameteri(P,i.TEXTURE_WRAP_S,ue[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ue[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ue[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,je[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,je[ht]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==Xd&&M.minFilter!==Es||M.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ge(P,M){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",G),V(M));let ht=M.source,dt=x.get(ht);dt===void 0&&(dt={},x.set(ht,dt));let Mt=lt(M);if(Mt!==P.__cacheKey){dt[Mt]===void 0&&(dt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),dt[Mt].usedTimes++;let At=dt[P.__cacheKey];At!==void 0&&(dt[P.__cacheKey].usedTimes--,At.usedTimes===0&&$(M)),P.__cacheKey=Mt,P.__webglTexture=dt[Mt].texture}return W}function fe(P,M,W){return Math.floor(Math.floor(P/W)/M)}function un(P,M,W,ht){let Mt=P.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,ht,M.data);else{Mt.sort((Nt,N)=>Nt.start-N.start);let At=0;for(let Nt=1;Nt<Mt.length;Nt++){let N=Mt[At],st=Mt[Nt],xt=N.start+N.count,St=fe(st.start,M.width,4),Ct=fe(N.start,M.width,4);st.start<=xt+1&&St===Ct&&fe(st.start+st.count-1,M.width,4)===St?N.count=Math.max(N.count,st.start+st.count-N.start):(++At,Mt[At]=st)}Mt.length=At+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Nt=0,N=Mt.length;Nt<N;Nt++){let st=Mt[Nt],xt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Ct=xt%M.width,Lt=Math.floor(xt/M.width),Ot=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,Ot,yt,W,ht,M.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ge(P,M,W){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=ge(P,M),Mt=M.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+W);let At=n.get(Mt);if(Mt.version!==At.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=Se.getPrimaries(Se.workingColorSpace),ee=M.colorSpace===Gi?null:Se.getPrimaries(M.colorSpace),Wt=M.colorSpace===Gi||yt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ct=R(M.image,!1,r.maxTextureSize);ct=Kt(M,ct);let Tt=s.convert(M.format,M.colorSpace),Nt=s.convert(M.type),N=C(M.internalFormat,Tt,Nt,M.normalized,M.colorSpace,M.isVideoTexture);Ie(ht,M);let st,xt=M.mipmaps,St=M.isVideoTexture!==!0,Ct=At.__version===void 0||dt===!0,Lt=Mt.dataReady,Ot=I(M,ct);if(M.isDepthTexture)N=h(M.format===pr,M.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Tt,Nt,null));else if(M.isDataTexture)if(xt.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,xt[0].width,xt[0].height);for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,Nt,st.data):e.texImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,Tt,Nt,st.data);M.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ct.width,ct.height),Lt&&un(M,ct,Tt,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,ct.width,ct.height,0,Tt,Nt,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,xt[0].width,xt[0].height,ct.depth);for(let yt=0,ee=xt.length;yt<ee;yt++)if(st=xt[yt],M.format!==Vi)if(Tt!==null)if(St){if(Lt)if(M.layerUpdates.size>0){let Wt=lf(st.width,st.height,M.format,M.type);for(let It of M.layerUpdates){let le=st.data.subarray(It*Wt/st.data.BYTES_PER_ELEMENT,(It+1)*Wt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,It,st.width,st.height,1,Tt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Tt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,N,st.width,st.height,ct.depth,0,st.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Tt,Nt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,N,st.width,st.height,ct.depth,0,Tt,Nt,st.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,xt[0].width,xt[0].height);for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],M.format!==Vi?Tt!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,st.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Tt,Nt,st.data):e.texImage2D(i.TEXTURE_2D,yt,N,st.width,st.height,0,Tt,Nt,st.data)}else if(M.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,ct.width,ct.height,ct.depth),Lt)if(M.layerUpdates.size>0){let yt=lf(ct.width,ct.height,M.format,M.type);for(let ee of M.layerUpdates){let Wt=ct.data.subarray(ee*yt/ct.data.BYTES_PER_ELEMENT,(ee+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,ct.width,ct.height,1,Tt,Nt,Wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(M.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,Ot,N,ct.width,ct.height,ct.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,N,ct.width,ct.height,ct.depth,0,Tt,Nt,ct.data);else if(M.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,Ot,N,ct.width,ct.height);else{let yt=ct.width,ee=ct.height;for(let Wt=0;Wt<Ot;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,N,yt,ee,0,Tt,Nt,null),yt>>=1,ee>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==yt){yt.appendChild(ct),m.add(M),yt.onpaint=le=>{let Ue=le.changedElements;for(let hn of m)Ue.includes(hn.image)&&(hn.needsUpdate=!0)},yt.requestPaint();return}let ee;try{ee=yt.getElementImageDefaultSize(ct)}catch(le){if(le.name!=="InvalidStateError")throw le;yt.requestPaint();return}let Wt=Math.ceil(ee.width),It=Math.ceil(ee.height);if(Wt===0||It===0)return;(Ct||P.__width!==Wt||P.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Wt,P.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Wt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&Ct){let yt=oe(xt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,N,yt.width,yt.height)}for(let yt=0,ee=xt.length;yt<ee;yt++)st=xt[yt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt,Nt,st):e.texImage2D(i.TEXTURE_2D,yt,N,Tt,Nt,st);M.generateMipmaps=!1}else if(St){if(Ct){let yt=oe(ct);e.texStorage2D(i.TEXTURE_2D,Ot,N,yt.width,yt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,N,Tt,Nt,ct);A(M)&&M.mipmapsAutoUpdate===!0&&w(ht),At.__version=Mt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function wn(P,M,W){if(M.image.length!==6)return;let ht=ge(P,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let Mt=n.get(dt);if(dt.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let At=Se.getPrimaries(Se.workingColorSpace),ot=M.colorSpace===Gi?null:Se.getPrimaries(M.colorSpace),ct=M.colorSpace===Gi||At===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,Nt=M.image[0]&&M.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Tt&&!Nt?N[It]=R(M.image[It],!0,r.maxCubemapSize):N[It]=Nt?M.image[It].image:M.image[It],N[It]=Kt(M,N[It]);let st=N[0],xt=s.convert(M.format,M.colorSpace),St=s.convert(M.type),Ct=C(M.internalFormat,xt,St,M.normalized,M.colorSpace),Lt=M.isVideoTexture!==!0,Ot=Mt.__version===void 0||ht===!0,yt=dt.dataReady,ee=I(M,st);Ie(i.TEXTURE_CUBE_MAP,M);let Wt;if(M.isDepthTexture){if(Ct=h(M.format===pr,M.type),Ot)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,st.width,st.height,0,xt,St,null)}else if(Tt){Lt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ct,st.width,st.height);for(let It=0;It<6;It++){Wt=N[It].mipmaps;for(let le=0;le<Wt.length;le++){let Ue=Wt[le];M.format!==Vi?xt!==null?Lt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ue.width,Ue.height,xt,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Ct,Ue.width,Ue.height,0,Ue.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,0,0,Ue.width,Ue.height,xt,St,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le,Ct,Ue.width,Ue.height,0,xt,St,Ue.data)}}}else{if(Wt=M.mipmaps,Lt&&Ot){Wt.length>0&&ee++;let It=oe(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Nt){Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,xt,St,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,N[It].width,N[It].height,0,xt,St,N[It].data);for(let le=0;le<Wt.length;le++){let hn=Wt[le].image[It].image;Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,hn.width,hn.height,xt,St,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Ct,hn.width,hn.height,0,xt,St,hn.data)}}else{Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,xt,St,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,xt,St,N[It]);for(let le=0;le<Wt.length;le++){let Ue=Wt[le];Lt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,0,0,xt,St,Ue.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,le+1,Ct,xt,St,Ue.image[It])}}}A(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Mt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Oe(P,M,W,ht,dt,Mt){let At=s.convert(W.format,W.colorSpace),ot=s.convert(W.type),ct=C(W.internalFormat,At,ot,W.normalized,W.colorSpace),Tt=n.get(M),Nt=n.get(W);if(Nt.__renderTarget=M,!Tt.__hasExternalTextures){let N=Math.max(1,M.width>>Mt),st=Math.max(1,M.height>>Mt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Mt,ct,N,st,M.depth,0,At,ot,null):e.texImage2D(dt,Mt,ct,N,st,0,At,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,Nt.__webglTexture,0,Pe(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,Nt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(P,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let ht=M.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,Mt=h(M.stencilBuffer,dt),At=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),Mt,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),Mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{let ht=M.textures;for(let dt=0;dt<ht.length;dt++){let Mt=ht[dt],At=s.convert(Mt.format,Mt.colorSpace),ot=s.convert(Mt.type),ct=C(Mt.internalFormat,At,ot,Mt.normalized,Mt.colorSpace);Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),ct,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),ct,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ct,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(P,M,W){let ht=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(M.depthTexture);dt.__renderTarget=M;let Mt=ht?M.depthTexture.image[0]:M.depthTexture.image;(!dt.__webglTexture||Mt.width!==M.width||Mt.height!==M.height)&&(Mt.width=M.width,Mt.height=M.height,M.depthTexture.needsUpdate=!0),ht?Dt(M.depthTexture,0):at(M.depthTexture,0);let At=dt.__webglTexture,ot=Pe(M),ct=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Tt=M.depthTexture.format===pr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===sr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else if(M.depthTexture.format===pr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ct,At,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ct,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gn(P){let M=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let ht=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=ht}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)dn(M.__webglFramebuffer[ht],P,ht);else P.texture.mipmaps.length>0?dn(M.__webglFramebuffer[0],P,0):dn(M.__webglFramebuffer,P,0);else if(W){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),jn(M.__webglDepthbuffer[ht],P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),jn(M.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(P,M,W){let ht=n.get(P);M!==void 0&&Oe(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Gn(P)}function Tn(P){let M=P.texture,W=n.get(P),ht=n.get(M);P.addEventListener("dispose",Z),V(P);let dt=P.textures,Mt=P.isWebGLCubeRenderTarget===!0,At=dt.length>1;if(At||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,o.memory.textures++),Mt){W.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0){W.__webglFramebuffer[ot]=[];for(let ct=0;ct<M.mipmaps.length;ct++)W.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else W.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)W.__webglFramebuffer[ot]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let ot=0,ct=dt.length;ot<ct;ot++){let Tt=n.get(dt[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Et(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ot=0;ot<dt.length;ot++){let ct=dt[ot];W.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ot]);let Tt=s.convert(ct.format,ct.colorSpace),Nt=s.convert(ct.type),N=C(ct.internalFormat,Tt,Nt,ct.normalized,ct.colorSpace,P.isXRRenderTarget===!0),st=Pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,W.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Oe(W.__webglFramebuffer[ot][ct],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Oe(W.__webglFramebuffer[ot],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);A(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ot=0,ct=dt.length;ot<ct;ot++){let Tt=dt[ot],Nt=n.get(Tt),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),Ie(N,Tt),Oe(W.__webglFramebuffer,P,Tt,i.COLOR_ATTACHMENT0+ot,N,0),A(Tt)&&w(N)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ot=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ht.__webglTexture),Ie(ot,M),M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)Oe(W.__webglFramebuffer[ct],P,M,i.COLOR_ATTACHMENT0,ot,ct);else Oe(W.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ot,0);A(M)?w(ot):M.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Gn(P)}function z(P){let M=P.textures;for(let W=0,ht=M.length;W<ht;W++){let dt=M[W];if(A(dt)&&dt.mipmapsAutoUpdate===!0){let Mt=L(P),At=n.get(dt).__webglTexture;e.bindTexture(Mt,At),w(Mt),e.unbindTexture()}}}let vn=[];function Re(P){if(P.samples>0){if(Et(P)===!1){let M=P.textures,W=P.width,ht=P.height,dt=i.COLOR_BUFFER_BIT,Mt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),ot=M.length>1;if(ot)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(M[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,dt,i.NEAREST),c===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&vn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(M[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Pe(P){return Math.min(r.maxSamples,P.samples)}function Et(P){let M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tn(P){let M=o.render.frame;p.get(P)!==M&&(p.set(P,M),P.update())}function Kt(P,M){let W=P.colorSpace,ht=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==_a&&W!==Gi&&(Se.getTransfer(W)===Ne?(ht!==Vi||dt!==Qn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",W)),M}function oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=ut,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=at,this.setTexture2DArray=Vt,this.setTexture3D=Yt,this.setTextureCube=Dt,this.rebindTextures=Wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Gn,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Et,this.dispose=nt}function ow(i,t){function e(n,r=Gi){let s,o=Se.getTransfer(r);if(n===Qn)return i.UNSIGNED_BYTE;if(n===iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$d)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qd)return i.BYTE;if(n===Yd)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===nu)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Jd)return i.ALPHA;if(n===Kd)return i.RGB;if(n===Vi)return i.RGBA;if(n===sr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===su)return i.RED;if(n===ou)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===au)return i.RG_INTEGER;if(n===lu)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===Qa||n===ja)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cu||n===uu||n===hu||n===du)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===du)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fu||n===pu||n===mu||n===gu||n===xu||n===tl||n===yu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fu||n===pu)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===gu)return s.COMPRESSED_R11_EAC;if(n===xu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===tl)return s.COMPRESSED_RG11_EAC;if(n===yu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_u||n===vu||n===bu||n===Mu||n===Su||n===wu||n===Tu||n===Eu||n===Au||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_u)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Su)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Au)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ru)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Iu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lu)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Du||n===Nu||n===Uu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Du)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Ou||n===el||n===Bu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function uw(i,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function n(y,g){g.color.getRGB(y.fogColor.value,sf(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function r(y,g,R,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(y,g):g.isMeshLambertMaterial?(s(y,g),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(y,g),m(y,g)):g.isMeshPhongMaterial?(s(y,g),p(y,g),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(y,g),f(y,g),g.isMeshPhysicalMaterial&&x(y,g,w)):g.isMeshMatcapMaterial?(s(y,g),_(y,g)):g.isMeshDepthMaterial?s(y,g):g.isMeshDistanceMaterial?(s(y,g),E(y,g)):g.isMeshNormalMaterial?s(y,g):g.isLineBasicMaterial?(o(y,g),g.isLineDashedMaterial&&l(y,g)):g.isPointsMaterial?c(y,g,R,A):g.isSpriteMaterial?u(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Ln&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Ln&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let R=t.get(g),A=R.envMap,w=R.envMapRotation;A&&(y.envMap.value=A,y.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(K0),y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function o(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function l(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function c(y,g,R,A){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*R,y.scale.value=A*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function u(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function m(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function f(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function x(y,g,R){y.ior.value=g.ior,g.diffuseRoughness>0&&(y.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.retroreflectivity>0&&(y.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,g){g.matcap&&(y.matcap.value=g.matcap)}function E(y,g){let R=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hw(i,t,e,n){let r={},s={};function o(R,A){let w=A.program;n.uniformBlockBinding(R,w,r[R.id])}function l(R,A){let w=r[R.id];w===void 0&&(_(R),w=c(R),r[R.id]=w,R.addEventListener("dispose",y));let L=A.program;n.updateUBOMapping(R,L);let C=t.render.frame;s[R.id]!==C&&(u(R),s[R.id]=C)}function c(R){let A=i.createBuffer(),w=R.__size,L=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,L),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function u(R){let A=r[R.id],w=R.uniforms,L=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let C=0,h=w.length;C<h;C++){let I=w[C];if(Array.isArray(I))for(let V=0,U=I.length;V<U;V++)p(I[V],C,V,L);else p(I,C,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,A,w,L){if(f(R,A,w,L)===!0){let C=R.__offset,h=R.value;if(Array.isArray(h)){let I=0;for(let V=0;V<h.length;V++){let U=h[V],G=E(U,!0);m(U,R.__data,I),I+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}function m(R,A,w){typeof R=="number"||typeof R=="boolean"?A[w]=R:R.isMatrix3?(A[w]=R.elements[0],A[w+1]=R.elements[1],A[w+2]=R.elements[2],A[w+3]=0,A[w+4]=R.elements[3],A[w+5]=R.elements[4],A[w+6]=R.elements[5],A[w+7]=0,A[w+8]=R.elements[6],A[w+9]=R.elements[7],A[w+10]=R.elements[8],A[w+11]=0):ArrayBuffer.isView(R)?A.set(R.subarray(0,A.length-w),w):R.toArray(A,w)}function f(R,A,w,L){let C=R.value,h=A+"_"+w;if(Array.isArray(C)){L[h]===void 0&&(L[h]=[]);let I=L[h],V=!1;for(let U=0;U<C.length;U++)x(C[U],I,U)===!0&&(V=!0);return V}return x(C,L,h)}function x(R,A,w){if(A[w]===void 0)return typeof R=="number"||typeof R=="boolean"?A[w]=R:ArrayBuffer.isView(R)?A[w]=R.slice():A[w]=R.clone(),!0;{let L=A[w];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return A[w]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(L.equals(R)===!1)return L.copy(R),!0}}return!1}function _(R){let A=R.uniforms,w=0,L=16;for(let h=0,I=A.length;h<I;h++){let V=Array.isArray(A[h])?A[h]:[A[h]];for(let U=0,G=V.length;U<G;U++){let Z=V[U],v=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(A[h])||Array.isArray(Z.value),nt=w;for(let $=0,j=v.length;$<j;$++){let K=v[$],ut=E(K,X),vt=w%L,Pt=vt%ut.boundary,te=vt+Pt;w+=Pt,te!==0&&L-te<ut.storage&&(w+=L-te),$===0&&(nt=w),w+=ut.storage}let J=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new J((w-nt)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=nt}}let C=w%L;return C>0&&(w+=L-C),R.__size=w,R.__cache={},this}function E(R,A){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=16,w.storage=48):R.isMatrix4?(w.boundary=16,w.storage=64):R.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(w.boundary=16,w.storage=R.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",R),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function y(R){let A=R.target;A.removeEventListener("dispose",y),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function g(){for(let R in r)i.deleteBuffer(r[R]);r={},s={}}return{bind:o,update:l,dispose:g}}function fw(){return mr===null&&(mr=new Ea(dw,16,16,rs,Hi),mr.name="DFG_LUT",mr.minFilter=Zn,mr.magFilter=Zn,mr.wrapS=rr,mr.wrapT=rr,mr.generateMipmaps=!1,mr.needsUpdate=!0),mr}var A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Vb,Gb,Wb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,ye,ol,Vu,oM,M0,aM,xf,Ft,gr,zu,cM,V0,S0,mM,gM,G0,W0,xM,yM,_M,wo,IM,X0,q0,Y0,$0,Z0,J0,w0,T0,E0,A0,R0,yf,_f,vf,mf,So,_S,vS,P0,wS,Hu,IS,LS,NS,FS,BS,HS,Mf,Sf,ZS,jS,tw,ew,nw,z0,rl,gf,aw,lw,wf,Tf,cw,K0,dw,mr,Wu,Ef=Xr(()=>{pf();pf();A_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R_=`#ifdef USE_ALPHAHASH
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
#endif`,C_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U_=`#ifdef USE_BATCHING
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
#endif`,F_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J_=`#define PI 3.141592653589793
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
} // validated`,K_=`vec3 transformedNormal = objectNormal;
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
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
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
#endif`,av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yv=`#ifdef USE_ANISOTROPY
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,wv=`uniform sampler2D dfgLUT;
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
}`,Tv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fv=`#if defined( USE_POINTS_UV )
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
#endif`,Ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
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
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ib=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hb=`float getShadowMask() {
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
}`,db=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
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
#endif`,pb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mb=`#ifdef USE_SKINNING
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
#endif`,gb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vb=`#ifdef USE_TRANSMISSION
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
#endif`,bb=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ab=`uniform sampler2D t2D;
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform float backgroundBlurriness;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`#include <common>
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
}`,Db=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`uniform float scale;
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
}`,kb=`uniform vec3 diffuse;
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
}`,zb=`#include <common>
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
}`,Hb=`uniform vec3 diffuse;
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
}`,Vb=`#define LAMBERT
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
}`,Gb=`#define LAMBERT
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
}`,Wb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,qb=`#define NORMAL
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
}`,Yb=`#define NORMAL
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
}`,$b=`#define PHONG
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
}`,Zb=`#define PHONG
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
}`,Jb=`#define STANDARD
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
}`,Kb=`#define STANDARD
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
}`,Qb=`#define TOON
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
}`,jb=`#define TOON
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
}`,tM=`uniform float size;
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
}`,eM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 color;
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
}`,rM=`uniform float rotation;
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
}`,sM=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:A_,alphahash_pars_fragment:R_,alphamap_fragment:C_,alphamap_pars_fragment:I_,alphatest_fragment:P_,alphatest_pars_fragment:L_,aomap_fragment:D_,aomap_pars_fragment:N_,batching_pars_vertex:U_,batching_vertex:F_,begin_vertex:O_,beginnormal_vertex:B_,bsdfs:k_,iridescence_fragment:z_,bumpmap_pars_fragment:H_,clipping_planes_fragment:V_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:X_,color_fragment:q_,color_pars_fragment:Y_,color_pars_vertex:$_,color_vertex:Z_,common:J_,defaultnormal_vertex:K_,displacementmap_pars_vertex:Q_,displacementmap_vertex:j_,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:rv,envmap_common_pars_fragment:sv,envmap_pars_fragment:ov,envmap_pars_vertex:av,envmap_physical_pars_fragment:yv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:uv,fog_fragment:hv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:xv,lights_toon_fragment:_v,lights_toon_pars_fragment:vv,lights_phong_fragment:bv,lights_phong_pars_fragment:Mv,lights_physical_fragment:Sv,lights_physical_pars_fragment:wv,lights_fragment_begin:Tv,lights_fragment_maps:Ev,lights_fragment_end:Av,lightprobes_pars_fragment:Rv,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Iv,logdepthbuf_pars_vertex:Pv,logdepthbuf_vertex:Lv,map_fragment:Dv,map_pars_fragment:Nv,map_particle_fragment:Uv,map_particle_pars_fragment:Fv,metalnessmap_fragment:Ov,metalnessmap_pars_fragment:Bv,morphinstance_vertex:kv,morphcolor_vertex:zv,morphnormal_vertex:Hv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Gv,normal_fragment_begin:Wv,normal_fragment_maps:Xv,normal_pars_fragment:qv,normal_pars_vertex:Yv,normal_vertex:$v,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:jv,opaque_fragment:tb,packing:eb,premultiplied_alpha_fragment:nb,project_vertex:ib,dithering_fragment:rb,dithering_pars_fragment:sb,roughnessmap_fragment:ob,roughnessmap_pars_fragment:ab,shadowmap_pars_fragment:lb,shadowmap_pars_vertex:cb,shadowmap_vertex:ub,shadowmask_pars_fragment:hb,skinbase_vertex:db,skinning_pars_vertex:fb,skinning_vertex:pb,skinnormal_vertex:mb,specularmap_fragment:gb,specularmap_pars_fragment:xb,tonemapping_fragment:yb,tonemapping_pars_fragment:_b,transmission_fragment:vb,transmission_pars_fragment:bb,uv_pars_fragment:Mb,uv_pars_vertex:Sb,uv_vertex:wb,worldpos_vertex:Tb,background_vert:Eb,background_frag:Ab,backgroundCube_vert:Rb,backgroundCube_frag:Cb,cube_vert:Ib,cube_frag:Pb,depth_vert:Lb,depth_frag:Db,distance_vert:Nb,distance_frag:Ub,equirect_vert:Fb,equirect_frag:Ob,linedashed_vert:Bb,linedashed_frag:kb,meshbasic_vert:zb,meshbasic_frag:Hb,meshlambert_vert:Vb,meshlambert_frag:Gb,meshmatcap_vert:Wb,meshmatcap_frag:Xb,meshnormal_vert:qb,meshnormal_frag:Yb,meshphong_vert:$b,meshphong_frag:Zb,meshphysical_vert:Jb,meshphysical_frag:Kb,meshtoon_vert:Qb,meshtoon_frag:jb,points_vert:tM,points_frag:eM,shadow_vert:nM,shadow_frag:iM,sprite_vert:rM,sprite_frag:sM},ol=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ca(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jr(5,5,5),s=new hr({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:ws});s.uniforms.tEquirect.value=e;let o=new cn(r,s),l=e.minFilter;return e.minFilter===Es&&(e.minFilter=Zn),new _o(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Vu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _o(1,10,null),this._boxMesh=new cn(new jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fr||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};oM=256,M0=256,aM=512,xf=class{constructor(t){this._cubeMapGenerator=new Vu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(ku(6/s),16),oM),l=Math.min(2*o,M0),c=2/l,u=2/o,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gu(o,!1,!1),n.texture.minFilter=Zn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lM());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(m.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Fr||t.mapping===is?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ku(r),M0),aM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},gr={basic:{uniforms:Vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Vn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Vn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Vn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new se(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Vn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Vn([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Vn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Vn([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Vn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Vn([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Vn([Ft.common,Ft.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Vn([Ft.lights,Ft.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};gr.physical={uniforms:Vn([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};zu={r:0,b:0,g:0},cM=new ke,V0=new de;V0.set(-1,0,0,0,1,0,0,0,1);S0=256,mM=3,gM=20,G0=256,W0=16,xM=3,yM=new it,_M=new se,wo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=yM}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,f=c.autoClearColor,x=c.autoClearDepth,_=c.autoClearStencil,E=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,E===null&&(t.background=c.getClearColor(_M));let y=new _o(n,r,p);return y.position.copy(l),y.update(c,t),c.autoClear=m,c.autoClearColor=f,c.autoClearDepth=x,c.autoClearStencil=_,t.background=E,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(S0,ku(t))}_fromTexture(t,e){t.mapping===Fr||t.mapping===is?this._setSize(t.image.length===0?S0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gu(t,!1,!1),n=Math.log2(t)-mM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vM(),this._integrationMaterial=bM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/W0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-xM)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(G0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=MM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};IM={[Bd]:"LINEAR_TONE_MAPPING",[kd]:"REINHARD_TONE_MAPPING",[zd]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[Gd]:"NEUTRAL_TONE_MAPPING",[Hd]:"CUSTOM_TONE_MAPPING"};X0=new zn,q0=new Nr(1,1),Y0=new Pa(1),$0=new ba,Z0=new Nc,J0=new Ca,w0=[],T0=[],E0=new Float32Array(16),A0=new Float32Array(9),R0=new Float32Array(4);yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=KM(e.type)}},_f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xS(e.type)}},vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},mf=/(\w+)(\])?(\[|\.)?/g;So=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);yS(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};_S=37297,vS=0;P0=new de;wS={[Bd]:"Linear",[kd]:"Reinhard",[zd]:"Cineon",[Ya]:"ACESFilmic",[Vd]:"AgX",[Gd]:"Neutral",[Hd]:"Custom"};Hu=new it;IS=/^[ \t]*#include +<([\w\d./]+)>/gm;LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NS={[qa]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};FS={[is]:"ENVMAP_MODE_REFRACTION"};BS={[tu]:"ENVMAP_BLENDING_MULTIPLY",[Jg]:"ENVMAP_BLENDING_MIX",[Kg]:"ENVMAP_BLENDING_ADD"};HS=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sf(t),e.set(t,n)),n}},Sf=class{constructor(t){this.id=HS++,this.code=t,this.usedTimes=0}};ZS=0;jS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`,ew=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],nw=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],z0=new ke,rl=new it,gf=new it;aw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hr({vertexShader:aw,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new cn(new Oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends or{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,p=null,m=null,f=null,x=null,_=null,E=typeof XRWebGLBinding<"u",y=new wf,g={},R=e.getContextAttributes(),A=null,w=null,L=[],C=[],h=new he,I=null,V=null,U=new kn;U.viewport=new Ve;let G=new kn;G.viewport=new Ve;let Z=[U,G],v=new Kc,X=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=L[lt];return at===void 0&&(at=new po,L[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=L[lt];return at===void 0&&(at=new po,L[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=L[lt];return at===void 0&&(at=new po,L[lt]=at),at.getHandSpace()};function J(lt){let at=C.indexOf(lt.inputSource);if(at===-1)return;let Vt=L[at];Vt!==void 0&&(Vt.update(lt.inputSource,lt.frame,u||o),Vt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function $(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",j);for(let lt=0;lt<L.length;lt++){let at=C[lt];at!==null&&(C[lt]=null,L[lt].disconnect(at))}X=null,nt=null,y.reset();for(let lt in g)delete g[lt];if(t.setRenderTarget(A),x=null,f=null,m=null,r=null,w=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(h.width,h.height,!1),V!==null){let lt=V.camera;lt.fov=V.fov,lt.zoom=V.zoom,lt.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return f!==null?f:x},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",$),r.addEventListener("inputsourceschange",j),R.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(h),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Yt=null,Dt=null;R.depth&&(Dt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=R.stencil?pr:sr,Yt=R.stencil?As:zi);let ue={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};m=this.getBinding(),f=m.createProjectionLayer(ue),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new oi(f.textureWidth,f.textureHeight,{format:Vi,type:Qn,depthTexture:new Nr(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Vt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,e,Vt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new oi(x.framebufferWidth,x.framebufferHeight,{format:Vi,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(lt){for(let at=0;at<lt.removed.length;at++){let Vt=lt.removed[at],Yt=C.indexOf(Vt);Yt>=0&&(C[Yt]=null,L[Yt].disconnect(Vt))}for(let at=0;at<lt.added.length;at++){let Vt=lt.added[at],Yt=C.indexOf(Vt);if(Yt===-1){for(let ue=0;ue<L.length;ue++)if(ue>=C.length){C.push(Vt),Yt=ue;break}else if(C[ue]===null){C[ue]=Vt,Yt=ue;break}if(Yt===-1)break}let Dt=L[Yt];Dt&&Dt.connect(Vt)}}function K(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let at=lt.near,Vt=lt.far;y.texture!==null&&(y.depthNear>0&&(at=y.depthNear),y.depthFar>0&&(Vt=y.depthFar)),v.near=G.near=U.near=at,v.far=G.far=U.far=Vt,(X!==v.near||nt!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),X=v.near,nt=v.far),v.layers.mask=lt.layers.mask|6,U.layers.mask=v.layers.mask&-5,G.layers.mask=v.layers.mask&-3;let Yt=lt.parent,Dt=v.cameras;K(v,Yt);for(let ue=0;ue<Dt.length;ue++)K(Dt[ue],Yt);v.projectionMatrix.copy(U.projectionMatrix),v.projectionMatrixInverse.copy(U.projectionMatrixInverse),V===null&&lt.isPerspectiveCamera&&(V={camera:lt,fov:lt.fov,zoom:lt.zoom}),ut(lt,v,Yt)};function ut(lt,at,Vt){Vt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(Vt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Pc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&x===null))return c},this.setFoveation=function(lt){c=lt,f!==null&&(f.fixedFoveation=lt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)},this.getCameraTexture=function(lt){return g[lt]};let vt=null;function Pt(lt,at){if(p=at.getViewerPose(u||o),_=at,p!==null){let Vt=p.views;x!==null&&(t.setRenderTargetFramebuffer(w,x.framebuffer),t.setRenderTarget(w));let Yt=!1;Vt.length!==v.cameras.length&&(v.cameras.length=0,Yt=!0);for(let _t=0;_t<Vt.length;_t++){let Ie=Vt[_t],ge=null;if(x!==null)ge=x.getViewport(Ie);else{let un=m.getViewSubImage(f,Ie);ge=un.viewport,_t===0&&(t.setRenderTargetTextures(w,un.colorTexture,un.depthStencilTexture),t.setRenderTarget(w))}let fe=Z[_t];fe===void 0&&(fe=new kn,fe.layers.enable(_t),fe.viewport=new Ve,Z[_t]=fe),fe.matrix.fromArray(Ie.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(Ie.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ge.x,ge.y,ge.width,ge.height),_t===0&&(v.matrix.copy(fe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Yt===!0&&v.cameras.push(fe)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let _t=m.getDepthInformation(Vt[0]);_t&&_t.isValid&&_t.texture&&y.init(_t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&E){t.state.unbindTexture(),m=n.getBinding();for(let _t=0;_t<Vt.length;_t++){let Ie=Vt[_t].camera;if(Ie){let ge=g[Ie];ge||(ge=new La,g[Ie]=ge);let fe=m.getCameraImage(Ie);ge.sourceTexture=fe}}}}for(let Vt=0;Vt<L.length;Vt++){let Yt=C[Vt],Dt=L[Vt];Yt!==null&&Dt!==void 0&&Dt.update(Yt,at,u||o)}vt&&vt(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let te=new H0;te.setAnimationLoop(Pt),this.setAnimationLoop=function(lt){vt=lt},this.dispose=function(){}}},cw=new ke,K0=new de;K0.set(-1,0,0,0,1,0,0,0,1);dw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mr=null;Wu=class{constructor(t={}){let{canvas:e=l0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:x=Qn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let E=x,y=new Set([lu,au,ou]),g=new Set([Qn,zi,Mo,As,iu,ru]),R=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,C=null,h=[],I=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,G=!1,Z=null,v=null,X=null,nt=null;this._outputColorSpace=In;let J=0,$=0,j=null,K=-1,ut=null,vt=new Ve,Pt=new Ve,te=null,lt=new se(0),at=0,Vt=e.width,Yt=e.height,Dt=1,ue=null,je=null,_t=new Ve(0,0,Vt,Yt),Ie=new Ve(0,0,Vt,Yt),ge=!1,fe=new Qr,un=new Oc,Ge=!1,wn=!1,Oe=new ke,jn=new it,dn=new Ve,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function Tn(){return j===null?Dt:1}let z=n;function vn(S,F){return e.getContext(S,F)}let Re,Pe,Et,tn,Kt,oe,P,M,W,ht,dt,Mt,At,ot,ct,Tt,Nt,N,st,xt,St,Ct,Lt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),z===null){let F="webgl2";if(z=vn(F,S),z===null)throw vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(S){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),re("WebGLRenderer: "+S.message),S}function Ot(){Re=new wM(z),Re.init(),St=new ow(z,Re),Pe=new fM(z,Re,t,St),Et=new rw(z,Re),Pe.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),v=z.createFramebuffer(),X=z.createFramebuffer(),nt=z.createFramebuffer(),tn=new AM(z),Kt=new WS,oe=new sw(z,Re,Et,Kt,Pe,St,tn),P=new SM(U),M=new E_(z),Ct=new hM(z,M),W=new TM(z,M,tn,Ct),ht=new CM(z,W,M,Ct,tn),N=new RM(z,Pe,oe),ct=new pM(Kt),dt=new GS(U,P,Re,Pe,Ct,ct),Mt=new uw(U,Kt),At=new qS,ot=new QS(Re),Nt=new uM(U,P,Et,ht,_,c),Tt=new iw(U,ht,Pe),Lt=new hw(z,tn,Pe,Et),st=new dM(z,Re,tn),xt=new EM(z,Re,tn),tn.programs=dt.programs,U.capabilities=Pe,U.extensions=Re,U.properties=Kt,U.renderLists=At,U.shadowMap=Tt,U.state=Et,U.info=tn}E!==Qn&&(V=new PM(E,e.width,e.height,l,r,s));let yt=new Tf(U,z);this.xr=yt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(S){S===void 0||S===Dt||(Dt=S,this.setSize(Vt,Yt,!1))},this.getSize=function(S){return S.set(Vt,Yt)},this.setSize=function(S,F,Q=!0){if(yt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=S,Yt=F,e.width=Math.floor(S*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=S+"px",e.style.height=F+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Vt*Dt,Yt*Dt).floor()},this.setDrawingBufferSize=function(S,F,Q){Vt=S,Yt=F,Dt=Q,e.width=Math.floor(S*Q),e.height=Math.floor(F*Q),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(E===Qn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,F,Q,H){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,F,Q,H),Et.viewport(vt.copy(_t).multiplyScalar(Tn()).round())},this.getScissor=function(S){return S.copy(Ie)},this.setScissor=function(S,F,Q,H){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,F,Q,H),Et.scissor(Pt.copy(Ie).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(S){Et.setScissorTest(ge=S)},this.setOpaqueSort=function(S){ue=S},this.setTransparentSort=function(S){je=S},this.getClearColor=function(S){return S.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,Q=!0){let H=0;if(S){let q=!1;if(j!==null){let bt=j.texture.format;q=y.has(bt)}if(q){let bt=j.texture.type,Gt=g.has(bt),Rt=Nt.getClearColor(),Ut=Nt.getClearAlpha(),$t=Rt.r,ne=Rt.g,_e=Rt.b;Gt?(R[0]=$t,R[1]=ne,R[2]=_e,R[3]=Ut,z.clearBufferuiv(z.COLOR,0,R)):(A[0]=$t,A[1]=ne,A[2]=_e,A[3]=Ut,z.clearBufferiv(z.COLOR,0,A))}else H|=z.COLOR_BUFFER_BIT}F&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),V!==null&&V.dispose(),Nt.dispose(),At.dispose(),ot.dispose(),oe.dispose(),Kt.dispose(),P.dispose(),ht.dispose(),W.dispose(),Ct.dispose(),Lt.dispose(),dt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Is),yt.removeEventListener("sessionend",Io),Mi.stop()};function ee(S){S.preventDefault(),nf("WebGLRenderer: Context Lost."),G=!0}function Wt(){nf("WebGLRenderer: Context Restored."),G=!1;let S=tn.autoReset,F=Tt.enabled,Q=Tt.autoUpdate,H=Tt.needsUpdate,q=Tt.type;Ot(),tn.autoReset=S,Tt.enabled=F,Tt.autoUpdate=Q,Tt.needsUpdate=H,Tt.type=q}function It(S){re("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function le(S){let F=S.target;F.removeEventListener("dispose",le),Ue(F)}function Ue(S){hn(S),Kt.remove(S)}function hn(S){let F=Kt.get(S).programs;F!==void 0&&(F.forEach(function(Q){dt.releaseProgram(Q)}),(S.isShaderMaterial||S.isNodeMaterial)&&dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,Q,H,q,bt){F===null&&(F=Gn);let Gt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=as(S,F,Q,H,q);Et.setMaterial(H,Gt);let Ut=Q.index,$t=1;if(H.wireframe===!0){if(Ut=W.getWireframeAttribute(Q),Ut===void 0)return;$t=2}let ne=Q.drawRange,_e=Q.attributes.position,qt=ne.start*$t,Qt=(ne.start+ne.count)*$t;bt!==null&&(qt=Math.max(qt,bt.start*$t),Qt=Math.min(Qt,(bt.start+bt.count)*$t)),Ut!==null?(qt=Math.max(qt,0),Qt=Math.min(Qt,Ut.count)):_e!=null&&(qt=Math.max(qt,0),Qt=Math.min(Qt,_e.count));let We=Qt-qt;if(We<0||We===1/0)return;Ct.setup(q,H,Rt,Q,Ut);let Ce,xe=st;if(Ut!==null&&(Ce=M.get(Ut),xe=xt,xe.setIndex(Ce)),q.isMesh)H.wireframe===!0?(Et.setLineWidth(H.wireframeLinewidth*Tn()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(q.isLine){let gn=H.linewidth;gn===void 0&&(gn=1),Et.setLineWidth(gn*Tn()),q.isLineSegments?xe.setMode(z.LINES):q.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else q.isPoints?xe.setMode(z.POINTS):q.isSprite&&xe.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let gn=q._multiDrawStarts,Xt=q._multiDrawCounts,ln=q._multiDrawCount,pe=Ut?M.get(Ut).bytesPerElement:1,ui=Kt.get(H).currentProgram.getUniforms();for(let Ke=0;Ke<ln;Ke++)ui.setValue(z,"_gl_DrawID",Ke),xe.render(gn[Ke]/pe,Xt[Ke])}else if(q.isInstancedMesh)xe.renderInstances(qt,We,q.count);else if(Q.isInstancedBufferGeometry){let gn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Xt=Math.min(Q.instanceCount,gn);xe.renderInstances(qt,We,Xt)}else xe.render(qt,We)};function Wi(S,F,Q,H){Z!==null&&S.isNodeMaterial&&Z.setObject(H,S),Ge===!0&&ct.setState(S,Q,!1),S.transparent===!0&&S.side===li&&S.forceSinglePass===!1?(S.side=Ln,S.needsUpdate=!0,Dn(S,F,H),S.side=dr,S.needsUpdate=!0,Dn(S,F,H),S.side=li):Dn(S,F,H)}this.compile=function(S,F,Q=null){Q===null&&(Q=S),Z!==null&&Z.renderStart(S,F,Q),C=ot.get(Q),C.init(F),I.push(C),Q.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),S!==Q&&S.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),C.setupLights(),Z!==null&&Z.updateLights(C.state.lightsArray),wn=this.localClippingEnabled,Ge=ct.init(this.clippingPlanes,wn),Ge===!0&&ct.setGlobalState(this.clippingPlanes,F),Z!==null&&Tt.render(C.state.shadowsArray,Q,F);let H=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Gt=0;Gt<bt.length;Gt++){let Rt=bt[Gt];Wi(Rt,Q,F,q),H.add(Rt)}else Wi(bt,Q,F,q),H.add(bt)}),C=I.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(S,F,Q=null){let H=this.compile(S,F,Q);return new Promise(q=>{function bt(){if(H.forEach(function(Gt){let Ut=Kt.get(Gt).currentProgram;(Ut===void 0||Ut.isReady())&&H.delete(Gt)}),H.size===0){q(S);return}setTimeout(bt,10)}Re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let bi=null;function Xi(S){bi&&bi(S)}function Is(){Mi.stop()}function Io(){Mi.start()}let Mi=new H0;Mi.setAnimationLoop(Xi),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(S){bi=S,yt.setAnimationLoop(S),S===null?Mi.stop():Mi.start()},yt.addEventListener("sessionstart",Is),yt.addEventListener("sessionend",Io),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;Z!==null&&Z.renderStart(S,F);let Q=yt.enabled===!0&&yt.isPresenting===!0,H=V!==null&&(j===null||Q)&&V.begin(U,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(F),F=yt.getCamera()),S.isScene===!0&&S.onBeforeRender(U,S,F,j),C=ot.get(S,I.length),C.init(F),C.state.textureUnits=oe.getTextureUnits(),I.push(C),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?un.setFromArrayCamera(F):fe.setFromProjectionMatrix(Oe,yi,F.reversedDepth),wn=this.localClippingEnabled,Ge=ct.init(this.clippingPlanes,wn),L=At.get(S,h.length),L.init(),h.push(L),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Gt=U.xr.getDepthSensingMesh();Gt!==null&&Or(Gt,F,-1/0,U.sortObjects)}Or(S,F,0,U.sortObjects),L.finish(),Z!==null&&Z.updateLights(C.state.lightsArray),U.sortObjects===!0&&L.sort(ue,je),Wn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Wn&&Nt.addToRenderList(L,S),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ct.beginShadows();let q=C.state.shadowsArray;if(Tt.render(q,S,F),Ge===!0&&ct.endShadows(),(H&&V.hasRenderPass())===!1){let Gt=L.opaque,Rt=L.transmissive;if(C.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Rt.length>0)for(let $t=0,ne=Ut.length;$t<ne;$t++){let _e=Ut[$t];an(Gt,Rt,S,_e)}Wn&&Nt.render(S);for(let $t=0,ne=Ut.length;$t<ne;$t++){let _e=Ut[$t];Ps(L,S,_e,_e.viewport)}}else Rt.length>0&&an(Gt,Rt,S,F),Wn&&Nt.render(S),Ps(L,S,F)}j!==null&&$===0&&(oe.updateMultisampleRenderTarget(j),oe.updateRenderTargetMipmap(j)),H&&V.end(U),S.isScene===!0&&S.onAfterRender(U,S,F),Ct.resetDefaultState(),K=-1,ut=null,I.pop(),I.length>0?(C=I[I.length-1],oe.setTextureUnits(C.state.textureUnits),Ge===!0&&ct.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?L=h[h.length-1]:L=null,Z!==null&&Z.renderEnd()};function Or(S,F,Q,H){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)Q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)C.pushLight(S),S.castShadow&&C.pushShadow(S);else if(S.isSprite){let Gt=F.isArrayCamera?un:fe;if(!S.frustumCulled||S.intersectsFrustum(Gt)){H&&dn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let Rt=ht.update(S),Ut=S.material;Ut.visible&&L.push(S,Rt,Ut,Q,dn.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Gt=F.isArrayCamera?un:fe;if(!S.frustumCulled||S.intersectsFrustum(Gt)){let Rt=ht.update(S),Ut=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dn.copy(S.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),dn.copy(Rt.boundingSphere.center)),dn.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ut)){let $t=Rt.groups;for(let ne=0,_e=$t.length;ne<_e;ne++){let qt=$t[ne],Qt=Ut[qt.materialIndex];Qt&&Qt.visible&&L.push(S,Rt,Qt,Q,dn.z,qt,F)}}else Ut.visible&&L.push(S,Rt,Ut,Q,dn.z,null,F)}}}let bt=S.children;for(let Gt=0,Rt=bt.length;Gt<Rt;Gt++)Or(bt[Gt],F,Q,H)}function Ps(S,F,Q,H){let{opaque:q,transmissive:bt,transparent:Gt}=S;C.setupLightsView(Q),Ge===!0&&ct.setGlobalState(U.clippingPlanes,Q),H&&Et.viewport(vt.copy(H)),q.length>0&&ss(q,F,Q),bt.length>0&&ss(bt,F,Q),Gt.length>0&&ss(Gt,F,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function an(S,F,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[H.id]===void 0){let qt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[H.id]=new oi(1,1,{generateMipmaps:!0,type:qt?Hi:Qn,minFilter:Es,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=C.state.transmissionRenderTarget[H.id],Gt=H.viewport||vt;bt.setSize(Gt.z*U.transmissionResolutionScale,Gt.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(lt),at=U.getClearAlpha(),at<1&&U.setClearColor(16777215,.5),U.clear(),Wn&&Nt.render(Q);let ne=U.toneMapping;U.toneMapping=fr;let _e=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),C.setupLightsView(H),Ge===!0&&ct.setGlobalState(U.clippingPlanes,H),ss(S,Q,H),oe.updateMultisampleRenderTarget(bt),oe.updateRenderTargetMipmap(bt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Qt=0,We=F.length;Qt<We;Qt++){let Ce=F[Qt],{object:xe,geometry:gn,material:Xt,group:ln}=Ce;if(Xt.side===li&&xe.layers.test(H.layers)){let pe=Xt.side;Xt.side=Ln,Xt.needsUpdate=!0,ll(xe,Q,H,gn,Xt,ln),Xt.side=pe,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(oe.updateMultisampleRenderTarget(bt),oe.updateRenderTargetMipmap(bt))}U.setRenderTarget(Rt,Ut,$t),U.setClearColor(lt,at),_e!==void 0&&(H.viewport=_e),U.toneMapping=ne}function ss(S,F,Q){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=S.length;q<bt;q++){let Gt=S[q],{object:Rt,geometry:Ut,group:$t}=Gt,ne=Gt.material;ne.allowOverride===!0&&H!==null&&(ne=H),Rt.layers.test(Q.layers)&&ll(Rt,F,Q,Ut,ne,$t)}}function ll(S,F,Q,H,q,bt){Z!==null&&q.isNodeMaterial&&Z.setObject(S,q),S.onBeforeRender(U,F,Q,H,q,bt),S.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(U,F,Q,H,S,bt),q.transparent===!0&&q.side===li&&q.forceSinglePass===!1?(q.side=Ln,q.needsUpdate=!0,U.renderBufferDirect(Q,F,H,q,S,bt),q.side=dr,q.needsUpdate=!0,U.renderBufferDirect(Q,F,H,q,S,bt),q.side=li):U.renderBufferDirect(Q,F,H,q,S,bt),S.onAfterRender(U,F,Q,H,q,bt)}function En(S){let F=0;for(let Q of S)Q.texture!==null&&F++;return F}function Dn(S,F,Q){F.isScene!==!0&&(F=Gn);let H=Kt.get(S),q=C.state.lights,bt=C.state.shadowsArray,Gt=q.state.version,Rt=dt.getParameters(S,q.state,bt,F,Q,C.state.lightProbeGridArray),Ut=dt.getProgramCacheKey(Rt),$t=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let ne=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=P.get(S.envMap||H.environment,ne),H.envMapRotation=H.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",le),$t=new Map,H.programs=$t,H.programVariants=new Map);let _e=$t.get(Ut);if(_e!==void 0){if(H.currentProgram===_e&&H.lightsStateVersion===Gt)return os(S,Rt),_e}else Rt.uniforms=dt.getUniforms(S),Z!==null&&S.isNodeMaterial&&Z.build(S,Q,Rt),S.onBeforeCompile(Rt,U),_e=dt.acquireProgram(Rt,Ut),$t.set(Ut,_e),H.uniforms=Rt.uniforms;let qt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qt.clippingPlanes=ct.uniform),os(S,Rt),H.needsLights=Br(S),H.lightsStateVersion=Gt,H.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=En(C.state.lightProbeGridArray),H.currentProgram=_e,H.uniformsList=null,_e}function Si(S,F,Q,H,q){let bt=Kt.get(S),Gt=bt.currentProgram.id+","+H+","+q,Rt=bt.programVariants.get(Gt);return Rt===void 0?(Rt=Dn(S,F,Q),bt.programVariants.set(Gt,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=q),Rt}function Ls(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=So.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function os(S,F){let Q=Kt.get(S);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function as(S,F,Q,H,q){F.isScene!==!0&&(F=Gn),oe.resetTextureUnits();let bt=F.fog,Gt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,Rt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Se.workingColorSpace,Ut=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,$t=P.get(H.envMap||Gt,Ut),ne=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,_e=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qt=!!Q.morphAttributes.position,Qt=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,Ce=fr;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let xe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gn=xe!==void 0?xe.length:0,Xt=Kt.get(H),ln=C.state.lights;if(Ge===!0&&(wn===!0||S!==ut)){let Be=S===ut&&H.id===K;ct.setState(H,S,Be)}let pe=!1,ui=!1;H.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==ln.state.version||q.isBatchedMesh&&Xt.batching===!1||!q.isBatchedMesh&&Xt.batching===!0||q.isBatchedMesh&&Xt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Xt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Xt.instancing===!1||!q.isInstancedMesh&&Xt.instancing===!0||q.isSkinnedMesh&&Xt.skinning===!1||!q.isSkinnedMesh&&Xt.skinning===!0||q.isInstancedMesh&&Xt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xt.instancingMorph===!1&&q.morphTexture!==null||Xt.envMap!==$t||H.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ct.numPlanes||Xt.numIntersection!==ct.numIntersection)||Xt.vertexAlphas!==ne||Xt.vertexTangents!==_e||Xt.morphTargets!==qt||Xt.morphNormals!==Qt||Xt.morphColors!==We||Xt.morphTargetsCount!==gn||Xt.numLightProbeGrids!==En(C.state.lightProbeGridArray)?pe=!0:(Xt.outputColorSpace!==Rt||Xt.toneMapping!==Ce)&&(ui=!0):(pe=!0,Xt.__version=H.version);let Ke=Xt.currentProgram;(pe===!0||ui===!0)&&(Ke=ui===!0?Si(H,F,q,Rt,Ce):Dn(H,F,q),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,Ke,Xt));let Le=!1,hi=!1,Nn=!1,ve=Ke.getUniforms(),ze=Xt.uniforms;if(Et.useProgram(Ke.program)&&(Le=!0,hi=!0,Nn=!0),H.id!==K&&(K=H.id,hi=!0),Le||ut!==S){Et.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(z,"projectionMatrix",S.projectionMatrix),ve.setValue(z,"viewMatrix",S.matrixWorldInverse);let He=ve.map.cameraPosition;He!==void 0&&He.setValue(z,jn.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&ve.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),ut!==S&&(ut=S,hi=!0,Nn=!0)}if(Xt.needsLights&&(ln.state.sunShadowMap.length>0&&ve.setValue(z,"sunShadowMap",ln.state.sunShadowMap,oe),ln.state.directionalShadowMap.length>0&&ve.setValue(z,"directionalShadowMap",ln.state.directionalShadowMap,oe),ln.state.spotShadowMap.length>0&&ve.setValue(z,"spotShadowMap",ln.state.spotShadowMap,oe),ln.state.pointShadowMap.length>0&&ve.setValue(z,"pointShadowMap",ln.state.pointShadowMap,oe)),q.isSkinnedMesh){ve.setOptional(z,q,"bindMatrix"),ve.setOptional(z,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(z,"boneTexture",Be.boneTexture,oe))}q.isBatchedMesh&&(ve.setOptional(z,q,"batchingTexture"),ve.setValue(z,"batchingTexture",q._matricesTexture,oe),ve.setOptional(z,q,"batchingIdTexture"),ve.setValue(z,"batchingIdTexture",q._indirectTexture,oe),ve.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(z,"batchingColorTexture",q._colorsTexture,oe));let Xn=Q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&N.update(q,Q,Ke),(hi||Xt.receiveShadow!==q.receiveShadow)&&(Xt.receiveShadow=q.receiveShadow,ve.setValue(z,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=fw()),hi){if(ve.setValue(z,"toneMappingExposure",U.toneMappingExposure),Xt.needsLights&&Po(ze,Nn),bt&&H.fog===!0&&Mt.refreshFogUniforms(ze,bt),Mt.refreshMaterialUniforms(ze,H,Dt,Yt,C.state.transmissionRenderTarget[S.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Be=w,He=0;for(let ti of C.state.lightProbeGridArray)ti.texture!==null&&(Be.textures[He]=ti.texture,Be.min[He]=ti.boundingBox.min,Be.max[He]=ti.boundingBox.max,Be.resolution[He]=ti.resolution,Be.intensity[He]=ti.intensity,He++);for(let ti in Be)Be[ti].length=He;ze.probesSH.value=Be.textures,ze.probesMin.value=Be.min,ze.probesMax.value=Be.max,ze.probesResolution.value=Be.resolution,ze.probesIntensity.value=Be.intensity}So.upload(z,Ls(Xt),ze,oe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(So.upload(z,Ls(Xt),ze,oe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(z,"center",q.center),ve.setValue(z,"modelViewMatrix",q.modelViewMatrix),ve.setValue(z,"normalMatrix",q.normalMatrix),ve.setValue(z,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Be=H.uniformsGroups;for(let He=0,ti=Be.length;He<ti;He++){let An=Be[He];Lt.update(An,Ke),Lt.bind(An,Ke)}}return Ke}function Po(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Br(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,F,Q){let H=Kt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Kt.get(S.texture).__webglTexture=F,Kt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let Q=Kt.get(S);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,Q=0){j=S,J=F,$=Q;let H=null,q=!1,bt=!1;if(S){let Rt=Kt.get(S);if(Rt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(z.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest,Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(te),K=-1;return}else if(Rt.__webglFramebuffer===void 0)oe.setupRenderTarget(S);else if(Rt.__hasExternalTextures)oe.rebindTextures(S,Kt.get(S.texture).__webglTexture,Kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ne=S.depthTexture;if(Rt.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(S.width!==ne.image.width||S.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(S)}}let Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(bt=!0);let $t=Kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[F])?H=$t[F][Q]:H=$t[F],q=!0):S.samples>0&&oe.useMultisampledRTT(S)===!1?H=Kt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[Q]:H=$t,vt.copy(S.viewport),Pt.copy(S.scissor),te=S.scissorTest}else vt.copy(_t).multiplyScalar(Dt).round(),Pt.copy(Ie).multiplyScalar(Dt).round(),te=ge;if(Q!==0&&(H=v),Et.bindFramebuffer(z.FRAMEBUFFER,H)&&Et.drawBuffers(S,H),Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(te),q){let Rt=Kt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,Q)}else if(bt){let Rt=F;for(let Ut=0;Ut<S.textures.length;Ut++){let $t=Kt.get(S.textures[Ut]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,Q,Rt)}}else if(S!==null&&Q!==0){let Rt=Kt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rt.__webglTexture,Q)}K=-1};function Lo(S){let F=Kt.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Pe.textureFormatReadable(S.format),F.__typeReadable=Pe.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,Q,H,q,bt,Gt,Rt=0){if(!(S&&S.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);try{let ne=S.textures[Rt],_e=ne.format,qt=ne.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Qt=Lo(ne);if(Qt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-H&&Q>=0&&Q<=S.height-q&&z.readPixels(F,Q,H,q,St.convert(_e),St.convert(qt),bt)}finally{Et.bindFramebuffer(z.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,F,Q,H,q,bt,Gt,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ut=Ut[Gt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=S.width-H&&Q>=0&&Q<=S.height-q){let $t=Et.getBoundFramebuffer(z.READ_FRAMEBUFFER);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);let ne=S.textures[Rt],_e=ne.format,qt=ne.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Rt);let Qt=Lo(ne);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,bt.byteLength,z.STREAM_READ),z.readPixels(F,Q,H,q,St.convert(_e),St.convert(qt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(z.READ_FRAMEBUFFER,$t);let Ce=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await u0(z,Ce,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,bt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(We),z.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,Q=0){let H=Math.pow(2,-Q),q=Math.floor(S.image.width*H),bt=Math.floor(S.image.height*H),Gt=F!==null?F.x:0,Rt=F!==null?F.y:0;oe.setTexture2D(S,0),Et.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Gt,Rt,q,bt),Et.unbindTexture()},this.copyTextureToTexture=function(S,F,Q=null,H=null,q=0,bt=0){let Gt,Rt,Ut,$t,ne,_e,qt,Qt,We,Ce=S.isCompressedTexture?S.mipmaps[bt]:S.image;if(Q!==null)Gt=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,ne=Q.min.y,_e=Q.isBox3?Q.min.z:0;else{let ve=Math.pow(2,-q);Gt=Math.floor(S.width*ve),Rt=Math.floor(S.height*ve),S.isDataArrayTexture?Ut=Ce.depth:S.isData3DTexture?Ut=Math.floor(Ce.depth*ve):Ut=1,$t=0,ne=0,_e=0}H!==null?(qt=H.x,Qt=H.y,We=H.z):(qt=0,Qt=0,We=0);let xe=St.convert(F.format),gn=St.convert(F.type),Xt;F.isData3DTexture?(oe.setTexture3D(F,0),Xt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(oe.setTexture2DArray(F,0),Xt=z.TEXTURE_2D_ARRAY):(oe.setTexture2D(F,0),Xt=z.TEXTURE_2D),Et.activeTexture(z.TEXTURE0),Et.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),Et.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Et.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let ln=Et.getParameter(z.UNPACK_ROW_LENGTH),pe=Et.getParameter(z.UNPACK_IMAGE_HEIGHT),ui=Et.getParameter(z.UNPACK_SKIP_PIXELS),Ke=Et.getParameter(z.UNPACK_SKIP_ROWS),Le=Et.getParameter(z.UNPACK_SKIP_IMAGES);Et.pixelStorei(z.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,$t),Et.pixelStorei(z.UNPACK_SKIP_ROWS,ne),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let hi=S.isDataArrayTexture||S.isData3DTexture,Nn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let ve=Kt.get(S),ze=Kt.get(F),Xn=Kt.get(ve.__renderTarget),Be=Kt.get(ze.__renderTarget);Et.bindFramebuffer(z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<Ut;He++)hi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(S).__webglTexture,q,_e+He),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,bt,We+He)),z.blitFramebuffer($t,ne,$t+Gt,ne+Rt,qt,Qt,qt+Gt,Qt+Rt,z.DEPTH_BUFFER_BIT,z.NEAREST);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Kt.has(S)){let ve=Kt.get(S),ze=Kt.get(F);Et.bindFramebuffer(z.READ_FRAMEBUFFER,X),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,nt);for(let Xn=0;Xn<Ut;Xn++)hi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ve.__webglTexture,q,_e+Xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ve.__webglTexture,q),Nn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.__webglTexture,bt,We+Xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ze.__webglTexture,bt),q!==0?z.blitFramebuffer($t,ne,$t+Gt,ne+Rt,qt,Qt,qt+Gt,Qt+Rt,z.COLOR_BUFFER_BIT,z.NEAREST):Nn?z.copyTexSubImage3D(Xt,bt,qt,Qt,We+Xn,$t,ne,Gt,Rt):z.copyTexSubImage2D(Xt,bt,qt,Qt,$t,ne,Gt,Rt);Et.bindFramebuffer(z.READ_FRAMEBUFFER,null),Et.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Nn?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Xt,bt,qt,Qt,We,Gt,Rt,Ut,xe,gn,Ce.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,bt,qt,Qt,We,Ce.width,Ce.height,Ut,xe,Ce.data):z.texSubImage3D(Xt,bt,qt,Qt,We,Gt,Rt,Ut,xe,gn,Ce):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Gt,Rt,xe,gn,Ce.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Ce.width,Ce.height,xe,Ce.data):z.texSubImage2D(z.TEXTURE_2D,bt,qt,Qt,Gt,Rt,xe,gn,Ce);Et.pixelStorei(z.UNPACK_ROW_LENGTH,ln),Et.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),Et.pixelStorei(z.UNPACK_SKIP_PIXELS,ui),Et.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),Et.pixelStorei(z.UNPACK_SKIP_IMAGES,Le),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),Et.unbindTexture()},this.initRenderTarget=function(S){Kt.get(S).__webglFramebuffer===void 0&&oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?oe.setTextureCube(S,0):S.isData3DTexture?oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?oe.setTexture2DArray(S,0):oe.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){J=0,$=0,j=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}});function Ao(i){return new ka({color:0,emissive:16777215,emissiveIntensity:i})}var Yu,Q0=Xr(()=>{Ef();Yu=class extends bs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new jr;t.deleteAttribute("uv");let e=new Ur({side:Ln}),n=new Ur,r=new Ss(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new cn(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ra(t,n,6),l=new Hn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new cn(t,Ao(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new cn(t,Ao(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new cn(t,Ao(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new cn(t,Ao(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let f=new cn(t,Ao(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let x=new cn(t,Ao(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function ex(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function Af(i){let t=ex(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return $u[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function mw(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function j0(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":""].join("|")}function gw(i,t){let e=mw(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=ex(i.tex),o=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!o&&!l),u=!s&&!c&&!o&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:o,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c||!i.n||i.carcSide),decal:c,wallPlaster:u},vColor:r.hex}}function tx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Co(i,t,e,n,r,s,o,l,c,u,p){let m=e[0]-t[0],f=e[1]-t[1],x=e[2]-t[2],_=n[0]-t[0],E=n[1]-t[1],y=n[2]-t[2],g=f*y-x*E,R=x*_-m*y,A=m*E-f*_;if(g*r+R*s+A*o<0){let h=e;e=n,n=h}let w=l(t),L=l(e),C=l(n);i.pos.push(t[0]*Je,t[1]*Je,t[2]*Je,e[0]*Je,e[1]*Je,e[2]*Je,n[0]*Je,n[1]*Je,n[2]*Je),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(w[0],w[1],L[0],L[1],C[0],C[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function xw(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let A=r[1][0]-r[0][0],w=r[1][1]-r[0][1],L=r[1][2]-r[0][2],C=r[2][0]-r[0][0],h=r[2][1]-r[0][1],I=r[2][2]-r[0][2],V=w*I-L*h,U=L*C-A*I,G=A*h-w*C,Z=Math.hypot(V,U,G);Z>1e-6&&(s=V/Z,o=U/Z,l=G/Z)}let c=Math.abs(s),u=Math.abs(o),p=Math.abs(l),m=1/Math.max(.05,e),f=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,x=A=>{if(f){let h=(A[0]-f.o[0])*Je,I=(A[1]-f.o[1])*Je,V=(A[2]-f.o[2])*Je,U=(h*f.ux[0]+I*f.ux[1]+V*f.ux[2])*m,G=(h*f.uy[0]+I*f.uy[1]+V*f.uy[2])*m;return[U,G]}let w=A[0]*Je,L=A[1]*Je,C=A[2]*Je;return p>=c&&p>=u?[w*m,L*m]:c>=u?[L*m,C*m]:[w*m,C*m]},_=1,E=1,y=1;if(i.matSpec.vertexColors&&(Ro.set(n),t.tag?.part==="front"&&!tx(r)&&!t.hole&&(t.stroke?Ro.multiplyScalar(.92):t.fine&&t.noEdge&&Ro.multiplyScalar(.82)),_=Ro.r,E=Ro.g,y=Ro.b),tx(r)){let A=[r[0],r[1],r[2],r[3]],w=[r[5],r[8],r[7],r[6]];for(let L=0;L<4;L++){let C=(L+1)%4;Co(i,A[L],A[C],w[C],s,o,l,x,_,E,y),Co(i,A[L],w[C],w[L],s,o,l,x,_,E,y)}return}let g=t.hole;if(g&&g.length===4&&r.length===4){let A=r.map(w=>{let L=g[0],C=1/0;for(let h of g){let I=(h[0]-w[0])**2+(h[1]-w[1])**2+(h[2]-w[2])**2;I<C&&(C=I,L=h)}return L});for(let w=0;w<4;w++){let L=(w+1)%4;Co(i,r[w],r[L],A[L],s,o,l,x,_,E,y),Co(i,r[w],A[L],A[w],s,o,l,x,_,E,y)}return}if(r.length>=4){let A=[];for(let w of r)(!A.length||Math.hypot(w[0]-A[A.length-1][0],w[1]-A[A.length-1][1],w[2]-A[A.length-1][2])>.1)&&A.push(w);if(A.length>=2&&Math.hypot(A[0][0]-A[A.length-1][0],A[0][1]-A[A.length-1][1],A[0][2]-A[A.length-1][2])<.1&&A.pop(),A.length>=3){let w=A.map(C=>p>=c&&p>=u?new he(C[0],C[1]):c>=u?new he(C[1],C[2]):new he(C[0],C[2])),L=Fa.triangulateShape(w,[]);if(L.length>0){for(let[C,h,I]of L)Co(i,A[C],A[h],A[I],s,o,l,x,_,E,y);return}}}let R=r[0];for(let A=1;A<r.length-1;A++)Co(i,R,r[A],r[A+1],s,o,l,x,_,E,y)}var Je,$u,Ro,Zu,nx=Xr(()=>{Ef();Q0();hm();Ap();Je=.001,$u={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Ro=new se;Zu=class{constructor(t,e){$e(this,"renderer");$e(this,"threeScene");$e(this,"camera");$e(this,"pmrem");$e(this,"envRT");$e(this,"keyLight");$e(this,"hemiLight");$e(this,"fillLight");$e(this,"roomLight");$e(this,"loader");$e(this,"texCache",new Map);$e(this,"roughCache",new Map);$e(this,"matCache",new Map);$e(this,"rootGroup",new vi);$e(this,"ceilingGroup",new vi);$e(this,"wallGroups",new Map);$e(this,"virtWallMeta",new Map);$e(this,"stubGroups",new Map);$e(this,"builtFor",null);$e(this,"lastDark",null);$e(this,"lastLights",null);$e(this,"lastLevel",-1);$e(this,"onTexReady");$e(this,"drawCalls",0);this.onTexReady=e;let n=new Wu({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=In,n.toneMapping=Ya,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=jc,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new bs;r.background=new se("#f3efe8"),this.threeScene=r,this.pmrem=new wo(n),this.envRT=this.pmrem.fromScene(new Yu,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new kn(46,1,.08,45),this.hemiLight=new Va("#faf6ee","#c4b6a2",.38),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new yo("#fff4e0",1.75),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new yo("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Ss("#ffe8c2",.55,7.5,1.6),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new Ha}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=Af(t);if(n){let s=$u[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=In,o.wrapS=ki,o.wrapT=ki;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Sh(t)&&typeof document<"u"){let s=Tp(t);if(s){let o=new Ia(s);o.colorSpace=In,o.wrapS=ki,o.wrapT=ki;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=$u[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=Gi,r.wrapS=ki,r.wrapT=ki;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=j0(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?Af(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let x=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",_=new Ur({color:new se(t.color),emissive:new se(t.color),emissiveIntensity:x?.92:1.35,roughness:.4,metalness:0,side:li});return this.matCache.set(e,_),_}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"?.22:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,p=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:c?.14:t.frontSatin?.1:.04,m=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18,f=new Ba({color:new se(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:p,clearcoatRoughness:m,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?li:dr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,f),f}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=(g,R)=>{let A=g.get(R);return A||(A=new Map,g.set(R,A)),A},l=(g,R,A)=>{if(R.hitOnly)return;let{spec:w,vColor:L}=gw(R,A);if(w.alpha<=.01)return;let C=j0(w),h=g.get(C);h||(h={pos:[],norm:[],uv:[],col:[],matSpec:w},g.set(C,h));let I=w.texKey?Af(w.texKey):null,V=I?$u[I].tileM:w.texKey?(Sh(w.texKey)?.def?.tileW||600)*Je:1;xw(h,R,V,L)};for(let g of t.objs){let R=!!(g.dress&&g.dress.startsWith("led:"));if(g.ceiling){for(let C of g.faces)l(n,C,R);continue}let A=g.wi!==void 0?g.wi:g.faces.find(C=>C.tag&&C.tag.wi!==void 0)?.tag?.wi;g.virtWall&&A!==void 0&&this.virtWallMeta.set(A,g.virtWall);let L=(g.layer===1||g.layer===1.5)&&!g.unitId&&A!==void 0?o(r,A):e;for(let C of g.faces)l(L,C,R)}for(let g of t.trim){let R=o(r,g.wi);for(let A of g.faces)l(R,A,!1)}for(let g of t.segs){if(g.isl)continue;let R=(w,L,C)=>[g.a[0]+g.dir[0]*w+g.n[0]*L,g.a[1]+g.dir[1]*w+g.n[1]*L,C],A=o(s,g.wi);for(let w of sm(g,R))l(A,w,!1)}let c=(g,R,A)=>{for(let w of g.values()){if(w.pos.length===0)continue;let L=new ur;L.setAttribute("position",new Pn(w.pos,3)),L.setAttribute("normal",new Pn(w.norm,3)),L.setAttribute("uv",new Pn(w.uv,2)),w.matSpec.vertexColors&&w.col.length===w.pos.length&&L.setAttribute("color",new Pn(w.col,3));let C=this.getMaterial(w.matSpec),h=new cn(L,C);h.castShadow=A&&!w.matSpec.decal&&w.matSpec.alpha>=.95&&!w.matSpec.emissive,h.receiveShadow=!w.matSpec.emissive,R.add(h)}};c(e,this.rootGroup,!0),c(n,this.ceilingGroup,!1);for(let[g,R]of r){let A=new vi;c(R,A,!1),this.wallGroups.set(g,A),this.rootGroup.add(A)}for(let[g,R]of s){let A=new vi;A.visible=!1,c(R,A,!1),this.stubGroups.set(g,A),this.rootGroup.add(A)}let[u,p,m,f]=t.bbox,x=(u+m)*.5*Je,_=(p+f)*.5*Je,E=Math.max(2.5,Math.hypot(m-u,f-p)*Je*.72);this.keyLight.position.set(x-E*.85,_-E*.65,3.1),this.keyLight.target.position.set(x,_,.9),this.roomLight.position.set(x,_,2.2),this.keyLight.target.updateMatrixWorld();let y=this.keyLight.shadow.camera;y.left=-E,y.right=E,y.top=E,y.bottom=-E,y.near=.5,y.far=16,y.updateProjectionMatrix(),this.fillLight.position.set(x+E*.8,_+E*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new he);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1);let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),m=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==m||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new se(n.dark?"#1e1d1b":"#f3efe8");let E=m?1+.14*p:1;this.keyLight.intensity=1.75*E,this.hemiLight.intensity=(n.dark?.28:.38)*E,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(m?1+.08*p:1),this.roomLight.intensity=m?.65*Math.max(.25,p):0;let y=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=y>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=m,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let E of t.segs)if(!E.isl){let y=e.pos[0]-E.a[0],g=e.pos[1]-E.a[1],R=e.pos[2]-E.a[2];y*E.n[0]+g*E.n[1]+R*E.n[2]<=0&&f.add(E.wi)}}for(let[E,y]of this.wallGroups){let g=this.virtWallMeta.get(E);if(g){let R=(e.pos[0]-g.mx)*g.nx+(e.pos[1]-g.my)*g.ny;y.visible=R>120}else y.visible=!f.has(E)}for(let[E,y]of this.stubGroups)y.visible=f.has(E);this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let x=this.camera;x.position.set(e.pos[0]*Je,e.pos[1]*Je,e.pos[2]*Je),x.up.set(e.u[0],e.u[1],e.u[2]),x.lookAt((e.pos[0]+e.f[0]*1e3)*Je,(e.pos[1]+e.f[1]*1e3)*Je,(e.pos[2]+e.f[2]*1e3)*Je);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;x.fov=_,x.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?x.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):x.clearViewOffset(),x.updateProjectionMatrix(),this.renderer.render(this.threeScene,x),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new he),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function _w(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function lx(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Rh(e)==="freezer"?"Freezer":Rh(e)==="fridge"?"Fridge":"Fridge freezer":kl(e);return`Unit ${oa(i,e.id)} \xB7 ${r} ${e.width}${n}`}function cx({on:i,color:t}){return(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function vw({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:m,onCloseUnit:f,panel:x,tools:_,total:E,trade:y=!0,fill:g,finishes:R,grab:A,interior:w,faces:L,seamLabel:C,preview:h,onBlank:I,onJob:V,moveIsland:U,autoBtn:G}){let Z=(0,Y.useRef)(0),v=ca(),X=v.kind==="dark",nt=e.legs===!0,J=e.lights===!0,$=Li(e),[j,K]=(0,Y.useState)([]),ut=(0,Y.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,Y.useRef)(e.lights===!0?1:0),Pt=(0,Y.useRef)(Li(e)||100);e.lights===!0&&(Pt.current=Li(e)||Pt.current);let te=(0,Y.useRef)(()=>{}),lt=(0,Y.useRef)({hob:[],open:[]});lt.current={hob:j,open:l||[]};let[at,Vt]=(0,Y.useState)(!1),[Yt,Dt]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=()=>{if(!h){Vt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ue=(a,b)=>{try{let d=localStorage.getItem(a);return d===null?b:d}catch{return b}},je=(a,b)=>{try{localStorage.setItem(a,b)}catch{}},[_t,Ie]=(0,Y.useState)(()=>typeof window<"u"&&window.innerWidth>=Cf),[ge,fe]=(0,Y.useState)("peek"),[un,Ge]=(0,Y.useState)(!1),[wn,Oe]=(0,Y.useState)("colours"),[jn,dn]=(0,Y.useState)(null),[Gn,Wn]=(0,Y.useState)(()=>_n(Number(ue("millcut-3d-panel-w",String(rx)))||rx,Cs,4e3)),[Tn,z]=(0,Y.useState)(()=>ue("millcut-3d-panel","1")!=="0"),vn=(0,Y.useRef)(null),Re=(0,Y.useRef)(!1),Pe=(0,Y.useRef)(null),[Et,tn]=(0,Y.useState)({w:0,h:0}),[Kt,oe]=(0,Y.useState)(null),P=(0,Y.useRef)(null),M=_t?Tn:ge!=="peek",W=a=>{let b=typeof a=="function"?a(M):a;_t?(z(b),je("millcut-3d-panel",b?"1":"0")):fe(b?"half":"peek")},[ht,dt]=(0,Y.useState)("orbit"),[Mt,At]=(0,Y.useState)(!1),[ot,ct]=(0,Y.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Tt=a=>{ct(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[Nt,N]=(0,Y.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:ks}catch{return ks}}),st=a=>{let b=Math.max(0,Math.min(100,Math.round(a)));N(b);try{localStorage.setItem("millcut-shadow-level",String(b))}catch{}},[xt,St]=(0,Y.useState)(()=>zp()),Ct=(0,Y.useRef)(xt);Ct.current=xt;let Lt=a=>{Ct.current=a,St(a),Hp(a)},[Ot,yt]=(0,Y.useState)(()=>Yp()),ee=(0,Y.useRef)(Ot);ee.current=Ot,(0,Y.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let D=Ee.current,k=ee.current;d.forEach(O=>{let B=Nl.find(rt=>rt.type===O);if(!B||k.figs.length>=Ih)return;let et=D?Fl(D,k.figs,e.ceiling):{x:0,y:0};k={on:!0,figs:[...k.figs,{id:Math.random().toString(36).slice(2,8),type:B.type,x:Math.round(et.x),y:Math.round(et.y),h:B.h}]}}),Wt(k)},b=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(b),window.removeEventListener("millcut-people-drain",a)}},[]);let Wt=a=>{ee.current=a,yt(a),Ph(a)},It=a=>{let b=ee.current;if(a&&!b.figs.length){let d=Ee.current,D=d?Fl(d,[],e.ceiling):{x:0,y:0};Wt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:Wp("man").h}]})}else Wt({...b,on:a})},le=(0,Y.useRef)(Nt);le.current=Nt;let Ue=(0,Y.useRef)(ot);Ue.current=ot&&y;let[hn,Wi]=(0,Y.useState)(""),[bi,Xi]=(0,Y.useState)(!1),Is=(0,Y.useRef)(null),Io=_t&&!at&&!h,Mi=!!x&&Io,[Or,Ps]=(0,Y.useState)(!0),an=!!x&&!Io,ss=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),ll=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(ss(a),Math.min(a*.7,a-260))),En=!!n&&!x&&ht!=="walk"&&(_t||!M)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(b=>b.id===n))),Dn=(0,Y.useRef)(0),Si=(0,Y.useRef)(1),Ls=0,[os,as]=(0,Y.useState)(!1),[Po,Br]=(0,Y.useState)(null),[Lo,S]=(0,Y.useState)(""),[F,Q]=(0,Y.useState)(""),[H,q]=(0,Y.useState)(null),bt=(0,Y.useRef)(0),Gt=(0,Y.useRef)(!1),Rt=(a,b)=>{if(!V||h)return!1;let d=ps(Ti.current,a,b);if(!d||!d.unitId)return!1;let D=e.walls.flatMap(k=>k.units||[]).find(k=>k.id===d.unitId);return!D||!Dp(D)?!1:(q({x:a,y:b,id:D.id}),!0)};(0,Y.useLayoutEffect)(()=>{if(!H)return;let a=document.getElementById("unit-menu"),b=Fo.current;if(!a||!b)return;let d=b.clientWidth,D=b.clientHeight,k=b.getBoundingClientRect(),O=8,B=d-8,et=8,rt=D-8;b.querySelectorAll("button, [role=button], select").forEach(mt=>{if(a.contains(mt))return;let zt=mt.getBoundingClientRect();if(zt.width<2||zt.height<2)return;let Jt=zt.left-k.left,Bt=zt.right-k.left,tt=zt.top-k.top,gt=zt.bottom-k.top,wt=(Jt+Bt)/2,Ht=(tt+gt)/2;wt>d*.62?B=Math.min(B,Jt-6):Ht<D*.4?et=Math.max(et,gt+6):Ht>D*.6?rt=Math.min(rt,tt-6):wt<d*.3&&(O=Math.max(O,Bt+6))}),B-O<170&&(O=8,B=d-8),rt-et<110&&(et=8,rt=D-8);let pt=Math.max(150,Math.min(280,B-O));a.style.width=pt+"px",a.style.maxHeight=Math.max(100,rt-et)+"px";let ft=Math.min(a.scrollHeight,rt-et);a.style.left=Math.round(Math.max(O,Math.min(B-pt,H.x+8)))+"px",a.style.top=Math.round(Math.max(et,Math.min(rt-ft,H.y+8)))+"px"});let Ut=(a,b)=>C?C(a):`Line at ${Math.round(b)} mm`,[$t,ne]=(0,Y.useState)(null),[_e,qt]=(0,Y.useState)(!1),[Qt,We]=(0,Y.useState)(null),Ce=(0,Y.useRef)(null),[xe,gn]=(0,Y.useState)("closed"),[Xt,ln]=(0,Y.useState)(""),[pe,ui]=(0,Y.useState)(!1),Ke=(0,Y.useRef)(0),[Le,hi]=(0,Y.useState)(null),[Nn,ve]=(0,Y.useState)(!1),[ze,Xn]=(0,Y.useState)([]),[Be,He]=(0,Y.useState)(!1),[ti,An]=(0,Y.useState)(""),[Zt,ux]=(0,Y.useState)({w:360,h:300}),[Do,Lf]=(0,Y.useState)(0),cl=(0,Y.useRef)(0),ul=(0,Y.useRef)(0),Xe=typeof window<"u"&&window.innerWidth<600,ei=!_t&&!at&&!h&&Do>0,hl=(a,b)=>ei&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(b,Math.ceil(a*1.2)):b,Ae=(0,Y.useRef)(Zt);Ae.current=Zt;let No=Zt.w<353?ix+50:ix,Df=Math.max(No+100,Math.round(Zt.h*(Zt.h<400?.55:.3))),Ku=Math.round(Zt.h*(Zt.h<400?.78:.6)),dl=ge==="peek"?No:ge==="half"?Df:Ku,fl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,bn=fl&&En,[Nf,hx]=(0,Y.useState)(null),Uo=!_t&&(!!x||bn||En&&Zt.w>Zt.h&&Zt.h<360),Uf=_t||Uo||ei?0:No,Ff=_t||Uo||ei?0:Kt!==null?Kt:dl,di=an?bi?ll(Zt.h):ss(Zt.h):0,Of=Zt.h?di/Zt.h:0,[xr,Qu]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let a=()=>{if(at){Qu(0);return}let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b||!d||getComputedStyle(d).display==="none"||ta()){Qu(0);return}let D=Math.round(b.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);Qu(k=>k===Math.max(0,D)?k:Math.max(0,D))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[at,an,di,Zt.h,Ff]);let Bf=!_t&&!Uo&&!an&&!at?xr:0,qn=Ff+Bf;(0,Y.useEffect)(()=>{if(!x){Xi(!1);return}if(at)return;let a=window.setTimeout(()=>{let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b)return;let D=d&&getComputedStyle(d).display!=="none"&&!ta()?d.getBoundingClientRect().top:window.innerHeight,k=b.getBoundingClientRect();k.bottom>D-8&&window.scrollBy({top:k.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!x,at,di]);let kf=(0,Y.useRef)(null),[Yn,zf]=(0,Y.useState)(0),[dx,fx]=(0,Y.useState)(0),qi=!!En&&!w&&!_t&&!h&&Zt.w>=340&&Zt.w>Zt.h&&!an,Hf=an?di+xr:En&&!qi&&!bn?(Yn?Math.max(0,Yn-dx)+14:w?100:66)+qn:qn;Dn.current=ei?-Math.round(Ae.current.h*.0245):(Ls-Math.max(Hf,Uf))/2,Si.current=ei?1.12*(ul.current>0&&Do>ul.current?Do/ul.current:1):Math.max(.3,Math.min(1,(Ae.current.h-Ls-Math.max(Hf,Uf))/Math.max(1,Ae.current.h))),(0,Y.useEffect)(()=>{let a=Bo.current;if(!a||!fi.current||we.current!=="orbit")return;let b=window.setTimeout(()=>{Bo.current===a&&fi.current&&Ai(Zf(a.f0,a.id),400)},80);return()=>window.clearTimeout(b)},[an,di,qi]);let Fo=(0,Y.useRef)(null),yr=(0,Y.useRef)(null),ju=(0,Y.useRef)(null),wi=(0,Y.useRef)(null),Oo=(0,Y.useRef)("");(0,Y.useEffect)(()=>{let a=ju.current;if(!a){Oo.current="no-glCv";return}let b=null;try{b=new Zu(a,()=>{requestAnimationFrame(()=>_r.current&&_r.current())}),wi.current=b,Oo.current="",requestAnimationFrame(()=>_r.current&&_r.current())}catch(d){Oo.current="init:"+(d?.message||String(d)),wi.current=null}return()=>{b&&b.dispose(),wi.current===b&&(wi.current=null)}},[at]);let _r=(0,Y.useRef)(null),kt=(0,Y.useRef)(null),Jn=(0,Y.useRef)(null),fi=(0,Y.useRef)(null),Bo=(0,Y.useRef)(null),De=(0,Y.useRef)(null),kr=(0,Y.useRef)(ia),th=(0,Y.useRef)(()=>{}),Ti=(0,Y.useRef)([]),ko=(0,Y.useRef)(0),Ei=(0,Y.useRef)(0),vr=(0,Y.useRef)(new Set),we=(0,Y.useRef)("orbit");we.current=ht;let br=e.walls.some(a=>a.length>0),Vf=A?n:null,[px,mx]=(0,Y.useState)(0),Gf=(0,Y.useRef)(null),Mr=(0,Y.useRef)({}),fn=(0,Y.useRef)({}),[pi,ls]=(0,Y.useState)(!1),ni=e.side==="wardrobe",eh=()=>{let a=[],b=ce.current.walls,d=b.length;return b.forEach((D,k)=>{let O=(D.units||[]).filter(rt=>rt.ward?.doorMode==="sliding"&&(rt.ward.role==="wardrobe"||rt.ward.role==="corner")).slice().sort((rt,pt)=>rt.from-pt.from),B=[];for(let rt of O){let pt=B[B.length-1];pt&&Math.abs(rt.from-pt.a1)<=10?(pt.a1=Math.max(pt.a1,rt.from+rt.width),pt.bays.push({id:rt.id,a0:rt.from,a1:rt.from+rt.width})):B.push({a0:rt.from,a1:rt.from+rt.width,firstId:rt.id,nP:Math.max(2,Math.min(5,rt.ward?.slidePanels||2)),bays:[{id:rt.id,a0:rt.from,a1:rt.from+rt.width}]})}let et=O.find(rt=>rt.ward?.cornerKind==="sliding"&&rt.ward?.leg==="A"&&rt.ward?.cornerId);if(et&&et.ward?.cornerId){let rt=et.ward.cornerId,pt=k+1<d?b[k+1]:d>=3?b[0]:void 0,ft=k>0?b[k-1]:d>=3?b[d-1]:void 0,mt=!!(pt&&(pt.units||[]).some(Bt=>Bt.ward?.cornerId===rt&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from<800)),zt=!!(ft&&(ft.units||[]).some(Bt=>Bt.ward?.cornerId===rt&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from+Bt.width>ft.length-800)),Jt=et.depth??650;for(let Bt of B)mt&&Bt.a1>=D.length-20&&(Bt.a1=Math.max(Bt.a0+400,D.length-Jt)),zt&&Bt.a0<=20&&(Bt.a0=Math.min(Bt.a1-400,Jt))}a.push(...B)}),a},Wf=a=>a?eh().find(b=>b.bays.some(d=>d.id===a)):void 0,Xf=a=>{let b=zr(),d=eh(),D=a?d.find(k=>k.bays.some(O=>O.id===a)):void 0;for(let k of d){let O=jp(k.a0,k.a1,k.nP,k.bays,D&&k===D?a:null);for(let B=0;B<k.nP;B++){let et=k.firstId+"#s"+B;fn.current[et]={from:Yi(fn.current[et],0),to:O[B]||0,t0:b,ms:900}}}zo()},gx=()=>{let a=[];for(let b of ce.current.walls){let d=(b.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,B)=>O.from-B.from),D=null,k=-1e9;for(let O of d){if(!D||O.from>k+2){D=O;let B=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let et=0;et<B;et++)a.push(D.id+"#s"+et)}k=Math.max(k,O.from+O.width)}}return a},xx=()=>gx().some(a=>fn.current[a]&&fn.current[a].to===1)||!!(l&&l.length),Ds=()=>{let a=zr(),b=n&&Wf(n)?n:null;Xf(b),c&&c()},pl=()=>{Ds();let a=[];ce.current.walls.forEach((d,D)=>(d.units||[]).forEach(k=>{k.ward&&(k.ward.role==="wardrobe"||k.ward.role==="corner")&&!k.ward.cornerPost&&!k.ward.cornerBay&&a.push({wi:D,u:k})}));let b=a.find(d=>d.u.id===n)||a[0];b&&(r(b.wi,b.u.id),Ps(!0),Xi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:b.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},nh=()=>{let a=zr();for(let b of Object.keys(fn.current))fn.current[b]={from:Yi(fn.current[b],0),to:0,t0:a,ms:900};zo(),ls(!1),u&&u()},ml=(0,Y.useRef)(0),ih=(0,Y.useRef)(null),zr=()=>typeof performance<"u"?performance.now():Date.now(),Yi=(a,b)=>{if(!a)return b;let d=(zr()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*Zp(d)},zo=()=>{if(ml.current)return;let a=()=>{ml.current=0,mx(d=>d+1),[...Object.values(Mr.current),...Object.values(fn.current)].some(d=>zr()-d.t0<d.ms)&&(ml.current=requestAnimationFrame(a))};ml.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let b=ih.current;if(b===null)ih.current=a;else if(b.join("|")!==a.join("|")){let d=zr(),D=rt=>{let pt=[];for(let ft of e.walls){let mt=(ft.units||[]).find(zt=>zt.id===rt);if(mt)try{em(e,mt,mt.width,ms(mt,e.ceiling).height).forEach((zt,Jt)=>pt.push(rt+"#"+Jt))}catch{}}return pt},k=rt=>{let pt=new Set;for(let ft of rt)ft.startsWith("@")?D(ft.slice(1)).forEach(mt=>pt.add(mt)):pt.add(ft);return pt},O=k(b),B=k(a),et=!1;for(let rt of B)O.has(rt)||(Mr.current[rt]={from:Yi(Mr.current[rt],0),to:1,t0:d,ms:900},et=!0);for(let rt of O)B.has(rt)||(Mr.current[rt]={from:Yi(Mr.current[rt],1),to:0,t0:d,ms:900},et=!0);ih.current=a,et&&zo()}}let qf=Object.keys(Mr.current).filter(a=>Yi(Mr.current[a],0)>.001||Mr.current[a].to===1),gl={};for(let a of qf)gl[a]=Yi(Mr.current[a],1);let Yf={};for(let a of Object.keys(fn.current))Yf[a]=Yi(fn.current[a],0);let yx=[...new Set([...l||[],...qf])],Sr=(0,Y.useMemo)(()=>br?na(e,{legs:nt,lights:J,inside:Mt,finishes:e.finishes,dark:X,openId:o||null,openFronts:yx,openFrac:gl,slideFrac:Yf,seamsFor:Vf,people:Ot.on&&Ot.figs.length?Ot.figs:void 0,ledAlways:!1,hobOn:j,fillCupboards:xt}):null,[e,nt,J,Mt,X,br,o,l,Vf,Ot,j,xt,px]),Ee=(0,Y.useRef)(null);Ee.current=Sr;let Hr=(0,Y.useRef)(!1),_x=Sr?`${Sr.bbox.map(Math.round).join(",")}|${e.ceiling}|${Zt.w}x${Zt.h}`:"",ce=(0,Y.useRef)(e);ce.current=e;let $i=(0,Y.useRef)(n);$i.current=n;let ii=(0,Y.useRef)(!1),$f=(0,Y.useRef)(!1);$f.current=!!i,(0,Y.useEffect)(()=>{Ho.current()},[i]);let Ns=(0,Y.useRef)("small"),[Us,vx]=(0,Y.useState)("small"),bx=()=>{let a=Ns.current==="small"?"big":Ns.current==="big"?"off":"small";Ns.current=a,vx(a),Ho.current()},Vr=()=>{let a=yr.current,b=Ee.current;if(!a||!b)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let D=Ae.current.w,k=Ae.current.h,O=nm(D,k,window.devicePixelRatio||1,ii.current);(a.width!==Math.round(D*O)||a.height!==Math.round(k*O))&&(a.width=Math.round(D*O),a.height=Math.round(k*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=ea.engine,a.dataset.toneMapping=ea.toneMapping,a.dataset.colorSpace=ea.outputColorSpace,a.dataset.lighting=ea.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),kt.current||(Hs(Z.current),kt.current=zs(b,ce.current,D,k),Jn.current={...kt.current}),kt.current&&(a.dataset.camDist=String(Math.round(kt.current.dist)),a.dataset.camHome=Jn.current?String(Math.round(Jn.current.dist)):""),window.__unitBoxOf=tt=>kt.current?Zi(tt,kt.current):null,window.__aim=(tt,gt,wt,Ht,jt,be)=>{let ie=b.segs.find(Fe=>Fe.wi===tt);return ie?(kt.current={target:[ie.a[0]+ie.dir[0]*gt,ie.a[1]+ie.dir[1]*gt,wt],yaw:Math.atan2(ie.n[1],ie.n[0])+jt,elev:be,dist:Ht},setTimeout(()=>Kn(),0),!0):!1},a.dataset.fov=String(we.current==="walk"?kr.current:40),De.current&&(a.dataset.walk=`${Math.round(De.current.pos[0])},${Math.round(De.current.pos[1])},${De.current.yaw.toFixed(3)}`),De.current||(De.current=Bl(b,ce.current));let B=we.current==="orbit"?tr(kt.current,D,k):Ol(De.current,D,k,kr.current),et=Dn.current||Si.current!==1?{...B,oy:Dn.current,focal:B.focal*Si.current}:B;{let tt=ce.current.walls.flatMap(wt=>wt.units||[])[0],gt=tt&&we.current==="orbit"&&kt.current?Zi(tt.id,kt.current):null;a.dataset.firstUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):""}{let tt=ce.current.walls.filter(wt=>!!wt.isl).flatMap(wt=>wt.units||[])[0],gt=tt&&we.current==="orbit"&&kt.current?Zi(tt.id,kt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}{let tt=$i.current,gt=tt&&we.current==="orbit"&&kt.current?Zi(tt,kt.current):null;a.dataset.unitBox=gt?gt.map(wt=>Math.round(wt)).join(","):""}a.dataset.cam=et.pos.map(tt=>Math.round(tt)).join(","),a.dataset.fast=ii.current?"1":"0";{let tt=ce.current.island;if(tt&&tt.kind==="island"&&we.current==="orbit"){let gt=tt.rot*Math.PI/180,wt=Math.cos(gt),Ht=Math.sin(gt),jt=tt.length/2,be=sa(et,[tt.x+wt*jt-Ht*560,-(tt.y+Ht*jt+wt*560),420]);a.dataset.islPx=be?be.map(ie=>Math.round(ie)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Ue.current?"1":"0";{let tt=window.__probeUnit,gt=tt&&we.current==="orbit"&&kt.current?Zi(tt,kt.current):null;tt&&(a.dataset.probePx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):"")}{let tt=ce.current;a.dataset.dressProps=String(kp(tt).length),a.dataset.dressPend=String(Bp(tt).length),a.dataset.cupboardDress=String(b.objs.reduce((gt,wt)=>gt+wt.faces.filter(Ht=>Ht.cupboardDress).length,0)),a.dataset.fillCupboards=Ct.current?"1":"0"}a.dataset.ledAlpha=ut.current.toFixed(3),a.dataset.mainFade=vt.current.toFixed(3),a.dataset.hobOn=lt.current.hob.join(","),a.dataset.openFronts=lt.current.open.join(",");{let tt=window.__probeTag;if(tt){let gt=Ht=>tt.startsWith("sw:")?Ht.part==="switch"&&Ht.label===tt:tt.startsWith("hob:")?Ht.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let jt=tt.split(":");return Ht.part==="front"&&Ht.unitId===jt[1]&&Ht.front===Number(jt[2])})():!1,wt="";for(let Ht of Ti.current){if(!gt(Ht.tag)||Ht.pts.length<3)continue;let jt=Ht.pts.reduce((Fe,Ye)=>Fe+Ye[0],0)/Ht.pts.length,be=Ht.pts.reduce((Fe,Ye)=>Fe+Ye[1],0)/Ht.pts.length,ie=ps(Ti.current,jt,be);if(ie&&gt(ie)){wt=Math.round(jt)+","+Math.round(be);break}}a.dataset.probeTagPx=wt}}{let tt=ce.current.walls.filter(wt=>wt.isl).flatMap(wt=>wt.units||[])[0],gt=tt&&ce.current.island&&ce.current.island.kind!=="island"&&we.current==="orbit"&&kt.current?Zi(tt.id,kt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}we.current==="orbit"&&kt.current&&(a.dataset.target=kt.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(kt.current.dist)),a.dataset.shadows=String(le.current);{let tt=new Set(ce.current.walls.filter(wt=>wt.isl).flatMap(wt=>(wt.units||[]).map(Ht=>Ht.id))),gt=b.objs.find(wt=>wt.unitId&&tt.has(wt.unitId)&&wt.fwd&&(ce.current.walls.find(Ht=>Ht.isl==="front"),!0));a.dataset.islFwd=gt&&gt.fwd?Math.round((Math.atan2(gt.fwd[1],gt.fwd[0])*180/Math.PI+360)%360)+"":""}let rt=kt.current&&Jn.current?kt.current.yaw-Jn.current.yaw:0,pt=we.current==="orbit"&&!$i.current&&!!kt.current&&!!Jn.current&&kt.current.dist>Jn.current.dist*.7&&kt.current.elev<1&&Math.abs(Math.sin(rt))>.8,ft=typeof window<"u"&&window.innerWidth<600?.45:1,mt={fadeNear:pt,shadows:le.current/100*ft,cutaway:we.current==="orbit",nice:!1,selected:$i.current,accent:Rn.draftCopper,dark:X,lights:ce.current.lights===!0||vt.current>.001,level:(ce.current.lights===!0?Li(ce.current):Pt.current)/100*vt.current,ledAlpha:ut.current,fast:ii.current,walk:we.current==="walk",wire:Ue.current};if(!!wi.current&&!Ue.current)try{wi.current.render(b,et,mt,D,k,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(wi.current.drawCalls)}catch(tt){a.dataset.glActive="0",a.dataset.glErr="render:"+(tt?.message||String(tt))}else a.dataset.glActive="0",Oo.current&&(a.dataset.glErr=Oo.current);let Jt=a.dataset.glActive==="1";Jt&&ii.current?d.clearRect(0,0,D,k):Ti.current=fs(d,b,et,Jt?{...mt,glOverlay:!0}:mt);{let tt=om;a.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(gt=>gt[0])))+","+Math.round(Math.min(...tt.map(gt=>gt[1])))+","+Math.round(Math.max(...tt.map(gt=>gt[0])))+","+Math.round(Math.max(...tt.map(gt=>gt[1]))):""}a.__hits=Ti.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(fn.current).map(tt=>tt+"="+Yi(fn.current[tt],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(gl).map(tt=>tt+"="+gl[tt].toFixed(2)).join(",");{let tt=Fo.current;if(tt&&tt.id==="view3d-wrap"&&!_t&&!at&&!h&&we.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(P.current?P.current.clientHeight:0)>tt.clientWidth*1.15){let wt=a.width/Math.max(1,a.clientWidth||tt.clientWidth),Ht=1e9,jt=-1e9,be=1e9,ie=-1e9;for(let Ye of Ti.current)if(!(!Ye.tag||!Ye.tag.unitId))for(let rn of Ye.pts)Ht=Math.min(Ht,rn[0]),jt=Math.max(jt,rn[0]),be=Math.min(be,rn[1]),ie=Math.max(ie,rn[1]);let Fe=P.current?P.current.clientHeight:tt.clientHeight;if(jt>Ht&&ie>be&&Fe>0){let Ye=tt.clientWidth,rn=Math.round(Math.max(Fe*.45,Math.min(Fe*.6,Ye*((ie-be)/(jt-Ht))*1.12)));ul.current=rn;let $n=typeof window<"u"&&window.innerWidth<600?Math.max(rn,Math.min(361,Math.round(Fe-120))):rn;Math.abs($n-cl.current)>3&&(cl.current=$n,Lf($n))}}else cl.current&&(cl.current=0,Lf(0))}if(a.__sizeLabs=[],$f.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=im(b,et,ce.current.ceiling,$i.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let wt=we.current==="walk",Ht=Ns.current==="big",jt=[],be=[];if(gt.slice().sort((ie,Fe)=>(Fe.unitId===$i.current?1:0)-(ie.unitId===$i.current?1:0)||Fe.pxW-ie.pxW).forEach(ie=>{let Fe=d.measureText(ie.text).width+12*tt,Ye=20*tt,rn=ie.x,$n=ie.y;if(!(rn<0||rn>et.w||$n<0||$n>et.h)){{let Ji=Ti.current||[],Ki=null;for(let gi=Ji.length-1;gi>=0;gi--){let Sn=Ji[gi].pts,ds=!1;for(let Ii=0,Qi=Sn.length-1;Ii<Sn.length;Qi=Ii++)Sn[Ii][1]>$n!=Sn[Qi][1]>$n&&rn<(Sn[Qi][0]-Sn[Ii][0])*($n-Sn[Ii][1])/(Sn[Qi][1]-Sn[Ii][1]||1e-9)+Sn[Ii][0]&&(ds=!ds);if(ds){Ki=Ji[gi].tag;break}}if(Ki&&Ki.unitId&&Ki.unitId!==ie.unitId||Ki&&!Ki.unitId&&Ki.part==="wall")return}wt&&(rn-Fe/2<200*tt&&$n+Ye/2>et.h-120*tt||Ns.current!=="off"&&rn-Fe/2<(Ht?165:115)*tt&&$n-Ye/2<(Ht?135:95)*tt)||jt.some(Ji=>Math.abs(Ji[0]-rn)<Ji[2]+Fe/2+2&&Math.abs(Ji[1]-$n)<Ji[3]+Ye/2+1)||(jt.push([rn,$n,Fe/2,Ye/2]),be.push(ie))}}),d.restore(),gt=be,gt.length&&!gt.some(ie=>/ x /.test(ie.text))){let ie=gt.reduce((Fe,Ye)=>Ye.pxW>Fe.pxW?Ye:Fe);ie.full&&(ie.text=ie.full)}}gt.sort((wt,Ht)=>wt.text.length-Ht.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=gt.map(wt=>({x:wt.x/tt,y:wt.y/tt,unitId:wt.unitId,text:wt.text})),window.__unitBoxOf=wt=>kt.current?Zi(wt,kt.current):null,gt.forEach((wt,Ht)=>{let jt=d.measureText(wt.text).width+12*tt,be=20*tt,ie=wt.x-jt/2,Fe=wt.y-be/2;if(d.fillStyle=X?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=X?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ie,Fe,jt,be,6*tt):d.rect(ie,Fe,jt,be),d.fill(),d.stroke(),d.fillStyle=X?"#fff":"#222",d.fillText(wt.text,wt.x,wt.y+1*tt),Ht===0){let Ye=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((ie+4*tt)*Ye)+","+Math.round(wt.y*Ye)}}),d.restore(),a.dataset.sizeLabels=String(gt.length),a.dataset.sizeText=gt.slice(0,12).map(wt=>wt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Bt=()=>{let tt=ju.current;if(!(!tt||tt===a)){for(let gt of Object.keys(a.dataset)){let wt=a.dataset[gt];tt.dataset[gt]!==wt&&(tt.dataset[gt]=wt)}for(let gt of Object.keys(tt.dataset))gt in a.dataset||delete tt.dataset[gt]}};{let tt=rm(b,et),gt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*gt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(wt=>{let Ht=d.measureText("Boiler").width+12*gt,jt=20*gt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(wt.x-Ht/2,wt.y-jt/2,Ht,jt),d.strokeRect(wt.x-Ht/2,wt.y-jt/2,Ht,jt),d.fillStyle="#1d1d1f",d.fillText("Boiler",wt.x,wt.y)}),d.restore(),a.__boilerLabs=tt.map(wt=>({x:wt.x/gt,y:wt.y/gt,unitId:wt.unitId})),a.dataset.boilerLabels=String(tt.length)}if(we.current==="walk"&&De.current&&!Ue.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=Ns.current;if(gt==="off"){d.restore?.(),Bt();return}let wt=gt==="small",Ht=a.clientWidth||360,jt=De.current,be=(wt?Math.min(100,Ht*.28):150)*tt,ie=(wt?Math.min(80,Ht*.22):120)*tt,Fe=Ht>(a.clientHeight||0)?(Ht-64)*tt-be:10*tt,Ye=10*tt,rn=b.bbox,$n=(be-16*tt)/Math.max(1,rn[2]-rn[0]),Ji=(ie-30*tt)/Math.max(1,rn[3]-rn[1]),Ki=Math.min($n,Ji),gi=Te=>Fe+8*tt+(Te-rn[0])*Ki,Sn=Te=>Ye+20*tt+(Te-rn[1])*Ki;d.save(),d.fillStyle=X?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=X?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Fe,Ye,be,ie,8):d.rect(Fe,Ye,be,ie),d.fill(),d.stroke(),d.fillStyle=X?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",wt||d.fillText("You are here",Fe+8*tt,Ye+4*tt),d.strokeStyle=X?"#ddd":"#444",d.lineWidth=2,d.beginPath(),b.segs.forEach(Te=>{Te.isl||(d.moveTo(gi(Te.a[0]),Sn(Te.a[1])),d.lineTo(gi(Te.a[0]+Te.dir[0]*Te.len),Sn(Te.a[1]+Te.dir[1]*Te.len)))}),d.stroke(),d.fillStyle=X?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",b.segs.forEach(Te=>{if(!Te.isl)return;let Dl=600;d.beginPath(),d.moveTo(gi(Te.a[0]),Sn(Te.a[1])),d.lineTo(gi(Te.a[0]+Te.dir[0]*Te.len),Sn(Te.a[1]+Te.dir[1]*Te.len)),d.lineTo(gi(Te.a[0]+Te.dir[0]*Te.len+Te.n[0]*Dl),Sn(Te.a[1]+Te.dir[1]*Te.len+Te.n[1]*Dl)),d.lineTo(gi(Te.a[0]+Te.n[0]*Dl),Sn(Te.a[1]+Te.n[1]*Dl)),d.closePath(),d.fill()});let ds=gi(jt.pos[0]),Ii=Sn(jt.pos[1]),Qi=Math.cos(jt.yaw),Qo=Math.sin(jt.yaw),Pi=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Pi,d.beginPath(),d.moveTo(ds+Qi*15*Pi,Ii+Qo*15*Pi),d.lineTo(ds-Qi*8*Pi-Qo*9*Pi,Ii-Qo*8*Pi+Qi*9*Pi),d.lineTo(ds-Qi*8*Pi+Qo*9*Pi,Ii-Qo*8*Pi-Qi*9*Pi),d.closePath(),d.stroke(),d.fill(),d.restore()}Bt()},xl=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,b=e.lights===!0?1:0;if(Math.abs(ut.current-a)<.001&&Math.abs(vt.current-b)<.001)return;let d=performance.now(),D=ut.current,k=vt.current;cancelAnimationFrame(xl.current);let O=B=>{let et=Math.min(1,(B-d)/300);ut.current=D+(a-D)*et,vt.current=k+(b-k)*et,Vr(),et<1&&(xl.current=requestAnimationFrame(O))};return xl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(xl.current)},[e.dress&&e.dress.led,e.lights]);let Kn=()=>{ko.current||(ko.current=requestAnimationFrame(()=>{ko.current=0,Vr()}))};_r.current=Kn;let Ho=(0,Y.useRef)(Kn);Ho.current=Kn,(0,Y.useEffect)(()=>{let a=()=>Ho.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,Y.useEffect)(()=>{let a=kf.current;if(!En||!a){zf(0);return}let b=()=>{zf(Math.round(a.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),k=document.getElementById("open-unit-btn");fx((D?D.getBoundingClientRect().height+4:0)+(k?k.getBoundingClientRect().height+4:0))};if(b(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(b);return d.observe(a),()=>d.disconnect()},[En,!!w,n]),(0,Y.useEffect)(()=>{let a=Ee.current;!a||Hr.current||!kt.current||Ei.current||(Hs(Z.current),kt.current=zs(a,ce.current,Ae.current.w,hl(Ae.current.w,Ae.current.h)),Jn.current={...kt.current},Kn())},[_x]),(0,Y.useEffect)(()=>{Kn()},[Sr,Zt,ht,n,X,$,at,ot,Nt,y,Of,Ls,En,Yn,qn,_t]),(0,Y.useEffect)(()=>{let a=Fo.current;if(!a)return;let b=()=>{let D=Math.max(h?60:200,Math.round(a.clientWidth)),k=Math.max(h?60:200,Math.round(a.clientHeight));ux(O=>O.w===D&&O.h===k?O:{w:D,h:k})};b();let d=null;return typeof ResizeObserver<"u"?(d=new ResizeObserver(b),d.observe(a)):window.addEventListener("resize",b),()=>{d?d.disconnect():window.removeEventListener("resize",b)}},[br,at]),(0,Y.useEffect)(()=>{let a=P.current;if(!a)return;let b=()=>{let D=window.innerWidth>=Cf;if(Ie(pt=>pt===D?pt:D),at){tn(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}if(h){tn(pt=>pt.w===a.clientWidth&&pt.h===a.clientHeight?pt:{w:a.clientWidth,h:a.clientHeight});return}let k=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),B=window.visualViewport&&window.visualViewport.height||window.innerHeight,et=O&&getComputedStyle(O).display!=="none"&&!ta()?O.getBoundingClientRect().top:B,rt=Math.round(_n(Math.min(et,B)-(k-window.scrollY)-(ta()?30:10),D?420:300,4e3));tn(pt=>pt.w===a.clientWidth&&pt.h===rt?pt:{w:a.clientWidth,h:rt})};b(),window.addEventListener("resize",b);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(b),d.observe(a),a.parentElement&&d.observe(a.parentElement),!at&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",b),d&&d.disconnect()}},[at,br,h]),(0,Y.useEffect)(()=>()=>{ko.current&&cancelAnimationFrame(ko.current),Ei.current&&cancelAnimationFrame(Ei.current)},[]),(0,Y.useEffect)(()=>{if(!h)return;Kn();let a=setTimeout(()=>{let b=Fo.current;!br||!b||b.clientWidth<80||b.clientHeight<80?I&&I():Kn()},700);return()=>clearTimeout(a)},[h,br]),(0,Y.useEffect)(()=>()=>{$t&&URL.revokeObjectURL($t.url)},[$t]);let Ai=(a,b=700)=>{Ei.current&&cancelAnimationFrame(Ei.current);let d=kt.current?{...kt.current,target:[...kt.current.target]}:a,D=performance.now(),k=O=>{let B=yw(_n((O-D)/b,0,1));kt.current={target:[al(d.target[0],a.target[0],B),al(d.target[1],a.target[1],B),al(d.target[2],a.target[2],B)],yaw:_w(d.yaw,a.yaw,B),elev:al(d.elev,a.elev,B),dist:al(d.dist,a.dist,B)},ii.current=B<1,Vr(),Ei.current=B<1?requestAnimationFrame(k):0};Ei.current=requestAnimationFrame(k)},Mx=()=>{let a=De.current;if(a){let b=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];kt.current={target:[a.pos[0]+b[0]*1500,a.pos[1]+b[1]*1500,a.pos[2]+b[2]*1500],yaw:Math.atan2(-b[1],-b[0]),elev:Math.asin(_n(-b[2],-1,1)),dist:1500}}dt("orbit"),we.current="orbit"},Zi=(a,b)=>{let d=Ee.current;if(!d)return null;let D=d.units.get(a);if(!D)return null;let k=ms(D.u,ce.current.ceiling),O=ce.current.walls[D.wi],B=d.segs.find(gt=>gt.wi===D.wi);if(!B)return null;let et=O&&pm(O.units||[],D.u)?{...k,height:fm(ce.current.ceiling)-k.bottom}:k,{w:rt,h:pt}=Ae.current,ft=tr(b,rt,pt),mt={...ft,oy:Dn.current,focal:ft.focal*Si.current},zt=1e9,Jt=1e9,Bt=-1e9,tt=-1e9;for(let gt of[D.u.from,D.u.from+D.u.width])for(let wt of[0,et.depth])for(let Ht of[et.bottom,et.bottom+et.height]){let jt=sa(mt,[B.a[0]+B.dir[0]*gt+B.n[0]*wt,B.a[1]+B.dir[1]*gt+B.n[1]*wt,Ht]);if(!jt)return null;zt=Math.min(zt,jt[0]),Bt=Math.max(Bt,jt[0]),Jt=Math.min(Jt,jt[1]),tt=Math.max(tt,jt[1])}return[zt,Jt,Bt,tt]},Zf=(a,b)=>{let{w:d,h:D}=Ae.current,k=Ee.current&&Ee.current.units.get(b);if(!k)return a;let O=Uh(k.u.kind),B={...a,elev:O?Math.min(a.elev,.14):a.elev},et=D/2+Dn.current,rt=36,pt=D-Math.max(8,D-et-(et-rt));for(let ft=0;ft<6;ft++){let mt=Zi(b,B);if(!mt)break;let zt=Math.max((mt[2]-mt[0])/((an?.6:.9)*d),(mt[3]-mt[1])/Math.max(60,2*Math.min(et-rt,pt-et)*(an?2*Math.min(et-rt,pt-et)<240?.97:.86:.98)));if(!isFinite(zt)||zt<=0||(B={...B,dist:Math.max(600,Math.min(a.dist*(an?3:1.05),B.dist*zt))},Math.abs(zt-1)<.03))break}return B},Mw=a=>{for(let b of ce.current.walls){let d=(b.units||[]).find(D=>D.id===a);if(d)return Uh(d.kind)}return!1},Jf=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{!n&&!fi.current&&Wi("")},[n]);let rh=a=>{let b=Ee.current;if(!b)return;let d=um(b,a,ce.current);if(!d)return;let{w:D,h:k}=Ae.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(D,k)<500,B=O?Zf(d,a.unitId):d;Bo.current=O?{id:a.unitId,f0:d}:null,Br(null),we.current==="walk"&&Mx(),!fi.current&&kt.current&&(fi.current={...kt.current}),as(!0),Wi(lx(ce.current,a)),Hr.current=!0,Ai(B)};(0,Y.useEffect)(()=>{if(!o||fi.current&&Bo.current&&Bo.current.id===o)return;let a=ce.current.walls.findIndex(d=>(d.units||[]).some(D=>D.id===o));if(a<0)return;let b=setTimeout(()=>rh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(b)},[o]);let Kf=()=>{Br(null);let a=fi.current||Jn.current;fi.current=null,as(!1),Wi(""),a&&Ai(a),f&&f()},yl=()=>{fi.current=null,as(!1),Wi(""),f&&f()},Sw=()=>{let a=Ee.current;a&&we.current!=="walk"&&(fi.current||(Hr.current=!0,Br(null),Hs(Z.current),Ai(zs(a,ce.current,Ae.current.w,hl(Ae.current.w,Ae.current.h)),600)))};te.current=a=>{let b=ce.current;if(a==="main")s(b.lights===!0?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:b.lightLevel})||100});else if(a==="led"){let d=!Op(b);s({dress:{...b.dress||{},led:d},lighting:{...b.lighting||{},underCab:d}})}else if(a==="pend"){let d=!Fp(b);s({dress:{...b.dress||{},pendants:d},lighting:{...b.lighting||{},pendants:d}})}};let Sx=a=>{let b=Ee.current;b&&(Hr.current=!0,Br(a),Ai(lm(b,ce.current,a,Ae.current.w,Ae.current.h),600))},_l=()=>{Br(null),fi.current=null,as(!1),Wi("");let a=Ee.current;if(a){if(we.current==="walk"){De.current=Bl(a,ce.current),kr.current=ia,Vr();return}Hs(Z.current),Jn.current=zs(a,ce.current,Ae.current.w,hl(Ae.current.w,Ae.current.h)),Hr.current=!1,Ai(Jn.current)}},wx=()=>{let a=ce.current,b=gm(a).filter(D=>dm(D.unit.kind)&&D.unit.kind!=="filler"),d=b.find(D=>D.unit.id===$i.current)||b[0];if(!d){S("Add a base unit first, then Look under shows its legs.");return}S(""),rh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Un=(0,Y.useRef)(new Map),qe=(0,Y.useRef)(null),sh=(0,Y.useRef)(null),Ri=(0,Y.useRef)(0),oh=(0,Y.useRef)({vx:0,vy:0,t:0,x:0,y:0}),cs=(0,Y.useRef)(0),vl=a=>{let b=yr.current.getBoundingClientRect();return{x:a.clientX-b.left,y:a.clientY-b.top}},Qf=a=>{let b=Ee.current;if(!b)return a;let d=1500,D=b.bbox;return[_n(a[0],D[0]-d,D[2]+d),_n(a[1],D[1]-d,D[3]+d),_n(a[2],0,ce.current.ceiling)]},bl=(a,b,d,D)=>{let k=tr({...a,target:b},Ae.current.w,Ae.current.h),O=a.dist/(k.focal*Si.current);return Qf([b[0]-k.r[0]*d*O+k.u[0]*D*O,b[1]-k.r[1]*d*O+k.u[1]*D*O,b[2]-k.r[2]*d*O+k.u[2]*D*O])},jf=(a,b,d,D,k,O)=>{let B=Ae.current.w,et=Ae.current.h,rt=tr({...a,target:b,dist:d},B,et),pt=k-B/2,ft=O-et/2-Dn.current,mt=(d-D)/(rt.focal*Si.current);return Qf([b[0]+(rt.r[0]*pt-rt.u[0]*ft)*mt,b[1]+(rt.r[1]*pt-rt.u[1]*ft)*mt,b[2]+(rt.r[2]*pt-rt.u[2]*ft)*mt])},Ml=()=>{let a=kt.current;if(!a)return null;let b=tr(a,Ae.current.w,Ae.current.h);return Dn.current||Si.current<1?{...b,oy:Dn.current,focal:b.focal*Si.current}:b},tp=(a,b)=>{oh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},qe.current={x:a.x,y:a.y,t:performance.now(),moved:b,o:kt.current?{...kt.current}:void 0,k:De.current?{...De.current,pos:[...De.current.pos]}:void 0}},Tx=()=>{let a=[...Un.current.values()];if(a.length<2)return;let b=kt.current;qe.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:b?b.dist:3e3,fov:kr.current,target:b?[...b.target]:[0,0,0]}}},Ex=a=>{Ei.current&&(cancelAnimationFrame(Ei.current),Ei.current=0),Ri.current&&(cancelAnimationFrame(Ri.current),Ri.current=0,ii.current=!1),Hr.current=!0,Br(null);try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let b=vl(a);if(Un.current.set(a.pointerId,b),ii.current=!0,bt.current&&(clearTimeout(bt.current),bt.current=0),Gt.current=!1,Un.current.size===1&&a.pointerType!=="mouse"&&(bt.current=window.setTimeout(()=>{bt.current=0;let d=qe.current;d&&!d.moved&&!d.grab&&Un.current.size===1&&Rt(b.x,b.y)&&(Gt.current=!0,qe.current=null)},550)),Un.current.size===1){tp(b,!1);let d=A&&we.current==="orbit"&&kt.current?ps(Ti.current,b.x,b.y):null;if(d&&qe.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let D=Ee.current,k=tr(kt.current,Ae.current.w,Ae.current.h),O=kt.current.dist/(k.focal*Si.current),B=0;if(d.part==="shelf"||d.part==="seam")B=-O/Math.max(.35,k.u[2]);else{let rt=D.units.get(d.unitId),pt=rt?rt.seg:null,ft=pt&&Math.hypot(pt.dx,pt.dy)||1,mt=pt?(k.r[0]*pt.dx+k.r[1]*pt.dy)/ft:0;B=Math.abs(mt)<.25?0:O/mt}let et=A("start",d);et!=null&&(qe.current.grab={tag:d,v0:et,k:B,axis:d.part==="divider"?"x":"z"},B||Q("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(qe.current&&!qe.current.grab&&U&&n&&we.current==="orbit"&&kt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=ps(Ti.current,b.x,b.y),k=Zi(n,kt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&ce.current.walls.some(B=>!!B.isl&&(B.units||[]).some(et=>et.id===n));if(D&&(D.unitId===n||O)&&U.ok(n)){let B=ce.current.walls.flatMap(mt=>mt.units||[]).find(mt=>mt.id===n),et=B&&(B.kind==="wall"||B.kind==="wfiller")?1800:450,rt=Ml(),pt=null,ft=et;if(rt)for(let mt of[450,et,900,1400,1800,2e3]){let zt=ra(rt,b.x,b.y,mt);if(zt){pt=zt,ft=mt;break}}qe.current.mv={p0:pt||[0,0],sx:b.x,sy:b.y,on:!1,z:ft,screen:!pt}}}if(qe.current&&!qe.current.grab&&!qe.current.mv&&ee.current.on&&we.current==="orbit"&&kt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=ps(Ti.current,b.x,b.y),k=D&&D.part==="person"&&D.unitId?ee.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(k){let O=Ml(),B=k.h*.5,et=O?ra(O,b.x,b.y,B):null;et&&(qe.current.fig={id:k.id,p0:et,x0:k.x,y0:k.y,z:B,sx:b.x,sy:b.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&qe.current&&(qe.current.pan=!0)}else Tx()},ep=(0,Y.useRef)(0),Ax=a=>{if(!Un.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-ep.current<16)return;ep.current=O}let b=vl(a);bt.current&&qe.current&&qe.current.moved&&(clearTimeout(bt.current),bt.current=0),Un.current.set(a.pointerId,b);let d=qe.current;if(!d)return;if(Un.current.size>=2&&d.pinch){let O=[...Un.current.values()],B=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,et=B/d.pinch.d;if(we.current==="orbit"&&kt.current){let rt=Ee.current,pt=kt.current,ft=_n(d.pinch.dist/et,350,rt.radius*6+4e3),mt=jf(pt,d.pinch.target,d.pinch.dist,ft,d.pinch.mx,d.pinch.my);pt.dist=ft;let zt=(O[0].x+O[1].x)/2-d.pinch.mx,Jt=(O[0].y+O[1].y)/2-d.pinch.my;pt.target=bl(pt,mt,zt,Jt)}else if(De.current&&Ee.current){let rt=d.pinch.last??d.pinch.d;th.current(De.current,Ee.current,(B-rt)*6),d.pinch.last=B,kr.current=ia}Kn();return}let D=b.x-d.x,k=b.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(b.x-d.fig.sx,b.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ml(),B=O?ra(O,b.x,b.y,d.fig.z):null,et=Ee.current;if(B&&et){let rt=Math.round(d.fig.x0+(B[0]-d.fig.p0[0])),pt=Math.round(d.fig.y0-(B[1]-d.fig.p0[1]));if($p(et,rt,pt,e.ceiling,150)){let ft=ee.current;ee.current={...ft,figs:ft.figs.map(mt=>mt.id===d.fig.id?{...mt,x:rt,y:pt}:mt)},yt(ee.current)}}return}if(d.mv&&U){if(!d.mv.on&&Math.hypot(b.x-d.mv.sx,b.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ml(),B=null;if(d.mv.screen||!O){let et=$i.current,rt=Ee.current,pt=et&&rt?rt.units.get(et):void 0,ft=pt&&rt?rt.segs.find(mt=>mt.wi===pt.wi):void 0;if(O&&ft&&pt){let mt=pt.u.from+pt.u.width/2,zt=ms(pt.u,ce.current.ceiling),Jt=zt.bottom+zt.height/2,Bt=sa(O,[ft.a[0]+ft.dir[0]*mt,ft.a[1]+ft.dir[1]*mt,Jt]),tt=sa(O,[ft.a[0]+ft.dir[0]*(mt+100),ft.a[1]+ft.dir[1]*(mt+100),Jt]);if(Bt&&tt){let gt=tt[0]-Bt[0],wt=tt[1]-Bt[1],Ht=Math.hypot(gt,wt)||1,jt=((b.x-d.mv.sx)*gt+(b.y-d.mv.sy)*wt)/Ht*(100/Ht);B=U.move(ft.dir[0]*jt,-ft.dir[1]*jt)}}}else{let et=ra(O,b.x,b.y,d.mv.z||450);et&&(B=U.move(et[0]-d.mv.p0[0],-(et[1]-d.mv.p0[1])))}B!==null&&Q(B),Kn();return}if(d.grab){if(!d.moved&&Math.hypot(D,k)>4&&(d.moved=!0),!d.moved||!d.grab.k||!A)return;let O=d.grab.v0+(d.grab.axis==="z"?k:D)*d.grab.k,B=A("move",d.grab.tag,O);B!=null&&Q(d.grab.tag.part==="seam"?Ut(d.grab.tag,B):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(B)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(D,k)>8&&(d.moved=!0),!!d.moved){if(ii.current=!0,d.pan&&we.current==="orbit"&&kt.current&&d.o)kt.current.target=bl(kt.current,d.o.target,D,k);else if(we.current==="orbit"&&kt.current&&d.o){kt.current.yaw=d.o.yaw-D*sx,kt.current.elev=_n(d.o.elev+k*ox,ax,If),xp();let O=performance.now(),B=oh.current;if(B.t&&O-B.t>0){let et=O-B.t;B.vx=B.vx*.5+(b.x-B.x)/et*.5,B.vy=B.vy*.5+(b.y-B.y)/et*.5}B.t=O,B.x=b.x,B.y=b.y}else De.current&&d.k&&(De.current.yaw=d.k.yaw+D*.005,De.current.pitch=_n(d.k.pitch+k*.004,-1.1,1.1));Kn()}},Rx=(a,b)=>{Gf.current=[a,b];let d=ps(Ti.current,a,b);if(d&&d.part==="person")return;if(d&&d.part==="switch"){te.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=ce.current.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let ft of Object.keys(fn.current)){if(fn.current[ft].to===0||ft===O.id+"#s"+d.front)continue;let mt=Gf.current;if(!mt)break;let zt=(yr.current?.__hits||[]).filter(Bt=>Bt.tag&&Bt.tag.unitId===ft.slice(0,ft.lastIndexOf("#s"))&&Bt.tag.part==="front"&&"#s"+Bt.tag.front===ft.slice(ft.lastIndexOf("#s"))&&Bt.pts.length>=3),Jt=Bt=>{let tt=!1;for(let gt=0,wt=Bt.length-1;gt<Bt.length;wt=gt++){let[Ht,jt]=Bt[gt],[be,ie]=Bt[wt];jt>mt[1]!=ie>mt[1]&&mt[0]<(be-Ht)*(mt[1]-jt)/(ie-jt)+Ht&&(tt=!tt)}return tt};if(zt.some(Bt=>Jt(Bt.pts))){fn.current[ft]={from:Yi(fn.current[ft],1),to:0,t0:zr(),ms:900},zo(),r(d.wi,d.unitId);return}}let B=O.id+"#s"+d.front,et=Yi(fn.current[B],0),rt=fn.current[B]?fn.current[B].to:0,pt=0;if(rt===0)pt=1;else if(rt>0){let ft=eh().find(mt=>mt.firstId===O.id);if(ft){let mt=Jp(ft.a0,ft.a1,ft.nP),zt=Number(d.front),Jt=-Kp(mt,zt);Qp(mt,zt,Jt,ft.a0,ft.a1)!==0&&(pt=-1)}}fn.current[B]={from:et,to:pt,t0:zr(),ms:900},zo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ee.current&&Ee.current.units.get(d.unitId);O&&O.u.kind==="hob"&&K(B=>B.includes(d.unitId)?B.filter(et=>et!==d.unitId):[...B,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&ce.current.walls[d.wi]?.isl){let O=ce.current.walls.map((B,et)=>[B,et]).filter(([B])=>!!B.isl&&(B.units||[]).length);if(O.length){let[B,et]=O.find(([,rt])=>rt===d.wi)||O[0];Jf.current=!0,r(et,B.units[0].id,void 0);return}}if(!d||d.part==="wall"){if($i.current&&!x&&we.current==="orbit"){yl();return}_t||fe("peek");return}let D=d.wi!==void 0&&d.wi>=0&&!!(ce.current.walls[d.wi]&&ce.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Jf.current=D,D)return;if(!d.unitId){rh(d);return}if(Hr.current=!0,Wi(lx(ce.current,d)),!(typeof window<"u"&&window.innerWidth<Cf)){let O=d.unitId;setTimeout(()=>Cx(O),420)}},Cx=a=>{let b=kt.current;if(!b||we.current!=="orbit"||Ei.current)return;let d=Zi(a,b);if(!d)return;let{w:D}=Ae.current,k=Ae.current.h/2+Dn.current,O=40,B=2*k-12;try{let zt=document.getElementById("unit-pop"),Jt=yr.current;if(zt&&Jt){let Bt=zt.getBoundingClientRect().top-Jt.getBoundingClientRect().top-8;Bt>O+40&&(B=Math.min(B,Bt))}}catch{}let et=(d[0]+d[2])/2,rt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>D-12||d[3]<O||d[1]>B||et<.1*D||et>.9*D||d[3]>B+4||d[1]<O-4&&d[3]-d[1]<B-O))return;if(d[3]>B&&d[1]-(d[3]-B)>=O&&d[2]>=12&&d[0]<=D-12&&et>=.1*D&&et<=.9*D){Ai({...b,target:bl(b,b.target,0,B-d[3])},450);return}let ft=D/2-et,mt=Math.min(Math.max(k-rt,-.5*(B-O)),.5*(B-O));Ai({...b,target:bl(b,b.target,ft,mt)},450)},Ix=()=>{if(we.current==="walk"&&De.current&&Ee.current){let d=De.current,D=d.pos[0]+Math.cos(d.yaw)*900,k=d.pos[1]+Math.sin(d.yaw)*900;Nh(Ee.current,ce.current,D,k)&&(De.current={...d,pos:[D,k,d.pos[2]]},Vr());return}let a=kt.current,b=Jn.current;!a||!b||Ai({...a,dist:a.dist<b.dist*.3?b.dist:a.dist*.5},350)},Px=(a,b)=>{Ri.current&&cancelAnimationFrame(Ri.current);let d=Math.max(-2.5,Math.min(2.5,a)),D=Math.max(-2.5,Math.min(2.5,b)),k=performance.now();ii.current=!0;let O=B=>{let et=kt.current,rt=Math.min(40,B-k);if(k=B,!et||we.current!=="orbit"){Ri.current=0,ii.current=!1;return}et.yaw-=d*rt*sx,et.elev=_n(et.elev+D*rt*ox,ax,If),xp();let pt=Math.exp(-rt/260);if(d*=pt,D*=pt,Vr(),Math.hypot(d,D)<.02){Ri.current=0,ii.current=!1,Kn();return}Ri.current=requestAnimationFrame(O)};Ri.current=requestAnimationFrame(O)},np=a=>{if(bt.current&&(clearTimeout(bt.current),bt.current=0),Gt.current){Gt.current=!1,Un.current.delete(a.pointerId),qe.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&qe.current&&!qe.current.moved&&Un.current.size===1){let B=vl(a);Un.current.delete(a.pointerId),qe.current=null,Rt(B.x,B.y);return}let b=Un.current.size;Un.current.delete(a.pointerId),Un.current.size===0&&ii.current&&(ii.current=!1,Kn());let d=qe.current;if(b>=2){let B=[...Un.current.values()];B.length===1?tp(B[0],!0):qe.current=null;return}if(qe.current=null,d&&d.fig&&d.fig.on){Ph(ee.current);return}if(d&&d.mv&&d.mv.on&&U){U.end(a.type!=="pointercancel"),setTimeout(()=>Q(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&b===1&&we.current==="orbit"&&kt.current&&a.type!=="pointercancel"){let B=oh.current;performance.now()-B.t<90&&Math.hypot(B.vx,B.vy)>.25&&Px(B.vx,B.vy)}if(d&&d.grab&&A){A("end",d.grab.tag),setTimeout(()=>Q(""),1200),!d.moved&&a.type!=="pointercancel"&&A("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let D=vl(a),k=performance.now(),O=sh.current;if(O&&k-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){sh.current=null,cs.current&&(clearTimeout(cs.current),cs.current=0),Ix();return}sh.current={x:D.x,y:D.y,t:k},cs.current&&clearTimeout(cs.current),cs.current=window.setTimeout(()=>{cs.current=0,Rx(D.x,D.y)},260)};(0,Y.useEffect)(()=>{let a=yr.current;if(!a)return;let b=d=>{if(d.preventDefault(),we.current==="orbit"&&kt.current){let D=kt.current,k=a.getBoundingClientRect(),O=_n(D.dist*Math.exp(d.deltaY*.0012),350,4e4);D.target=jf(D,D.target,D.dist,O,d.clientX-k.left,d.clientY-k.top),D.dist=O}else De.current&&Ee.current&&(th.current(De.current,Ee.current,-d.deltaY*2.5),kr.current=ia);Ho.current()};return a.addEventListener("wheel",b,{passive:!1}),()=>a.removeEventListener("wheel",b)},[br]),(0,Y.useEffect)(()=>{let a=yr.current;if(!a)return;let b=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",b,{passive:!1}),a.addEventListener("gesturestart",b,{passive:!1}),a.addEventListener("gesturechange",b,{passive:!1}),()=>{a.removeEventListener("touchmove",b),a.removeEventListener("gesturestart",b),a.removeEventListener("gesturechange",b)}},[br]),(0,Y.useEffect)(()=>()=>{Ri.current&&cancelAnimationFrame(Ri.current)},[]);let Sl=(0,Y.useRef)(0);th.current=(a,b,d)=>wl(a,b,d);let wl=(a,b,d)=>{let D=(O,B)=>Nh(b,ce.current,O,B),k=!D(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let B=d*O,et=[[Math.cos(a.yaw)*B,Math.sin(a.yaw)*B],[Math.cos(a.yaw)*B,0],[0,Math.sin(a.yaw)*B],...[.5,-.5,1,-1].map(rt=>[Math.cos(a.yaw+rt)*B*.8,Math.sin(a.yaw+rt)*B*.8])];for(let rt=0;rt<et.length;rt++){let[pt,ft]=et[rt];if(Math.abs(pt)+Math.abs(ft)<.01)continue;let mt=a.pos[0]+pt,zt=a.pos[1]+ft;if(D(mt,zt)||k&&!D(a.pos[0],a.pos[1])&&Math.hypot(pt,ft)>0){if(rt>0&&rt<=2&&d>0){let Bt=Math.atan2(ft,pt)-a.yaw;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),a.yaw+=Bt*.5}return a.pos=[mt,zt,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let B=d*.6,et=Math.cos(a.yaw+O)*B,rt=Math.sin(a.yaw+O)*B;if(D(a.pos[0]+et,a.pos[1]+rt))return a.pos=[a.pos[0]+et,a.pos[1]+rt,a.pos[2]],a.yaw+=O*.5,!0}return!1},Lx=()=>{if(Sl.current)return;let a=performance.now(),b=d=>{let D=Math.min(.05,(d-a)/1e3);a=d;let k=De.current,O=Ee.current;if(!k||!O||vr.current.size===0){Sl.current=0;return}vr.current.has("left")&&(k.yaw+=1.5*D),vr.current.has("right")&&(k.yaw-=1.5*D);let B=(vr.current.has("fwd")?1:0)-(vr.current.has("back")?1:0);B&&wl(k,O,1e3*D*B),Vr(),Sl.current=requestAnimationFrame(b)};Sl.current=requestAnimationFrame(b)},Vo=(a,b)=>{if(b){let d=De.current;d&&Ee.current&&we.current==="walk"&&!vr.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?wl(d,Ee.current,250):a==="back"&&wl(d,Ee.current,-380),Vr()),vr.current.add(a),Lx()}else vr.current.delete(a)},Tl=(a,b)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!D||we.current!=="walk"||(a.preventDefault(),Vo(D,b))},ah=(0,Y.useRef)(Tl);ah.current=Tl,(0,Y.useEffect)(()=>{if(ht!=="walk")return;let a=D=>{let k=D.target;return!!k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA"||k.tagName==="SELECT"||k.isContentEditable||k.tagName==="CANVAS")},b=D=>{a(D)||ah.current(D,!0)},d=D=>{a(D)||ah.current(D,!1)};return window.addEventListener("keydown",b),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",d),vr.current.clear()}},[ht]);let Dx=a=>{a!==ht&&(Wi(""),as(!1),fi.current=null,a==="walk"&&Ee.current&&!De.current&&(De.current=Bl(Ee.current,ce.current)),dt(a))},ww=()=>{!Sr||!kt.current||(qt(!0),setTimeout(()=>{try{let k=document.createElement("canvas");k.width=2400,k.height=1630;let O=k.getContext("2d"),B=na(e,{legs:nt,lights:J,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:xt}),et=ht==="orbit"?tr(kt.current,2400,1500):Ol(De.current,2400,1500,kr.current),rt={shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Rn.copperBtn,dark:!1,lights:J,level:$/100,scale:2},pt=!1;if(wi.current&&!Ue.current)try{let mt=wi.current.capture(B,et,rt,2400,1500);O.drawImage(mt,0,0,2400,1500),fs(O,B,et,{...rt,glOverlay:!0,glKeep:!0}),pt=!0,requestAnimationFrame(()=>_r.current&&_r.current())}catch{pt=!1}pt||fs(O,B,et,rt),window.__millcutPicGl=pt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let ft=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(ft,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${Vs(e.finishes,"fronts")} \xB7 Worktop: ${Vs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${Vs(e.finishes,"splashback")}`:""} \xB7 ${nt?"Legs":"Plinth"}${J?` \xB7 Lights ${$}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=Rn.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),k.toBlob(mt=>{if(qt(!1),!mt){S("Sorry, this phone couldn't make the picture.");return}let zt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ne({url:URL.createObjectURL(mt),blob:mt,name:`millcut-${zt}.png`}),window.__millcutPic={blob:mt,name:`millcut-${zt}.png`},S("")},"image/png")}catch{qt(!1),S("Sorry, this phone couldn't make the picture.")}},30))},Go=()=>{let a=yr.current;if(!a||!Sr||!kt.current||pe)return;let d=Math.max(200,a.clientWidth||Zt.w),D=Math.max(150,a.clientHeight||Zt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,B=Math.min(2,O/Math.max(d,D)),et=Math.round(d*B),rt=Math.round(D*B),pt=ht==="orbit"?tr({...kt.current},et,rt):Ol({...De.current},et,rt,kr.current),ft={legs:nt,lights:J,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:xt},mt=++Ke.current,zt=Dm(e,Wh(nt,J,xt));Ce.current={cam:pt,W:et,H:rt,opts:ft,dopts:{shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Rn.copperBtn,dark:!1,lights:J,level:$/100,scale:B},extra:Wh(nt,J,xt)},ui(!0),S("");let Jt=()=>{Ke.current===mt&&(ui(!1),S("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Ke.current!==mt)return;let Bt;try{Bt=na(e,ft)}catch{Jt();return}setTimeout(()=>{if(Ke.current===mt)try{let tt=document.createElement("canvas");tt.width=et,tt.height=rt;let gt=tt.getContext("2d");if(!gt){Jt();return}let wt={shadows:le.current/100,cutaway:ht==="orbit",nice:!0,render:!0,selected:null,accent:Rn.copperBtn,dark:!1,lights:J,level:$/100,scale:B},Ht=!1;if(wi.current&&!Ue.current)try{let jt=wi.current.capture(Bt,pt,wt,et,rt);gt.drawImage(jt,0,0,et,rt),fs(gt,Bt,pt,{...wt,glOverlay:!0,glKeep:!0}),Ht=!0,requestAnimationFrame(()=>_r.current&&_r.current())}catch{Ht=!1}Ht||fs(gt,Bt,pt,wt),window.__millcutPicGl=Ht,setTimeout(()=>{Ke.current===mt&&tt.toBlob(jt=>{if(Ke.current!==mt)return;if(!jt){Jt();return}let be=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";We(ie=>(ie&&URL.revokeObjectURL(ie.url),{url:URL.createObjectURL(jt),blob:jt,name:`millcut-render-${be}.png`,w:et,h:rt,hash:zt})),ui(!1)},"image/png")},0)}catch{Jt()}},20)},20))},El=(0,Y.useRef)([]);El.current=ze;let Wo=()=>{El.current.forEach(a=>URL.revokeObjectURL(a.url)),El.current=[],Xn([]),hi(null)},Nx=()=>{Le&&(El.current.forEach(a=>{a.url!==Le.url&&URL.revokeObjectURL(a.url)}),Xn([Le]),He(!0))},Ux=a=>new Promise((b,d)=>{let D=Ce.current;if(!D){d(new Error("no render"));return}try{let k=a==="open"?Pm(e):e,O=na(k,{...D.opts,openId:null,openFronts:[]}),B=document.createElement("canvas");B.width=D.W,B.height=D.H;let et=B.getContext("2d");if(!et){d(new Error("no canvas"));return}let rt=fs(et,O,D.cam,D.dopts)||[],pt=new Set;rt.forEach(mt=>{let zt=mt.tag&&mt.tag.unitId;zt&&!pt.has(zt)&&mt.pts.some(([Jt,Bt])=>Jt>=0&&Jt<=D.W&&Bt>=0&&Bt<=D.H)&&pt.add(zt)});let ft={};(O.appFaces||[]).forEach(mt=>{pt.has(mt.unitId)&&(ft[mt.kind]=(ft[mt.kind]||0)+1)}),B.toBlob(mt=>mt?b({blob:mt,inFrame:[...pt],drawn:ft}):d(new Error("blob")),"image/png")}catch(k){d(k)}}),Al=async a=>{let b=[];for(let d of a.images)try{b.push(d.dataUri?Hm(d.dataUri):await(await fetch(d.url)).blob())}catch{}return b},ip=async a=>{if(!Qt||Nn)return;An(""),ln("");let b=Vl();if(!b){An(Om);return}if(typeof navigator<"u"&&navigator.onLine===!1){An(Bm);return}let d=Ce.current;if(!d||Xh(Qt.hash,e,d.extra)){An(Nm);return}let D=xe,k=Vh(D).calls;if(a!==!0){let et=Fm(k);if(et){ln(et);return}}ve(!0);let O=!!d.opts.lights,B=async(et,rt,pt)=>{let ft=await zm(et),mt=await km({job:e,image:ft,key:b,prompt:rt,n:pt});return mt.ok&&Gl()&&Um(1),mt};try{let et=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",rt=Jt=>/png/.test(Jt.type)?"png":"jpg",pt=[],ft={mode:D,prompts:[],drawn:[],named:[]},mt=async(Jt,Bt)=>{let tt=await Ux(Jt),gt=Gh(e,{mode:Jt,lights:O,inFrame:tt.inFrame});return ft.prompts.push(gt),ft.drawn.push(tt.drawn),ft.named.push(Lm(e,Jt,tt.inFrame).byKind),{cap:tt,prompt:gt,r:await B(tt.blob,gt,Bt)}};if(D==="closed"||D==="open"){let{r:Jt}=await mt(D);if(!Jt.ok){An(Jt.msg);return}pt=(await Al(Jt)).map(Bt=>({blob:Bt}))}else{let Jt=D==="compare"?1:void 0,[Bt,tt]=await Promise.all([mt("closed",Jt),mt("open",Jt)]),gt=[Bt.r,tt.r].find(Ht=>!Ht.ok),wt=null;if(D==="compare"){let Ht=await Gm(Bt.cap.blob,tt.cap.blob),jt=Gh(e,{mode:"side",lights:O,inFrame:Bt.cap.inFrame,inFrameOpen:tt.cap.inFrame});ft.prompts.push(jt);let be=await B(Ht,jt,1);if(be.ok){let ie=await Al(be);ie[0]&&(wt=await Wm(ie[0]))}else if(!gt){An(be.msg);return}}if(gt&&!wt){An(gt.msg);return}if(!gt){let Ht=await Al(Bt.r),jt=await Al(tt.r);for(let be=0;be<Math.min(Ht.length,jt.length);be++)pt.push({blob:await Vm(Ht[be],jt[be]),label:D==="compare"?"Two renders joined":void 0})}wt&&pt.unshift({blob:wt,label:"One render, both halves"}),gt&&An("Only the one-render picture came back: "+gt.msg)}window.__millcutAiLast=ft;let zt=pt.map((Jt,Bt)=>({url:URL.createObjectURL(Jt.blob),blob:Jt.blob,label:Jt.label,name:`millcut-ai-render-${et}${D==="closed"?"":"-"+D}${pt.length>1?"-"+(Bt+1):""}.${rt(Jt.blob)}`}));if(!zt.length){An("Couldn't make the AI picture. Try again.");return}Wo(),He(!1),Xn(zt),hi(zt[0])}catch{An("Couldn't make the AI picture. Try again.")}finally{ve(!1)}},Fx=()=>{Wo(),He(!1),An(""),ln(""),Go()},Ox=()=>{He(!1),Wo(),ve(!1),An(""),Ke.current++,ui(!1),We(a=>(a&&URL.revokeObjectURL(a.url),null))},Rl=typeof navigator<"u"?navigator:{},Tw=(()=>{if(!$t||!Rl.canShare||typeof File>"u")return!1;try{return Rl.canShare({files:[new File([$t.blob],$t.name,{type:"image/png"})]})}catch{return!1}})(),rp=a=>{a&&Em(a.blob,a.name,"Kitchen design")},sp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],kh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[op,ap]=(0,Y.useState)(!1),[lh,Bx]=(0,Y.useState)(!0),[ch,kx]=(0,Y.useState)(!1),zx=async()=>{if(!Qt)return;let a=[...lh?Zh(e.finishes):[],...ch?["Coating: "+Fh(e.finishes,e.walls.flatMap(b=>b.units||[]))]:[]];try{let b=a.length?await Zm(Qt.blob,a):Qt.blob,d=Qt.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:b}],kh(d,b,b.type||"image/png"),ap(!1)}catch{S("Sorry, this phone couldn't make the supplier picture.")}},Ew=()=>rp($t),Aw=()=>sp($t),Ci=!!Le&&!Be,Hx=(()=>{let a=Le||Qt;if(Ci)return!1;if(a&&Tm())return!0;if(!a||!Rl.canShare||typeof File>"u")return!1;try{return Rl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,Y.useEffect)(()=>{if(_t||ge!=="half"){un&&Ge(!1);return}let a=document.getElementById("three-body"),b=()=>{let D=document.getElementById("three-body"),k=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;Ge(O=>O===k?O:k)};b();let d=setTimeout(b,300);return a&&a.addEventListener("scroll",b,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",b)}}),(0,Y.useEffect)(()=>{if(!Qt)return;let a=()=>{let d=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!d||!D)return;let k=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,B=document.getElementById("tab-bar"),et=B&&getComputedStyle(B).display!=="none"?B.getBoundingClientRect():null,rt=et&&et.top>O/2?Math.min(O,et.top):O,pt=Math.max(0,-k.top),ft=Math.round(Math.min(k.bottom,rt)-Math.max(0,k.top));ft>=200&&Math.round(k.height)-ft>1?(d.style.bottom="auto",d.style.top=pt+"px",d.style.height=ft+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let b=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(b),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[Qt,Le]),!br||!Sr)return(0,T.jsx)("div",{style:{color:v.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let Vx={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},Mn=44,[wr,uh]=(0,Y.useState)(!1),[Cl,lp]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{lp(!1)},[n,at]);let[hh,Gx]=(0,Y.useState)(70);(0,Y.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),b=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,D=b&&d>b*.5?0:d;Math.abs(D-hh)>1&&Gx(D)});let Qe=!_t&&!h&&Zt.w>=280,Fn={width:52,height:52,borderRadius:26,border:"none",background:X?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:v.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Il=(a,b,d)=>(0,T.jsx)("button",{type:"button","aria-label":d,style:{...Fn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),Vo(a,!0)},onPointerUp:()=>Vo(a,!1),onPointerLeave:()=>Vo(a,!1),onPointerCancel:()=>Vo(a,!1),children:b}),Rw=e.walls.some(a=>(a.units||[]).length>0),cp={width:44,height:44,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},dh=a=>s({lights:!0,lightLevel:_n(Math.round(a),0,100)}),Wx=(0,T.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,T.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:cp,onClick:()=>dh($%10===0?$-10:Math.floor($/10)*10),children:"\u2212"}),(0,T.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:$,"aria-label":"Light brightness","aria-valuetext":`${$}%`,onChange:a=>dh(+a.target.value),style:{width:110,height:44,accentColor:Rn.copperBtn,touchAction:"pan-y",margin:0}}),(0,T.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:cp,onClick:()=>dh(Math.floor($/10)*10+10),children:"+"})]}),fh=typeof window<"u"&&window.innerHeight<700,us=typeof window<"u"&&window.innerHeight<500,ph=()=>{c&&c(),Hr.current=!0},up=(0,Y.useRef)(null),[Xo,Xx]=(0,Y.useState)(44),mh=(0,Y.useRef)(null),[hp,dp]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=mh.current;if(!a){dp(!1);return}let b=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;dp(B=>B===O?B:O)};d();let D=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)};a.addEventListener("scroll",D,{passive:!0});let k=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(k){k.observe(a);for(let O of Array.from(a.children))k.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(b),a.removeEventListener("scroll",D),k&&k.disconnect(),window.removeEventListener("resize",D)}}),(0,Y.useEffect)(()=>{if(!pn)return;let a=up.current;if(!a)return;let b=0,d=()=>{let k=Math.round(a.getBoundingClientRect().height);k>0&&Xx(O=>Math.abs(O-k)>1?k:O)};d();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)}):null;return D&&D.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(b),D&&D.disconnect(),window.removeEventListener("resize",d)}});let en={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:v.font.family},fp=e.walls.flatMap((a,b)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:b}))).map((a,b)=>({...a,n:b+1})),gh=(a,b)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(D=>D.id===a?{...D,...b}:D)}))}),pp=(a,b)=>s({finishes:{...e.finishes||er,[a]:b}}),[xh,mp]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(_t){mp(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),B=O&&O.parentElement;if(!B)return;let et=B.getBoundingClientRect().top,rt=0;for(let ft of["tab-tip","top-bar"]){let mt=document.getElementById(ft);if(!mt)continue;let zt=mt.getBoundingClientRect();zt.height>0&&zt.bottom>et&&zt.top<et+120&&(rt=Math.max(rt,zt.bottom))}let pt=Math.max(0,Math.round(rt-et));mp(ft=>Math.abs(ft-pt)>1?pt:ft)};a();let b=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,k=document.getElementById("tab-tip");return D&&k&&D.observe(k),()=>{cancelAnimationFrame(d),clearTimeout(b),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),D&&D.disconnect()}});let hs={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:600,fontFamily:v.font.family,cursor:"pointer"},nn=a=>({...hs,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${v.text.accent}`:"2px solid transparent",background:a?v.fill.accentSubtle:v.fill.secondary}),Tr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},yh=_t&&!h&&ht==="orbit",qx=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),pn=yh&&(Zt.h>=480||qx),Er=pn&&Zt.w>0&&Zt.w<760&&Zt.h<480,Gr=!_t&&!h&&!at&&Qe&&typeof window<"u"&&window.innerHeight>=window.innerWidth;Z.current=pn&&!Er?10+Xo+12:0,cm(pn?Er?56:62:0),Er&&!ni&&(Dn.current=14),(0,Y.useEffect)(()=>{let a=kt.current,b=Jn.current;if(!a||!b||a.dist!==b.dist||a.yaw!==b.yaw||a.elev!==b.elev)return;let d=Ee.current;if(!d)return;Hs(Z.current);let D=zs(d,ce.current,Ae.current.w,hl(Ae.current.w,Ae.current.h));kt.current=D,Jn.current={...D},Kn()},[pn,Xo]);let qo=(a,b,d)=>{let D=_t?jn===a:wn===a||a==="lights"&&wn==="view";return(0,T.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":b,"data-active":D?"1":"0",style:{display:_t||D?"block":"none",marginTop:!_t&&a==="lights"?12:void 0,borderBottom:_t?`1px solid ${v.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,T.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":D,onClick:()=>dn(k=>k===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:v.text.primary,fontSize:15.5,fontWeight:700,fontFamily:v.font.family,textAlign:"left"},children:[(0,T.jsx)("span",{children:b}),(0,T.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:v.text.secondary},children:D?"\u25BE":"\u25B8"})]}):a==="lights"?(0,T.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:v.text.primary},children:b}):null,!_t||D?(0,T.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},gp=(0,T.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[qo("colours","Colours",(0,T.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[_m.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:b})=>[a==="floor"?(0,T.jsx)(wm,{finishes:e.finishes,onPick:d=>pp(a,d)},a):(0,T.jsx)(Ym,{surface:a,label:b,finishes:e.finishes,wrap:!0,onPick:d=>pp(a,d)},a),a==="fronts"||a==="ends"?(0,T.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,T.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:ym(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||er,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:xm.map(d=>(0,T.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),bm.map(d=>(0,T.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Oh(e)===d,onClick:()=>s({wtBoard:d}),style:nn(Oh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),Rp.map(d=>(0,T.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Th(e)===d,onClick:()=>s({wtT:d}),style:nn(Th(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,T.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,T.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:nn((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),fp.length?(0,T.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,T.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),fp.map(({o:a,wi:b,n:d})=>{let D=Vp(a);return(0,T.jsxs)("div",{"data-door":a.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,T.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",jo(b),": ",(Ch.find(k=>k.v===D.col)||{label:"Your colour"}).label]}),(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[zl(Ch,k=>k.label).map(k=>(0,T.jsx)("button",{type:"button","data-leaf-pick":k.v,"aria-pressed":D.col===k.v,"aria-label":k.label+" door",title:k.label,onClick:()=>gh(a.id,{leafCol:k.v}),style:{width:44,height:44,borderRadius:10,background:k.hex,cursor:"pointer",border:D.col===k.v?"3px solid "+v.text.accent:"1px solid "+v.border.strong,padding:0}},k.v)),(0,T.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,T.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:k=>gh(a.id,{leafCol:k.target.value}),style:{width:44,height:44,padding:2}})]}),(0,T.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":D.grain,onClick:()=>gh(a.id,{grain:D.grain?void 0:!0}),style:nn(D.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),qo("view","View",(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,T.jsx)(Bh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ht,onChange:a=>Dx(a)}),(0,T.jsx)(Ws,{label:"Reset view",onClick:_l}),(0,T.jsx)(Xs,{label:"Show inside",value:Mt,onChange:At}),ni?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Ws,{label:"Open wardrobe",onClick:Ds}),(0,T.jsx)(Ws,{label:"Close wardrobe",onClick:nh}),(0,T.jsx)(Xs,{id:"ward-elev-toggle",label:"Inside elevation",value:pi,onChange:ls})]}):null,(0,T.jsx)(Xs,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:xt,onChange:Lt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,T.jsx)(Xs,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,T.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,T.jsx)("span",{style:{fontSize:14,fontWeight:600,color:v.text.primary},children:"Base"}),(0,T.jsx)(Bh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:nt?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,T.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),nt?(0,T.jsx)(Ws,{label:"Look under",onClick:wx}):null,(0,T.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,T.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,T.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6"}),(0,T.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:v.text.secondary,opacity:".5"})]}),(0,T.jsx)("span",{style:{fontSize:15,fontWeight:600,color:v.text.primary},children:"Shadows"}),(0,T.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Nt===0,onClick:()=>st(0),style:nn(Nt===0),children:"Off"}),(0,T.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Nt===ks,onClick:()=>st(ks),style:nn(Nt===ks),children:"Soft"}),(0,T.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Nt,"aria-label":"Shadow strength","aria-valuetext":Nt+"%",onChange:a=>st(+a.target.value),style:{width:110,height:44,accentColor:Rn.copperBtn,touchAction:"pan-y",margin:0}}),(0,T.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:v.text.secondary,minWidth:36},children:[Nt,"%"]})]}),y?(0,T.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":ot,title:"Wireframe: show edges only",onClick:()=>Tt(!ot),style:nn(ot),children:[(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:v.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),qo("people","People",(0,T.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,T.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,T.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,T.jsx)(Xs,{label:"People for scale",value:Ot.on,onChange:a=>It(a)})}),(0,T.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,T.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:Nl.map(a=>{let b=Ot.figs.filter(d=>d.type===a.type).length;return(0,T.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":b,"aria-label":"Add a "+a.label.toLowerCase()+" ("+b+" now)",disabled:Ot.figs.length>=Ih,style:{...hs,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ee.current,D=d?Fl(d,Ot.figs,e.ceiling):{x:0,y:0},k={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(D.x),y:Math.round(D.y),h:a.h};Wt({on:!0,figs:[...Ot.figs,k]})},children:["+ ",a.label,b?(0,T.jsxs)("span",{style:{fontWeight:700,color:v.text.accent},children:[" \xB7 ",b]}):null]},a.type)})}),Ot.figs.length?(0,T.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:Ot.figs.map(a=>(0,T.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,T.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Ul(a,Ot.figs)}),(0,T.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Ul(a,Ot.figs)+" height in mm",defaultValue:String(a.h),onFocus:b=>b.target.select(),onBlur:b=>{let d=Math.round(Number(b.target.value));isFinite(d)&&d>=Xp&&d<=qp?Wt({...Ot,figs:Ot.figs.map(D=>D.id===a.id?{...D,h:d}:D)}):b.target.value=String(a.h)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,T.jsx)("span",{style:{fontSize:13,color:v.text.secondary},children:"mm"}),(0,T.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Ul(a,Ot.figs),style:hs,onClick:()=>{let b=Ot.figs.filter(d=>d.id!==a.id);Wt({...Ot,figs:b,on:b.length?Ot.on:!1})},children:"Delete"})]},a.id))}):null,(0,T.jsxs)("details",{id:"people-src",children:[(0,T.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:v.text.secondary},children:"Where the starting sizes come from"}),(0,T.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:v.text.secondary},children:Nl.map(a=>(0,T.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),qo("lights","Lights",(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[yh?null:(0,T.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":J,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:e.lightLevel})||100}),style:nn(J),children:[(0,T.jsx)(cx,{on:J,color:v.text.primary})," ",J?`Under-cabinet lights: On \xB7 ${$}%`:"Under-cabinet lights: Off"]}),Wx,(0,T.jsxs)("div",{style:{width:"100%"},children:[(0,T.jsx)(Hl,{id:"lp-main",label:"Room lights",on:J,onChange:()=>te.current("main")}),(0,T.jsx)("div",{style:{height:8}}),(0,T.jsx)(Am,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:Up(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,T.jsx)("div",{style:{height:8}}),(0,T.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+v.border.default,background:"transparent",color:v.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),qo("picture","Picture",(0,T.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[yh?(0,T.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,T.jsx)(Ws,{id:"make-picture-btn",label:pe?"Making picture\u2026":"Make picture",variant:"primary",disabled:pe,onClick:Go}),(0,T.jsxs)("div",{style:{fontSize:14,color:v.text.secondary},children:["Draws this view as a finished picture you can save or share",y?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),Yx=(0,T.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-ctl",onClick:()=>W(!M),style:{...nn(M),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,T.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,T.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:v.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),M?"Hide controls":"Controls"]}),$x=()=>yr.current,xp=()=>{let a=kt.current,b=Ee.current;if(!a||!b)return;let d=$x(),D=d&&d.clientWidth||800,k=d&&d.clientHeight||600;for(let O=0;O<10;O++){if(!am(b,tr(a,D,k).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(If,Math.max(a.elev,.3))}},Zx=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){vn.current=null;return}let b=performance.now();vn.current={y:a.clientY,h:dl,cur:dl,vy:0,lastY:a.clientY,lastT:b,moved:!1,from:ge}},Jx=a=>{let b=vn.current;if(!b)return;let d=a.clientY-b.y;if(!b.moved){if(Math.abs(d)<8)return;b.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let D=performance.now();b.vy=(a.clientY-b.lastY)/Math.max(1,D-b.lastT),b.lastY=a.clientY,b.lastT=D,b.cur=_n(b.h-d,No,Ku),oe(b.cur)},yp=(a,b)=>{let d=vn.current;if(vn.current=null,!d||!d.moved)return;Re.current=!0,setTimeout(()=>{Re.current=!1},0);let D;!b&&d.vy>.5?D="peek":!b&&d.vy<-.5?D=d.from==="peek"?"half":"full":D=[["peek",No],["half",Df],["full",Ku]].reduce((O,B)=>Math.abs(B[1]-d.cur)<Math.abs(O[1]-d.cur)?B:O)[0],fe(D),oe(null)},Kx=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Pl=a=>a==="lights"||a==="picture",Yo=Xe&&(ge!=="peek"||!!x),Fs=!_t&&!h?(0,T.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":M||Yo?"1":"0","data-snap":ge,"data-phone-sheet":Yo?"1":"0",style:Xe&&(Yo||!ei)?{position:"fixed",inset:0,display:Yo?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:v.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:v.font.family,color:v.text.primary}:ei?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Uo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:16,border:"1px solid "+v.border.default,overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:Bf,height:Kt!==null?Kt:dl,display:Uo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Kt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:v.font.family,color:v.text.primary},children:[(0,T.jsxs)("div",{id:"ctl-head",onPointerDown:Zx,onPointerMove:Jx,onPointerUp:a=>yp(a),onPointerCancel:a=>yp(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,T.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":M,"aria-controls":"three-body","aria-label":M?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Re.current||fe(ge==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,T.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,T.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:Zt.w<353||Xe?"wrap":void 0},children:[Kx.map(([a,b])=>(0,T.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Pl(a),"aria-hidden":Pl(a)?"true":void 0,tabIndex:Pl(a)?-1:void 0,"aria-pressed":ge!=="peek"&&wn===a,onClick:()=>{Re.current||(Oe(a),ge==="peek"&&fe("half"))},style:{...nn(ge!=="peek"&&wn===a),...Pl(a)?{display:"none"}:{},flex:Zt.w<353||Xe?"1 1 22%":"1 1 0",minWidth:Xe?64:Zt.w<353?44:0,minHeight:44,justifyContent:"center",padding:Xe?"0 8px":"0 2px",fontSize:Zt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+v.border.default},children:b},a)),(0,T.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Re.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...nn(!1),flex:Zt.w<353||Xe?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:Zt.w<420?13:15,border:"1px solid "+v.border.default},children:"+ Add"}),ge!=="peek"||Xe?(0,T.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Re.current||fe("peek")},style:{...nn(!1),flex:Xe?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Xe?56:44,justifyContent:"center",padding:0,fontSize:Xe?18:20,fontWeight:700},children:Xe?"Done":"\xD7"}):null]})]}),(0,T.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:ge==="half"&&un&&Kt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:ge==="peek"&&Kt===null&&!ei?"none":"block"},children:gp}),ge==="half"&&un&&Kt===null?(0,T.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+v.border.default,background:v.bg.base},children:(0,T.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Re.current||fe("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,$o=Math.max(Cs,Math.floor((Et.w||1200)*.5)),Wr=_n(Gn,Cs,$o),Os=a=>{let b=Math.round(_n(a,Cs,$o));Wn(b),je("millcut-3d-panel-w",String(b))},Qx=a=>{let b=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Os(Wr+b)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Os(Wr-b)):a.key==="Home"?(a.preventDefault(),Os(Cs)):a.key==="End"?(a.preventDefault(),Os($o)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),W(!1))},jx=_t&&!h?(0,T.jsxs)(T.Fragment,{children:[Tn?(0,T.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Cs,"aria-valuemax":$o,"aria-valuenow":Math.round(Wr),onKeyDown:Qx,onPointerDown:a=>{Pe.current={x:a.clientX,w:Wr,cur:Wr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let b=Pe.current;b&&(b.cur=_n(b.w-(a.clientX-b.x),Cs,$o),Wn(b.cur))},onPointerUp:()=>{let a=Pe.current;Pe.current=null,a&&Os(a.cur)},onPointerCancel:()=>{let a=Pe.current;Pe.current=null,a&&Os(a.cur)},onDoubleClick:()=>W(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,T.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,T.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:v.border.strong}})]}):(0,T.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>W(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:16,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,T.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Tn?"1":"0","data-width":Math.round(Wr),style:{display:Tn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Wr)}px`,width:Math.round(Wr),minWidth:0,boxSizing:"border-box",background:v.bg.base,border:`1px solid ${v.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary},children:[(0,T.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${v.border.default}`},children:[(0,T.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,T.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,b])=>(0,T.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!ee.current.on&&It(!0),dn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...hs,minHeight:44,padding:"0 8px",fontSize:14},children:b},a))}),(0,T.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>W(!1),style:{...hs,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,T.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:gp})]})]}):null,mi=Mi&&n&&Sr?Sr.units.get(n):null,ty=a=>{Ps(!0),window.setTimeout(()=>{let b=document.getElementById("unit-panel-3d");if(!b)return;let d=[...b.querySelectorAll("label")].find(et=>a.test((et.textContent||"").trim())&&et.querySelector("input, select, button")),D=d?d.querySelector("input, select, button"):null,k=D||[...b.querySelectorAll("div, span")].find(et=>et.children.length===0&&a.test((et.textContent||"").trim()));if(!k)return;if(k.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||k,B=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+v.text.accent,window.setTimeout(()=>{O.style.boxShadow=B},1200)},60)},Bs=(a,b,d,D)=>(0,T.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>ty(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontFamily:v.font.family,cursor:"pointer",textAlign:"left"},children:[(0,T.jsx)("span",{style:{fontSize:12,color:v.text.secondary,lineHeight:"14px"},children:b}),(0,T.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),ey=Mi?(0,T.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":Or?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+_n(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:_n(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,overflow:"hidden",fontFamily:v.font.family,color:v.text.primary,animation:"side-in .18s ease-out"},children:[(0,T.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,T.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+v.border.default},children:[(0,T.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:mi?"Unit "+oa(e,mi.u.id)+" \xB7 "+kl(mi.u):"Unit"}),(0,T.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":Or,onClick:()=>Ps(!Or),style:{...hs,fontSize:14},children:Or?"Fewer options":"All options"}),(0,T.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>yl(),style:{...hs,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),mi?(()=>{let a=ms(mi.u,e.ceiling),b=(mi.u.fittings||[]).length+mm(mi.u,e.ceiling);return(0,T.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+v.border.default},children:[Bs("width","Width",Math.round(mi.u.width)+" mm",/^Width/),Bs("height","Height",Math.round(a.height)+" mm",/^Height/),Bs("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),Eh(mi.u.kind)&&!Ah(mi.u)?null:(0,T.jsxs)(T.Fragment,{children:[Bs("style","Door style",Pp(Cp(e,mi.u)),/Door style|Doors and drawers/),Bs("handle","Handle",Lp(Ip(e,mi.u)),/Handle|Doors and drawers/)]}),Bs("extras","Extras",b?b+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,T.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,T.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,T.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,Zo=!!(U&&n&&!F&&ht==="orbit"&&U.ok(n)),Jo=_t&&!h&&ht==="orbit",_h=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,vh={width:_h,height:_h,minWidth:_h,opacity:.9},_p=(0,T.jsxs)("div",{id:"zoom-extra-3d","data-cover":xh,style:Gr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+xh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,T.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Turn lights off":"Turn lights on",title:J?"Turn lights off":"Turn lights on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Fn,width:"auto",minWidth:Mn,height:Mn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,T.jsx)("span",{children:J?"Turn lights off":"Turn lights on"})]}),(0,T.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:pe,onClick:Go,style:{...Fn,width:"auto",minWidth:Mn,height:Mn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[pe?"\u2026":"\u{1F4F7}",(0,T.jsx)("span",{children:"Picture"})]})]}),vp=(0,T.jsxs)("div",{id:"zoom-stack-3d","data-slim":Qe?"1":"0","data-edge":Jo?"1":void 0,style:Gr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:Jo?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Qe?6:10,bottom:(Qe?6:10)+(an?di+(at?0:xr):En&&!qi&&!bn?(Yn?Yn+14:66)+qn:qn),display:"flex",flexDirection:Qe&&!h?"column":h||Qe||!_t?"row":"column",flexWrap:Qe&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Qe&&!h?Math.max(96,Zt.h-58-((Qe?6:10)+(an?di+(at?0:xr):En&&!qi&&!bn?(Yn?Yn+14:66)+qn:qn))):void 0,gap:Qe||!_t?3:8,zIndex:5},children:[(0,T.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:Jo?{...Fn,...vh,fontSize:19}:Qe?{...Fn,width:Mn,height:Mn,fontSize:Mn<44?16:19,opacity:.9}:Fn,onClick:()=>{let a=kt.current;a&&Ai({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,T.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:Jo?{...Fn,...vh,fontSize:19}:Qe?{...Fn,width:Mn,height:Mn,fontSize:Mn<44?16:19,opacity:.9}:Fn,onClick:()=>{let a=kt.current;a&&Ai({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,T.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:Jo?{...Fn,...vh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Qe?{...Fn,width:Mn,height:Mn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Fn,fontSize:13,fontWeight:700},onClick:_l,children:"Reset"}),!_t&&!h&&(n||H)?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":J?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Fn,width:Mn,height:Mn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:J?v.fill.primary:v.bg.base,color:J?v.text.onPrimary:v.text.primary},children:"\u{1F4A1}"}),(0,T.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:pe,onClick:Go,style:{...Fn,width:Mn,height:Mn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:pe?"\u2026":"\u{1F4F7}"})]}):null]}),bp=ht==="orbit"&&!h&&!(H&&!_t)?(0,T.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Gr?{display:an&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:pn?{position:"absolute",left:10,bottom:10+(En&&!bn?Yn?Yn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Qe?{position:"absolute",left:6,bottom:6+(an?di+(at?0:xr):En&&!qi&&!bn?(Yn?Yn+14:66)+qn:qn),display:an&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(an?di+(at?0:xr):En&&!qi&&!bn?(Yn?Yn+14:66)+qn:qn)+56,display:an&&Zt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Er?(0,T.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":wr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>uh(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:wr?v.fill.primary:v.bg.base,color:wr?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:["Views ",wr?"\u25B4":"\u25BE"]}):null,Qe&&!h?(0,T.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":wr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>uh(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:wr?v.fill.primary:v.bg.base,color:wr?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer",order:2},children:["Views ",wr?"\u25B4":"\u25BE"]}):null,!Qe&&!Er||h||wr?(0,T.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,b])=>(0,T.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Po===a,onClick:d=>{Sx(a),uh(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${b.toLowerCase()}`,style:{minWidth:Mn,height:Mn,padding:Qe?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Qe?.95:1,background:Po===a?v.fill.primary:v.bg.base,color:Po===a?v.text.onPrimary:v.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:b},a))}):null]}):null,Mp=ni&&!h&&(!pn||at),bh=at&&!h,Ko=bh&&bn,Sp=(0,T.jsxs)("div",{id:"unit-pop",ref:kf,"data-docked":bn?"1":void 0,"data-collapsed":Ko&&!Cl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,hh+16),bottom:10+qn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:v.bg.base,border:`1px solid ${v.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:v.font.family,...bn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:Ko?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:qi?{left:"auto",right:Math.max(56,hh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[Ko?(0,T.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,T.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:v.fill.secondary,fontSize:13.5,fontWeight:600,color:v.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:hn||"Selected unit"}),(0,T.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":Cl,onClick:()=>lp(a=>!a),style:{...en,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:Cl?"Hide \u25BE":"Options \u25B4"}),(0,T.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>yl(),children:"\xD7"})]}):bn&&(hn||Zo)?(0,T.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[hn?(0,T.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:v.fill.secondary,fontSize:14,fontWeight:600,color:v.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:hn}):null,Zo?(0,T.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,T.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,T.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!Ko||Cl?(0,T.jsxs)(T.Fragment,{children:[!_t||Zt.h<500?(0,T.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>Kf(),style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",ni?"room":"kitchen"]}):null,p&&n?(0,T.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&Wf(n)&&Xf(n),p(n)},style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,ni&&!Mp?(0,T.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ds,children:"Open wardrobe"}):null,ni&&!Mp?(0,T.jsx)("button",{type:"button",id:"change-inside-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:pl,children:"Change the inside"}):null,bh?null:(0,T.jsx)("button",{type:"button",id:"open-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:ph,children:"Open all"}),bh?null:(0,T.jsx)("button",{type:"button",id:"close-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,T.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...en,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Xi(!1),m&&m()},children:"Edit"}),Ko?null:(0,T.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,position:qi||bn?bn?"absolute":"static":"absolute",top:4,right:4,width:qi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>yl(),children:"\xD7"}),w?(0,T.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:w}):null]}):null]}),ny=(0,T.jsxs)("div",{ref:Fo,id:at?"view3d-wrap-full":"view3d-wrap","data-port-h":ei?Do:void 0,style:ei?{position:"relative",flex:"0 0 auto",height:Do,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:at?"60%":0,width:"100%",overflow:"hidden"},children:[(0,T.jsx)("canvas",{ref:ju,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:at?0:12,pointerEvents:"none"}}),(0,T.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:yr,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:at?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:Ex,onPointerMove:Ax,onPointerUp:np,onPointerCancel:np,onKeyDown:a=>Tl(a,!0),onKeyUp:a=>Tl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,T.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),H?(()=>{let a=e.walls.flatMap(ft=>ft.units||[]).find(ft=>ft.id===H.id);if(!a)return null;let b=Eh(a.kind)&&!Ah(a),d=Math.max(160,Math.min(280,Zt.w-16)),D=Math.max(8,Math.min(Zt.w-d-8,H.x+8)),k=Math.max(120,Zt.h-16),O=Math.max(8,Math.min(Zt.h-8-Math.min(k,b?220:400),H.y+8)),B=Math.max(100,Zt.h-O-8),et=(ft,mt)=>{let zt=0,Jt=[];V(tt=>{let gt=Np(tt,H.id,ft,mt);return zt=gt.n,Jt=gt.kept,gt.job});let Bt=()=>Jt.length?" Kept its own "+(ft==="handle"?"handle":"style")+": "+Jt.map(tt=>"unit "+oa(e,tt)).join(", ")+".":"";setTimeout(()=>q({...H,done:(ft==="handle"?"Handles":ft==="height"?"Handle height":"Door style")+" copied to "+(mt==="all"?"every unit":mt+" units")+" ("+zt+")."+Bt()+" Undo puts it back."}),0)},rt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:14,cursor:"pointer"},pt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,T.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:ft=>ft.stopPropagation(),"data-app":b?"1":void 0,style:{position:"absolute",left:D,top:O,width:d,maxHeight:B,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:v.bg.base,border:"1px solid "+v.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,T.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",oa(e,a.id)," \xB7 ",kl(a)]}),(0,T.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>q(null),style:{...rt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),L?L(a.id):null,H.done&&H.done!=="remove?"?(0,T.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:v.text.secondary},children:H.done}):null,b?(0,T.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,T.jsx)("div",{style:{fontSize:14,color:v.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{q(null);let ft=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(ft,a.id)},style:rt,children:"Colour, type or size\u2026"}),(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(H.done!=="remove?"){q({...H,done:"remove?"});return}let ft=a.id;q(null),V(mt=>({...mt,walls:mt.walls.map(zt=>({...zt,units:(zt.units||[]).filter(Jt=>Jt.id!==ft)}))}))},style:{...rt,color:v.text.danger||v.text.primary},children:H.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(b?[]:["handle","height","door"]).map(ft=>(0,T.jsxs)("div",{children:[(0,T.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:ft==="handle"?"Use this handle on":ft==="height"?"Use this handle height on":"Use this door style on"}),(0,T.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:pt.map(([mt,zt])=>(0,T.jsx)("button",{type:"button",role:"menuitem","data-what":ft,"data-group":mt,onClick:()=>et(ft,mt),style:rt,children:zt},mt))})]},ft)),b?null:(0,T.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{q(null);let ft=e.walls.findIndex(mt=>(mt.units||[]).some(zt=>zt.id===a.id));r(ft,a.id)},style:rt,children:"Change just this unit\u2026"})]})})():null,!at&&!h?(0,T.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Vt(!0),style:{position:"absolute",top:_t?8:10+xh,right:Xe?92:10,minWidth:44,height:Xe?36:44,padding:_t?"0 12px":Xe?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,T.jsx)(Rm,{color:v.text.primary}),(0,T.jsx)("span",{style:Xe?{fontSize:12}:void 0,children:"Full view"})]}):null,hn&&!Of&&!bn?(0,T.jsx)("div",{id:"focus-label",style:{position:"absolute",left:os&&Qe&&!h?116:10,top:pn?10+Xo+8:_t&&!h&&ht==="orbit"||Qe&&!h?62:10,right:pn&&Zo?"auto":os&&!(Qe&&!h)?at?122:176:at?10:58,maxWidth:pn&&Zo?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:v.font.family,background:X?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:v.text.primary,pointerEvents:"none"},children:hn}):null,os?(0,T.jsx)("button",{type:"button",id:"back-btn",onClick:Kf,style:{...Fn,position:"absolute",...Qe&&!h?{left:10}:{right:at?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ei?null:Fs,pe&&!Qt?(0,T.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:v.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,Qt?(0,T.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:at?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,T.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,T.jsx)("img",{id:"render-img",src:(Le||Qt).url,"data-ai":Le?"1":void 0,alt:Le?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":Qt.w,"data-h":Qt.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Nn?(0,T.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:v.fill.primary,color:v.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,T.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:v.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Ci&&ze.length>1?(0,T.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:ze.map((a,b)=>(0,T.jsx)("button",{type:"button",id:`ai-pick-${b+1}`,role:"radio","aria-checked":!!Le&&Le.url===a.url,"aria-label":`Picture ${b+1} of ${ze.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>hi(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Le&&Le.url===a.url?`3px solid ${Rn.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,T.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Ci?(0,T.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Le&&Le.label?(0,T.jsxs)("b",{id:"ai-pick-label",children:[Le.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",ze.length>1?` Pick the best of the ${ze.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,y&&!Ci&&!Nn&&fh?(0,T.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,T.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,T.jsx)("select",{id:"ai-mode-select",value:xe,onChange:a=>{gn(a.target.value),ln("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:Hh.map(a=>(0,T.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,T.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[xe==="side"?"about 50p":xe==="compare"?"about 20p":"about 25p",Gl()?" \xB7 "+Yh()+"/"+qh+" used":""]})]}):null,y&&!Ci&&!Nn&&!fh?(0,T.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,T.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),Hh.map(a=>(0,T.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":xe===a.id,onClick:()=>{gn(a.id),ln("")},style:{...en,minHeight:us?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:xe===a.id?`3px solid ${Rn.copperBtn}`:"1px solid #9a948c",background:xe===a.id?"#fff":"#3a3836",color:xe===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,T.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,y&&!Ci&&!Nn&&!fh?(0,T.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[xe==="closed"||xe==="open"?(0,T.jsxs)(T.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",Im]}):xe==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",xe==="open"?" "+Vh("open").note:"",Gl()?` Test renders used: ${Yh()} of ${qh}.`:""]}):null,Xt?(0,T.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,T.jsx)("span",{style:{flex:"1 1 220px"},children:Xt}),(0,T.jsx)("button",{type:"button",id:"ai-cap-go",style:{...en,minHeight:44,border:"none",background:Rn.copperBtn,color:"#fff",fontWeight:700},onClick:()=>ip(!0),children:"Carry on"}),(0,T.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...en,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>ln(""),children:"Cancel"})]}):null,Qt&&Ce.current&&Xh(Qt.hash,e,Ce.current.extra)&&!Nn?(0,T.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,T.jsxs)("span",{style:{flex:"1 1 220px"},children:[Le?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,T.jsx)("button",{type:"button",id:"ai-rerender",style:{...en,minHeight:44,border:"none",background:Rn.copperBtn,color:"#fff",fontWeight:700},onClick:Fx,children:"Re-render"})]}):null,ti?(0,T.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:ti}):null,(0,T.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Ci?null:(0,T.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...en,flex:"1 1 100%",minHeight:us?56:60,fontSize:20,fontWeight:800,border:"none",background:Rn.copperBtn,color:"#fff"},onClick:()=>sp(Le||Qt),children:["\u2B07 ",zh(Le?"Save picture":"Download picture","Save / share picture")]}),Ci?(0,T.jsx)("button",{type:"button",id:"ai-keep",style:{...en,flex:"1 1 auto",minHeight:us?44:52,fontSize:17,fontWeight:700,border:"none",background:Rn.copperBtn,color:"#fff"},onClick:Nx,children:"\u2713 Keep this picture"}):null,Ci?(0,T.jsx)("button",{type:"button",id:"ai-discard",style:{...en,flex:"1 1 auto",minHeight:us?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Wo(),He(!1),An("")},children:ze.length>1?"Discard all":"Discard"}):null,y?(0,T.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Nn,style:{...en,flex:"1 1 auto",minHeight:us?44:52,fontSize:17,fontWeight:700,...Le?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:Rn.copperBtn,color:"#fff"}},onClick:()=>ip(!1),children:Le?"Try again":Vl()?"Photo render":"Photo render (needs your own key)"}):null,y&&!Le&&!Nn&&!Vl()?(0,T.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Le&&!Ci?(0,T.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Wo(),He(!1),An("")},children:"Plain render"}):null,Hx?(0,T.jsx)("button",{type:"button",id:"render-share",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>rp(Le||Qt),children:"Share"}):null,y&&!Ci&&!Le?(0,T.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":op,"aria-describedby":"export-supplier-why",style:{...en,flex:"1 1 auto",minHeight:us?44:52,border:"2px solid "+Rn.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>ap(a=>!a),children:["Export for supplier",(0,T.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,y&&op&&!Le?(0,T.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,T.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,T.jsx)(Hl,{id:"sup-brand-switch",label:"Show worktop brand",on:lh,onChange:Bx,hint:lh?Zh(e.finishes)[0]:void 0}),(0,T.jsx)(Hl,{id:"sup-coat-switch",label:"Show door coating",on:ch,onChange:kx,hint:ch?Fh(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,T.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,T.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,T.jsx)("input",{id:"sup-brand",defaultValue:Wl(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||er,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,T.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,T.jsx)("input",{id:"sup-range",defaultValue:Wl(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||er,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,T.jsxs)("button",{type:"button",id:"sup-export-go",style:{...en,minHeight:52,fontWeight:700,border:"none",background:Rn.copperBtn,color:"#fff"},onClick:zx,children:["\u2B07 ",zh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,T.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...en,flex:"1 1 auto",minHeight:us?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:Ox,children:[(0,T.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,Zo&&!bn?(0,T.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:pn?10+Xo+8:_t&&!h&&ht==="orbit"&&hn?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:v.fill.primary,color:v.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:v.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,T.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,T.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,F?(0,T.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:pn?10+Xo+8+(hn?48:0):_t&&!h&&ht==="orbit"&&hn?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:F.includes("\u26A0")?"#c0392b":v.fill.primary,color:v.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:v.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:F}):null,En?bn?Nf?(0,Pf.createPortal)(Sp,Nf):null:Sp:null,an?(0,T.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":Zt.h<320?"1":"0","data-size":Xe?"full":bi?"big":"peek",style:Xe?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:v.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:v.font.family,color:v.text.primary}:{position:"absolute",left:0,right:0,bottom:at?0:xr,height:di,display:"flex",flexDirection:"column",zIndex:6,background:v.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:v.font.family,color:v.text.primary},children:[(0,T.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,T.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,T.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":bi?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Is.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let b=Is.current;if(Is.current=null,b===null)return;let d=a.clientY-b;d<-20?Xi(!0):d>20?Xi(!1):Xi(!bi)},children:(0,T.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:v.border.strong}})}),(0,T.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":bi,onClick:()=>{if(Xe){f&&f();return}Xi(!bi)},style:{flex:"0 0 auto",minHeight:Xe?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,fontFamily:v.font.family,cursor:"pointer"},children:Xe?"Done":bi?"Smaller":"Expand"})]}),(0,T.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,T.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:at?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,T.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,_t&&!h&&ht==="orbit"?(0,T.jsxs)(T.Fragment,{children:[pn?(0,T.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Er?(0,T.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,T.jsxs)("div",{id:"pin-top-3d",ref:up,"data-compact":Er?"1":void 0,style:pn?{position:"absolute",left:10,top:10,...Er?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:os?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,T.jsxs)("div",{id:"pin-actions-3d",ref:mh,className:"pin-scroll-3d",style:pn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...hp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,T.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:pn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,T.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:pe,onClick:Go,style:{...nn(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:pe?"Making picture\u2026":"Make picture"}),(0,T.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:e.lightLevel})||100}),style:{...nn(J),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,T.jsx)(cx,{on:J,color:v.text.primary})," ",J?"Turn lights off":"Turn lights on"]})]}),pn?(0,T.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:pn?"nowrap":"wrap",flex:"0 0 auto",gap:4,pointerEvents:"auto"},children:[ni?(0,T.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":xx(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Ds,style:{...nn(!1),...Tr},children:"Open wardrobe"}):null,ni?(0,T.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:pl,style:{...nn(!1),...Tr},children:"Change the inside"}):null,(0,T.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:ph,style:{...nn(!1),...Tr},children:"Open doors"}),ni?(0,T.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":pi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ls(!pi),style:{...nn(pi),...Tr},children:"Inside elevation"}):null,(0,T.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...nn(!1),...Tr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,T.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...nn(!!i),...Tr},children:"Sizes"}):null,(0,T.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>At(!Mt),style:{...nn(Mt),...Tr},children:"Units"}),(0,T.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":Ot.on,title:"People for scale",onClick:()=>It(!Ot.on),style:{...nn(Ot.on),...Tr},children:"People"}),(0,T.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:_l,style:{...nn(!1),...Tr},children:"Reset view"})]}):null]}),pn&&hp?(0,T.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=mh.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Er?38:44,width:34,borderRadius:22,border:`1px solid ${v.border.default}`,background:v.bg.base,color:v.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Gr?null:bp,ht==="orbit"?(0,T.jsxs)(T.Fragment,{children:[Gr?null:vp,!_t&&!h&&!Gr&&G&&!n&&!H&&!(Zt.w>0&&Zt.w<300)?(0,T.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Qe?84:10,bottom:(Qe?6:10)+(an?di+(at?0:xr):En&&!qi&&!bn?(Yn?Yn+14:66)+qn:qn),zIndex:5},children:G}):null,!Gr&&!_t&&!h&&!n&&!H&&!M?_p:null]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Us==="small"?"Map. Tap to enlarge":Us==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:bx,style:Us==="off"?{...Fn,position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:Us==="small"?Math.min(100,Zt.w*.28):150,height:Us==="small"?Math.min(80,Zt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Us==="off"?"\u{1F5FA}":""}),(0,T.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(an?di+(at?0:xr):qn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Il("left","\u25C0","Turn left"),Il("fwd","\u25B2","Walk forward"),Il("back","\u25BC","Walk back"),Il("right","\u25B6","Turn right")]})]})]}),Ll=!_t&&!h&&y?(0,T.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,T.jsx)(Xm,{id:"phone-price-job",compact:!0})}):null,iy=!at&&(!_t||E)?(0,T.jsxs)("div",{id:"three-top","data-phone-price":Ll?"1":void 0,style:{...Vx,margin:"0 0 6px",flex:"0 0 auto"},children:[Ll?(0,T.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,E,Ll]}):null,wp=(0,T.jsxs)("div",{id:"view3d-layout",ref:P,style:h?{display:"flex",width:"100%",height:"100%"}:at?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Xe?"calc(100dvh - 140px)":Et.h||520},children:[(0,T.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:iy,ny,Gr&&ht==="orbit"&&!(H&&!_t)?(0,T.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,T.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,T.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:bp}),G&&!n&&!H?(0,T.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:G}):null,(0,T.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:vp}),!n&&!H&&!M?(0,T.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":Yt,onClick:()=>Dt(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:Yt?v.fill.primary:v.bg.base,color:Yt?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",Yt?"\u25B4":"\u25BE"]}):null]}),Yt&&!n&&!H&&!M?(0,T.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${v.border.default}`,background:v.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[_p,(0,T.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Dt(!1),Vt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${v.border.default}`,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,ni&&!h&&!pn&&!at?(0,T.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,T.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Ds,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,T.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:pl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,T.jsx)("button",{type:"button",id:"ward-close-phone",onClick:nh,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,T.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":pi,onClick:()=>ls(!pi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:pi?v.fill.accentSubtle:v.bg.base,color:v.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ei&&Fs?(0,T.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Xe&&Yo&&typeof document<"u"?(0,Pf.createPortal)(Fs,document.body):Fs}):null,Xe&&!h&&!at?(0,T.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Oe("colours"),fe("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+v.border.default,background:v.bg.base,color:v.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Xe&&!ei&&Fs?Fs:null,at&&!h?(0,T.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+v.border.weak,background:v.bg.base,boxSizing:"border-box",width:"100%"},children:ni?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"full-ward-open",onClick:Ds,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,T.jsx)("button",{type:"button",id:"full-ward-close",onClick:nh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,T.jsx)("button",{type:"button",id:"full-ward-inside",onClick:pl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,T.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":pi,onClick:()=>ls(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:pi?v.fill.primary:v.fill.secondary,color:pi?v.text.onPrimary:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",id:"full-open-all",onClick:ph,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,T.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,T.jsx)("button",{type:"button",id:"full-lights","aria-pressed":J,onClick:()=>s(J?{lights:!1}:{lights:!0,lightLevel:Li({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:J?v.fill.accentSubtle:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:J?"Lights off":"Lights on"}),(0,T.jsx)("button",{type:"button",id:"full-reset",onClick:()=>_l(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+v.border.default,background:v.fill.secondary,color:v.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,fl?(0,T.jsx)("div",{id:"unit-pop-dock",ref:hx,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:bn?at?"0 6px 6px":"6px 0 78px":0}}):null,ni&&!h&&!at&&pi&&fl?(0,T.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,T.jsx)(Jh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>ls(!1)})}):null]}),Mi?ey:jx]});return(0,T.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!at&&!_t&&!h&&G&&Zt.w>0&&Zt.w<300?(0,T.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:G}):null,at?(0,T.jsx)(Cm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Vt(!1),Xi(!1)},title:(0,T.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?Yx:null,E,Ll]}),children:wp}):wp,Lo?(0,T.jsx)("div",{style:{fontSize:15,color:v.text.danger,marginTop:6},children:Lo}):null,ni&&!h&&!at&&pi&&!fl?(0,T.jsx)(Jh,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>ls(!1)}):null]})}var Y,Pf,T,_n,Cf,Cs,ix,rx,sx,ox,ax,If,yw,al,bw=Xr(()=>{py();Mm();yy();xy();Y=ji(Mh()),Pf=ji(ry());Sm();Gp();gy();sy();la();oy();$m();fy();Jm();la();my();ly();cy();ay();dy();uy();Km();hm();nx();T=ji(Gs()),_n=(i,t,e)=>Math.max(t,Math.min(e,i)),Cf=900,Cs=240,ix=72,rx=264,sx=.006,ox=.005,ax=.22,If=1.4,yw=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,al=(i,t,e)=>i+(t-i)*e});bw();export{If as ELEV_MAX,ax as ELEV_MIN,ox as ORBIT_ELEV,sx as ORBIT_YAW,vw as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

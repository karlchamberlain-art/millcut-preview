import{$ as fm,B as tm,C as Nx,D as em,E as Cl,I as wh,J as Th,K as nm,L as im,M as Eh,N as rm,O as Ah,P as Rh,Q as sm,R as Ch,S as Il,T as Ih,U as am,V as om,W as lm,X as cm,Y as um,Z as hm,_ as dm,a as Rl,aa as pm,b as Qp,ba as mm,c as Dx,ca as Ux,ga as gm,ia as Fx,z as jp}from"./chunk-PLYSJQ3S.js?v=v2546ef6";import{a as Mx,b as El,ba as Jp,d as Yp,da as Mh,ea as Kp,ga as Sh,ha as Lx,y as Zp,z as Px}from"./chunk-3JTEFMSN.js?v=v2546ef6";import"./chunk-U5YXFMDF.js?v=v2546ef6";import{$b as dh,$c as _p,Aa as up,Ad as Sp,Ah as Wp,Ba as Tx,Bd as ph,Be as Za,Bh as Tl,Cd as wp,Ce as Rp,Dd as bl,Dh as Xp,Ed as Ax,Ee as Ja,Eh as Ki,F as rp,Fd as Tp,Fe as wr,Gd as Rx,Ge as Ka,Gh as Bs,He as Ml,Hg as Hp,Ie as Cp,Ig as to,Je as Ip,Ke as Us,Le as Pp,Me as Lp,Nb as hp,Nd as mh,Ne as us,Nf as wl,Ob as dp,Oc as $a,Oe as hs,Oh as qp,Pb as fp,Pc as Ji,Pd as gh,Pe as Dp,Ph as vh,Qe as Fs,R as lh,Re as Os,Sb as pp,Se as Np,Tb as mp,Te as Up,Tf as Op,Ue as xh,V as Sx,Vd as Ep,Ve as Sl,Vf as yh,Wb as gp,We as Qa,Xb as xp,Xe as ja,Xh as eo,Yb as Ex,Yd as Cx,Ye as Fp,_ as ch,_f as Bp,a as sh,aa as uh,ac as yp,bg as kp,bi as ks,cg as ds,di as An,ea as hh,ei as Al,fg as zp,ja as wx,l as ah,li as zs,m as ep,n as np,o as oh,oc as Ya,oi as bh,p as ip,pi as Hs,qi as $p,ra as sp,re as Ap,sa as ap,ta as op,ua as lp,ud as fh,vd as _l,wd as vp,we as Ix,wh as Vp,xd as bp,yd as Mp,yh as Gp,za as cp,zd as vl,zh as _h}from"./chunk-ULAI46JQ.js?v=v2546ef6";import{a as Gr,c as Zi,d as an}from"./chunk-AZRONB6N.js?v=v2546ef6";function xm(i,t,e){if(t==="match"){let r=e&&e.fronts||Ki.fronts;return/^(tex|metal|glass|tng):/.test(r)?Ki.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?oh(t,np,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):oh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Xp(t))}function Ox({surface:i,c:t,finishes:e,style:n}){let r=(0,Vs.useRef)(null),[s,a]=(0,Vs.useState)(typeof IntersectionObserver>"u");return(0,Vs.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(a(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Qi.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?xm(i,t,e):"#d9d5cc"}})}function ym({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=Al(),a=((e||Ki)[i]||Ki[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=El(Tl[i].filter(g=>!g.dup||g.c.toLowerCase()===a),g=>g.name);return(0,Qi.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Qi.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Qi.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(g=>{let f=g.c.toLowerCase()===a;return(0,Qi.jsxs)("button",{type:"button","data-swatch":i,"data-value":g.c,"aria-pressed":f,"aria-label":`${t}: ${g.name}`,onClick:()=>r(g.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Qi.jsx)(Ox,{surface:i,c:g.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:f?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:f?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Qi.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:xm(i,g.c,e),border:f?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:f?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Qi.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:f?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:g.name})]},g.c)})})]})}var Vs,Qi,_m=Gr(()=>{Vs=Zi(sh());Yp();$p();eo();ip();Qi=Zi(ks())});function Pl(i){let t=(i&&i.worktop||"").toLowerCase(),e=Tl.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:Bs(i,"worktop")}}function Ph(i){let t=Pl(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Bx(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),a=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),y=g+a*2,_=s+a*2,T=Math.round(8*r);i.beginPath(),i.moveTo(f+T,c),i.arcTo(f+y,c,f+y,c+_,T),i.arcTo(f+y,c+_,f,c+_,T),i.arcTo(f,c+_,f,c,T),i.arcTo(f,c,f+y,c,T),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+a,c+a),c+=_+l}),i.restore()}function vm(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let a=document.createElement("canvas");a.width=s.naturalWidth,a.height=s.naturalHeight;let l=a.getContext("2d");l.drawImage(s,0,0),Bx(l,a.width,a.height,t),URL.revokeObjectURL(r),a.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(a){n(a)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var bm=Gr(()=>{eo()});function Lh({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>mh(R))),[s,a]=(0,no.useState)(-1);(0,no.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&a(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,no.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,me.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,f=Math.max(1,g.length),y=Math.max(i.ceiling,1),_=640,T=40,m=16,x=26,E=Math.min((_-T-12)/f,300/y),L=m+y*E+x,A=h=>T+h*E,P=h=>m+(y-h)*E,C=(g.units||[]).filter(h=>mh(h)).slice().sort((h,R)=>h.from-R.from);return(0,me.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,me.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,me.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,me.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>a(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",Ya(h)]},h)),(0,me.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,me.jsxs)("svg",{viewBox:"0 0 "+_+" "+L,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+Ya(u.wi),children:[(0,me.jsx)("line",{x1:A(0),y1:P(0),x2:A(f),y2:P(0),stroke:"#555",strokeWidth:1.5}),(0,me.jsx)("line",{className:"ward-elev-scale",x1:A(0)-6,y1:P(0),x2:A(0)-6,y2:P(y),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(y/500)+1},(h,R)=>R*500).map(h=>(0,me.jsxs)("g",{children:[(0,me.jsx)("line",{x1:A(0)-10,y1:P(h),x2:A(0)-6,y2:P(h),stroke:"#1f4f7a"}),(0,me.jsx)("text",{x:A(0)-12,y:P(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,me.jsx)("line",{x1:A(0),y1:P(y),x2:A(f),y2:P(y),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),C.map(h=>{let R=ds(h,i.ceiling),G=R.bottom,U=R.bottom+R.height,V=18,Z=h.from+V,S=h.from+h.width-V,X=G+V,et=U-V,K=gh(h,i.ceiling),Y=S-Z;return(0,me.jsxs)("g",{className:"ward-elev-bay","data-items":K.length,children:[(0,me.jsx)("rect",{x:A(h.from),y:P(U),width:h.width*E,height:R.height*E,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,me.jsx)("rect",{x:A(Z),y:P(et),width:Y*E,height:(et-X)*E,fill:"#fbf8f2"}),K.map(j=>{let J=Z+(j.x??0),lt=j.w!==void 0||j.x!==void 0?Math.min(S,J+(j.w??Y)):S,vt=X+j.z;if(j.kind==="shelf")return(0,me.jsx)("rect",{x:A(J),y:P(vt+18),width:(lt-J)*E,height:Math.max(1.5,18*E),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,me.jsxs)("g",{className:"ward-elev-rail",children:[(0,me.jsx)("line",{x1:A(J),y1:P(vt),x2:A(lt),y2:P(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,me.jsx)("circle",{cx:A(J),cy:P(vt),r:2.5,fill:"#5d6770"}),(0,me.jsx)("circle",{cx:A(lt),cy:P(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,jt=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(at,ut)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(J+6),y:P(vt+(ut+1)*jt-8),width:(lt-J-12)*E,height:(jt-8)*E,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,me.jsx)("rect",{x:A((J+lt)/2-40),y:P(vt+ut*jt+jt*.6),width:80*E,height:Math.max(1,12*E),fill:"#7e858c"})]},ut))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,jt=(j.h??Pt*192)/Pt;return(0,me.jsx)("g",{children:Array.from({length:Pt},(at,ut)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(J),y:P(vt+ut*jt+16),width:(lt-J)*E,height:Math.max(1.2,16*E),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((lt-J)/150)))},(zt,Yt)=>(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(J+16+Yt*150),y:P(vt+ut*jt+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]}),(0,me.jsx)("rect",{x:A(J+74+Yt*150),y:P(vt+ut*jt+80),width:50*E,height:64*E,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]})]},Yt))]},ut))},j.id)}if(j.kind==="basket")return(0,me.jsx)("rect",{x:A(J+10),y:P(vt+(j.h??160)),width:(lt-J-20)*E,height:(j.h??160)*E,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,me.jsxs)("g",{children:[(0,me.jsx)("rect",{x:A(J+6),y:P(vt+18),width:(lt-J-12)*E,height:18*E,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((lt-J)/70)))},(Pt,jt)=>(0,me.jsx)("rect",{x:A(J+24+jt*((lt-J-48)/Math.max(3,Math.min(8,Math.floor((lt-J)/70))))),y:P(vt+10),width:24*E,height:Math.min(520,vt-X-30)*E,fill:["#2e3948","#4d5259","#9e8f77"][jt%3]},jt))]},j.id);if(j.kind==="divider"){let Pt=Z+(j.x??Y/2);return(0,me.jsx)("rect",{x:A(Pt-9),y:P(vt+(j.h??960)),width:18*E,height:(j.h??960)*E,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),K.filter(j=>j.kind!=="divider").map(j=>(0,me.jsx)("text",{className:"ward-elev-h",x:A(S)-3,y:P(X+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(X+j.z)},"h"+j.id)),(0,me.jsx)("text",{x:A(h.from+h.width/2),y:P(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,me.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:C.map(h=>h.width+" mm: "+gh(h,i.ceiling).map(R=>Ep(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var no,me,Mm=Gr(()=>{no=Zi(sh());_p();eo();Cx();me=Zi(ks())});function kx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pg(){let i=oa("canvas");return i.style.display="block",i}function Ud(...i){let t="THREE."+i.shift();la?la("log",t,...i):console.log(t,...i)}function Lg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Lg(i);let t="THREE."+i.shift();if(la)la("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Lg(i);let t="THREE."+i.shift();if(la)la("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in Sm||(Sm[t]=!0,se(...i))}function Dg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Xo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Me(i,t,e){return Math.max(t,Math.min(e,i))}function Vx(i,t){return(i%t+t)%t}function Nh(i,t,e){return(1-e)*i+e*t}function Su(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Xx(){let i={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ne&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[uo]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Tm,fromXYZ:Em,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}function Ir(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}function Vh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Jh(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ms.fromArray(i,s);let l=r.x*Math.abs(ms.x)+r.y*Math.abs(ms.y)+r.z*Math.abs(ms.z),c=t.dot(ms),u=e.dot(ms),p=n.dot(ms);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function ly(i,t,e,n,r,s,a,l){let c;if(t.side===In?c=n.intersectTriangle(a,s,r,!0,l):c=n.intersectTriangle(r,s,a,t.side===cr,l),c===null)return null;Jl.copy(l),Jl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Jl);return u<e.near||u>e.far?null:{distance:u,point:Jl.clone(),object:i}}function Kl(i,t,e,n,r,s,a,l,c,u){i.getVertexAttribute("position",l,Gl),i.getVertexAttribute("position",c,Wl),i.getVertexAttribute("position",u,Xl);let p=ly(i,t,e,n,Gl,Wl,Xl,zm);if(p){let g=new nt;mo.getBarycoord(zm,Gl,Wl,Xl,g),r&&(i.getVertexAttribute("uv",l,ql),i.getVertexAttribute("uv",c,Yl),i.getVertexAttribute("uv",u,$l),p.uv=new fe().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),s&&(i.getVertexAttribute("uv1",l,ql),i.getVertexAttribute("uv1",c,Yl),i.getVertexAttribute("uv1",u,$l),p.uv1=new fe().addScaledVector(ql,g.x).addScaledVector(Yl,g.y).addScaledVector($l,g.z)),a&&(i.getVertexAttribute("normal",l,Om),i.getVertexAttribute("normal",c,Bm),i.getVertexAttribute("normal",u,km),p.normal=new nt().addScaledVector(Om,g.x).addScaledVector(Bm,g.y).addScaledVector(km,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new nt,materialIndex:0};mo.getNormal(Gl,Wl,Xl,f.normal),p.face=f,p.barycoord=g}return p}function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Wm(r))r.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Wm(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let r in n)t[r]=n[r]}return t}function Wm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Od(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}function ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Og(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function py(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function my(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let l=Og(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=py(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Xm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Ym(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function zd(i,t,e,n){let r=wy(n);switch(e){case Cd:return i*t;case Gc:return i*t/r.components*r.byteLength;case Wc:return i*t/r.components*r.byteLength;case es:return i*t*2/r.components*r.byteLength;case Xc:return i*t*2/r.components*r.byteLength;case Id:return i*t*3/r.components*r.byteLength;case Oi:return i*t*4/r.components*r.byteLength;case qc:return i*t*4/r.components*r.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case Qc:case tu:case eu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:case Vo:case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xu:case yu:case _u:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vu:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case Mu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wy(i){switch(i){case Jn:case Td:return{byteLength:1,components:1};case xa:case Ed:case Fi:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case Ui:case zc:case ai:return{byteLength:4,components:1};case Ad:case Rd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Qm,hd,jm,_s,tg,ma,cr,In,si,vs,ga,dd,fd,pd,eg,bs,ng,ig,rg,sg,ag,og,lg,cg,md,gd,ug,hg,dg,fg,pg,mg,gg,xg,yg,oc,lc,cc,sa,uc,hc,dc,fc,Bc,_g,vg,ur,xd,yd,_d,Uo,vd,bd,Md,Sd,Nr,ts,Fo,Oo,Ni,er,pc,en,kc,wd,Yn,bg,Ms,Jn,Td,Ed,xa,zc,Ui,ai,Fi,Hc,Vc,Ss,Ad,Rd,Cd,Id,Oi,nr,hr,Gc,Wc,es,Xc,qc,Bo,ko,zo,Ho,Yc,$c,Zc,Jc,Kc,Qc,jc,tu,eu,Vo,nu,iu,ru,su,au,ou,lu,cu,uu,hu,du,fu,pu,mu,gu,xu,yu,_u,vu,bu,Go,Mu,co,mc,rc,id,rd,sd,ad,Mg,Wo,Sg,Bi,Rn,uo,ho,Ne,sc,wg,Tg,Eg,Ag,Pd,Rg,Cg,Ld,Dd,Ig,Nd,pi,aa,zx,Sm,la,Ng,ir,Un,Dh,gc,Hd,fe,rr,Vd,nt,Uh,wm,Gd,he,Fh,Tm,Em,Se,Gs,xc,qx,ca,Yx,Bh,Bn,Wd,Ve,yc,ii,fo,_c,Oc,ke,Ws,Ai,$x,Zx,Wr,Ll,ei,Am,Rm,sr,po,Jx,Cm,Xs,Tr,Dl,io,Kx,Qx,Im,Pm,Lm,Dm,jx,qs,kh,zh,Hh,kn,Li,ty,ua,Ug,Ri,fs,ie,Fn,ys,Ci,Er,Gh,Ar,Ys,$s,Nm,Wh,Xh,qh,Yh,$h,Zh,mo,ar,Rr,Ii,Nl,Zs,Js,Ks,Xr,qr,ps,ro,Ul,Fl,ms,ey,fn,Ol,ny,Di,go,xo,Cn,iy,so,Kh,$r,ry,fi,Qh,Qs,ni,ao,ji,Bl,kl,or,jh,sy,ay,Pi,oy,Pr,Cr,td,zl,Hl,vc,bc,Um,gs,Vl,Fm,Gl,Wl,Xl,Om,Bm,km,ql,Yl,$l,ed,Zl,zm,Jl,on,yo,_o,js,Hm,Ql,Vm,cy,oo,lo,vo,xs,uy,jl,Zr,Gm,Mc,bo,Mo,Lr,So,wo,Jr,To,Fg,dy,fy,lr,Sc,Dr,Eo,Ao,wc,Tc,Kr,Ec,Ac,Rc,Cc,ri,Qr,Ic,Pc,Lc,Ro,jr,Dc,ac,Nc,Bg,ha,ea,Uc,Co,da,Io,nd,$m,Zm,Po,ec,nc,tr,Lo,Yr,Jm,Km,On,od,Do,No,ld,fa,na,ia,pa,Fc,Bd,gy,kd,xy,yy,_y,vy,by,My,Sy,ic,cd,Ye,GS,Xd,ud,qd=Gr(()=>{Qm=0,hd=1,jm=2,_s=1,tg=2,ma=3,cr=0,In=1,si=2,vs=0,ga=1,dd=2,fd=3,pd=4,eg=5,bs=100,ng=101,ig=102,rg=103,sg=104,ag=200,og=201,lg=202,cg=203,md=204,gd=205,ug=206,hg=207,dg=208,fg=209,pg=210,mg=211,gg=212,xg=213,yg=214,oc=0,lc=1,cc=2,sa=3,uc=4,hc=5,dc=6,fc=7,Bc=0,_g=1,vg=2,ur=0,xd=1,yd=2,_d=3,Uo=4,vd=5,bd=6,Md=7,Sd=300,Nr=301,ts=302,Fo=303,Oo=304,Ni=1e3,er=1001,pc=1002,en=1003,kc=1004,wd=1005,Yn=1006,bg=1007,Ms=1008,Jn=1009,Td=1010,Ed=1011,xa=1012,zc=1013,Ui=1014,ai=1015,Fi=1016,Hc=1017,Vc=1018,Ss=1020,Ad=35902,Rd=35899,Cd=1021,Id=1022,Oi=1023,nr=1026,hr=1027,Gc=1028,Wc=1029,es=1030,Xc=1031,qc=1033,Bo=33776,ko=33777,zo=33778,Ho=33779,Yc=35840,$c=35841,Zc=35842,Jc=35843,Kc=36196,Qc=37492,jc=37496,tu=37488,eu=37489,Vo=37490,nu=37491,iu=37808,ru=37809,su=37810,au=37811,ou=37812,lu=37813,cu=37814,uu=37815,hu=37816,du=37817,fu=37818,pu=37819,mu=37820,gu=37821,xu=36492,yu=36494,_u=36495,vu=36283,bu=36284,Go=36285,Mu=36286,co=2300,mc=2301,rc=2302,id=2303,rd=2400,sd=2401,ad=2402,Mg=3200,Wo=0,Sg=1,Bi="",Rn="srgb",uo="srgb-linear",ho="linear",Ne="srgb",sc=7680,wg=519,Tg=512,Eg=513,Ag=514,Pd=515,Rg=516,Cg=517,Ld=518,Dd=519,Ig=35044,Nd="300 es",pi=2e3,aa=2001;zx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zx.Float16Array=Float16Array);Sm={},la=null;Ng={[oc]:oc,[cc]:dc,[uc]:uc,[sa]:hc,[lc]:lc,[dc]:cc,[fc]:fc,[hc]:sa},ir=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=Math.PI/180,gc=180/Math.PI;Hd=class Hd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hd.prototype.isVector2=!0;fe=Hd,rr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,l){let c=n[r+0],u=n[r+1],p=n[r+2],g=n[r+3],f=s[a+0],y=s[a+1],_=s[a+2],T=s[a+3];if(g!==T||c!==f||u!==y||p!==_){let m=c*f+u*y+p*_+g*T;m<0&&(f=-f,y=-y,_=-_,T=-T,m=-m);let x=1-l;if(m<.9995){let E=Math.acos(m),L=Math.sin(E);x=Math.sin(x*E)/L,l=Math.sin(l*E)/L,c=c*x+f*l,u=u*x+y*l,p=p*x+_*l,g=g*x+T*l}else{c=c*x+f*l,u=u*x+y*l,p=p*x+_*l,g=g*x+T*l;let E=1/Math.sqrt(c*c+u*u+p*p+g*g);c*=E,u*=E,p*=E,g*=E}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,a){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],g=s[a],f=s[a+1],y=s[a+2],_=s[a+3];return t[e]=l*_+p*g+c*y-u*f,t[e+1]=c*_+p*f+u*g-l*y,t[e+2]=u*_+p*y+l*f-c*g,t[e+3]=p*_-l*g-c*f-u*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),g=l(s/2),f=c(n/2),y=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*p*g+u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g-f*y*_;break;case"YXZ":this._x=f*p*g+u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g+f*y*_;break;case"ZXY":this._x=f*p*g-u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g-f*y*_;break;case"ZYX":this._x=f*p*g-u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g+f*y*_;break;case"YZX":this._x=f*p*g+u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g-f*y*_;break;case"XZY":this._x=f*p*g-u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g+f*y*_;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],l=e[5],c=e[9],u=e[2],p=e[6],g=e[10],f=n+l+g;if(f>0){let y=.5/Math.sqrt(f+1);this._w=.25/y,this._x=(p-c)*y,this._y=(s-u)*y,this._z=(a-r)*y}else if(n>l&&n>g){let y=2*Math.sqrt(1+n-l-g);this._w=(p-c)/y,this._x=.25*y,this._y=(r+a)/y,this._z=(s+u)/y}else if(l>g){let y=2*Math.sqrt(1+l-n-g);this._w=(s-u)/y,this._x=(r+a)/y,this._y=.25*y,this._z=(c+p)/y}else{let y=2*Math.sqrt(1+g-n-l);this._w=(a-r)/y,this._x=(s+u)/y,this._y=(c+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+a*l+r*u-s*c,this._y=r*p+a*c+s*l-n*u,this._z=s*p+a*u+n*c-r*l,this._w=a*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vd=class Vd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,l=t.z,c=t.w,u=2*(a*r-l*n),p=2*(l*e-s*r),g=2*(s*n-a*e);return this.x=e+c*u+a*g-l*p,this.y=n+c*p+l*u-s*g,this.z=r+c*g+s*p-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uh.copy(this).projectOnVector(t),this.sub(Uh)}reflect(t){return this.sub(Uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vd.prototype.isVector3=!0;nt=Vd,Uh=new nt,wm=new rr,Gd=class Gd{constructor(t,e,n,r,s,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,l,c,u)}set(t,e,n,r,s,a,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=a,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],p=n[4],g=n[7],f=n[2],y=n[5],_=n[8],T=r[0],m=r[3],x=r[6],E=r[1],L=r[4],A=r[7],P=r[2],C=r[5],h=r[8];return s[0]=a*T+l*E+c*P,s[3]=a*m+l*L+c*C,s[6]=a*x+l*A+c*h,s[1]=u*T+p*E+g*P,s[4]=u*m+p*L+g*C,s[7]=u*x+p*A+g*h,s[2]=f*T+y*E+_*P,s[5]=f*m+y*L+_*C,s[8]=f*x+y*A+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*a*p-e*l*u-n*s*p+n*l*c+r*s*u-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=p*a-l*u,f=l*c-p*s,y=u*s-a*c,_=e*g+n*f+r*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=g*T,t[1]=(r*u-p*n)*T,t[2]=(l*n-r*a)*T,t[3]=f*T,t[4]=(p*e-r*c)*T,t[5]=(r*s-l*e)*T,t[6]=y*T,t[7]=(n*c-u*e)*T,t[8]=(a*e-n*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*a+u*l)+a+t,-r*u,r*c,-r*(-u*a+c*l)+l+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fh.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fh.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gd.prototype.isMatrix3=!0;he=Gd,Fh=new he,Tm=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se=Xx();xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=oa("canvas")),Gs.width=t.width,Gs.height=t.height;let r=Gs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ir(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ir(e[n]/255)*255):e[n]=Ir(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qx=0,ca=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=Xo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Oh(r[a].image)):s.push(Oh(r[a]))}else s=Oh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Yx=0,Bh=new nt,Bn=class i extends ir{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=er,r=er,s=Yn,a=Ms,l=Oi,c=Jn,u=i.DEFAULT_ANISOTROPY,p=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Xo(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case er:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case er:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Sd;Bn.DEFAULT_ANISOTROPY=1;Wd=class Wd{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],g=c[8],f=c[1],y=c[5],_=c[9],T=c[2],m=c[6],x=c[10];if(Math.abs(p-f)<.01&&Math.abs(g-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+T)<.1&&Math.abs(_+m)<.1&&Math.abs(u+y+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(u+1)/2,A=(y+1)/2,P=(x+1)/2,C=(p+f)/4,h=(g+T)/4,R=(_+m)/4;return L>A&&L>P?L<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(L),r=C/n,s=h/n):A>P?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=C/r,s=R/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=h/s,r=R/s),this.set(n,r,s,e),this}let E=Math.sqrt((m-_)*(m-_)+(g-T)*(g-T)+(f-p)*(f-p));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(g-T)/E,this.z=(f-p)/E,this.w=Math.acos((u+y+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wd.prototype.isVector4=!0;Ve=Wd,yc=class extends ir{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Bn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ca(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends yc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends Bn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},_c=class extends Bn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Oc=class Oc{constructor(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m)}set(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=l,x[13]=c,x[2]=u,x[6]=p,x[10]=g,x[14]=f,x[3]=y,x[7]=_,x[11]=T,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Ws.setFromMatrixColumn(t,0).length(),s=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let f=a*p,y=a*g,_=l*p,T=l*g;e[0]=c*p,e[4]=-c*g,e[8]=u,e[1]=y+_*u,e[5]=f-T*u,e[9]=-l*c,e[2]=T-f*u,e[6]=_+y*u,e[10]=a*c}else if(t.order==="YXZ"){let f=c*p,y=c*g,_=u*p,T=u*g;e[0]=f+T*l,e[4]=_*l-y,e[8]=a*u,e[1]=a*g,e[5]=a*p,e[9]=-l,e[2]=y*l-_,e[6]=T+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*p,y=c*g,_=u*p,T=u*g;e[0]=f-T*l,e[4]=-a*g,e[8]=_+y*l,e[1]=y+_*l,e[5]=a*p,e[9]=T-f*l,e[2]=-a*u,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*p,y=a*g,_=l*p,T=l*g;e[0]=c*p,e[4]=_*u-y,e[8]=f*u+T,e[1]=c*g,e[5]=T*u+f,e[9]=y*u-_,e[2]=-u,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,y=a*u,_=l*c,T=l*u;e[0]=c*p,e[4]=T-f*g,e[8]=_*g+y,e[1]=g,e[5]=a*p,e[9]=-l*p,e[2]=-u*p,e[6]=y*g+_,e[10]=f-T*g}else if(t.order==="XZY"){let f=a*c,y=a*u,_=l*c,T=l*u;e[0]=c*p,e[4]=-g,e[8]=u*p,e[1]=f*g+T,e[5]=a*p,e[9]=y*g-_,e[2]=_*g-y,e[6]=l*p,e[10]=T*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($x,t,Zx)}lookAt(t,e,n){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Wr.crossVectors(n,ei),Wr.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Wr.crossVectors(n,ei)),Wr.normalize(),Ll.crossVectors(ei,Wr),r[0]=Wr.x,r[4]=Ll.x,r[8]=ei.x,r[1]=Wr.y,r[5]=Ll.y,r[9]=ei.y,r[2]=Wr.z,r[6]=Ll.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],p=n[1],g=n[5],f=n[9],y=n[13],_=n[2],T=n[6],m=n[10],x=n[14],E=n[3],L=n[7],A=n[11],P=n[15],C=r[0],h=r[4],R=r[8],G=r[12],U=r[1],V=r[5],Z=r[9],S=r[13],X=r[2],et=r[6],K=r[10],Y=r[14],j=r[3],J=r[7],lt=r[11],vt=r[15];return s[0]=a*C+l*U+c*X+u*j,s[4]=a*h+l*V+c*et+u*J,s[8]=a*R+l*Z+c*K+u*lt,s[12]=a*G+l*S+c*Y+u*vt,s[1]=p*C+g*U+f*X+y*j,s[5]=p*h+g*V+f*et+y*J,s[9]=p*R+g*Z+f*K+y*lt,s[13]=p*G+g*S+f*Y+y*vt,s[2]=_*C+T*U+m*X+x*j,s[6]=_*h+T*V+m*et+x*J,s[10]=_*R+T*Z+m*K+x*lt,s[14]=_*G+T*S+m*Y+x*vt,s[3]=E*C+L*U+A*X+P*j,s[7]=E*h+L*V+A*et+P*J,s[11]=E*R+L*Z+A*K+P*lt,s[15]=E*G+L*S+A*Y+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],l=t[5],c=t[9],u=t[13],p=t[2],g=t[6],f=t[10],y=t[14],_=t[3],T=t[7],m=t[11],x=t[15],E=c*y-u*f,L=l*y-u*g,A=l*f-c*g,P=a*y-u*p,C=a*f-c*p,h=a*g-l*p;return e*(T*E-m*L+x*A)-n*(_*E-m*P+x*C)+r*(_*L-T*P+x*h)-s*(_*A-T*C+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(a*p-l*u)-n*(s*p-l*c)+r*(s*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=t[9],f=t[10],y=t[11],_=t[12],T=t[13],m=t[14],x=t[15],E=e*l-n*a,L=e*c-r*a,A=e*u-s*a,P=n*c-r*l,C=n*u-s*l,h=r*u-s*c,R=p*T-g*_,G=p*m-f*_,U=p*x-y*_,V=g*m-f*T,Z=g*x-y*T,S=f*x-y*m,X=E*S-L*Z+A*V+P*U-C*G+h*R;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/X;return t[0]=(l*S-c*Z+u*V)*et,t[1]=(r*Z-n*S-s*V)*et,t[2]=(T*h-m*C+x*P)*et,t[3]=(f*C-g*h-y*P)*et,t[4]=(c*U-a*S-u*G)*et,t[5]=(e*S-r*U+s*G)*et,t[6]=(m*A-_*h-x*L)*et,t[7]=(p*h-f*A+y*L)*et,t[8]=(a*Z-l*U+u*R)*et,t[9]=(n*U-e*Z-s*R)*et,t[10]=(_*C-T*A+x*E)*et,t[11]=(g*A-p*C-y*E)*et,t[12]=(l*G-a*V-c*R)*et,t[13]=(e*V-n*G+r*R)*et,t[14]=(T*L-_*P-m*E)*et,t[15]=(p*P-g*L+f*E)*et,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,l=t.y,c=t.z,u=s*a,p=s*l;return this.set(u*a+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*a,0,u*c-r*l,p*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,l=e._z,c=e._w,u=s+s,p=a+a,g=l+l,f=s*u,y=s*p,_=s*g,T=a*p,m=a*g,x=l*g,E=c*u,L=c*p,A=c*g,P=n.x,C=n.y,h=n.z;return r[0]=(1-(T+x))*P,r[1]=(y+A)*P,r[2]=(_-L)*P,r[3]=0,r[4]=(y-A)*C,r[5]=(1-(f+x))*C,r[6]=(m+E)*C,r[7]=0,r[8]=(_+L)*h,r[9]=(m-E)*h,r[10]=(1-(f+T))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(r[0],r[1],r[2]).length(),l=Ws.set(r[4],r[5],r[6]).length(),c=Ws.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ai.copy(this);let u=1/a,p=1/l,g=1/c;return Ai.elements[0]*=u,Ai.elements[1]*=u,Ai.elements[2]*=u,Ai.elements[4]*=p,Ai.elements[5]*=p,Ai.elements[6]*=p,Ai.elements[8]*=g,Ai.elements[9]*=g,Ai.elements[10]*=g,e.setFromRotationMatrix(Ai),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,a,l=pi,c=!1){let u=this.elements,p=2*s/(e-t),g=2*s/(n-r),f=(e+t)/(e-t),y=(n+r)/(n-r),_,T;if(c)_=s/(a-s),T=a*s/(a-s);else if(l===pi)_=-(a+s)/(a-s),T=-2*a*s/(a-s);else if(l===aa)_=-a/(a-s),T=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=y,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,a,l=pi,c=!1){let u=this.elements,p=2/(e-t),g=2/(n-r),f=-(e+t)/(e-t),y=-(n+r)/(n-r),_,T;if(c)_=1/(a-s),T=a/(a-s);else if(l===pi)_=-2/(a-s),T=-(a+s)/(a-s);else if(l===aa)_=-1/(a-s),T=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=y,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oc.prototype.isMatrix4=!0;ke=Oc,Ws=new nt,Ai=new ke,$x=new nt(0,0,0),Zx=new nt(1,1,1),Wr=new nt,Ll=new nt,ei=new nt,Am=new ke,Rm=new rr,sr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],l=r[8],c=r[1],u=r[5],p=r[9],g=r[2],f=r[6],y=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,y),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,y),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,y));break;case"XZY":this._z=Math.asin(-Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,y),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Am.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Am,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sr.DEFAULT_ORDER="XYZ";po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jx=0,Cm=new nt,Xs=new rr,Tr=new ke,Dl=new nt,io=new nt,Kx=new nt,Qx=new rr,Im=new nt(1,0,0),Pm=new nt(0,1,0),Lm=new nt(0,0,1),Dm={type:"added"},jx={type:"removed"},qs={type:"childadded",child:null},kh={type:"childremoved",child:null},zh=!0,Hh=!0,kn=class i extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new sr,n=new rr,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new he}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=zh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Im,t)}rotateY(t){return this.rotateOnAxis(Pm,t)}rotateZ(t){return this.rotateOnAxis(Lm,t)}translateOnAxis(t,e){return Cm.copy(t).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Im,t)}translateY(t){return this.translateOnAxis(Pm,t)}translateZ(t){return this.translateOnAxis(Lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dl.copy(t):Dl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(io,Dl,this.up):Tr.lookAt(Dl,io,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),Xs.setFromRotationMatrix(Tr),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dm),qs.child=t,this.dispatchEvent(qs),qs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jx),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dm),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,Kx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,Qx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),p=a(t.images),g=a(t.shapes),f=a(t.skeletons),y=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),y.length>0&&(n.animations=y),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=t}};kn.DEFAULT_UP=new nt(0,1,0);Li=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ty={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let m=e.getJointPose(T,n),x=this._getHandJoint(u,T);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let p=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=p.position.distanceTo(g.position),y=.02,_=.005;u.inputState.pinching&&f>y+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=y-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},fs={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Se.workingColorSpace){if(t=Vx(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Vh(a,s,t+1/3),this.g=Vh(a,s,t),this.b=Vh(a,s,t-1/3)}return Se.colorSpaceToWorking(this,r),this}setStyle(t,e=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=Ug[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Se.workingToColorSpace(Fn.copy(this),t),Math.round(Me(Fn.r*255,0,255))*65536+Math.round(Me(Fn.g*255,0,255))*256+Math.round(Me(Fn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,r=Fn.g,s=Fn.b,a=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+a)/2;if(l===a)c=0,u=0;else{let g=a-l;switch(u=p<=.5?g/(a+l):g/(2-a-l),a){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Rn){Se.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,r=Fn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(fs),Ri.s===0&&(Ri.h=fs.h),fs.s===0&&(fs.h=Ri.h);let n=Nh(Ri.h,fs.h,e),r=Nh(Ri.s,fs.s,e),s=Nh(Ri.l,fs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ie;ie.NAMES=Ug;ys=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sr,this.environmentIntensity=1,this.environmentRotation=new sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new nt,Er=new nt,Gh=new nt,Ar=new nt,Ys=new nt,$s=new nt,Nm=new nt,Wh=new nt,Xh=new nt,qh=new nt,Yh=new Ve,$h=new Ve,Zh=new Ve,mo=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ci.subVectors(t,e),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ci.subVectors(r,e),Er.subVectors(n,e),Gh.subVectors(t,e);let a=Ci.dot(Ci),l=Ci.dot(Er),c=Ci.dot(Gh),u=Er.dot(Er),p=Er.dot(Gh),g=a*u-l*l;if(g===0)return s.set(0,0,0),null;let f=1/g,y=(u*c-l*p)*f,_=(a*p-l*c)*f;return s.set(1-y-_,_,y)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getInterpolation(t,e,n,r,s,a,l,c){return this.getBarycoord(t,e,n,r,Ar)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ar.x),c.addScaledVector(a,Ar.y),c.addScaledVector(l,Ar.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Yh.setScalar(0),$h.setScalar(0),Zh.setScalar(0),Yh.fromBufferAttribute(t,e),$h.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Yh,s.x),a.addScaledVector($h,s.y),a.addScaledVector(Zh,s.z),a}static isFrontFacing(t,e,n,r){return Ci.subVectors(n,e),Er.subVectors(t,e),Ci.cross(Er).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Ci.cross(Er).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,l;Ys.subVectors(r,n),$s.subVectors(s,n),Wh.subVectors(t,n);let c=Ys.dot(Wh),u=$s.dot(Wh);if(c<=0&&u<=0)return e.copy(n);Xh.subVectors(t,r);let p=Ys.dot(Xh),g=$s.dot(Xh);if(p>=0&&g<=p)return e.copy(r);let f=c*g-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(Ys,a);qh.subVectors(t,s);let y=Ys.dot(qh),_=$s.dot(qh);if(_>=0&&y<=_)return e.copy(s);let T=y*u-c*_;if(T<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector($s,l);let m=p*_-y*g;if(m<=0&&g-p>=0&&y-_>=0)return Nm.subVectors(s,r),l=(g-p)/(g-p+(y-_)),e.copy(r).addScaledVector(Nm,l);let x=1/(m+T+f);return a=T*x,l=f*x,e.copy(n).addScaledVector(Ys,a).addScaledVector($s,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ar=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(s,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(t.matrixWorld),this.union(Nl)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ro),Ul.subVectors(this.max,ro),Zs.subVectors(t.a,ro),Js.subVectors(t.b,ro),Ks.subVectors(t.c,ro),!Jh(ey,Zs,Js,Ks,Ul)))return!1;Xr.subVectors(Js,Zs),qr.subVectors(Ks,Js),ps.subVectors(Zs,Ks);let e=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-ps.z,ps.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,ps.z,0,-ps.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-ps.y,ps.x,0];return Jh(e,Zs,Js,Ks,Ul)?(Fl.crossVectors(Xr,qr),e=[Fl.x,Fl.y,Fl.z],Jh(e,Zs,Js,Ks,Ul)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rr=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ii=new nt,Nl=new ar,Zs=new nt,Js=new nt,Ks=new nt,Xr=new nt,qr=new nt,ps=new nt,ro=new nt,Ul=new nt,Fl=new nt,ms=new nt,ey=[1,0,0,0,1,0,0,0,1];fn=new nt,Ol=new fe,ny=0,Di=class extends ir{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ny++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ig,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?Fd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wx(t,this.array)}},go=class extends Di{constructor(t,e,n){super(new Uint16Array(t),e,n)}},xo=class extends Di{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Cn=class extends Di{constructor(t,e,n){super(new Float32Array(t),e,n)}},iy=new ar,so=new nt,Kh=new nt,$r=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):iy.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(so,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(Kh)),this.expandByPoint(so.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ry=0,fi=new ke,Qh=new kn,Qs=new nt,ni=new ar,ao=new ar,ji=new nt,Bl=new nt,kl=new nt,or=class i extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kx(t)?xo:go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Qh.lookAt(t),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,ni.min),kl.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let l=e[s];ao.setFromBufferAttribute(l),this.morphTargetsRelative?(Bl.addVectors(ni.min,ao.min),kl.addVectors(ni.max,ao.max),ni.expandByPoint(Bl),ni.expandByPoint(kl)):(ni.expandByPoint(ao.min),ni.expandByPoint(ao.max))}ni.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)ji.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ji));if(e)for(let s=0,a=e.length;s<a;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)ji.fromBufferAttribute(l,u),c&&(Qs.fromBufferAttribute(t,u),ji.add(Qs)),r=Math.max(r,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Di(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let G=0;G<n.count;G++)l[G]=new nt,c[G]=new nt;let p=new nt,g=new nt,f=new nt,y=new fe,_=new fe,T=new fe,m=new nt,x=new nt;function E(G,U,V){u[G]=u[U]=u[V]=1,p.fromBufferAttribute(n,G),g.fromBufferAttribute(n,U),f.fromBufferAttribute(n,V),y.fromBufferAttribute(s,G),_.fromBufferAttribute(s,U),T.fromBufferAttribute(s,V),g.sub(p),f.sub(p),_.sub(y),T.sub(y);let Z=1/(_.x*T.y-T.x*_.y);isFinite(Z)&&(m.copy(g).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(Z),x.copy(f).multiplyScalar(_.x).addScaledVector(g,-T.x).multiplyScalar(Z),l[G].add(m),l[U].add(m),l[V].add(m),c[G].add(x),c[U].add(x),c[V].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let G=0,U=L.length;G<U;++G){let V=L[G],Z=V.start,S=V.count;for(let X=Z,et=Math.min(t.count,Z+S);X<et;X+=3)E(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let A=new nt,P=new nt,C=new nt,h=new nt;function R(G){C.fromBufferAttribute(r,G),h.copy(C);let U=l[G];A.copy(U),A.sub(C.multiplyScalar(C.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),P.crossVectors(h,U);let Z=P.dot(c[G])<0?-1:1;a.setXYZW(G,A.x,A.y,A.z,Z)}for(let G=0,U=n.count;G<U;++G)u[G]&&R(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,y=n.count;f<y;f++)n.setXYZ(f,0,0,0);let r=new nt,s=new nt,a=new nt,l=new nt,c=new nt,u=new nt,p=new nt,g=new nt;if(t)for(let f=0,y=t.count;f<y;f+=3){let _=t.getX(f+0),T=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,T),a.fromBufferAttribute(e,m),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,m),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,y=e.count;f<y;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,g=l.normalized,f=new u.constructor(c.length*p),y=0,_=0;for(let T=0,m=c.length;T<m;T++){l.isInterleavedBufferAttribute?y=c[T]*l.data.stride+l.offset:y=c[T]*p;for(let x=0;x<p;x++)f[_++]=u[y++]}return new Di(f,p,g)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,g=u.length;p<g;p++){let f=u[p],y=t(f,n);c.push(y)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let g=0,f=u.length;g<f;g++){let y=u[g];p.push(y.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],g=s[u];for(let f=0,y=g.length;f<y;f++)p.push(g[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,p=a.length;u<p;u++){let g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new nt,sy=new nt,ay=new he,Pi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=jh.subVectors(n,e).cross(sy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(jh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ay.getNormalMatrix(t),r=this.coplanarPoint(jh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},oy=0,Pr=class extends ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=ga,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sc,this.stencilZFail=sc,this.stencilZPass=sc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Cr=new nt,td=new nt,zl=new nt,Hl=new nt,vc=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cr.copy(this.origin).addScaledVector(this.direction,e),Cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){td.copy(t).add(e).multiplyScalar(.5),zl.copy(e).sub(t).normalize(),Hl.copy(this.origin).sub(td);let s=t.distanceTo(e)*.5,a=-this.direction.dot(zl),l=Hl.dot(this.direction),c=-Hl.dot(zl),u=Hl.lengthSq(),p=Math.abs(1-a*a),g,f,y,_;if(p>0)if(g=a*c-l,f=a*l-c,_=s*p,g>=0)if(f>=-_)if(f<=_){let T=1/p;g*=T,f*=T,y=g*(g+a*f+2*l)+f*(a*g+f+2*c)+u}else f=s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;else f=-s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;else f<=-_?(g=Math.max(0,-(-a*s+l)),f=g>0?-s:Math.min(Math.max(-s,-c),s),y=-g*g+f*(f+2*c)+u):f<=_?(g=0,f=Math.min(Math.max(-s,-c),s),y=f*(f+2*c)+u):(g=Math.max(0,-(a*s+l)),f=g>0?s:Math.min(Math.max(-s,-c),s),y=-g*g+f*(f+2*c)+u);else f=a>0?-s:s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(td).addScaledVector(zl,f),y}intersectSphere(t,e){if(t.radius<0)return null;Cr.subVectors(t.center,this.origin);let n=Cr.dot(this.direction),r=Cr.dot(Cr)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,l,c,u=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,a=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,a=(t.min.y-f.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(l=(t.min.z-f.z)*g,c=(t.max.z-f.z)*g):(l=(t.max.z-f.z)*g,c=(t.min.z-f.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Cr)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,g=t.x-a.x,f=t.y-a.y,y=t.z-a.z,_=e.x-a.x,T=e.y-a.y,m=e.z-a.z,x=n.x-a.x,E=n.y-a.y,L=n.z-a.z,A=Math.abs(c),P=Math.abs(u),C=Math.abs(p),h,R,G,U,V,Z,S,X,et,K,Y,j;if(A>=P&&A>=C?(G=c,Z=g,et=_,j=x,c>=0?(h=u,R=p,U=f,V=y,S=T,X=m,K=E,Y=L):(h=p,R=u,U=y,V=f,S=m,X=T,K=L,Y=E)):P>=C?(G=u,Z=f,et=T,j=E,u>=0?(h=p,R=c,U=y,V=g,S=m,X=_,K=L,Y=x):(h=c,R=p,U=g,V=y,S=_,X=m,K=x,Y=L)):(G=p,Z=y,et=m,j=L,p>=0?(h=c,R=u,U=g,V=f,S=_,X=T,K=x,Y=E):(h=u,R=c,U=f,V=g,S=T,X=_,K=E,Y=x)),G===0)return null;let J=h/G,lt=R/G,vt=1/G,Pt=U-J*Z,jt=V-lt*Z,at=S-J*et,ut=X-lt*et,zt=K-J*j,Yt=Y-lt*j,Dt=zt*ut-Yt*at,oe=Pt*Yt-jt*zt,Je=at*jt-ut*Pt;if(r){if(Dt<0||oe<0||Je<0)return null}else if((Dt<0||oe<0||Je<0)&&(Dt>0||oe>0||Je>0))return null;let _t=Dt+oe+Je;if(_t===0)return null;let Ie=vt*(Dt*Z+oe*et+Je*j);return(_t>0?Ie<0:Ie>0)?null:this.at(Ie/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bc=class extends Pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Um=new ke,gs=new vc,Vl=new $r,Fm=new nt,Gl=new nt,Wl=new nt,Xl=new nt,Om=new nt,Bm=new nt,km=new nt,ql=new fe,Yl=new fe,$l=new fe,ed=new Ve,Zl=new Ve,zm=new nt,Jl=new nt,on=class extends kn{constructor(t=new or,e=new bc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){Zl.setScalar(0);for(let u=0,p=a.length;u<p;u++){let g=c[u];g!==0&&(ed.fromBufferAttribute(a[u],e),l?Zl.addScaledVector(ed,g):Zl.addScaledVector(ed.sub(n),g))}n.add(Zl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),gs.copy(t.ray).recast(t.near),!(Vl.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Vl,Fm)===null||gs.origin.distanceToSquared(Fm)>(t.far-t.near)**2))&&(Um.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Um),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,f=s.groups,y=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],x=a[m.materialIndex],E=Math.max(m.start,y.start),L=Math.min(l.count,Math.min(m.start+m.count,y.start+y.count));for(let A=E,P=L;A<P;A+=3){let C=l.getX(A),h=l.getX(A+1),R=l.getX(A+2);r=Kl(this,x,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,y.start),T=Math.min(l.count,y.start+y.count);for(let m=_,x=T;m<x;m+=3){let E=l.getX(m),L=l.getX(m+1),A=l.getX(m+2);r=Kl(this,a,t,n,u,p,g,E,L,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],x=a[m.materialIndex],E=Math.max(m.start,y.start),L=Math.min(c.count,Math.min(m.start+m.count,y.start+y.count));for(let A=E,P=L;A<P;A+=3){let C=A,h=A+1,R=A+2;r=Kl(this,x,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,y.start),T=Math.min(c.count,y.start+y.count);for(let m=_,x=T;m<x;m+=3){let E=m,L=m+1,A=m+2;r=Kl(this,a,t,n,u,p,g,E,L,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};yo=class extends Bn{constructor(t=null,e=1,n=1,r,s,a,l,c,u=en,p=en,g,f){super(null,a,l,c,u,p,r,s,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_o=class extends Di{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new ke,Hm=new ke,Ql=[],Vm=new ar,cy=new ke,oo=new on,lo=new $r,vo=class extends on{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,cy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ar),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Vm.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Vm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),lo.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,js),Hm.multiplyMatrices(n,js),oo.matrixWorld=Hm,oo.raycast(t,Ql);for(let a=0,l=Ql.length;a<l;a++){let c=Ql[a];c.instanceId=s,c.object=this,e.push(c)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(r*this.count),r,this.count,Gc,ai));let s=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xs=new $r,uy=new fe(.5,.5),jl=new nt,Zr=class{constructor(t=new Pi,e=new Pi,n=new Pi,r=new Pi,s=new Pi,a=new Pi){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let r=this.planes,s=t.elements,a=s[0],l=s[1],c=s[2],u=s[3],p=s[4],g=s[5],f=s[6],y=s[7],_=s[8],T=s[9],m=s[10],x=s[11],E=s[12],L=s[13],A=s[14],P=s[15];if(r[0].setComponents(u-a,y-p,x-_,P-E).normalize(),r[1].setComponents(u+a,y+p,x+_,P+E).normalize(),r[2].setComponents(u+l,y+g,x+T,P+L).normalize(),r[3].setComponents(u-l,y-g,x-T,P-L).normalize(),n)r[4].setComponents(c,f,m,A).normalize(),r[5].setComponents(u-c,y-f,x-m,P-A).normalize();else if(r[4].setComponents(u-c,y-f,x-m,P-A).normalize(),e===pi)r[5].setComponents(u+c,y+f,x+m,P+A).normalize();else if(e===aa)r[5].setComponents(c,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=uy.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(jl.x=r.normal.x>0?t.max.x:t.min.x,jl.y=r.normal.y>0?t.max.y:t.min.y,jl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gm=new ke,Mc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Gm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Zr),n[r].setFromProjectionMatrix(Gm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Zr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},bo=class extends Bn{constructor(t=[],e=Nr,n,r,s,a,l,c,u,p){super(t,e,n,r,s,a,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends Bn{constructor(t,e,n,r,s,a,l,c,u){super(t,e,n,r,s,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends Bn{constructor(t,e,n=Ui,r,s,a,l=en,c=en,u,p=nr,g=1){if(p!==nr&&p!==hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,r,s,a,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ca(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},So=class extends Lr{constructor(t,e=Ui,n=Nr,r,s,a=en,l=en,c,u=nr){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,r,s,a,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jr=class i extends or{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],u=[],p=[],g=[],f=0,y=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(p,3)),this.setAttribute("uv",new Cn(g,2));function _(T,m,x,E,L,A,P,C,h,R,G){let U=A/h,V=P/R,Z=A/2,S=P/2,X=C/2,et=h+1,K=R+1,Y=0,j=0,J=new nt;for(let lt=0;lt<K;lt++){let vt=lt*V-S;for(let Pt=0;Pt<et;Pt++){let jt=Pt*U-Z;J[T]=jt*E,J[m]=vt*L,J[x]=X,u.push(J.x,J.y,J.z),J[T]=0,J[m]=0,J[x]=C>0?1:-1,p.push(J.x,J.y,J.z),g.push(Pt/h),g.push(1-lt/R),Y+=1}}for(let lt=0;lt<R;lt++)for(let vt=0;vt<h;vt++){let Pt=f+vt+et*lt,jt=f+vt+et*(lt+1),at=f+(vt+1)+et*(lt+1),ut=f+(vt+1)+et*lt;c.push(Pt,jt,ut),c.push(jt,at,ut),j+=6}l.addGroup(y,j,G),y+=j,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},To=class i extends or{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,g=t/l,f=e/c,y=[],_=[],T=[],m=[];for(let x=0;x<p;x++){let E=x*f-a;for(let L=0;L<u;L++){let A=L*g-s;_.push(A,-E,0),T.push(0,0,1),m.push(L/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let E=0;E<l;E++){let L=E+u*x,A=E+u*(x+1),P=E+1+u*(x+1),C=E+1+u*x;y.push(L,A,C),y.push(A,P,C)}this.setIndex(y),this.setAttribute("position",new Cn(_,3)),this.setAttribute("normal",new Cn(T,3)),this.setAttribute("uv",new Cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};Fg={clone:ws,merge:zn},dy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lr=class extends Pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dy,this.fragmentShader=fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=hy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new he().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sc=class extends lr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Dr=class extends Pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eo=class extends Dr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ao=class extends Pr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sr,this.combine=Bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wc=class extends Pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends Pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Kr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends Kr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,l=r[s],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case sd:s=t,l=2*e-n;break;case ad:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sd:a=t,c=2*n-e;break;case ad:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,y=this._weightNext,_=(n-e)/(r-e),T=_*_,m=T*_,x=-f*m+2*f*T-f*_,E=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*_+1,L=(-1-y)*m+(1.5+y)*T+.5*_,A=y*m-y*T;for(let P=0;P!==l;++P)s[P]=x*a[p+P]+E*a[u+P]+L*a[c+P]+A*a[g+P];return s}},Ac=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),g=1-p;for(let f=0;f!==l;++f)s[f]=a[u+f]*g+a[c+f]*p;return s}},Rc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Cc=class extends Kr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,g=this.outTangents;if(!p||!g){let _=(n-e)/(r-e),T=1-_;for(let m=0;m!==l;++m)s[m]=a[u+m]*T+a[c+m]*_;return s}let f=l*2,y=t-1;for(let _=0;_!==l;++_){let T=a[u+_],m=a[c+_],x=y*f+_*2,E=g[x],L=g[x+1],A=t*f+_*2,P=p[A],C=p[A+1],h=my(n,e,E,P,r);s[_]=Og(h,T,L,C,m)}return s}};ri=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),tc(t.settings)&&(n.settings={inTangents:ta(t.settings.inTangents,Array),outTangents:ta(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case id:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return id}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;tc(this.settings)&&(Xm(this.settings.inTangents,t),Xm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;tc(this.settings)&&(qm(this.settings.inTangents,t),qm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){ne("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&Hx(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ne("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rc,s=t.length-1,a=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,f=g-n,y=g+n;for(let _=0;_!==n;++_){let T=e[g+_];if(T!==e[f+_]||T!==e[y+_]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let g=l*n,f=a*n;for(let y=0;y!==n;++y)e[f+y]=e[g+y]}++a}}if(s>0){t[a]=t[s];for(let l=s*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,tc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=mc;Qr=class extends ri{constructor(t,e,n){super(t,e,n)}};Qr.prototype.ValueTypeName="bool";Qr.prototype.ValueBufferType=Array;Qr.prototype.DefaultInterpolation=co;Qr.prototype.InterpolantFactoryMethodLinear=void 0;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;Ic=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}};Ic.prototype.ValueTypeName="color";Pc=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}};Pc.prototype.ValueTypeName="number";Lc=class extends Kr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)rr.slerpFlat(s,0,a,u-l,a,u,c);return s}},Ro=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;jr=class extends ri{constructor(t,e,n){super(t,e,n)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=co;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;Dc=class extends ri{constructor(t,e,n,r){super(t,e,n,r)}};Dc.prototype.ValueTypeName="vector";ac={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ym(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ym(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Nc=class{constructor(t,e,n){let r=this,s=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,l),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,g){return u.push(p,g),this},this.removeHandler=function(p){let g=u.indexOf(p);return g!==-1&&u.splice(g,2),this},this.getHandler=function(p){for(let g=0,f=u.length;g<f;g+=2){let y=u[g],_=u[g+1];if(y.global&&(y.lastIndex=0),y.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bg=new Nc,ha=class{constructor(t){this.manager=t!==void 0?t:Bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";ea=new WeakMap,Uc=class extends ha{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=ac.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let g=ea.get(a);g===void 0&&(g=[],ea.set(a,g)),g.push({onLoad:e,onError:r})}return a}let l=oa("img");function c(){p(),e&&e(this);let g=ea.get(this)||[];for(let f=0;f<g.length;f++){let y=g[f];y.onLoad&&y.onLoad(this)}ea.delete(this),s.manager.itemEnd(t)}function u(g){p(),r&&r(g),ac.remove(`image:${t}`);let f=ea.get(this)||[];for(let y=0;y<f.length;y++){let _=f[y];_.onError&&_.onError(g)}ea.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),ac.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Co=class extends ha{constructor(t){super(t)}load(t,e,n,r){let s=new Bn,a=new Uc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},da=class extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Io=class extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nd=new ke,$m=new nt,Zm=new nt,Po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$m.setFromMatrixPosition(t.matrixWorld),e.position.copy($m),Zm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){nd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===aa||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(nd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ec=new nt,nc=new rr,tr=new nt,Lo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ec,nc,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,tr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ec,nc,tr),tr.x===1&&tr.y===1&&tr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,tr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Yr=new nt,Jm=new fe,Km=new fe,On=class extends Lo{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z)}getViewSize(t,e){return this.getViewBounds(t,Jm,Km),e.subVectors(Km,Jm)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dh*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/u,r*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},od=class extends Po{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Do=class extends da{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},No=class extends Lo{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ld=class extends Po{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fa=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new ld}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},na=-90,ia=1,pa=class extends kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(na,ia,t,e);r.layers=this.layers,this.add(r);let s=new On(na,ia,t,e);s.layers=this.layers,this.add(s);let a=new On(na,ia,t,e);a.layers=this.layers,this.add(a);let l=new On(na,ia,t,e);l.layers=this.layers,this.add(l);let c=new On(na,ia,t,e);c.layers=this.layers,this.add(c);let u=new On(na,ia,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,l,c]=e;for(let u of e)this.remove(u);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,u,p]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,f,y),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Fc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bd="\\[\\]\\.:\\/",gy=new RegExp("["+Bd+"]","g"),kd="[^"+Bd+"]",xy="[^"+Bd.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",kd),_y=/(WCOD+)?/.source.replace("WCOD",xy),vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kd),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kd),My=new RegExp("^"+yy+_y+vy+by+"$"),Sy=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],cd=class{constructor(t,e,n){let r=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gy,"")}static parseTrackName(t){let e=My.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Sy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(n)||ic.includes(e.objectIndex)||ic.includes(r)||ic.includes(s)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[r];if(a===void 0){let u=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=cd;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];GS=new Float32Array(1),Xd=class Xd{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Xd.prototype.isMatrix2=!0;ud=Xd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function a0(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ey(i){let t=new WeakMap;function e(c,u){let p=c.array,g=c.usage,f=p.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,p,g),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let g=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,g);else{f.sort(r);let y=0;for(let _=1;_<f.length;_++){let T=f[y],m=f[_];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++y,f[y]=m)}f.length=y+1;for(let _=0,T=f.length;_<T;_++){let m=f[_];i.bufferSubData(p,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:a,update:l}}function Au(i,t,e){return new $o(i,{minFilter:Ms,generateMipmaps:t,type:Fi,colorSpace:uo,depthBuffer:e})}function va(i,t,e){return new lr({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:In,blending:vs,depthTest:!1,depthWrite:!1})}function kg(i){return va(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zg(i){return va(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function lb(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ub(i,t,e,n,r,s){let a=new ie(0),l=r===!0?0:1,c,u,p=null,g=0,f=null,y=new WeakMap,_=null;function T(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Nr||h===ts||h===Fo||h===Oo)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=m(P):C=t.get(C)}return C}function m(P){let C=P.background,h=y.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},y.set(P,h));let R=P.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==R){let G=C.image;if(!(G&&(C.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;_===null&&(_=new Zd(i)),h.renderTarget=_.fromTexture(C,R,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function x(P){let C=!1,h=T(P);h===null?L(a,l):h&&h.isColor&&(L(h,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,C){let h=T(C);h&&h.isCubeTexture?(u===void 0&&(u=new on(new Jr(1,1,1),new lr({name:"BackgroundCubeMaterial",uniforms:ws(fr.backgroundCube.uniforms),vertexShader:fr.backgroundCube.vertexShader,fragmentShader:fr.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,G,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(o0),u.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,(p!==h||g!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new on(new To(2,2),new lr({name:"BackgroundMaterial",uniforms:ws(fr.background.uniforms),vertexShader:fr.background.vertexShader,fragmentShader:fr.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Se.getTransfer(h.colorSpace)!==Ne,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||g!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function L(P,C){P.getRGB(wu,Od(i)),e.buffers.color.setClear(wu.r,wu.g,wu.b,C,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),y=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(P,C=1){a.set(P),l=C,L(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,L(a,l)},render:x,addToRenderList:E,dispose:A}}function hb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function l(V,Z,S,X,et){let K=!1,Y=g(V,X,S,Z);s!==Y&&(s=Y,u(s.object)),K=y(V,X,S,et),K&&_(V,X,S,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,A(V,Z,S,X),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function g(V,Z,S,X){let et=X.wireframe===!0,K=n[Z.id];K===void 0&&(K={},n[Z.id]=K);let Y=V.isInstancedMesh===!0?V.id:0,j=K[Y];j===void 0&&(j={},K[Y]=j);let J=j[S.id];J===void 0&&(J={},j[S.id]=J);let lt=J[et];return lt===void 0&&(lt=f(c()),J[et]=lt),lt}function f(V){let Z=[],S=[],X=[];for(let et=0;et<e;et++)Z[et]=0,S[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:S,attributeDivisors:X,object:V,attributes:{},index:null}}function y(V,Z,S,X){let et=s.attributes,K=Z.attributes,Y=0,j=S.getAttributes();for(let J in j)if(j[J].location>=0){let vt=et[J],Pt=K[J];if(Pt===void 0&&(J==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),J==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function _(V,Z,S,X){let et={},K=Z.attributes,Y=0,j=S.getAttributes();for(let J in j)if(j[J].location>=0){let vt=K[J];vt===void 0&&(J==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),J==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),et[J]=Pt,Y++}s.attributes=et,s.attributesNum=Y,s.index=X}function T(){let V=s.newAttributes;for(let Z=0,S=V.length;Z<S;Z++)V[Z]=0}function m(V){x(V,0)}function x(V,Z){let S=s.newAttributes,X=s.enabledAttributes,et=s.attributeDivisors;S[V]=1,X[V]===0&&(i.enableVertexAttribArray(V),X[V]=1),et[V]!==Z&&(i.vertexAttribDivisor(V,Z),et[V]=Z)}function E(){let V=s.newAttributes,Z=s.enabledAttributes;for(let S=0,X=Z.length;S<X;S++)Z[S]!==V[S]&&(i.disableVertexAttribArray(S),Z[S]=0)}function L(V,Z,S,X,et,K,Y){Y===!0?i.vertexAttribIPointer(V,Z,S,et,K):i.vertexAttribPointer(V,Z,S,X,et,K)}function A(V,Z,S,X){T();let et=X.attributes,K=S.getAttributes(),Y=Z.defaultAttributeValues;for(let j in K){let J=K[j];if(J.location>=0){let lt=et[j];if(lt===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(lt=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(lt=V.instanceColor)),lt!==void 0){let vt=lt.normalized,Pt=lt.itemSize,jt=t.get(lt);if(jt===void 0)continue;let at=jt.buffer,ut=jt.type,zt=jt.bytesPerElement,Yt=ut===i.INT||ut===i.UNSIGNED_INT||lt.gpuType===zc;if(lt.isInterleavedBufferAttribute){let Dt=lt.data,oe=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Je=lt.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let _t=0;_t<J.locationSize;_t++)x(J.location+_t,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let _t=0;_t<J.locationSize;_t++)m(J.location+_t);i.bindBuffer(i.ARRAY_BUFFER,at);for(let _t=0;_t<J.locationSize;_t++)L(J.location+_t,Pt/J.locationSize,ut,vt,oe*zt,(Je+Pt/J.locationSize*_t)*zt,Yt)}else{if(lt.isInstancedBufferAttribute){for(let Dt=0;Dt<J.locationSize;Dt++)x(J.location+Dt,lt.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<J.locationSize;Dt++)m(J.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Dt=0;Dt<J.locationSize;Dt++)L(J.location+Dt,Pt/J.locationSize,ut,vt,Pt*zt,Pt/J.locationSize*Dt*zt,Yt)}}else if(Y!==void 0){let vt=Y[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(J.location,vt);break;case 3:i.vertexAttrib3fv(J.location,vt);break;case 4:i.vertexAttrib4fv(J.location,vt);break;default:i.vertexAttrib1fv(J.location,vt)}}}}E()}function P(){G();for(let V in n){let Z=n[V];for(let S in Z){let X=Z[S];for(let et in X){let K=X[et];for(let Y in K)p(K[Y].object),delete K[Y];delete X[et]}}delete n[V]}}function C(V){if(n[V.id]===void 0)return;let Z=n[V.id];for(let S in Z){let X=Z[S];for(let et in X){let K=X[et];for(let Y in K)p(K[Y].object),delete K[Y];delete X[et]}}delete n[V.id]}function h(V){for(let Z in n){let S=n[Z];for(let X in S){let et=S[X];if(et[V.id]===void 0)continue;let K=et[V.id];for(let Y in K)p(K[Y].object),delete K[Y];delete et[V.id]}}}function R(V){for(let Z in n){let S=n[Z],X=V.isInstancedMesh===!0?V.id:0,et=S[X];if(et!==void 0){for(let K in et){let Y=et[K];for(let j in Y)p(Y[j].object),delete Y[j];delete et[K]}delete S[X],Object.keys(S).length===0&&delete n[Z]}}}function G(){U(),a=!0,s!==r&&(s=r,u(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:G,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:T,enableAttribute:m,disableUnusedAttributes:E}}function db(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let y=0;y<p;y++)f+=u[y];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function fb(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(h){return!(h!==Oi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Jn&&h!==ai&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(se("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:A,maxSamples:P,samples:C}}function pb(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Pi,l=new he,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let y=g.length!==0||f||n!==0||r;return r=f,n=g.length,y},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){e=p(g,f,0)},this.setState=function(g,f,y){let _=g.clippingPlanes,T=g.clipIntersection,m=g.clipShadows,x=i.get(g);if(!r||_===null||_.length===0||s&&!m)s?p(null):u();else{let E=s?0:n,L=E*4,A=x.clippingState||null;c.value=A,A=p(_,f,L,y);for(let P=0;P!==L;++P)A[P]=e[P];x.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,f,y,_){let T=g!==null?g.length:0,m=null;if(T!==0){if(m=c.value,_!==!0||m===null){let x=y+T*4,E=f.matrixWorldInverse;l.getNormalMatrix(E),(m===null||m.length<x)&&(m=new Float32Array(x));for(let L=0,A=y;L!==T;++L,A+=4)a.copy(g[L]).applyMatrix4(E,l),a.normal.toArray(m,A),m[A+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}function vb(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function bb(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function Mb(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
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
	`)}function Sb(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,y=!1){return f==null?null:y?a(f):s(f)}function s(f){if(f&&f.isTexture){let y=f.mapping;if(y===Fo||y===Oo)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new $o(_.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",u),l(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let y=f.mapping,_=y===Fo||y===Oo,T=y===Nr||y===ts;if(_||T){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new _a(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return _&&E&&E.height>0||T&&E&&c(E)?(n===null&&(n=new _a(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",p),m.texture):null}}}return f}function l(f,y){return y===Fo?f.mapping=Nr:y===Oo&&(f.mapping=ts),f}function c(f){let y=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&y++;return y===_}function u(f){let y=f.target;y.removeEventListener("dispose",u);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function p(f){let y=f.target;y.removeEventListener("dispose",p);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function wb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&mi("WebGLRenderer: "+n+" extension not supported."),r}}}function Tb(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete r[_.id],a.unregister(_);let T=s.get(_);T&&(t.remove(T),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function p(_){let T=_.attributes;for(let m in T)t.update(T[m],i.ARRAY_BUFFER)}function g(_){let T=_.index,m=_.attributes.position,x=0;if(m===void 0)return;let E=T!==null?T.count:m.count-1,L=m.count>=65535?xo:go,A=new L(Math.ceil(E/3)*6,1),P=A.array;if(T!==null){let h=T.array;x=T.version;for(let R=0,G=0;R<E;R+=3){let U=h[R+0],V=h[R+1],Z=h[R+2];P[G++]=U,P[G++]=V,P[G++]=V,P[G++]=Z,P[G++]=Z,P[G++]=U}}else{x=m.version;for(let h=0,R=0;h<E;h+=3){let G=h+0,U=h+1,V=h+2;P[R++]=G,P[R++]=U,P[R++]=U,P[R++]=V,P[R++]=V,P[R++]=G}}A.version=x;let C=s.get(_);C&&t.remove(C),s.set(_,A)}function f(_){let T=s.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&g(_)}else g(_);return s.get(_)}function y(){for(let _ in r){let T=r[_].deref();T!==void 0&&c(T)}}return{get:u,update:p,getWireframeAttribute:f,dispose:y}}function Eb(i,t,e){let n;function r(g){n=g}let s,a;function l(g){s=g.type,a=g.bytesPerElement}function c(g,f){i.drawElements(n,f,s,g*a),e.update(f,n,1)}function u(g,f,y){y!==0&&(i.drawElementsInstanced(n,f,s,g*a,y),e.update(f,n,y))}function p(g,f,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,g,0,y);let T=0;for(let m=0;m<y;m++)T+=f[m];e.update(T,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function Ab(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Rb(i,t,e){let n=new WeakMap,r=new Ve;function s(a,l,c){let u=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==g){let G=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),T===!0&&(L=3);let A=l.attributes.position.count*L,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*P*4*g),h=new fo(C,A,P,g);h.type=ai,h.needsUpdate=!0;let R=L*4;for(let U=0;U<g;U++){let V=m[U],Z=x[U],S=E[U],X=A*P*4*U;for(let et=0;et<V.count;et++){let K=et*R;y===!0&&(r.fromBufferAttribute(V,et),C[X+K+0]=r.x,C[X+K+1]=r.y,C[X+K+2]=r.z,C[X+K+3]=0),_===!0&&(r.fromBufferAttribute(Z,et),C[X+K+4]=r.x,C[X+K+5]=r.y,C[X+K+6]=r.z,C[X+K+7]=0),T===!0&&(r.fromBufferAttribute(S,et),C[X+K+8]=r.x,C[X+K+9]=r.y,C[X+K+10]=r.z,C[X+K+11]=S.itemSize===4?r.w:1)}}f={count:g,texture:h,size:new fe(A,P)},n.set(l,f),l.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let y=0;for(let T=0;T<u.length;T++)y+=u[T];let _=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Cb(i,t,e,n,r){let s=new WeakMap;function a(u){let p=r.render.frame,g=u.geometry,f=t.get(u,g);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let y=u.skeleton;s.get(y)!==p&&(y.update(),s.set(y,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:l}}function Pb(i,t,e,n,r,s){let a=new ii(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new or;p.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let g=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new on(p,g),y=new No(-1,1,1,-1,0,1),_=null,T=null,m=!1,x,E=null,L=[],A=!1,P=performance.now();this.setSize=function(C,h){a.setSize(C,h),l!==null&&l.setSize(C,h),c!==null&&c.setSize(C,h);for(let R=0;R<L.length;R++){let G=L[R];G.setSize&&G.setSize(C,h)}},this.setEffects=function(C){L=C,A=L.length>0&&L[0].isRenderPass===!0;let h=a.width,R=a.height;L.length>0&&l===null&&(l=new ii(h,R,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new ii(h,R,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&L.some(U=>U.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&u===null&&(u=new Lr(h,R),s===!0&&(u.format=hr,u.type=Ss)),a.dispose(),a.depthTexture=G?u:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let U=0;U<L.length;U++){let V=L[U];V.setSize&&V.setSize(h,R),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(C,h){if(m||C.toneMapping===ur&&L.length===0)return!1;if(E=h,h!==null){let R=h.width,G=h.height;(a.width!==R||a.height!==G)&&this.setSize(R,G)}return A===!1&&C.setRenderTarget(a),x=C.toneMapping,C.toneMapping=ur,!0},this.hasRenderPass=function(){return A},this.end=function(C){C.toneMapping=x,m=!0;let h=performance.now(),R=(h-P)/1e3;P=h;let G=a,U=l;for(let V=0;V<L.length;V++){let Z=L[V];Z.enabled!==!1&&(Z.render(C,U,G,R),Z.needsSwap!==!1&&(G=U,U=U===l?c:l))}if(_!==C.outputColorSpace||T!==C.toneMapping){_=C.outputColorSpace,T=C.toneMapping,g.defines={},Se.getTransfer(_)===Ne&&(g.defines.SRGB_TRANSFER="");let V=Ib[T];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=G.texture,C.setRenderTarget(E),C.render(f,y),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),g.dispose()}}function ba(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Gg[r];if(s===void 0&&(s=new Float32Array(r),Gg[r]=s),t!==0){n.toArray(s,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(s,l)}return s}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cu(i,t){let e=Wg[t];e===void 0&&(e=new Int32Array(t),Wg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function Ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function Fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Yg.set(n),i.uniformMatrix2fv(this.addr,!1,Yg),xn(e,n)}}function Ob(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;qg.set(n),i.uniformMatrix3fv(this.addr,!1,qg),xn(e,n)}}function Bb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Xg.set(n),i.uniformMatrix4fv(this.addr,!1,Xg),xn(e,n)}}function kb(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Gb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function Xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function Iu(i){return i.version===0&&(i.compareFunction=Dd,i.needsUpdate=!0),i}function Yb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Iu(h0):s=u0,e.setTexture2D(t||s,r)}function $b(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||p0,r)}function Zb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Iu(d0):s=m0,e.setTextureCube(t||s,r)}function Jb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||f0,r)}function Kb(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Ub;case 35674:return Fb;case 35675:return Ob;case 35676:return Bb;case 5124:case 35670:return kb;case 35667:case 35671:return zb;case 35668:case 35672:return Hb;case 35669:case 35673:return Vb;case 5125:return Gb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Zb;case 36289:case 36303:case 36311:case 36292:return Jb}}function Qb(i,t){i.uniform1fv(this.addr,t)}function jb(i,t){let e=ba(t,this.size,2);i.uniform2fv(this.addr,e)}function tM(i,t){let e=ba(t,this.size,3);i.uniform3fv(this.addr,e)}function eM(i,t){let e=ba(t,this.size,4);i.uniform4fv(this.addr,e)}function nM(i,t){let e=ba(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iM(i,t){let e=ba(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rM(i,t){let e=ba(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sM(i,t){i.uniform1iv(this.addr,t)}function aM(i,t){i.uniform2iv(this.addr,t)}function oM(i,t){i.uniform3iv(this.addr,t)}function lM(i,t){i.uniform4iv(this.addr,t)}function cM(i,t){i.uniform1uiv(this.addr,t)}function uM(i,t){i.uniform2uiv(this.addr,t)}function hM(i,t){i.uniform3uiv(this.addr,t)}function dM(i,t){i.uniform4uiv(this.addr,t)}function fM(i,t,e){let n=this.cache,r=t.length,s=Cu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Iu(h0):a=u0;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,s[l])}function pM(i,t,e){let n=this.cache,r=t.length,s=Cu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||p0,s[a])}function mM(i,t,e){let n=this.cache,r=t.length,s=Cu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Iu(d0):a=m0;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,s[l])}function gM(i,t,e){let n=this.cache,r=t.length,s=Cu(e,r);gn(n,s)||(i.uniform1iv(this.addr,s),xn(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||f0,s[a])}function xM(i){switch(i){case 5126:return Qb;case 35664:return jb;case 35665:return tM;case 35666:return eM;case 35674:return nM;case 35675:return iM;case 35676:return rM;case 5124:case 35670:return sM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return uM;case 36295:return hM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function $g(i,t){i.seq.push(t),i.map[t.id]=t}function yM(i,t,e){let n=i.name,r=n.length;for(Yd.lastIndex=0;;){let s=Yd.exec(n),a=Yd.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===r){$g(e,u===void 0?new Jd(l,i,t):new Kd(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Qd(l),$g(e,g)),e=g}}}function Zg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function bM(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function MM(i){Se._getMatrix(Jg,Se.workingColorSpace,i);let t=`mat3( ${Jg.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+bM(i.getShaderSource(t),l)}else return s}function SM(i,t){let e=MM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function TM(i,t){let e=wM[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function EM(){Se.getLuminanceCoefficients(Tu);let i=Tu.x.toFixed(4),t=Tu.y.toFixed(4),e=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function RM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function CM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Yo(i){return i!==""}function Qg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function jd(i){return i.replace(IM,PM)}function PM(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jd(e)}function t0(i){return i.replace(LM,DM)}function DM(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function e0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function UM(i){return NM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function OM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function kM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":BM[i.combine]||"ENVMAP_BLENDING_NONE"}function zM(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,l=e.fragmentShader,c=UM(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=OM(e),g=kM(e),f=AM(e),y=RM(s),_=r.createProgram(),T,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Yo).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Yo).join(`
`),m.length>0&&(m+=`
`)):(T=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),m=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ur?"#define TONE_MAPPING":"",e.toneMapping!==ur?ye.tonemapping_pars_fragment:"",e.toneMapping!==ur?TM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,SM("linearToOutputTexel",e.outputColorSpace),EM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),a=jd(a),a=Qg(a,e),a=jg(a,e),l=jd(l),l=Qg(l,e),l=jg(l,e),a=t0(a),l=t0(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=x+T+a,L=x+m+l,A=Zg(r,r.VERTEX_SHADER,E),P=Zg(r,r.FRAGMENT_SHADER,L);r.attachShader(_,A),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",Z=r.getShaderInfoLog(A)||"",S=r.getShaderInfoLog(P)||"",X=V.trim(),et=Z.trim(),K=S.trim(),Y=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,P);else{let J=Kg(r,A,"vertex"),lt=Kg(r,P,"fragment");ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+J+`
`+lt)}else X!==""?se("WebGLProgram: Program Info Log:",X):(et===""||K==="")&&(j=!1);j&&(U.diagnostics={runnable:Y,programLog:X,vertexShader:{log:et,prefix:T},fragmentShader:{log:K,prefix:m}})}r.deleteShader(A),r.deleteShader(P),h=new ya(r,_),R=CM(r,_)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(_,_M)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=P,this}function VM(i){return i===es||i===Vo||i===Go}function GM(i,t,e,n,r,s){let a=new po,l=new tf,c=new Set,u=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,R,G,U,V,Z){let S=U.fog,X=V.geometry,et=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,K=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Y=t.get(h.envMap||et,K),j=f[h.type],J=n.precision;h.precision!==null&&(J=n.getMaxPrecision(h.precision),J!==h.precision&&se("WebGLProgram.getParameters:",h.precision,"not supported, using",J,"instead."));let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=lt!==void 0?lt.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let jt,at,ut,zt;if(j){let It=fr[j];jt=It.vertexShader,at=It.fragmentShader}else{jt=h.vertexShader,at=h.fragmentShader;let It=l.getVertexShaderStage(h),ae=l.getFragmentShaderStage(h);l.update(h,It,ae),ut=It.id,zt=ae.id}let Yt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),oe=V.isInstancedMesh===!0,Je=V.isBatchedMesh===!0,_t=!!h.map,Ie=!!h.matcap,ge=!!Y,de=ge&&Y.isPMREMTexture===!0,ln=!!h.aoMap,Ge=!!h.lightMap,bn=!!h.bumpMap&&h.wireframe===!1,Oe=!!h.normalMap,Kn=!!h.displacementMap,un=!!h.emissiveMap,Hn=!!h.metalnessMap,Vn=!!h.roughnessMap,Mn=h.anisotropy>0,k=h.clearcoat>0,Sn=h.diffuseRoughness>0,Re=h.dispersion>0,Pe=h.retroreflectivity>0,Et=h.iridescence>0,Ke=h.sheen>0,Jt=h.transmission>0,re=Mn&&!!h.anisotropyMap,I=k&&!!h.clearcoatMap,v=k&&!!h.clearcoatNormalMap,W=k&&!!h.clearcoatRoughnessMap,ct=Sn&&!!h.diffuseRoughnessMap,ht=Et&&!!h.iridescenceMap,Mt=Et&&!!h.iridescenceThicknessMap,At=Ke&&!!h.sheenColorMap,st=Ke&&!!h.sheenRoughnessMap,ot=!!h.specularMap,Tt=!!h.specularColorMap,Nt=!!h.specularIntensityMap,N=Jt&&!!h.transmissionMap,rt=Jt&&!!h.thicknessMap,ft=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Lt=!!h.alphaHash,Ot=!!h.extensions,gt=ur;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let te=de?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Vt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:jt,fragmentShader:at,defines:h.defines,customVertexShaderID:ut,customFragmentShaderID:zt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:J,batching:Je,batchingColor:Je&&V._colorsTexture!==null,instancing:oe,instancingColor:oe&&V.instanceColor!==null,instancingMorph:oe&&V.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:Ie,envMap:ge,envMapMode:ge&&Y.mapping,envMapPMREM:de,envMapMaxLod:de?te.length-1:null,envMapSize:de?te[0].width:null,aoMap:ln,lightMap:Ge,bumpMap:bn,normalMap:Oe,displacementMap:Kn,emissiveMap:un,normalMapObjectSpace:Oe&&h.normalMapType===Sg,normalMapTangentSpace:Oe&&h.normalMapType===Wo,packedNormalMap:Oe&&h.normalMapType===Wo&&VM(h.normalMap.format),metalnessMap:Hn,roughnessMap:Vn,anisotropy:Mn,anisotropyMap:re,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:Sn,diffuseRoughnessMap:ct,dispersion:Re,retroreflection:Pe,iridescence:Et,iridescenceMap:ht,iridescenceThicknessMap:Mt,sheen:Ke,sheenColorMap:At,sheenRoughnessMap:st,specularMap:ot,specularColorMap:Tt,specularIntensityMap:Nt,transmission:Jt,transmissionMap:N,thicknessMap:rt,gradientMap:ft,opaque:h.transparent===!1&&h.blending===ga&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Lt,combine:h.combine,mapUv:_t&&y(h.map.channel),aoMapUv:ln&&y(h.aoMap.channel),lightMapUv:Ge&&y(h.lightMap.channel),bumpMapUv:bn&&y(h.bumpMap.channel),normalMapUv:Oe&&y(h.normalMap.channel),displacementMapUv:Kn&&y(h.displacementMap.channel),emissiveMapUv:un&&y(h.emissiveMap.channel),metalnessMapUv:Hn&&y(h.metalnessMap.channel),roughnessMapUv:Vn&&y(h.roughnessMap.channel),anisotropyMapUv:re&&y(h.anisotropyMap.channel),clearcoatMapUv:I&&y(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&y(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&y(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&y(h.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&y(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&y(h.iridescenceThicknessMap.channel),sheenColorMapUv:At&&y(h.sheenColorMap.channel),sheenRoughnessMapUv:st&&y(h.sheenRoughnessMap.channel),specularMapUv:ot&&y(h.specularMap.channel),specularColorMapUv:Tt&&y(h.specularColorMap.channel),specularIntensityMapUv:Nt&&y(h.specularIntensityMap.channel),transmissionMapUv:N&&y(h.transmissionMap.channel),thicknessMapUv:rt&&y(h.thicknessMap.channel),alphaMapUv:St&&y(h.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Oe||Mn),vertexNormals:!!X.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(_t||St),fog:!!S,useFog:h.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||X.attributes.normal===void 0&&Oe===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(It=>It.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Se.getTransfer(h.map.colorSpace)===Ne,decodeVideoTextureEmissive:un&&h.emissiveMap.isVideoTexture===!0&&Se.getTransfer(h.emissiveMap.colorSpace)===Ne,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===si,flipSided:h.side===In,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Ot&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&h.extensions.multiDraw===!0||Je)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function T(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let G in h.defines)R.push(G),R.push(h.defines[G]);return h.isRawShaderMaterial===!1&&(m(R,h),x(R,h)),R.push(h.customProgramCacheKey),R.join()}function m(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function x(h,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function E(h){let R=f[h.type],G;if(R){let U=fr[R];G=Fg.clone(U.uniforms)}else G=h.uniforms;return G}function L(h,R){let G=p.get(R);return G!==void 0?++G.usedTimes:(G=new zM(i,R,h,r),u.push(G),p.set(R,G)),G}function A(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function P(h){l.remove(h)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:E,acquireProgram:L,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:C}}function WM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function XM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function i0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f){let y=0;return f.isInstancedMesh&&(y+=2),f.isSkinnedMesh&&(y+=1),y}function l(f,y,_,T,m,x){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:y,material:_,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:x},i[t]=E):(E.id=f.id,E.object=f,E.geometry=y,E.material=_,E.materialVariant=a(f),E.groupOrder=T,E.renderOrder=f.renderOrder,E.z=m,E.group=x),t++,E}function c(f,y,_,T,m,x,E){E.reversedDepth===!0&&(m=-m);let L=l(f,y,_,T,m,x);_.transmission>0?n.push(L):_.transparent===!0?r.push(L):e.push(L)}function u(f,y,_,T,m,x){let E=l(f,y,_,T,m,x);_.transmission>0?n.unshift(E):_.transparent===!0?r.unshift(E):e.unshift(E)}function p(f,y){e.length>1&&e.sort(f||XM),n.length>1&&n.sort(y||n0),r.length>1&&r.sort(y||n0)}function g(){for(let f=t,y=i.length;f<y;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:p}}function qM(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new i0,i.set(n,[a])):r>=s.length?(a=new i0,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function YM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ie};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function $M(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function JM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function KM(i){let t=new YM,e=$M(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new nt,s=new ke,a=new ke;function l(u){let p=0,g=0,f=0,y=0,_=0,T=0,m=0,x=0,E=0,L=0,A=0,P=0,C=0,h=0,R=0,G=0;u.sort(JM);for(let V=0,Z=u.length;V<Z;V++){let S=u[V],X=S.color,et=S.intensity,K=S.distance,Y=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===es?Y=S.shadow.map.texture:Y=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)p+=X.r*et,g+=X.g*et,f+=X.b*et;else if(S.isSunLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let J=S.shadow,lt=e.get(S);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=lt,n.sunShadowMap[_]=Y;let vt=J.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[T+Pt]=J.getMatrix(Pt),n.sunShadowCascade[T+Pt]=J._cascadeData[Pt];T+=vt,_++}n.sun[y]=j,y++}else if(S.isDirectionalLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let J=S.shadow,lt=e.get(S);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=S.shadow.matrix,P++}n.directional[m]=j,m++}else if(S.isSpotLight){let j=t.get(S);j.position.setFromMatrixPosition(S.matrixWorld),j.color.copy(X).multiplyScalar(et),j.distance=K,j.coneCos=Math.cos(S.angle),j.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),j.decay=S.decay,n.spot[E]=j;let J=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,J.updateMatrices(S),S.castShadow&&G++),n.spotLightMatrix[E]=J.matrix,S.castShadow){let lt=e.get(S);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,n.spotShadow[E]=lt,n.spotShadowMap[E]=Y,h++}E++}else if(S.isRectAreaLight){let j=t.get(S);j.color.copy(X).multiplyScalar(et),j.halfWidth.set(S.width*.5,0,0),j.halfHeight.set(0,S.height*.5,0),n.rectArea[L]=j,L++}else if(S.isPointLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),j.distance=S.distance,j.decay=S.decay,S.castShadow){let J=S.shadow,lt=e.get(S);lt.shadowIntensity=J.intensity,lt.shadowBias=J.bias,lt.shadowNormalBias=J.normalBias,lt.shadowRadius=J.radius,lt.shadowMapSize=J.mapSize,lt.shadowCameraNear=J.camera.near,lt.shadowCameraFar=J.camera.far,n.pointShadow[x]=lt,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=S.shadow.matrix,C++}n.point[x]=j,x++}else if(S.isHemisphereLight){let j=t.get(S);j.skyColor.copy(S.color).multiplyScalar(et),j.groundColor.copy(S.groundColor).multiplyScalar(et),n.hemi[A]=j,A++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;let U=n.hash;(U.sunLength!==y||U.directionalLength!==m||U.pointLength!==x||U.spotLength!==E||U.rectAreaLength!==L||U.hemiLength!==A||U.numSunShadows!==_||U.numDirectionalShadows!==P||U.numPointShadows!==C||U.numSpotShadows!==h||U.numSpotMaps!==R)&&(n.sun.length=y,n.directional.length=m,n.spot.length=E,n.rectArea.length=L,n.point.length=x,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,U.sunLength=y,U.directionalLength=m,U.pointLength=x,U.spotLength=E,U.rectAreaLength=L,U.hemiLength=A,U.numSunShadows=_,U.numDirectionalShadows=P,U.numPointShadows=C,U.numSpotShadows=h,U.numSpotMaps=R,n.version=ZM++)}function c(u,p){let g=0,f=0,y=0,_=0,T=0,m=0,x=p.matrixWorldInverse;for(let E=0,L=u.length;E<L;E++){let A=u[E];if(A.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(x),g++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(x),f++}else if(A.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(x),_++}else if(A.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),a.identity(),s.copy(A.matrixWorld),s.premultiply(x),a.extractRotation(s),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let P=n.point[y];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),y++}else if(A.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(x),m++}}}return{setup:l,setupView:c,state:n}}function r0(i){let t=new KM(i),e=[],n=[],r=[];function s(g){p.camera=g,e.length=0,n.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function QM(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),l;return a===void 0?(l=new r0(i),t.set(r,[l])):s>=a.length?(l=new r0(i),a.push(l)):l=a[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function iS(i,t,e){let n=new Zr,r=new fe,s=new fe,a=new Ve,l=new wc,c=new Tc,u={},p=e.maxTextureSize,g={[cr]:In,[In]:cr,[si]:si},f=new lr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:jM,fragmentShader:tS}),y=f.clone();y.defines.HORIZONTAL_PASS=1;let _=new or;_.setAttribute("position",new Di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new on(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let x=this.type;this.render=function(C,h,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===tg&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let G=i.getRenderTarget(),U=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(vs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let S=x!==this.type;S&&h.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(et=>et.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,et=C.length;X<et;X++){let K=C[X],Y=K.shadow;if(Y===void 0){se("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let j=Y.getFrameExtents();r.multiply(j),s.copy(Y.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,Y.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,Y.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=J,Y.map===null||S===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ma){if(K.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ii(r.x,r.y,{format:es,type:Fi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Lr(r.x,r.y,ai),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=nr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en}else K.isPointLight?(Y.map=new $o(r.x),Y.map.depthTexture=new So(r.x,Ui)):(Y.map=new ii(r.x,r.y),Y.map.depthTexture=new Lr(r.x,r.y,Ui)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=nr,this.type===_s?(Y.map.depthTexture.compareFunction=J?Ld:Pd,Y.map.depthTexture.minFilter=Yn,Y.map.depthTexture.magFilter=Yn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=en,Y.map.depthTexture.magFilter=en);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,R);let vt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:R.layers;for(let Pt=0;Pt<lt;Pt++){let jt=Y.getCamera(Pt);if(K.isPointLight){let at=Y.camera,ut=Y.matrix,zt=K.distance||at.far;zt!==at.far&&(at.far=zt,at.updateProjectionMatrix()),qo.setFromMatrixPosition(K.matrixWorld),at.position.copy(qo),$d.copy(at.position),$d.add(eS[Pt]),at.up.copy(nS[Pt]),at.lookAt($d),at.updateMatrixWorld(),ut.makeTranslation(-qo.x,-qo.y,-qo.z),s0.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(s0,at.coordinateSystem,at.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(Y.map),i.clear());let at=Y.getViewport(Pt);a.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),Z.viewport(a)}n=Y.getFrustum(Pt),A(h,R,jt,K,vt,this.type)}Y.isPointLightShadow!==!0&&this.type===ma&&E(Y,R),Y.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(G,U,V)};function E(C,h){let R=t.update(T);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,y.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,y.needsUpdate=!0),C.mapPass===null?C.mapPass=new ii(r.x,r.y,{format:es,type:Fi}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(h,null,R,f,T,null),y.uniforms.shadow_pass.value=C.mapPass.texture,y.uniforms.resolution.value.set(C.map.width,C.map.height),y.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(h,null,R,y,T,null)}function L(C,h,R,G){let U=null,V=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)U=V;else if(U=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let Z=U.uuid,S=h.uuid,X=u[Z];X===void 0&&(X={},u[Z]=X);let et=X[S];et===void 0&&(et=U.clone(),X[S]=et,h.addEventListener("dispose",P)),U=et}if(U.visible=h.visible,U.wireframe=h.wireframe,G===ma?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:g[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Z=i.properties.get(U);Z.light=R}return U}function A(C,h,R,G,U,V){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===ma)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let X=t.update(C),et=C.material;if(Array.isArray(et)){let K=X.groups;for(let Y=0,j=K.length;Y<j;Y++){let J=K[Y],lt=et[J.materialIndex];if(lt&&lt.visible){let vt=L(C,lt,G,V);C.onBeforeShadow(i,C,h,R,X,vt,J),i.renderBufferDirect(R,null,X,vt,C,J),C.onAfterShadow(i,C,h,R,X,vt,J)}}}else if(et.visible){let K=L(C,et,G,V);C.onBeforeShadow(i,C,h,R,X,K,null),i.renderBufferDirect(R,null,X,K,C,null),C.onAfterShadow(i,C,h,R,X,K,null)}}let S=C.children;for(let X=0,et=S.length;X<et;X++)A(S[X],h,R,G,U,V)}function P(C){C.target.removeEventListener("dispose",P);for(let R in u){let G=u[R],U=C.target.uuid;U in G&&(G[U].dispose(),delete G[U])}}}function rS(i,t){function e(){let N=!1,rt=new Ve,ft=null,St=new Ve(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,Ot,gt,te){te===!0&&(Ct*=gt,Lt*=gt,Ot*=gt),rt.set(Ct,Lt,Ot,gt),St.equals(rt)===!1&&(i.clearColor(Ct,Lt,Ot,gt),St.copy(rt))},reset:function(){N=!1,ft=null,St.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,ft=null,St=null,Ct=null;return{setReversed:function(Lt){if(rt!==Lt){let Ot=t.get("EXT_clip_control");Lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),rt=Lt;let gt=Ct;Ct=null,this.setClear(gt)}},getReversed:function(){return rt},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Lt){ft!==Lt&&!N&&(i.depthMask(Lt),ft=Lt)},setFunc:function(Lt){if(rt&&(Lt=Ng[Lt]),St!==Lt){switch(Lt){case oc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case sa:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,rt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,ft=null,St=null,Ct=null,rt=!1}}}function r(){let N=!1,rt=null,ft=null,St=null,Ct=null,Lt=null,Ot=null,gt=null,te=null;return{setTest:function(Vt){N||(Vt?Dt(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!N&&(i.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,It,ae){(ft!==Vt||St!==It||Ct!==ae)&&(i.stencilFunc(Vt,It,ae),ft=Vt,St=It,Ct=ae)},setOp:function(Vt,It,ae){(Lt!==Vt||Ot!==It||gt!==ae)&&(i.stencilOp(Vt,It,ae),Lt=Vt,Ot=It,gt=ae)},setLocked:function(Vt){N=Vt},setClear:function(Vt){te!==Vt&&(i.clearStencil(Vt),te=Vt)},reset:function(){N=!1,rt=null,ft=null,St=null,Ct=null,Lt=null,Ot=null,gt=null,te=null}}}let s=new e,a=new n,l=new r,c={},u=new WeakMap,p={},g={},f={},y=new WeakMap,_=[],T=null,m=!1,x=null,E=null,L=null,A=null,P=null,C=null,h=null,R=new ie(0,0,0),G=0,U=!1,V=null,Z=null,S=null,X=null,et=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,j=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),Y=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Y=j>=2);let lt=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),at=new Ve().fromArray(Pt),ut=new Ve().fromArray(jt);function zt(N,rt,ft,St){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ft;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(rt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Yt={};Yt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),a.setFunc(sa),Oe(!1),Kn(hd),Dt(i.CULL_FACE),Ge(vs);function Dt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function oe(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function Je(N,rt){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===rt&&f[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),f[i.DRAW_FRAMEBUFFER]=rt,f[i.READ_FRAMEBUFFER]=rt,!0):f[N]===rt?!1:(i.bindFramebuffer(N,rt),f[N]=rt,!0)}function _t(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Ie(N,rt){let ft=_,St=!1;if(N){ft=y.get(rt),ft===void 0&&(ft=[],y.set(rt,ft));let Ct=N.textures;if(ft.length!==Ct.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ot=Ct.length;Lt<Ot;Lt++)ft[Lt]=i.COLOR_ATTACHMENT0+Lt;ft.length=Ct.length,St=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,St=!0);St&&i.drawBuffers(ft)}function ge(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let de={[bs]:i.FUNC_ADD,[ng]:i.FUNC_SUBTRACT,[ig]:i.FUNC_REVERSE_SUBTRACT};de[rg]=i.MIN,de[sg]=i.MAX;let ln={[ag]:i.ZERO,[og]:i.ONE,[lg]:i.SRC_COLOR,[md]:i.SRC_ALPHA,[pg]:i.SRC_ALPHA_SATURATE,[dg]:i.DST_COLOR,[ug]:i.DST_ALPHA,[cg]:i.ONE_MINUS_SRC_COLOR,[gd]:i.ONE_MINUS_SRC_ALPHA,[fg]:i.ONE_MINUS_DST_COLOR,[hg]:i.ONE_MINUS_DST_ALPHA,[mg]:i.CONSTANT_COLOR,[gg]:i.ONE_MINUS_CONSTANT_COLOR,[xg]:i.CONSTANT_ALPHA,[yg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,rt,ft,St,Ct,Lt,Ot,gt,te,Vt){if(N===vs){m===!0&&(oe(i.BLEND),m=!1);return}if(m===!1&&(Dt(i.BLEND),m=!0),N!==eg){if(N!==x||Vt!==U){if((E!==bs||P!==bs)&&(i.blendEquation(i.FUNC_ADD),E=bs,P=bs),Vt)switch(N){case ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dd:i.blendFunc(i.ONE,i.ONE);break;case fd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fd:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}L=null,A=null,C=null,h=null,R.set(0,0,0),G=0,x=N,U=Vt}return}Ct=Ct||rt,Lt=Lt||ft,Ot=Ot||St,(rt!==E||Ct!==P)&&(i.blendEquationSeparate(de[rt],de[Ct]),E=rt,P=Ct),(ft!==L||St!==A||Lt!==C||Ot!==h)&&(i.blendFuncSeparate(ln[ft],ln[St],ln[Lt],ln[Ot]),L=ft,A=St,C=Lt,h=Ot),(gt.equals(R)===!1||te!==G)&&(i.blendColor(gt.r,gt.g,gt.b,te),R.copy(gt),G=te),x=N,U=!1}function bn(N,rt){N.side===si?oe(i.CULL_FACE):Dt(i.CULL_FACE);let ft=N.side===In;rt&&(ft=!ft),Oe(ft),N.blending===ga&&N.transparent===!1?Ge(vs):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;l.setTest(St),St&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Hn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(N){V!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),V=N)}function Kn(N){N!==Qm?(Dt(i.CULL_FACE),N!==Z&&(N===hd?i.cullFace(i.BACK):N===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),Z=N}function un(N){N!==S&&(Y&&i.lineWidth(N),S=N)}function Hn(N,rt,ft){N?(Dt(i.POLYGON_OFFSET_FILL),(X!==rt||et!==ft)&&(X=rt,et=ft,a.getReversed()&&(rt=-rt,ft=-ft),i.polygonOffset(rt,ft))):oe(i.POLYGON_OFFSET_FILL)}function Vn(N){N?Dt(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Mn(N){N===void 0&&(N=i.TEXTURE0+K-1),lt!==N&&(i.activeTexture(N),lt=N)}function k(N,rt,ft){ft===void 0&&(lt===null?ft=i.TEXTURE0+K-1:ft=lt);let St=vt[ft];St===void 0&&(St={type:void 0,texture:void 0},vt[ft]=St),(St.type!==N||St.texture!==rt)&&(lt!==ft&&(i.activeTexture(ft),lt=ft),i.bindTexture(N,rt||Yt[N]),St.type=N,St.texture=rt)}function Sn(){let N=vt[lt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Et(){try{i.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ct(){try{i.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function ht(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function Mt(N,rt){g[N]!==rt&&(i.pixelStorei(N,rt),g[N]=rt)}function At(N){at.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),at.copy(N))}function st(N){ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function ot(N,rt){let ft=u.get(rt);ft===void 0&&(ft=new WeakMap,u.set(rt,ft));let St=ft.get(N);St===void 0&&(St=i.getUniformBlockIndex(rt,N.name),i.uniformBlockBinding(rt,St,St),ft.set(N,St))}function Tt(N,rt,ft){let Ct=u.get(rt).get(N);c[Ct]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ft),c[Ct]=ft)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},lt=null,vt={},f={},c={},y=new WeakMap,_=[],T=null,m=!1,x=null,E=null,L=null,A=null,P=null,C=null,h=null,R=new ie(0,0,0),G=0,U=!1,V=null,Z=null,S=null,X=null,et=null,at.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Dt,disable:oe,bindFramebuffer:Je,getBoundFramebuffer:_t,drawBuffers:Ie,useProgram:ge,setBlending:Ge,setMaterial:bn,setFlipSided:Oe,setCullFace:Kn,setLineWidth:un,setPolygonOffset:Hn,setScissorTest:Vn,activeTexture:Mn,bindTexture:k,unbindTexture:Sn,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:W,texImage3D:ct,pixelStorei:Mt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:Tt,texStorage2D:I,texStorage3D:v,texSubImage2D:Et,texSubImage3D:Ke,compressedTexSubImage2D:Jt,compressedTexSubImage3D:re,scissor:At,viewport:st,reset:Nt}}function sS(i,t,e,n,r,s,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,p=new WeakMap,g=new Set,f,y=new WeakMap,_=new Set,T=new FinalizationRegistry(I=>_.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,v){return m?new OffscreenCanvas(I,v):oa("canvas")}function E(I,v,W){let ct=1,ht=re(I);if((ht.width>W||ht.height>W)&&(ct=W/Math.max(ht.width,ht.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(ct*ht.width),At=Math.floor(ct*ht.height);f===void 0&&(f=x(Mt,At));let st=v?x(Mt,At):f;return st.width=Mt,st.height=At,st.getContext("2d").drawImage(I,0,0,Mt,At),se("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Mt+"x"+At+")."),st}else return"data"in I&&se("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function L(I){return I.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function A(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,v,W,ct,ht,Mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let At;ct&&(At=t.get("EXT_texture_norm16"),At||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=v;if(v===i.RED&&(W===i.FLOAT&&(st=i.R32F),W===i.HALF_FLOAT&&(st=i.R16F),W===i.UNSIGNED_BYTE&&(st=i.R8),W===i.UNSIGNED_SHORT&&At&&(st=At.R16_EXT),W===i.SHORT&&At&&(st=At.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.R8UI),W===i.UNSIGNED_SHORT&&(st=i.R16UI),W===i.UNSIGNED_INT&&(st=i.R32UI),W===i.BYTE&&(st=i.R8I),W===i.SHORT&&(st=i.R16I),W===i.INT&&(st=i.R32I)),v===i.RG&&(W===i.FLOAT&&(st=i.RG32F),W===i.HALF_FLOAT&&(st=i.RG16F),W===i.UNSIGNED_BYTE&&(st=i.RG8),W===i.UNSIGNED_SHORT&&At&&(st=At.RG16_EXT),W===i.SHORT&&At&&(st=At.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RG8UI),W===i.UNSIGNED_SHORT&&(st=i.RG16UI),W===i.UNSIGNED_INT&&(st=i.RG32UI),W===i.BYTE&&(st=i.RG8I),W===i.SHORT&&(st=i.RG16I),W===i.INT&&(st=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGB8UI),W===i.UNSIGNED_SHORT&&(st=i.RGB16UI),W===i.UNSIGNED_INT&&(st=i.RGB32UI),W===i.BYTE&&(st=i.RGB8I),W===i.SHORT&&(st=i.RGB16I),W===i.INT&&(st=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),W===i.UNSIGNED_INT&&(st=i.RGBA32UI),W===i.BYTE&&(st=i.RGBA8I),W===i.SHORT&&(st=i.RGBA16I),W===i.INT&&(st=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(st=At.RGB16_EXT),W===i.SHORT&&At&&(st=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),v===i.RGBA){let ot=Mt?ho:Se.getTransfer(ht);W===i.FLOAT&&(st=i.RGBA32F),W===i.HALF_FLOAT&&(st=i.RGBA16F),W===i.UNSIGNED_BYTE&&(st=ot===Ne?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(st=At.RGBA16_EXT),W===i.SHORT&&At&&(st=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function h(I,v){let W;return I?v===null||v===Ui||v===Ss?W=i.DEPTH24_STENCIL8:v===ai?W=i.DEPTH32F_STENCIL8:v===xa&&(W=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ui||v===Ss?W=i.DEPTH_COMPONENT24:v===ai?W=i.DEPTH_COMPONENT32F:v===xa&&(W=i.DEPTH_COMPONENT16),W}function R(I,v){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==Yn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function G(I){let v=new WeakRef(I);n.get(I).__ref=v,_.add(v),T.register(I,v,v)}function U(I){let v=n.get(I).__ref;v!==void 0&&(_.delete(v),T.unregister(v))}function V(I){S(I.target)}function Z(I){X(I.target)}function S(I){I.removeEventListener("dispose",V),U(I),K(I),I.isVideoTexture&&p.delete(I),I.isHTMLTexture&&g.delete(I)}function X(I){I.removeEventListener("dispose",Z),U(I),j(I)}function et(){for(let I of _){let v=I.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):S(v))}_.clear(),g.clear()}function K(I){let v=n.get(I);if(v.__webglInit===void 0)return;let W=I.source,ct=y.get(W);if(ct){let ht=ct[v.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&Y(I),Object.keys(ct).length===0&&y.delete(W)}n.remove(I)}function Y(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let W=I.source,ct=y.get(W);delete ct[v.__cacheKey],a.memory.textures--}function j(I){let v=n.get(I);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&S(W),I.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(v.__webglFramebuffer[ht]))for(let Mt=0;Mt<v.__webglFramebuffer[ht].length;Mt++)i.deleteFramebuffer(v.__webglFramebuffer[ht][Mt]);else i.deleteFramebuffer(v.__webglFramebuffer[ht]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ht])}else{if(Array.isArray(v.__webglFramebuffer))for(let ht=0;ht<v.__webglFramebuffer.length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[ht]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ht=0;ht<v.__webglColorRenderbuffer.length;ht++)v.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ht]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ct=I.textures;for(let ht=0,Mt=ct.length;ht<Mt;ht++){let At=n.get(ct[ht]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(ct[ht])}n.remove(I)}let J=0;function lt(){J=0}function vt(){return J}function Pt(I){J=I}function jt(){let I=J;return I>=r.maxTextures&&se("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,I}function at(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.mipmapsAutoUpdate),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function ut(I,v){let W=n.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ct=I.image;if(ct===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(W,I,v);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function zt(I,v){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,v);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function Yt(I,v){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ge(W,I,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function Dt(I,v){let W=n.get(I);if(I.version>0&&W.__version!==I.version){bn(W,I,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let oe={[Ni]:i.REPEAT,[er]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},Je={[en]:i.NEAREST,[kc]:i.NEAREST_MIPMAP_NEAREST,[wd]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[bg]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},_t={[Tg]:i.NEVER,[Dd]:i.ALWAYS,[Eg]:i.LESS,[Pd]:i.LEQUAL,[Ag]:i.EQUAL,[Ld]:i.GEQUAL,[Rg]:i.GREATER,[Cg]:i.NOTEQUAL};function Ie(I,v){let W=v.magFilter,ct=v.minFilter;if(v.type===ai&&v.format!==nr&&v.format!==hr&&t.has("OES_texture_float_linear")===!1&&((W!==en||ct!==en&&ct!==kc)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=en,ct=ct!==en&&ct!==Yn&&v.mipmaps.length>0?kc:en),i.texParameteri(I,i.TEXTURE_WRAP_S,oe[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,oe[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,oe[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Je[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Je[ct]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==wd&&v.minFilter!==Ms||v.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ge(I,v){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",V),G(v));let ct=v.source,ht=y.get(ct);ht===void 0&&(ht={},y.set(ct,ht));let Mt=at(v);if(Mt!==I.__cacheKey){ht[Mt]===void 0&&(ht[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ht[Mt].usedTimes++;let At=ht[I.__cacheKey];At!==void 0&&(ht[I.__cacheKey].usedTimes--,At.usedTimes===0&&Y(v)),I.__cacheKey=Mt,I.__webglTexture=ht[Mt].texture}return W}function de(I,v,W){return Math.floor(Math.floor(I/W)/v)}function ln(I,v,W,ct){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,ct,v.data);else{Mt.sort((Nt,N)=>Nt.start-N.start);let At=0;for(let Nt=1;Nt<Mt.length;Nt++){let N=Mt[At],rt=Mt[Nt],ft=N.start+N.count,St=de(rt.start,v.width,4),Ct=de(N.start,v.width,4);rt.start<=ft+1&&St===Ct&&de(rt.start+rt.count-1,v.width,4)===St?N.count=Math.max(N.count,rt.start+rt.count-N.start):(++At,Mt[At]=rt)}Mt.length=At+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Nt=0,N=Mt.length;Nt<N;Nt++){let rt=Mt[Nt],ft=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),Ct=ft%v.width,Lt=Math.floor(ft/v.width),Ot=St,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,Ot,gt,W,ct,v.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Ge(I,v,W){let ct=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ct=i.TEXTURE_3D);let ht=ge(I,v),Mt=v.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+W);let At=n.get(Mt);if(Mt.version!==At.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let gt=Se.getPrimaries(Se.workingColorSpace),te=v.colorSpace===Bi?null:Se.getPrimaries(v.colorSpace),Vt=v.colorSpace===Bi||gt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ot=E(v.image,!1,r.maxTextureSize);ot=Jt(v,ot);let Tt=s.convert(v.format,v.colorSpace),Nt=s.convert(v.type),N=C(v.internalFormat,Tt,Nt,v.normalized,v.colorSpace,v.isVideoTexture);Ie(ct,v);let rt,ft=v.mipmaps,St=v.isVideoTexture!==!0,Ct=At.__version===void 0||ht===!0,Lt=Mt.dataReady,Ot=R(v,ot);if(v.isDepthTexture)N=h(v.format===hr,v.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,Tt,Nt,null));else if(v.isDataTexture)if(ft.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ft[0].width,ft[0].height);for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,Tt,Nt,rt.data);v.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ot.width,ot.height),Lt&&ln(v,ot,Tt,Nt)):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,Tt,Nt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,ft[0].width,ft[0].height,ot.depth);for(let gt=0,te=ft.length;gt<te;gt++)if(rt=ft[gt],v.format!==Oi)if(Tt!==null)if(St){if(Lt)if(v.layerUpdates.size>0){let Vt=zd(rt.width,rt.height,v.format,v.type);for(let It of v.layerUpdates){let ae=rt.data.subarray(It*Vt/rt.data.BYTES_PER_ELEMENT,(It+1)*Vt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,It,rt.width,rt.height,1,Tt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,ot.depth,Tt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,N,rt.width,rt.height,ot.depth,0,rt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,ot.depth,Tt,Nt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,N,rt.width,rt.height,ot.depth,0,Tt,Nt,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,Ot,N,ft[0].width,ft[0].height);for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],v.format!==Oi?Tt!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,rt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,rt.width,rt.height,Tt,Nt,rt.data):e.texImage2D(i.TEXTURE_2D,gt,N,rt.width,rt.height,0,Tt,Nt,rt.data)}else if(v.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,N,ot.width,ot.height,ot.depth),Lt)if(v.layerUpdates.size>0){let gt=zd(ot.width,ot.height,v.format,v.type);for(let te of v.layerUpdates){let Vt=ot.data.subarray(te*gt/ot.data.BYTES_PER_ELEMENT,(te+1)*gt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ot.width,ot.height,1,Tt,Nt,Vt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Nt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ot.width,ot.height,ot.depth,0,Tt,Nt,ot.data);else if(v.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,Ot,N,ot.width,ot.height,ot.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Nt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,N,ot.width,ot.height,ot.depth,0,Tt,Nt,ot.data);else if(v.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,Ot,N,ot.width,ot.height);else{let gt=ot.width,te=ot.height;for(let Vt=0;Vt<Ot;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,N,gt,te,0,Tt,Nt,null),gt>>=1,te>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==gt){gt.appendChild(ot),g.add(v),gt.onpaint=ae=>{let Ue=ae.changedElements;for(let hn of g)Ue.includes(hn.image)&&(hn.needsUpdate=!0)},gt.requestPaint();return}let te;try{te=gt.getElementImageDefaultSize(ot)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;gt.requestPaint();return}let Vt=Math.ceil(te.width),It=Math.ceil(te.height);if(Vt===0||It===0)return;(Ct||I.__width!==Vt||I.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Vt,I.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Vt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(St&&Ct){let gt=re(ft[0]);e.texStorage2D(i.TEXTURE_2D,Ot,N,gt.width,gt.height)}for(let gt=0,te=ft.length;gt<te;gt++)rt=ft[gt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt,Nt,rt):e.texImage2D(i.TEXTURE_2D,gt,N,Tt,Nt,rt);v.generateMipmaps=!1}else if(St){if(Ct){let gt=re(ot);e.texStorage2D(i.TEXTURE_2D,Ot,N,gt.width,gt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Nt,ot)}else e.texImage2D(i.TEXTURE_2D,0,N,Tt,Nt,ot);L(v)&&v.mipmapsAutoUpdate===!0&&A(ct),At.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function bn(I,v,W){if(v.image.length!==6)return;let ct=ge(I,v),ht=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let Mt=n.get(ht);if(ht.version!==Mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let At=Se.getPrimaries(Se.workingColorSpace),st=v.colorSpace===Bi?null:Se.getPrimaries(v.colorSpace),ot=v.colorSpace===Bi||At===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,Nt=v.image[0]&&v.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Tt&&!Nt?N[It]=E(v.image[It],!0,r.maxCubemapSize):N[It]=Nt?v.image[It].image:v.image[It],N[It]=Jt(v,N[It]);let rt=N[0],ft=s.convert(v.format,v.colorSpace),St=s.convert(v.type),Ct=C(v.internalFormat,ft,St,v.normalized,v.colorSpace),Lt=v.isVideoTexture!==!0,Ot=Mt.__version===void 0||ct===!0,gt=ht.dataReady,te=R(v,rt);Ie(i.TEXTURE_CUBE_MAP,v);let Vt;if(v.isDepthTexture){if(Ct=h(v.format===hr,v.type),Ot)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,rt.width,rt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,rt.width,rt.height,0,ft,St,null)}else if(Tt){Lt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,rt.width,rt.height);for(let It=0;It<6;It++){Vt=N[It].mipmaps;for(let ae=0;ae<Vt.length;ae++){let Ue=Vt[ae];v.format!==Oi?ft!==null?Lt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,0,0,Ue.width,Ue.height,ft,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,Ct,Ue.width,Ue.height,0,Ue.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,0,0,Ue.width,Ue.height,ft,St,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,Ct,Ue.width,Ue.height,0,ft,St,Ue.data)}}}else{if(Vt=v.mipmaps,Lt&&Ot){Vt.length>0&&te++;let It=re(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Ct,It.width,It.height)}for(let It=0;It<6;It++)if(Nt){Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,ft,St,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,N[It].width,N[It].height,0,ft,St,N[It].data);for(let ae=0;ae<Vt.length;ae++){let hn=Vt[ae].image[It].image;Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,0,0,hn.width,hn.height,ft,St,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,Ct,hn.width,hn.height,0,ft,St,hn.data)}}else{Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ft,St,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Ct,ft,St,N[It]);for(let ae=0;ae<Vt.length;ae++){let Ue=Vt[ae];Lt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,0,0,ft,St,Ue.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,Ct,ft,St,Ue.image[It])}}}L(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Mt.__version=ht.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Oe(I,v,W,ct,ht,Mt){let At=s.convert(W.format,W.colorSpace),st=s.convert(W.type),ot=C(W.internalFormat,At,st,W.normalized,W.colorSpace),Tt=n.get(v),Nt=n.get(W);if(Nt.__renderTarget=v,!Tt.__hasExternalTextures){let N=Math.max(1,v.width>>Mt),rt=Math.max(1,v.height>>Mt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Mt,ot,N,rt,v.depth,0,At,st,null):e.texImage2D(ht,Mt,ot,N,rt,0,At,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ht,Nt.__webglTexture,0,Pe(v)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ht,Nt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kn(I,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let ct=v.depthTexture,ht=ct&&ct.isDepthTexture?ct.type:null,Mt=h(v.stencilBuffer,ht),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(v),Mt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(v),Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let ct=v.textures;for(let ht=0;ht<ct.length;ht++){let Mt=ct[ht],At=s.convert(Mt.format,Mt.colorSpace),st=s.convert(Mt.type),ot=C(Mt.internalFormat,At,st,Mt.normalized,Mt.colorSpace);Et(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(v),ot,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function un(I,v,W){let ct=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(v.depthTexture);ht.__renderTarget=v;let Mt=ct?v.depthTexture.image[0]:v.depthTexture.image;(!ht.__webglTexture||Mt.width!==v.width||Mt.height!==v.height)&&(Mt.width=v.width,Mt.height=v.height,v.depthTexture.needsUpdate=!0),ct?Dt(v.depthTexture,0):ut(v.depthTexture,0);let At=ht.__webglTexture,st=Pe(v),ot=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Tt=v.depthTexture.format===hr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===nr)Et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,At,0);else if(v.depthTexture.format===hr)Et(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hn(I){let v=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ct){let ht=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ct.removeEventListener("dispose",ht)};ct.addEventListener("dispose",ht),v.__depthDisposeCallback=ht}v.__boundDepthTexture=ct}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)un(v.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?un(v.__webglFramebuffer[0],I,0):un(v.__webglFramebuffer,I,0);else if(W){v.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ct]),v.__webglDepthbuffer[ct]===void 0)v.__webglDepthbuffer[ct]=i.createRenderbuffer(),Kn(v.__webglDepthbuffer[ct],I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Kn(v.__webglDepthbuffer,I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(I,v,W){let ct=n.get(I);v!==void 0&&Oe(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Hn(I)}function Mn(I){let v=I.texture,W=n.get(I),ct=n.get(v);I.addEventListener("dispose",Z),G(I);let ht=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,At=ht.length>1;if(At||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=v.version,a.memory.textures++),Mt){W.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps.length>0){W.__webglFramebuffer[st]=[];for(let ot=0;ot<v.mipmaps.length;ot++)W.__webglFramebuffer[st][ot]=i.createFramebuffer()}else W.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)W.__webglFramebuffer[st]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let st=0,ot=ht.length;st<ot;st++){let Tt=n.get(ht[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Et(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let ot=ht[st];W.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[st]);let Tt=s.convert(ot.format,ot.colorSpace),Nt=s.convert(ot.type),N=C(ot.internalFormat,Tt,Nt,ot.normalized,ot.colorSpace,I.isXRRenderTarget===!0),rt=Pe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,W.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Kn(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)Oe(W.__webglFramebuffer[st][ot],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ot);else Oe(W.__webglFramebuffer[st],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);L(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(At){for(let st=0,ot=ht.length;st<ot;st++){let Tt=ht[st],Nt=n.get(Tt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Nt.__webglTexture),Ie(N,Tt),Oe(W.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+st,N,0),L(Tt)&&A(N)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ct.__webglTexture),Ie(st,v),v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)Oe(W.__webglFramebuffer[ot],I,v,i.COLOR_ATTACHMENT0,st,ot);else Oe(W.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,st,0);L(v)?A(st):v.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Hn(I)}function k(I){let v=I.textures;for(let W=0,ct=v.length;W<ct;W++){let ht=v[W];if(L(ht)&&ht.mipmapsAutoUpdate===!0){let Mt=P(I),At=n.get(ht).__webglTexture;e.bindTexture(Mt,At),A(Mt),e.unbindTexture()}}}let Sn=[];function Re(I){if(I.samples>0){if(Et(I)===!1){let v=I.textures,W=I.width,ct=I.height,ht=i.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),st=v.length>1;if(st)for(let Tt=0;Tt<v.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(v[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,ht,i.NEAREST),c===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Sn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<v.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);let Nt=n.get(v[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Pe(I){return Math.min(r.maxSamples,I.samples)}function Et(I){let v=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ke(I){let v=a.render.frame;p.get(I)!==v&&(p.set(I,v),I.update())}function Jt(I,v){let W=I.colorSpace,ct=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==uo&&W!==Bi&&(Se.getTransfer(W)===Ne?(ct!==Oi||ht!==Jn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",W)),v}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=jt,this.resetTextureUnits=lt,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=ut,this.setTexture2DArray=zt,this.setTexture3D=Yt,this.setTextureCube=Dt,this.rebindTextures=Vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Hn,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Et,this.dispose=et}function aS(i,t){function e(n,r=Bi){let s,a=Se.getTransfer(r);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Td)return i.BYTE;if(n===Ed)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===zc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===Cd)return i.ALPHA;if(n===Id)return i.RGB;if(n===Oi)return i.RGBA;if(n===nr)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Ho)if(a===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===$c||n===Zc||n===Jc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Qc||n===jc||n===tu||n===eu||n===Vo||n===nu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kc||n===Qc)return a===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jc)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===tu)return s.COMPRESSED_R11_EAC;if(n===eu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return s.COMPRESSED_RG11_EAC;if(n===nu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===iu||n===ru||n===su||n===au||n===ou||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu||n===gu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===iu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ru)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===su)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===au)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ou)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return a===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xu||n===yu||n===_u)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===xu)return a===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vu||n===bu||n===Go||n===Mu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function uS(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Od(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function r(m,x,E,L,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),g(m,x)):x.isMeshPhongMaterial?(s(m,x),p(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&y(m,x,A)):x.isMeshMatcapMaterial?(s(m,x),_(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),T(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?c(m,x,E,L):x.isSpriteMaterial?u(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===In&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===In&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let E=t.get(x),L=E.envMap,A=E.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(cS.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,E,L){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*E,m.scale.value=L*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function p(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function g(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function y(m,x,E){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===In&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,x){x.matcap&&(m.matcap.value=x.matcap)}function T(m,x){let E=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hS(i,t,e,n){let r={},s={};function a(E,L){let A=L.program;n.uniformBlockBinding(E,A,r[E.id])}function l(E,L){let A=r[E.id];A===void 0&&(_(E),A=c(E),r[E.id]=A,E.addEventListener("dispose",m));let P=L.program;n.updateUBOMapping(E,P);let C=t.render.frame;s[E.id]!==C&&(u(E),s[E.id]=C)}function c(E){let L=i.createBuffer(),A=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function u(E){let L=r[E.id],A=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let C=0,h=A.length;C<h;C++){let R=A[C];if(Array.isArray(R))for(let G=0,U=R.length;G<U;G++)p(R[G],C,G,P);else p(R,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,L,A,P){if(f(E,L,A,P)===!0){let C=E.__offset,h=E.value;if(Array.isArray(h)){let R=0;for(let G=0;G<h.length;G++){let U=h[G],V=T(U,!0);g(U,E.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,E.__data)}}function g(E,L,A){typeof E=="number"||typeof E=="boolean"?L[A]=E:E.isMatrix3?(L[A]=E.elements[0],L[A+1]=E.elements[1],L[A+2]=E.elements[2],L[A+3]=0,L[A+4]=E.elements[3],L[A+5]=E.elements[4],L[A+6]=E.elements[5],L[A+7]=0,L[A+8]=E.elements[6],L[A+9]=E.elements[7],L[A+10]=E.elements[8],L[A+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-A),A):E.toArray(L,A)}function f(E,L,A,P){let C=E.value,h=L+"_"+A;if(Array.isArray(C)){P[h]===void 0&&(P[h]=[]);let R=P[h],G=!1;for(let U=0;U<C.length;U++)y(C[U],R,U)===!0&&(G=!0);return G}return y(C,P,h)}function y(E,L,A){if(L[A]===void 0)return typeof E=="number"||typeof E=="boolean"?L[A]=E:ArrayBuffer.isView(E)?L[A]=E.slice():L[A]=E.clone(),!0;{let P=L[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return L[A]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function _(E){let L=E.uniforms,A=0,P=16;for(let h=0,R=L.length;h<R;h++){let G=Array.isArray(L[h])?L[h]:[L[h]];for(let U=0,V=G.length;U<V;U++){let Z=G[U],S=Array.isArray(Z.value)?Z.value:[Z.value],X=Array.isArray(L[h])||Array.isArray(Z.value),et=A;for(let Y=0,j=S.length;Y<j;Y++){let J=S[Y],lt=T(J,X),vt=A%P,Pt=vt%lt.boundary,jt=vt+Pt;A+=Pt,jt!==0&&P-jt<lt.storage&&(A+=P-jt),Y===0&&(et=A),A+=lt.storage}let K=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new K((A-et)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=et}}let C=A%P;return C>0&&(A+=P-C),E.__size=A,E.__cache={},this}function T(E,L){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=16,A.storage=48):E.isMatrix4?(A.boundary=16,A.storage=64):E.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):se("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(E){let L=E.target;L.removeEventListener("dispose",m),i.deleteBuffer(r[L.id]),delete r[L.id],delete s[L.id]}function x(){for(let E in r)i.deleteBuffer(r[E]);r={},s={}}return{bind:a,update:l,dispose:x}}function fS(){return dr===null&&(dr=new yo(dS,16,16,es,Fi),dr.name="DFG_LUT",dr.minFilter=Yn,dr.magFilter=Yn,dr.wrapS=er,dr.wrapT=er,dr.generateMipmaps=!1,dr.needsUpdate=!0),dr}var Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Oy,By,ky,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,Qy,jy,t_,e_,n_,i_,r_,s_,a_,o_,l_,c_,u_,h_,d_,f_,p_,m_,g_,x_,y_,__,v_,b_,M_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ye,$o,Eu,ab,Hg,ob,Zd,Ft,fr,wu,cb,o0,Vg,mb,gb,l0,c0,xb,yb,_b,_a,Ib,u0,h0,d0,f0,p0,m0,Gg,Wg,Xg,qg,Yg,Jd,Kd,Qd,Yd,ya,_M,vM,Jg,wM,Tu,IM,LM,NM,FM,BM,HM,tf,ef,ZM,jM,tS,eS,nS,s0,qo,$d,oS,lS,nf,rf,cS,g0,dS,dr,Ru,sf=Gr(()=>{qd();qd();Ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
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
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uy=`#ifdef USE_BATCHING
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
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,By=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jy=`#define PI 3.141592653589793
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
} // validated`,Ky=`vec3 transformedNormal = objectNormal;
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
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y_=`#ifdef USE_ANISOTROPY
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,w_=`uniform sampler2D dfgLUT;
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
}`,T_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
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
#endif`,J_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform float backgroundBlurriness;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,$v=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,Kv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,jv=`#define TOON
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
}`,tb=`uniform float size;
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
}`,eb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,rb=`uniform float rotation;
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
}`,sb=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Ay,alphahash_pars_fragment:Ry,alphamap_fragment:Cy,alphamap_pars_fragment:Iy,alphatest_fragment:Py,alphatest_pars_fragment:Ly,aomap_fragment:Dy,aomap_pars_fragment:Ny,batching_pars_vertex:Uy,batching_vertex:Fy,begin_vertex:Oy,beginnormal_vertex:By,bsdfs:ky,iridescence_fragment:zy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Vy,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:Xy,color_fragment:qy,color_pars_fragment:Yy,color_pars_vertex:$y,color_vertex:Zy,common:Jy,defaultnormal_vertex:Ky,displacementmap_pars_vertex:Qy,displacementmap_vertex:jy,emissivemap_fragment:t_,emissivemap_pars_fragment:e_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:r_,envmap_common_pars_fragment:s_,envmap_pars_fragment:a_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:y_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:u_,fog_fragment:h_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:x_,lights_toon_fragment:__,lights_toon_pars_fragment:v_,lights_phong_fragment:b_,lights_phong_pars_fragment:M_,lights_physical_fragment:S_,lights_physical_pars_fragment:w_,lights_fragment_begin:T_,lights_fragment_maps:E_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:N_,map_particle_fragment:U_,map_particle_pars_fragment:F_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:B_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:H_,morphtarget_pars_vertex:V_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:Y_,normal_vertex:$_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:J_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:j_,opaque_fragment:tv,packing:ev,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:rv,dithering_pars_fragment:sv,roughnessmap_fragment:av,roughnessmap_pars_fragment:ov,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:uv,shadowmask_pars_fragment:hv,skinbase_vertex:dv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:xv,tonemapping_fragment:yv,tonemapping_pars_fragment:_v,transmission_fragment:vv,transmission_pars_fragment:bv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Ev,background_frag:Av,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Iv,cube_frag:Pv,depth_vert:Lv,depth_frag:Dv,distance_vert:Nv,distance_frag:Uv,equirect_vert:Fv,equirect_frag:Ov,linedashed_vert:Bv,linedashed_frag:kv,meshbasic_vert:zv,meshbasic_frag:Hv,meshlambert_vert:Vv,meshlambert_frag:Gv,meshmatcap_vert:Wv,meshmatcap_frag:Xv,meshnormal_vert:qv,meshnormal_frag:Yv,meshphong_vert:$v,meshphong_frag:Zv,meshphysical_vert:Jv,meshphysical_frag:Kv,meshtoon_vert:Qv,meshtoon_frag:jv,points_vert:tb,points_frag:eb,shadow_vert:nb,shadow_frag:ib,sprite_vert:rb,sprite_frag:sb},$o=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new bo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jr(5,5,5),s=new lr({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:vs});s.uniforms.tEquirect.value=e;let a=new on(r,s),l=e.minFilter;return e.minFilter===Ms&&(e.minFilter=Yn),new pa(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Eu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pa(1,10,null),this._boxMesh=new on(new Jr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Nr||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ab=256,Hg=256,ob=512,Zd=class{constructor(t){this._cubeMapGenerator=new Eu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Su(6/s),16),ab),l=Math.min(2*a,Hg),c=2/l,u=2/a,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Au(a,!1,!1),n.texture.minFilter=Yn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lb());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(g.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Nr||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Su(r),Hg),ob);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Au(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},fr={basic:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:zn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:zn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:zn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:zn([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:zn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:zn([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:zn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:zn([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:zn([Ft.common,Ft.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:zn([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};fr.physical={uniforms:zn([fr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};wu={r:0,b:0,g:0},cb=new ke,o0=new he;o0.set(-1,0,0,0,1,0,0,0,1);Vg=256,mb=3,gb=20,l0=256,c0=16,xb=3,yb=new nt,_b=new ie,_a=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:l=yb}=s,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,f=c.autoClearColor,y=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(_b));let m=new pa(n,r,p);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=y,c.autoClearStencil=_,t.background=T,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vg,Su(t))}_fromTexture(t,e){t.mapping===Nr||t.mapping===ts?this._setSize(t.image.length===0?Vg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Au(t,!1,!1),n=Math.log2(t)-mb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Au(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vb(),this._integrationMaterial=bb());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/c0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-xb)s.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(l0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Mb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};Ib={[xd]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[bd]:"AGX_TONE_MAPPING",[Md]:"NEUTRAL_TONE_MAPPING",[vd]:"CUSTOM_TONE_MAPPING"};u0=new Bn,h0=new Lr(1,1),d0=new So(1),f0=new fo,p0=new _c,m0=new bo,Gg=[],Wg=[],Xg=new Float32Array(16),qg=new Float32Array(9),Yg=new Float32Array(4);Jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kb(e.type)}},Kd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xM(e.type)}},Qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;ya=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);yM(l,c,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};_M=37297,vM=0;Jg=new he;wM={[xd]:"Linear",[yd]:"Reinhard",[_d]:"Cineon",[Uo]:"ACESFilmic",[bd]:"AgX",[Md]:"Neutral",[vd]:"Custom"};Tu=new nt;IM=/^[ \t]*#include +<([\w\d./]+)>/gm;LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NM={[_s]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};FM={[ts]:"ENVMAP_MODE_REFRACTION"};BM={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[_g]:"ENVMAP_BLENDING_MIX",[vg]:"ENVMAP_BLENDING_ADD"};HM=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=HM++,this.code=t,this.usedTimes=0}};ZM=0;jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tS=`uniform sampler2D shadow_pass;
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
}`,eS=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],nS=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],s0=new ke,qo=new nt,$d=new nt;oS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lS=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new lr({vertexShader:oS,fragmentShader:lS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new on(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends ir{constructor(t,e){super();let n=this,r=null,s=1,a=null,l="local-floor",c=1,u=null,p=null,g=null,f=null,y=null,_=null,T=typeof XRWebGLBinding<"u",m=new nf,x={},E=e.getContextAttributes(),L=null,A=null,P=[],C=[],h=new fe,R=null,G=null,U=new On;U.viewport=new Ve;let V=new On;V.viewport=new Ve;let Z=[U,V],S=new Fc,X=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let ut=P[at];return ut===void 0&&(ut=new ua,P[at]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(at){let ut=P[at];return ut===void 0&&(ut=new ua,P[at]=ut),ut.getGripSpace()},this.getHand=function(at){let ut=P[at];return ut===void 0&&(ut=new ua,P[at]=ut),ut.getHandSpace()};function K(at){let ut=C.indexOf(at.inputSource);if(ut===-1)return;let zt=P[ut];zt!==void 0&&(zt.update(at.inputSource,at.frame,u||a),zt.dispatchEvent({type:at.type,data:at.inputSource}))}function Y(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",j);for(let at=0;at<P.length;at++){let ut=C[at];ut!==null&&(C[at]=null,P[at].disconnect(ut))}X=null,et=null,m.reset();for(let at in x)delete x[at];if(t.setRenderTarget(L),y=null,f=null,g=null,r=null,A=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),G!==null){let at=G.camera;at.fov=G.fov,at.zoom=G.zoom,at.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){s=at,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){l=at,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(at){u=at},this.getBaseLayer=function(){return f!==null?f:y},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(at){if(r=at,r!==null){if(L=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Yt=null,Dt=null;E.depth&&(Dt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=E.stencil?hr:nr,Yt=E.stencil?Ss:Ui);let oe={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(oe),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new ii(f.textureWidth,f.textureHeight,{format:Oi,type:Jn,depthTexture:new Lr(f.textureWidth,f.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let zt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new ii(y.framebufferWidth,y.framebufferHeight,{format:Oi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(l),jt.setContext(r),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(at){for(let ut=0;ut<at.removed.length;ut++){let zt=at.removed[ut],Yt=C.indexOf(zt);Yt>=0&&(C[Yt]=null,P[Yt].disconnect(zt))}for(let ut=0;ut<at.added.length;ut++){let zt=at.added[ut],Yt=C.indexOf(zt);if(Yt===-1){for(let oe=0;oe<P.length;oe++)if(oe>=C.length){C.push(zt),Yt=oe;break}else if(C[oe]===null){C[oe]=zt,Yt=oe;break}if(Yt===-1)break}let Dt=P[Yt];Dt&&Dt.connect(zt)}}function J(at,ut){ut===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(ut.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(r===null)return;let ut=at.near,zt=at.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(zt=m.depthFar)),S.near=V.near=U.near=ut,S.far=V.far=U.far=zt,(X!==S.near||et!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),X=S.near,et=S.far),S.layers.mask=at.layers.mask|6,U.layers.mask=S.layers.mask&-5,V.layers.mask=S.layers.mask&-3;let Yt=at.parent,Dt=S.cameras;J(S,Yt);for(let oe=0;oe<Dt.length;oe++)J(Dt[oe],Yt);S.projectionMatrix.copy(U.projectionMatrix),S.projectionMatrixInverse.copy(U.projectionMatrixInverse),G===null&&at.isPerspectiveCamera&&(G={camera:at,fov:at.fov,zoom:at.zoom}),lt(at,S,Yt)};function lt(at,ut,zt){zt===null?at.matrix.copy(ut.matrixWorld):(at.matrix.copy(zt.matrixWorld),at.matrix.invert(),at.matrix.multiply(ut.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(ut.projectionMatrix),at.projectionMatrixInverse.copy(ut.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=gc*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&y===null))return c},this.setFoveation=function(at){c=at,f!==null&&(f.fixedFoveation=at),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(at){return x[at]};let vt=null;function Pt(at,ut){if(p=ut.getViewerPose(u||a),_=ut,p!==null){let zt=p.views;y!==null&&(t.setRenderTargetFramebuffer(A,y.framebuffer),t.setRenderTarget(A));let Yt=!1;zt.length!==S.cameras.length&&(S.cameras.length=0,Yt=!0);for(let _t=0;_t<zt.length;_t++){let Ie=zt[_t],ge=null;if(y!==null)ge=y.getViewport(Ie);else{let ln=g.getViewSubImage(f,Ie);ge=ln.viewport,_t===0&&(t.setRenderTargetTextures(A,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(A))}let de=Z[_t];de===void 0&&(de=new On,de.layers.enable(_t),de.viewport=new Ve,Z[_t]=de),de.matrix.fromArray(Ie.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Ie.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ge.x,ge.y,ge.width,ge.height),_t===0&&(S.matrix.copy(de.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Yt===!0&&S.cameras.push(de)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let _t=g.getDepthInformation(zt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let _t=0;_t<zt.length;_t++){let Ie=zt[_t].camera;if(Ie){let ge=x[Ie];ge||(ge=new wo,x[Ie]=ge);let de=g.getCameraImage(Ie);ge.sourceTexture=de}}}}for(let zt=0;zt<P.length;zt++){let Yt=C[zt],Dt=P[zt];Yt!==null&&Dt!==void 0&&Dt.update(Yt,ut,u||a)}vt&&vt(at,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),_=null}let jt=new a0;jt.setAnimationLoop(Pt),this.setAnimationLoop=function(at){vt=at},this.dispose=function(){}}},cS=new ke,g0=new he;g0.set(-1,0,0,0,1,0,0,0,1);dS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dr=null;Ru=class{constructor(t={}){let{canvas:e=Pg(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:y=Jn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=y,m=new Set([qc,Xc,Wc]),x=new Set([Jn,Ui,xa,Ss,Hc,Vc]),E=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,h=[],R=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,V=!1,Z=null,S=null,X=null,et=null;this._outputColorSpace=Rn;let K=0,Y=0,j=null,J=-1,lt=null,vt=new Ve,Pt=new Ve,jt=null,at=new ie(0),ut=0,zt=e.width,Yt=e.height,Dt=1,oe=null,Je=null,_t=new Ve(0,0,zt,Yt),Ie=new Ve(0,0,zt,Yt),ge=!1,de=new Zr,ln=new Mc,Ge=!1,bn=!1,Oe=new ke,Kn=new nt,un=new Ve,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function Mn(){return j===null?Dt:1}let k=n;function Sn(M,F){return e.getContext(M,F)}let Re,Pe,Et,Ke,Jt,re,I,v,W,ct,ht,Mt,At,st,ot,Tt,Nt,N,rt,ft,St,Ct,Lt;try{let M={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",It,!1),k===null){let F="webgl2";if(k=Sn(F,M),k===null)throw Sn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(M){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),ne("WebGLRenderer: "+M.message),M}function Ot(){Re=new wb(k),Re.init(),St=new aS(k,Re),Pe=new fb(k,Re,t,St),Et=new rS(k,Re),Pe.reversedDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),S=k.createFramebuffer(),X=k.createFramebuffer(),et=k.createFramebuffer(),Ke=new Ab(k),Jt=new WM,re=new sS(k,Re,Et,Jt,Pe,St,Ke),I=new Sb(U),v=new Ey(k),Ct=new hb(k,v),W=new Tb(k,v,Ke,Ct),ct=new Cb(k,W,v,Ct,Ke),N=new Rb(k,Pe,re),ot=new pb(Jt),ht=new GM(U,I,Re,Pe,Ct,ot),Mt=new uS(U,Jt),At=new qM,st=new QM(Re),Nt=new ub(U,I,Et,ct,_,c),Tt=new iS(U,ct,Pe),Lt=new hS(k,Ke,Pe,Et),rt=new db(k,Re,Ke),ft=new Eb(k,Re,Ke),Ke.programs=ht.programs,U.capabilities=Pe,U.extensions=Re,U.properties=Jt,U.renderLists=At,U.shadowMap=Tt,U.state=Et,U.info=Ke}T!==Jn&&(G=new Pb(T,e.width,e.height,l,r,s));let gt=new rf(U,k);this.xr=gt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=Re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(M){M===void 0||M===Dt||(Dt=M,this.setSize(zt,Yt,!1))},this.getSize=function(M){return M.set(zt,Yt)},this.setSize=function(M,F,Q=!0){if(gt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=M,Yt=F,e.width=Math.floor(M*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=M+"px",e.style.height=F+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(zt*Dt,Yt*Dt).floor()},this.setDrawingBufferSize=function(M,F,Q){zt=M,Yt=F,Dt=Q,e.width=Math.floor(M*Q),e.height=Math.floor(F*Q),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(T===Jn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(vt)},this.getViewport=function(M){return M.copy(_t)},this.setViewport=function(M,F,Q,z){M.isVector4?_t.set(M.x,M.y,M.z,M.w):_t.set(M,F,Q,z),Et.viewport(vt.copy(_t).multiplyScalar(Mn()).round())},this.getScissor=function(M){return M.copy(Ie)},this.setScissor=function(M,F,Q,z){M.isVector4?Ie.set(M.x,M.y,M.z,M.w):Ie.set(M,F,Q,z),Et.scissor(Pt.copy(Ie).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(M){Et.setScissorTest(ge=M)},this.setOpaqueSort=function(M){oe=M},this.setTransparentSort=function(M){Je=M},this.getClearColor=function(M){return M.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,Q=!0){let z=0;if(M){let q=!1;if(j!==null){let bt=j.texture.format;q=m.has(bt)}if(q){let bt=j.texture.type,Ht=x.has(bt),Rt=Nt.getClearColor(),Ut=Nt.getClearAlpha(),$t=Rt.r,ee=Rt.g,ve=Rt.b;Ht?(E[0]=$t,E[1]=ee,E[2]=ve,E[3]=Ut,k.clearBufferuiv(k.COLOR,0,E)):(L[0]=$t,L[1]=ee,L[2]=ve,L[3]=Ut,k.clearBufferiv(k.COLOR,0,L))}else z|=k.COLOR_BUFFER_BIT}F&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Z=M},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),G!==null&&G.dispose(),Nt.dispose(),At.dispose(),st.dispose(),re.dispose(),Jt.dispose(),I.dispose(),ct.dispose(),W.dispose(),Ct.dispose(),Lt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Es),gt.removeEventListener("sessionend",wa),xi.stop()};function te(M){M.preventDefault(),Ud("WebGLRenderer: Context Lost."),V=!0}function Vt(){Ud("WebGLRenderer: Context Restored."),V=!1;let M=Ke.autoReset,F=Tt.enabled,Q=Tt.autoUpdate,z=Tt.needsUpdate,q=Tt.type;Ot(),Ke.autoReset=M,Tt.enabled=F,Tt.autoUpdate=Q,Tt.needsUpdate=z,Tt.type=q}function It(M){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ae(M){let F=M.target;F.removeEventListener("dispose",ae),Ue(F)}function Ue(M){hn(M),Jt.remove(M)}function hn(M){let F=Jt.get(M).programs;F!==void 0&&(F.forEach(function(Q){ht.releaseProgram(Q)}),(M.isShaderMaterial||M.isNodeMaterial)&&ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,Q,z,q,bt){F===null&&(F=Hn);let Ht=q.isMesh&&q.matrixWorld.determinantAffine()<0,Rt=rs(M,F,Q,z,q);Et.setMaterial(z,Ht);let Ut=Q.index,$t=1;if(z.wireframe===!0){if(Ut=W.getWireframeAttribute(Q),Ut===void 0)return;$t=2}let ee=Q.drawRange,ve=Q.attributes.position,qt=ee.start*$t,Kt=(ee.start+ee.count)*$t;bt!==null&&(qt=Math.max(qt,bt.start*$t),Kt=Math.min(Kt,(bt.start+bt.count)*$t)),Ut!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,Ut.count)):ve!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,ve.count));let We=Kt-qt;if(We<0||We===1/0)return;Ct.setup(q,z,Rt,Q,Ut);let Ce,xe=rt;if(Ut!==null&&(Ce=v.get(Ut),xe=ft,xe.setIndex(Ce)),q.isMesh)z.wireframe===!0?(Et.setLineWidth(z.wireframeLinewidth*Mn()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(q.isLine){let pn=z.linewidth;pn===void 0&&(pn=1),Et.setLineWidth(pn*Mn()),q.isLineSegments?xe.setMode(k.LINES):q.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else q.isPoints?xe.setMode(k.POINTS):q.isSprite&&xe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))xe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let pn=q._multiDrawStarts,Gt=q._multiDrawCounts,rn=q._multiDrawCount,pe=Ut?v.get(Ut).bytesPerElement:1,oi=Jt.get(z).currentProgram.getUniforms();for(let Ze=0;Ze<rn;Ze++)oi.setValue(k,"_gl_DrawID",Ze),xe.render(pn[Ze]/pe,Gt[Ze])}else if(q.isInstancedMesh)xe.renderInstances(qt,We,q.count);else if(Q.isInstancedBufferGeometry){let pn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Gt=Math.min(Q.instanceCount,pn);xe.renderInstances(qt,We,Gt)}else xe.render(qt,We)};function ki(M,F,Q,z){Z!==null&&M.isNodeMaterial&&Z.setObject(z,M),Ge===!0&&ot.setState(M,Q,!1),M.transparent===!0&&M.side===si&&M.forceSinglePass===!1?(M.side=In,M.needsUpdate=!0,Pn(M,F,z),M.side=cr,M.needsUpdate=!0,Pn(M,F,z),M.side=si):Pn(M,F,z)}this.compile=function(M,F,Q=null){Q===null&&(Q=M),Z!==null&&Z.renderStart(M,F,Q),C=st.get(Q),C.init(F),R.push(C),Q.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),M!==Q&&M.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),C.setupLights(),Z!==null&&Z.updateLights(C.state.lightsArray),bn=this.localClippingEnabled,Ge=ot.init(this.clippingPlanes,bn),Ge===!0&&ot.setGlobalState(this.clippingPlanes,F),Z!==null&&Tt.render(C.state.shadowsArray,Q,F);let z=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Ht=0;Ht<bt.length;Ht++){let Rt=bt[Ht];ki(Rt,Q,F,q),z.add(Rt)}else ki(bt,Q,F,q),z.add(bt)}),C=R.pop(),Z!==null&&Z.renderEnd(),z},this.compileAsync=function(M,F,Q=null){let z=this.compile(M,F,Q);return new Promise(q=>{function bt(){if(z.forEach(function(Ht){let Ut=Jt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&z.delete(Ht)}),z.size===0){q(M);return}setTimeout(bt,10)}Re.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let gi=null;function zi(M){gi&&gi(M)}function Es(){xi.stop()}function wa(){xi.start()}let xi=new a0;xi.setAnimationLoop(zi),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(M){gi=M,gt.setAnimationLoop(M),M===null?xi.stop():xi.start()},gt.addEventListener("sessionstart",Es),gt.addEventListener("sessionend",wa),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Z!==null&&Z.renderStart(M,F);let Q=gt.enabled===!0&&gt.isPresenting===!0,z=G!==null&&(j===null||Q)&&G.begin(U,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,F,j),C=st.get(M,R.length),C.init(F),C.state.textureUnits=re.getTextureUnits(),R.push(C),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ln.setFromArrayCamera(F):de.setFromProjectionMatrix(Oe,pi,F.reversedDepth),bn=this.localClippingEnabled,Ge=ot.init(this.clippingPlanes,bn),P=At.get(M,h.length),P.init(),h.push(P),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ht=U.xr.getDepthSensingMesh();Ht!==null&&Ur(Ht,F,-1/0,U.sortObjects)}Ur(M,F,0,U.sortObjects),P.finish(),Z!==null&&Z.updateLights(C.state.lightsArray),U.sortObjects===!0&&P.sort(oe,Je),Vn=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Vn&&Nt.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&ot.beginShadows();let q=C.state.shadowsArray;if(Tt.render(q,M,F),Ge===!0&&ot.endShadows(),(z&&G.hasRenderPass())===!1){let Ht=P.opaque,Rt=P.transmissive;if(C.setupLights(),F.isArrayCamera){let Ut=F.cameras;if(Rt.length>0)for(let $t=0,ee=Ut.length;$t<ee;$t++){let ve=Ut[$t];nn(Ht,Rt,M,ve)}Vn&&Nt.render(M);for(let $t=0,ee=Ut.length;$t<ee;$t++){let ve=Ut[$t];As(P,M,ve,ve.viewport)}}else Rt.length>0&&nn(Ht,Rt,M,F),Vn&&Nt.render(M),As(P,M,F)}j!==null&&Y===0&&(re.updateMultisampleRenderTarget(j),re.updateRenderTargetMipmap(j)),z&&G.end(U),M.isScene===!0&&M.onAfterRender(U,M,F),Ct.resetDefaultState(),J=-1,lt=null,R.pop(),R.length>0?(C=R[R.length-1],re.setTextureUnits(C.state.textureUnits),Ge===!0&&ot.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,Z!==null&&Z.renderEnd()};function Ur(M,F,Q,z){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)Q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let Ht=F.isArrayCamera?ln:de;if(!M.frustumCulled||M.intersectsFrustum(Ht)){z&&un.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Oe);let Rt=ct.update(M),Ut=M.material;Ut.visible&&P.push(M,Rt,Ut,Q,un.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Ht=F.isArrayCamera?ln:de;if(!M.frustumCulled||M.intersectsFrustum(Ht)){let Rt=ct.update(M),Ut=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),un.copy(M.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),un.copy(Rt.boundingSphere.center)),un.applyMatrix4(M.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ut)){let $t=Rt.groups;for(let ee=0,ve=$t.length;ee<ve;ee++){let qt=$t[ee],Kt=Ut[qt.materialIndex];Kt&&Kt.visible&&P.push(M,Rt,Kt,Q,un.z,qt,F)}}else Ut.visible&&P.push(M,Rt,Ut,Q,un.z,null,F)}}}let bt=M.children;for(let Ht=0,Rt=bt.length;Ht<Rt;Ht++)Ur(bt[Ht],F,Q,z)}function As(M,F,Q,z){let{opaque:q,transmissive:bt,transparent:Ht}=M;C.setupLightsView(Q),Ge===!0&&ot.setGlobalState(U.clippingPlanes,Q),z&&Et.viewport(vt.copy(z)),q.length>0&&ns(q,F,Q),bt.length>0&&ns(bt,F,Q),Ht.length>0&&ns(Ht,F,Q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function nn(M,F,Q,z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[z.id]===void 0){let qt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[z.id]=new ii(1,1,{generateMipmaps:!0,type:qt?Fi:Jn,minFilter:Ms,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=C.state.transmissionRenderTarget[z.id],Ht=z.viewport||vt;bt.setSize(Ht.z*U.transmissionResolutionScale,Ht.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),Ut=U.getActiveCubeFace(),$t=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(at),ut=U.getClearAlpha(),ut<1&&U.setClearColor(16777215,.5),U.clear(),Vn&&Nt.render(Q);let ee=U.toneMapping;U.toneMapping=ur;let ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),C.setupLightsView(z),Ge===!0&&ot.setGlobalState(U.clippingPlanes,z),ns(M,Q,z),re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Kt=0,We=F.length;Kt<We;Kt++){let Ce=F[Kt],{object:xe,geometry:pn,material:Gt,group:rn}=Ce;if(Gt.side===si&&xe.layers.test(z.layers)){let pe=Gt.side;Gt.side=In,Gt.needsUpdate=!0,Ko(xe,Q,z,pn,Gt,rn),Gt.side=pe,Gt.needsUpdate=!0,qt=!0}}qt===!0&&(re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt))}U.setRenderTarget(Rt,Ut,$t),U.setClearColor(at,ut),ve!==void 0&&(z.viewport=ve),U.toneMapping=ee}function ns(M,F,Q){let z=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=M.length;q<bt;q++){let Ht=M[q],{object:Rt,geometry:Ut,group:$t}=Ht,ee=Ht.material;ee.allowOverride===!0&&z!==null&&(ee=z),Rt.layers.test(Q.layers)&&Ko(Rt,F,Q,Ut,ee,$t)}}function Ko(M,F,Q,z,q,bt){Z!==null&&q.isNodeMaterial&&Z.setObject(M,q),M.onBeforeRender(U,F,Q,z,q,bt),M.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(U,F,Q,z,M,bt),q.transparent===!0&&q.side===si&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,U.renderBufferDirect(Q,F,z,q,M,bt),q.side=cr,q.needsUpdate=!0,U.renderBufferDirect(Q,F,z,q,M,bt),q.side=si):U.renderBufferDirect(Q,F,z,q,M,bt),M.onAfterRender(U,F,Q,z,q,bt)}function wn(M){let F=0;for(let Q of M)Q.texture!==null&&F++;return F}function Pn(M,F,Q){F.isScene!==!0&&(F=Hn);let z=Jt.get(M),q=C.state.lights,bt=C.state.shadowsArray,Ht=q.state.version,Rt=ht.getParameters(M,q.state,bt,F,Q,C.state.lightProbeGridArray),Ut=ht.getProgramCacheKey(Rt),$t=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let ee=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=I.get(M.envMap||z.environment,ee),z.envMapRotation=z.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,$t===void 0&&(M.addEventListener("dispose",ae),$t=new Map,z.programs=$t,z.programVariants=new Map);let ve=$t.get(Ut);if(ve!==void 0){if(z.currentProgram===ve&&z.lightsStateVersion===Ht)return is(M,Rt),ve}else Rt.uniforms=ht.getUniforms(M),Z!==null&&M.isNodeMaterial&&Z.build(M,Q,Rt),M.onBeforeCompile(Rt,U),ve=ht.acquireProgram(Rt,Ut),$t.set(Ut,ve),z.uniforms=Rt.uniforms;let qt=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(qt.clippingPlanes=ot.uniform),is(M,Rt),z.needsLights=Fr(M),z.lightsStateVersion=Ht,z.needsLights&&(qt.ambientLightColor.value=q.state.ambient,qt.sunLights.value=q.state.sun,qt.sunLightShadows.value=q.state.sunShadow,qt.directionalLights.value=q.state.directional,qt.directionalLightShadows.value=q.state.directionalShadow,qt.spotLights.value=q.state.spot,qt.spotLightShadows.value=q.state.spotShadow,qt.rectAreaLights.value=q.state.rectArea,qt.ltc_1.value=q.state.rectAreaLTC1,qt.ltc_2.value=q.state.rectAreaLTC2,qt.pointLights.value=q.state.point,qt.pointLightShadows.value=q.state.pointShadow,qt.hemisphereLights.value=q.state.hemi,qt.sunShadowMatrix.value=q.state.sunShadowMatrix,qt.sunShadowCascade.value=q.state.sunShadowCascade,qt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,qt.spotLightMatrix.value=q.state.spotLightMatrix,qt.spotLightMap.value=q.state.spotLightMap,qt.pointShadowMatrix.value=q.state.pointShadowMatrix),z.numLightProbeGrids=wn(C.state.lightProbeGridArray),z.currentProgram=ve,z.uniformsList=null,ve}function yi(M,F,Q,z,q){let bt=Jt.get(M),Ht=bt.currentProgram.id+","+z+","+q,Rt=bt.programVariants.get(Ht);return Rt===void 0?(Rt=Pn(M,F,Q),bt.programVariants.set(Ht,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=z,bt.toneMapping=q),Rt}function Rs(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=ya.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function is(M,F){let Q=Jt.get(M);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function rs(M,F,Q,z,q){F.isScene!==!0&&(F=Hn),re.resetTextureUnits();let bt=F.fog,Ht=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,Rt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Se.workingColorSpace,Ut=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,$t=I.get(z.envMap||Ht,Ut),ee=z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ve=!!Q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),qt=!!Q.morphAttributes.position,Kt=!!Q.morphAttributes.normal,We=!!Q.morphAttributes.color,Ce=ur;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let xe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pn=xe!==void 0?xe.length:0,Gt=Jt.get(z),rn=C.state.lights;if(Ge===!0&&(bn===!0||M!==lt)){let Be=M===lt&&z.id===J;ot.setState(z,M,Be)}let pe=!1,oi=!1;z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==rn.state.version||q.isBatchedMesh&&Gt.batching===!1||!q.isBatchedMesh&&Gt.batching===!0||q.isBatchedMesh&&Gt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Gt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Gt.instancing===!1||!q.isInstancedMesh&&Gt.instancing===!0||q.isSkinnedMesh&&Gt.skinning===!1||!q.isSkinnedMesh&&Gt.skinning===!0||q.isInstancedMesh&&Gt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Gt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Gt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Gt.instancingMorph===!1&&q.morphTexture!==null||Gt.envMap!==$t||z.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ot.numPlanes||Gt.numIntersection!==ot.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==ve||Gt.morphTargets!==qt||Gt.morphNormals!==Kt||Gt.morphColors!==We||Gt.morphTargetsCount!==pn||Gt.numLightProbeGrids!==wn(C.state.lightProbeGridArray)?pe=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==Ce)&&(oi=!0):(pe=!0,Gt.__version=z.version);let Ze=Gt.currentProgram;(pe===!0||oi===!0)&&(Ze=oi===!0?yi(z,F,q,Rt,Ce):Pn(z,F,q),Z&&z.isNodeMaterial&&Z.onUpdateProgram(z,Ze,Gt));let Le=!1,li=!1,Ln=!1,be=Ze.getUniforms(),ze=Gt.uniforms;if(Et.useProgram(Ze.program)&&(Le=!0,li=!0,Ln=!0),z.id!==J&&(J=z.id,li=!0),Le||lt!==M){Et.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),be.setValue(k,"projectionMatrix",M.projectionMatrix),be.setValue(k,"viewMatrix",M.matrixWorldInverse);let He=be.map.cameraPosition;He!==void 0&&He.setValue(k,Kn.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&be.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&be.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),lt!==M&&(lt=M,li=!0,Ln=!0)}if(Gt.needsLights&&(rn.state.sunShadowMap.length>0&&be.setValue(k,"sunShadowMap",rn.state.sunShadowMap,re),rn.state.directionalShadowMap.length>0&&be.setValue(k,"directionalShadowMap",rn.state.directionalShadowMap,re),rn.state.spotShadowMap.length>0&&be.setValue(k,"spotShadowMap",rn.state.spotShadowMap,re),rn.state.pointShadowMap.length>0&&be.setValue(k,"pointShadowMap",rn.state.pointShadowMap,re)),q.isSkinnedMesh){be.setOptional(k,q,"bindMatrix"),be.setOptional(k,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),be.setValue(k,"boneTexture",Be.boneTexture,re))}q.isBatchedMesh&&(be.setOptional(k,q,"batchingTexture"),be.setValue(k,"batchingTexture",q._matricesTexture,re),be.setOptional(k,q,"batchingIdTexture"),be.setValue(k,"batchingIdTexture",q._indirectTexture,re),be.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&be.setValue(k,"batchingColorTexture",q._colorsTexture,re));let Gn=Q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&N.update(q,Q,Ze),(li||Gt.receiveShadow!==q.receiveShadow)&&(Gt.receiveShadow=q.receiveShadow,be.setValue(k,"receiveShadow",q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=fS()),li){if(be.setValue(k,"toneMappingExposure",U.toneMappingExposure),Gt.needsLights&&Ta(ze,Ln),bt&&z.fog===!0&&Mt.refreshFogUniforms(ze,bt),Mt.refreshMaterialUniforms(ze,z,Dt,Yt,C.state.transmissionRenderTarget[M.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Be=A,He=0;for(let Qn of C.state.lightProbeGridArray)Qn.texture!==null&&(Be.textures[He]=Qn.texture,Be.min[He]=Qn.boundingBox.min,Be.max[He]=Qn.boundingBox.max,Be.resolution[He]=Qn.resolution,Be.intensity[He]=Qn.intensity,He++);for(let Qn in Be)Be[Qn].length=He;ze.probesSH.value=Be.textures,ze.probesMin.value=Be.min,ze.probesMax.value=Be.max,ze.probesResolution.value=Be.resolution,ze.probesIntensity.value=Be.intensity}ya.upload(k,Rs(Gt),ze,re)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ya.upload(k,Rs(Gt),ze,re),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&be.setValue(k,"center",q.center),be.setValue(k,"modelViewMatrix",q.modelViewMatrix),be.setValue(k,"normalMatrix",q.normalMatrix),be.setValue(k,"modelMatrix",q.matrixWorld),z.uniformsGroups!==void 0){let Be=z.uniformsGroups;for(let He=0,Qn=Be.length;He<Qn;He++){let Tn=Be[He];Lt.update(Tn,Ze),Lt.bind(Tn,Ze)}}return Ze}function Ta(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Fr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,F,Q){let z=Jt.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Jt.get(M.texture).__webglTexture=F,Jt.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:Q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let Q=Jt.get(M);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,Q=0){j=M,K=F,Y=Q;let z=null,q=!1,bt=!1;if(M){let Rt=Jt.get(M);if(Rt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,Rt.__webglFramebuffer),vt.copy(M.viewport),Pt.copy(M.scissor),jt=M.scissorTest,Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(jt),J=-1;return}else if(Rt.__webglFramebuffer===void 0)re.setupRenderTarget(M);else if(Rt.__hasExternalTextures)re.rebindTextures(M,Jt.get(M.texture).__webglTexture,Jt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ee=M.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&Jt.has(ee)&&(M.width!==ee.image.width||M.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(M)}}let Ut=M.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(bt=!0);let $t=Jt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray($t[F])?z=$t[F][Q]:z=$t[F],q=!0):M.samples>0&&re.useMultisampledRTT(M)===!1?z=Jt.get(M).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[Q]:z=$t,vt.copy(M.viewport),Pt.copy(M.scissor),jt=M.scissorTest}else vt.copy(_t).multiplyScalar(Dt).round(),Pt.copy(Ie).multiplyScalar(Dt).round(),jt=ge;if(Q!==0&&(z=S),Et.bindFramebuffer(k.FRAMEBUFFER,z)&&Et.drawBuffers(M,z),Et.viewport(vt),Et.scissor(Pt),Et.setScissorTest(jt),q){let Rt=Jt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,Q)}else if(bt){let Rt=F;for(let Ut=0;Ut<M.textures.length;Ut++){let $t=Jt.get(M.textures[Ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,Q,Rt)}}else if(M!==null&&Q!==0){let Rt=Jt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,Q)}J=-1};function Ea(M){let F=Jt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=Pe.textureFormatReadable(M.format),F.__typeReadable=Pe.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,Q,z,q,bt,Ht,Rt=0){if(!(M&&M.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);try{let ee=M.textures[Rt],ve=ee.format,qt=ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Rt);let Kt=Ea(ee);if(Kt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-z&&Q>=0&&Q<=M.height-q&&k.readPixels(F,Q,z,q,St.convert(ve),St.convert(qt),bt)}finally{Et.bindFramebuffer(k.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(M,F,Q,z,q,bt,Ht,Rt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(F>=0&&F<=M.width-z&&Q>=0&&Q<=M.height-q){let $t=Et.getBoundFramebuffer(k.READ_FRAMEBUFFER);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let ee=M.textures[Rt],ve=ee.format,qt=ee.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Rt);let Kt=Ea(ee);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.bufferData(k.PIXEL_PACK_BUFFER,bt.byteLength,k.STREAM_READ),k.readPixels(F,Q,z,q,St.convert(ve),St.convert(qt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(k.READ_FRAMEBUFFER,$t);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Dg(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,We),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(We),k.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,Q=0){let z=Math.pow(2,-Q),q=Math.floor(M.image.width*z),bt=Math.floor(M.image.height*z),Ht=F!==null?F.x:0,Rt=F!==null?F.y:0;re.setTexture2D(M,0),Et.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Ht,Rt,q,bt),Et.unbindTexture()},this.copyTextureToTexture=function(M,F,Q=null,z=null,q=0,bt=0){let Ht,Rt,Ut,$t,ee,ve,qt,Kt,We,Ce=M.isCompressedTexture?M.mipmaps[bt]:M.image;if(Q!==null)Ht=Q.max.x-Q.min.x,Rt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,$t=Q.min.x,ee=Q.min.y,ve=Q.isBox3?Q.min.z:0;else{let be=Math.pow(2,-q);Ht=Math.floor(M.width*be),Rt=Math.floor(M.height*be),M.isDataArrayTexture?Ut=Ce.depth:M.isData3DTexture?Ut=Math.floor(Ce.depth*be):Ut=1,$t=0,ee=0,ve=0}z!==null?(qt=z.x,Kt=z.y,We=z.z):(qt=0,Kt=0,We=0);let xe=St.convert(F.format),pn=St.convert(F.type),Gt;F.isData3DTexture?(re.setTexture3D(F,0),Gt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(re.setTexture2DArray(F,0),Gt=k.TEXTURE_2D_ARRAY):(re.setTexture2D(F,0),Gt=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let rn=Et.getParameter(k.UNPACK_ROW_LENGTH),pe=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),oi=Et.getParameter(k.UNPACK_SKIP_PIXELS),Ze=Et.getParameter(k.UNPACK_SKIP_ROWS),Le=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),Et.pixelStorei(k.UNPACK_SKIP_ROWS,ee),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let li=M.isDataArrayTexture||M.isData3DTexture,Ln=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let be=Jt.get(M),ze=Jt.get(F),Gn=Jt.get(be.__renderTarget),Be=Jt.get(ze.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let He=0;He<Ut;He++)li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(M).__webglTexture,q,ve+He),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,bt,We+He)),k.blitFramebuffer($t,ee,$t+Ht,ee+Rt,qt,Kt,qt+Ht,Kt+Rt,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Jt.has(M)){let be=Jt.get(M),ze=Jt.get(F);Et.bindFramebuffer(k.READ_FRAMEBUFFER,X),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,et);for(let Gn=0;Gn<Ut;Gn++)li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.__webglTexture,q,ve+Gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,q),Ln?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.__webglTexture,bt,We+Gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ze.__webglTexture,bt),q!==0?k.blitFramebuffer($t,ee,$t+Ht,ee+Rt,qt,Kt,qt+Ht,Kt+Rt,k.COLOR_BUFFER_BIT,k.NEAREST):Ln?k.copyTexSubImage3D(Gt,bt,qt,Kt,We+Gn,$t,ee,Ht,Rt):k.copyTexSubImage2D(Gt,bt,qt,Kt,$t,ee,Ht,Rt);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ln?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(Gt,bt,qt,Kt,We,Ht,Rt,Ut,xe,pn,Ce.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,bt,qt,Kt,We,Ce.width,Ce.height,Ut,xe,Ce.data):k.texSubImage3D(Gt,bt,qt,Kt,We,Ht,Rt,Ut,xe,pn,Ce):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ht,Rt,xe,pn,Ce.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ce.width,Ce.height,xe,Ce.data):k.texSubImage2D(k.TEXTURE_2D,bt,qt,Kt,Ht,Rt,xe,pn,Ce);Et.pixelStorei(k.UNPACK_ROW_LENGTH,rn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,oi),Et.pixelStorei(k.UNPACK_SKIP_ROWS,Ze),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,Le),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),Et.unbindTexture()},this.initRenderTarget=function(M){Jt.get(M).__webglFramebuffer===void 0&&re.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?re.setTextureCube(M,0):M.isData3DTexture?re.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?re.setTexture2DArray(M,0):re.setTexture2D(M,0),Et.unbindTexture()},this.resetState=function(){K=0,Y=0,j=null,Et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}});function Ma(i){return new Ao({color:0,emissive:16777215,emissiveIntensity:i})}var Pu,x0=Gr(()=>{sf();Pu=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Jr;t.deleteAttribute("uv");let e=new Dr({side:In}),n=new Dr,r=new Do(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new on(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new vo(t,n,6),l=new kn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new on(t,Ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new on(t,Ma(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new on(t,Ma(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new on(t,Ma(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let f=new on(t,Ma(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let y=new on(t,Ma(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function v0(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function af(i){let t=v0(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return Lu[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|quartz|calacatta)/.test(n)?"marble":/^(terrazzo|granite|concrete|polconc|stone|slate|vinyl)/.test(n)?"terrazzo":/^(metro|square|herringbone|tile)/.test(n)?"metro":null}function mS(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n==="brass"||n==="gold"?{hex:"#c8a962",alpha:1}:n==="copper"||n==="bronze"?{hex:"#b87a52",alpha:1}:n==="black"?{hex:"#282a2d",alpha:1}:n==="nickel"||n==="pewter"?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),a=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:a}}return{hex:"#cccccc",alpha:1}}function y0(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":""].join("|")}function gS(i,t){let e=mS(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=v0(i.tex),a=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!s&&!a&&!l),u=!s&&!c&&!a&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:a,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c||!i.n||i.carcSide),decal:c,wallPlaster:u},vColor:r.hex}}function _0(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Zo(i,t,e,n,r,s,a,l,c,u,p){let g=e[0]-t[0],f=e[1]-t[1],y=e[2]-t[2],_=n[0]-t[0],T=n[1]-t[1],m=n[2]-t[2],x=f*m-y*T,E=y*_-g*m,L=g*T-f*_;if(x*r+E*s+L*a<0){let h=e;e=n,n=h}let A=l(t),P=l(e),C=l(n);i.pos.push(t[0]*$e,t[1]*$e,t[2]*$e,e[0]*$e,e[1]*$e,e[2]*$e,n[0]*$e,n[1]*$e,n[2]*$e),i.norm.push(r,s,a,r,s,a,r,s,a),i.uv.push(A[0],A[1],P[0],P[1],C[0],C[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function xS(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,a=0,l=1;if(t.n)s=t.n[0],a=t.n[1],l=t.n[2];else if(r.length>=3){let L=r[1][0]-r[0][0],A=r[1][1]-r[0][1],P=r[1][2]-r[0][2],C=r[2][0]-r[0][0],h=r[2][1]-r[0][1],R=r[2][2]-r[0][2],G=A*R-P*h,U=P*C-L*R,V=L*h-A*C,Z=Math.hypot(G,U,V);Z>1e-6&&(s=G/Z,a=U/Z,l=V/Z)}let c=Math.abs(s),u=Math.abs(a),p=Math.abs(l),g=1/Math.max(.05,e),f=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,y=L=>{if(f){let h=(L[0]-f.o[0])*$e,R=(L[1]-f.o[1])*$e,G=(L[2]-f.o[2])*$e,U=(h*f.ux[0]+R*f.ux[1]+G*f.ux[2])*g,V=(h*f.uy[0]+R*f.uy[1]+G*f.uy[2])*g;return[U,V]}let A=L[0]*$e,P=L[1]*$e,C=L[2]*$e;return p>=c&&p>=u?[A*g,P*g]:c>=u?[P*g,C*g]:[A*g,C*g]},_=1,T=1,m=1;if(i.matSpec.vertexColors&&(Sa.set(n),t.tag?.part==="front"&&!_0(r)&&!t.hole&&(t.stroke?Sa.multiplyScalar(.92):t.fine&&t.noEdge&&Sa.multiplyScalar(.82)),_=Sa.r,T=Sa.g,m=Sa.b),_0(r)){let L=[r[0],r[1],r[2],r[3]],A=[r[5],r[8],r[7],r[6]];for(let P=0;P<4;P++){let C=(P+1)%4;Zo(i,L[P],L[C],A[C],s,a,l,y,_,T,m),Zo(i,L[P],A[C],A[P],s,a,l,y,_,T,m)}return}let x=t.hole;if(x&&x.length===4&&r.length===4){let L=r.map(A=>{let P=x[0],C=1/0;for(let h of x){let R=(h[0]-A[0])**2+(h[1]-A[1])**2+(h[2]-A[2])**2;R<C&&(C=R,P=h)}return P});for(let A=0;A<4;A++){let P=(A+1)%4;Zo(i,r[A],r[P],L[P],s,a,l,y,_,T,m),Zo(i,r[A],L[P],L[A],s,a,l,y,_,T,m)}return}let E=r[0];for(let L=1;L<r.length-1;L++)Zo(i,E,r[L],r[L+1],s,a,l,y,_,T,m)}var $e,Lu,Sa,Du,b0=Gr(()=>{sf();x0();Fp();ip();$e=.001,Lu={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},metro:{file:"tex/metro.jpg",tileM:.7},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Sa=new ie;Du=class{constructor(t,e){an(this,"renderer");an(this,"threeScene");an(this,"camera");an(this,"pmrem");an(this,"envRT");an(this,"keyLight");an(this,"hemiLight");an(this,"fillLight");an(this,"loader");an(this,"texCache",new Map);an(this,"roughCache",new Map);an(this,"matCache",new Map);an(this,"rootGroup",new Li);an(this,"wallGroups",new Map);an(this,"stubGroups",new Map);an(this,"builtFor",null);an(this,"lastDark",null);an(this,"lastLights",null);an(this,"lastLevel",-1);an(this,"onTexReady");an(this,"drawCalls",0);this.onTexReady=e;let n=new Ru({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=Rn,n.toneMapping=Uo,n.toneMappingExposure=.98,n.shadowMap.enabled=!0,n.shadowMap.type=_s,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new ys;r.background=new ie("#f3efe8"),this.threeScene=r,this.pmrem=new _a(n),this.envRT=this.pmrem.fromScene(new Pu,.04),r.environment=this.envRT.texture,r.environmentIntensity=.44,this.camera=new On(40,1,.08,45),this.hemiLight=new Io("#fbf8f2","#d8cfc2",.56),r.add(this.hemiLight),this.keyLight=new fa("#fff7eb",1.04),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.015,this.keyLight.shadow.radius=2.5,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new fa("#e6eef8",.32),this.fillLight.castShadow=!1,r.add(this.fillLight),r.add(this.rootGroup),this.loader=new Co}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=af(t);if(n){let s=Lu[n],a=this.loader.load(s.file,()=>{a.needsUpdate=!0,this.onTexReady()});return a.colorSpace=Rn,a.wrapS=Ni,a.wrapT=Ni,a.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,a),a}let r=ah(t);if(r&&typeof document<"u"){let s=ep(t,r.base);if(s){let a=new Mo(s);return a.colorSpace=Rn,a.wrapS=Ni,a.wrapT=Ni,a.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,a),a}}return null}getRoughTex(t){let e=Lu[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});return r.colorSpace=Bi,r.wrapS=Ni,r.wrapT=Ni,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=y0(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?af(t.texKey):t.wallPlaster?"plaster":null,a=s?this.getRoughTex(s):null;if(t.emissive){let g=new Dr({color:new ie(t.color),emissive:new ie(t.color),emissiveIntensity:1.35,roughness:.4,metalness:0,side:si});return this.matCache.set(e,g),g}let l=t.alpha<.95&&!t.decal&&!t.texKey&&!t.metal,c=t.metal?.24:l?.14:t.wallPlaster?.9:t.flatCoat?.84:t.gloss>0?Math.max(.14,Math.min(.75,.7-t.gloss*.5)):t.texKey?.52:.62,u=t.metal?0:l?.6:t.gloss>.3?t.gloss*.85:s==="marble"?.35:.04,p=new Eo({color:new ie(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...a?{roughnessMap:a}:{},roughness:c,metalness:t.metal?.88:0,clearcoat:u,clearcoatRoughness:.16,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?si:cr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-1:0,polygonOffsetUnits:t.decal?-1:0});return this.matCache.set(e,p),p}clearSceneMeshes(){(e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()})(this.rootGroup),this.wallGroups.clear(),this.stubGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=(m,x)=>{let E=m.get(x);return E||(E=new Map,m.set(x,E)),E},a=(m,x,E)=>{if(x.hitOnly||x.ao)return;let{spec:L,vColor:A}=gS(x,E);if(L.alpha<=.01)return;let P=y0(L),C=m.get(P);C||(C={pos:[],norm:[],uv:[],col:[],matSpec:L},m.set(P,C));let h=L.texKey?af(L.texKey):null,R=h?Lu[h].tileM:L.texKey?(ah(L.texKey)?.tileW||600)*$e:1;xS(C,x,R,A)};for(let m of t.objs){let x=!!(m.dress&&m.dress.startsWith("led:")),E=m.wi!==void 0?m.wi:m.faces.find(P=>P.tag&&P.tag.wi!==void 0)?.tag?.wi,A=(m.layer===1||m.layer===1.5)&&!m.unitId&&E!==void 0?s(n,E):e;for(let P of m.faces)a(A,P,x)}for(let m of t.trim){let x=s(n,m.wi);for(let E of m.faces)a(x,E,!1)}for(let m of t.segs){if(m.isl)continue;let x=(L,A,P)=>[m.a[0]+m.dir[0]*L+m.n[0]*A,m.a[1]+m.dir[1]*L+m.n[1]*A,P],E=s(r,m.wi);for(let L of Pp(m,x))a(E,L,!1)}let l=(m,x,E)=>{for(let L of m.values()){if(L.pos.length===0)continue;let A=new or;A.setAttribute("position",new Cn(L.pos,3)),A.setAttribute("normal",new Cn(L.norm,3)),A.setAttribute("uv",new Cn(L.uv,2)),L.matSpec.vertexColors&&L.col.length===L.pos.length&&A.setAttribute("color",new Cn(L.col,3));let P=this.getMaterial(L.matSpec),C=new on(A,P);C.castShadow=E&&!L.matSpec.decal&&L.matSpec.alpha>=.95&&!L.matSpec.emissive,C.receiveShadow=!L.matSpec.emissive,x.add(C)}};l(e,this.rootGroup,!0);for(let[m,x]of n){let E=new Li;l(x,E,!1),this.wallGroups.set(m,E),this.rootGroup.add(E)}for(let[m,x]of r){let E=new Li;E.visible=!1,l(x,E,!1),this.stubGroups.set(m,E),this.rootGroup.add(E)}let[c,u,p,g]=t.bbox,f=(c+p)*.5*$e,y=(u+g)*.5*$e,_=Math.max(2.5,Math.hypot(p-c,g-u)*$e*.72);this.keyLight.position.set(f-_*.65,y-_*.85,3.6),this.keyLight.target.position.set(f,y,.9),this.keyLight.target.updateMatrixWorld();let T=this.keyLight.shadow.camera;T.left=-_,T.right=_,T.top=_,T.bottom=-_,T.near=.5,T.far=16,T.updateProjectionMatrix(),this.fillLight.position.set(f+_*.8,y+_*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,a){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,a);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1);let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new ie(n.dark?"#1e1d1b":"#f3efe8");let T=g?1+.16*p:1;this.keyLight.intensity=1.04*T,this.hemiLight.intensity=(n.dark?.38:.62)*T,this.threeScene.environmentIntensity=(n.dark?.36:.5)*(g?1+.1*p:1);let m=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=m>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let T of t.segs)if(!T.isl){let m=e.pos[0]-T.a[0],x=e.pos[1]-T.a[1],E=e.pos[2]-T.a[2];m*T.n[0]+x*T.n[1]+E*T.n[2]<=0&&f.add(T.wi)}}for(let[T,m]of this.wallGroups)m.visible=!f.has(T);for(let[T,m]of this.stubGroups)m.visible=f.has(T);let y=this.camera;y.position.set(e.pos[0]*$e,e.pos[1]*$e,e.pos[2]*$e),y.up.set(e.u[0],e.u[1],e.u[2]),y.lookAt((e.pos[0]+e.f[0]*1e3)*$e,(e.pos[1]+e.f[1]*1e3)*$e,(e.pos[2]+e.f[2]*1e3)*$e);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;y.fov=_,y.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?y.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):y.clearViewOffset(),y.updateProjectionMatrix(),this.renderer.render(this.threeScene,y),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let a=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),a.x>0&&a.y>0&&this.renderer.setSize(a.x,a.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function _S(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function R0(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?hh(e)==="freezer"?"Freezer":hh(e)==="fridge"?"Fridge":"Fridge freezer":wl(e);return`Unit ${to(i,e.id)} \xB7 ${r} ${e.width}${n}`}function C0({on:i,color:t}){return(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function vS({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:a,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:g,onCloseUnit:f,panel:y,tools:_,total:T,trade:m=!0,fill:x,finishes:E,grab:L,interior:A,faces:P,seamLabel:C,preview:h,onBlank:R,onJob:G,moveIsland:U,autoBtn:V}){let Z=(0,$.useRef)(0),S=Al(),X=S.kind==="dark",et=e.legs===!0,K=e.lights===!0,Y=Ji(e),[j,J]=(0,$.useState)([]),lt=(0,$.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,$.useRef)(e.lights===!0?1:0),Pt=(0,$.useRef)(Ji(e)||100);e.lights===!0&&(Pt.current=Ji(e)||Pt.current);let jt=(0,$.useRef)(()=>{}),at=(0,$.useRef)({hob:[],open:[]});at.current={hob:j,open:l||[]};let[ut,zt]=(0,$.useState)(!1),[Yt,Dt]=(0,$.useState)(!1);(0,$.useEffect)(()=>{let o=()=>{if(!h){zt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&o(),window.addEventListener("millcut-open-full-3d",o),()=>window.removeEventListener("millcut-open-full-3d",o)},[h]);let oe=(o,b)=>{try{let d=localStorage.getItem(o);return d===null?b:d}catch{return b}},Je=(o,b)=>{try{localStorage.setItem(o,b)}catch{}},[_t,Ie]=(0,$.useState)(()=>typeof window<"u"&&window.innerWidth>=lf),[ge,de]=(0,$.useState)("peek"),[ln,Ge]=(0,$.useState)(!1),[bn,Oe]=(0,$.useState)("colours"),[Kn,un]=(0,$.useState)(null),[Hn,Vn]=(0,$.useState)(()=>yn(Number(oe("millcut-3d-panel-w",String(S0)))||S0,Ts,4e3)),[Mn,k]=(0,$.useState)(()=>oe("millcut-3d-panel","1")!=="0"),Sn=(0,$.useRef)(null),Re=(0,$.useRef)(!1),Pe=(0,$.useRef)(null),[Et,Ke]=(0,$.useState)({w:0,h:0}),[Jt,re]=(0,$.useState)(null),I=(0,$.useRef)(null),v=_t?Mn:ge!=="peek",W=o=>{let b=typeof o=="function"?o(v):o;_t?(k(b),Je("millcut-3d-panel",b?"1":"0")):de(b?"half":"peek")},[ct,ht]=(0,$.useState)("orbit"),[Mt,At]=(0,$.useState)(!1),[st,ot]=(0,$.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Tt=o=>{ot(o);try{sessionStorage.setItem("millcut-wire",o?"1":"0")}catch{}},[Nt,N]=(0,$.useState)(()=>{try{let o=localStorage.getItem("millcut-shadow-level");return o!==null&&isFinite(+o)?Math.max(0,Math.min(100,Math.round(+o))):localStorage.getItem("millcut-shadows")==="0"?0:Us}catch{return Us}}),rt=o=>{let b=Math.max(0,Math.min(100,Math.round(o)));N(b);try{localStorage.setItem("millcut-shadow-level",String(b))}catch{}},[ft,St]=(0,$.useState)(()=>gp()),Ct=(0,$.useRef)(ft);Ct.current=ft;let Lt=o=>{Ct.current=o,St(o),xp(o)},[Ot,gt]=(0,$.useState)(()=>Sp()),te=(0,$.useRef)(Ot);te.current=Ot,(0,$.useEffect)(()=>{let o=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let D=Ae.current,H=te.current;d.forEach(O=>{let B=_l.find(pt=>pt.type===O);if(!B||H.figs.length>=fh)return;let it=D?bl(D,H.figs,e.ceiling):{x:0,y:0};H={on:!0,figs:[...H.figs,{id:Math.random().toString(36).slice(2,8),type:B.type,x:Math.round(it.x),y:Math.round(it.y),h:B.h}]}}),Vt(H)},b=setTimeout(o,700);return window.addEventListener("millcut-people-drain",o),()=>{clearTimeout(b),window.removeEventListener("millcut-people-drain",o)}},[]);let Vt=o=>{te.current=o,gt(o),ph(o)},It=o=>{let b=te.current;if(o&&!b.figs.length){let d=Ae.current,D=d?bl(d,[],e.ceiling):{x:0,y:0};Vt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:vp("man").h}]})}else Vt({...b,on:o})},ae=(0,$.useRef)(Nt);ae.current=Nt;let Ue=(0,$.useRef)(st);Ue.current=st&&m;let[hn,ki]=(0,$.useState)(""),[gi,zi]=(0,$.useState)(!1),Es=(0,$.useRef)(null),wa=_t&&!ut&&!h,xi=!!y&&wa,[Ur,As]=(0,$.useState)(!0),nn=!!y&&!wa,ns=o=>o<320?Math.max(120,o-90):Math.round(Math.min(Math.max(o*.34,Math.min(262,o-185,o*.519)),o*.7)),Ko=o=>o<320?Math.round(Math.min(o*.7,Math.max(o-110,o*.55))):Math.round(Math.max(ns(o),Math.min(o*.7,o-260))),wn=!!n&&!y&&ct!=="walk"&&(_t||!v)&&!(n&&e.walls.some(o=>!!o.isl&&(o.units||[]).some(b=>b.id===n))),Pn=(0,$.useRef)(0),yi=(0,$.useRef)(1),Rs=0,[is,rs]=(0,$.useState)(!1),[Ta,Fr]=(0,$.useState)(null),[Ea,M]=(0,$.useState)(""),[F,Q]=(0,$.useState)(""),[z,q]=(0,$.useState)(null),bt=(0,$.useRef)(0),Ht=(0,$.useRef)(!1),Rt=(o,b)=>{if(!G||h)return!1;let d=hs(vi.current,o,b);if(!d||!d.unitId)return!1;let D=e.walls.flatMap(H=>H.units||[]).find(H=>H.id===d.unitId);return!D||!cp(D)?!1:(q({x:o,y:b,id:D.id}),!0)};(0,$.useLayoutEffect)(()=>{if(!z)return;let o=document.getElementById("unit-menu"),b=Ia.current;if(!o||!b)return;let d=b.clientWidth,D=b.clientHeight,H=b.getBoundingClientRect(),O=8,B=d-8,it=8,pt=D-8;b.querySelectorAll("button, [role=button], select").forEach(yt=>{if(o.contains(yt))return;let Wt=yt.getBoundingClientRect();if(Wt.width<2||Wt.height<2)return;let Xt=Wt.left-H.left,ce=Wt.right-H.left,tt=Wt.top-H.top,dt=Wt.bottom-H.top,wt=(Xt+ce)/2,kt=(tt+dt)/2;wt>d*.62?B=Math.min(B,Xt-6):kt<D*.4?it=Math.max(it,dt+6):kt>D*.6?pt=Math.min(pt,tt-6):wt<d*.3&&(O=Math.max(O,ce+6))}),B-O<170&&(O=8,B=d-8),pt-it<110&&(it=8,pt=D-8);let mt=Math.max(150,Math.min(280,B-O));o.style.width=mt+"px",o.style.maxHeight=Math.max(100,pt-it)+"px";let xt=Math.min(o.scrollHeight,pt-it);o.style.left=Math.round(Math.max(O,Math.min(B-mt,z.x+8)))+"px",o.style.top=Math.round(Math.max(it,Math.min(pt-xt,z.y+8)))+"px"});let Ut=(o,b)=>C?C(o):`Line at ${Math.round(b)} mm`,[$t,ee]=(0,$.useState)(null),[ve,qt]=(0,$.useState)(!1),[Kt,We]=(0,$.useState)(null),Ce=(0,$.useRef)(null),[xe,pn]=(0,$.useState)("closed"),[Gt,rn]=(0,$.useState)(""),[pe,oi]=(0,$.useState)(!1),Ze=(0,$.useRef)(0),[Le,li]=(0,$.useState)(null),[Ln,be]=(0,$.useState)(!1),[ze,Gn]=(0,$.useState)([]),[Be,He]=(0,$.useState)(!1),[Qn,Tn]=(0,$.useState)(""),[Zt,I0]=(0,$.useState)({w:360,h:300}),[Aa,uf]=(0,$.useState)(0),Qo=(0,$.useRef)(0),jo=(0,$.useRef)(0),sn=typeof window<"u"&&window.innerWidth<600,jn=!_t&&!ut&&!h&&Aa>0,tl=(o,b)=>jn&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(b,Math.ceil(o*1.2)):b,Ee=(0,$.useRef)(Zt);Ee.current=Zt;let Ra=Zt.w<353?M0+50:M0,hf=Math.max(Ra+100,Math.round(Zt.h*(Zt.h<400?.55:.3))),Uu=Math.round(Zt.h*(Zt.h<400?.78:.6)),el=ge==="peek"?Ra:ge==="half"?hf:Uu,nl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,En=nl&&wn,[df,P0]=(0,$.useState)(null),Ca=!_t&&(!!y||En||wn&&Zt.w>Zt.h&&Zt.h<360),ff=_t||Ca||jn?0:Ra,pf=_t||Ca||jn?0:Jt!==null?Jt:el,ci=nn?gi?Ko(Zt.h):ns(Zt.h):0,mf=Zt.h?ci/Zt.h:0,[pr,Fu]=(0,$.useState)(0);(0,$.useEffect)(()=>{let o=()=>{if(ut){Fu(0);return}let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b||!d||getComputedStyle(d).display==="none"||$a()){Fu(0);return}let D=Math.round(b.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);Fu(H=>H===Math.max(0,D)?H:Math.max(0,D))};return o(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o),window.removeEventListener("resize",o)}},[ut,nn,ci,Zt.h,pf]);let gf=!_t&&!Ca&&!nn&&!ut?pr:0,Wn=pf+gf;(0,$.useEffect)(()=>{if(!y){zi(!1);return}if(ut)return;let o=window.setTimeout(()=>{let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b)return;let D=d&&getComputedStyle(d).display!=="none"&&!$a()?d.getBoundingClientRect().top:window.innerHeight,H=b.getBoundingClientRect();H.bottom>D-8&&window.scrollBy({top:H.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(o)},[!!y,ut,ci]);let xf=(0,$.useRef)(null),[Xn,yf]=(0,$.useState)(0),[L0,D0]=(0,$.useState)(0),Hi=!!wn&&!A&&!_t&&!h&&Zt.w>=340&&Zt.w>Zt.h&&!nn,_f=nn?ci+pr:wn&&!Hi&&!En?(Xn?Math.max(0,Xn-L0)+14:A?100:66)+Wn:Wn;Pn.current=jn?-Math.round(Ee.current.h*.0245):(Rs-Math.max(_f,ff))/2,yi.current=jn?1.12*(jo.current>0&&Aa>jo.current?Aa/jo.current:1):Math.max(.3,Math.min(1,(Ee.current.h-Rs-Math.max(_f,ff))/Math.max(1,Ee.current.h))),(0,$.useEffect)(()=>{let o=La.current;if(!o||!ui.current||we.current!=="orbit")return;let b=window.setTimeout(()=>{La.current===o&&ui.current&&Mi(Af(o.f0,o.id),400)},80);return()=>window.clearTimeout(b)},[nn,ci,Hi]);let Ia=(0,$.useRef)(null),Or=(0,$.useRef)(null),Ou=(0,$.useRef)(null),_i=(0,$.useRef)(null),Pa=(0,$.useRef)("");(0,$.useEffect)(()=>{let o=Ou.current;if(!o){Pa.current="no-glCv";return}let b=null;try{b=new Du(o,()=>{requestAnimationFrame(()=>mr.current&&mr.current())}),_i.current=b,Pa.current="",requestAnimationFrame(()=>mr.current&&mr.current())}catch(d){Pa.current="init:"+(d?.message||String(d)),_i.current=null}return()=>{b&&b.dispose(),_i.current===b&&(_i.current=null)}},[ut]);let mr=(0,$.useRef)(null),Bt=(0,$.useRef)(null),$n=(0,$.useRef)(null),ui=(0,$.useRef)(null),La=(0,$.useRef)(null),De=(0,$.useRef)(null),Br=(0,$.useRef)(Ka),Bu=(0,$.useRef)(()=>{}),vi=(0,$.useRef)([]),Da=(0,$.useRef)(0),bi=(0,$.useRef)(0),gr=(0,$.useRef)(new Set),we=(0,$.useRef)("orbit");we.current=ct;let xr=e.walls.some(o=>o.length>0),vf=L?n:null,[N0,U0]=(0,$.useState)(0),bf=(0,$.useRef)(null),yr=(0,$.useRef)({}),dn=(0,$.useRef)({}),[_r,Cs]=(0,$.useState)(!1),Vi=e.side==="wardrobe",Mf=()=>{let o=[];for(let b of le.current.walls){let d=(b.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,B)=>O.from-B.from),D=null,H=-1e9;for(let O of d){if(!D||O.from>H+2){D=O;let B=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let it=0;it<B;it++)o.push(D.id+"#s"+it)}H=Math.max(H,O.from+O.width)}}return o},F0=()=>Mf().some(o=>dn.current[o]&&dn.current[o].to===1)||!!(l&&l.length),Na=()=>{let o=ss();for(let b of Mf()){let d=/#s(\d+)$/.exec(b),D=d?Number(d[1]):0;dn.current[b]={from:Gi(dn.current[b],0),to:D%2===0?1:0,t0:o,ms:900}}Ua(),c&&c()},ku=()=>{Na();let o=[];le.current.walls.forEach((d,D)=>(d.units||[]).forEach(H=>{H.ward&&(H.ward.role==="wardrobe"||H.ward.role==="corner")&&!H.ward.cornerPost&&!H.ward.cornerBay&&o.push({wi:D,u:H})}));let b=o.find(d=>d.u.id===n)||o[0];b&&(r(b.wi,b.u.id),As(!0),zi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:b.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Sf=()=>{let o=ss();for(let b of Object.keys(dn.current))dn.current[b]={from:Gi(dn.current[b],0),to:0,t0:o,ms:900};Ua(),Cs(!1),u&&u()},il=(0,$.useRef)(0),zu=(0,$.useRef)(null),ss=()=>typeof performance<"u"?performance.now():Date.now(),Gi=(o,b)=>{if(!o)return b;let d=(ss()-o.t0)/o.ms;return d>=1?o.to:o.from+(o.to-o.from)*Tp(d)},Ua=()=>{if(il.current)return;let o=()=>{il.current=0,U0(d=>d+1),[...Object.values(yr.current),...Object.values(dn.current)].some(d=>ss()-d.t0<d.ms)&&(il.current=requestAnimationFrame(o))};il.current=requestAnimationFrame(o)};{let o=[...l||[]];a&&o.push("@"+a);let b=zu.current;if(b===null)zu.current=o;else if(b.join("|")!==o.join("|")){let d=ss(),D=pt=>{let mt=[];for(let xt of e.walls){let yt=(xt.units||[]).find(Wt=>Wt.id===pt);if(yt)try{Ap(e,yt,yt.width,ds(yt,e.ceiling).height).forEach((Wt,Xt)=>mt.push(pt+"#"+Xt))}catch{}}return mt},H=pt=>{let mt=new Set;for(let xt of pt)xt.startsWith("@")?D(xt.slice(1)).forEach(yt=>mt.add(yt)):mt.add(xt);return mt},O=H(b),B=H(o),it=!1;for(let pt of B)O.has(pt)||(yr.current[pt]={from:Gi(yr.current[pt],0),to:1,t0:d,ms:900},it=!0);for(let pt of O)B.has(pt)||(yr.current[pt]={from:Gi(yr.current[pt],1),to:0,t0:d,ms:900},it=!0);zu.current=o,it&&Ua()}}let wf=Object.keys(yr.current).filter(o=>Gi(yr.current[o],0)>.001||yr.current[o].to===1),rl={};for(let o of wf)rl[o]=Gi(yr.current[o],1);let Tf={};for(let o of Object.keys(dn.current))Tf[o]=Gi(dn.current[o],0);let O0=[...new Set([...l||[],...wf])],vr=(0,$.useMemo)(()=>xr?Ja(e,{legs:et,lights:K,inside:Mt,finishes:e.finishes,dark:X,openId:a||null,openFronts:O0,openFrac:rl,slideFrac:Tf,seamsFor:vf,people:Ot.on&&Ot.figs.length?Ot.figs:void 0,ledAlways:!!e.dress,hobOn:j,fillCupboards:ft}):null,[e,et,K,Mt,X,xr,a,l,vf,Ot,j,ft,N0]),Ae=(0,$.useRef)(null);Ae.current=vr;let kr=(0,$.useRef)(!1),B0=vr?`${vr.bbox.map(Math.round).join(",")}|${e.ceiling}|${Zt.w}x${Zt.h}`:"",le=(0,$.useRef)(e);le.current=e;let Wi=(0,$.useRef)(n);Wi.current=n;let ti=(0,$.useRef)(!1),Ef=(0,$.useRef)(!1);Ef.current=!!i,(0,$.useEffect)(()=>{Fa.current()},[i]);let Is=(0,$.useRef)("small"),[Ps,k0]=(0,$.useState)("small"),z0=()=>{let o=Is.current==="small"?"big":Is.current==="big"?"off":"small";Is.current=o,k0(o),Fa.current()},zr=()=>{let o=Or.current,b=Ae.current;if(!o||!b)return;let d=o.getContext("2d");if(!d){o.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let D=Ee.current.w,H=Ee.current.h,O=Rp(D,H,window.devicePixelRatio||1,ti.current);(o.width!==Math.round(D*O)||o.height!==Math.round(H*O))&&(o.width=Math.round(D*O),o.height=Math.round(H*O)),d.setTransform(O,0,0,O,0,0),o.dataset.dpr=String(O),o.dataset.renderer=Za.engine,o.dataset.toneMapping=Za.toneMapping,o.dataset.colorSpace=Za.outputColorSpace,o.dataset.lighting=Za.lighting,o.dataset.draws=String((Number(o.dataset.draws)||0)+1),Bt.current||(Os(Z.current),Bt.current=Fs(b,le.current,D,H),$n.current={...Bt.current}),Bt.current&&(o.dataset.camDist=String(Math.round(Bt.current.dist)),o.dataset.camHome=$n.current?String(Math.round($n.current.dist)):""),window.__unitBoxOf=tt=>Bt.current?Xi(tt,Bt.current):null,window.__aim=(tt,dt,wt,kt,Qt,_e)=>{let ue=b.segs.find(Fe=>Fe.wi===tt);return ue?(Bt.current={target:[ue.a[0]+ue.dir[0]*dt,ue.a[1]+ue.dir[1]*dt,wt],yaw:Math.atan2(ue.n[1],ue.n[0])+Qt,elev:_e,dist:kt},setTimeout(()=>Zn(),0),!0):!1},o.dataset.fov=String(we.current==="walk"?Br.current:40),De.current&&(o.dataset.walk=`${Math.round(De.current.pos[0])},${Math.round(De.current.pos[1])},${De.current.yaw.toFixed(3)}`),De.current||(De.current=Sl(b,le.current));let B=we.current==="orbit"?wr(Bt.current,D,H):Ml(De.current,D,H,Br.current),it=Pn.current||yi.current!==1?{...B,oy:Pn.current,focal:B.focal*yi.current}:B;{let tt=le.current.walls.flatMap(wt=>wt.units||[])[0],dt=tt&&we.current==="orbit"&&Bt.current?Xi(tt.id,Bt.current):null;o.dataset.firstUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round((dt[1]+dt[3])/2):""}{let tt=le.current.walls.filter(wt=>!!wt.isl).flatMap(wt=>wt.units||[])[0],dt=tt&&we.current==="orbit"&&Bt.current?Xi(tt.id,Bt.current):null;o.dataset.islUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round(dt[1]+(dt[3]-dt[1])*.12):""}{let tt=Wi.current,dt=tt&&we.current==="orbit"&&Bt.current?Xi(tt,Bt.current):null;o.dataset.unitBox=dt?dt.map(wt=>Math.round(wt)).join(","):""}o.dataset.cam=it.pos.map(tt=>Math.round(tt)).join(","),o.dataset.fast=ti.current?"1":"0";{let tt=le.current.island;if(tt&&tt.kind==="island"&&we.current==="orbit"){let dt=tt.rot*Math.PI/180,wt=Math.cos(dt),kt=Math.sin(dt),Qt=tt.length/2,_e=ja(it,[tt.x+wt*Qt-kt*560,-(tt.y+kt*Qt+wt*560),420]);o.dataset.islPx=_e?_e.map(ue=>Math.round(ue)).join(","):""}else o.dataset.islPx=""}o.dataset.wire=Ue.current?"1":"0";{let tt=window.__probeUnit,dt=tt&&we.current==="orbit"&&Bt.current?Xi(tt,Bt.current):null;tt&&(o.dataset.probePx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round((dt[1]+dt[3])/2):"")}{let tt=le.current;o.dataset.dressProps=String(mp(tt).length),o.dataset.dressPend=String(pp(tt).length),o.dataset.cupboardDress=String(b.objs.reduce((dt,wt)=>dt+wt.faces.filter(kt=>kt.cupboardDress).length,0)),o.dataset.fillCupboards=Ct.current?"1":"0"}o.dataset.ledAlpha=lt.current.toFixed(3),o.dataset.mainFade=vt.current.toFixed(3),o.dataset.hobOn=at.current.hob.join(","),o.dataset.openFronts=at.current.open.join(",");{let tt=window.__probeTag;if(tt){let dt=kt=>tt.startsWith("sw:")?kt.part==="switch"&&kt.label===tt:tt.startsWith("hob:")?kt.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let Qt=tt.split(":");return kt.part==="front"&&kt.unitId===Qt[1]&&kt.front===Number(Qt[2])})():!1,wt="";for(let kt of vi.current){if(!dt(kt.tag)||kt.pts.length<3)continue;let Qt=kt.pts.reduce((Fe,qe)=>Fe+qe[0],0)/kt.pts.length,_e=kt.pts.reduce((Fe,qe)=>Fe+qe[1],0)/kt.pts.length,ue=hs(vi.current,Qt,_e);if(ue&&dt(ue)){wt=Math.round(Qt)+","+Math.round(_e);break}}o.dataset.probeTagPx=wt}}{let tt=le.current.walls.filter(wt=>wt.isl).flatMap(wt=>wt.units||[])[0],dt=tt&&le.current.island&&le.current.island.kind!=="island"&&we.current==="orbit"&&Bt.current?Xi(tt.id,Bt.current):null;o.dataset.islUnitPx=dt?Math.round((dt[0]+dt[2])/2)+","+Math.round(dt[1]+(dt[3]-dt[1])*.12):""}we.current==="orbit"&&Bt.current&&(o.dataset.target=Bt.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(Bt.current.dist)),o.dataset.shadows=String(ae.current);{let tt=new Set(le.current.walls.filter(wt=>wt.isl).flatMap(wt=>(wt.units||[]).map(kt=>kt.id))),dt=b.objs.find(wt=>wt.unitId&&tt.has(wt.unitId)&&wt.fwd&&(le.current.walls.find(kt=>kt.isl==="front"),!0));o.dataset.islFwd=dt&&dt.fwd?Math.round((Math.atan2(dt.fwd[1],dt.fwd[0])*180/Math.PI+360)%360)+"":""}let pt=Bt.current&&$n.current?Bt.current.yaw-$n.current.yaw:0,mt=we.current==="orbit"&&!Wi.current&&!!Bt.current&&!!$n.current&&Bt.current.dist>$n.current.dist*.7&&Bt.current.elev<1&&Math.abs(Math.sin(pt))>.8,xt=typeof window<"u"&&window.innerWidth<600?.45:1,yt={fadeNear:mt,shadows:ae.current/100*xt,cutaway:we.current==="orbit",nice:!1,selected:Wi.current,accent:An.draftCopper,dark:X,lights:le.current.lights===!0||vt.current>.001,level:(le.current.lights===!0?Ji(le.current):Pt.current)/100*vt.current,ledAlpha:lt.current,fast:ti.current,walk:we.current==="walk",wire:Ue.current};if(!!_i.current&&!Ue.current)try{_i.current.render(b,it,yt,D,H,O),o.dataset.glActive="1",o.dataset.glDrawCalls=String(_i.current.drawCalls)}catch(tt){o.dataset.glActive="0",o.dataset.glErr="render:"+(tt?.message||String(tt))}else o.dataset.glActive="0",Pa.current&&(o.dataset.glErr=Pa.current);let Xt=o.dataset.glActive==="1";Xt&&ti.current?d.clearRect(0,0,D,H):vi.current=us(d,b,it,Xt?{...yt,glOverlay:!0}:yt);{let tt=Lp;o.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(dt=>dt[0])))+","+Math.round(Math.min(...tt.map(dt=>dt[1])))+","+Math.round(Math.max(...tt.map(dt=>dt[0])))+","+Math.round(Math.max(...tt.map(dt=>dt[1]))):""}o.__hits=vi.current,o.dataset.doorAnimMs=String(900),o.dataset.slideState=Object.keys(dn.current).map(tt=>tt+"="+Gi(dn.current[tt],0).toFixed(2)).join(","),o.dataset.openFrac=Object.keys(rl).map(tt=>tt+"="+rl[tt].toFixed(2)).join(",");{let tt=Ia.current;if(tt&&tt.id==="view3d-wrap"&&!_t&&!ut&&!h&&we.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(I.current?I.current.clientHeight:0)>tt.clientWidth*1.15){let wt=o.width/Math.max(1,o.clientWidth||tt.clientWidth),kt=1e9,Qt=-1e9,_e=1e9,ue=-1e9;for(let qe of vi.current)if(!(!qe.tag||!qe.tag.unitId))for(let tn of qe.pts)kt=Math.min(kt,tn[0]),Qt=Math.max(Qt,tn[0]),_e=Math.min(_e,tn[1]),ue=Math.max(ue,tn[1]);let Fe=I.current?I.current.clientHeight:tt.clientHeight;if(Qt>kt&&ue>_e&&Fe>0){let qe=tt.clientWidth,tn=Math.round(Math.max(Fe*.45,Math.min(Fe*.6,qe*((ue-_e)/(Qt-kt))*1.12)));jo.current=tn;let qn=typeof window<"u"&&window.innerWidth<600?Math.max(tn,Math.min(361,Math.round(Fe-120))):tn;Math.abs(qn-Qo.current)>3&&(Qo.current=qn,uf(qn))}}else Qo.current&&(Qo.current=0,uf(0))}if(o.__sizeLabs=[],Ef.current&&!Ue.current){let tt=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,dt=Cp(b,it,le.current.ceiling,Wi.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let wt=we.current==="walk",kt=Is.current==="big",Qt=[],_e=[];if(dt.slice().sort((ue,Fe)=>(Fe.unitId===Wi.current?1:0)-(ue.unitId===Wi.current?1:0)||Fe.pxW-ue.pxW).forEach(ue=>{let Fe=d.measureText(ue.text).width+12*tt,qe=20*tt,tn=ue.x,qn=ue.y;if(!(tn<0||tn>it.w||qn<0||qn>it.h)){{let qi=vi.current||[],Yi=null;for(let di=qi.length-1;di>=0;di--){let vn=qi[di].pts,cs=!1;for(let Ti=0,$i=vn.length-1;Ti<vn.length;$i=Ti++)vn[Ti][1]>qn!=vn[$i][1]>qn&&tn<(vn[$i][0]-vn[Ti][0])*(qn-vn[Ti][1])/(vn[$i][1]-vn[Ti][1]||1e-9)+vn[Ti][0]&&(cs=!cs);if(cs){Yi=qi[di].tag;break}}if(Yi&&Yi.unitId&&Yi.unitId!==ue.unitId||Yi&&!Yi.unitId&&Yi.part==="wall")return}wt&&(tn-Fe/2<200*tt&&qn+qe/2>it.h-120*tt||Is.current!=="off"&&tn-Fe/2<(kt?165:115)*tt&&qn-qe/2<(kt?135:95)*tt)||Qt.some(qi=>Math.abs(qi[0]-tn)<qi[2]+Fe/2+2&&Math.abs(qi[1]-qn)<qi[3]+qe/2+1)||(Qt.push([tn,qn,Fe/2,qe/2]),_e.push(ue))}}),d.restore(),dt=_e,dt.length&&!dt.some(ue=>/ x /.test(ue.text))){let ue=dt.reduce((Fe,qe)=>qe.pxW>Fe.pxW?qe:Fe);ue.full&&(ue.text=ue.full)}}dt.sort((wt,kt)=>wt.text.length-kt.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",o.__sizeLabs=dt.map(wt=>({x:wt.x/tt,y:wt.y/tt,unitId:wt.unitId,text:wt.text})),window.__unitBoxOf=wt=>Bt.current?Xi(wt,Bt.current):null,dt.forEach((wt,kt)=>{let Qt=d.measureText(wt.text).width+12*tt,_e=20*tt,ue=wt.x-Qt/2,Fe=wt.y-_e/2;if(d.fillStyle=X?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=X?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ue,Fe,Qt,_e,6*tt):d.rect(ue,Fe,Qt,_e),d.fill(),d.stroke(),d.fillStyle=X?"#fff":"#222",d.fillText(wt.text,wt.x,wt.y+1*tt),kt===0){let qe=d.getTransform?d.getTransform().a:1;o.dataset.sizeProbe=Math.round((ue+4*tt)*qe)+","+Math.round(wt.y*qe)}}),d.restore(),o.dataset.sizeLabels=String(dt.length),o.dataset.sizeText=dt.slice(0,12).map(wt=>wt.text).join("|")}else try{delete o.dataset.sizeLabels,delete o.dataset.sizeText,delete o.dataset.sizeProbe}catch{}let ce=()=>{let tt=Ou.current;if(!(!tt||tt===o)){for(let dt of Object.keys(o.dataset)){let wt=o.dataset[dt];tt.dataset[dt]!==wt&&(tt.dataset[dt]=wt)}for(let dt of Object.keys(tt.dataset))dt in o.dataset||delete tt.dataset[dt]}};{let tt=Ip(b,it),dt=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*dt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(wt=>{let kt=d.measureText("Boiler").width+12*dt,Qt=20*dt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(wt.x-kt/2,wt.y-Qt/2,kt,Qt),d.strokeRect(wt.x-kt/2,wt.y-Qt/2,kt,Qt),d.fillStyle="#1d1d1f",d.fillText("Boiler",wt.x,wt.y)}),d.restore(),o.__boilerLabs=tt.map(wt=>({x:wt.x/dt,y:wt.y/dt,unitId:wt.unitId})),o.dataset.boilerLabels=String(tt.length)}if(we.current==="walk"&&De.current&&!Ue.current){let tt=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,dt=Is.current;if(dt==="off"){d.restore?.(),ce();return}let wt=dt==="small",kt=o.clientWidth||360,Qt=De.current,_e=(wt?Math.min(100,kt*.28):150)*tt,ue=(wt?Math.min(80,kt*.22):120)*tt,Fe=kt>(o.clientHeight||0)?(kt-64)*tt-_e:10*tt,qe=10*tt,tn=b.bbox,qn=(_e-16*tt)/Math.max(1,tn[2]-tn[0]),qi=(ue-30*tt)/Math.max(1,tn[3]-tn[1]),Yi=Math.min(qn,qi),di=Te=>Fe+8*tt+(Te-tn[0])*Yi,vn=Te=>qe+20*tt+(Te-tn[1])*Yi;d.save(),d.fillStyle=X?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=X?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Fe,qe,_e,ue,8):d.rect(Fe,qe,_e,ue),d.fill(),d.stroke(),d.fillStyle=X?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",wt||d.fillText("You are here",Fe+8*tt,qe+4*tt),d.strokeStyle=X?"#ddd":"#444",d.lineWidth=2,d.beginPath(),b.segs.forEach(Te=>{Te.isl||(d.moveTo(di(Te.a[0]),vn(Te.a[1])),d.lineTo(di(Te.a[0]+Te.dir[0]*Te.len),vn(Te.a[1]+Te.dir[1]*Te.len)))}),d.stroke(),d.fillStyle=X?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",b.segs.forEach(Te=>{if(!Te.isl)return;let yl=600;d.beginPath(),d.moveTo(di(Te.a[0]),vn(Te.a[1])),d.lineTo(di(Te.a[0]+Te.dir[0]*Te.len),vn(Te.a[1]+Te.dir[1]*Te.len)),d.lineTo(di(Te.a[0]+Te.dir[0]*Te.len+Te.n[0]*yl),vn(Te.a[1]+Te.dir[1]*Te.len+Te.n[1]*yl)),d.lineTo(di(Te.a[0]+Te.n[0]*yl),vn(Te.a[1]+Te.n[1]*yl)),d.closePath(),d.fill()});let cs=di(Qt.pos[0]),Ti=vn(Qt.pos[1]),$i=Math.cos(Qt.yaw),qa=Math.sin(Qt.yaw),Ei=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Ei,d.beginPath(),d.moveTo(cs+$i*15*Ei,Ti+qa*15*Ei),d.lineTo(cs-$i*8*Ei-qa*9*Ei,Ti-qa*8*Ei+$i*9*Ei),d.lineTo(cs-$i*8*Ei+qa*9*Ei,Ti-qa*8*Ei-$i*9*Ei),d.closePath(),d.stroke(),d.fill(),d.restore()}ce()},sl=(0,$.useRef)(0);(0,$.useEffect)(()=>{let o=e.dress&&e.dress.led===!0?1:0,b=e.lights===!0?1:0;if(Math.abs(lt.current-o)<.001&&Math.abs(vt.current-b)<.001)return;let d=performance.now(),D=lt.current,H=vt.current;cancelAnimationFrame(sl.current);let O=B=>{let it=Math.min(1,(B-d)/300);lt.current=D+(o-D)*it,vt.current=H+(b-H)*it,zr(),it<1&&(sl.current=requestAnimationFrame(O))};return sl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(sl.current)},[e.dress&&e.dress.led,e.lights]);let Zn=()=>{Da.current||(Da.current=requestAnimationFrame(()=>{Da.current=0,zr()}))};mr.current=Zn;let Fa=(0,$.useRef)(Zn);Fa.current=Zn,(0,$.useEffect)(()=>{let o=()=>Fa.current();return window.addEventListener("millcut-repaint",o),()=>window.removeEventListener("millcut-repaint",o)},[]),(0,$.useEffect)(()=>{let o=xf.current;if(!wn||!o){yf(0);return}let b=()=>{yf(Math.round(o.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),H=document.getElementById("open-unit-btn");D0((D?D.getBoundingClientRect().height+4:0)+(H?H.getBoundingClientRect().height+4:0))};if(b(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(b);return d.observe(o),()=>d.disconnect()},[wn,!!A,n]),(0,$.useEffect)(()=>{let o=Ae.current;!o||kr.current||!Bt.current||bi.current||(Os(Z.current),Bt.current=Fs(o,le.current,Ee.current.w,tl(Ee.current.w,Ee.current.h)),$n.current={...Bt.current},Zn())},[B0]),(0,$.useEffect)(()=>{Zn()},[vr,Zt,ct,n,X,Y,ut,st,Nt,m,mf,Rs,wn,Xn,Wn,_t]),(0,$.useEffect)(()=>{let o=Ia.current;if(!o)return;let b=()=>{let D=Math.max(h?60:200,Math.round(o.clientWidth)),H=Math.max(h?60:200,Math.round(o.clientHeight));I0(O=>O.w===D&&O.h===H?O:{w:D,h:H})};b();let d=null;return typeof ResizeObserver<"u"?(d=new ResizeObserver(b),d.observe(o)):window.addEventListener("resize",b),()=>{d?d.disconnect():window.removeEventListener("resize",b)}},[xr,ut]),(0,$.useEffect)(()=>{let o=I.current;if(!o)return;let b=()=>{let D=window.innerWidth>=lf;if(Ie(mt=>mt===D?mt:D),ut){Ke(mt=>mt.w===o.clientWidth&&mt.h===o.clientHeight?mt:{w:o.clientWidth,h:o.clientHeight});return}if(h){Ke(mt=>mt.w===o.clientWidth&&mt.h===o.clientHeight?mt:{w:o.clientWidth,h:o.clientHeight});return}let H=o.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),B=window.visualViewport&&window.visualViewport.height||window.innerHeight,it=O&&getComputedStyle(O).display!=="none"&&!$a()?O.getBoundingClientRect().top:B,pt=Math.round(yn(Math.min(it,B)-(H-window.scrollY)-($a()?30:10),D?420:300,4e3));Ke(mt=>mt.w===o.clientWidth&&mt.h===pt?mt:{w:o.clientWidth,h:pt})};b(),window.addEventListener("resize",b);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(b),d.observe(o),o.parentElement&&d.observe(o.parentElement),!ut&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",b),d&&d.disconnect()}},[ut,xr,h]),(0,$.useEffect)(()=>()=>{Da.current&&cancelAnimationFrame(Da.current),bi.current&&cancelAnimationFrame(bi.current)},[]),(0,$.useEffect)(()=>{if(!h)return;Zn();let o=setTimeout(()=>{let b=Ia.current;!xr||!b||b.clientWidth<80||b.clientHeight<80?R&&R():Zn()},700);return()=>clearTimeout(o)},[h,xr]),(0,$.useEffect)(()=>()=>{$t&&URL.revokeObjectURL($t.url)},[$t]);let Mi=(o,b=700)=>{bi.current&&cancelAnimationFrame(bi.current);let d=Bt.current?{...Bt.current,target:[...Bt.current.target]}:o,D=performance.now(),H=O=>{let B=yS(yn((O-D)/b,0,1));Bt.current={target:[Jo(d.target[0],o.target[0],B),Jo(d.target[1],o.target[1],B),Jo(d.target[2],o.target[2],B)],yaw:_S(d.yaw,o.yaw,B),elev:Jo(d.elev,o.elev,B),dist:Jo(d.dist,o.dist,B)},ti.current=B<1,zr(),bi.current=B<1?requestAnimationFrame(H):0};bi.current=requestAnimationFrame(H)},H0=()=>{let o=De.current;if(o){let b=[Math.cos(o.pitch)*Math.cos(o.yaw),Math.cos(o.pitch)*Math.sin(o.yaw),Math.sin(o.pitch)];Bt.current={target:[o.pos[0]+b[0]*1500,o.pos[1]+b[1]*1500,o.pos[2]+b[2]*1500],yaw:Math.atan2(-b[1],-b[0]),elev:Math.asin(yn(-b[2],-1,1)),dist:1500}}ht("orbit"),we.current="orbit"},Xi=(o,b)=>{let d=Ae.current;if(!d)return null;let D=d.units.get(o);if(!D)return null;let H=ds(D.u,le.current.ceiling),O=le.current.walls[D.wi],B=d.segs.find(dt=>dt.wi===D.wi);if(!B)return null;let it=O&&kp(O.units||[],D.u)?{...H,height:Bp(le.current.ceiling)-H.bottom}:H,{w:pt,h:mt}=Ee.current,xt=wr(b,pt,mt),yt={...xt,oy:Pn.current,focal:xt.focal*yi.current},Wt=1e9,Xt=1e9,ce=-1e9,tt=-1e9;for(let dt of[D.u.from,D.u.from+D.u.width])for(let wt of[0,it.depth])for(let kt of[it.bottom,it.bottom+it.height]){let Qt=ja(yt,[B.a[0]+B.dir[0]*dt+B.n[0]*wt,B.a[1]+B.dir[1]*dt+B.n[1]*wt,kt]);if(!Qt)return null;Wt=Math.min(Wt,Qt[0]),ce=Math.max(ce,Qt[0]),Xt=Math.min(Xt,Qt[1]),tt=Math.max(tt,Qt[1])}return[Wt,Xt,ce,tt]},Af=(o,b)=>{let{w:d,h:D}=Ee.current,H=Ae.current&&Ae.current.units.get(b);if(!H)return o;let O=yh(H.u.kind),B={...o,elev:O?Math.min(o.elev,.14):o.elev},it=D/2+Pn.current,pt=36,mt=D-Math.max(8,D-it-(it-pt));for(let xt=0;xt<6;xt++){let yt=Xi(b,B);if(!yt)break;let Wt=Math.max((yt[2]-yt[0])/((nn?.6:.9)*d),(yt[3]-yt[1])/Math.max(60,2*Math.min(it-pt,mt-it)*(nn?2*Math.min(it-pt,mt-it)<240?.97:.86:.98)));if(!isFinite(Wt)||Wt<=0||(B={...B,dist:Math.max(600,Math.min(o.dist*(nn?3:1.05),B.dist*Wt))},Math.abs(Wt-1)<.03))break}return B},MS=o=>{for(let b of le.current.walls){let d=(b.units||[]).find(D=>D.id===o);if(d)return yh(d.kind)}return!1},Rf=(0,$.useRef)(!1);(0,$.useEffect)(()=>{!n&&!ui.current&&ki("")},[n]);let Hu=o=>{let b=Ae.current;if(!b)return;let d=Up(b,o,le.current);if(!d)return;let{w:D,h:H}=Ee.current,O=!!o.unitId&&o.part!=="legs"&&o.part!=="plinth"&&Math.min(D,H)<500,B=O?Af(d,o.unitId):d;La.current=O?{id:o.unitId,f0:d}:null,Fr(null),we.current==="walk"&&H0(),!ui.current&&Bt.current&&(ui.current={...Bt.current}),rs(!0),ki(R0(le.current,o)),kr.current=!0,Mi(B)};(0,$.useEffect)(()=>{if(!a||ui.current&&La.current&&La.current.id===a)return;let o=le.current.walls.findIndex(d=>(d.units||[]).some(D=>D.id===a));if(o<0)return;let b=setTimeout(()=>Hu({part:"unit",unitId:a,wi:o,label:"",wide:!0}),30);return()=>clearTimeout(b)},[a]);let Cf=()=>{Fr(null);let o=ui.current||$n.current;ui.current=null,rs(!1),ki(""),o&&Mi(o),f&&f()},Vu=()=>{ui.current=null,rs(!1),ki(""),f&&f()},SS=()=>{let o=Ae.current;o&&we.current!=="walk"&&(ui.current||(kr.current=!0,Fr(null),Os(Z.current),Mi(Fs(o,le.current,Ee.current.w,tl(Ee.current.w,Ee.current.h)),600)))};jt.current=o=>{let b=le.current;o==="main"?s(b.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ji({lights:!0,lightLevel:b.lightLevel})||100}):o==="led"?s({dress:{...b.dress||{},led:!fp(b)}}):o==="pend"&&s({dress:{...b.dress||{},pendants:!dp(b)}})};let V0=o=>{let b=Ae.current;b&&(kr.current=!0,Fr(o),Mi(Dp(b,le.current,o,Ee.current.w,Ee.current.h),600))},Gu=()=>{Fr(null),ui.current=null,rs(!1),ki("");let o=Ae.current;if(o){if(we.current==="walk"){De.current=Sl(o,le.current),Br.current=Ka,zr();return}Os(Z.current),$n.current=Fs(o,le.current,Ee.current.w,tl(Ee.current.w,Ee.current.h)),kr.current=!1,Mi($n.current)}},G0=()=>{let o=le.current,b=Hp(o).filter(D=>Op(D.unit.kind)&&D.unit.kind!=="filler"),d=b.find(D=>D.unit.id===Wi.current)||b[0];if(!d){M("Add a base unit first, then Look under shows its legs.");return}M(""),Hu({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Dn=(0,$.useRef)(new Map),Xe=(0,$.useRef)(null),Wu=(0,$.useRef)(null),Si=(0,$.useRef)(0),Xu=(0,$.useRef)({vx:0,vy:0,t:0,x:0,y:0}),as=(0,$.useRef)(0),al=o=>{let b=Or.current.getBoundingClientRect();return{x:o.clientX-b.left,y:o.clientY-b.top}},If=o=>{let b=Ae.current;if(!b)return o;let d=1500,D=b.bbox;return[yn(o[0],D[0]-d,D[2]+d),yn(o[1],D[1]-d,D[3]+d),yn(o[2],0,le.current.ceiling)]},ol=(o,b,d,D)=>{let H=wr({...o,target:b},Ee.current.w,Ee.current.h),O=o.dist/(H.focal*yi.current);return If([b[0]-H.r[0]*d*O+H.u[0]*D*O,b[1]-H.r[1]*d*O+H.u[1]*D*O,b[2]-H.r[2]*d*O+H.u[2]*D*O])},Pf=(o,b,d,D,H,O)=>{let B=Ee.current.w,it=Ee.current.h,pt=wr({...o,target:b,dist:d},B,it),mt=H-B/2,xt=O-it/2-Pn.current,yt=(d-D)/(pt.focal*yi.current);return If([b[0]+(pt.r[0]*mt-pt.u[0]*xt)*yt,b[1]+(pt.r[1]*mt-pt.u[1]*xt)*yt,b[2]+(pt.r[2]*mt-pt.u[2]*xt)*yt])},ll=()=>{let o=Bt.current;if(!o)return null;let b=wr(o,Ee.current.w,Ee.current.h);return Pn.current||yi.current<1?{...b,oy:Pn.current,focal:b.focal*yi.current}:b},Lf=(o,b)=>{Xu.current={vx:0,vy:0,t:0,x:o.x,y:o.y},Xe.current={x:o.x,y:o.y,t:performance.now(),moved:b,o:Bt.current?{...Bt.current}:void 0,k:De.current?{...De.current,pos:[...De.current.pos]}:void 0}},W0=()=>{let o=[...Dn.current.values()];if(o.length<2)return;let b=Bt.current;Xe.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y)||1,mx:(o[0].x+o[1].x)/2,my:(o[0].y+o[1].y)/2,dist:b?b.dist:3e3,fov:Br.current,target:b?[...b.target]:[0,0,0]}}},X0=o=>{bi.current&&(cancelAnimationFrame(bi.current),bi.current=0),Si.current&&(cancelAnimationFrame(Si.current),Si.current=0,ti.current=!1),kr.current=!0,Fr(null);try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}let b=al(o);if(Dn.current.set(o.pointerId,b),ti.current=!0,bt.current&&(clearTimeout(bt.current),bt.current=0),Ht.current=!1,Dn.current.size===1&&o.pointerType!=="mouse"&&(bt.current=window.setTimeout(()=>{bt.current=0;let d=Xe.current;d&&!d.moved&&!d.grab&&Dn.current.size===1&&Rt(b.x,b.y)&&(Ht.current=!0,Xe.current=null)},550)),Dn.current.size===1){Lf(b,!1);let d=L&&we.current==="orbit"&&Bt.current?hs(vi.current,b.x,b.y):null;if(d&&Xe.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let D=Ae.current,H=wr(Bt.current,Ee.current.w,Ee.current.h),O=Bt.current.dist/(H.focal*yi.current),B=0;if(d.part==="shelf"||d.part==="seam")B=-O/Math.max(.35,H.u[2]);else{let pt=D.units.get(d.unitId),mt=pt?pt.seg:null,xt=mt&&Math.hypot(mt.dx,mt.dy)||1,yt=mt?(H.r[0]*mt.dx+H.r[1]*mt.dy)/xt:0;B=Math.abs(yt)<.25?0:O/yt}let it=L("start",d);it!=null&&(Xe.current.grab={tag:d,v0:it,k:B,axis:d.part==="divider"?"x":"z"},B||Q("Turn the view to face the unit to move this divider"),o.preventDefault&&o.preventDefault())}if(Xe.current&&!Xe.current.grab&&U&&n&&we.current==="orbit"&&Bt.current&&!(o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey))){let D=hs(vi.current,b.x,b.y),H=Xi(n,Bt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&le.current.walls.some(B=>!!B.isl&&(B.units||[]).some(it=>it.id===n));if(D&&(D.unitId===n||O)&&U.ok(n)){let B=le.current.walls.flatMap(yt=>yt.units||[]).find(yt=>yt.id===n),it=B&&(B.kind==="wall"||B.kind==="wfiller")?1800:450,pt=ll(),mt=null,xt=it;if(pt)for(let yt of[450,it,900,1400,1800,2e3]){let Wt=Qa(pt,b.x,b.y,yt);if(Wt){mt=Wt,xt=yt;break}}Xe.current.mv={p0:mt||[0,0],sx:b.x,sy:b.y,on:!1,z:xt,screen:!mt}}}if(Xe.current&&!Xe.current.grab&&!Xe.current.mv&&te.current.on&&we.current==="orbit"&&Bt.current&&!(o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey))){let D=hs(vi.current,b.x,b.y),H=D&&D.part==="person"&&D.unitId?te.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(H){let O=ll(),B=H.h*.5,it=O?Qa(O,b.x,b.y,B):null;it&&(Xe.current.fig={id:H.id,p0:it,x0:H.x,y0:H.y,z:B,sx:b.x,sy:b.y,on:!1})}}o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey)&&Xe.current&&(Xe.current.pan=!0)}else W0()},Df=(0,$.useRef)(0),q0=o=>{if(!Dn.current.has(o.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-Df.current<16)return;Df.current=O}let b=al(o);bt.current&&Xe.current&&Xe.current.moved&&(clearTimeout(bt.current),bt.current=0),Dn.current.set(o.pointerId,b);let d=Xe.current;if(!d)return;if(Dn.current.size>=2&&d.pinch){let O=[...Dn.current.values()],B=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,it=B/d.pinch.d;if(we.current==="orbit"&&Bt.current){let pt=Ae.current,mt=Bt.current,xt=yn(d.pinch.dist/it,350,pt.radius*6+4e3),yt=Pf(mt,d.pinch.target,d.pinch.dist,xt,d.pinch.mx,d.pinch.my);mt.dist=xt;let Wt=(O[0].x+O[1].x)/2-d.pinch.mx,Xt=(O[0].y+O[1].y)/2-d.pinch.my;mt.target=ol(mt,yt,Wt,Xt)}else if(De.current&&Ae.current){let pt=d.pinch.last??d.pinch.d;Bu.current(De.current,Ae.current,(B-pt)*6),d.pinch.last=B,Br.current=Ka}Zn();return}let D=b.x-d.x,H=b.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(b.x-d.fig.sx,b.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,o.preventDefault&&o.preventDefault();let O=ll(),B=O?Qa(O,b.x,b.y,d.fig.z):null,it=Ae.current;if(B&&it){let pt=Math.round(d.fig.x0+(B[0]-d.fig.p0[0])),mt=Math.round(d.fig.y0-(B[1]-d.fig.p0[1]));if(wp(it,pt,mt,e.ceiling,150)){let xt=te.current;te.current={...xt,figs:xt.figs.map(yt=>yt.id===d.fig.id?{...yt,x:pt,y:mt}:yt)},gt(te.current)}}return}if(d.mv&&U){if(!d.mv.on&&Math.hypot(b.x-d.mv.sx,b.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,o.preventDefault&&o.preventDefault();let O=ll(),B=null;if(d.mv.screen||!O){let it=Wi.current,pt=Ae.current,mt=it&&pt?pt.units.get(it):void 0,xt=mt&&pt?pt.segs.find(yt=>yt.wi===mt.wi):void 0;if(O&&xt&&mt){let yt=mt.u.from+mt.u.width/2,Wt=ds(mt.u,le.current.ceiling),Xt=Wt.bottom+Wt.height/2,ce=ja(O,[xt.a[0]+xt.dir[0]*yt,xt.a[1]+xt.dir[1]*yt,Xt]),tt=ja(O,[xt.a[0]+xt.dir[0]*(yt+100),xt.a[1]+xt.dir[1]*(yt+100),Xt]);if(ce&&tt){let dt=tt[0]-ce[0],wt=tt[1]-ce[1],kt=Math.hypot(dt,wt)||1,Qt=((b.x-d.mv.sx)*dt+(b.y-d.mv.sy)*wt)/kt*(100/kt);B=U.move(xt.dir[0]*Qt,-xt.dir[1]*Qt)}}}else{let it=Qa(O,b.x,b.y,d.mv.z||450);it&&(B=U.move(it[0]-d.mv.p0[0],-(it[1]-d.mv.p0[1])))}B!==null&&Q(B),Zn();return}if(d.grab){if(!d.moved&&Math.hypot(D,H)>4&&(d.moved=!0),!d.moved||!d.grab.k||!L)return;let O=d.grab.v0+(d.grab.axis==="z"?H:D)*d.grab.k,B=L("move",d.grab.tag,O);B!=null&&Q(d.grab.tag.part==="seam"?Ut(d.grab.tag,B):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(B)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(D,H)>8&&(d.moved=!0),!!d.moved){if(ti.current=!0,d.pan&&we.current==="orbit"&&Bt.current&&d.o)Bt.current.target=ol(Bt.current,d.o.target,D,H);else if(we.current==="orbit"&&Bt.current&&d.o){Bt.current.yaw=d.o.yaw-D*w0,Bt.current.elev=yn(d.o.elev+H*T0,E0,A0);let O=performance.now(),B=Xu.current;if(B.t&&O-B.t>0){let it=O-B.t;B.vx=B.vx*.5+(b.x-B.x)/it*.5,B.vy=B.vy*.5+(b.y-B.y)/it*.5}B.t=O,B.x=b.x,B.y=b.y}else De.current&&d.k&&(De.current.yaw=d.k.yaw+D*.005,De.current.pitch=yn(d.k.pitch+H*.004,-1.1,1.1));Zn()}},Y0=(o,b)=>{bf.current=[o,b];let d=hs(vi.current,o,b);if(d&&d.part==="person")return;if(d&&d.part==="switch"){jt.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=le.current.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let mt of Object.keys(dn.current)){if(dn.current[mt].to!==1||mt===O.id+"#s"+d.front)continue;let xt=bf.current;if(!xt)break;let yt=(Or.current?.__hits||[]).filter(Xt=>Xt.tag&&Xt.tag.unitId===mt.slice(0,mt.lastIndexOf("#s"))&&Xt.tag.part==="front"&&"#s"+Xt.tag.front===mt.slice(mt.lastIndexOf("#s"))&&Xt.pts.length>=3),Wt=Xt=>{let ce=!1;for(let tt=0,dt=Xt.length-1;tt<Xt.length;dt=tt++){let[wt,kt]=Xt[tt],[Qt,_e]=Xt[dt];kt>xt[1]!=_e>xt[1]&&xt[0]<(Qt-wt)*(xt[1]-kt)/(_e-kt)+wt&&(ce=!ce)}return ce};if(yt.some(Xt=>Wt(Xt.pts))){dn.current[mt]={from:Gi(dn.current[mt],1),to:0,t0:ss(),ms:900},Ua(),r(d.wi,d.unitId);return}}let B=O.id+"#s"+d.front,it=Gi(dn.current[B],0),pt=(dn.current[B]?dn.current[B].to:0)===1;dn.current[B]={from:it,to:pt?0:1,t0:ss(),ms:900},Ua(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ae.current&&Ae.current.units.get(d.unitId);O&&O.u.kind==="hob"&&J(B=>B.includes(d.unitId)?B.filter(it=>it!==d.unitId):[...B,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&le.current.walls[d.wi]?.isl){let O=le.current.walls.map((B,it)=>[B,it]).filter(([B])=>!!B.isl&&(B.units||[]).length);if(O.length){let[B,it]=O.find(([,pt])=>pt===d.wi)||O[0];Rf.current=!0,r(it,B.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(Wi.current&&!y&&we.current==="orbit"){Vu();return}_t||de("peek");return}let D=d.wi!==void 0&&d.wi>=0&&!!(le.current.walls[d.wi]&&le.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Rf.current=D,D)return;if(!d.unitId){Hu(d);return}if(kr.current=!0,ki(R0(le.current,d)),!(typeof window<"u"&&window.innerWidth<lf)){let O=d.unitId;setTimeout(()=>$0(O),420)}},$0=o=>{let b=Bt.current;if(!b||we.current!=="orbit"||bi.current)return;let d=Xi(o,b);if(!d)return;let{w:D}=Ee.current,H=Ee.current.h/2+Pn.current,O=40,B=2*H-12;try{let Wt=document.getElementById("unit-pop"),Xt=Or.current;if(Wt&&Xt){let ce=Wt.getBoundingClientRect().top-Xt.getBoundingClientRect().top-8;ce>O+40&&(B=Math.min(B,ce))}}catch{}let it=(d[0]+d[2])/2,pt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>D-12||d[3]<O||d[1]>B||it<.1*D||it>.9*D||d[3]>B+4||d[1]<O-4&&d[3]-d[1]<B-O))return;if(d[3]>B&&d[1]-(d[3]-B)>=O&&d[2]>=12&&d[0]<=D-12&&it>=.1*D&&it<=.9*D){Mi({...b,target:ol(b,b.target,0,B-d[3])},450);return}let xt=D/2-it,yt=Math.min(Math.max(H-pt,-.5*(B-O)),.5*(B-O));Mi({...b,target:ol(b,b.target,xt,yt)},450)},Z0=()=>{if(we.current==="walk"&&De.current&&Ae.current){let d=De.current,D=d.pos[0]+Math.cos(d.yaw)*900,H=d.pos[1]+Math.sin(d.yaw)*900;xh(Ae.current,le.current,D,H)&&(De.current={...d,pos:[D,H,d.pos[2]]},zr());return}let o=Bt.current,b=$n.current;!o||!b||Mi({...o,dist:o.dist<b.dist*.3?b.dist:o.dist*.5},350)},J0=(o,b)=>{Si.current&&cancelAnimationFrame(Si.current);let d=Math.max(-2.5,Math.min(2.5,o)),D=Math.max(-2.5,Math.min(2.5,b)),H=performance.now();ti.current=!0;let O=B=>{let it=Bt.current,pt=Math.min(40,B-H);if(H=B,!it||we.current!=="orbit"){Si.current=0,ti.current=!1;return}it.yaw-=d*pt*w0,it.elev=yn(it.elev+D*pt*T0,E0,A0);let mt=Math.exp(-pt/260);if(d*=mt,D*=mt,zr(),Math.hypot(d,D)<.02){Si.current=0,ti.current=!1,Zn();return}Si.current=requestAnimationFrame(O)};Si.current=requestAnimationFrame(O)},Nf=o=>{if(bt.current&&(clearTimeout(bt.current),bt.current=0),Ht.current){Ht.current=!1,Dn.current.delete(o.pointerId),Xe.current=null;return}if(o.pointerType==="mouse"&&o.button===2&&Xe.current&&!Xe.current.moved&&Dn.current.size===1){let B=al(o);Dn.current.delete(o.pointerId),Xe.current=null,Rt(B.x,B.y);return}let b=Dn.current.size;Dn.current.delete(o.pointerId),Dn.current.size===0&&ti.current&&(ti.current=!1,Zn());let d=Xe.current;if(b>=2){let B=[...Dn.current.values()];B.length===1?Lf(B[0],!0):Xe.current=null;return}if(Xe.current=null,d&&d.fig&&d.fig.on){ph(te.current);return}if(d&&d.mv&&d.mv.on&&U){U.end(o.type!=="pointercancel"),setTimeout(()=>Q(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&b===1&&we.current==="orbit"&&Bt.current&&o.type!=="pointercancel"){let B=Xu.current;performance.now()-B.t<90&&Math.hypot(B.vx,B.vy)>.25&&J0(B.vx,B.vy)}if(d&&d.grab&&L){L("end",d.grab.tag),setTimeout(()=>Q(""),1200),!d.moved&&o.type!=="pointercancel"&&L("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||o.type==="pointercancel")return;let D=al(o),H=performance.now(),O=Wu.current;if(O&&H-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){Wu.current=null,as.current&&(clearTimeout(as.current),as.current=0),Z0();return}Wu.current={x:D.x,y:D.y,t:H},as.current&&clearTimeout(as.current),as.current=window.setTimeout(()=>{as.current=0,Y0(D.x,D.y)},260)};(0,$.useEffect)(()=>{let o=Or.current;if(!o)return;let b=d=>{if(d.preventDefault(),we.current==="orbit"&&Bt.current){let D=Bt.current,H=o.getBoundingClientRect(),O=yn(D.dist*Math.exp(d.deltaY*.0012),350,4e4);D.target=Pf(D,D.target,D.dist,O,d.clientX-H.left,d.clientY-H.top),D.dist=O}else De.current&&Ae.current&&(Bu.current(De.current,Ae.current,-d.deltaY*2.5),Br.current=Ka);Fa.current()};return o.addEventListener("wheel",b,{passive:!1}),()=>o.removeEventListener("wheel",b)},[xr]),(0,$.useEffect)(()=>{let o=Or.current;if(!o)return;let b=d=>{d.cancelable&&d.preventDefault()};return o.addEventListener("touchmove",b,{passive:!1}),o.addEventListener("gesturestart",b,{passive:!1}),o.addEventListener("gesturechange",b,{passive:!1}),()=>{o.removeEventListener("touchmove",b),o.removeEventListener("gesturestart",b),o.removeEventListener("gesturechange",b)}},[xr]),(0,$.useEffect)(()=>()=>{Si.current&&cancelAnimationFrame(Si.current)},[]);let cl=(0,$.useRef)(0);Bu.current=(o,b,d)=>ul(o,b,d);let ul=(o,b,d)=>{let D=(O,B)=>xh(b,le.current,O,B),H=!D(o.pos[0],o.pos[1]);for(let O of[1,.5,.25]){let B=d*O,it=[[Math.cos(o.yaw)*B,Math.sin(o.yaw)*B],[Math.cos(o.yaw)*B,0],[0,Math.sin(o.yaw)*B],...[.5,-.5,1,-1].map(pt=>[Math.cos(o.yaw+pt)*B*.8,Math.sin(o.yaw+pt)*B*.8])];for(let pt=0;pt<it.length;pt++){let[mt,xt]=it[pt];if(Math.abs(mt)+Math.abs(xt)<.01)continue;let yt=o.pos[0]+mt,Wt=o.pos[1]+xt;if(D(yt,Wt)||H&&!D(o.pos[0],o.pos[1])&&Math.hypot(mt,xt)>0){if(pt>0&&pt<=2&&d>0){let ce=Math.atan2(xt,mt)-o.yaw;ce=Math.atan2(Math.sin(ce),Math.cos(ce)),o.yaw+=ce*.5}return o.pos=[yt,Wt,o.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let B=d*.6,it=Math.cos(o.yaw+O)*B,pt=Math.sin(o.yaw+O)*B;if(D(o.pos[0]+it,o.pos[1]+pt))return o.pos=[o.pos[0]+it,o.pos[1]+pt,o.pos[2]],o.yaw+=O*.5,!0}return!1},K0=()=>{if(cl.current)return;let o=performance.now(),b=d=>{let D=Math.min(.05,(d-o)/1e3);o=d;let H=De.current,O=Ae.current;if(!H||!O||gr.current.size===0){cl.current=0;return}gr.current.has("left")&&(H.yaw+=1.5*D),gr.current.has("right")&&(H.yaw-=1.5*D);let B=(gr.current.has("fwd")?1:0)-(gr.current.has("back")?1:0);B&&ul(H,O,1e3*D*B),zr(),cl.current=requestAnimationFrame(b)};cl.current=requestAnimationFrame(b)},Oa=(o,b)=>{if(b){let d=De.current;d&&Ae.current&&we.current==="walk"&&!gr.current.has(o)&&(o==="left"?d.yaw+=.2:o==="right"?d.yaw-=.2:o==="fwd"?ul(d,Ae.current,250):o==="back"&&ul(d,Ae.current,-380),zr()),gr.current.add(o),K0()}else gr.current.delete(o)},hl=(o,b)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[o.key];!D||we.current!=="walk"||(o.preventDefault(),Oa(D,b))},qu=(0,$.useRef)(hl);qu.current=hl,(0,$.useEffect)(()=>{if(ct!=="walk")return;let o=D=>{let H=D.target;return!!H&&(H.tagName==="INPUT"||H.tagName==="TEXTAREA"||H.tagName==="SELECT"||H.isContentEditable||H.tagName==="CANVAS")},b=D=>{o(D)||qu.current(D,!0)},d=D=>{o(D)||qu.current(D,!1)};return window.addEventListener("keydown",b),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",d),gr.current.clear()}},[ct]);let Q0=o=>{o!==ct&&(ki(""),rs(!1),ui.current=null,o==="walk"&&Ae.current&&!De.current&&(De.current=Sl(Ae.current,le.current)),ht(o))},wS=()=>{!vr||!Bt.current||(qt(!0),setTimeout(()=>{try{let H=document.createElement("canvas");H.width=2400,H.height=1630;let O=H.getContext("2d"),B=Ja(e,{legs:et,lights:K,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:ft}),it=ct==="orbit"?wr(Bt.current,2400,1500):Ml(De.current,2400,1500,Br.current),pt={shadows:ae.current/100,cutaway:ct==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:K,level:Y/100,scale:2},mt=!1;if(_i.current&&!Ue.current)try{let yt=_i.current.capture(B,it,pt,2400,1500);O.drawImage(yt,0,0,2400,1500),us(O,B,it,{...pt,glOverlay:!0,glKeep:!0}),mt=!0,requestAnimationFrame(()=>mr.current&&mr.current())}catch{mt=!1}mt||us(O,B,it,pt),window.__millcutPicGl=mt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let xt=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(xt,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${Bs(e.finishes,"fronts")} \xB7 Worktop: ${Bs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${Bs(e.finishes,"splashback")}`:""} \xB7 ${et?"Legs":"Plinth"}${K?` \xB7 Lights ${Y}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=An.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),H.toBlob(yt=>{if(qt(!1),!yt){M("Sorry, this phone couldn't make the picture.");return}let Wt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ee({url:URL.createObjectURL(yt),blob:yt,name:`millcut-${Wt}.png`}),window.__millcutPic={blob:yt,name:`millcut-${Wt}.png`},M("")},"image/png")}catch{qt(!1),M("Sorry, this phone couldn't make the picture.")}},30))},Ba=()=>{let o=Or.current;if(!o||!vr||!Bt.current||pe)return;let d=Math.max(200,o.clientWidth||Zt.w),D=Math.max(150,o.clientHeight||Zt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,B=Math.min(2,O/Math.max(d,D)),it=Math.round(d*B),pt=Math.round(D*B),mt=ct==="orbit"?wr({...Bt.current},it,pt):Ml({...De.current},it,pt,Br.current),xt={legs:et,lights:K,inside:!1,finishes:e.finishes,dark:!1,openId:a||null,openFronts:l,fillCupboards:ft},yt=++Ze.current,Wt=rm(e,Ah(et,K,ft));Ce.current={cam:mt,W:it,H:pt,opts:xt,dopts:{shadows:ae.current/100,cutaway:ct==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:K,level:Y/100,scale:B},extra:Ah(et,K,ft)},oi(!0),M("");let Xt=()=>{Ze.current===yt&&(oi(!1),M("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Ze.current!==yt)return;let ce;try{ce=Ja(e,xt)}catch{Xt();return}setTimeout(()=>{if(Ze.current===yt)try{let tt=document.createElement("canvas");tt.width=it,tt.height=pt;let dt=tt.getContext("2d");if(!dt){Xt();return}let wt={shadows:ae.current/100,cutaway:ct==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:K,level:Y/100,scale:B},kt=!1;if(_i.current&&!Ue.current)try{let Qt=_i.current.capture(ce,mt,wt,it,pt);dt.drawImage(Qt,0,0,it,pt),us(dt,ce,mt,{...wt,glOverlay:!0,glKeep:!0}),kt=!0,requestAnimationFrame(()=>mr.current&&mr.current())}catch{kt=!1}kt||us(dt,ce,mt,wt),window.__millcutPicGl=kt,setTimeout(()=>{Ze.current===yt&&tt.toBlob(Qt=>{if(Ze.current!==yt)return;if(!Qt){Xt();return}let _e=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";We(ue=>(ue&&URL.revokeObjectURL(ue.url),{url:URL.createObjectURL(Qt),blob:Qt,name:`millcut-render-${_e}.png`,w:it,h:pt,hash:Wt})),oi(!1)},"image/png")},0)}catch{Xt()}},20)},20))},dl=(0,$.useRef)([]);dl.current=ze;let ka=()=>{dl.current.forEach(o=>URL.revokeObjectURL(o.url)),dl.current=[],Gn([]),li(null)},j0=()=>{Le&&(dl.current.forEach(o=>{o.url!==Le.url&&URL.revokeObjectURL(o.url)}),Gn([Le]),He(!0))},tx=o=>new Promise((b,d)=>{let D=Ce.current;if(!D){d(new Error("no render"));return}try{let H=o==="open"?nm(e):e,O=Ja(H,{...D.opts,openId:null,openFronts:[]}),B=document.createElement("canvas");B.width=D.W,B.height=D.H;let it=B.getContext("2d");if(!it){d(new Error("no canvas"));return}let pt=us(it,O,D.cam,D.dopts)||[],mt=new Set;pt.forEach(yt=>{let Wt=yt.tag&&yt.tag.unitId;Wt&&!mt.has(Wt)&&yt.pts.some(([Xt,ce])=>Xt>=0&&Xt<=D.W&&ce>=0&&ce<=D.H)&&mt.add(Wt)});let xt={};(O.appFaces||[]).forEach(yt=>{mt.has(yt.unitId)&&(xt[yt.kind]=(xt[yt.kind]||0)+1)}),B.toBlob(yt=>yt?b({blob:yt,inFrame:[...mt],drawn:xt}):d(new Error("blob")),"image/png")}catch(H){d(H)}}),fl=async o=>{let b=[];for(let d of o.images)try{b.push(d.dataUri?dm(d.dataUri):await(await fetch(d.url)).blob())}catch{}return b},Uf=async o=>{if(!Kt||Ln)return;Tn(""),rn("");let b=Cl();if(!b){Tn(lm);return}if(typeof navigator<"u"&&navigator.onLine===!1){Tn(cm);return}let d=Ce.current;if(!d||Rh(Kt.hash,e,d.extra)){Tn(sm);return}let D=xe,H=Th(D).calls;if(o!==!0){let it=om(H);if(it){rn(it);return}}be(!0);let O=!!d.opts.lights,B=async(it,pt,mt)=>{let xt=await hm(it),yt=await um({job:e,image:xt,key:b,prompt:pt,n:mt});return yt.ok&&Il()&&am(1),yt};try{let it=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",pt=Xt=>/png/.test(Xt.type)?"png":"jpg",mt=[],xt={mode:D,prompts:[],drawn:[],named:[]},yt=async(Xt,ce)=>{let tt=await tx(Xt),dt=Eh(e,{mode:Xt,lights:O,inFrame:tt.inFrame});return xt.prompts.push(dt),xt.drawn.push(tt.drawn),xt.named.push(im(e,Xt,tt.inFrame).byKind),{cap:tt,prompt:dt,r:await B(tt.blob,dt,ce)}};if(D==="closed"||D==="open"){let{r:Xt}=await yt(D);if(!Xt.ok){Tn(Xt.msg);return}mt=(await fl(Xt)).map(ce=>({blob:ce}))}else{let Xt=D==="compare"?1:void 0,[ce,tt]=await Promise.all([yt("closed",Xt),yt("open",Xt)]),dt=[ce.r,tt.r].find(kt=>!kt.ok),wt=null;if(D==="compare"){let kt=await pm(ce.cap.blob,tt.cap.blob),Qt=Eh(e,{mode:"side",lights:O,inFrame:ce.cap.inFrame,inFrameOpen:tt.cap.inFrame});xt.prompts.push(Qt);let _e=await B(kt,Qt,1);if(_e.ok){let ue=await fl(_e);ue[0]&&(wt=await mm(ue[0]))}else if(!dt){Tn(_e.msg);return}}if(dt&&!wt){Tn(dt.msg);return}if(!dt){let kt=await fl(ce.r),Qt=await fl(tt.r);for(let _e=0;_e<Math.min(kt.length,Qt.length);_e++)mt.push({blob:await fm(kt[_e],Qt[_e]),label:D==="compare"?"Two renders joined":void 0})}wt&&mt.unshift({blob:wt,label:"One render, both halves"}),dt&&Tn("Only the one-render picture came back: "+dt.msg)}window.__millcutAiLast=xt;let Wt=mt.map((Xt,ce)=>({url:URL.createObjectURL(Xt.blob),blob:Xt.blob,label:Xt.label,name:`millcut-ai-render-${it}${D==="closed"?"":"-"+D}${mt.length>1?"-"+(ce+1):""}.${pt(Xt.blob)}`}));if(!Wt.length){Tn("Couldn't make the AI picture. Try again.");return}ka(),He(!1),Gn(Wt),li(Wt[0])}catch{Tn("Couldn't make the AI picture. Try again.")}finally{be(!1)}},ex=()=>{ka(),He(!1),Tn(""),rn(""),Ba()},nx=()=>{He(!1),ka(),be(!1),Tn(""),Ze.current++,oi(!1),We(o=>(o&&URL.revokeObjectURL(o.url),null))},pl=typeof navigator<"u"?navigator:{},TS=(()=>{if(!$t||!pl.canShare||typeof File>"u")return!1;try{return pl.canShare({files:[new File([$t.blob],$t.name,{type:"image/png"})]})}catch{return!1}})(),Ff=o=>{o&&Kp(o.blob,o.name,"Kitchen design")},Of=o=>{o&&(window.__millcutExports=[...window.__millcutExports||[],{name:o.name,supplier:!1,labels:[],blob:o.blob}],Mh(o.name,o.blob,o.blob&&o.blob.type||"image/png"))},[Bf,kf]=(0,$.useState)(!1),[Yu,ix]=(0,$.useState)(!0),[$u,rx]=(0,$.useState)(!1),sx=async()=>{if(!Kt)return;let o=[...Yu?Ph(e.finishes):[],...$u?["Coating: "+_h(e.finishes,e.walls.flatMap(b=>b.units||[]))]:[]];try{let b=o.length?await vm(Kt.blob,o):Kt.blob,d=Kt.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:o,blob:b}],Mh(d,b,b.type||"image/png"),kf(!1)}catch{M("Sorry, this phone couldn't make the supplier picture.")}},ES=()=>Ff($t),AS=()=>Of($t),wi=!!Le&&!Be,ax=(()=>{let o=Le||Kt;if(wi)return!1;if(o&&Jp())return!0;if(!o||!pl.canShare||typeof File>"u")return!1;try{return pl.canShare({files:[new File([o.blob],o.name,{type:o.blob.type||"image/png"})]})}catch{return!1}})();if((0,$.useEffect)(()=>{if(_t||ge!=="half"){ln&&Ge(!1);return}let o=document.getElementById("three-body"),b=()=>{let D=document.getElementById("three-body"),H=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;Ge(O=>O===H?O:H)};b();let d=setTimeout(b,300);return o&&o.addEventListener("scroll",b,{passive:!0}),()=>{clearTimeout(d),o&&o.removeEventListener("scroll",b)}}),(0,$.useEffect)(()=>{if(!Kt)return;let o=()=>{let d=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!d||!D)return;let H=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,B=document.getElementById("tab-bar"),it=B&&getComputedStyle(B).display!=="none"?B.getBoundingClientRect():null,pt=it&&it.top>O/2?Math.min(O,it.top):O,mt=Math.max(0,-H.top),xt=Math.round(Math.min(H.bottom,pt)-Math.max(0,H.top));xt>=200&&Math.round(H.height)-xt>1?(d.style.bottom="auto",d.style.top=mt+"px",d.style.height=xt+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};o();let b=setTimeout(o,250);return window.addEventListener("resize",o),window.addEventListener("scroll",o,{passive:!0}),()=>{clearTimeout(b),window.removeEventListener("resize",o),window.removeEventListener("scroll",o)}},[Kt,Le]),!xr||!vr)return(0,w.jsx)("div",{style:{color:S.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let ox={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},_n=44,[br,Zu]=(0,$.useState)(!1),[Ju,lx]=(0,$.useState)(70);(0,$.useEffect)(()=>{let o=document.getElementById("zoom-stack-3d"),b=o&&o.parentElement?o.parentElement.offsetWidth:0,d=o?o.offsetWidth:0,D=b&&d>b*.5?0:d;Math.abs(D-Ju)>1&&lx(D)});let Qe=!_t&&!h&&Zt.w>=280,Nn={width:52,height:52,borderRadius:26,border:"none",background:X?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:S.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},ml=(o,b,d)=>(0,w.jsx)("button",{type:"button","aria-label":d,style:{...Nn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),Oa(o,!0)},onPointerUp:()=>Oa(o,!1),onPointerLeave:()=>Oa(o,!1),onPointerCancel:()=>Oa(o,!1),children:b}),RS=e.walls.some(o=>(o.units||[]).length>0),zf={width:44,height:44,borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,color:S.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Ku=o=>s({lights:!0,lightLevel:yn(Math.round(o),0,100)}),cx=(0,w.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,w.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:zf,onClick:()=>Ku(Y%10===0?Y-10:Math.floor(Y/10)*10),children:"\u2212"}),(0,w.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:Y,"aria-label":"Light brightness","aria-valuetext":`${Y}%`,onChange:o=>Ku(+o.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:zf,onClick:()=>Ku(Math.floor(Y/10)*10+10),children:"+"})]}),Qu=typeof window<"u"&&window.innerHeight<700,os=typeof window<"u"&&window.innerHeight<500,Hf=()=>{c&&c(),kr.current=!0},Vf=(0,$.useRef)(null),[za,ux]=(0,$.useState)(44),ju=(0,$.useRef)(null),[Gf,Wf]=(0,$.useState)(!1);(0,$.useEffect)(()=>{let o=ju.current;if(!o){Wf(!1);return}let b=0,d=()=>{let O=o.scrollWidth-o.clientWidth-o.scrollLeft>2;Wf(B=>B===O?B:O)};d();let D=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)};o.addEventListener("scroll",D,{passive:!0});let H=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(H){H.observe(o);for(let O of Array.from(o.children))H.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(b),o.removeEventListener("scroll",D),H&&H.disconnect(),window.removeEventListener("resize",D)}}),(0,$.useEffect)(()=>{if(!mn)return;let o=Vf.current;if(!o)return;let b=0,d=()=>{let H=Math.round(o.getBoundingClientRect().height);H>0&&ux(O=>Math.abs(O-H)>1?H:O)};d();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)}):null;return D&&D.observe(o),window.addEventListener("resize",d),()=>{cancelAnimationFrame(b),D&&D.disconnect(),window.removeEventListener("resize",d)}});let cn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:S.font.family},Xf=e.walls.flatMap((o,b)=>(o.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:b}))).map((o,b)=>({...o,n:b+1})),th=(o,b)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(D=>D.id===o?{...D,...b}:D)}))}),qf=(o,b)=>s({finishes:{...e.finishes||Ki,[o]:b}}),[eh,Yf]=(0,$.useState)(0);(0,$.useEffect)(()=>{if(_t){Yf(0);return}let o=()=>{let O=document.getElementById("zoom-extra-3d"),B=O&&O.parentElement;if(!B)return;let it=B.getBoundingClientRect().top,pt=0;for(let xt of["tab-tip","top-bar"]){let yt=document.getElementById(xt);if(!yt)continue;let Wt=yt.getBoundingClientRect();Wt.height>0&&Wt.bottom>it&&Wt.top<it+120&&(pt=Math.max(pt,Wt.bottom))}let mt=Math.max(0,Math.round(pt-it));Yf(xt=>Math.abs(xt-mt)>1?mt:xt)};o();let b=setTimeout(o,400);window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);let d=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(o)}):null,H=document.getElementById("tab-tip");return D&&H&&D.observe(H),()=>{cancelAnimationFrame(d),clearTimeout(b),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),D&&D.disconnect()}});let ls={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:S.fill.secondary,color:S.text.primary,fontSize:16,fontWeight:600,fontFamily:S.font.family,cursor:"pointer"},je=o=>({...ls,display:"inline-flex",alignItems:"center",gap:6,border:o?`2px solid ${S.text.accent}`:"2px solid transparent",background:o?S.fill.accentSubtle:S.fill.secondary}),Mr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},nh=_t&&!h&&ct==="orbit",hx=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),mn=nh&&(Zt.h>=480||hx),Sr=mn&&Zt.w>0&&Zt.w<760&&Zt.h<480,Hr=!_t&&!h&&!ut&&Qe&&typeof window<"u"&&window.innerHeight>=window.innerWidth;Z.current=mn&&!Sr?10+za+12:0,Np(mn?Sr?56:62:0),Sr&&!Vi&&(Pn.current=14),(0,$.useEffect)(()=>{let o=Bt.current,b=$n.current;if(!o||!b||o.dist!==b.dist||o.yaw!==b.yaw||o.elev!==b.elev)return;let d=Ae.current;if(!d)return;Os(Z.current);let D=Fs(d,le.current,Ee.current.w,tl(Ee.current.w,Ee.current.h));Bt.current=D,$n.current={...D},Zn()},[mn,za]);let Ha=(o,b,d)=>{let D=_t?Kn===o:bn===o||o==="lights"&&bn==="view";return(0,w.jsxs)("div",{id:`ctl-group-${o}`,role:"group","aria-label":b,"data-active":D?"1":"0",style:{display:_t||D?"block":"none",marginTop:!_t&&o==="lights"?12:void 0,borderBottom:_t?`1px solid ${S.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,w.jsxs)("button",{type:"button",id:`ctl-menu-${o}`,className:"ctl-menu-heading","aria-expanded":D,onClick:()=>un(H=>H===o?null:o),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:S.text.primary,fontSize:15.5,fontWeight:700,fontFamily:S.font.family,textAlign:"left"},children:[(0,w.jsx)("span",{children:b}),(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:S.text.secondary},children:D?"\u25BE":"\u25B8"})]}):o==="lights"?(0,w.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:S.text.primary},children:b}):null,!_t||D?(0,w.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},o)},$f=(0,w.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[Ha("colours","Colours",(0,w.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Wp.filter(({key:o})=>e.side!=="wardrobe"||o!=="worktop"&&o!=="splashback").map(({key:o,label:b})=>[o==="floor"?(0,w.jsx)(Zp,{finishes:e.finishes,onPick:d=>qf(o,d)},o):(0,w.jsx)(ym,{surface:o,label:b,finishes:e.finishes,wrap:!0,onPick:d=>qf(o,d)},o),o==="fronts"||o==="ends"?(0,w.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:o==="fronts"?"Front coating":"End panel coating"}),(0,w.jsx)("select",{id:o==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":o==="fronts"?"Front coating":"End panel coating",value:Gp(e.finishes,o==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||Ki,[o==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Vp.map(d=>(0,w.jsx)("option",{value:d.id,children:d.label},d.id))})]},o+"-coat"):null,o==="worktop"?(0,w.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),qp.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":vh(e)===d,onClick:()=>s({wtBoard:d}),style:je(vh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,o==="worktop"?(0,w.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),rp.map(d=>(0,w.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":lh(e)===d,onClick:()=>s({wtT:d}),style:je(lh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,o==="worktop"?(0,w.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,w.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:je((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Xf.length?(0,w.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,w.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),Xf.map(({o,wi:b,n:d})=>{let D=yp(o);return(0,w.jsxs)("div",{"data-door":o.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,w.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",Ya(b),": ",(dh.find(H=>H.v===D.col)||{label:"Your colour"}).label]}),(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[El(dh,H=>H.label).map(H=>(0,w.jsx)("button",{type:"button","data-leaf-pick":H.v,"aria-pressed":D.col===H.v,"aria-label":H.label+" door",title:H.label,onClick:()=>th(o.id,{leafCol:H.v}),style:{width:44,height:44,borderRadius:10,background:H.hex,cursor:"pointer",border:D.col===H.v?"3px solid "+S.text.accent:"1px solid "+S.border.strong,padding:0}},H.v)),(0,w.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,w.jsx)("input",{id:"door-hex-"+o.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:H=>th(o.id,{leafCol:H.target.value}),style:{width:44,height:44,padding:2}})]}),(0,w.jsx)("button",{type:"button","data-grain-btn":o.id,"aria-pressed":D.grain,onClick:()=>th(o.id,{grain:D.grain?void 0:!0}),style:je(D.grain),children:"Wood grain"})]})]},o.id)})]}):null]})),Ha("view","View",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,w.jsx)(bh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ct,onChange:o=>Q0(o)}),(0,w.jsx)(zs,{label:"Reset view",onClick:Gu}),(0,w.jsx)(Hs,{label:"Show inside",value:Mt,onChange:At}),Vi?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(zs,{label:"Open wardrobe",onClick:Na}),(0,w.jsx)(zs,{label:"Close wardrobe",onClick:Sf}),(0,w.jsx)(Hs,{id:"ward-elev-toggle",label:"Inside elevation",value:_r,onChange:Cs})]}):null,(0,w.jsx)(Hs,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:ft,onChange:Lt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,w.jsx)(Hs,{label:"Show sizes",value:!!i,onChange:o=>t(o)}):null,(0,w.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,w.jsx)("span",{style:{fontSize:14,fontWeight:600,color:S.text.primary},children:"Base"}),(0,w.jsx)(bh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:et?"legs":"plinth",onChange:o=>s({legs:o==="legs"})}),(0,w.jsx)("span",{style:{fontSize:13,color:S.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),et?(0,w.jsx)(zs,{label:"Look under",onClick:G0}):null,(0,w.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,w.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,w.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:S.text.primary,strokeWidth:"1.6"}),(0,w.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:S.text.secondary,opacity:".5"})]}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,color:S.text.primary},children:"Shadows"}),(0,w.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Nt===0,onClick:()=>rt(0),style:je(Nt===0),children:"Off"}),(0,w.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Nt===Us,onClick:()=>rt(Us),style:je(Nt===Us),children:"Soft"}),(0,w.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Nt,"aria-label":"Shadow strength","aria-valuetext":Nt+"%",onChange:o=>rt(+o.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,w.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:S.text.secondary,minWidth:36},children:[Nt,"%"]})]}),m?(0,w.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":st,title:"Wireframe: show edges only",onClick:()=>Tt(!st),style:je(st),children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:S.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),Ha("people","People",(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,w.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,w.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,w.jsx)(Hs,{label:"People for scale",value:Ot.on,onChange:o=>It(o)})}),(0,w.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:S.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,w.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:_l.map(o=>{let b=Ot.figs.filter(d=>d.type===o.type).length;return(0,w.jsxs)("button",{type:"button",id:"people-add-"+o.type,"data-count":b,"aria-label":"Add a "+o.label.toLowerCase()+" ("+b+" now)",disabled:Ot.figs.length>=fh,style:{...ls,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ae.current,D=d?bl(d,Ot.figs,e.ceiling):{x:0,y:0},H={id:Math.random().toString(36).slice(2,8),type:o.type,x:Math.round(D.x),y:Math.round(D.y),h:o.h};Vt({on:!0,figs:[...Ot.figs,H]})},children:["+ ",o.label,b?(0,w.jsxs)("span",{style:{fontWeight:700,color:S.text.accent},children:[" \xB7 ",b]}):null]},o.type)})}),Ot.figs.length?(0,w.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:Ot.figs.map(o=>(0,w.jsxs)("div",{"data-fig":o.id,"data-type":o.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,w.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:vl(o,Ot.figs)}),(0,w.jsx)("input",{id:"people-h-"+o.id,type:"text",inputMode:"numeric","aria-label":vl(o,Ot.figs)+" height in mm",defaultValue:String(o.h),onFocus:b=>b.target.select(),onBlur:b=>{let d=Math.round(Number(b.target.value));isFinite(d)&&d>=bp&&d<=Mp?Vt({...Ot,figs:Ot.figs.map(D=>D.id===o.id?{...D,h:d}:D)}):b.target.value=String(o.h)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,boxSizing:"border-box"}},o.id+"-"+o.h),(0,w.jsx)("span",{style:{fontSize:13,color:S.text.secondary},children:"mm"}),(0,w.jsx)("button",{type:"button",id:"people-del-"+o.id,"aria-label":"Delete "+vl(o,Ot.figs),style:ls,onClick:()=>{let b=Ot.figs.filter(d=>d.id!==o.id);Vt({...Ot,figs:b,on:b.length?Ot.on:!1})},children:"Delete"})]},o.id))}):null,(0,w.jsxs)("details",{id:"people-src",children:[(0,w.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:S.text.secondary},children:"Where the starting sizes come from"}),(0,w.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:S.text.secondary},children:_l.map(o=>(0,w.jsxs)("li",{children:[o.label," ",o.h," mm: ",o.src]},o.type))})]})]})]})})),Ha("lights","Lights",(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[nh?null:(0,w.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":K,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(K?{lights:!1}:{lights:!0,lightLevel:Ji({lights:!0,lightLevel:e.lightLevel})||100}),style:je(K),children:[(0,w.jsx)(C0,{on:K,color:S.text.primary})," ",K?`Under-cabinet lights: On \xB7 ${Y}%`:"Under-cabinet lights: Off"]}),cx,(0,w.jsxs)("div",{style:{width:"100%"},children:[(0,w.jsx)(Rl,{id:"lp-main",label:"Room lights",on:K,onChange:()=>jt.current("main")}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)(Qp,{dress:e.dress,hasIsland:hp(e),onChange:o=>s({dress:o})}),(0,w.jsx)("div",{style:{height:8}}),(0,w.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+S.border.default,background:"transparent",color:S.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),Ha("picture","Picture",(0,w.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[nh?(0,w.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,w.jsx)(zs,{id:"make-picture-btn",label:pe?"Making picture\u2026":"Make picture",variant:"primary",disabled:pe,onClick:Ba}),(0,w.jsxs)("div",{style:{fontSize:14,color:S.text.secondary},children:["Draws this view as a finished picture you can save or share",m?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),dx=(0,w.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":v,"aria-controls":"three-ctl",onClick:()=>W(!v),style:{...je(v),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,w.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,w.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:S.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),v?"Hide controls":"Controls"]}),fx=o=>{let b=performance.now();Sn.current={y:o.clientY,h:el,cur:el,vy:0,lastY:o.clientY,lastT:b,moved:!1,from:ge}},px=o=>{let b=Sn.current;if(!b)return;let d=o.clientY-b.y;if(!b.moved){if(Math.abs(d)<8)return;b.moved=!0;try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}}let D=performance.now();b.vy=(o.clientY-b.lastY)/Math.max(1,D-b.lastT),b.lastY=o.clientY,b.lastT=D,b.cur=yn(b.h-d,Ra,Uu),re(b.cur)},Zf=(o,b)=>{let d=Sn.current;if(Sn.current=null,!d||!d.moved)return;Re.current=!0,setTimeout(()=>{Re.current=!1},0);let D;!b&&d.vy>.5?D="peek":!b&&d.vy<-.5?D=d.from==="peek"?"half":"full":D=[["peek",Ra],["half",hf],["full",Uu]].reduce((O,B)=>Math.abs(B[1]-d.cur)<Math.abs(O[1]-d.cur)?B:O)[0],de(D),re(null)},mx=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],gl=o=>o==="lights"||o==="picture",Va=sn&&(ge!=="peek"||!!y),Ls=!_t&&!h?(0,w.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":v||Va?"1":"0","data-snap":ge,"data-phone-sheet":Va?"1":"0",style:sn&&(Va||!jn)?{position:"fixed",inset:0,display:Va?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:S.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:S.font.family,color:S.text.primary}:jn?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Ca?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:S.bg.base,borderRadius:16,border:"1px solid "+S.border.default,overscrollBehavior:"contain",fontFamily:S.font.family,color:S.text.primary}:{position:"absolute",left:0,right:0,bottom:gf,height:Jt!==null?Jt:el,display:Ca?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:S.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Jt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:S.font.family,color:S.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",onPointerDown:fx,onPointerMove:px,onPointerUp:o=>Zf(o),onPointerCancel:o=>Zf(o,!0),style:{flex:"0 0 auto",touchAction:"none",userSelect:"none",WebkitUserSelect:"none"},children:[(0,w.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":v,"aria-controls":"three-body","aria-label":v?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Re.current||de(ge==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,w.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:S.border.strong}})}),(0,w.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:Zt.w<353||sn?"wrap":void 0},children:[mx.map(([o,b])=>(0,w.jsx)("button",{type:"button",id:`ctl-chip-${o}`,hidden:gl(o),"aria-hidden":gl(o)?"true":void 0,tabIndex:gl(o)?-1:void 0,"aria-pressed":ge!=="peek"&&bn===o,onClick:()=>{Re.current||(Oe(o),ge==="peek"&&de("half"))},style:{...je(ge!=="peek"&&bn===o),...gl(o)?{display:"none"}:{},flex:Zt.w<353||sn?"1 1 22%":"1 1 0",minWidth:sn?64:Zt.w<353?44:0,minHeight:44,justifyContent:"center",padding:sn?"0 8px":"0 2px",fontSize:Zt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+S.border.default},children:b},o)),(0,w.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Re.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...je(!1),flex:Zt.w<353||sn?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:Zt.w<420?13:15,border:"1px solid "+S.border.default},children:"+ Add"}),ge!=="peek"||sn?(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Re.current||de("peek")},style:{...je(!1),flex:sn?"1 1 100%":"0 0 44px",minWidth:44,minHeight:sn?56:44,justifyContent:"center",padding:0,fontSize:sn?18:20,fontWeight:700},children:sn?"Done":"\xD7"}):null]})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:ge==="half"&&ln&&Jt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:ge==="peek"&&Jt===null&&!jn?"none":"block"},children:$f}),ge==="half"&&ln&&Jt===null?(0,w.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+S.border.default,background:S.bg.base},children:(0,w.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Re.current||de("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+S.border.default,background:S.fill.secondary,color:S.text.primary,fontFamily:S.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,Ga=Math.max(Ts,Math.floor((Et.w||1200)*.5)),Vr=yn(Hn,Ts,Ga),Ds=o=>{let b=Math.round(yn(o,Ts,Ga));Vn(b),Je("millcut-3d-panel-w",String(b))},gx=o=>{let b=o.shiftKey?80:20;o.key==="ArrowLeft"||o.key==="ArrowUp"?(o.preventDefault(),Ds(Vr+b)):o.key==="ArrowRight"||o.key==="ArrowDown"?(o.preventDefault(),Ds(Vr-b)):o.key==="Home"?(o.preventDefault(),Ds(Ts)):o.key==="End"?(o.preventDefault(),Ds(Ga)):(o.key==="Enter"||o.key===" "||o.key==="Escape")&&(o.preventDefault(),W(!1))},xx=_t&&!h?(0,w.jsxs)(w.Fragment,{children:[Mn?(0,w.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Ts,"aria-valuemax":Ga,"aria-valuenow":Math.round(Vr),onKeyDown:gx,onPointerDown:o=>{Pe.current={x:o.clientX,w:Vr,cur:Vr};try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerMove:o=>{let b=Pe.current;b&&(b.cur=yn(b.w-(o.clientX-b.x),Ts,Ga),Vn(b.cur))},onPointerUp:()=>{let o=Pe.current;Pe.current=null,o&&Ds(o.cur)},onPointerCancel:()=>{let o=Pe.current;Pe.current=null,o&&Ds(o.cur)},onDoubleClick:()=>W(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,w.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:S.border.strong}})]}):(0,w.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>W(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:16,fontWeight:700,fontFamily:S.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,w.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Mn?"1":"0","data-width":Math.round(Vr),style:{display:Mn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Vr)}px`,width:Math.round(Vr),minWidth:0,boxSizing:"border-box",background:S.bg.base,border:`1px solid ${S.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:S.font.family,color:S.text.primary},children:[(0,w.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${S.border.default}`},children:[(0,w.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,w.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([o,b])=>(0,w.jsx)("button",{type:"button",id:"jump-"+o,onClick:()=>{o==="people"&&!te.current.on&&It(!0),un(o);let d=document.getElementById("ctl-group-"+o);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...ls,minHeight:44,padding:"0 8px",fontSize:14},children:b},o))}),(0,w.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>W(!1),style:{...ls,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,w.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:$f})]})]}):null,hi=xi&&n&&vr?vr.units.get(n):null,yx=o=>{As(!0),window.setTimeout(()=>{let b=document.getElementById("unit-panel-3d");if(!b)return;let d=[...b.querySelectorAll("label")].find(it=>o.test((it.textContent||"").trim())&&it.querySelector("input, select, button")),D=d?d.querySelector("input, select, button"):null,H=D||[...b.querySelectorAll("div, span")].find(it=>it.children.length===0&&o.test((it.textContent||"").trim()));if(!H)return;if(H.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||H,B=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+S.text.accent,window.setTimeout(()=>{O.style.boxShadow=B},1200)},60)},Ns=(o,b,d,D)=>(0,w.jsxs)("button",{type:"button",id:"side-chip-"+o,onClick:()=>yx(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+S.border.default,background:S.fill.secondary,color:S.text.primary,fontFamily:S.font.family,cursor:"pointer",textAlign:"left"},children:[(0,w.jsx)("span",{style:{fontSize:12,color:S.text.secondary,lineHeight:"14px"},children:b}),(0,w.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},o),_x=xi?(0,w.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":Ur?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:yn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:S.bg.base,border:"1px solid "+S.border.default,borderRadius:14,overflow:"hidden",fontFamily:S.font.family,color:S.text.primary,animation:"side-in .18s ease-out"},children:[(0,w.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+S.border.default},children:[(0,w.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:hi?"Unit "+to(e,hi.u.id)+" \xB7 "+wl(hi.u):"Unit"}),(0,w.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":Ur,onClick:()=>As(!Ur),style:{...ls,fontSize:14},children:Ur?"Fewer options":"All options"}),(0,w.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>Vu(),style:{...ls,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),hi?(()=>{let o=ds(hi.u,e.ceiling),b=(hi.u.fittings||[]).length+zp(hi.u,e.ceiling);return(0,w.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+S.border.default},children:[Ns("width","Width",Math.round(hi.u.width)+" mm",/^Width/),Ns("height","Height",Math.round(o.height)+" mm",/^Height/),Ns("depth","Depth",Math.round(o.depth)+" mm",/^Depth/),ch(hi.u.kind)&&!uh(hi.u)?null:(0,w.jsxs)(w.Fragment,{children:[Ns("style","Door style",op(sp(e,hi.u)),/Door style|Doors and drawers/),Ns("handle","Handle",lp(ap(e,hi.u)),/Handle|Doors and drawers/)]}),Ns("extras","Extras",b?b+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:y})})]}):null,Wa=!!(U&&n&&!F&&ct==="orbit"&&U.ok(n)),Xa=_t&&!h&&ct==="orbit",ih=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,rh={width:ih,height:ih,minWidth:ih,opacity:.9},Jf=(0,w.jsxs)("div",{id:"zoom-extra-3d","data-cover":eh,style:Hr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+eh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,w.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":K?"Turn lights off":"Turn lights on",title:K?"Turn lights off":"Turn lights on","aria-pressed":K,onClick:()=>s(K?{lights:!1}:{lights:!0,lightLevel:Ji({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Nn,width:"auto",minWidth:_n,height:_n,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:K?S.fill.primary:S.bg.base,color:K?S.text.onPrimary:S.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,w.jsx)("span",{children:K?"Turn lights off":"Turn lights on"})]}),(0,w.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:pe,onClick:Ba,style:{...Nn,width:"auto",minWidth:_n,height:_n,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[pe?"\u2026":"\u{1F4F7}",(0,w.jsx)("span",{children:"Picture"})]})]}),Kf=(0,w.jsxs)("div",{id:"zoom-stack-3d","data-slim":Qe?"1":"0","data-edge":Xa?"1":void 0,style:Hr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:Xa?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Qe?6:10,bottom:(Qe?6:10)+(nn?ci+(ut?0:pr):wn&&!Hi&&!En?(Xn?Xn+14:66)+Wn:Wn),display:"flex",flexDirection:Qe&&!h?"column":h||Qe||!_t?"row":"column",flexWrap:Qe&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Qe&&!h?Math.max(96,Zt.h-58-((Qe?6:10)+(nn?ci+(ut?0:pr):wn&&!Hi&&!En?(Xn?Xn+14:66)+Wn:Wn))):void 0,gap:Qe||!_t?3:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:Xa?{...Nn,...rh,fontSize:19}:Qe?{...Nn,width:_n,height:_n,fontSize:_n<44?16:19,opacity:.9}:Nn,onClick:()=>{let o=Bt.current;o&&Mi({...o,dist:Math.max(350,o.dist/1.4)},250)},children:"+"}),(0,w.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:Xa?{...Nn,...rh,fontSize:19}:Qe?{...Nn,width:_n,height:_n,fontSize:_n<44?16:19,opacity:.9}:Nn,onClick:()=>{let o=Bt.current;o&&Mi({...o,dist:Math.min(4e4,o.dist*1.4)},250)},children:"\u2212"}),(0,w.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:Xa?{...Nn,...rh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Qe?{...Nn,width:_n,height:_n,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Nn,fontSize:13,fontWeight:700},onClick:Gu,children:"Reset"}),!_t&&!h&&(n||z)?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":K?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":K,onClick:()=>s(K?{lights:!1}:{lights:!0,lightLevel:Ji({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Nn,width:_n,height:_n,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:K?S.fill.primary:S.bg.base,color:K?S.text.onPrimary:S.text.primary},children:"\u{1F4A1}"}),(0,w.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:pe,onClick:Ba,style:{...Nn,width:_n,height:_n,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:pe?"\u2026":"\u{1F4F7}"})]}):null]}),Qf=ct==="orbit"&&!h&&!(z&&!_t)?(0,w.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Hr?{display:nn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:mn?{position:"absolute",left:10,bottom:10+(wn&&!En?Xn?Xn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Qe?{position:"absolute",left:6,bottom:6+(nn?ci+(ut?0:pr):wn&&!Hi&&!En?(Xn?Xn+14:66)+Wn:Wn),display:nn&&Zt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(nn?ci+(ut?0:pr):wn&&!Hi&&!En?(Xn?Xn+14:66)+Wn:Wn)+56,display:nn&&Zt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Sr?(0,w.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":br,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Zu(o=>!o),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:br?S.fill.primary:S.bg.base,color:br?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:["Views ",br?"\u25B4":"\u25BE"]}):null,Qe&&!h?(0,w.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":br,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Zu(o=>!o),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:br?S.fill.primary:S.bg.base,color:br?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer",order:2},children:["Views ",br?"\u25B4":"\u25BE"]}):null,!Qe&&!Sr||h||br?(0,w.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([o,b])=>(0,w.jsx)("button",{type:"button",id:`view-${o}`,"aria-pressed":Ta===o,onClick:d=>{V0(o),Zu(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${b.toLowerCase()}`,style:{minWidth:_n,height:_n,padding:Qe?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Qe?.95:1,background:Ta===o?S.fill.primary:S.bg.base,color:Ta===o?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:b},o))}):null]}):null,jf=(0,w.jsxs)("div",{id:"unit-pop",ref:xf,"data-docked":En?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Ju+16),bottom:10+Wn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:S.bg.base,border:`1px solid ${S.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:S.font.family,...En?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Hi?{left:"auto",right:Math.max(56,Ju+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[En&&(hn||Wa)?(0,w.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[hn?(0,w.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:S.fill.secondary,fontSize:14,fontWeight:600,color:S.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:hn}):null,Wa?(0,w.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:S.fill.primary,color:S.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!_t||Zt.h<500?(0,w.jsx)("button",{type:"button",id:"unit-back-btn",onClick:()=>Cf(),style:{...cn,flex:"1 1 45%",minHeight:48,fontSize:15,fontWeight:700,whiteSpace:"normal",lineHeight:"18px"},children:"\u2190 Back to whole kitchen"}):null,p&&n?(0,w.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>p(n),style:{...cn,flex:"1 1 45%",minHeight:48,fontSize:15,fontWeight:700,whiteSpace:"normal",lineHeight:"18px"},children:"Open this unit"}):null,Vi?(0,w.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...cn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Na,children:"Open wardrobe"}):null,Vi?(0,w.jsx)("button",{type:"button",id:"change-inside-btn",style:{...cn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:ku,children:"Change the inside"}):null,(0,w.jsx)("button",{type:"button",id:"open-all-btn",style:{...cn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:Hf,children:"Open all"}),(0,w.jsx)("button",{type:"button",id:"close-all-btn",style:{...cn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,w.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...cn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{zi(!1),g&&g()},children:"Edit"}),(0,w.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...cn,position:Hi||En?En?"absolute":"static":"absolute",top:4,right:4,width:Hi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>Vu(),children:"\xD7"}),A?(0,w.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:A}):null]}),vx=(0,w.jsxs)("div",{ref:Ia,id:ut?"view3d-wrap-full":"view3d-wrap","data-port-h":jn?Aa:void 0,style:jn?{position:"relative",flex:"0 0 auto",height:Aa,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:0,width:"100%",overflow:"hidden"},children:[(0,w.jsx)("canvas",{ref:Ou,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:ut?0:12,pointerEvents:"none"}}),(0,w.jsx)("canvas",{"data-open":new Set((l||[]).map(o=>o.slice(0,o.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Or,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:Zt.w,height:Zt.h,borderRadius:ut?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:X0,onPointerMove:q0,onPointerUp:Nf,onPointerCancel:Nf,onKeyDown:o=>hl(o,!0),onKeyUp:o=>hl(o,!1),onContextMenu:o=>o.preventDefault()}),(0,w.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),z?(()=>{let o=e.walls.flatMap(xt=>xt.units||[]).find(xt=>xt.id===z.id);if(!o)return null;let b=ch(o.kind)&&!uh(o),d=Math.max(160,Math.min(280,Zt.w-16)),D=Math.max(8,Math.min(Zt.w-d-8,z.x+8)),H=Math.max(120,Zt.h-16),O=Math.max(8,Math.min(Zt.h-8-Math.min(H,b?220:400),z.y+8)),B=Math.max(100,Zt.h-O-8),it=(xt,yt)=>{let Wt=0,Xt=[];G(tt=>{let dt=up(tt,z.id,xt,yt);return Wt=dt.n,Xt=dt.kept,dt.job});let ce=()=>Xt.length?" Kept its own "+(xt==="handle"?"handle":"style")+": "+Xt.map(tt=>"unit "+to(e,tt)).join(", ")+".":"";setTimeout(()=>q({...z,done:(xt==="handle"?"Handles":xt==="height"?"Handle height":"Door style")+" copied to "+(yt==="all"?"every unit":yt+" units")+" ("+Wt+")."+ce()+" Undo puts it back."}),0)},pt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:14,cursor:"pointer"},mt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,w.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":o.id,onPointerDown:xt=>xt.stopPropagation(),"data-app":b?"1":void 0,style:{position:"absolute",left:D,top:O,width:d,maxHeight:B,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:S.bg.base,border:"1px solid "+S.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,w.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",to(e,o.id)," \xB7 ",wl(o)]}),(0,w.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>q(null),style:{...pt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),P?P(o.id):null,z.done&&z.done!=="remove?"?(0,w.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:S.text.secondary},children:z.done}):null,b?(0,w.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,w.jsx)("div",{style:{fontSize:14,color:S.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{q(null);let xt=e.walls.findIndex(yt=>(yt.units||[]).some(Wt=>Wt.id===o.id));r(xt,o.id)},style:pt,children:"Colour, type or size\u2026"}),(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(z.done!=="remove?"){q({...z,done:"remove?"});return}let xt=o.id;q(null),G(yt=>({...yt,walls:yt.walls.map(Wt=>({...Wt,units:(Wt.units||[]).filter(Xt=>Xt.id!==xt)}))}))},style:{...pt,color:S.text.danger||S.text.primary},children:z.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(b?[]:["handle","height","door"]).map(xt=>(0,w.jsxs)("div",{children:[(0,w.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:xt==="handle"?"Use this handle on":xt==="height"?"Use this handle height on":"Use this door style on"}),(0,w.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:mt.map(([yt,Wt])=>(0,w.jsx)("button",{type:"button",role:"menuitem","data-what":xt,"data-group":yt,onClick:()=>it(xt,yt),style:pt,children:Wt},yt))})]},xt)),b?null:(0,w.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{q(null);let xt=e.walls.findIndex(yt=>(yt.units||[]).some(Wt=>Wt.id===o.id));r(xt,o.id)},style:pt,children:"Change just this unit\u2026"})]})})():null,!ut&&!h?(0,w.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>zt(!0),style:{position:"absolute",top:_t?8:10+eh,right:sn?98:10,minWidth:44,height:44,padding:_t?"0 12px":"0 10px",borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,color:S.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,w.jsx)(jp,{color:S.text.primary}),(0,w.jsx)("span",{children:"Full view"})]}):null,hn&&!mf&&!En?(0,w.jsx)("div",{id:"focus-label",style:{position:"absolute",left:is&&Qe&&!h?116:10,top:mn?10+za+8:_t&&!h&&ct==="orbit"?62:10,right:mn&&Wa?"auto":is&&!(Qe&&!h)?ut?122:176:ut?10:58,maxWidth:mn&&Wa?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:S.font.family,background:X?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:S.text.primary,pointerEvents:"none"},children:hn}):null,is?(0,w.jsx)("button",{type:"button",id:"back-btn",onClick:Cf,style:{...Nn,position:"absolute",...Qe&&!h?{left:10}:{right:ut?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,jn?null:Ls,pe&&!Kt?(0,w.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:S.fill.primary,color:S.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:S.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,Kt?(0,w.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:ut?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,w.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,w.jsx)("img",{id:"render-img",src:(Le||Kt).url,"data-ai":Le?"1":void 0,alt:Le?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":Kt.w,"data-h":Kt.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Ln?(0,w.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:S.fill.primary,color:S.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,w.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:S.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,wi&&ze.length>1?(0,w.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:ze.map((o,b)=>(0,w.jsx)("button",{type:"button",id:`ai-pick-${b+1}`,role:"radio","aria-checked":!!Le&&Le.url===o.url,"aria-label":`Picture ${b+1} of ${ze.length}${o.label?": "+o.label:""}`,title:o.label||void 0,onClick:()=>li(o),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Le&&Le.url===o.url?`3px solid ${An.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,w.jsx)("img",{src:o.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},o.url))}):null,wi?(0,w.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Le&&Le.label?(0,w.jsxs)("b",{id:"ai-pick-label",children:[Le.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",ze.length>1?` Pick the best of the ${ze.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,m&&!wi&&!Ln&&Qu?(0,w.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,w.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,w.jsx)("select",{id:"ai-mode-select",value:xe,onChange:o=>{pn(o.target.value),rn("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:wh.map(o=>(0,w.jsxs)("option",{value:o.id,children:[o.label,o.calls>1?" ("+o.calls+" renders)":""]},o.id))}),(0,w.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[xe==="side"?"about 50p":xe==="compare"?"about 20p":"about 25p",Il()?" \xB7 "+Ih()+"/"+Ch+" used":""]})]}):null,m&&!wi&&!Ln&&!Qu?(0,w.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,w.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),wh.map(o=>(0,w.jsxs)("button",{type:"button",id:`ai-mode-${o.id}`,role:"radio","aria-checked":xe===o.id,onClick:()=>{pn(o.id),rn("")},style:{...cn,minHeight:os?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:xe===o.id?`3px solid ${An.copperBtn}`:"1px solid #9a948c",background:xe===o.id?"#fff":"#3a3836",color:xe===o.id?"#111":"#fff"},children:[o.label,o.calls>1?(0,w.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[o.calls," renders"]}):null]},o.id))]}):null,m&&!wi&&!Ln&&!Qu?(0,w.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[xe==="closed"||xe==="open"?(0,w.jsxs)(w.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",em]}):xe==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",xe==="open"?" "+Th("open").note:"",Il()?` Test renders used: ${Ih()} of ${Ch}.`:""]}):null,Gt?(0,w.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsx)("span",{style:{flex:"1 1 220px"},children:Gt}),(0,w.jsx)("button",{type:"button",id:"ai-cap-go",style:{...cn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:()=>Uf(!0),children:"Carry on"}),(0,w.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...cn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>rn(""),children:"Cancel"})]}):null,Kt&&Ce.current&&Rh(Kt.hash,e,Ce.current.extra)&&!Ln?(0,w.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,w.jsxs)("span",{style:{flex:"1 1 220px"},children:[Le?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,w.jsx)("button",{type:"button",id:"ai-rerender",style:{...cn,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:ex,children:"Re-render"})]}):null,Qn?(0,w.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:Qn}):null,(0,w.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[wi?null:(0,w.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...cn,flex:"1 1 100%",minHeight:os?56:60,fontSize:20,fontWeight:800,border:"none",background:An.copperBtn,color:"#fff"},onClick:()=>Of(Le||Kt),children:["\u2B07 ",Sh(Le?"Save picture":"Download picture","Save / share picture")]}),wi?(0,w.jsx)("button",{type:"button",id:"ai-keep",style:{...cn,flex:"1 1 auto",minHeight:os?44:52,fontSize:17,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:j0,children:"\u2713 Keep this picture"}):null,wi?(0,w.jsx)("button",{type:"button",id:"ai-discard",style:{...cn,flex:"1 1 auto",minHeight:os?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{ka(),He(!1),Tn("")},children:ze.length>1?"Discard all":"Discard"}):null,m?(0,w.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Ln,style:{...cn,flex:"1 1 auto",minHeight:os?44:52,fontSize:17,fontWeight:700,...Le?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:An.copperBtn,color:"#fff"}},onClick:()=>Uf(!1),children:Le?"Try again":Cl()?"Photo render":"Photo render (needs your own key)"}):null,m&&!Le&&!Ln&&!Cl()?(0,w.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Le&&!wi?(0,w.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...cn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{ka(),He(!1),Tn("")},children:"Plain render"}):null,ax?(0,w.jsx)("button",{type:"button",id:"render-share",style:{...cn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Ff(Le||Kt),children:"Share"}):null,m&&!wi&&!Le?(0,w.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Bf,"aria-describedby":"export-supplier-why",style:{...cn,flex:"1 1 auto",minHeight:os?44:52,border:"2px solid "+An.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>kf(o=>!o),children:["Export for supplier",(0,w.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,m&&Bf&&!Le?(0,w.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,w.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,w.jsx)(Rl,{id:"sup-brand-switch",label:"Show worktop brand",on:Yu,onChange:ix,hint:Yu?Ph(e.finishes)[0]:void 0}),(0,w.jsx)(Rl,{id:"sup-coat-switch",label:"Show door coating",on:$u,onChange:rx,hint:$u?_h(e.finishes,e.walls.flatMap(o=>o.units||[])):void 0}),(0,w.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,w.jsx)("input",{id:"sup-brand",defaultValue:Pl(e.finishes).brand,onBlur:o=>s({finishes:{...e.finishes||Ki,worktopBrand:o.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,w.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,w.jsx)("input",{id:"sup-range",defaultValue:Pl(e.finishes).range,onBlur:o=>s({finishes:{...e.finishes||Ki,worktopRange:o.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,w.jsxs)("button",{type:"button",id:"sup-export-go",style:{...cn,minHeight:52,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:sx,children:["\u2B07 ",Sh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,w.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...cn,flex:"1 1 auto",minHeight:os?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:nx,children:[(0,w.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,Wa&&!En?(0,w.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:mn?10+za+8:_t&&!h&&ct==="orbit"&&hn?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:S.fill.primary,color:S.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:S.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,w.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,w.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,F?(0,w.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:mn?10+za+8+(hn?48:0):_t&&!h&&ct==="orbit"&&hn?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:F.includes("\u26A0")?"#c0392b":S.fill.primary,color:S.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:S.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:F}):null,wn?En?df?(0,cf.createPortal)(jf,df):null:jf:null,nn?(0,w.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":Zt.h<320?"1":"0","data-size":sn?"full":gi?"big":"peek",style:sn?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:S.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:S.font.family,color:S.text.primary}:{position:"absolute",left:0,right:0,bottom:ut?0:pr,height:ci,display:"flex",flexDirection:"column",zIndex:6,background:S.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:S.font.family,color:S.text.primary},children:[(0,w.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,w.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,w.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":gi?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:o=>{Es.current=o.clientY;try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerUp:o=>{let b=Es.current;if(Es.current=null,b===null)return;let d=o.clientY-b;d<-20?zi(!0):d>20?zi(!1):zi(!gi)},children:(0,w.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:S.border.strong}})}),(0,w.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":gi,onClick:()=>{if(sn){f&&f();return}zi(!gi)},style:{flex:"0 0 auto",minHeight:sn?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:sn?"Done":gi?"Smaller":"Expand"})]}),(0,w.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,w.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:ut?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,w.jsx)("div",{id:"unit-panel-3d",children:y})})]}):null,_t&&!h&&ct==="orbit"?(0,w.jsxs)(w.Fragment,{children:[mn?(0,w.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Sr?(0,w.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,w.jsxs)("div",{id:"pin-top-3d",ref:Vf,"data-compact":Sr?"1":void 0,style:mn?{position:"absolute",left:10,top:10,...Sr?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:is?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-actions-3d",ref:ju,className:"pin-scroll-3d",style:mn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Gf?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,w.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:mn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,w.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:pe,onClick:Ba,style:{...je(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:pe?"Making picture\u2026":"Make picture"}),(0,w.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":K,onClick:()=>s(K?{lights:!1}:{lights:!0,lightLevel:Ji({lights:!0,lightLevel:e.lightLevel})||100}),style:{...je(K),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,w.jsx)(C0,{on:K,color:S.text.primary})," ",K?"Turn lights off":"Turn lights on"]})]}),mn?(0,w.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:mn?"nowrap":"wrap",flex:"0 0 auto",gap:4,pointerEvents:"auto"},children:[Vi?(0,w.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":F0(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Na,style:{...je(!1),...Mr},children:"Open wardrobe"}):null,Vi?(0,w.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:ku,style:{...je(!1),...Mr},children:"Change the inside"}):null,(0,w.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:Hf,style:{...je(!1),...Mr},children:"Open doors"}),Vi?(0,w.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":_r,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>Cs(!_r),style:{...je(_r),...Mr},children:"Inside elevation"}):null,(0,w.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...je(!1),...Mr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,w.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...je(!!i),...Mr},children:"Sizes"}):null,(0,w.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>At(!Mt),style:{...je(Mt),...Mr},children:"Inside"}),(0,w.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":Ot.on,title:"People for scale",onClick:()=>It(!Ot.on),style:{...je(Ot.on),...Mr},children:"People"}),(0,w.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Gu,style:{...je(!1),...Mr},children:"Reset view"})]}):null]}),mn&&Gf?(0,w.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let o=ju.current;o&&o.scrollBy({left:Math.max(120,o.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Sr?38:44,width:34,borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,color:S.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Hr?null:Qf,ct==="orbit"?(0,w.jsxs)(w.Fragment,{children:[Hr?null:Kf,!_t&&!h&&!Hr&&V&&!n&&!z&&!(Zt.w>0&&Zt.w<300)?(0,w.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Qe?84:10,bottom:(Qe?6:10)+(nn?ci+(ut?0:pr):wn&&!Hi&&!En?(Xn?Xn+14:66)+Wn:Wn),zIndex:5},children:V}):null,!Hr&&!_t&&!h&&!n&&!z&&!v?Jf:null]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Ps==="small"?"Map. Tap to enlarge":Ps==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:z0,style:Ps==="off"?{...Nn,position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...Zt.w>Zt.h?{right:64}:{left:10},top:10,width:Ps==="small"?Math.min(100,Zt.w*.28):150,height:Ps==="small"?Math.min(80,Zt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Ps==="off"?"\u{1F5FA}":""}),(0,w.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(nn?ci+(ut?0:pr):Wn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",ml("left","\u25C0","Turn left"),ml("fwd","\u25B2","Walk forward"),ml("back","\u25BC","Walk back"),ml("right","\u25B6","Turn right")]})]})]}),xl=!_t&&!h&&m?(0,w.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,w.jsx)(gm,{id:"phone-price-job",compact:!0})}):null,bx=!ut&&(!_t||T)?(0,w.jsxs)("div",{id:"three-top","data-phone-price":xl?"1":void 0,style:{...ox,margin:"0 0 6px",flex:"0 0 auto"},children:[xl?(0,w.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,T,xl]}):null,tp=(0,w.jsxs)("div",{id:"view3d-layout",ref:I,style:h?{display:"flex",width:"100%",height:"100%"}:ut?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:sn?"calc(100dvh - 140px)":Et.h||520},children:[(0,w.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:bx,vx,Hr&&ct==="orbit"&&!(z&&!_t)?(0,w.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,w.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Qf}),V&&!n&&!z?(0,w.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:V}):null,(0,w.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Kf}),!n&&!z&&!v?(0,w.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":Yt,onClick:()=>Dt(o=>!o),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${S.border.default}`,background:Yt?S.fill.primary:S.bg.base,color:Yt?S.text.onPrimary:S.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",Yt?"\u25B4":"\u25BE"]}):null]}),Yt&&!n&&!z&&!v?(0,w.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${S.border.default}`,background:S.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Jf,(0,w.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Dt(!1),zt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,Vi&&!h&&!mn?(0,w.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,w.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Na,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:ku,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,w.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Sf,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,w.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":_r,onClick:()=>Cs(!_r),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:_r?S.fill.accentSubtle:S.bg.base,color:S.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,jn&&Ls?(0,w.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:sn&&Va&&typeof document<"u"?(0,cf.createPortal)(Ls,document.body):Ls}):null,sn&&!h&&!ut?(0,w.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Oe("colours"),de("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,sn&&!jn&&Ls?Ls:null,nl?(0,w.jsx)("div",{id:"unit-pop-dock",ref:P0,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:En?ut?"6px 6px 10px":"6px 0 78px":0}}):null,Vi&&!h&&!ut&&_r&&nl?(0,w.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,w.jsx)(Lh,{job:e,selWall:n?e.walls.findIndex(o=>(o.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>Cs(!1)})}):null]}),xi?_x:xx]});return(0,w.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!ut&&!_t&&!h&&V&&Zt.w>0&&Zt.w<300?(0,w.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,ut?(0,w.jsx)(tm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{zt(!1),zi(!1)},title:(0,w.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?dx:null,T,xl]}),children:tp}):tp,Ea?(0,w.jsx)("div",{style:{fontSize:15,color:S.text.danger,marginTop:6},children:Ea}):null,Vi&&!h&&!ut&&_r&&!nl?(0,w.jsx)(Lh,{job:e,selWall:n?e.walls.findIndex(o=>(o.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>Cs(!1)}):null]})}var $,cf,w,yn,lf,Ts,M0,S0,w0,T0,E0,A0,yS,Jo,bS=Gr(()=>{Lx();Yp();Fx();Ux();$=Zi(sh()),cf=Zi(Mx());$p();_p();Nx();Sx();eo();wx();_m();Px();bm();eo();Dx();Ex();Ax();Tx();Ix();Rx();Mm();Fp();b0();w=Zi(ks()),yn=(i,t,e)=>Math.max(t,Math.min(e,i)),lf=900,Ts=240,M0=72,S0=264,w0=.006,T0=.005,E0=.05,A0=1.4,yS=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Jo=(i,t,e)=>i+(t-i)*e});bS();export{A0 as ELEV_MAX,E0 as ELEV_MIN,T0 as ORBIT_ELEV,w0 as ORBIT_YAW,vS as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

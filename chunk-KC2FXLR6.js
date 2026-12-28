import{$ as dm,B as jp,C as Lx,D as tm,E as Rl,I as Sh,J as wh,K as em,L as nm,M as Th,N as im,O as Eh,P as Ah,Q as rm,R as Rh,S as Cl,T as Ch,U as sm,V as am,W as om,X as lm,Y as cm,Z as um,_ as hm,a as Al,aa as fm,b as Kp,ba as pm,c as Px,ca as Dx,ga as mm,ia as Nx,z as Qp}from"./chunk-AD3Z7PIG.js?v=v0e7c21d";import{a as vx,b as Tl,ba as Zp,d as qp,da as bh,ea as Jp,ga as Mh,ha as Ix,y as $p,z as Cx}from"./chunk-ODA6SWYE.js?v=v0e7c21d";import"./chunk-BRAB52NY.js?v=v0e7c21d";import{$b as hh,$c as yp,Aa as cp,Ad as Mp,Ah as Gp,Ba as Sx,Bd as fh,Be as Xa,Bh as wl,Cd as Sp,Ce as Ap,Dd as vl,Dh as Wp,Ed as Tx,Ee as qa,Eh as $i,F as ip,Fd as wp,Fe as Mr,Gd as Ex,Ge as Ya,Gh as Fs,He as bl,Hg as zp,Ie as Rp,Ig as Ja,Je as Cp,Ke as Ds,Le as Ip,Me as Pp,Nb as up,Nd as ph,Ne as ls,Nf as Sl,Ob as hp,Oc as Wa,Oe as cs,Oh as Xp,Pb as dp,Pc as Yi,Pd as mh,Pe as Lp,Ph as _h,Qe as Ns,R as oh,Re as Us,Sb as fp,Se as Dp,Tb as pp,Te as Np,Tf as Fp,Ue as gh,V as bx,Vd as Tp,Ve as Ml,Vf as xh,Wb as mp,We as $a,Wh as Ka,Xb as gp,Xe as Za,Yb as wx,Yd as Ax,Ye as Up,_ as lh,_f as Op,a as rh,aa as ch,ac as xp,ai as Os,bg as Bp,cg as us,ci as An,di as El,ea as uh,fg as kp,ja as Mx,ji as Bs,l as sh,m as tp,mi as vh,n as ep,ni as ks,o as ah,oc as Ga,oi as Yp,p as np,ra as rp,re as Ep,sa as sp,ta as ap,ua as op,ud as dh,vd as yl,wd as _p,we as Rx,wh as Hp,xd as vp,yd as bp,yh as Vp,za as lp,zd as _l,zh as yh}from"./chunk-XGO7WZVQ.js?v=v0e7c21d";import{a as Hr,c as qi,d as rn}from"./chunk-AZRONB6N.js?v=v0e7c21d";function gm(i,t,e){if(t==="match"){let r=e&&e.fronts||$i.fronts;return/^(tex|metal|glass|tng):/.test(r)?$i.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?ah(t,ep,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):ah(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Wp(t))}function Ux({surface:i,c:t,finishes:e,style:n}){let r=(0,zs.useRef)(null),[s,a]=(0,zs.useState)(typeof IntersectionObserver>"u");return(0,zs.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(p=>p.isIntersecting)&&(a(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Zi.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?gm(i,t,e):"#d9d5cc"}})}function xm({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=El(),a=((e||$i)[i]||$i[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,p=Tl(wl[i].filter(g=>!g.dup||g.c.toLowerCase()===a),g=>g.name);return(0,Zi.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Zi.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Zi.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:p.map(g=>{let f=g.c.toLowerCase()===a;return(0,Zi.jsxs)("button",{type:"button","data-swatch":i,"data-value":g.c,"aria-pressed":f,"aria-label":`${t}: ${g.name}`,onClick:()=>r(g.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Zi.jsx)(Ux,{surface:i,c:g.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:f?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:f?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Zi.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:gm(i,g.c,e),border:f?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:f?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Zi.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:f?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:g.name})]},g.c)})})]})}var zs,Zi,ym=Hr(()=>{zs=qi(rh());qp();Yp();Ka();np();Zi=qi(Os())});function Il(i){let t=(i&&i.worktop||"").toLowerCase(),e=wl.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:Fs(i,"worktop")}}function Ih(i){let t=Il(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Fx(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),a=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let p=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(p).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let f=Math.round(20*r),y=g+a*2,_=s+a*2,T=Math.round(8*r);i.beginPath(),i.moveTo(f+T,c),i.arcTo(f+y,c,f+y,c+_,T),i.arcTo(f+y,c+_,f,c+_,T),i.arcTo(f,c+_,f,c,T),i.arcTo(f,c,f+y,c,T),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(p,f+a,c+a),c+=_+l}),i.restore()}function _m(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let a=document.createElement("canvas");a.width=s.naturalWidth,a.height=s.naturalHeight;let l=a.getContext("2d");l.drawImage(s,0,0),Fx(l,a.width,a.height,t),URL.revokeObjectURL(r),a.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(a){n(a)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var vm=Hr(()=>{Ka()});function Ph({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>ph(R))),[s,a]=(0,Qa.useState)(-1);(0,Qa.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&a(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,Qa.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],p={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,pe.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,f=Math.max(1,g.length),y=Math.max(i.ceiling,1),_=640,T=40,m=16,x=26,w=Math.min((_-T-12)/f,300/y),D=m+y*w+x,A=h=>T+h*w,P=h=>m+(y-h)*w,C=(g.units||[]).filter(h=>ph(h)).slice().sort((h,R)=>h.from-R.from);return(0,pe.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,pe.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,pe.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,pe.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>a(h),style:{...p,border:h===u.wi?"2px solid #b87333":p.border},children:["Wall ",Ga(h)]},h)),(0,pe.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...p,marginLeft:"auto"},children:"Close"})]}),(0,pe.jsxs)("svg",{viewBox:"0 0 "+_+" "+D,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+Ga(u.wi),children:[(0,pe.jsx)("line",{x1:A(0),y1:P(0),x2:A(f),y2:P(0),stroke:"#555",strokeWidth:1.5}),(0,pe.jsx)("line",{className:"ward-elev-scale",x1:A(0)-6,y1:P(0),x2:A(0)-6,y2:P(y),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(y/500)+1},(h,R)=>R*500).map(h=>(0,pe.jsxs)("g",{children:[(0,pe.jsx)("line",{x1:A(0)-10,y1:P(h),x2:A(0)-6,y2:P(h),stroke:"#1f4f7a"}),(0,pe.jsx)("text",{x:A(0)-12,y:P(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,pe.jsx)("line",{x1:A(0),y1:P(y),x2:A(f),y2:P(y),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),C.map(h=>{let R=us(h,i.ceiling),H=R.bottom,U=R.bottom+R.height,V=18,J=h.from+V,S=h.from+h.width-V,W=H+V,et=U-V,Q=mh(h,i.ceiling),Y=S-J;return(0,pe.jsxs)("g",{className:"ward-elev-bay","data-items":Q.length,children:[(0,pe.jsx)("rect",{x:A(h.from),y:P(U),width:h.width*w,height:R.height*w,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,pe.jsx)("rect",{x:A(J),y:P(et),width:Y*w,height:(et-W)*w,fill:"#fbf8f2"}),Q.map(j=>{let Z=J+(j.x??0),lt=j.w!==void 0||j.x!==void 0?Math.min(S,Z+(j.w??Y)):S,vt=W+j.z;if(j.kind==="shelf")return(0,pe.jsx)("rect",{x:A(Z),y:P(vt+18),width:(lt-Z)*w,height:Math.max(1.5,18*w),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},j.id);if(j.kind==="rail")return(0,pe.jsxs)("g",{className:"ward-elev-rail",children:[(0,pe.jsx)("line",{x1:A(Z),y1:P(vt),x2:A(lt),y2:P(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,pe.jsx)("circle",{cx:A(Z),cy:P(vt),r:2.5,fill:"#5d6770"}),(0,pe.jsx)("circle",{cx:A(lt),cy:P(vt),r:2.5,fill:"#5d6770"})]},j.id);if(j.kind==="drawer"){let Pt=j.n??3,ee=(j.h??Pt*192)/Pt;return(0,pe.jsx)("g",{children:Array.from({length:Pt},(ot,ct)=>(0,pe.jsxs)("g",{children:[(0,pe.jsx)("rect",{x:A(Z+6),y:P(vt+(ct+1)*ee-8),width:(lt-Z-12)*w,height:(ee-8)*w,fill:j.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,pe.jsx)("rect",{x:A((Z+lt)/2-40),y:P(vt+ct*ee+ee*.6),width:80*w,height:Math.max(1,12*w),fill:"#7e858c"})]},ct))},j.id)}if(j.kind==="shoe"){let Pt=j.n??3,ee=(j.h??Pt*192)/Pt;return(0,pe.jsx)("g",{children:Array.from({length:Pt},(ot,ct)=>(0,pe.jsxs)("g",{children:[(0,pe.jsx)("rect",{x:A(Z),y:P(vt+ct*ee+16),width:(lt-Z)*w,height:Math.max(1.2,16*w),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((lt-Z)/150)))},(Ht,Zt)=>(0,pe.jsxs)("g",{children:[(0,pe.jsx)("rect",{x:A(Z+16+Zt*150),y:P(vt+ct*ee+80),width:50*w,height:64*w,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Zt%3]}),(0,pe.jsx)("rect",{x:A(Z+74+Zt*150),y:P(vt+ct*ee+80),width:50*w,height:64*w,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Zt%3]})]},Zt))]},ct))},j.id)}if(j.kind==="basket")return(0,pe.jsx)("rect",{x:A(Z+10),y:P(vt+(j.h??160)),width:(lt-Z-20)*w,height:(j.h??160)*w,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},j.id);if(j.kind==="trouser")return(0,pe.jsxs)("g",{children:[(0,pe.jsx)("rect",{x:A(Z+6),y:P(vt+18),width:(lt-Z-12)*w,height:18*w,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((lt-Z)/70)))},(Pt,ee)=>(0,pe.jsx)("rect",{x:A(Z+24+ee*((lt-Z-48)/Math.max(3,Math.min(8,Math.floor((lt-Z)/70))))),y:P(vt+10),width:24*w,height:Math.min(520,vt-W-30)*w,fill:["#2e3948","#4d5259","#9e8f77"][ee%3]},ee))]},j.id);if(j.kind==="divider"){let Pt=J+(j.x??Y/2);return(0,pe.jsx)("rect",{x:A(Pt-9),y:P(vt+(j.h??960)),width:18*w,height:(j.h??960)*w,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},j.id)}return null}),Q.filter(j=>j.kind!=="divider").map(j=>(0,pe.jsx)("text",{className:"ward-elev-h",x:A(S)-3,y:P(W+j.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(W+j.z)},"h"+j.id)),(0,pe.jsx)("text",{x:A(h.from+h.width/2),y:P(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,pe.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:C.map(h=>h.width+" mm: "+mh(h,i.ceiling).map(R=>Tp(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var Qa,pe,bm=Hr(()=>{Qa=qi(rh());yp();Ka();Ax();pe=qi(Os())});function Ox(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ig(){let i=sa("canvas");return i.style.display="block",i}function Nd(...i){let t="THREE."+i.shift();aa?aa("log",t,...i):console.log(t,...i)}function Pg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Pg(i);let t="THREE."+i.shift();if(aa)aa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Pg(i);let t="THREE."+i.shift();if(aa)aa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in Mm||(Mm[t]=!0,ae(...i))}function Lg(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ho(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function zx(i,t){return(i%t+t)%t}function Dh(i,t,e){return(1-e)*i+e*t}function Mu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ud(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ud(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ud(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Gx(){let i={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Le&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Le&&(r.r=na(r.r),r.g=na(r.g),r.b=na(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?oo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ao]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}function Rr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function Hh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Zh(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){fs.fromArray(i,s);let l=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),c=t.dot(fs),u=e.dot(fs),p=n.dot(fs);if(Math.max(-Math.max(c,u,p),Math.min(c,u,p))>l)return!1}return!0}function ay(i,t,e,n,r,s,a,l){let c;if(t.side===In?c=n.intersectTriangle(a,s,r,!0,l):c=n.intersectTriangle(r,s,a,t.side===ar,l),c===null)return null;Zl.copy(l),Zl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Zl);return u<e.near||u>e.far?null:{distance:u,point:Zl.clone(),object:i}}function Jl(i,t,e,n,r,s,a,l,c,u){i.getVertexAttribute("position",l,Vl),i.getVertexAttribute("position",c,Gl),i.getVertexAttribute("position",u,Wl);let p=ay(i,t,e,n,Vl,Gl,Wl,km);if(p){let g=new nt;uo.getBarycoord(km,Vl,Gl,Wl,g),r&&(i.getVertexAttribute("uv",l,Xl),i.getVertexAttribute("uv",c,ql),i.getVertexAttribute("uv",u,Yl),p.uv=new fe().addScaledVector(Xl,g.x).addScaledVector(ql,g.y).addScaledVector(Yl,g.z)),s&&(i.getVertexAttribute("uv1",l,Xl),i.getVertexAttribute("uv1",c,ql),i.getVertexAttribute("uv1",u,Yl),p.uv1=new fe().addScaledVector(Xl,g.x).addScaledVector(ql,g.y).addScaledVector(Yl,g.z)),a&&(i.getVertexAttribute("normal",l,Fm),i.getVertexAttribute("normal",c,Om),i.getVertexAttribute("normal",u,Bm),p.normal=new nt().addScaledVector(Fm,g.x).addScaledVector(Om,g.y).addScaledVector(Bm,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:l,b:c,c:u,normal:new nt,materialIndex:0};uo.getNormal(Vl,Gl,Wl,f.normal),p.face=f,p.barycoord=g}return p}function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Gm(r))r.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Gm(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let r in n)t[r]=n[r]}return t}function Gm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Fg(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function dy(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function fy(i,t,e,n,r){let s=(i-t)/(r-t);for(let a=0;a<8;a++){let l=Fg(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=dy(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Wm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function qm(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function kd(i,t,e,n){let r=My(n);switch(e){case Rd:return i*t;case Vc:return i*t/r.components*r.byteLength;case Gc:return i*t/r.components*r.byteLength;case jr:return i*t*2/r.components*r.byteLength;case Wc:return i*t*2/r.components*r.byteLength;case Cd:return i*t*3/r.components*r.byteLength;case Ui:return i*t*4/r.components*r.byteLength;case Xc:return i*t*4/r.components*r.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case Zc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Jc:case Kc:case jc:case tu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qc:case Bo:case eu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case su:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case du:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gu:case xu:case yu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _u:case vu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ko:case bu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function My(i){switch(i){case $n:case wd:return{byteLength:1,components:1};case ma:case Td:case Ni:return{byteLength:2,components:1};case zc:case Hc:return{byteLength:2,components:4};case Di:case kc:case si:return{byteLength:4,components:1};case Ed:case Ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Km,ud,Qm,xs,jm,fa,ar,In,ri,ys,pa,hd,dd,fd,tg,_s,eg,ng,ig,rg,sg,ag,og,lg,pd,md,cg,ug,hg,dg,fg,pg,mg,gg,xg,ac,oc,lc,ia,cc,uc,hc,dc,Oc,yg,_g,or,gd,xd,yd,Po,_d,vd,bd,Md,Lr,Qr,Lo,Do,Li,Qi,fc,je,Bc,Sd,Gn,vg,vs,$n,wd,Td,ma,kc,Di,si,Ni,zc,Hc,bs,Ed,Ad,Rd,Cd,Ui,ji,lr,Vc,Gc,jr,Wc,Xc,No,Uo,Fo,Oo,qc,Yc,$c,Zc,Jc,Kc,Qc,jc,tu,Bo,eu,nu,iu,ru,su,au,ou,lu,cu,uu,hu,du,fu,pu,mu,gu,xu,yu,_u,vu,ko,bu,so,pc,ic,nd,id,rd,sd,bg,zo,Mg,Fi,Rn,ao,oo,Le,rc,Sg,wg,Tg,Eg,Id,Ag,Rg,Pd,Ld,Cg,Dd,fi,ra,Bx,Mm,aa,Dg,tr,Dn,Lh,mc,zd,fe,er,Hd,nt,Nh,Sm,Vd,ue,Uh,wm,Tm,Me,Hs,gc,Wx,oa,Xx,Oh,Fn,Gd,Ve,xc,ni,lo,yc,Fc,He,Vs,Ti,qx,Yx,Vr,Pl,ti,Em,Am,nr,co,$x,Rm,Gs,Sr,Ll,ja,Zx,Jx,Cm,Im,Pm,Lm,Kx,Ws,Bh,kh,zh,On,Ii,Qx,la,Ng,Ei,hs,se,Nn,gs,Ai,wr,Vh,Tr,Xs,qs,Dm,Gh,Wh,Xh,qh,Yh,$h,uo,ir,Er,Ri,Dl,Ys,$s,Zs,Gr,Wr,ds,to,Nl,Ul,fs,jx,fn,Fl,ty,Pi,ho,fo,Cn,ey,eo,Jh,qr,ny,di,Kh,Js,ei,no,Ji,Ol,Bl,rr,Qh,iy,ry,Ci,sy,Cr,Ar,jh,kl,zl,_c,vc,Nm,ps,Hl,Um,Vl,Gl,Wl,Fm,Om,Bm,Xl,ql,Yl,td,$l,km,Zl,sn,po,mo,Ks,zm,Kl,Hm,oy,io,ro,go,ms,ly,Ql,Yr,Vm,bc,xo,yo,Ir,_o,vo,$r,bo,Ug,uy,hy,sr,Mc,Pr,Mo,So,Sc,wc,Zr,Tc,Ec,Ac,Rc,ii,Jr,Cc,Ic,Pc,wo,Kr,Lc,sc,Dc,Og,ca,js,Nc,To,ua,Eo,ed,Ym,$m,Ao,tc,ec,Ki,Ro,Xr,Zm,Jm,Un,ad,Co,Io,od,ha,ta,ea,da,Uc,Od,py,Bd,my,gy,xy,yy,_y,vy,by,nc,ld,qe,HS,Wd,cd,Xd=Hr(()=>{Km=0,ud=1,Qm=2,xs=1,jm=2,fa=3,ar=0,In=1,ri=2,ys=0,pa=1,hd=2,dd=3,fd=4,tg=5,_s=100,eg=101,ng=102,ig=103,rg=104,sg=200,ag=201,og=202,lg=203,pd=204,md=205,cg=206,ug=207,hg=208,dg=209,fg=210,pg=211,mg=212,gg=213,xg=214,ac=0,oc=1,lc=2,ia=3,cc=4,uc=5,hc=6,dc=7,Oc=0,yg=1,_g=2,or=0,gd=1,xd=2,yd=3,Po=4,_d=5,vd=6,bd=7,Md=300,Lr=301,Qr=302,Lo=303,Do=304,Li=1e3,Qi=1001,fc=1002,je=1003,Bc=1004,Sd=1005,Gn=1006,vg=1007,vs=1008,$n=1009,wd=1010,Td=1011,ma=1012,kc=1013,Di=1014,si=1015,Ni=1016,zc=1017,Hc=1018,bs=1020,Ed=35902,Ad=35899,Rd=1021,Cd=1022,Ui=1023,ji=1026,lr=1027,Vc=1028,Gc=1029,jr=1030,Wc=1031,Xc=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,qc=35840,Yc=35841,$c=35842,Zc=35843,Jc=36196,Kc=37492,Qc=37496,jc=37488,tu=37489,Bo=37490,eu=37491,nu=37808,iu=37809,ru=37810,su=37811,au=37812,ou=37813,lu=37814,cu=37815,uu=37816,hu=37817,du=37818,fu=37819,pu=37820,mu=37821,gu=36492,xu=36494,yu=36495,_u=36283,vu=36284,ko=36285,bu=36286,so=2300,pc=2301,ic=2302,nd=2303,id=2400,rd=2401,sd=2402,bg=3200,zo=0,Mg=1,Fi="",Rn="srgb",ao="srgb-linear",oo="linear",Le="srgb",rc=7680,Sg=519,wg=512,Tg=513,Eg=514,Id=515,Ag=516,Rg=517,Pd=518,Ld=519,Cg=35044,Dd="300 es",fi=2e3,ra=2001;Bx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bx.Float16Array=Float16Array);Mm={},aa=null;Dg={[ac]:ac,[lc]:hc,[cc]:cc,[ia]:uc,[oc]:oc,[hc]:lc,[dc]:dc,[uc]:ia},tr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=Math.PI/180,mc=180/Math.PI;zd=class zd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zd.prototype.isVector2=!0;fe=zd,er=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,l){let c=n[r+0],u=n[r+1],p=n[r+2],g=n[r+3],f=s[a+0],y=s[a+1],_=s[a+2],T=s[a+3];if(g!==T||c!==f||u!==y||p!==_){let m=c*f+u*y+p*_+g*T;m<0&&(f=-f,y=-y,_=-_,T=-T,m=-m);let x=1-l;if(m<.9995){let w=Math.acos(m),D=Math.sin(w);x=Math.sin(x*w)/D,l=Math.sin(l*w)/D,c=c*x+f*l,u=u*x+y*l,p=p*x+_*l,g=g*x+T*l}else{c=c*x+f*l,u=u*x+y*l,p=p*x+_*l,g=g*x+T*l;let w=1/Math.sqrt(c*c+u*u+p*p+g*g);c*=w,u*=w,p*=w,g*=w}}t[e]=c,t[e+1]=u,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,a){let l=n[r],c=n[r+1],u=n[r+2],p=n[r+3],g=s[a],f=s[a+1],y=s[a+2],_=s[a+3];return t[e]=l*_+p*g+c*y-u*f,t[e+1]=c*_+p*f+u*g-l*y,t[e+2]=u*_+p*y+l*f-c*g,t[e+3]=p*_-l*g-c*f-u*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,l=Math.cos,c=Math.sin,u=l(n/2),p=l(r/2),g=l(s/2),f=c(n/2),y=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*p*g+u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g-f*y*_;break;case"YXZ":this._x=f*p*g+u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g+f*y*_;break;case"ZXY":this._x=f*p*g-u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g-f*y*_;break;case"ZYX":this._x=f*p*g-u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g+f*y*_;break;case"YZX":this._x=f*p*g+u*y*_,this._y=u*y*g+f*p*_,this._z=u*p*_-f*y*g,this._w=u*p*g-f*y*_;break;case"XZY":this._x=f*p*g-u*y*_,this._y=u*y*g-f*p*_,this._z=u*p*_+f*y*g,this._w=u*p*g+f*y*_;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],l=e[5],c=e[9],u=e[2],p=e[6],g=e[10],f=n+l+g;if(f>0){let y=.5/Math.sqrt(f+1);this._w=.25/y,this._x=(p-c)*y,this._y=(s-u)*y,this._z=(a-r)*y}else if(n>l&&n>g){let y=2*Math.sqrt(1+n-l-g);this._w=(p-c)/y,this._x=.25*y,this._y=(r+a)/y,this._z=(s+u)/y}else if(l>g){let y=2*Math.sqrt(1+l-n-g);this._w=(s-u)/y,this._x=(r+a)/y,this._y=.25*y,this._z=(c+p)/y}else{let y=2*Math.sqrt(1+g-n-l);this._w=(a-r)/y,this._x=(s+u)/y,this._y=(c+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,l=e._x,c=e._y,u=e._z,p=e._w;return this._x=n*p+a*l+r*u-s*c,this._y=r*p+a*c+s*l-n*u,this._z=s*p+a*u+n*c-r*l,this._w=a*p-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,a=-a,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),p=Math.sin(u);c=Math.sin(c*u)/p,e=Math.sin(e*u)/p,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hd=class Hd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,l=t.z,c=t.w,u=2*(a*r-l*n),p=2*(l*e-s*r),g=2*(s*n-a*e);return this.x=e+c*u+a*g-l*p,this.y=n+c*p+l*u-s*g,this.z=r+c*g+s*p-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*a-n*c,this.z=n*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nh.copy(this).projectOnVector(t),this.sub(Nh)}reflect(t){return this.sub(Nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hd.prototype.isVector3=!0;nt=Hd,Nh=new nt,Sm=new er,Vd=class Vd{constructor(t,e,n,r,s,a,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,l,c,u)}set(t,e,n,r,s,a,l,c,u){let p=this.elements;return p[0]=t,p[1]=r,p[2]=l,p[3]=e,p[4]=s,p[5]=c,p[6]=n,p[7]=a,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],l=n[3],c=n[6],u=n[1],p=n[4],g=n[7],f=n[2],y=n[5],_=n[8],T=r[0],m=r[3],x=r[6],w=r[1],D=r[4],A=r[7],P=r[2],C=r[5],h=r[8];return s[0]=a*T+l*w+c*P,s[3]=a*m+l*D+c*C,s[6]=a*x+l*A+c*h,s[1]=u*T+p*w+g*P,s[4]=u*m+p*D+g*C,s[7]=u*x+p*A+g*h,s[2]=f*T+y*w+_*P,s[5]=f*m+y*D+_*C,s[8]=f*x+y*A+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8];return e*a*p-e*l*u-n*s*p+n*l*c+r*s*u-r*a*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=p*a-l*u,f=l*c-p*s,y=u*s-a*c,_=e*g+n*f+r*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=g*T,t[1]=(r*u-p*n)*T,t[2]=(l*n-r*a)*T,t[3]=f*T,t[4]=(p*e-r*c)*T,t[5]=(r*s-l*e)*T,t[6]=y*T,t[7]=(n*c-u*e)*T,t[8]=(a*e-n*s)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*a+u*l)+a+t,-r*u,r*c,-r*(-u*a+c*l)+l+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vd.prototype.isMatrix3=!0;ue=Vd,Uh=new ue,wm=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me=Gx();gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=sa("canvas")),Hs.width=t.width,Hs.height=t.height;let r=Hs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rr(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rr(e[n]/255)*255):e[n]=Rr(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wx=0,oa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ho(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Fh(r[a].image)):s.push(Fh(r[a]))}else s=Fh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Xx=0,Oh=new nt,Fn=class i extends tr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qi,r=Qi,s=Gn,a=vs,l=Ui,c=$n,u=i.DEFAULT_ANISOTROPY,p=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Ho(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Md;Fn.DEFAULT_ANISOTROPY=1;Gd=class Gd{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],p=c[4],g=c[8],f=c[1],y=c[5],_=c[9],T=c[2],m=c[6],x=c[10];if(Math.abs(p-f)<.01&&Math.abs(g-T)<.01&&Math.abs(_-m)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+T)<.1&&Math.abs(_+m)<.1&&Math.abs(u+y+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(u+1)/2,A=(y+1)/2,P=(x+1)/2,C=(p+f)/4,h=(g+T)/4,R=(_+m)/4;return D>A&&D>P?D<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(D),r=C/n,s=h/n):A>P?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=C/r,s=R/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=h/s,r=R/s),this.set(n,r,s,e),this}let w=Math.sqrt((m-_)*(m-_)+(g-T)*(g-T)+(f-p)*(f-p));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(g-T)/w,this.z=(f-p)/w,this.w=Math.acos((u+y+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gd.prototype.isVector4=!0;Ve=Gd,xc=class extends tr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Fn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new oa(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lo=class extends Fn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=je,this.minFilter=je,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},yc=class extends Fn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=je,this.minFilter=je,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Fc=class Fc{constructor(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m)}set(t,e,n,r,s,a,l,c,u,p,g,f,y,_,T,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=l,x[13]=c,x[2]=u,x[6]=p,x[10]=g,x[14]=f,x[3]=y,x[7]=_,x[11]=T,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Vs.setFromMatrixColumn(t,0).length(),s=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),p=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let f=a*p,y=a*g,_=l*p,T=l*g;e[0]=c*p,e[4]=-c*g,e[8]=u,e[1]=y+_*u,e[5]=f-T*u,e[9]=-l*c,e[2]=T-f*u,e[6]=_+y*u,e[10]=a*c}else if(t.order==="YXZ"){let f=c*p,y=c*g,_=u*p,T=u*g;e[0]=f+T*l,e[4]=_*l-y,e[8]=a*u,e[1]=a*g,e[5]=a*p,e[9]=-l,e[2]=y*l-_,e[6]=T+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*p,y=c*g,_=u*p,T=u*g;e[0]=f-T*l,e[4]=-a*g,e[8]=_+y*l,e[1]=y+_*l,e[5]=a*p,e[9]=T-f*l,e[2]=-a*u,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*p,y=a*g,_=l*p,T=l*g;e[0]=c*p,e[4]=_*u-y,e[8]=f*u+T,e[1]=c*g,e[5]=T*u+f,e[9]=y*u-_,e[2]=-u,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,y=a*u,_=l*c,T=l*u;e[0]=c*p,e[4]=T-f*g,e[8]=_*g+y,e[1]=g,e[5]=a*p,e[9]=-l*p,e[2]=-u*p,e[6]=y*g+_,e[10]=f-T*g}else if(t.order==="XZY"){let f=a*c,y=a*u,_=l*c,T=l*u;e[0]=c*p,e[4]=-g,e[8]=u*p,e[1]=f*g+T,e[5]=a*p,e[9]=y*g-_,e[2]=_*g-y,e[6]=l*p,e[10]=T*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qx,t,Yx)}lookAt(t,e,n){let r=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Vr.crossVectors(n,ti),Vr.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Vr.crossVectors(n,ti)),Vr.normalize(),Pl.crossVectors(ti,Vr),r[0]=Vr.x,r[4]=Pl.x,r[8]=ti.x,r[1]=Vr.y,r[5]=Pl.y,r[9]=ti.y,r[2]=Vr.z,r[6]=Pl.z,r[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],l=n[4],c=n[8],u=n[12],p=n[1],g=n[5],f=n[9],y=n[13],_=n[2],T=n[6],m=n[10],x=n[14],w=n[3],D=n[7],A=n[11],P=n[15],C=r[0],h=r[4],R=r[8],H=r[12],U=r[1],V=r[5],J=r[9],S=r[13],W=r[2],et=r[6],Q=r[10],Y=r[14],j=r[3],Z=r[7],lt=r[11],vt=r[15];return s[0]=a*C+l*U+c*W+u*j,s[4]=a*h+l*V+c*et+u*Z,s[8]=a*R+l*J+c*Q+u*lt,s[12]=a*H+l*S+c*Y+u*vt,s[1]=p*C+g*U+f*W+y*j,s[5]=p*h+g*V+f*et+y*Z,s[9]=p*R+g*J+f*Q+y*lt,s[13]=p*H+g*S+f*Y+y*vt,s[2]=_*C+T*U+m*W+x*j,s[6]=_*h+T*V+m*et+x*Z,s[10]=_*R+T*J+m*Q+x*lt,s[14]=_*H+T*S+m*Y+x*vt,s[3]=w*C+D*U+A*W+P*j,s[7]=w*h+D*V+A*et+P*Z,s[11]=w*R+D*J+A*Q+P*lt,s[15]=w*H+D*S+A*Y+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],l=t[5],c=t[9],u=t[13],p=t[2],g=t[6],f=t[10],y=t[14],_=t[3],T=t[7],m=t[11],x=t[15],w=c*y-u*f,D=l*y-u*g,A=l*f-c*g,P=a*y-u*p,C=a*f-c*p,h=a*g-l*p;return e*(T*w-m*D+x*A)-n*(_*w-m*P+x*C)+r*(_*D-T*P+x*h)-s*(_*A-T*C+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],u=t[6],p=t[10];return e*(a*p-l*u)-n*(s*p-l*c)+r*(s*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],u=t[7],p=t[8],g=t[9],f=t[10],y=t[11],_=t[12],T=t[13],m=t[14],x=t[15],w=e*l-n*a,D=e*c-r*a,A=e*u-s*a,P=n*c-r*l,C=n*u-s*l,h=r*u-s*c,R=p*T-g*_,H=p*m-f*_,U=p*x-y*_,V=g*m-f*T,J=g*x-y*T,S=f*x-y*m,W=w*S-D*J+A*V+P*U-C*H+h*R;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/W;return t[0]=(l*S-c*J+u*V)*et,t[1]=(r*J-n*S-s*V)*et,t[2]=(T*h-m*C+x*P)*et,t[3]=(f*C-g*h-y*P)*et,t[4]=(c*U-a*S-u*H)*et,t[5]=(e*S-r*U+s*H)*et,t[6]=(m*A-_*h-x*D)*et,t[7]=(p*h-f*A+y*D)*et,t[8]=(a*J-l*U+u*R)*et,t[9]=(n*U-e*J-s*R)*et,t[10]=(_*C-T*A+x*w)*et,t[11]=(g*A-p*C-y*w)*et,t[12]=(l*H-a*V-c*R)*et,t[13]=(e*V-n*H+r*R)*et,t[14]=(T*D-_*P-m*w)*et,t[15]=(p*P-g*D+f*w)*et,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,l=t.y,c=t.z,u=s*a,p=s*l;return this.set(u*a+n,u*l-r*c,u*c+r*l,0,u*l+r*c,p*l+n,p*c-r*a,0,u*c-r*l,p*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,l=e._z,c=e._w,u=s+s,p=a+a,g=l+l,f=s*u,y=s*p,_=s*g,T=a*p,m=a*g,x=l*g,w=c*u,D=c*p,A=c*g,P=n.x,C=n.y,h=n.z;return r[0]=(1-(T+x))*P,r[1]=(y+A)*P,r[2]=(_-D)*P,r[3]=0,r[4]=(y-A)*C,r[5]=(1-(f+x))*C,r[6]=(m+w)*C,r[7]=0,r[8]=(_+D)*h,r[9]=(m-w)*h,r[10]=(1-(f+T))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(r[0],r[1],r[2]).length(),l=Vs.set(r[4],r[5],r[6]).length(),c=Vs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ti.copy(this);let u=1/a,p=1/l,g=1/c;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=p,Ti.elements[5]*=p,Ti.elements[6]*=p,Ti.elements[8]*=g,Ti.elements[9]*=g,Ti.elements[10]*=g,e.setFromRotationMatrix(Ti),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,a,l=fi,c=!1){let u=this.elements,p=2*s/(e-t),g=2*s/(n-r),f=(e+t)/(e-t),y=(n+r)/(n-r),_,T;if(c)_=s/(a-s),T=a*s/(a-s);else if(l===fi)_=-(a+s)/(a-s),T=-2*a*s/(a-s);else if(l===ra)_=-a/(a-s),T=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=y,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,a,l=fi,c=!1){let u=this.elements,p=2/(e-t),g=2/(n-r),f=-(e+t)/(e-t),y=-(n+r)/(n-r),_,T;if(c)_=1/(a-s),T=a/(a-s);else if(l===fi)_=-2/(a-s),T=-(a+s)/(a-s);else if(l===ra)_=-1/(a-s),T=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=y,u[2]=0,u[6]=0,u[10]=_,u[14]=T,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fc.prototype.isMatrix4=!0;He=Fc,Vs=new nt,Ti=new He,qx=new nt(0,0,0),Yx=new nt(1,1,1),Vr=new nt,Pl=new nt,ti=new nt,Em=new He,Am=new er,nr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],l=r[8],c=r[1],u=r[5],p=r[9],g=r[2],f=r[6],y=r[10];switch(e){case"XYZ":this._y=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-be(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,y),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-be(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,y),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,y));break;case"XZY":this._z=Math.asin(-be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,y),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Em.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Em,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Am.setFromEuler(this),this.setFromQuaternion(Am,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nr.DEFAULT_ORDER="XYZ";co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$x=0,Rm=new nt,Gs=new er,Sr=new He,Ll=new nt,ja=new nt,Zx=new nt,Jx=new er,Cm=new nt(1,0,0),Im=new nt(0,1,0),Pm=new nt(0,0,1),Lm={type:"added"},Kx={type:"removed"},Ws={type:"childadded",child:null},Bh={type:"childremoved",child:null},kh=!0,zh=!0,On=class i extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new nr,n=new er,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new ue}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=kh,this.matrixWorldAutoUpdate=zh,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Cm,t)}rotateY(t){return this.rotateOnAxis(Im,t)}rotateZ(t){return this.rotateOnAxis(Pm,t)}translateOnAxis(t,e){return Rm.copy(t).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cm,t)}translateY(t){return this.translateOnAxis(Im,t)}translateZ(t){return this.translateOnAxis(Pm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ll.copy(t):Ll.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(ja,Ll,this.up):Sr.lookAt(Ll,ja,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),Gs.setFromRotationMatrix(Sr),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lm),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kx),Bh.child=t,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lm),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,Zx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,Jx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,p=c.length;u<p;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),p=a(t.images),g=a(t.shapes),f=a(t.skeletons),y=a(t.animations),_=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),y.length>0&&(n.animations=y),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(l){let c=[];for(let u in l){let p=l[u];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh=t}};On.DEFAULT_UP=new nt(0,1,0);Ii=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let T of t.hand.values()){let m=e.getJointPose(T,n),x=this._getHandJoint(u,T);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let p=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=p.position.distanceTo(g.position),y=.02,_=.005;u.inputState.pinching&&f>y+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=y-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},hs={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=zx(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Hh(a,s,t+1/3),this.g=Hh(a,s,t),this.b=Hh(a,s,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=Ng[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}copyLinearToSRGB(t){return this.r=na(t.r),this.g=na(t.g),this.b=na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Me.workingToColorSpace(Nn.copy(this),t),Math.round(be(Nn.r*255,0,255))*65536+Math.round(be(Nn.g*255,0,255))*256+Math.round(be(Nn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,r=Nn.g,s=Nn.b,a=Math.max(n,r,s),l=Math.min(n,r,s),c,u,p=(l+a)/2;if(l===a)c=0,u=0;else{let g=a-l;switch(u=p<=.5?g/(a+l):g/(2-a-l),a){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=p,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Rn){Me.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,r=Nn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(hs),Ei.s===0&&(Ei.h=hs.h),hs.s===0&&(hs.h=Ei.h);let n=Dh(Ei.h,hs.h,e),r=Dh(Ei.s,hs.s,e),s=Dh(Ei.l,hs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new se;se.NAMES=Ng;gs=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new nt,wr=new nt,Vh=new nt,Tr=new nt,Xs=new nt,qs=new nt,Dm=new nt,Gh=new nt,Wh=new nt,Xh=new nt,qh=new Ve,Yh=new Ve,$h=new Ve,uo=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ai.subVectors(t,e),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ai.subVectors(r,e),wr.subVectors(n,e),Vh.subVectors(t,e);let a=Ai.dot(Ai),l=Ai.dot(wr),c=Ai.dot(Vh),u=wr.dot(wr),p=wr.dot(Vh),g=a*u-l*l;if(g===0)return s.set(0,0,0),null;let f=1/g,y=(u*c-l*p)*f,_=(a*p-l*c)*f;return s.set(1-y-_,_,y)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(t,e,n,r,s,a,l,c){return this.getBarycoord(t,e,n,r,Tr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Tr.x),c.addScaledVector(a,Tr.y),c.addScaledVector(l,Tr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return qh.setScalar(0),Yh.setScalar(0),$h.setScalar(0),qh.fromBufferAttribute(t,e),Yh.fromBufferAttribute(t,n),$h.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(qh,s.x),a.addScaledVector(Yh,s.y),a.addScaledVector($h,s.z),a}static isFrontFacing(t,e,n,r){return Ai.subVectors(n,e),wr.subVectors(t,e),Ai.cross(wr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Ai.cross(wr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,l;Xs.subVectors(r,n),qs.subVectors(s,n),Gh.subVectors(t,n);let c=Xs.dot(Gh),u=qs.dot(Gh);if(c<=0&&u<=0)return e.copy(n);Wh.subVectors(t,r);let p=Xs.dot(Wh),g=qs.dot(Wh);if(p>=0&&g<=p)return e.copy(r);let f=c*g-p*u;if(f<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(Xs,a);Xh.subVectors(t,s);let y=Xs.dot(Xh),_=qs.dot(Xh);if(_>=0&&y<=_)return e.copy(s);let T=y*u-c*_;if(T<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(qs,l);let m=p*_-y*g;if(m<=0&&g-p>=0&&y-_>=0)return Dm.subVectors(s,r),l=(g-p)/(g-p+(y-_)),e.copy(r).addScaledVector(Dm,l);let x=1/(m+T+f);return a=T*x,l=f*x,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ir=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(s,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(t.matrixWorld),this.union(Dl)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(to),Nl.subVectors(this.max,to),Ys.subVectors(t.a,to),$s.subVectors(t.b,to),Zs.subVectors(t.c,to),!Zh(jx,Ys,$s,Zs,Nl)))return!1;Gr.subVectors($s,Ys),Wr.subVectors(Zs,$s),ds.subVectors(Ys,Zs);let e=[0,-Gr.z,Gr.y,0,-Wr.z,Wr.y,0,-ds.z,ds.y,Gr.z,0,-Gr.x,Wr.z,0,-Wr.x,ds.z,0,-ds.x,-Gr.y,Gr.x,0,-Wr.y,Wr.x,0,-ds.y,ds.x,0];return Zh(e,Ys,$s,Zs,Nl)?(Ul.crossVectors(Gr,Wr),e=[Ul.x,Ul.y,Ul.z],Zh(e,Ys,$s,Zs,Nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Er=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ri=new nt,Dl=new ir,Ys=new nt,$s=new nt,Zs=new nt,Gr=new nt,Wr=new nt,ds=new nt,to=new nt,Nl=new nt,Ul=new nt,fs=new nt,jx=[1,0,0,0,1,0,0,0,1];fn=new nt,Fl=new fe,ty=0,Pi=class extends tr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ty++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cg,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Ud(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fl.fromBufferAttribute(this,e),Fl.applyMatrix3(t),this.setXY(e,Fl.x,Fl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Hx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vx(t,this.array)}},ho=class extends Pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},fo=class extends Pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Cn=class extends Pi{constructor(t,e,n){super(new Float32Array(t),e,n)}},ey=new ir,eo=new nt,Jh=new nt,qr=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ey.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(eo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(Jh)),this.expandByPoint(eo.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ny=0,di=new He,Kh=new On,Js=new nt,ei=new ir,no=new ir,Ji=new nt,Ol=new nt,Bl=new nt,rr=class i extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ox(t)?fo:ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ue().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Ol.addVectors(this.boundingBox.min,ei.min),Bl.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Ol),this.boundingBox.expandByPoint(Bl)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let l=e[s];no.setFromBufferAttribute(l),this.morphTargetsRelative?(Ol.addVectors(ei.min,no.min),Bl.addVectors(ei.max,no.max),ei.expandByPoint(Ol),ei.expandByPoint(Bl)):(ei.expandByPoint(no.min),ei.expandByPoint(no.max))}ei.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ji.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ji));if(e)for(let s=0,a=e.length;s<a;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,p=l.count;u<p;u++)Ji.fromBufferAttribute(l,u),c&&(Js.fromBufferAttribute(t,u),Ji.add(Js)),r=Math.max(r,n.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],u=new Uint8Array(n.count);for(let H=0;H<n.count;H++)l[H]=new nt,c[H]=new nt;let p=new nt,g=new nt,f=new nt,y=new fe,_=new fe,T=new fe,m=new nt,x=new nt;function w(H,U,V){u[H]=u[U]=u[V]=1,p.fromBufferAttribute(n,H),g.fromBufferAttribute(n,U),f.fromBufferAttribute(n,V),y.fromBufferAttribute(s,H),_.fromBufferAttribute(s,U),T.fromBufferAttribute(s,V),g.sub(p),f.sub(p),_.sub(y),T.sub(y);let J=1/(_.x*T.y-T.x*_.y);isFinite(J)&&(m.copy(g).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(J),x.copy(f).multiplyScalar(_.x).addScaledVector(g,-T.x).multiplyScalar(J),l[H].add(m),l[U].add(m),l[V].add(m),c[H].add(x),c[U].add(x),c[V].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let H=0,U=D.length;H<U;++H){let V=D[H],J=V.start,S=V.count;for(let W=J,et=Math.min(t.count,J+S);W<et;W+=3)w(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let A=new nt,P=new nt,C=new nt,h=new nt;function R(H){C.fromBufferAttribute(r,H),h.copy(C);let U=l[H];A.copy(U),A.sub(C.multiplyScalar(C.dot(U))).normalize(),A.lengthSq()===0&&(Math.abs(h.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(h,A).normalize()),P.crossVectors(h,U);let J=P.dot(c[H])<0?-1:1;a.setXYZW(H,A.x,A.y,A.z,J)}for(let H=0,U=n.count;H<U;++H)u[H]&&R(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,y=n.count;f<y;f++)n.setXYZ(f,0,0,0);let r=new nt,s=new nt,a=new nt,l=new nt,c=new nt,u=new nt,p=new nt,g=new nt;if(t)for(let f=0,y=t.count;f<y;f+=3){let _=t.getX(f+0),T=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,T),a.fromBufferAttribute(e,m),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,m),l.add(p),c.add(p),u.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,y=e.count;f<y;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),p.subVectors(a,s),g.subVectors(r,s),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ji.fromBufferAttribute(t,e),Ji.normalize(),t.setXYZ(e,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function t(l,c){let u=l.array,p=l.itemSize,g=l.normalized,f=new u.constructor(c.length*p),y=0,_=0;for(let T=0,m=c.length;T<m;T++){l.isInterleavedBufferAttribute?y=c[T]*l.data.stride+l.offset:y=c[T]*p;for(let x=0;x<p;x++)f[_++]=u[y++]}return new Pi(f,p,g)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let p=0,g=u.length;p<g;p++){let f=u[p],y=t(f,n);c.push(y)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],p=[];for(let g=0,f=u.length;g<f;g++){let y=u[g];p.push(y.toJSON(t.data))}p.length>0&&(r[c]=p,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let p=r[u];this.setAttribute(u,p.clone(e))}let s=t.morphAttributes;for(let u in s){let p=[],g=s[u];for(let f=0,y=g.length;f<y;f++)p.push(g[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,p=a.length;u<p;u++){let g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qh=new nt,iy=new nt,ry=new ue,Ci=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Qh.subVectors(n,e).cross(iy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Qh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ry.getNormalMatrix(t),r=this.coplanarPoint(Qh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sy=0,Cr=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=pa,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ar=new nt,jh=new nt,kl=new nt,zl=new nt,_c=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){jh.copy(t).add(e).multiplyScalar(.5),kl.copy(e).sub(t).normalize(),zl.copy(this.origin).sub(jh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(kl),l=zl.dot(this.direction),c=-zl.dot(kl),u=zl.lengthSq(),p=Math.abs(1-a*a),g,f,y,_;if(p>0)if(g=a*c-l,f=a*l-c,_=s*p,g>=0)if(f>=-_)if(f<=_){let T=1/p;g*=T,f*=T,y=g*(g+a*f+2*l)+f*(a*g+f+2*c)+u}else f=s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;else f=-s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;else f<=-_?(g=Math.max(0,-(-a*s+l)),f=g>0?-s:Math.min(Math.max(-s,-c),s),y=-g*g+f*(f+2*c)+u):f<=_?(g=0,f=Math.min(Math.max(-s,-c),s),y=f*(f+2*c)+u):(g=Math.max(0,-(a*s+l)),f=g>0?s:Math.min(Math.max(-s,-c),s),y=-g*g+f*(f+2*c)+u);else f=a>0?-s:s,g=Math.max(0,-(a*f+l)),y=-g*g+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(jh).addScaledVector(kl,f),y}intersectSphere(t,e){if(t.radius<0)return null;Ar.subVectors(t.center,this.origin);let n=Ar.dot(this.direction),r=Ar.dot(Ar)-n*n,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,l,c,u=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,r=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,r=(t.min.x-f.x)*u),p>=0?(s=(t.min.y-f.y)*p,a=(t.max.y-f.y)*p):(s=(t.max.y-f.y)*p,a=(t.min.y-f.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),g>=0?(l=(t.min.z-f.z)*g,c=(t.max.z-f.z)*g):(l=(t.max.z-f.z)*g,c=(t.min.z-f.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,n,r,s){let a=this.origin,l=this.direction,c=l.x,u=l.y,p=l.z,g=t.x-a.x,f=t.y-a.y,y=t.z-a.z,_=e.x-a.x,T=e.y-a.y,m=e.z-a.z,x=n.x-a.x,w=n.y-a.y,D=n.z-a.z,A=Math.abs(c),P=Math.abs(u),C=Math.abs(p),h,R,H,U,V,J,S,W,et,Q,Y,j;if(A>=P&&A>=C?(H=c,J=g,et=_,j=x,c>=0?(h=u,R=p,U=f,V=y,S=T,W=m,Q=w,Y=D):(h=p,R=u,U=y,V=f,S=m,W=T,Q=D,Y=w)):P>=C?(H=u,J=f,et=T,j=w,u>=0?(h=p,R=c,U=y,V=g,S=m,W=_,Q=D,Y=x):(h=c,R=p,U=g,V=y,S=_,W=m,Q=x,Y=D)):(H=p,J=y,et=m,j=D,p>=0?(h=c,R=u,U=g,V=f,S=_,W=T,Q=x,Y=w):(h=u,R=c,U=f,V=g,S=T,W=_,Q=w,Y=x)),H===0)return null;let Z=h/H,lt=R/H,vt=1/H,Pt=U-Z*J,ee=V-lt*J,ot=S-Z*et,ct=W-lt*et,Ht=Q-Z*j,Zt=Y-lt*j,Dt=Ht*ct-Zt*ot,bt=Pt*Zt-ee*Ht,tn=ot*ee-ct*Pt;if(r){if(Dt<0||bt<0||tn<0)return null}else if((Dt<0||bt<0||tn<0)&&(Dt>0||bt>0||tn>0))return null;let Gt=Dt+bt+tn;if(Gt===0)return null;let ye=vt*(Dt*J+bt*et+tn*j);return(Gt>0?ye<0:ye>0)?null:this.at(ye/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vc=class extends Cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nm=new He,ps=new _c,Hl=new qr,Um=new nt,Vl=new nt,Gl=new nt,Wl=new nt,Fm=new nt,Om=new nt,Bm=new nt,Xl=new fe,ql=new fe,Yl=new fe,td=new Ve,$l=new Ve,km=new nt,Zl=new nt,sn=class extends On{constructor(t=new rr,e=new vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],a=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){$l.setScalar(0);for(let u=0,p=a.length;u<p;u++){let g=c[u];g!==0&&(td.fromBufferAttribute(a[u],e),l?$l.addScaledVector(td,g):$l.addScaledVector(td.sub(n),g))}n.add($l)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),ps.copy(t.ray).recast(t.near),!(Hl.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Hl,Um)===null||ps.origin.distanceToSquared(Um)>(t.far-t.near)**2))&&(Nm.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Nm),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let r,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,p=s.attributes.uv1,g=s.attributes.normal,f=s.groups,y=s.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],x=a[m.materialIndex],w=Math.max(m.start,y.start),D=Math.min(l.count,Math.min(m.start+m.count,y.start+y.count));for(let A=w,P=D;A<P;A+=3){let C=l.getX(A),h=l.getX(A+1),R=l.getX(A+2);r=Jl(this,x,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,y.start),T=Math.min(l.count,y.start+y.count);for(let m=_,x=T;m<x;m+=3){let w=l.getX(m),D=l.getX(m+1),A=l.getX(m+2);r=Jl(this,a,t,n,u,p,g,w,D,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let m=f[_],x=a[m.materialIndex],w=Math.max(m.start,y.start),D=Math.min(c.count,Math.min(m.start+m.count,y.start+y.count));for(let A=w,P=D;A<P;A+=3){let C=A,h=A+1,R=A+2;r=Jl(this,x,t,n,u,p,g,C,h,R),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let _=Math.max(0,y.start),T=Math.min(c.count,y.start+y.count);for(let m=_,x=T;m<x;m+=3){let w=m,D=m+1,A=m+2;r=Jl(this,a,t,n,u,p,g,w,D,A),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};po=class extends Fn{constructor(t=null,e=1,n=1,r,s,a,l,c,u=je,p=je,g,f){super(null,a,l,c,u,p,r,s,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mo=class extends Pi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new He,zm=new He,Kl=[],Hm=new ir,oy=new He,io=new sn,ro=new qr,go=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,oy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ir),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Hm.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Hm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),ro.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[a+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),t.ray.intersectsSphere(ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ks),zm.multiplyMatrices(n,Ks),io.matrixWorld=zm,io.raycast(t,Kl);for(let a=0,l=Kl.length;a<l;a++){let c=Kl[a];c.instanceId=s,c.object=this,e.push(c)}Kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(r*this.count),r,this.count,Vc,si));let s=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new qr,ly=new fe(.5,.5),Ql=new nt,Yr=class{constructor(t=new Ci,e=new Ci,n=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi,n=!1){let r=this.planes,s=t.elements,a=s[0],l=s[1],c=s[2],u=s[3],p=s[4],g=s[5],f=s[6],y=s[7],_=s[8],T=s[9],m=s[10],x=s[11],w=s[12],D=s[13],A=s[14],P=s[15];if(r[0].setComponents(u-a,y-p,x-_,P-w).normalize(),r[1].setComponents(u+a,y+p,x+_,P+w).normalize(),r[2].setComponents(u+l,y+g,x+T,P+D).normalize(),r[3].setComponents(u-l,y-g,x-T,P-D).normalize(),n)r[4].setComponents(c,f,m,A).normalize(),r[5].setComponents(u-c,y-f,x-m,P-A).normalize();else if(r[4].setComponents(u-c,y-f,x-m,P-A).normalize(),e===fi)r[5].setComponents(u+c,y+f,x+m,P+A).normalize();else if(e===ra)r[5].setComponents(c,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=ly.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ql.x=r.normal.x>0?t.max.x:t.min.x,Ql.y=r.normal.y>0?t.max.y:t.min.y,Ql.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vm=new He,bc=class i{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Vm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Yr),n[r].setFromProjectionMatrix(Vm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Yr),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},xo=class extends Fn{constructor(t=[],e=Lr,n,r,s,a,l,c,u,p){super(t,e,n,r,s,a,l,c,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yo=class extends Fn{constructor(t,e,n,r,s,a,l,c,u){super(t,e,n,r,s,a,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ir=class extends Fn{constructor(t,e,n=Di,r,s,a,l=je,c=je,u,p=ji,g=1){if(p!==ji&&p!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,r,s,a,l,c,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_o=class extends Ir{constructor(t,e=Di,n=Lr,r,s,a=je,l=je,c,u=ji){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,r,s,a,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},vo=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$r=class i extends rr{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],u=[],p=[],g=[],f=0,y=0;_("z","y","x",-1,-1,n,e,t,a,s,0),_("z","y","x",1,-1,n,e,-t,a,s,1),_("x","z","y",1,1,t,n,e,r,a,2),_("x","z","y",1,-1,t,n,-e,r,a,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Cn(u,3)),this.setAttribute("normal",new Cn(p,3)),this.setAttribute("uv",new Cn(g,2));function _(T,m,x,w,D,A,P,C,h,R,H){let U=A/h,V=P/R,J=A/2,S=P/2,W=C/2,et=h+1,Q=R+1,Y=0,j=0,Z=new nt;for(let lt=0;lt<Q;lt++){let vt=lt*V-S;for(let Pt=0;Pt<et;Pt++){let ee=Pt*U-J;Z[T]=ee*w,Z[m]=vt*D,Z[x]=W,u.push(Z.x,Z.y,Z.z),Z[T]=0,Z[m]=0,Z[x]=C>0?1:-1,p.push(Z.x,Z.y,Z.z),g.push(Pt/h),g.push(1-lt/R),Y+=1}}for(let lt=0;lt<R;lt++)for(let vt=0;vt<h;vt++){let Pt=f+vt+et*lt,ee=f+vt+et*(lt+1),ot=f+(vt+1)+et*(lt+1),ct=f+(vt+1)+et*lt;c.push(Pt,ee,ct),c.push(ee,ot,ct),j+=6}l.addGroup(y,j,H),y+=j,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bo=class i extends rr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,a=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,p=c+1,g=t/l,f=e/c,y=[],_=[],T=[],m=[];for(let x=0;x<p;x++){let w=x*f-a;for(let D=0;D<u;D++){let A=D*g-s;_.push(A,-w,0),T.push(0,0,1),m.push(D/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let w=0;w<l;w++){let D=w+u*x,A=w+u*(x+1),P=w+1+u*(x+1),C=w+1+u*x;y.push(D,A,C),y.push(A,P,C)}this.setIndex(y),this.setAttribute("position",new Cn(_,3)),this.setAttribute("normal",new Cn(T,3)),this.setAttribute("uv",new Cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};Ug={clone:Ms,merge:Bn},uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sr=class extends Cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uy,this.fragmentShader=hy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=cy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(r.value);break;case"m4":this.uniforms[n].value=new He().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mc=class extends sr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pr=class extends Cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mo=class extends Pr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},So=class extends Cr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zo,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sc=class extends Cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Zr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}a=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Zr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,l=r[s],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case rd:s=t,l=2*e-n;break;case sd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rd:a=t,c=2*n-e;break;case sd:a=1,c=n+r[1]-r[0];break;default:a=t-1,c=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*p,this._offsetNext=a*p}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,y=this._weightNext,_=(n-e)/(r-e),T=_*_,m=T*_,x=-f*m+2*f*T-f*_,w=(1+f)*m+(-1.5-2*f)*T+(-.5+f)*_+1,D=(-1-y)*m+(1.5+y)*T+.5*_,A=y*m-y*T;for(let P=0;P!==l;++P)s[P]=x*a[p+P]+w*a[u+P]+D*a[c+P]+A*a[g+P];return s}},Ec=class extends Zr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=(n-e)/(r-e),g=1-p;for(let f=0;f!==l;++f)s[f]=a[u+f]*g+a[c+f]*p;return s}},Ac=class extends Zr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends Zr{interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,p=this.inTangents,g=this.outTangents;if(!p||!g){let _=(n-e)/(r-e),T=1-_;for(let m=0;m!==l;++m)s[m]=a[u+m]*T+a[c+m]*_;return s}let f=l*2,y=t-1;for(let _=0;_!==l;++_){let T=a[u+_],m=a[c+_],x=y*f+_*2,w=g[x],D=g[x+1],A=t*f+_*2,P=p[A],C=p[A+1],h=fy(n,e,w,P,r);s[_]=Fg(h,T,D,C,m)}return s}};ii=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),jl(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case so:e=this.InterpolantFactoryMethodDiscrete;break;case pc:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case nd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return so;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;jl(this.settings)&&(Wm(this.settings.inTangents,t),Wm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;jl(this.settings)&&(Xm(this.settings.inTangents,t),Xm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){re("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){re("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&kx(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){re("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ic,s=t.length-1,a=1;for(let l=1;l<s;++l){let c=!1,u=t[l],p=t[l+1];if(u!==p&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,f=g-n,y=g+n;for(let _=0;_!==n;++_){let T=e[g+_];if(T!==e[f+_]||T!==e[y+_]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let g=l*n,f=a*n;for(let y=0;y!==n;++y)e[f+y]=e[g+y]}++a}}if(s>0){t[a]=t[s];for(let l=s*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,jl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=pc;Jr=class extends ii{constructor(t,e,n){super(t,e,n)}};Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=so;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;Cc=class extends ii{constructor(t,e,n,r){super(t,e,n,r)}};Cc.prototype.ValueTypeName="color";Ic=class extends ii{constructor(t,e,n,r){super(t,e,n,r)}};Ic.prototype.ValueTypeName="number";Pc=class extends Zr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let p=u+l;u!==p;u+=4)er.slerpFlat(s,0,a,u-l,a,u,c);return s}},wo=class extends ii{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;Kr=class extends ii{constructor(t,e,n){super(t,e,n)}};Kr.prototype.ValueTypeName="string";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=so;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;Lc=class extends ii{constructor(t,e,n,r){super(t,e,n,r)}};Lc.prototype.ValueTypeName="vector";sc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(qm(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!qm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Dc=class{constructor(t,e,n){let r=this,s=!1,a=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,s===!1&&r.onStart!==void 0&&r.onStart(p,a,l),s=!0},this.itemEnd=function(p){a++,r.onProgress!==void 0&&r.onProgress(p,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,g){return u.push(p,g),this},this.removeHandler=function(p){let g=u.indexOf(p);return g!==-1&&u.splice(g,2),this},this.getHandler=function(p){for(let g=0,f=u.length;g<f;g+=2){let y=u[g],_=u[g+1];if(y.global&&(y.lastIndex=0),y.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Og=new Dc,ca=class{constructor(t){this.manager=t!==void 0?t:Og,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";js=new WeakMap,Nc=class extends ca{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=sc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let g=js.get(a);g===void 0&&(g=[],js.set(a,g)),g.push({onLoad:e,onError:r})}return a}let l=sa("img");function c(){p(),e&&e(this);let g=js.get(this)||[];for(let f=0;f<g.length;f++){let y=g[f];y.onLoad&&y.onLoad(this)}js.delete(this),s.manager.itemEnd(t)}function u(g){p(),r&&r(g),sc.remove(`image:${t}`);let f=js.get(this)||[];for(let y=0;y<f.length;y++){let _=f[y];_.onError&&_.onError(g)}js.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function p(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),sc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},To=class extends ca{constructor(t){super(t)}load(t,e,n,r){let s=new Fn,a=new Nc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},ua=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Eo=class extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ed=new He,Ym=new nt,$m=new nt,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ym.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ym),$m.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($m),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===ra||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(ed)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=new nt,ec=new er,Ki=new nt,Ro=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tc,ec,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ki.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(tc,ec,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,ec,Ki.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xr=new nt,Zm=new fe,Jm=new fe,Un=class extends Ro{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Lh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,e){return this.getViewBounds(t,Zm,Jm),e.subVectors(Jm,Zm)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lh*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/u,r*=a.width/c,n*=a.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ad=class extends Ao{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends ua{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ad}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Io=class extends Ro{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,a=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},od=class extends Ao{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ha=class extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ta=-90,ea=1,da=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(ta,ea,t,e);r.layers=this.layers,this.add(r);let s=new Un(ta,ea,t,e);s.layers=this.layers,this.add(s);let a=new Un(ta,ea,t,e);a.layers=this.layers,this.add(a);let l=new Un(ta,ea,t,e);l.layers=this.layers,this.add(l);let c=new Un(ta,ea,t,e);c.layers=this.layers,this.add(c);let u=new Un(ta,ea,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,l,c]=e;for(let u of e)this.remove(u);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,u,p]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,f,y),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Uc=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Od="\\[\\]\\.:\\/",py=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",my="[^"+Od.replace("\\.","")+"]",gy=/((?:WC+[\/:])*)/.source.replace("WC",Bd),xy=/(WCOD+)?/.source.replace("WCOD",my),yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),_y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),vy=new RegExp("^"+gy+xy+yy+_y+"$"),by=["material","materials","bones","map"],nc=["__proto__","constructor","prototype"],ld=class{constructor(t,e,n){let r=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(py,"")}static parseTrackName(t){let e=vy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);by.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(nc.includes(n)||nc.includes(e.objectIndex)||nc.includes(r)||nc.includes(s)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[r];if(a===void 0){let u=e.nodeName;re("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=ld;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];HS=new Float32Array(1),Wd=class Wd{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Wd.prototype.isMatrix2=!0;cd=Wd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function s0(){let i=null,t=!1,e=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function wy(i){let t=new WeakMap;function e(c,u){let p=c.array,g=c.usage,f=p.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,p,g),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,u,p){let g=u.array,f=u.updateRanges;if(i.bindBuffer(p,c),f.length===0)i.bufferSubData(p,0,g);else{f.sort(r);let y=0;for(let _=1;_<f.length;_++){let T=f[y],m=f[_];m.start<=T.start+T.count+1?T.count=Math.max(T.count,m.start+m.count-T.start):(++y,f[y]=m)}f.length=y+1;for(let _=0,T=f.length;_<T;_++){let m=f[_];i.bufferSubData(p,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,u));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,u),p.version=c.version}}return{get:s,remove:a,update:l}}function Eu(i,t,e){return new Wo(i,{minFilter:vs,generateMipmaps:t,type:Ni,colorSpace:ao,depthBuffer:e})}function ya(i,t,e){return new sr({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:In,blending:ys,depthTest:!1,depthWrite:!1})}function Bg(i){return ya(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kg(i){return ya(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ab(){return ya("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function lb(i,t,e,n,r,s){let a=new se(0),l=r===!0?0:1,c,u,p=null,g=0,f=null,y=new WeakMap,_=null;function T(P){let C=P.isScene===!0?P.background:null;if(C&&C.isTexture){let h=C.mapping;(h===Lr||h===Qr||h===Lo||h===Do)&&P.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=m(P):C=t.get(C)}return C}function m(P){let C=P.background,h=y.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},y.set(P,h));let R=P.backgroundBlurriness;if(h.texture!==C||h.version!==C.pmremVersion||h.blurriness!==R){let H=C.image;if(!(H&&(C.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;_===null&&(_=new $d(i)),h.renderTarget=_.fromTexture(C,R,h.renderTarget),h.texture!==C&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),C.addEventListener("dispose",h.onTextureDispose),h.texture=C),h.version=C.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function x(P){let C=!1,h=T(P);h===null?D(a,l):h&&h.isColor&&(D(h,1),C=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(P,C){let h=T(C);h&&h.isCubeTexture?(u===void 0&&(u=new sn(new $r(1,1,1),new sr({name:"BackgroundCubeMaterial",uniforms:Ms(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,H,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(C.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(a0),u.material.toneMapped=Me.getTransfer(h.colorSpace)!==Le,(p!==h||g!==h.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new sn(new bo(2,2),new sr({name:"BackgroundMaterial",uniforms:Ms(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Me.getTransfer(h.colorSpace)!==Le,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(p!==h||g!==h.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=h,g=h.version,f=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function D(P,C){P.getRGB(Su,Fd(i)),e.buffers.color.setClear(Su.r,Su.g,Su.b,C,s)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),y=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(P,C=1){a.set(P),l=C,D(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,D(a,l)},render:x,addToRenderList:w,dispose:A}}function cb(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,a=!1;function l(V,J,S,W,et){let Q=!1,Y=g(V,W,S,J);s!==Y&&(s=Y,u(s.object)),Q=y(V,W,S,et),Q&&_(V,W,S,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,A(V,J,S,W),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function u(V){return i.bindVertexArray(V)}function p(V){return i.deleteVertexArray(V)}function g(V,J,S,W){let et=W.wireframe===!0,Q=n[J.id];Q===void 0&&(Q={},n[J.id]=Q);let Y=V.isInstancedMesh===!0?V.id:0,j=Q[Y];j===void 0&&(j={},Q[Y]=j);let Z=j[S.id];Z===void 0&&(Z={},j[S.id]=Z);let lt=Z[et];return lt===void 0&&(lt=f(c()),Z[et]=lt),lt}function f(V){let J=[],S=[],W=[];for(let et=0;et<e;et++)J[et]=0,S[et]=0,W[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:S,attributeDivisors:W,object:V,attributes:{},index:null}}function y(V,J,S,W){let et=s.attributes,Q=J.attributes,Y=0,j=S.getAttributes();for(let Z in j)if(j[Z].location>=0){let vt=et[Z],Pt=Q[Z];if(Pt===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==W}function _(V,J,S,W){let et={},Q=J.attributes,Y=0,j=S.getAttributes();for(let Z in j)if(j[Z].location>=0){let vt=Q[Z];vt===void 0&&(Z==="instanceMatrix"&&V.instanceMatrix&&(vt=V.instanceMatrix),Z==="instanceColor"&&V.instanceColor&&(vt=V.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),et[Z]=Pt,Y++}s.attributes=et,s.attributesNum=Y,s.index=W}function T(){let V=s.newAttributes;for(let J=0,S=V.length;J<S;J++)V[J]=0}function m(V){x(V,0)}function x(V,J){let S=s.newAttributes,W=s.enabledAttributes,et=s.attributeDivisors;S[V]=1,W[V]===0&&(i.enableVertexAttribArray(V),W[V]=1),et[V]!==J&&(i.vertexAttribDivisor(V,J),et[V]=J)}function w(){let V=s.newAttributes,J=s.enabledAttributes;for(let S=0,W=J.length;S<W;S++)J[S]!==V[S]&&(i.disableVertexAttribArray(S),J[S]=0)}function D(V,J,S,W,et,Q,Y){Y===!0?i.vertexAttribIPointer(V,J,S,et,Q):i.vertexAttribPointer(V,J,S,W,et,Q)}function A(V,J,S,W){T();let et=W.attributes,Q=S.getAttributes(),Y=J.defaultAttributeValues;for(let j in Q){let Z=Q[j];if(Z.location>=0){let lt=et[j];if(lt===void 0&&(j==="instanceMatrix"&&V.instanceMatrix&&(lt=V.instanceMatrix),j==="instanceColor"&&V.instanceColor&&(lt=V.instanceColor)),lt!==void 0){let vt=lt.normalized,Pt=lt.itemSize,ee=t.get(lt);if(ee===void 0)continue;let ot=ee.buffer,ct=ee.type,Ht=ee.bytesPerElement,Zt=ct===i.INT||ct===i.UNSIGNED_INT||lt.gpuType===kc;if(lt.isInterleavedBufferAttribute){let Dt=lt.data,bt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,tn=lt.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let Gt=0;Gt<Z.locationSize;Gt++)x(Z.location+Gt,Dt.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Gt=0;Gt<Z.locationSize;Gt++)m(Z.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Gt=0;Gt<Z.locationSize;Gt++)D(Z.location+Gt,Pt/Z.locationSize,ct,vt,bt*Ht,(tn+Pt/Z.locationSize*Gt)*Ht,Zt)}else{if(lt.isInstancedBufferAttribute){for(let Dt=0;Dt<Z.locationSize;Dt++)x(Z.location+Dt,lt.meshPerAttribute);V.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)m(Z.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Dt=0;Dt<Z.locationSize;Dt++)D(Z.location+Dt,Pt/Z.locationSize,ct,vt,Pt*Ht,Pt/Z.locationSize*Dt*Ht,Zt)}}else if(Y!==void 0){let vt=Y[j];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Z.location,vt);break;case 3:i.vertexAttrib3fv(Z.location,vt);break;case 4:i.vertexAttrib4fv(Z.location,vt);break;default:i.vertexAttrib1fv(Z.location,vt)}}}}w()}function P(){H();for(let V in n){let J=n[V];for(let S in J){let W=J[S];for(let et in W){let Q=W[et];for(let Y in Q)p(Q[Y].object),delete Q[Y];delete W[et]}}delete n[V]}}function C(V){if(n[V.id]===void 0)return;let J=n[V.id];for(let S in J){let W=J[S];for(let et in W){let Q=W[et];for(let Y in Q)p(Q[Y].object),delete Q[Y];delete W[et]}}delete n[V.id]}function h(V){for(let J in n){let S=n[J];for(let W in S){let et=S[W];if(et[V.id]===void 0)continue;let Q=et[V.id];for(let Y in Q)p(Q[Y].object),delete Q[Y];delete et[V.id]}}}function R(V){for(let J in n){let S=n[J],W=V.isInstancedMesh===!0?V.id:0,et=S[W];if(et!==void 0){for(let Q in et){let Y=et[Q];for(let j in Y)p(Y[j].object),delete Y[j];delete et[Q]}delete S[W],Object.keys(S).length===0&&delete n[J]}}}function H(){U(),a=!0,s!==r&&(s=r,u(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:H,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:T,enableAttribute:m,disableUnusedAttributes:w}}function ub(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function l(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let y=0;y<p;y++)f+=u[y];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function hb(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(h){return!(h!==Ui&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==$n&&h!==si&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=c(u);p!==u&&(ae("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:A,maxSamples:P,samples:C}}function db(i){let t=this,e=null,n=0,r=!1,s=!1,a=new Ci,l=new ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let y=g.length!==0||f||n!==0||r;return r=f,n=g.length,y},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,f){e=p(g,f,0)},this.setState=function(g,f,y){let _=g.clippingPlanes,T=g.clipIntersection,m=g.clipShadows,x=i.get(g);if(!r||_===null||_.length===0||s&&!m)s?p(null):u();else{let w=s?0:n,D=w*4,A=x.clippingState||null;c.value=A,A=p(_,f,D,y);for(let P=0;P!==D;++P)A[P]=e[P];x.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=w}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,f,y,_){let T=g!==null?g.length:0,m=null;if(T!==0){if(m=c.value,_!==!0||m===null){let x=y+T*4,w=f.matrixWorldInverse;l.getNormalMatrix(w),(m===null||m.length<x)&&(m=new Float32Array(x));for(let D=0,A=y;D!==T;++D,A+=4)a.copy(g[D]).applyMatrix4(w,l),a.normal.toArray(m,A),m[A+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}function yb(){return ya("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function _b(){return ya("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function vb(){return ya("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pb}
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
	`)}function bb(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,y=!1){return f==null?null:y?a(f):s(f)}function s(f){if(f&&f.isTexture){let y=f.mapping;if(y===Lo||y===Do)if(t.has(f)){let _=t.get(f).texture;return l(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new Wo(_.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",u),l(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let y=f.mapping,_=y===Lo||y===Do,T=y===Lr||y===Qr;if(_||T){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new xa(i)),m=_?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let w=f.image;return _&&w&&w.height>0||T&&w&&c(w)?(n===null&&(n=new xa(i)),m=_?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",p),m.texture):null}}}return f}function l(f,y){return y===Lo?f.mapping=Lr:y===Do&&(f.mapping=Qr),f}function c(f){let y=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&y++;return y===_}function u(f){let y=f.target;y.removeEventListener("dispose",u);let _=t.get(y);_!==void 0&&(t.delete(y),_.dispose())}function p(f){let y=f.target;y.removeEventListener("dispose",p);let _=e.get(y);_!==void 0&&(e.delete(y),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function Mb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&pi("WebGLRenderer: "+n+" extension not supported."),r}}}function Sb(i,t,e,n){let r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete r[_.id],a.unregister(_);let T=s.get(_);T&&(t.remove(T),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,T){return r[T.id]!==void 0||(T.addEventListener("dispose",l),r[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function p(_){let T=_.attributes;for(let m in T)t.update(T[m],i.ARRAY_BUFFER)}function g(_){let T=_.index,m=_.attributes.position,x=0;if(m===void 0)return;let w=T!==null?T.count:m.count-1,D=m.count>=65535?fo:ho,A=new D(Math.ceil(w/3)*6,1),P=A.array;if(T!==null){let h=T.array;x=T.version;for(let R=0,H=0;R<w;R+=3){let U=h[R+0],V=h[R+1],J=h[R+2];P[H++]=U,P[H++]=V,P[H++]=V,P[H++]=J,P[H++]=J,P[H++]=U}}else{x=m.version;for(let h=0,R=0;h<w;h+=3){let H=h+0,U=h+1,V=h+2;P[R++]=H,P[R++]=U,P[R++]=U,P[R++]=V,P[R++]=V,P[R++]=H}}A.version=x;let C=s.get(_);C&&t.remove(C),s.set(_,A)}function f(_){let T=s.get(_);if(T){let m=_.index;m!==null&&T.version<m.version&&g(_)}else g(_);return s.get(_)}function y(){for(let _ in r){let T=r[_].deref();T!==void 0&&c(T)}}return{get:u,update:p,getWireframeAttribute:f,dispose:y}}function wb(i,t,e){let n;function r(g){n=g}let s,a;function l(g){s=g.type,a=g.bytesPerElement}function c(g,f){i.drawElements(n,f,s,g*a),e.update(f,n,1)}function u(g,f,y){y!==0&&(i.drawElementsInstanced(n,f,s,g*a,y),e.update(f,n,y))}function p(g,f,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,g,0,y);let T=0;for(let m=0;m<y;m++)T+=f[m];e.update(T,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=p}function Tb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Eb(i,t,e){let n=new WeakMap,r=new Ve;function s(a,l,c){let u=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0,f=n.get(l);if(f===void 0||f.count!==g){let H=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],D=0;y===!0&&(D=1),_===!0&&(D=2),T===!0&&(D=3);let A=l.attributes.position.count*D,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*P*4*g),h=new lo(C,A,P,g);h.type=si,h.needsUpdate=!0;let R=D*4;for(let U=0;U<g;U++){let V=m[U],J=x[U],S=w[U],W=A*P*4*U;for(let et=0;et<V.count;et++){let Q=et*R;y===!0&&(r.fromBufferAttribute(V,et),C[W+Q+0]=r.x,C[W+Q+1]=r.y,C[W+Q+2]=r.z,C[W+Q+3]=0),_===!0&&(r.fromBufferAttribute(J,et),C[W+Q+4]=r.x,C[W+Q+5]=r.y,C[W+Q+6]=r.z,C[W+Q+7]=0),T===!0&&(r.fromBufferAttribute(S,et),C[W+Q+8]=r.x,C[W+Q+9]=r.y,C[W+Q+10]=r.z,C[W+Q+11]=S.itemSize===4?r.w:1)}}f={count:g,texture:h,size:new fe(A,P)},n.set(l,f),l.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let y=0;for(let T=0;T<u.length;T++)y+=u[T];let _=l.morphTargetsRelative?1:1-y;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Ab(i,t,e,n,r){let s=new WeakMap;function a(u){let p=r.render.frame,g=u.geometry,f=t.get(u,g);if(s.get(f)!==p&&(t.update(f),s.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,p))),u.isSkinnedMesh){let y=u.skeleton;s.get(y)!==p&&(y.update(),s.set(y,p))}return f}function l(){s=new WeakMap}function c(u){let p=u.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:l}}function Cb(i,t,e,n,r,s){let a=new ni(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,p=new rr;p.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Cn([0,2,0,0,2,0],2));let g=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sn(p,g),y=new Io(-1,1,1,-1,0,1),_=null,T=null,m=!1,x,w=null,D=[],A=!1,P=performance.now();this.setSize=function(C,h){a.setSize(C,h),l!==null&&l.setSize(C,h),c!==null&&c.setSize(C,h);for(let R=0;R<D.length;R++){let H=D[R];H.setSize&&H.setSize(C,h)}},this.setEffects=function(C){D=C,A=D.length>0&&D[0].isRenderPass===!0;let h=a.width,R=a.height;D.length>0&&l===null&&(l=new ni(h,R,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),c=new ni(h,R,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let H=r===!0&&D.some(U=>U.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&u===null&&(u=new Ir(h,R),s===!0&&(u.format=lr,u.type=bs)),a.dispose(),a.depthTexture=H?u:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let U=0;U<D.length;U++){let V=D[U];V.setSize&&V.setSize(h,R),H&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(u)}},this.begin=function(C,h){if(m||C.toneMapping===or&&D.length===0)return!1;if(w=h,h!==null){let R=h.width,H=h.height;(a.width!==R||a.height!==H)&&this.setSize(R,H)}return A===!1&&C.setRenderTarget(a),x=C.toneMapping,C.toneMapping=or,!0},this.hasRenderPass=function(){return A},this.end=function(C){C.toneMapping=x,m=!0;let h=performance.now(),R=(h-P)/1e3;P=h;let H=a,U=l;for(let V=0;V<D.length;V++){let J=D[V];J.enabled!==!1&&(J.render(C,U,H,R),J.needsSwap!==!1&&(H=U,U=U===l?c:l))}if(_!==C.outputColorSpace||T!==C.toneMapping){_=C.outputColorSpace,T=C.toneMapping,g.defines={},Me.getTransfer(_)===Le&&(g.defines.SRGB_TRANSFER="");let V=Rb[T];V&&(g.defines[V]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=H.texture,C.setRenderTarget(w),C.render(f,y),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),p.dispose(),g.dispose()}}function _a(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Vg[r];if(s===void 0&&(s=new Float32Array(r),Vg[r]=s),t!==0){n.toArray(s,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(s,l)}return s}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ru(i,t){let e=Gg[t];e===void 0&&(e=new Int32Array(t),Gg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ib(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function Lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function Db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function Nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;qg.set(n),i.uniformMatrix2fv(this.addr,!1,qg),_n(e,n)}}function Ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;Xg.set(n),i.uniformMatrix3fv(this.addr,!1,Xg),_n(e,n)}}function Fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,n))return;Wg.set(n),i.uniformMatrix4fv(this.addr,!1,Wg),_n(e,n)}}function Ob(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function kb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Hb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function Wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Cu(i){return i.version===0&&(i.compareFunction=Ld,i.needsUpdate=!0),i}function Xb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Cu(u0):s=c0,e.setTexture2D(t||s,r)}function qb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||f0,r)}function Yb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Cu(h0):s=p0,e.setTextureCube(t||s,r)}function $b(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||d0,r)}function Zb(i){switch(i){case 5126:return Ib;case 35664:return Pb;case 35665:return Lb;case 35666:return Db;case 35674:return Nb;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return Bb;case 35668:case 35672:return kb;case 35669:case 35673:return zb;case 5125:return Hb;case 36294:return Vb;case 36295:return Gb;case 36296:return Wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return $b}}function Jb(i,t){i.uniform1fv(this.addr,t)}function Kb(i,t){let e=_a(t,this.size,2);i.uniform2fv(this.addr,e)}function Qb(i,t){let e=_a(t,this.size,3);i.uniform3fv(this.addr,e)}function jb(i,t){let e=_a(t,this.size,4);i.uniform4fv(this.addr,e)}function tM(i,t){let e=_a(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eM(i,t){let e=_a(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nM(i,t){let e=_a(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iM(i,t){i.uniform1iv(this.addr,t)}function rM(i,t){i.uniform2iv(this.addr,t)}function sM(i,t){i.uniform3iv(this.addr,t)}function aM(i,t){i.uniform4iv(this.addr,t)}function oM(i,t){i.uniform1uiv(this.addr,t)}function lM(i,t){i.uniform2uiv(this.addr,t)}function cM(i,t){i.uniform3uiv(this.addr,t)}function uM(i,t){i.uniform4uiv(this.addr,t)}function hM(i,t,e){let n=this.cache,r=t.length,s=Ru(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cu(u0):a=c0;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,s[l])}function dM(i,t,e){let n=this.cache,r=t.length,s=Ru(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||f0,s[a])}function fM(i,t,e){let n=this.cache,r=t.length,s=Ru(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cu(h0):a=p0;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,s[l])}function pM(i,t,e){let n=this.cache,r=t.length,s=Ru(e,r);yn(n,s)||(i.uniform1iv(this.addr,s),_n(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||d0,s[a])}function mM(i){switch(i){case 5126:return Jb;case 35664:return Kb;case 35665:return Qb;case 35666:return jb;case 35674:return tM;case 35675:return eM;case 35676:return nM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return sM;case 35669:case 35673:return aM;case 5125:return oM;case 36294:return lM;case 36295:return cM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return dM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return pM}}function Yg(i,t){i.seq.push(t),i.map[t.id]=t}function gM(i,t,e){let n=i.name,r=n.length;for(qd.lastIndex=0;;){let s=qd.exec(n),a=qd.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&a+2===r){Yg(e,u===void 0?new Zd(l,i,t):new Jd(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Kd(l),Yg(e,g)),e=g}}}function $g(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function _M(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}function vM(i){Me._getMatrix(Zg,Me.workingColorSpace,i);let t=`mat3( ${Zg.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+_M(i.getShaderSource(t),l)}else return s}function bM(i,t){let e=vM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function SM(i,t){let e=MM[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wM(){Me.getLuminanceCoefficients(wu);let i=wu.x.toFixed(4),t=wu.y.toFixed(4),e=wu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function EM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function AM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),a=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Go(i){return i!==""}function Kg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Qd(i){return i.replace(RM,CM)}function CM(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Qd(e)}function jg(i){return i.replace(IM,PM)}function PM(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function t0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function DM(i){return LM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function UM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":NM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function OM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":FM[i.combine]||"ENVMAP_BLENDING_NONE"}function BM(i,t,e,n){let r=i.getContext(),s=e.defines,a=e.vertexShader,l=e.fragmentShader,c=DM(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=UM(e),g=OM(e),f=TM(e),y=EM(s),_=r.createProgram(),T,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Go).join(`
`),T.length>0&&(T+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Go).join(`
`),m.length>0&&(m+=`
`)):(T=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),m=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==or?"#define TONE_MAPPING":"",e.toneMapping!==or?me.tonemapping_pars_fragment:"",e.toneMapping!==or?SM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),wM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),a=Qd(a),a=Kg(a,e),a=Qg(a,e),l=Qd(l),l=Kg(l,e),l=Qg(l,e),a=jg(a),l=jg(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,m=["#define varying in",e.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+T+a,D=x+m+l,A=$g(r,r.VERTEX_SHADER,w),P=$g(r,r.FRAGMENT_SHADER,D);r.attachShader(_,A),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){let V=r.getProgramInfoLog(_)||"",J=r.getShaderInfoLog(A)||"",S=r.getShaderInfoLog(P)||"",W=V.trim(),et=J.trim(),Q=S.trim(),Y=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,A,P);else{let Z=Jg(r,A,"vertex"),lt=Jg(r,P,"fragment");re("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+Z+`
`+lt)}else W!==""?ae("WebGLProgram: Program Info Log:",W):(et===""||Q==="")&&(j=!1);j&&(U.diagnostics={runnable:Y,programLog:W,vertexShader:{log:et,prefix:T},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(A),r.deleteShader(P),h=new ga(r,_),R=AM(r,_)}let h;this.getUniforms=function(){return h===void 0&&C(this),h};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(_,xM)),H},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=P,this}function zM(i){return i===jr||i===Bo||i===ko}function HM(i,t,e,n,r,s){let a=new co,l=new jd,c=new Set,u=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,R,H,U,V,J){let S=U.fog,W=V.geometry,et=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?U.environment:null,Q=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Y=t.get(h.envMap||et,Q),j=f[h.type],Z=n.precision;h.precision!==null&&(Z=n.getMaxPrecision(h.precision),Z!==h.precision&&ae("WebGLProgram.getParameters:",h.precision,"not supported, using",Z,"instead."));let lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=lt!==void 0?lt.length:0,Pt=0;W.morphAttributes.position!==void 0&&(Pt=1),W.morphAttributes.normal!==void 0&&(Pt=2),W.morphAttributes.color!==void 0&&(Pt=3);let ee,ot,ct,Ht;if(j){let Rt=ur[j];ee=Rt.vertexShader,ot=Rt.fragmentShader}else{ee=h.vertexShader,ot=h.fragmentShader;let Rt=l.getVertexShaderStage(h),ie=l.getFragmentShaderStage(h);l.update(h,Rt,ie),ct=Rt.id,Ht=ie.id}let Zt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),bt=V.isInstancedMesh===!0,tn=V.isBatchedMesh===!0,Gt=!!h.map,ye=!!h.matcap,Ue=!!Y,ge=Ue&&Y.isPMREMTexture===!0,en=!!h.aoMap,Ge=!!h.lightMap,Wn=!!h.bumpMap&&h.wireframe===!1,ke=!!h.normalMap,Zn=!!h.displacementMap,ln=!!h.emissiveMap,bn=!!h.metalnessMap,Xn=!!h.roughnessMap,Tn=h.anisotropy>0,B=h.clearcoat>0,pn=h.diffuseRoughness>0,ze=h.dispersion>0,Fe=h.retroreflectivity>0,wt=h.iridescence>0,nn=h.sheen>0,Kt=h.transmission>0,Jt=Tn&&!!h.anisotropyMap,I=B&&!!h.clearcoatMap,v=B&&!!h.clearcoatNormalMap,X=B&&!!h.clearcoatRoughnessMap,ft=pn&&!!h.diffuseRoughnessMap,ut=wt&&!!h.iridescenceMap,Mt=wt&&!!h.iridescenceThicknessMap,It=nn&&!!h.sheenColorMap,at=nn&&!!h.sheenRoughnessMap,rt=!!h.specularMap,At=!!h.specularColorMap,zt=!!h.specularIntensityMap,N=Kt&&!!h.transmissionMap,st=Kt&&!!h.thicknessMap,gt=!!h.gradientMap,St=!!h.alphaMap,xt=h.alphaTest>0,Lt=!!h.alphaHash,$t=!!h.extensions,pt=or;h.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let he=ge?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Vt={shaderID:j,shaderType:h.type,shaderName:h.name,vertexShader:ee,fragmentShader:ot,defines:h.defines,customVertexShaderID:ct,customFragmentShaderID:Ht,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:Z,batching:tn,batchingColor:tn&&V._colorsTexture!==null,instancing:bt,instancingColor:bt&&V.instanceColor!==null,instancingMorph:bt&&V.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Gt,matcap:ye,envMap:Ue,envMapMode:Ue&&Y.mapping,envMapPMREM:ge,envMapMaxLod:ge?he.length-1:null,envMapSize:ge?he[0].width:null,aoMap:en,lightMap:Ge,bumpMap:Wn,normalMap:ke,displacementMap:Zn,emissiveMap:ln,normalMapObjectSpace:ke&&h.normalMapType===Mg,normalMapTangentSpace:ke&&h.normalMapType===zo,packedNormalMap:ke&&h.normalMapType===zo&&zM(h.normalMap.format),metalnessMap:bn,roughnessMap:Xn,anisotropy:Tn,anisotropyMap:Jt,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:v,clearcoatRoughnessMap:X,diffuseRoughness:pn,diffuseRoughnessMap:ft,dispersion:ze,retroreflection:Fe,iridescence:wt,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:nn,sheenColorMap:It,sheenRoughnessMap:at,specularMap:rt,specularColorMap:At,specularIntensityMap:zt,transmission:Kt,transmissionMap:N,thicknessMap:st,gradientMap:gt,opaque:h.transparent===!1&&h.blending===pa&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:xt,alphaHash:Lt,combine:h.combine,mapUv:Gt&&y(h.map.channel),aoMapUv:en&&y(h.aoMap.channel),lightMapUv:Ge&&y(h.lightMap.channel),bumpMapUv:Wn&&y(h.bumpMap.channel),normalMapUv:ke&&y(h.normalMap.channel),displacementMapUv:Zn&&y(h.displacementMap.channel),emissiveMapUv:ln&&y(h.emissiveMap.channel),metalnessMapUv:bn&&y(h.metalnessMap.channel),roughnessMapUv:Xn&&y(h.roughnessMap.channel),anisotropyMapUv:Jt&&y(h.anisotropyMap.channel),clearcoatMapUv:I&&y(h.clearcoatMap.channel),clearcoatNormalMapUv:v&&y(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&y(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&y(h.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&y(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&y(h.iridescenceThicknessMap.channel),sheenColorMapUv:It&&y(h.sheenColorMap.channel),sheenRoughnessMapUv:at&&y(h.sheenRoughnessMap.channel),specularMapUv:rt&&y(h.specularMap.channel),specularColorMapUv:At&&y(h.specularColorMap.channel),specularIntensityMapUv:zt&&y(h.specularIntensityMap.channel),transmissionMapUv:N&&y(h.transmissionMap.channel),thicknessMapUv:st&&y(h.thicknessMap.channel),alphaMapUv:St&&y(h.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ke||Tn),vertexNormals:!!W.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Gt||St),fog:!!S,useFog:h.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||W.attributes.normal===void 0&&ke===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Gt&&h.map.isVideoTexture===!0&&Me.getTransfer(h.map.colorSpace)===Le,decodeVideoTextureEmissive:ln&&h.emissiveMap.isVideoTexture===!0&&Me.getTransfer(h.emissiveMap.colorSpace)===Le,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ri,flipSided:h.side===In,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:$t&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&h.extensions.multiDraw===!0||tn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function T(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let H in h.defines)R.push(H),R.push(h.defines[H]);return h.isRawShaderMaterial===!1&&(m(R,h),x(R,h)),R.push(h.customProgramCacheKey),R.join()}function m(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function x(h,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function w(h){let R=f[h.type],H;if(R){let U=ur[R];H=Ug.clone(U.uniforms)}else H=h.uniforms;return H}function D(h,R){let H=p.get(R);return H!==void 0?++H.usedTimes:(H=new BM(i,R,h,r),u.push(H),p.set(R,H)),H}function A(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),p.delete(h.cacheKey),h.destroy()}}function P(h){l.remove(h)}function C(){l.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:w,acquireProgram:D,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:C}}function VM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function r(a,l,c){i.get(a)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function GM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function n0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f){let y=0;return f.isInstancedMesh&&(y+=2),f.isSkinnedMesh&&(y+=1),y}function l(f,y,_,T,m,x){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:y,material:_,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:m,group:x},i[t]=w):(w.id=f.id,w.object=f,w.geometry=y,w.material=_,w.materialVariant=a(f),w.groupOrder=T,w.renderOrder=f.renderOrder,w.z=m,w.group=x),t++,w}function c(f,y,_,T,m,x,w){w.reversedDepth===!0&&(m=-m);let D=l(f,y,_,T,m,x);_.transmission>0?n.push(D):_.transparent===!0?r.push(D):e.push(D)}function u(f,y,_,T,m,x){let w=l(f,y,_,T,m,x);_.transmission>0?n.unshift(w):_.transparent===!0?r.unshift(w):e.unshift(w)}function p(f,y){e.length>1&&e.sort(f||GM),n.length>1&&n.sort(y||e0),r.length>1&&r.sort(y||e0)}function g(){for(let f=t,y=i.length;f<y;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:p}}function WM(){let i=new WeakMap;function t(n,r){let s=i.get(n),a;return s===void 0?(a=new n0,i.set(n,[a])):r>=s.length?(a=new n0,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function XM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new se};break;case"SpotLight":e={position:new nt,direction:new nt,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function qM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function $M(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ZM(i){let t=new XM,e=qM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new nt,s=new He,a=new He;function l(u){let p=0,g=0,f=0,y=0,_=0,T=0,m=0,x=0,w=0,D=0,A=0,P=0,C=0,h=0,R=0,H=0;u.sort($M);for(let V=0,J=u.length;V<J;V++){let S=u[V],W=S.color,et=S.intensity,Q=S.distance,Y=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===jr?Y=S.shadow.map.texture:Y=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)p+=W.r*et,g+=W.g*et,f+=W.b*et;else if(S.isSunLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,lt=e.get(S);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[_]=lt,n.sunShadowMap[_]=Y;let vt=Z.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[T+Pt]=Z.getMatrix(Pt),n.sunShadowCascade[T+Pt]=Z._cascadeData[Pt];T+=vt,_++}n.sun[y]=j,y++}else if(S.isDirectionalLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Z=S.shadow,lt=e.get(S);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.directionalShadow[m]=lt,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=S.shadow.matrix,P++}n.directional[m]=j,m++}else if(S.isSpotLight){let j=t.get(S);j.position.setFromMatrixPosition(S.matrixWorld),j.color.copy(W).multiplyScalar(et),j.distance=Q,j.coneCos=Math.cos(S.angle),j.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),j.decay=S.decay,n.spot[w]=j;let Z=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,Z.updateMatrices(S),S.castShadow&&H++),n.spotLightMatrix[w]=Z.matrix,S.castShadow){let lt=e.get(S);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.spotShadow[w]=lt,n.spotShadowMap[w]=Y,h++}w++}else if(S.isRectAreaLight){let j=t.get(S);j.color.copy(W).multiplyScalar(et),j.halfWidth.set(S.width*.5,0,0),j.halfHeight.set(0,S.height*.5,0),n.rectArea[D]=j,D++}else if(S.isPointLight){let j=t.get(S);if(j.color.copy(S.color).multiplyScalar(S.intensity),j.distance=S.distance,j.decay=S.decay,S.castShadow){let Z=S.shadow,lt=e.get(S);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,lt.shadowCameraNear=Z.camera.near,lt.shadowCameraFar=Z.camera.far,n.pointShadow[x]=lt,n.pointShadowMap[x]=Y,n.pointShadowMatrix[x]=S.shadow.matrix,C++}n.point[x]=j,x++}else if(S.isHemisphereLight){let j=t.get(S);j.skyColor.copy(S.color).multiplyScalar(et),j.groundColor.copy(S.groundColor).multiplyScalar(et),n.hemi[A]=j,A++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;let U=n.hash;(U.sunLength!==y||U.directionalLength!==m||U.pointLength!==x||U.spotLength!==w||U.rectAreaLength!==D||U.hemiLength!==A||U.numSunShadows!==_||U.numDirectionalShadows!==P||U.numPointShadows!==C||U.numSpotShadows!==h||U.numSpotMaps!==R)&&(n.sun.length=y,n.directional.length=m,n.spot.length=w,n.rectArea.length=D,n.point.length=x,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-H,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=H,U.sunLength=y,U.directionalLength=m,U.pointLength=x,U.spotLength=w,U.rectAreaLength=D,U.hemiLength=A,U.numSunShadows=_,U.numDirectionalShadows=P,U.numPointShadows=C,U.numSpotShadows=h,U.numSpotMaps=R,n.version=YM++)}function c(u,p){let g=0,f=0,y=0,_=0,T=0,m=0,x=p.matrixWorldInverse;for(let w=0,D=u.length;w<D;w++){let A=u[w];if(A.isSunLight){let P=n.sun[g];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(x),g++}else if(A.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(x),f++}else if(A.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(x),_++}else if(A.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),a.identity(),s.copy(A.matrixWorld),s.premultiply(x),a.extractRotation(s),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let P=n.point[y];P.position.setFromMatrixPosition(A.matrixWorld),P.position.applyMatrix4(x),y++}else if(A.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(A.matrixWorld),P.direction.transformDirection(x),m++}}}return{setup:l,setupView:c,state:n}}function i0(i){let t=new ZM(i),e=[],n=[],r=[];function s(g){p.camera=g,e.length=0,n.length=0,r.length=0}function a(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:p,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:l}}function JM(i){let t=new WeakMap;function e(r,s=0){let a=t.get(r),l;return a===void 0?(l=new i0(i),t.set(r,[l])):s>=a.length?(l=new i0(i),a.push(l)):l=a[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function eS(i,t,e){let n=new Yr,r=new fe,s=new fe,a=new Ve,l=new Sc,c=new wc,u={},p=e.maxTextureSize,g={[ar]:In,[In]:ar,[ri]:ri},f=new sr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:KM,fragmentShader:QM}),y=f.clone();y.defines.HORIZONTAL_PASS=1;let _=new rr;_.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new sn(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let x=this.type;this.render=function(C,h,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===jm&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let H=i.getRenderTarget(),U=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),J=i.state;J.setBlending(ys),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let S=x!==this.type;S&&h.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(et=>et.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,et=C.length;W<et;W++){let Q=C[W],Y=Q.shadow;if(Y===void 0){ae("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let j=Y.getFrameExtents();r.multiply(j),s.copy(Y.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/j.x),r.x=s.x*j.x,Y.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/j.y),r.y=s.y*j.y,Y.mapSize.y=s.y));let Z=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||S===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===fa){if(Q.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ni(r.x,r.y,{format:jr,type:Ni,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new Ir(r.x,r.y,si),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=ji,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=je,Y.map.depthTexture.magFilter=je}else Q.isPointLight?(Y.map=new Wo(r.x),Y.map.depthTexture=new _o(r.x,Di)):(Y.map=new ni(r.x,r.y),Y.map.depthTexture=new Ir(r.x,r.y,Di)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=ji,this.type===xs?(Y.map.depthTexture.compareFunction=Z?Pd:Id,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=je,Y.map.depthTexture.magFilter=je);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let lt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Q.isPointLight!==!0&&Y.updateMatrices(Q,R);let vt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:R.layers;for(let Pt=0;Pt<lt;Pt++){let ee=Y.getCamera(Pt);if(Q.isPointLight){let ot=Y.camera,ct=Y.matrix,Ht=Q.distance||ot.far;Ht!==ot.far&&(ot.far=Ht,ot.updateProjectionMatrix()),Vo.setFromMatrixPosition(Q.matrixWorld),ot.position.copy(Vo),Yd.copy(ot.position),Yd.add(jM[Pt]),ot.up.copy(tS[Pt]),ot.lookAt(Yd),ot.updateMatrixWorld(),ct.makeTranslation(-Vo.x,-Vo.y,-Vo.z),r0.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(r0,ot.coordinateSystem,ot.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(Y.map),i.clear());let ot=Y.getViewport(Pt);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),J.viewport(a)}n=Y.getFrustum(Pt),A(h,R,ee,Q,vt,this.type)}Y.isPointLightShadow!==!0&&this.type===fa&&w(Y,R),Y.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(H,U,V)};function w(C,h){let R=t.update(T);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,y.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,y.needsUpdate=!0),C.mapPass===null?C.mapPass=new ni(r.x,r.y,{format:jr,type:Ni}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(h,null,R,f,T,null),y.uniforms.shadow_pass.value=C.mapPass.texture,y.uniforms.resolution.value.set(C.map.width,C.map.height),y.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(h,null,R,y,T,null)}function D(C,h,R,H){let U=null,V=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(V!==void 0)U=V;else if(U=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let J=U.uuid,S=h.uuid,W=u[J];W===void 0&&(W={},u[J]=W);let et=W[S];et===void 0&&(et=U.clone(),W[S]=et,h.addEventListener("dispose",P)),U=et}if(U.visible=h.visible,U.wireframe=h.wireframe,H===fa?U.side=h.shadowSide!==null?h.shadowSide:h.side:U.side=h.shadowSide!==null?h.shadowSide:g[h.side],U.alphaMap=h.alphaMap,U.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,U.map=h.map,U.clipShadows=h.clipShadows,U.clippingPlanes=h.clippingPlanes,U.clipIntersection=h.clipIntersection,U.displacementMap=h.displacementMap,U.displacementScale=h.displacementScale,U.displacementBias=h.displacementBias,U.wireframeLinewidth=h.wireframeLinewidth,U.linewidth=h.linewidth,R.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let J=i.properties.get(U);J.light=R}return U}function A(C,h,R,H,U,V){if(C.visible===!1)return;if(C.layers.test(U)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&V===fa)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let W=t.update(C),et=C.material;if(Array.isArray(et)){let Q=W.groups;for(let Y=0,j=Q.length;Y<j;Y++){let Z=Q[Y],lt=et[Z.materialIndex];if(lt&&lt.visible){let vt=D(C,lt,H,V);C.onBeforeShadow(i,C,h,R,W,vt,Z),i.renderBufferDirect(R,null,W,vt,C,Z),C.onAfterShadow(i,C,h,R,W,vt,Z)}}}else if(et.visible){let Q=D(C,et,H,V);C.onBeforeShadow(i,C,h,R,W,Q,null),i.renderBufferDirect(R,null,W,Q,C,null),C.onAfterShadow(i,C,h,R,W,Q,null)}}let S=C.children;for(let W=0,et=S.length;W<et;W++)A(S[W],h,R,H,U,V)}function P(C){C.target.removeEventListener("dispose",P);for(let R in u){let H=u[R],U=C.target.uuid;U in H&&(H[U].dispose(),delete H[U])}}}function nS(i,t){function e(){let N=!1,st=new Ve,gt=null,St=new Ve(0,0,0,0);return{setMask:function(xt){gt!==xt&&!N&&(i.colorMask(xt,xt,xt,xt),gt=xt)},setLocked:function(xt){N=xt},setClear:function(xt,Lt,$t,pt,he){he===!0&&(xt*=pt,Lt*=pt,$t*=pt),st.set(xt,Lt,$t,pt),St.equals(st)===!1&&(i.clearColor(xt,Lt,$t,pt),St.copy(st))},reset:function(){N=!1,gt=null,St.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,gt=null,St=null,xt=null;return{setReversed:function(Lt){if(st!==Lt){let $t=t.get("EXT_clip_control");Lt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),st=Lt;let pt=xt;xt=null,this.setClear(pt)}},getReversed:function(){return st},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(Lt){gt!==Lt&&!N&&(i.depthMask(Lt),gt=Lt)},setFunc:function(Lt){if(st&&(Lt=Dg[Lt]),St!==Lt){switch(Lt){case ac:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){xt!==Lt&&(xt=Lt,st&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,gt=null,St=null,xt=null,st=!1}}}function r(){let N=!1,st=null,gt=null,St=null,xt=null,Lt=null,$t=null,pt=null,he=null;return{setTest:function(Vt){N||(Vt?Dt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Vt){st!==Vt&&!N&&(i.stencilMask(Vt),st=Vt)},setFunc:function(Vt,Rt,ie){(gt!==Vt||St!==Rt||xt!==ie)&&(i.stencilFunc(Vt,Rt,ie),gt=Vt,St=Rt,xt=ie)},setOp:function(Vt,Rt,ie){(Lt!==Vt||$t!==Rt||pt!==ie)&&(i.stencilOp(Vt,Rt,ie),Lt=Vt,$t=Rt,pt=ie)},setLocked:function(Vt){N=Vt},setClear:function(Vt){he!==Vt&&(i.clearStencil(Vt),he=Vt)},reset:function(){N=!1,st=null,gt=null,St=null,xt=null,Lt=null,$t=null,pt=null,he=null}}}let s=new e,a=new n,l=new r,c={},u=new WeakMap,p={},g={},f={},y=new WeakMap,_=[],T=null,m=!1,x=null,w=null,D=null,A=null,P=null,C=null,h=null,R=new se(0,0,0),H=0,U=!1,V=null,J=null,S=null,W=null,et=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,j=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=j>=2);let lt=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ot=new Ve().fromArray(Pt),ct=new Ve().fromArray(ee);function Ht(N,st,gt,St){let xt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<gt;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(st+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Lt}let Zt={};Zt[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Dt(i.DEPTH_TEST),a.setFunc(ia),ke(!1),Zn(ud),Dt(i.CULL_FACE),Ge(ys);function Dt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function bt(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function tn(N,st){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===st&&f[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),f[i.DRAW_FRAMEBUFFER]=st,f[i.READ_FRAMEBUFFER]=st,!0):f[N]===st?!1:(i.bindFramebuffer(N,st),f[N]=st,!0)}function Gt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function ye(N,st){let gt=_,St=!1;if(N){gt=y.get(st),gt===void 0&&(gt=[],y.set(st,gt));let xt=N.textures;if(gt.length!==xt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,$t=xt.length;Lt<$t;Lt++)gt[Lt]=i.COLOR_ATTACHMENT0+Lt;gt.length=xt.length,St=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,St=!0);St&&i.drawBuffers(gt)}function Ue(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let ge={[_s]:i.FUNC_ADD,[eg]:i.FUNC_SUBTRACT,[ng]:i.FUNC_REVERSE_SUBTRACT};ge[ig]=i.MIN,ge[rg]=i.MAX;let en={[sg]:i.ZERO,[ag]:i.ONE,[og]:i.SRC_COLOR,[pd]:i.SRC_ALPHA,[fg]:i.SRC_ALPHA_SATURATE,[hg]:i.DST_COLOR,[cg]:i.DST_ALPHA,[lg]:i.ONE_MINUS_SRC_COLOR,[md]:i.ONE_MINUS_SRC_ALPHA,[dg]:i.ONE_MINUS_DST_COLOR,[ug]:i.ONE_MINUS_DST_ALPHA,[pg]:i.CONSTANT_COLOR,[mg]:i.ONE_MINUS_CONSTANT_COLOR,[gg]:i.CONSTANT_ALPHA,[xg]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,st,gt,St,xt,Lt,$t,pt,he,Vt){if(N===ys){m===!0&&(bt(i.BLEND),m=!1);return}if(m===!1&&(Dt(i.BLEND),m=!0),N!==tg){if(N!==x||Vt!==U){if((w!==_s||P!==_s)&&(i.blendEquation(i.FUNC_ADD),w=_s,P=_s),Vt)switch(N){case pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hd:i.blendFunc(i.ONE,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",N);break}else switch(N){case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dd:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fd:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",N);break}D=null,A=null,C=null,h=null,R.set(0,0,0),H=0,x=N,U=Vt}return}xt=xt||st,Lt=Lt||gt,$t=$t||St,(st!==w||xt!==P)&&(i.blendEquationSeparate(ge[st],ge[xt]),w=st,P=xt),(gt!==D||St!==A||Lt!==C||$t!==h)&&(i.blendFuncSeparate(en[gt],en[St],en[Lt],en[$t]),D=gt,A=St,C=Lt,h=$t),(pt.equals(R)===!1||he!==H)&&(i.blendColor(pt.r,pt.g,pt.b,he),R.copy(pt),H=he),x=N,U=!1}function Wn(N,st){N.side===ri?bt(i.CULL_FACE):Dt(i.CULL_FACE);let gt=N.side===In;st&&(gt=!gt),ke(gt),N.blending===pa&&N.transparent===!1?Ge(ys):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let St=N.stencilWrite;l.setTest(St),St&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),bn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(N){V!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),V=N)}function Zn(N){N!==Km?(Dt(i.CULL_FACE),N!==J&&(N===ud?i.cullFace(i.BACK):N===Qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),J=N}function ln(N){N!==S&&(Y&&i.lineWidth(N),S=N)}function bn(N,st,gt){N?(Dt(i.POLYGON_OFFSET_FILL),(W!==st||et!==gt)&&(W=st,et=gt,a.getReversed()&&(st=-st,gt=-gt),i.polygonOffset(st,gt))):bt(i.POLYGON_OFFSET_FILL)}function Xn(N){N?Dt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Tn(N){N===void 0&&(N=i.TEXTURE0+Q-1),lt!==N&&(i.activeTexture(N),lt=N)}function B(N,st,gt){gt===void 0&&(lt===null?gt=i.TEXTURE0+Q-1:gt=lt);let St=vt[gt];St===void 0&&(St={type:void 0,texture:void 0},vt[gt]=St),(St.type!==N||St.texture!==st)&&(lt!==gt&&(i.activeTexture(gt),lt=gt),i.bindTexture(N,st||Zt[N]),St.type=N,St.texture=st)}function pn(){let N=vt[lt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function Fe(){try{i.compressedTexImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function wt(){try{i.texSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function nn(){try{i.texSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){re("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){re("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){re("WebGLState:",N)}}function ft(){try{i.texImage3D(...arguments)}catch(N){re("WebGLState:",N)}}function ut(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function Mt(N,st){g[N]!==st&&(i.pixelStorei(N,st),g[N]=st)}function It(N){ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function at(N){ct.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ct.copy(N))}function rt(N,st){let gt=u.get(st);gt===void 0&&(gt=new WeakMap,u.set(st,gt));let St=gt.get(N);St===void 0&&(St=i.getUniformBlockIndex(st,N.name),i.uniformBlockBinding(st,St,St),gt.set(N,St))}function At(N,st,gt){let xt=u.get(st).get(N);c[xt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,gt),c[xt]=gt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},lt=null,vt={},f={},c={},y=new WeakMap,_=[],T=null,m=!1,x=null,w=null,D=null,A=null,P=null,C=null,h=null,R=new se(0,0,0),H=0,U=!1,V=null,J=null,S=null,W=null,et=null,ot.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Dt,disable:bt,bindFramebuffer:tn,getBoundFramebuffer:Gt,drawBuffers:ye,useProgram:Ue,setBlending:Ge,setMaterial:Wn,setFlipSided:ke,setCullFace:Zn,setLineWidth:ln,setPolygonOffset:bn,setScissorTest:Xn,activeTexture:Tn,bindTexture:B,unbindTexture:pn,compressedTexImage2D:ze,compressedTexImage3D:Fe,texImage2D:X,texImage3D:ft,pixelStorei:Mt,getParameter:ut,updateUBOMapping:rt,uniformBlockBinding:At,texStorage2D:I,texStorage3D:v,texSubImage2D:wt,texSubImage3D:nn,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Jt,scissor:It,viewport:at,reset:zt}}function iS(i,t,e,n,r,s,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,p=new WeakMap,g=new Set,f,y=new WeakMap,_=new Set,T=new FinalizationRegistry(I=>_.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,v){return m?new OffscreenCanvas(I,v):sa("canvas")}function w(I,v,X){let ft=1,ut=Jt(I);if((ut.width>X||ut.height>X)&&(ft=X/Math.max(ut.width,ut.height)),ft<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(ft*ut.width),It=Math.floor(ft*ut.height);f===void 0&&(f=x(Mt,It));let at=v?x(Mt,It):f;return at.width=Mt,at.height=It,at.getContext("2d").drawImage(I,0,0,Mt,It),ae("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+It+")."),at}else return"data"in I&&ae("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function D(I){return I.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function A(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,v,X,ft,ut,Mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let It;ft&&(It=t.get("EXT_texture_norm16"),It||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=v;if(v===i.RED&&(X===i.FLOAT&&(at=i.R32F),X===i.HALF_FLOAT&&(at=i.R16F),X===i.UNSIGNED_BYTE&&(at=i.R8),X===i.UNSIGNED_SHORT&&It&&(at=It.R16_EXT),X===i.SHORT&&It&&(at=It.R16_SNORM_EXT)),v===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.R8UI),X===i.UNSIGNED_SHORT&&(at=i.R16UI),X===i.UNSIGNED_INT&&(at=i.R32UI),X===i.BYTE&&(at=i.R8I),X===i.SHORT&&(at=i.R16I),X===i.INT&&(at=i.R32I)),v===i.RG&&(X===i.FLOAT&&(at=i.RG32F),X===i.HALF_FLOAT&&(at=i.RG16F),X===i.UNSIGNED_BYTE&&(at=i.RG8),X===i.UNSIGNED_SHORT&&It&&(at=It.RG16_EXT),X===i.SHORT&&It&&(at=It.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RG8UI),X===i.UNSIGNED_SHORT&&(at=i.RG16UI),X===i.UNSIGNED_INT&&(at=i.RG32UI),X===i.BYTE&&(at=i.RG8I),X===i.SHORT&&(at=i.RG16I),X===i.INT&&(at=i.RG32I)),v===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGB8UI),X===i.UNSIGNED_SHORT&&(at=i.RGB16UI),X===i.UNSIGNED_INT&&(at=i.RGB32UI),X===i.BYTE&&(at=i.RGB8I),X===i.SHORT&&(at=i.RGB16I),X===i.INT&&(at=i.RGB32I)),v===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),X===i.UNSIGNED_INT&&(at=i.RGBA32UI),X===i.BYTE&&(at=i.RGBA8I),X===i.SHORT&&(at=i.RGBA16I),X===i.INT&&(at=i.RGBA32I)),v===i.RGB&&(X===i.UNSIGNED_SHORT&&It&&(at=It.RGB16_EXT),X===i.SHORT&&It&&(at=It.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),v===i.RGBA){let rt=Mt?oo:Me.getTransfer(ut);X===i.FLOAT&&(at=i.RGBA32F),X===i.HALF_FLOAT&&(at=i.RGBA16F),X===i.UNSIGNED_BYTE&&(at=rt===Le?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&It&&(at=It.RGBA16_EXT),X===i.SHORT&&It&&(at=It.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function h(I,v){let X;return I?v===null||v===Di||v===bs?X=i.DEPTH24_STENCIL8:v===si?X=i.DEPTH32F_STENCIL8:v===ma&&(X=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Di||v===bs?X=i.DEPTH_COMPONENT24:v===si?X=i.DEPTH_COMPONENT32F:v===ma&&(X=i.DEPTH_COMPONENT16),X}function R(I,v){return D(I)===!0||I.isFramebufferTexture&&I.minFilter!==je&&I.minFilter!==Gn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function H(I){let v=new WeakRef(I);n.get(I).__ref=v,_.add(v),T.register(I,v,v)}function U(I){let v=n.get(I).__ref;v!==void 0&&(_.delete(v),T.unregister(v))}function V(I){S(I.target)}function J(I){W(I.target)}function S(I){I.removeEventListener("dispose",V),U(I),Q(I),I.isVideoTexture&&p.delete(I),I.isHTMLTexture&&g.delete(I)}function W(I){I.removeEventListener("dispose",J),U(I),j(I)}function et(){for(let I of _){let v=I.deref();v!==void 0&&(v.isRenderTarget===!0?W(v):S(v))}_.clear(),g.clear()}function Q(I){let v=n.get(I);if(v.__webglInit===void 0)return;let X=I.source,ft=y.get(X);if(ft){let ut=ft[v.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&Y(I),Object.keys(ft).length===0&&y.delete(X)}n.remove(I)}function Y(I){let v=n.get(I);i.deleteTexture(v.__webglTexture);let X=I.source,ft=y.get(X);delete ft[v.__cacheKey],a.memory.textures--}function j(I){let v=n.get(I);v.__depthDisposeCallback&&v.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&S(X),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(v.__webglFramebuffer[ut]))for(let Mt=0;Mt<v.__webglFramebuffer[ut].length;Mt++)i.deleteFramebuffer(v.__webglFramebuffer[ut][Mt]);else i.deleteFramebuffer(v.__webglFramebuffer[ut]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ut])}else{if(Array.isArray(v.__webglFramebuffer))for(let ut=0;ut<v.__webglFramebuffer.length;ut++)i.deleteFramebuffer(v.__webglFramebuffer[ut]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ut=0;ut<v.__webglColorRenderbuffer.length;ut++)v.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ut]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ft=I.textures;for(let ut=0,Mt=ft.length;ut<Mt;ut++){let It=n.get(ft[ut]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(ft[ut])}n.remove(I)}let Z=0;function lt(){Z=0}function vt(){return Z}function Pt(I){Z=I}function ee(){let I=Z;return I>=r.maxTextures&&ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,I}function ot(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.mipmapsAutoUpdate),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function ct(I,v){let X=n.get(I);if(I.isVideoTexture&&nn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ft=I.image;if(ft===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(X,I,v);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+v)}function Ht(I,v){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ge(X,I,v);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+v)}function Zt(I,v){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){Ge(X,I,v);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+v)}function Dt(I,v){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Wn(X,I,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+v)}let bt={[Li]:i.REPEAT,[Qi]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},tn={[je]:i.NEAREST,[Bc]:i.NEAREST_MIPMAP_NEAREST,[Sd]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[vg]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Gt={[wg]:i.NEVER,[Ld]:i.ALWAYS,[Tg]:i.LESS,[Id]:i.LEQUAL,[Eg]:i.EQUAL,[Pd]:i.GEQUAL,[Ag]:i.GREATER,[Rg]:i.NOTEQUAL};function ye(I,v){let X=v.magFilter,ft=v.minFilter;if(v.type===si&&v.format!==ji&&v.format!==lr&&t.has("OES_texture_float_linear")===!1&&((X!==je||ft!==je&&ft!==Bc)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=je,ft=ft!==je&&ft!==Gn&&v.mipmaps.length>0?Bc:je),i.texParameteri(I,i.TEXTURE_WRAP_S,bt[v.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,bt[v.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,bt[v.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tn[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tn[ft]),v.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===je||v.minFilter!==Sd&&v.minFilter!==vs||v.type===si&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ue(I,v){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",V),H(v));let ft=v.source,ut=y.get(ft);ut===void 0&&(ut={},y.set(ft,ut));let Mt=ot(v);if(Mt!==I.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ut[Mt].usedTimes++;let It=ut[I.__cacheKey];It!==void 0&&(ut[I.__cacheKey].usedTimes--,It.usedTimes===0&&Y(v)),I.__cacheKey=Mt,I.__webglTexture=ut[Mt].texture}return X}function ge(I,v,X){return Math.floor(Math.floor(I/X)/v)}function en(I,v,X,ft){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,X,ft,v.data);else{Mt.sort((zt,N)=>zt.start-N.start);let It=0;for(let zt=1;zt<Mt.length;zt++){let N=Mt[It],st=Mt[zt],gt=N.start+N.count,St=ge(st.start,v.width,4),xt=ge(N.start,v.width,4);st.start<=gt+1&&St===xt&&ge(st.start+st.count-1,v.width,4)===St?N.count=Math.max(N.count,st.start+st.count-N.start):(++It,Mt[It]=st)}Mt.length=It+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let zt=0,N=Mt.length;zt<N;zt++){let st=Mt[zt],gt=Math.floor(st.start/4),St=Math.ceil(st.count/4),xt=gt%v.width,Lt=Math.floor(gt/v.width),$t=St,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Lt,$t,pt,X,ft,v.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Ge(I,v,X){let ft=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ft=i.TEXTURE_3D);let ut=Ue(I,v),Mt=v.source;e.bindTexture(ft,I.__webglTexture,i.TEXTURE0+X);let It=n.get(Mt);if(Mt.version!==It.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pt=Me.getPrimaries(Me.workingColorSpace),he=v.colorSpace===Fi?null:Me.getPrimaries(v.colorSpace),Vt=v.colorSpace===Fi||pt===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let rt=w(v.image,!1,r.maxTextureSize);rt=Kt(v,rt);let At=s.convert(v.format,v.colorSpace),zt=s.convert(v.type),N=C(v.internalFormat,At,zt,v.normalized,v.colorSpace,v.isVideoTexture);ye(ft,v);let st,gt=v.mipmaps,St=v.isVideoTexture!==!0,xt=It.__version===void 0||ut===!0,Lt=Mt.dataReady,$t=R(v,rt);if(v.isDepthTexture)N=h(v.format===lr,v.type),xt&&(St?e.texStorage2D(i.TEXTURE_2D,1,N,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,N,rt.width,rt.height,0,At,zt,null));else if(v.isDataTexture)if(gt.length>0){St&&xt&&e.texStorage2D(i.TEXTURE_2D,$t,N,gt[0].width,gt[0].height);for(let pt=0,he=gt.length;pt<he;pt++)st=gt[pt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,At,zt,st.data):e.texImage2D(i.TEXTURE_2D,pt,N,st.width,st.height,0,At,zt,st.data);v.generateMipmaps=!1}else St?(xt&&e.texStorage2D(i.TEXTURE_2D,$t,N,rt.width,rt.height),Lt&&en(v,rt,At,zt)):e.texImage2D(i.TEXTURE_2D,0,N,rt.width,rt.height,0,At,zt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){St&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,gt[0].width,gt[0].height,rt.depth);for(let pt=0,he=gt.length;pt<he;pt++)if(st=gt[pt],v.format!==Ui)if(At!==null)if(St){if(Lt)if(v.layerUpdates.size>0){let Vt=kd(st.width,st.height,v.format,v.type);for(let Rt of v.layerUpdates){let ie=st.data.subarray(Rt*Vt/st.data.BYTES_PER_ELEMENT,(Rt+1)*Vt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Rt,st.width,st.height,1,At,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,rt.depth,At,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,N,st.width,st.height,rt.depth,0,st.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,rt.depth,At,zt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,N,st.width,st.height,rt.depth,0,At,zt,st.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{St&&xt&&e.texStorage2D(i.TEXTURE_2D,$t,N,gt[0].width,gt[0].height);for(let pt=0,he=gt.length;pt<he;pt++)st=gt[pt],v.format!==Ui?At!==null?St?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,At,st.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,N,st.width,st.height,0,st.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,st.width,st.height,At,zt,st.data):e.texImage2D(i.TEXTURE_2D,pt,N,st.width,st.height,0,At,zt,st.data)}else if(v.isDataArrayTexture)if(St){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,N,rt.width,rt.height,rt.depth),Lt)if(v.layerUpdates.size>0){let pt=kd(rt.width,rt.height,v.format,v.type);for(let he of v.layerUpdates){let Vt=rt.data.subarray(he*pt/rt.data.BYTES_PER_ELEMENT,(he+1)*pt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,rt.width,rt.height,1,At,zt,Vt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,zt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,rt.width,rt.height,rt.depth,0,At,zt,rt.data);else if(v.isData3DTexture)St?(xt&&e.texStorage3D(i.TEXTURE_3D,$t,N,rt.width,rt.height,rt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,zt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,N,rt.width,rt.height,rt.depth,0,At,zt,rt.data);else if(v.isFramebufferTexture){if(xt)if(St)e.texStorage2D(i.TEXTURE_2D,$t,N,rt.width,rt.height);else{let pt=rt.width,he=rt.height;for(let Vt=0;Vt<$t;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,N,pt,he,0,At,zt,null),pt>>=1,he>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==pt){pt.appendChild(rt),g.add(v),pt.onpaint=ie=>{let Oe=ie.changedElements;for(let mn of g)Oe.includes(mn.image)&&(mn.needsUpdate=!0)},pt.requestPaint();return}let he;try{he=pt.getElementImageDefaultSize(rt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;pt.requestPaint();return}let Vt=Math.ceil(he.width),Rt=Math.ceil(he.height);if(Vt===0||Rt===0)return;(xt||I.__width!==Vt||I.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Vt,I.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Vt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(St&&xt){let pt=Jt(gt[0]);e.texStorage2D(i.TEXTURE_2D,$t,N,pt.width,pt.height)}for(let pt=0,he=gt.length;pt<he;pt++)st=gt[pt],St?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At,zt,st):e.texImage2D(i.TEXTURE_2D,pt,N,At,zt,st);v.generateMipmaps=!1}else if(St){if(xt){let pt=Jt(rt);e.texStorage2D(i.TEXTURE_2D,$t,N,pt.width,pt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,zt,rt)}else e.texImage2D(i.TEXTURE_2D,0,N,At,zt,rt);D(v)&&v.mipmapsAutoUpdate===!0&&A(ft),It.__version=Mt.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Wn(I,v,X){if(v.image.length!==6)return;let ft=Ue(I,v),ut=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Mt=n.get(ut);if(ut.version!==Mt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);let It=Me.getPrimaries(Me.workingColorSpace),at=v.colorSpace===Fi?null:Me.getPrimaries(v.colorSpace),rt=v.colorSpace===Fi||It===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let At=v.isCompressedTexture||v.image[0].isCompressedTexture,zt=v.image[0]&&v.image[0].isDataTexture,N=[];for(let Rt=0;Rt<6;Rt++)!At&&!zt?N[Rt]=w(v.image[Rt],!0,r.maxCubemapSize):N[Rt]=zt?v.image[Rt].image:v.image[Rt],N[Rt]=Kt(v,N[Rt]);let st=N[0],gt=s.convert(v.format,v.colorSpace),St=s.convert(v.type),xt=C(v.internalFormat,gt,St,v.normalized,v.colorSpace),Lt=v.isVideoTexture!==!0,$t=Mt.__version===void 0||ft===!0,pt=ut.dataReady,he=R(v,st);ye(i.TEXTURE_CUBE_MAP,v);let Vt;if(v.isDepthTexture){if(xt=h(v.format===lr,v.type),$t)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,st.width,st.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,st.width,st.height,0,gt,St,null)}else if(At){Lt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,xt,st.width,st.height);for(let Rt=0;Rt<6;Rt++){Vt=N[Rt].mipmaps;for(let ie=0;ie<Vt.length;ie++){let Oe=Vt[ie];v.format!==Ui?gt!==null?Lt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,0,0,Oe.width,Oe.height,gt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,xt,Oe.width,Oe.height,0,Oe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,0,0,Oe.width,Oe.height,gt,St,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,xt,Oe.width,Oe.height,0,gt,St,Oe.data)}}}else{if(Vt=v.mipmaps,Lt&&$t){Vt.length>0&&he++;let Rt=Jt(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,xt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(zt){Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,N[Rt].width,N[Rt].height,gt,St,N[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,N[Rt].width,N[Rt].height,0,gt,St,N[Rt].data);for(let ie=0;ie<Vt.length;ie++){let mn=Vt[ie].image[Rt].image;Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,0,0,mn.width,mn.height,gt,St,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,xt,mn.width,mn.height,0,gt,St,mn.data)}}else{Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,gt,St,N[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,xt,gt,St,N[Rt]);for(let ie=0;ie<Vt.length;ie++){let Oe=Vt[ie];Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,0,0,gt,St,Oe.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,xt,gt,St,Oe.image[Rt])}}}D(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Mt.__version=ut.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function ke(I,v,X,ft,ut,Mt){let It=s.convert(X.format,X.colorSpace),at=s.convert(X.type),rt=C(X.internalFormat,It,at,X.normalized,X.colorSpace),At=n.get(v),zt=n.get(X);if(zt.__renderTarget=v,!At.__hasExternalTextures){let N=Math.max(1,v.width>>Mt),st=Math.max(1,v.height>>Mt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,rt,N,st,v.depth,0,It,at,null):e.texImage2D(ut,Mt,rt,N,st,0,It,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),wt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ut,zt.__webglTexture,0,Fe(v)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ut,zt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(I,v,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),v.depthBuffer){let ft=v.depthTexture,ut=ft&&ft.isDepthTexture?ft.type:null,Mt=h(v.stencilBuffer,ut),It=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(v),Mt,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(v),Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,I)}else{let ft=v.textures;for(let ut=0;ut<ft.length;ut++){let Mt=ft[ut],It=s.convert(Mt.format,Mt.colorSpace),at=s.convert(Mt.type),rt=C(Mt.internalFormat,It,at,Mt.normalized,Mt.colorSpace);wt(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(v),rt,v.width,v.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ln(I,v,X){let ft=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(v.depthTexture);ut.__renderTarget=v;let Mt=ft?v.depthTexture.image[0]:v.depthTexture.image;(!ut.__webglTexture||Mt.width!==v.width||Mt.height!==v.height)&&(Mt.width=v.width,Mt.height=v.height,v.depthTexture.needsUpdate=!0),ft?Dt(v.depthTexture,0):ct(v.depthTexture,0);let It=ut.__webglTexture,at=Fe(v),rt=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,At=v.depthTexture.format===lr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ji)wt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,rt,It,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,rt,It,0);else if(v.depthTexture.format===lr)wt(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,rt,It,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,At,rt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(I){let v=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let ft=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ft){let ut=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ft.removeEventListener("dispose",ut)};ft.addEventListener("dispose",ut),v.__depthDisposeCallback=ut}v.__boundDepthTexture=ft}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(X)for(let ft=0;ft<6;ft++)ln(v.__webglFramebuffer[ft],I,ft);else I.texture.mipmaps.length>0?ln(v.__webglFramebuffer[0],I,0):ln(v.__webglFramebuffer,I,0);else if(X){v.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ft]),v.__webglDepthbuffer[ft]===void 0)v.__webglDepthbuffer[ft]=i.createRenderbuffer(),Zn(v.__webglDepthbuffer[ft],I,!1);else{let ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Zn(v.__webglDepthbuffer,I,!1);else{let ut=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(I,v,X){let ft=n.get(I);v!==void 0&&ke(ft.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&bn(I)}function Tn(I){let v=I.texture,X=n.get(I),ft=n.get(v);I.addEventListener("dispose",J),H(I);let ut=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=v.version,a.memory.textures++),Mt){X.__webglFramebuffer=[];for(let at=0;at<6;at++)if(v.mipmaps.length>0){X.__webglFramebuffer[at]=[];for(let rt=0;rt<v.mipmaps.length;rt++)X.__webglFramebuffer[at][rt]=i.createFramebuffer()}else X.__webglFramebuffer[at]=i.createFramebuffer()}else{if(v.mipmaps.length>0){X.__webglFramebuffer=[];for(let at=0;at<v.mipmaps.length;at++)X.__webglFramebuffer[at]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(It)for(let at=0,rt=ut.length;at<rt;at++){let At=n.get(ut[at]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&wt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let rt=ut[at];X.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[at]);let At=s.convert(rt.format,rt.colorSpace),zt=s.convert(rt.type),N=C(rt.internalFormat,At,zt,rt.normalized,rt.colorSpace,I.isXRRenderTarget===!0),st=Fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,X.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ye(i.TEXTURE_CUBE_MAP,v);for(let at=0;at<6;at++)if(v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)ke(X.__webglFramebuffer[at][rt],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,rt);else ke(X.__webglFramebuffer[at],I,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);D(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(It){for(let at=0,rt=ut.length;at<rt;at++){let At=ut[at],zt=n.get(At),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,zt.__webglTexture),ye(N,At),ke(X.__webglFramebuffer,I,At,i.COLOR_ATTACHMENT0+at,N,0),D(At)&&A(N)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,ft.__webglTexture),ye(at,v),v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)ke(X.__webglFramebuffer[rt],I,v,i.COLOR_ATTACHMENT0,at,rt);else ke(X.__webglFramebuffer,I,v,i.COLOR_ATTACHMENT0,at,0);D(v)?A(at):v.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&bn(I)}function B(I){let v=I.textures;for(let X=0,ft=v.length;X<ft;X++){let ut=v[X];if(D(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=P(I),It=n.get(ut).__webglTexture;e.bindTexture(Mt,It),A(Mt),e.unbindTexture()}}}let pn=[];function ze(I){if(I.samples>0){if(wt(I)===!1){let v=I.textures,X=I.width,ft=I.height,ut=i.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(I),at=v.length>1;if(at)for(let At=0;At<v.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<v.length;At++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let zt=n.get(v[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,X,ft,0,0,X,ft,ut,i.NEAREST),c===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+At),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&pn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<v.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let zt=n.get(v[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let v=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Fe(I){return Math.min(r.maxSamples,I.samples)}function wt(I){let v=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function nn(I){let v=a.render.frame;p.get(I)!==v&&(p.set(I,v),I.update())}function Kt(I,v){let X=I.colorSpace,ft=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ao&&X!==Fi&&(Me.getTransfer(X)===Le?(ft!==Ui||ut!==$n)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",X)),v}function Jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=ee,this.resetTextureUnits=lt,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=ct,this.setTexture2DArray=Ht,this.setTexture3D=Zt,this.setTextureCube=Dt,this.rebindTextures=Xn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=wt,this.dispose=et}function rS(i,t){function e(n,r=Fi){let s,a=Me.getTransfer(r);if(n===$n)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ad)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wd)return i.BYTE;if(n===Td)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===Rd)return i.ALPHA;if(n===Cd)return i.RGB;if(n===Ui)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Gc)return i.RED_INTEGER;if(n===jr)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Fo||n===Oo)if(a===Le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===No)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===No)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===$c||n===Zc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===Kc||n===Qc||n===jc||n===tu||n===Bo||n===eu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jc||n===Kc)return a===Le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qc)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jc)return s.COMPRESSED_R11_EAC;if(n===tu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return s.COMPRESSED_RG11_EAC;if(n===eu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nu||n===iu||n===ru||n===su||n===au||n===ou||n===lu||n===cu||n===uu||n===hu||n===du||n===fu||n===pu||n===mu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===iu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ru)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===su)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ou)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===du)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mu)return a===Le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gu||n===xu||n===yu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===gu)return a===Le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===vu||n===ko||n===bu)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_u)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function lS(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Fd(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function r(m,x,w,D,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),g(m,x)):x.isMeshPhongMaterial?(s(m,x),p(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),f(m,x),x.isMeshPhysicalMaterial&&y(m,x,A)):x.isMeshMatcapMaterial?(s(m,x),_(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),T(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?c(m,x,w,D):x.isSpriteMaterial?u(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===In&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===In&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let w=t.get(x),D=w.envMap,A=w.envMapRotation;D&&(m.envMap.value=D,m.envMapRotation.value.setFromMatrix4(oS.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,w,D){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*w,m.scale.value=D*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function p(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function g(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function y(m,x,w){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===In&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,x){x.matcap&&(m.matcap.value=x.matcap)}function T(m,x){let w=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cS(i,t,e,n){let r={},s={};function a(w,D){let A=D.program;n.uniformBlockBinding(w,A,r[w.id])}function l(w,D){let A=r[w.id];A===void 0&&(_(w),A=c(w),r[w.id]=A,w.addEventListener("dispose",m));let P=D.program;n.updateUBOMapping(w,P);let C=t.render.frame;s[w.id]!==C&&(u(w),s[w.id]=C)}function c(w){let D=i.createBuffer(),A=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,A,P),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function u(w){let D=r[w.id],A=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let C=0,h=A.length;C<h;C++){let R=A[C];if(Array.isArray(R))for(let H=0,U=R.length;H<U;H++)p(R[H],C,H,P);else p(R,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,D,A,P){if(f(w,D,A,P)===!0){let C=w.__offset,h=w.value;if(Array.isArray(h)){let R=0;for(let H=0;H<h.length;H++){let U=h[H],V=T(U,!0);g(U,w.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,w.__data)}}function g(w,D,A){typeof w=="number"||typeof w=="boolean"?D[A]=w:w.isMatrix3?(D[A]=w.elements[0],D[A+1]=w.elements[1],D[A+2]=w.elements[2],D[A+3]=0,D[A+4]=w.elements[3],D[A+5]=w.elements[4],D[A+6]=w.elements[5],D[A+7]=0,D[A+8]=w.elements[6],D[A+9]=w.elements[7],D[A+10]=w.elements[8],D[A+11]=0):ArrayBuffer.isView(w)?D.set(w.subarray(0,D.length-A),A):w.toArray(D,A)}function f(w,D,A,P){let C=w.value,h=D+"_"+A;if(Array.isArray(C)){P[h]===void 0&&(P[h]=[]);let R=P[h],H=!1;for(let U=0;U<C.length;U++)y(C[U],R,U)===!0&&(H=!0);return H}return y(C,P,h)}function y(w,D,A){if(D[A]===void 0)return typeof w=="number"||typeof w=="boolean"?D[A]=w:ArrayBuffer.isView(w)?D[A]=w.slice():D[A]=w.clone(),!0;{let P=D[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return D[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(P.equals(w)===!1)return P.copy(w),!0}}return!1}function _(w){let D=w.uniforms,A=0,P=16;for(let h=0,R=D.length;h<R;h++){let H=Array.isArray(D[h])?D[h]:[D[h]];for(let U=0,V=H.length;U<V;U++){let J=H[U],S=Array.isArray(J.value)?J.value:[J.value],W=Array.isArray(D[h])||Array.isArray(J.value),et=A;for(let Y=0,j=S.length;Y<j;Y++){let Z=S[Y],lt=T(Z,W),vt=A%P,Pt=vt%lt.boundary,ee=vt+Pt;A+=Pt,ee!==0&&P-ee<lt.storage&&(A+=P-ee),Y===0&&(et=A),A+=lt.storage}let Q=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Q((A-et)/Float32Array.BYTES_PER_ELEMENT),J.__offset=et}}let C=A%P;return C>0&&(A+=P-C),w.__size=A,w.__cache={},this}function T(w,D){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",w),D===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(w){let D=w.target;D.removeEventListener("dispose",m),i.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function x(){for(let w in r)i.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:l,dispose:x}}function hS(){return cr===null&&(cr=new po(uS,16,16,jr,Ni),cr.name="DFG_LUT",cr.minFilter=Gn,cr.magFilter=Gn,cr.wrapS=Qi,cr.wrapT=Qi,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var Ty,Ey,Ay,Ry,Cy,Iy,Py,Ly,Dy,Ny,Uy,Fy,Oy,By,ky,zy,Hy,Vy,Gy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,Qy,jy,t_,e_,n_,i_,r_,s_,a_,o_,l_,c_,u_,h_,d_,f_,p_,m_,g_,x_,y_,__,v_,b_,M_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,V_,G_,W_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Vv,Gv,Wv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,me,Wo,Tu,rb,zg,sb,$d,Ut,ur,Su,ob,a0,Hg,fb,pb,o0,l0,mb,gb,xb,xa,Rb,c0,u0,h0,d0,f0,p0,Vg,Gg,Wg,Xg,qg,Zd,Jd,Kd,qd,ga,xM,yM,Zg,MM,wu,RM,IM,LM,NM,FM,kM,jd,tf,YM,KM,QM,jM,tS,r0,Vo,Yd,sS,aS,ef,nf,oS,m0,uS,cr,Au,rf=Hr(()=>{Xd();Xd();Ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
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
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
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
#endif`,Ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dy=`#ifdef USE_BATCHING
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
#endif`,Ny=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,By=`#ifdef USE_IRIDESCENCE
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
#endif`,ky=`#ifdef USE_BUMPMAP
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t_="gl_FragColor = linearToOutputTexel( gl_FragColor );",e_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,d_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g_=`#ifdef USE_ANISOTROPY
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
#endif`,x_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,M_=`uniform sampler2D dfgLUT;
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
}`,S_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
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
#endif`,k_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Yv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Qv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,tb=`#include <common>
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
}`,eb=`uniform vec3 color;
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
}`,nb=`uniform float rotation;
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
}`,ib=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Ty,alphahash_pars_fragment:Ey,alphamap_fragment:Ay,alphamap_pars_fragment:Ry,alphatest_fragment:Cy,alphatest_pars_fragment:Iy,aomap_fragment:Py,aomap_pars_fragment:Ly,batching_pars_vertex:Dy,batching_vertex:Ny,begin_vertex:Uy,beginnormal_vertex:Fy,bsdfs:Oy,iridescence_fragment:By,bumpmap_pars_fragment:ky,clipping_planes_fragment:zy,clipping_planes_pars_fragment:Hy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Gy,color_fragment:Wy,color_pars_fragment:Xy,color_pars_vertex:qy,color_vertex:Yy,common:$y,defaultnormal_vertex:Zy,displacementmap_pars_vertex:Jy,displacementmap_vertex:Ky,emissivemap_fragment:Qy,emissivemap_pars_fragment:jy,colorspace_fragment:t_,colorspace_pars_fragment:e_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:r_,envmap_pars_vertex:s_,envmap_physical_pars_fragment:g_,envmap_vertex:a_,fog_vertex:o_,fog_pars_vertex:l_,fog_fragment:c_,fog_pars_fragment:u_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:d_,lights_lambert_fragment:f_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:x_,lights_toon_pars_fragment:y_,lights_phong_fragment:__,lights_phong_pars_fragment:v_,lights_physical_fragment:b_,lights_physical_pars_fragment:M_,lights_fragment_begin:S_,lights_fragment_maps:w_,lights_fragment_end:T_,lightprobes_pars_fragment:E_,logdepthbuf_fragment:A_,logdepthbuf_pars_fragment:R_,logdepthbuf_pars_vertex:C_,logdepthbuf_vertex:I_,map_fragment:P_,map_pars_fragment:L_,map_particle_fragment:D_,map_particle_pars_fragment:N_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:F_,morphinstance_vertex:O_,morphcolor_vertex:B_,morphnormal_vertex:k_,morphtarget_pars_vertex:z_,morphtarget_vertex:H_,normal_fragment_begin:V_,normal_fragment_maps:G_,normal_pars_fragment:W_,normal_pars_vertex:X_,normal_vertex:q_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:Z_,clearcoat_pars_fragment:J_,iridescence_pars_fragment:K_,opaque_fragment:Q_,packing:j_,premultiplied_alpha_fragment:tv,project_vertex:ev,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:av,shadowmap_pars_vertex:ov,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:uv,skinning_pars_vertex:hv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:xv,transmission_fragment:yv,transmission_pars_fragment:_v,uv_pars_fragment:vv,uv_pars_vertex:bv,uv_vertex:Mv,worldpos_vertex:Sv,background_vert:wv,background_frag:Tv,backgroundCube_vert:Ev,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Iv,depth_frag:Pv,distance_vert:Lv,distance_frag:Dv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:kv,meshlambert_vert:zv,meshlambert_frag:Hv,meshmatcap_vert:Vv,meshmatcap_frag:Gv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:Yv,meshphysical_vert:$v,meshphysical_frag:Zv,meshtoon_vert:Jv,meshtoon_frag:Kv,points_vert:Qv,points_frag:jv,shadow_vert:tb,shadow_frag:eb,sprite_vert:nb,sprite_frag:ib},Wo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $r(5,5,5),s=new sr({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ys});s.uniforms.tEquirect.value=e;let a=new sn(r,s),l=e.minFilter;return e.minFilter===vs&&(e.minFilter=Gn),new da(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}},Tu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new da(1,10,null),this._boxMesh=new sn(new $r(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Lr||t.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};rb=256,zg=256,sb=512,$d=class{constructor(t){this._cubeMapGenerator=new Tu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Mu(6/s),16),rb),l=Math.min(2*a,zg),c=2/l,u=2/a,p=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eu(a,!1,!1),n.texture.minFilter=Gn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ab());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(p*p),f.level.value=Math.log2(g.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Lr||t.mapping===Qr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Mu(r),zg),sb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ut={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ur={basic:{uniforms:Bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Bn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Bn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Bn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new se(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Bn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Bn([Ut.points,Ut.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Bn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Bn([Ut.common,Ut.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Bn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Bn([Ut.sprite,Ut.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Bn([Ut.common,Ut.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Bn([Ut.lights,Ut.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};ur.physical={uniforms:Bn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};Su={r:0,b:0,g:0},ob=new He,a0=new ue;a0.set(-1,0,0,0,1,0,0,0,1);Hg=256,fb=3,pb=20,o0=256,l0=16,mb=3,gb=new nt,xb=new se,xa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:a=256,position:l=gb}=s,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,f=c.autoClearColor,y=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(xb));let m=new da(n,r,p);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=f,c.autoClearDepth=y,c.autoClearStencil=_,t.background=T,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hg,Mu(t))}_fromTexture(t,e){t.mapping===Lr||t.mapping===Qr?this._setSize(t.image.length===0?Hg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Eu(t,!1,!1),n=Math.log2(t)-fb;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yb(),this._integrationMaterial=_b());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/l0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-mb)s.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vb());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};Rb={[gd]:"LINEAR_TONE_MAPPING",[xd]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[bd]:"NEUTRAL_TONE_MAPPING",[_d]:"CUSTOM_TONE_MAPPING"};c0=new Fn,u0=new Ir(1,1),h0=new _o(1),d0=new lo,f0=new yc,p0=new xo,Vg=[],Gg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),qg=new Float32Array(4);Zd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zb(e.type)}},Jd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mM(e.type)}},Kd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},qd=/(\w+)(\])?(\[|\.)?/g;ga=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);gM(l,c,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&n.push(a)}return n}};xM=37297,yM=0;Zg=new ue;MM={[gd]:"Linear",[xd]:"Reinhard",[yd]:"Cineon",[Po]:"ACESFilmic",[vd]:"AgX",[bd]:"Neutral",[_d]:"Custom"};wu=new nt;RM=/^[ \t]*#include +<([\w\d./]+)>/gm;IM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;LM={[xs]:"SHADOWMAP_TYPE_PCF",[fa]:"SHADOWMAP_TYPE_VSM"};NM={[Qr]:"ENVMAP_MODE_REFRACTION"};FM={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[yg]:"ENVMAP_BLENDING_MIX",[_g]:"ENVMAP_BLENDING_ADD"};kM=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tf(t),e.set(t,n)),n}},tf=class{constructor(t){this.id=kM++,this.code=t,this.usedTimes=0}};YM=0;KM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`,jM=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],tS=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],r0=new He,Vo=new nt,Yd=new nt;sS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aS=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sr({vertexShader:sS,fragmentShader:aS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends tr{constructor(t,e){super();let n=this,r=null,s=1,a=null,l="local-floor",c=1,u=null,p=null,g=null,f=null,y=null,_=null,T=typeof XRWebGLBinding<"u",m=new ef,x={},w=e.getContextAttributes(),D=null,A=null,P=[],C=[],h=new fe,R=null,H=null,U=new Un;U.viewport=new Ve;let V=new Un;V.viewport=new Ve;let J=[U,V],S=new Uc,W=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let ct=P[ot];return ct===void 0&&(ct=new la,P[ot]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(ot){let ct=P[ot];return ct===void 0&&(ct=new la,P[ot]=ct),ct.getGripSpace()},this.getHand=function(ot){let ct=P[ot];return ct===void 0&&(ct=new la,P[ot]=ct),ct.getHandSpace()};function Q(ot){let ct=C.indexOf(ot.inputSource);if(ct===-1)return;let Ht=P[ct];Ht!==void 0&&(Ht.update(ot.inputSource,ot.frame,u||a),Ht.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Y(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",j);for(let ot=0;ot<P.length;ot++){let ct=C[ot];ct!==null&&(C[ot]=null,P[ot].disconnect(ct))}W=null,et=null,m.reset();for(let ot in x)delete x[ot];if(t.setRenderTarget(D),y=null,f=null,g=null,r=null,A=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),H!==null){let ot=H.camera;ot.fov=H.fov,ot.zoom=H.zoom,ot.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){l=ot,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ot){u=ot},this.getBaseLayer=function(){return f!==null?f:y},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(D=t.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Zt=null,Dt=null;w.depth&&(Dt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=w.stencil?lr:ji,Zt=w.stencil?bs:Di);let bt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};g=this.getBinding(),f=g.createProjectionLayer(bt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new ni(f.textureWidth,f.textureHeight,{format:Ui,type:$n,depthTexture:new Ir(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ht={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};y=new XRWebGLLayer(r,e,Ht),r.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),A=new ni(y.framebufferWidth,y.framebufferHeight,{format:Ui,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(l),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(ot){for(let ct=0;ct<ot.removed.length;ct++){let Ht=ot.removed[ct],Zt=C.indexOf(Ht);Zt>=0&&(C[Zt]=null,P[Zt].disconnect(Ht))}for(let ct=0;ct<ot.added.length;ct++){let Ht=ot.added[ct],Zt=C.indexOf(Ht);if(Zt===-1){for(let bt=0;bt<P.length;bt++)if(bt>=C.length){C.push(Ht),Zt=bt;break}else if(C[bt]===null){C[bt]=Ht,Zt=bt;break}if(Zt===-1)break}let Dt=P[Zt];Dt&&Dt.connect(Ht)}}function Z(ot,ct){ct===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(ct.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;let ct=ot.near,Ht=ot.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(Ht=m.depthFar)),S.near=V.near=U.near=ct,S.far=V.far=U.far=Ht,(W!==S.near||et!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),W=S.near,et=S.far),S.layers.mask=ot.layers.mask|6,U.layers.mask=S.layers.mask&-5,V.layers.mask=S.layers.mask&-3;let Zt=ot.parent,Dt=S.cameras;Z(S,Zt);for(let bt=0;bt<Dt.length;bt++)Z(Dt[bt],Zt);S.projectionMatrix.copy(U.projectionMatrix),S.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&ot.isPerspectiveCamera&&(H={camera:ot,fov:ot.fov,zoom:ot.zoom}),lt(ot,S,Zt)};function lt(ot,ct,Ht){Ht===null?ot.matrix.copy(ct.matrixWorld):(ot.matrix.copy(Ht.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(ct.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(ct.projectionMatrix),ot.projectionMatrixInverse.copy(ct.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=mc*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&y===null))return c},this.setFoveation=function(ot){c=ot,f!==null&&(f.fixedFoveation=ot),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ot)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(ot){return x[ot]};let vt=null;function Pt(ot,ct){if(p=ct.getViewerPose(u||a),_=ct,p!==null){let Ht=p.views;y!==null&&(t.setRenderTargetFramebuffer(A,y.framebuffer),t.setRenderTarget(A));let Zt=!1;Ht.length!==S.cameras.length&&(S.cameras.length=0,Zt=!0);for(let Gt=0;Gt<Ht.length;Gt++){let ye=Ht[Gt],Ue=null;if(y!==null)Ue=y.getViewport(ye);else{let en=g.getViewSubImage(f,ye);Ue=en.viewport,Gt===0&&(t.setRenderTargetTextures(A,en.colorTexture,en.depthStencilTexture),t.setRenderTarget(A))}let ge=J[Gt];ge===void 0&&(ge=new Un,ge.layers.enable(Gt),ge.viewport=new Ve,J[Gt]=ge),ge.matrix.fromArray(ye.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ye.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Gt===0&&(S.matrix.copy(ge.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Zt===!0&&S.cameras.push(ge)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){g=n.getBinding();let Gt=g.getDepthInformation(Ht[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,r.renderState)}if(Dt&&Dt.includes("camera-access")&&T){t.state.unbindTexture(),g=n.getBinding();for(let Gt=0;Gt<Ht.length;Gt++){let ye=Ht[Gt].camera;if(ye){let Ue=x[ye];Ue||(Ue=new vo,x[ye]=Ue);let ge=g.getCameraImage(ye);Ue.sourceTexture=ge}}}}for(let Ht=0;Ht<P.length;Ht++){let Zt=C[Ht],Dt=P[Ht];Zt!==null&&Dt!==void 0&&Dt.update(Zt,ct,u||a)}vt&&vt(ot,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}let ee=new s0;ee.setAnimationLoop(Pt),this.setAnimationLoop=function(ot){vt=ot},this.dispose=function(){}}},oS=new He,m0=new ue;m0.set(-1,0,0,0,1,0,0,0,1);uS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;Au=class{constructor(t={}){let{canvas:e=Ig(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:y=$n}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=y,m=new Set([Xc,Wc,Gc]),x=new Set([$n,Di,ma,bs,zc,Hc]),w=new Uint32Array(4),D=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,C=null,h=[],R=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,V=!1,J=null,S=null,W=null,et=null;this._outputColorSpace=Rn;let Q=0,Y=0,j=null,Z=-1,lt=null,vt=new Ve,Pt=new Ve,ee=null,ot=new se(0),ct=0,Ht=e.width,Zt=e.height,Dt=1,bt=null,tn=null,Gt=new Ve(0,0,Ht,Zt),ye=new Ve(0,0,Ht,Zt),Ue=!1,ge=new Yr,en=new bc,Ge=!1,Wn=!1,ke=new He,Zn=new nt,ln=new Ve,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function Tn(){return j===null?Dt:1}let B=n;function pn(M,F){return e.getContext(M,F)}let ze,Fe,wt,nn,Kt,Jt,I,v,X,ft,ut,Mt,It,at,rt,At,zt,N,st,gt,St,xt,Lt;try{let M={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),B===null){let F="webgl2";if(B=pn(F,M),B===null)throw pn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(M){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),re("WebGLRenderer: "+M.message),M}function $t(){ze=new Mb(B),ze.init(),St=new rS(B,ze),Fe=new hb(B,ze,t,St),wt=new nS(B,ze),Fe.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),S=B.createFramebuffer(),W=B.createFramebuffer(),et=B.createFramebuffer(),nn=new Tb(B),Kt=new VM,Jt=new iS(B,ze,wt,Kt,Fe,St,nn),I=new bb(U),v=new wy(B),xt=new cb(B,v),X=new Sb(B,v,nn,xt),ft=new Ab(B,X,v,xt,nn),N=new Eb(B,Fe,Jt),rt=new db(Kt),ut=new HM(U,I,ze,Fe,xt,rt),Mt=new lS(U,Kt),It=new WM,at=new JM(ze),zt=new lb(U,I,wt,ft,_,c),At=new eS(U,ft,Fe),Lt=new cS(B,nn,Fe,wt),st=new ub(B,ze,nn),gt=new wb(B,ze,nn),nn.programs=ut.programs,U.capabilities=Fe,U.extensions=ze,U.properties=Kt,U.renderLists=It,U.shadowMap=At,U.state=wt,U.info=nn}T!==$n&&(H=new Cb(T,e.width,e.height,l,r,s));let pt=new nf(U,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=ze.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ze.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(M){M===void 0||M===Dt||(Dt=M,this.setSize(Ht,Zt,!1))},this.getSize=function(M){return M.set(Ht,Zt)},this.setSize=function(M,F,K=!0){if(pt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=M,Zt=F,e.width=Math.floor(M*Dt),e.height=Math.floor(F*Dt),K===!0&&(e.style.width=M+"px",e.style.height=F+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(Ht*Dt,Zt*Dt).floor()},this.setDrawingBufferSize=function(M,F,K){Ht=M,Zt=F,Dt=K,e.width=Math.floor(M*K),e.height=Math.floor(F*K),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(T===$n){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(vt)},this.getViewport=function(M){return M.copy(Gt)},this.setViewport=function(M,F,K,G){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,F,K,G),wt.viewport(vt.copy(Gt).multiplyScalar(Tn()).round())},this.getScissor=function(M){return M.copy(ye)},this.setScissor=function(M,F,K,G){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,F,K,G),wt.scissor(Pt.copy(ye).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(M){wt.setScissorTest(Ue=M)},this.setOpaqueSort=function(M){bt=M},this.setTransparentSort=function(M){tn=M},this.getClearColor=function(M){return M.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,K=!0){let G=0;if(M){let q=!1;if(j!==null){let Ct=j.texture.format;q=m.has(Ct)}if(q){let Ct=j.texture.type,Wt=x.has(Ct),Tt=zt.getClearColor(),Nt=zt.getClearAlpha(),Qt=Tt.r,ne=Tt.g,jt=Tt.b;Wt?(w[0]=Qt,w[1]=ne,w[2]=jt,w[3]=Nt,B.clearBufferuiv(B.COLOR,0,w)):(D[0]=Qt,D[1]=ne,D[2]=jt,D[3]=Nt,B.clearBufferiv(B.COLOR,0,D))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),J=M},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),H!==null&&H.dispose(),zt.dispose(),It.dispose(),at.dispose(),Jt.dispose(),Kt.dispose(),I.dispose(),ft.dispose(),X.dispose(),xt.dispose(),Lt.dispose(),ut.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",ws),pt.removeEventListener("sessionend",es),gi.stop()};function he(M){M.preventDefault(),Nd("WebGLRenderer: Context Lost."),V=!0}function Vt(){Nd("WebGLRenderer: Context Restored."),V=!1;let M=nn.autoReset,F=At.enabled,K=At.autoUpdate,G=At.needsUpdate,q=At.type;$t(),nn.autoReset=M,At.enabled=F,At.autoUpdate=K,At.needsUpdate=G,At.type=q}function Rt(M){re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ie(M){let F=M.target;F.removeEventListener("dispose",ie),Oe(F)}function Oe(M){mn(M),Kt.remove(M)}function mn(M){let F=Kt.get(M).programs;F!==void 0&&(F.forEach(function(K){ut.releaseProgram(K)}),(M.isShaderMaterial||M.isNodeMaterial)&&ut.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,K,G,q,Ct){F===null&&(F=bn);let Wt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Tt=Nr(M,F,K,G,q);wt.setMaterial(G,Wt);let Nt=K.index,Qt=1;if(G.wireframe===!0){if(Nt=X.getWireframeAttribute(K),Nt===void 0)return;Qt=2}let ne=K.drawRange,jt=K.attributes.position,Yt=ne.start*Qt,de=(ne.start+ne.count)*Qt;Ct!==null&&(Yt=Math.max(Yt,Ct.start*Qt),de=Math.min(de,(Ct.start+Ct.count)*Qt)),Nt!==null?(Yt=Math.max(Yt,0),de=Math.min(de,Nt.count)):jt!=null&&(Yt=Math.max(Yt,0),de=Math.min(de,jt.count));let Se=de-Yt;if(Se<0||Se===1/0)return;xt.setup(q,G,Tt,K,Nt);let De,Ie=st;if(Nt!==null&&(De=v.get(Nt),Ie=gt,Ie.setIndex(De)),q.isMesh)G.wireframe===!0?(wt.setLineWidth(G.wireframeLinewidth*Tn()),Ie.setMode(B.LINES)):Ie.setMode(B.TRIANGLES);else if(q.isLine){let Ze=G.linewidth;Ze===void 0&&(Ze=1),wt.setLineWidth(Ze*Tn()),q.isLineSegments?Ie.setMode(B.LINES):q.isLineLoop?Ie.setMode(B.LINE_LOOP):Ie.setMode(B.LINE_STRIP)}else q.isPoints?Ie.setMode(B.POINTS):q.isSprite&&Ie.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ie.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ze=q._multiDrawStarts,Ft=q._multiDrawCounts,cn=q._multiDrawCount,xe=Nt?v.get(Nt).bytesPerElement:1,Ee=Kt.get(G).currentProgram.getUniforms();for(let un=0;un<cn;un++)Ee.setValue(B,"_gl_DrawID",un),Ie.render(Ze[un]/xe,Ft[un])}else if(q.isInstancedMesh)Ie.renderInstances(Yt,Se,q.count);else if(K.isInstancedBufferGeometry){let Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ft=Math.min(K.instanceCount,Ze);Ie.renderInstances(Yt,Se,Ft)}else Ie.render(Yt,Se)};function mi(M,F,K,G){J!==null&&M.isNodeMaterial&&J.setObject(G,M),Ge===!0&&rt.setState(M,K,!1),M.transparent===!0&&M.side===ri&&M.forceSinglePass===!1?(M.side=In,M.needsUpdate=!0,hr(M,F,G),M.side=ar,M.needsUpdate=!0,hr(M,F,G),M.side=ri):hr(M,F,G)}this.compile=function(M,F,K=null){K===null&&(K=M),J!==null&&J.renderStart(M,F,K),C=at.get(K),C.init(F),R.push(C),K.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),M!==K&&M.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(C.pushLight(q),q.castShadow&&C.pushShadow(q))}),C.setupLights(),J!==null&&J.updateLights(C.state.lightsArray),Wn=this.localClippingEnabled,Ge=rt.init(this.clippingPlanes,Wn),Ge===!0&&rt.setGlobalState(this.clippingPlanes,F),J!==null&&At.render(C.state.shadowsArray,K,F);let G=new Set;return M.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ct=q.material;if(Ct)if(Array.isArray(Ct))for(let Wt=0;Wt<Ct.length;Wt++){let Tt=Ct[Wt];mi(Tt,K,F,q),G.add(Tt)}else mi(Ct,K,F,q),G.add(Ct)}),C=R.pop(),J!==null&&J.renderEnd(),G},this.compileAsync=function(M,F,K=null){let G=this.compile(M,F,K);return new Promise(q=>{function Ct(){if(G.forEach(function(Wt){let Nt=Kt.get(Wt).currentProgram;(Nt===void 0||Nt.isReady())&&G.delete(Wt)}),G.size===0){q(M);return}setTimeout(Ct,10)}ze.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ts=null;function Yo(M){ts&&ts(M)}function ws(){gi.stop()}function es(){gi.start()}let gi=new s0;gi.setAnimationLoop(Yo),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(M){ts=M,pt.setAnimationLoop(M),M===null?gi.stop():gi.start()},pt.addEventListener("sessionstart",ws),pt.addEventListener("sessionend",es),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;J!==null&&J.renderStart(M,F);let K=pt.enabled===!0&&pt.isPresenting===!0,G=H!==null&&(j===null||K)&&H.begin(U,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(U,M,F,j),C=at.get(M,R.length),C.init(F),C.state.textureUnits=Jt.getTextureUnits(),R.push(C),ke.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?en.setFromArrayCamera(F):ge.setFromProjectionMatrix(ke,fi,F.reversedDepth),Wn=this.localClippingEnabled,Ge=rt.init(this.clippingPlanes,Wn),P=It.get(M,h.length),P.init(),h.push(P),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Wt=U.xr.getDepthSensingMesh();Wt!==null&&$e(Wt,F,-1/0,U.sortObjects)}$e(M,F,0,U.sortObjects),P.finish(),J!==null&&J.updateLights(C.state.lightsArray),U.sortObjects===!0&&P.sort(bt,tn),Xn=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Xn&&zt.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&rt.beginShadows();let q=C.state.shadowsArray;if(At.render(q,M,F),Ge===!0&&rt.endShadows(),(G&&H.hasRenderPass())===!1){let Wt=P.opaque,Tt=P.transmissive;if(C.setupLights(),F.isArrayCamera){let Nt=F.cameras;if(Tt.length>0)for(let Qt=0,ne=Nt.length;Qt<ne;Qt++){let jt=Nt[Qt];$o(Wt,Tt,M,jt)}Xn&&zt.render(M);for(let Qt=0,ne=Nt.length;Qt<ne;Qt++){let jt=Nt[Qt];Ma(P,M,jt,jt.viewport)}}else Tt.length>0&&$o(Wt,Tt,M,F),Xn&&zt.render(M),Ma(P,M,F)}j!==null&&Y===0&&(Jt.updateMultisampleRenderTarget(j),Jt.updateRenderTargetMipmap(j)),G&&H.end(U),M.isScene===!0&&M.onAfterRender(U,M,F),xt.resetDefaultState(),Z=-1,lt=null,R.pop(),R.length>0?(C=R[R.length-1],Jt.setTextureUnits(C.state.textureUnits),Ge===!0&&rt.setGlobalState(U.clippingPlanes,C.state.camera)):C=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,J!==null&&J.renderEnd()};function $e(M,F,K,G){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)C.pushLight(M),M.castShadow&&C.pushShadow(M);else if(M.isSprite){let Wt=F.isArrayCamera?en:ge;if(!M.frustumCulled||M.intersectsFrustum(Wt)){G&&ln.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ke);let Tt=ft.update(M),Nt=M.material;Nt.visible&&P.push(M,Tt,Nt,K,ln.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let Wt=F.isArrayCamera?en:ge;if(!M.frustumCulled||M.intersectsFrustum(Wt)){let Tt=ft.update(M),Nt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ln.copy(M.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ln.copy(Tt.boundingSphere.center)),ln.applyMatrix4(M.matrixWorld).applyMatrix4(ke)),Array.isArray(Nt)){let Qt=Tt.groups;for(let ne=0,jt=Qt.length;ne<jt;ne++){let Yt=Qt[ne],de=Nt[Yt.materialIndex];de&&de.visible&&P.push(M,Tt,de,K,ln.z,Yt,F)}}else Nt.visible&&P.push(M,Tt,Nt,K,ln.z,null,F)}}}let Ct=M.children;for(let Wt=0,Tt=Ct.length;Wt<Tt;Wt++)$e(Ct[Wt],F,K,G)}function Ma(M,F,K,G){let{opaque:q,transmissive:Ct,transparent:Wt}=M;C.setupLightsView(K),Ge===!0&&rt.setGlobalState(U.clippingPlanes,K),G&&wt.viewport(vt.copy(G)),q.length>0&&gn(q,F,K),Ct.length>0&&gn(Ct,F,K),Wt.length>0&&gn(Wt,F,K),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function $o(M,F,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[G.id]===void 0){let Yt=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[G.id]=new ni(1,1,{generateMipmaps:!0,type:Yt?Ni:$n,minFilter:vs,samples:Math.max(4,Fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Ct=C.state.transmissionRenderTarget[G.id],Wt=G.viewport||vt;Ct.setSize(Wt.z*U.transmissionResolutionScale,Wt.w*U.transmissionResolutionScale);let Tt=U.getRenderTarget(),Nt=U.getActiveCubeFace(),Qt=U.getActiveMipmapLevel();U.setRenderTarget(Ct),U.getClearColor(ot),ct=U.getClearAlpha(),ct<1&&U.setClearColor(16777215,.5),U.clear(),Xn&&zt.render(K);let ne=U.toneMapping;U.toneMapping=or;let jt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),C.setupLightsView(G),Ge===!0&&rt.setGlobalState(U.clippingPlanes,G),gn(M,K,G),Jt.updateMultisampleRenderTarget(Ct),Jt.updateRenderTargetMipmap(Ct),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let de=0,Se=F.length;de<Se;de++){let De=F[de],{object:Ie,geometry:Ze,material:Ft,group:cn}=De;if(Ft.side===ri&&Ie.layers.test(G.layers)){let xe=Ft.side;Ft.side=In,Ft.needsUpdate=!0,Jn(Ie,K,G,Ze,Ft,cn),Ft.side=xe,Ft.needsUpdate=!0,Yt=!0}}Yt===!0&&(Jt.updateMultisampleRenderTarget(Ct),Jt.updateRenderTargetMipmap(Ct))}U.setRenderTarget(Tt,Nt,Qt),U.setClearColor(ot,ct),jt!==void 0&&(G.viewport=jt),U.toneMapping=ne}function gn(M,F,K){let G=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Ct=M.length;q<Ct;q++){let Wt=M[q],{object:Tt,geometry:Nt,group:Qt}=Wt,ne=Wt.material;ne.allowOverride===!0&&G!==null&&(ne=G),Tt.layers.test(K.layers)&&Jn(Tt,F,K,Nt,ne,Qt)}}function Jn(M,F,K,G,q,Ct){J!==null&&q.isNodeMaterial&&J.setObject(M,q),M.onBeforeRender(U,F,K,G,q,Ct),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),q.onBeforeRender(U,F,K,G,M,Ct),q.transparent===!0&&q.side===ri&&q.forceSinglePass===!1?(q.side=In,q.needsUpdate=!0,U.renderBufferDirect(K,F,G,q,M,Ct),q.side=ar,q.needsUpdate=!0,U.renderBufferDirect(K,F,G,q,M,Ct),q.side=ri):U.renderBufferDirect(K,F,G,q,M,Ct),M.onAfterRender(U,F,K,G,q,Ct)}function ai(M){let F=0;for(let K of M)K.texture!==null&&F++;return F}function hr(M,F,K){F.isScene!==!0&&(F=bn);let G=Kt.get(M),q=C.state.lights,Ct=C.state.shadowsArray,Wt=q.state.version,Tt=ut.getParameters(M,q.state,Ct,F,K,C.state.lightProbeGridArray),Nt=ut.getProgramCacheKey(Tt),Qt=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let ne=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=I.get(M.envMap||G.environment,ne),G.envMapRotation=G.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Qt===void 0&&(M.addEventListener("dispose",ie),Qt=new Map,G.programs=Qt,G.programVariants=new Map);let jt=Qt.get(Nt);if(jt!==void 0){if(G.currentProgram===jt&&G.lightsStateVersion===Wt)return Es(M,Tt),jt}else Tt.uniforms=ut.getUniforms(M),J!==null&&M.isNodeMaterial&&J.build(M,K,Tt),M.onBeforeCompile(Tt,U),jt=ut.acquireProgram(Tt,Nt),Qt.set(Nt,jt),G.uniforms=Tt.uniforms;let Yt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Yt.clippingPlanes=rt.uniform),Es(M,Tt),G.needsLights=Oi(M),G.lightsStateVersion=Wt,G.needsLights&&(Yt.ambientLightColor.value=q.state.ambient,Yt.sunLights.value=q.state.sun,Yt.sunLightShadows.value=q.state.sunShadow,Yt.directionalLights.value=q.state.directional,Yt.directionalLightShadows.value=q.state.directionalShadow,Yt.spotLights.value=q.state.spot,Yt.spotLightShadows.value=q.state.spotShadow,Yt.rectAreaLights.value=q.state.rectArea,Yt.ltc_1.value=q.state.rectAreaLTC1,Yt.ltc_2.value=q.state.rectAreaLTC2,Yt.pointLights.value=q.state.point,Yt.pointLightShadows.value=q.state.pointShadow,Yt.hemisphereLights.value=q.state.hemi,Yt.sunShadowMatrix.value=q.state.sunShadowMatrix,Yt.sunShadowCascade.value=q.state.sunShadowCascade,Yt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Yt.spotLightMatrix.value=q.state.spotLightMatrix,Yt.spotLightMap.value=q.state.spotLightMap,Yt.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=ai(C.state.lightProbeGridArray),G.currentProgram=jt,G.uniformsList=null,jt}function Ts(M,F,K,G,q){let Ct=Kt.get(M),Wt=Ct.currentProgram.id+","+G+","+q,Tt=Ct.programVariants.get(Wt);return Tt===void 0?(Tt=hr(M,F,K),Ct.programVariants.set(Wt,Tt)):(Ct.currentProgram=Tt,Ct.uniformsList=null,Ct.outputColorSpace=G,Ct.toneMapping=q),Tt}function Dr(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=ga.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Es(M,F){let K=Kt.get(M);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Nr(M,F,K,G,q){F.isScene!==!0&&(F=bn),Jt.resetTextureUnits();let Ct=F.fog,Wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Tt=j===null?U.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Me.workingColorSpace,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Qt=I.get(G.envMap||Wt,Nt),ne=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,jt=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Yt=!!K.morphAttributes.position,de=!!K.morphAttributes.normal,Se=!!K.morphAttributes.color,De=or;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(De=U.toneMapping);let Ie=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ze=Ie!==void 0?Ie.length:0,Ft=Kt.get(G),cn=C.state.lights;if(Ge===!0&&(Wn===!0||M!==lt)){let Be=M===lt&&G.id===Z;rt.setState(G,M,Be)}let xe=!1,Ee=!1;G.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==cn.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Qt||G.fog===!0&&Ft.fog!==Ct||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==ne||Ft.vertexTangents!==jt||Ft.morphTargets!==Yt||Ft.morphNormals!==de||Ft.morphColors!==Se||Ft.morphTargetsCount!==Ze||Ft.numLightProbeGrids!==ai(C.state.lightProbeGridArray)?xe=!0:(Ft.outputColorSpace!==Tt||Ft.toneMapping!==De)&&(Ee=!0):(xe=!0,Ft.__version=G.version);let un=Ft.currentProgram;(xe===!0||Ee===!0)&&(un=Ee===!0?Ts(G,F,q,Tt,De):hr(G,F,q),J&&G.isNodeMaterial&&J.onUpdateProgram(G,un,Ft));let Kn=!1,oi=!1,kn=!1,ve=un.getUniforms(),hn=Ft.uniforms;if(wt.useProgram(un.program)&&(Kn=!0,oi=!0,kn=!0),G.id!==Z&&(Z=G.id,oi=!0),Kn||lt!==M){wt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",M.projectionMatrix),ve.setValue(B,"viewMatrix",M.matrixWorldInverse);let Ae=ve.map.cameraPosition;Ae!==void 0&&Ae.setValue(B,Zn.setFromMatrixPosition(M.matrixWorld)),Fe.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),lt!==M&&(lt=M,oi=!0,kn=!0)}if(Ft.needsLights&&(cn.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",cn.state.sunShadowMap,Jt),cn.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,Jt),cn.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",cn.state.spotShadowMap,Jt),cn.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",cn.state.pointShadowMap,Jt)),q.isSkinnedMesh){ve.setOptional(B,q,"bindMatrix"),ve.setOptional(B,q,"bindMatrixInverse");let Be=q.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(B,"boneTexture",Be.boneTexture,Jt))}q.isBatchedMesh&&(ve.setOptional(B,q,"batchingTexture"),ve.setValue(B,"batchingTexture",q._matricesTexture,Jt),ve.setOptional(B,q,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",q._indirectTexture,Jt),ve.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",q._colorsTexture,Jt));let Mn=K.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&N.update(q,K,un),(oi||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,ve.setValue(B,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=hS()),oi){if(ve.setValue(B,"toneMappingExposure",U.toneMappingExposure),Ft.needsLights&&Zo(hn,kn),Ct&&G.fog===!0&&Mt.refreshFogUniforms(hn,Ct),Mt.refreshMaterialUniforms(hn,G,Dt,Zt,C.state.transmissionRenderTarget[M.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Be=A,Ae=0;for(let kt of C.state.lightProbeGridArray)kt.texture!==null&&(Be.textures[Ae]=kt.texture,Be.min[Ae]=kt.boundingBox.min,Be.max[Ae]=kt.boundingBox.max,Be.resolution[Ae]=kt.resolution,Be.intensity[Ae]=kt.intensity,Ae++);for(let kt in Be)Be[kt].length=Ae;hn.probesSH.value=Be.textures,hn.probesMin.value=Be.min,hn.probesMax.value=Be.max,hn.probesResolution.value=Be.resolution,hn.probesIntensity.value=Be.intensity}ga.upload(B,Dr(Ft),hn,Jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ga.upload(B,Dr(Ft),hn,Jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(B,"center",q.center),ve.setValue(B,"modelViewMatrix",q.modelViewMatrix),ve.setValue(B,"normalMatrix",q.normalMatrix),ve.setValue(B,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Be=G.uniformsGroups;for(let Ae=0,kt=Be.length;Ae<kt;Ae++){let Jo=Be[Ae];Lt.update(Jo,un),Lt.bind(Jo,un)}}return un}function Zo(M,F){M.ambientLightColor.needsUpdate=F,M.sunLights.needsUpdate=F,M.sunLightShadows.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Oi(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,F,K){let G=Kt.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Kt.get(M.texture).__webglTexture=F,Kt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let K=Kt.get(M);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,K=0){j=M,Q=F,Y=K;let G=null,q=!1,Ct=!1;if(M){let Tt=Kt.get(M);if(Tt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),vt.copy(M.viewport),Pt.copy(M.scissor),ee=M.scissorTest,wt.viewport(vt),wt.scissor(Pt),wt.setScissorTest(ee),Z=-1;return}else if(Tt.__webglFramebuffer===void 0)Jt.setupRenderTarget(M);else if(Tt.__hasExternalTextures)Jt.rebindTextures(M,Kt.get(M.texture).__webglTexture,Kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ne=M.depthTexture;if(Tt.__boundDepthTexture!==ne){if(ne!==null&&Kt.has(ne)&&(M.width!==ne.image.width||M.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(M)}}let Nt=M.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Ct=!0);let Qt=Kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qt[F])?G=Qt[F][K]:G=Qt[F],q=!0):M.samples>0&&Jt.useMultisampledRTT(M)===!1?G=Kt.get(M).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[K]:G=Qt,vt.copy(M.viewport),Pt.copy(M.scissor),ee=M.scissorTest}else vt.copy(Gt).multiplyScalar(Dt).round(),Pt.copy(ye).multiplyScalar(Dt).round(),ee=Ue;if(K!==0&&(G=S),wt.bindFramebuffer(B.FRAMEBUFFER,G)&&wt.drawBuffers(M,G),wt.viewport(vt),wt.scissor(Pt),wt.setScissorTest(ee),q){let Tt=Kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,K)}else if(Ct){let Tt=F;for(let Nt=0;Nt<M.textures.length;Nt++){let Qt=Kt.get(M.textures[Nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Nt,Qt.__webglTexture,K,Tt)}}else if(M!==null&&K!==0){let Tt=Kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,K)}Z=-1};function ns(M){let F=Kt.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=Fe.textureFormatReadable(M.format),F.__typeReadable=Fe.textureTypeReadable(M.type)),F}this.readRenderTargetPixels=function(M,F,K,G,q,Ct,Wt,Tt=0){if(!(M&&M.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Qt=wt.getBoundFramebuffer(B.READ_FRAMEBUFFER);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);try{let ne=M.textures[Tt],jt=ne.format,Yt=ne.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let de=ns(ne);if(de.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-G&&K>=0&&K<=M.height-q&&B.readPixels(F,K,G,q,St.convert(jt),St.convert(Yt),Ct)}finally{wt.bindFramebuffer(B.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(M,F,K,G,q,Ct,Wt,Tt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(F>=0&&F<=M.width-G&&K>=0&&K<=M.height-q){let Qt=wt.getBoundFramebuffer(B.READ_FRAMEBUFFER);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Nt);let ne=M.textures[Tt],jt=ne.format,Yt=ne.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let de=ns(ne);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,Ct.byteLength,B.STREAM_READ),B.readPixels(F,K,G,q,St.convert(jt),St.convert(Yt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(B.READ_FRAMEBUFFER,Qt);let De=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lg(B,De,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ct),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Se),B.deleteSync(De),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,F=null,K=0){let G=Math.pow(2,-K),q=Math.floor(M.image.width*G),Ct=Math.floor(M.image.height*G),Wt=F!==null?F.x:0,Tt=F!==null?F.y:0;Jt.setTexture2D(M,0),wt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Wt,Tt,q,Ct),wt.unbindTexture()},this.copyTextureToTexture=function(M,F,K=null,G=null,q=0,Ct=0){let Wt,Tt,Nt,Qt,ne,jt,Yt,de,Se,De=M.isCompressedTexture?M.mipmaps[Ct]:M.image;if(K!==null)Wt=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,Qt=K.min.x,ne=K.min.y,jt=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-q);Wt=Math.floor(M.width*ve),Tt=Math.floor(M.height*ve),M.isDataArrayTexture?Nt=De.depth:M.isData3DTexture?Nt=Math.floor(De.depth*ve):Nt=1,Qt=0,ne=0,jt=0}G!==null?(Yt=G.x,de=G.y,Se=G.z):(Yt=0,de=0,Se=0);let Ie=St.convert(F.format),Ze=St.convert(F.type),Ft;F.isData3DTexture?(Jt.setTexture3D(F,0),Ft=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Jt.setTexture2DArray(F,0),Ft=B.TEXTURE_2D_ARRAY):(Jt.setTexture2D(F,0),Ft=B.TEXTURE_2D),wt.activeTexture(B.TEXTURE0),wt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),wt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),wt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let cn=wt.getParameter(B.UNPACK_ROW_LENGTH),xe=wt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ee=wt.getParameter(B.UNPACK_SKIP_PIXELS),un=wt.getParameter(B.UNPACK_SKIP_ROWS),Kn=wt.getParameter(B.UNPACK_SKIP_IMAGES);wt.pixelStorei(B.UNPACK_ROW_LENGTH,De.width),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De.height),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Qt),wt.pixelStorei(B.UNPACK_SKIP_ROWS,ne),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);let oi=M.isDataArrayTexture||M.isData3DTexture,kn=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let ve=Kt.get(M),hn=Kt.get(F),Mn=Kt.get(ve.__renderTarget),Be=Kt.get(hn.__renderTarget);wt.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ae=0;Ae<Nt;Ae++)oi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(M).__webglTexture,q,jt+Ae),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,Ct,Se+Ae)),B.blitFramebuffer(Qt,ne,Qt+Wt,ne+Tt,Yt,de,Yt+Wt,de+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||M.isRenderTargetTexture||Kt.has(M)){let ve=Kt.get(M),hn=Kt.get(F);wt.bindFramebuffer(B.READ_FRAMEBUFFER,W),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,et);for(let Mn=0;Mn<Nt;Mn++)oi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,q,jt+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,q),kn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,Ct,Se+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,Ct),q!==0?B.blitFramebuffer(Qt,ne,Qt+Wt,ne+Tt,Yt,de,Yt+Wt,de+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):kn?B.copyTexSubImage3D(Ft,Ct,Yt,de,Se+Mn,Qt,ne,Wt,Tt):B.copyTexSubImage2D(Ft,Ct,Yt,de,Qt,ne,Wt,Tt);wt.bindFramebuffer(B.READ_FRAMEBUFFER,null),wt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else kn?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Ft,Ct,Yt,de,Se,Wt,Tt,Nt,Ie,Ze,De.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Ft,Ct,Yt,de,Se,De.width,De.height,Nt,Ie,De.data):B.texSubImage3D(Ft,Ct,Yt,de,Se,Wt,Tt,Nt,Ie,Ze,De):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ct,Yt,de,Wt,Tt,Ie,Ze,De.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ct,Yt,de,De.width,De.height,Ie,De.data):B.texSubImage2D(B.TEXTURE_2D,Ct,Yt,de,Wt,Tt,Ie,Ze,De);wt.pixelStorei(B.UNPACK_ROW_LENGTH,cn),wt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe),wt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ee),wt.pixelStorei(B.UNPACK_SKIP_ROWS,un),wt.pixelStorei(B.UNPACK_SKIP_IMAGES,Kn),Ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Ft),wt.unbindTexture()},this.initRenderTarget=function(M){Kt.get(M).__webglFramebuffer===void 0&&Jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Jt.setTextureCube(M,0):M.isData3DTexture?Jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Jt.setTexture2DArray(M,0):Jt.setTexture2D(M,0),wt.unbindTexture()},this.resetState=function(){Q=0,Y=0,j=null,wt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}});function va(i){return new So({color:0,emissive:16777215,emissiveIntensity:i})}var Iu,g0=Hr(()=>{rf();Iu=class extends gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $r;t.deleteAttribute("uv");let e=new Pr({side:In}),n=new Pr,r=new Co(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new sn(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new go(t,n,6),l=new On;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new sn(t,va(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new sn(t,va(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new sn(t,va(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new sn(t,va(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let f=new sn(t,va(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let y=new sn(t,va(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function _0(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function sf(i){let t=_0(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return Pu[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|quartz|calacatta)/.test(n)?"marble":/^(terrazzo|granite|concrete|polconc|stone|slate|vinyl)/.test(n)?"terrazzo":/^(metro|square|herringbone|tile)/.test(n)?"metro":null}function fS(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n==="brass"||n==="gold"?{hex:"#c8a962",alpha:1}:n==="copper"||n==="bronze"?{hex:"#b87a52",alpha:1}:n==="black"?{hex:"#282a2d",alpha:1}:n==="nickel"||n==="pewter"?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),a=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:a}}return{hex:"#cccccc",alpha:1}}function x0(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":""].join("|")}function pS(i,t){let e=fS(i.c),r=(e.hex.toLowerCase()==="#9db3c0"||e.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:e.hex,alpha:.38}:e,s=_0(i.tex),a=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),l=!!(i.glow||t),c=!!(i.wtJoint||i.flat&&!s&&!a&&!l),u=!s&&!c&&!a&&!l&&i.tag?.part==="wall"&&r.alpha>.98,p=!s&&!l&&r.alpha>=.99;return{spec:{color:s||p?"#ffffff":r.hex,vertexColors:p,alpha:r.alpha,texKey:s,metal:a,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:l,doubleSide:!!(i.two||c),decal:c,wallPlaster:u},vColor:r.hex}}function y0(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Xo(i,t,e,n,r,s,a,l,c,u,p){let g=e[0]-t[0],f=e[1]-t[1],y=e[2]-t[2],_=n[0]-t[0],T=n[1]-t[1],m=n[2]-t[2],x=f*m-y*T,w=y*_-g*m,D=g*T-f*_;if(x*r+w*s+D*a<0){let h=e;e=n,n=h}let A=l(t),P=l(e),C=l(n);i.pos.push(t[0]*Ye,t[1]*Ye,t[2]*Ye,e[0]*Ye,e[1]*Ye,e[2]*Ye,n[0]*Ye,n[1]*Ye,n[2]*Ye),i.norm.push(r,s,a,r,s,a,r,s,a),i.uv.push(A[0],A[1],P[0],P[1],C[0],C[1]),i.matSpec.vertexColors&&i.col.push(c,u,p,c,u,p,c,u,p)}function mS(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=t.n||[0,0,1],a=s[0],l=s[1],c=s[2],u=Math.abs(a),p=Math.abs(l),g=Math.abs(c),f=1/Math.max(.05,e),y=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,_=A=>{if(y){let R=(A[0]-y.o[0])*Ye,H=(A[1]-y.o[1])*Ye,U=(A[2]-y.o[2])*Ye,V=(R*y.ux[0]+H*y.ux[1]+U*y.ux[2])*f,J=(R*y.uy[0]+H*y.uy[1]+U*y.uy[2])*f;return[V,J]}let P=A[0]*Ye,C=A[1]*Ye,h=A[2]*Ye;return g>=u&&g>=p?[P*f,C*f]:u>=p?[C*f,h*f]:[P*f,h*f]},T=1,m=1,x=1;if(i.matSpec.vertexColors&&(ba.set(n),t.tag?.part==="front"&&!y0(r)&&!t.hole&&(t.stroke?ba.multiplyScalar(.92):t.fine&&t.noEdge&&ba.multiplyScalar(.82)),T=ba.r,m=ba.g,x=ba.b),y0(r)){let A=[r[0],r[1],r[2],r[3]],P=[r[5],r[8],r[7],r[6]];for(let C=0;C<4;C++){let h=(C+1)%4;Xo(i,A[C],A[h],P[h],a,l,c,_,T,m,x),Xo(i,A[C],P[h],P[C],a,l,c,_,T,m,x)}return}let w=t.hole;if(w&&w.length===4&&r.length===4){let A=r.map(P=>{let C=w[0],h=1/0;for(let R of w){let H=(R[0]-P[0])**2+(R[1]-P[1])**2+(R[2]-P[2])**2;H<h&&(h=H,C=R)}return C});for(let P=0;P<4;P++){let C=(P+1)%4;Xo(i,r[P],r[C],A[C],a,l,c,_,T,m,x),Xo(i,r[P],A[C],A[P],a,l,c,_,T,m,x)}return}let D=r[0];for(let A=1;A<r.length-1;A++)Xo(i,D,r[A],r[A+1],a,l,c,_,T,m,x)}var Ye,Pu,ba,Lu,v0=Hr(()=>{rf();g0();Up();np();Ye=.001,Pu={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},metro:{file:"tex/metro.jpg",tileM:.7},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};ba=new se;Lu=class{constructor(t,e){rn(this,"renderer");rn(this,"threeScene");rn(this,"camera");rn(this,"pmrem");rn(this,"envRT");rn(this,"keyLight");rn(this,"hemiLight");rn(this,"fillLight");rn(this,"loader");rn(this,"texCache",new Map);rn(this,"roughCache",new Map);rn(this,"matCache",new Map);rn(this,"rootGroup",new Ii);rn(this,"wallGroups",new Map);rn(this,"stubGroups",new Map);rn(this,"builtFor",null);rn(this,"lastDark",null);rn(this,"lastLights",null);rn(this,"lastLevel",-1);rn(this,"onTexReady");rn(this,"drawCalls",0);this.onTexReady=e;let n=new Au({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=Rn,n.toneMapping=Po,n.toneMappingExposure=.98,n.shadowMap.enabled=!0,n.shadowMap.type=xs,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new gs;r.background=new se("#f3efe8"),this.threeScene=r,this.pmrem=new xa(n),this.envRT=this.pmrem.fromScene(new Iu,.04),r.environment=this.envRT.texture,r.environmentIntensity=.44,this.camera=new Un(40,1,.08,45),this.hemiLight=new Eo("#fbf8f2","#d8cfc2",.56),r.add(this.hemiLight),this.keyLight=new ha("#fff7eb",1.04),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.keyLight.shadow.bias=-5e-4,this.keyLight.shadow.normalBias=.015,this.keyLight.shadow.radius=2.5,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new ha("#e6eef8",.32),this.fillLight.castShadow=!1,r.add(this.fillLight),r.add(this.rootGroup),this.loader=new To}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=sf(t);if(n){let s=Pu[n],a=this.loader.load(s.file,()=>{a.needsUpdate=!0,this.onTexReady()});return a.colorSpace=Rn,a.wrapS=Li,a.wrapT=Li,a.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,a),a}let r=sh(t);if(r&&typeof document<"u"){let s=tp(t,r.base);if(s){let a=new yo(s);return a.colorSpace=Rn,a.wrapS=Li,a.wrapT=Li,a.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,a),a}}return null}getRoughTex(t){let e=Pu[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});return r.colorSpace=Fi,r.wrapS=Li,r.wrapT=Li,r.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getMaterial(t){let e=x0(t),n=this.matCache.get(e);if(n)return n;let r=t.texKey?this.getColorTex(t.texKey):null,s=t.texKey?sf(t.texKey):t.wallPlaster?"plaster":null,a=s?this.getRoughTex(s):null;if(t.emissive){let g=new Pr({color:new se(t.color),emissive:new se(t.color),emissiveIntensity:1.35,roughness:.4,metalness:0,side:ri});return this.matCache.set(e,g),g}let l=t.alpha<.95&&!t.decal&&!t.texKey&&!t.metal,c=t.metal?.24:l?.14:t.wallPlaster?.9:t.flatCoat?.84:t.gloss>0?Math.max(.14,Math.min(.75,.7-t.gloss*.5)):t.texKey?.52:.62,u=t.metal?0:l?.6:t.gloss>.3?t.gloss*.85:s==="marble"?.35:.04,p=new Mo({color:new se(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...a?{roughnessMap:a}:{},roughness:c,metalness:t.metal?.88:0,clearcoat:u,clearcoatRoughness:.16,transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?ri:ar,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-1:0,polygonOffsetUnits:t.decal?-1:0});return this.matCache.set(e,p),p}clearSceneMeshes(){(e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()})(this.rootGroup),this.wallGroups.clear(),this.stubGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=(m,x)=>{let w=m.get(x);return w||(w=new Map,m.set(x,w)),w},a=(m,x,w)=>{if(x.hitOnly||x.ao)return;let{spec:D,vColor:A}=pS(x,w);if(D.alpha<=.01)return;let P=x0(D),C=m.get(P);C||(C={pos:[],norm:[],uv:[],col:[],matSpec:D},m.set(P,C));let h=D.texKey?sf(D.texKey):null,R=h?Pu[h].tileM:D.texKey?(sh(D.texKey)?.tileW||600)*Ye:1;mS(C,x,R,A)};for(let m of t.objs){let x=!!(m.dress&&m.dress.startsWith("led:")),w=m.wi!==void 0?m.wi:m.faces.find(P=>P.tag&&P.tag.wi!==void 0)?.tag?.wi,A=(m.layer===1||m.layer===1.5)&&!m.unitId&&w!==void 0?s(n,w):e;for(let P of m.faces)a(A,P,x)}for(let m of t.trim){let x=s(n,m.wi);for(let w of m.faces)a(x,w,!1)}for(let m of t.segs){if(m.isl)continue;let x=(D,A,P)=>[m.a[0]+m.dir[0]*D+m.n[0]*A,m.a[1]+m.dir[1]*D+m.n[1]*A,P],w=s(r,m.wi);for(let D of Ip(m,x))a(w,D,!1)}let l=(m,x,w)=>{for(let D of m.values()){if(D.pos.length===0)continue;let A=new rr;A.setAttribute("position",new Cn(D.pos,3)),A.setAttribute("normal",new Cn(D.norm,3)),A.setAttribute("uv",new Cn(D.uv,2)),D.matSpec.vertexColors&&D.col.length===D.pos.length&&A.setAttribute("color",new Cn(D.col,3));let P=this.getMaterial(D.matSpec),C=new sn(A,P);C.castShadow=w&&!D.matSpec.decal&&D.matSpec.alpha>=.95&&!D.matSpec.emissive,C.receiveShadow=!D.matSpec.emissive,x.add(C)}};l(e,this.rootGroup,!0);for(let[m,x]of n){let w=new Ii;l(x,w,!1),this.wallGroups.set(m,w),this.rootGroup.add(w)}for(let[m,x]of r){let w=new Ii;w.visible=!1,l(x,w,!1),this.stubGroups.set(m,w),this.rootGroup.add(w)}let[c,u,p,g]=t.bbox,f=(c+p)*.5*Ye,y=(u+g)*.5*Ye,_=Math.max(2.5,Math.hypot(p-c,g-u)*Ye*.72);this.keyLight.position.set(f-_*.65,y-_*.85,3.6),this.keyLight.target.position.set(f,y,.9),this.keyLight.target.updateMatrixWorld();let T=this.keyLight.shadow.camera;T.left=-_,T.right=_,T.top=_,T.bottom=-_,T.near=.5,T.far=16,T.updateProjectionMatrix(),this.fillLight.position.set(f+_*.8,y+_*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,a){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,a);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);(Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1);let p=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-p)>.02){this.threeScene.background=new se(n.dark?"#1e1d1b":"#f3efe8");let T=g?1+.16*p:1;this.keyLight.intensity=1.04*T,this.hemiLight.intensity=(n.dark?.38:.62)*T,this.threeScene.environmentIntensity=(n.dark?.36:.5)*(g?1+.1*p:1);let m=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=m>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=p}let f=new Set;if(n.cutaway){for(let T of t.segs)if(!T.isl){let m=e.pos[0]-T.a[0],x=e.pos[1]-T.a[1],w=e.pos[2]-T.a[2];m*T.n[0]+x*T.n[1]+w*T.n[2]<=0&&f.add(T.wi)}}for(let[T,m]of this.wallGroups)m.visible=!f.has(T);for(let[T,m]of this.stubGroups)m.visible=f.has(T);let y=this.camera;y.position.set(e.pos[0]*Ye,e.pos[1]*Ye,e.pos[2]*Ye),y.up.set(e.u[0],e.u[1],e.u[2]),y.lookAt((e.pos[0]+e.f[0]*1e3)*Ye,(e.pos[1]+e.f[1]*1e3)*Ye,(e.pos[2]+e.f[2]*1e3)*Ye);let _=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;y.fov=_,y.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?y.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):y.clearViewOffset(),y.updateProjectionMatrix(),this.renderer.render(this.threeScene,y),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let a=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let p=u.getContext("2d");return p&&p.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),a.x>0&&a.y>0&&this.renderer.setSize(a.x,a.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function xS(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function A0(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?uh(e)==="freezer"?"Freezer":uh(e)==="fridge"?"Fridge":"Fridge freezer":Sl(e);return`Unit ${Ja(i,e.id)} \xB7 ${r} ${e.width}${n}`}function R0({on:i,color:t}){return(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function yS({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:a,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:p,onEdit:g,onCloseUnit:f,panel:y,tools:_,total:T,trade:m=!0,fill:x,finishes:w,grab:D,interior:A,faces:P,seamLabel:C,preview:h,onBlank:R,onJob:H,moveIsland:U,autoBtn:V}){let J=(0,$.useRef)(0),S=El(),W=S.kind==="dark",et=e.legs===!0,Q=e.lights===!0,Y=Yi(e),[j,Z]=(0,$.useState)([]),lt=(0,$.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,$.useRef)(e.lights===!0?1:0),Pt=(0,$.useRef)(Yi(e)||100);e.lights===!0&&(Pt.current=Yi(e)||Pt.current);let ee=(0,$.useRef)(()=>{}),ot=(0,$.useRef)({hob:[],open:[]});ot.current={hob:j,open:l||[]};let[ct,Ht]=(0,$.useState)(!1),Zt=(o,b)=>{try{let d=localStorage.getItem(o);return d===null?b:d}catch{return b}},Dt=(o,b)=>{try{localStorage.setItem(o,b)}catch{}},[bt,tn]=(0,$.useState)(()=>typeof window<"u"&&window.innerWidth>=of),[Gt,ye]=(0,$.useState)("peek"),[Ue,ge]=(0,$.useState)(!1),[en,Ge]=(0,$.useState)("colours"),[Wn,ke]=(0,$.useState)(null),[Zn,ln]=(0,$.useState)(()=>vn(Number(Zt("millcut-3d-panel-w",String(M0)))||M0,Ss,4e3)),[bn,Xn]=(0,$.useState)(()=>Zt("millcut-3d-panel","1")!=="0"),Tn=(0,$.useRef)(null),B=(0,$.useRef)(!1),pn=(0,$.useRef)(null),[ze,Fe]=(0,$.useState)({w:0,h:0}),[wt,nn]=(0,$.useState)(null),Kt=(0,$.useRef)(null),Jt=bt?bn:Gt!=="peek",I=o=>{let b=typeof o=="function"?o(Jt):o;bt?(Xn(b),Dt("millcut-3d-panel",b?"1":"0")):ye(b?"half":"peek")},[v,X]=(0,$.useState)("orbit"),[ft,ut]=(0,$.useState)(!1),[Mt,It]=(0,$.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),at=o=>{It(o);try{sessionStorage.setItem("millcut-wire",o?"1":"0")}catch{}},[rt,At]=(0,$.useState)(()=>{try{let o=localStorage.getItem("millcut-shadow-level");return o!==null&&isFinite(+o)?Math.max(0,Math.min(100,Math.round(+o))):localStorage.getItem("millcut-shadows")==="0"?0:Ds}catch{return Ds}}),zt=o=>{let b=Math.max(0,Math.min(100,Math.round(o)));At(b);try{localStorage.setItem("millcut-shadow-level",String(b))}catch{}},[N,st]=(0,$.useState)(()=>mp()),gt=(0,$.useRef)(N);gt.current=N;let St=o=>{gt.current=o,st(o),gp(o)},[xt,Lt]=(0,$.useState)(()=>Mp()),$t=(0,$.useRef)(xt);$t.current=xt,(0,$.useEffect)(()=>{let o=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let L=Ce.current,z=$t.current;d.forEach(O=>{let k=yl.find(dt=>dt.type===O);if(!k||z.figs.length>=dh)return;let it=L?vl(L,z.figs,e.ceiling):{x:0,y:0};z={on:!0,figs:[...z.figs,{id:Math.random().toString(36).slice(2,8),type:k.type,x:Math.round(it.x),y:Math.round(it.y),h:k.h}]}}),pt(z)},b=setTimeout(o,700);return window.addEventListener("millcut-people-drain",o),()=>{clearTimeout(b),window.removeEventListener("millcut-people-drain",o)}},[]);let pt=o=>{$t.current=o,Lt(o),fh(o)},he=o=>{let b=$t.current;if(o&&!b.figs.length){let d=Ce.current,L=d?vl(d,[],e.ceiling):{x:0,y:0};pt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(L.x),y:Math.round(L.y),h:_p("man").h}]})}else pt({...b,on:o})},Vt=(0,$.useRef)(rt);Vt.current=rt;let Rt=(0,$.useRef)(Mt);Rt.current=Mt&&m;let[ie,Oe]=(0,$.useState)(""),[mn,mi]=(0,$.useState)(!1),ts=(0,$.useRef)(null),Yo=bt&&!ct&&!h,ws=!!y&&Yo,[es,gi]=(0,$.useState)(!0),$e=!!y&&!Yo,Ma=o=>o<320?Math.max(120,o-90):Math.round(Math.min(Math.max(o*.34,Math.min(262,o-185,o*.519)),o*.7)),$o=o=>o<320?Math.round(Math.min(o*.7,Math.max(o-110,o*.55))):Math.round(Math.max(Ma(o),Math.min(o*.7,o-260))),gn=!!n&&!y&&v!=="walk"&&(bt||!Jt)&&!(n&&e.walls.some(o=>!!o.isl&&(o.units||[]).some(b=>b.id===n))),Jn=(0,$.useRef)(0),ai=(0,$.useRef)(1),hr=0,[Ts,Dr]=(0,$.useState)(!1),[Es,Nr]=(0,$.useState)(null),[Zo,Oi]=(0,$.useState)(""),[ns,M]=(0,$.useState)(""),[F,K]=(0,$.useState)(null),G=(0,$.useRef)(0),q=(0,$.useRef)(!1),Ct=(o,b)=>{if(!H||h)return!1;let d=cs(yi.current,o,b);if(!d||!d.unitId)return!1;let L=e.walls.flatMap(z=>z.units||[]).find(z=>z.id===d.unitId);return!L||!lp(L)?!1:(K({x:o,y:b,id:L.id}),!0)};(0,$.useLayoutEffect)(()=>{if(!F)return;let o=document.getElementById("unit-menu"),b=Ea.current;if(!o||!b)return;let d=b.clientWidth,L=b.clientHeight,z=b.getBoundingClientRect(),O=8,k=d-8,it=8,dt=L-8;b.querySelectorAll("button, [role=button], select").forEach(_t=>{if(o.contains(_t))return;let Xt=_t.getBoundingClientRect();if(Xt.width<2||Xt.height<2)return;let qt=Xt.left-z.left,le=Xt.right-z.left,tt=Xt.top-z.top,ht=Xt.bottom-z.top,Et=(qt+le)/2,Bt=(tt+ht)/2;Et>d*.62?k=Math.min(k,qt-6):Bt<L*.4?it=Math.max(it,ht+6):Bt>L*.6?dt=Math.min(dt,tt-6):Et<d*.3&&(O=Math.max(O,le+6))}),k-O<170&&(O=8,k=d-8),dt-it<110&&(it=8,dt=L-8);let mt=Math.max(150,Math.min(280,k-O));o.style.width=mt+"px",o.style.maxHeight=Math.max(100,dt-it)+"px";let yt=Math.min(o.scrollHeight,dt-it);o.style.left=Math.round(Math.max(O,Math.min(k-mt,F.x+8)))+"px",o.style.top=Math.round(Math.max(it,Math.min(dt-yt,F.y+8)))+"px"});let Wt=(o,b)=>C?C(o):`Line at ${Math.round(b)} mm`,[Tt,Nt]=(0,$.useState)(null),[Qt,ne]=(0,$.useState)(!1),[jt,Yt]=(0,$.useState)(null),de=(0,$.useRef)(null),[Se,De]=(0,$.useState)("closed"),[Ie,Ze]=(0,$.useState)(""),[Ft,cn]=(0,$.useState)(!1),xe=(0,$.useRef)(0),[Ee,un]=(0,$.useState)(null),[Kn,oi]=(0,$.useState)(!1),[kn,ve]=(0,$.useState)([]),[hn,Mn]=(0,$.useState)(!1),[Be,Ae]=(0,$.useState)(""),[kt,Jo]=(0,$.useState)({w:360,h:300}),[Sa,cf]=(0,$.useState)(0),Ko=(0,$.useRef)(0),Qo=(0,$.useRef)(0),an=typeof window<"u"&&window.innerWidth<600,Qn=!bt&&!ct&&!h&&Sa>0,jo=(o,b)=>Qn&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(b,Math.ceil(o*1.2)):b,Re=(0,$.useRef)(kt);Re.current=kt;let wa=kt.w<353?b0+50:b0,uf=Math.max(wa+100,Math.round(kt.h*(kt.h<400?.55:.3))),Nu=Math.round(kt.h*(kt.h<400?.78:.6)),tl=Gt==="peek"?wa:Gt==="half"?uf:Nu,el=!bt&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,En=el&&gn,[hf,C0]=(0,$.useState)(null),Ta=!bt&&(!!y||En||gn&&kt.w>kt.h&&kt.h<360),df=bt||Ta||Qn?0:wa,ff=bt||Ta||Qn?0:wt!==null?wt:tl,li=$e?mn?$o(kt.h):Ma(kt.h):0,pf=kt.h?li/kt.h:0,[dr,Uu]=(0,$.useState)(0);(0,$.useEffect)(()=>{let o=()=>{if(ct){Uu(0);return}let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b||!d||getComputedStyle(d).display==="none"||Wa()){Uu(0);return}let L=Math.round(b.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);Uu(z=>z===Math.max(0,L)?z:Math.max(0,L))};return o(),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),()=>{window.removeEventListener("scroll",o),window.removeEventListener("resize",o)}},[ct,$e,li,kt.h,ff]);let mf=!bt&&!Ta&&!$e&&!ct?dr:0,zn=ff+mf;(0,$.useEffect)(()=>{if(!y){mi(!1);return}if(ct)return;let o=window.setTimeout(()=>{let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b)return;let L=d&&getComputedStyle(d).display!=="none"&&!Wa()?d.getBoundingClientRect().top:window.innerHeight,z=b.getBoundingClientRect();z.bottom>L-8&&window.scrollBy({top:z.bottom-L+8,behavior:"smooth"})},80);return()=>window.clearTimeout(o)},[!!y,ct,li]);let gf=(0,$.useRef)(null),[Hn,xf]=(0,$.useState)(0),[I0,P0]=(0,$.useState)(0),Bi=!!gn&&!A&&!bt&&!h&&kt.w>=340&&kt.w>kt.h&&!$e,yf=$e?li+dr:gn&&!Bi&&!En?(Hn?Math.max(0,Hn-I0)+14:A?100:66)+zn:zn;Jn.current=Qn?-Math.round(Re.current.h*.0245):(hr-Math.max(yf,df))/2,ai.current=Qn?1.12*(Qo.current>0&&Sa>Qo.current?Sa/Qo.current:1):Math.max(.3,Math.min(1,(Re.current.h-hr-Math.max(yf,df))/Math.max(1,Re.current.h))),(0,$.useEffect)(()=>{let o=Ra.current;if(!o||!ci.current||we.current!=="orbit")return;let b=window.setTimeout(()=>{Ra.current===o&&ci.current&&vi(Ef(o.f0,o.id),400)},80);return()=>window.clearTimeout(b)},[$e,li,Bi]);let Ea=(0,$.useRef)(null),Ur=(0,$.useRef)(null),Fu=(0,$.useRef)(null),xi=(0,$.useRef)(null),Aa=(0,$.useRef)("");(0,$.useEffect)(()=>{let o=Fu.current;if(!o){Aa.current="no-glCv";return}let b=null;try{b=new Lu(o,()=>{requestAnimationFrame(()=>fr.current&&fr.current())}),xi.current=b,Aa.current="",requestAnimationFrame(()=>fr.current&&fr.current())}catch(d){Aa.current="init:"+(d?.message||String(d)),xi.current=null}return()=>{b&&b.dispose(),xi.current===b&&(xi.current=null)}},[]);let fr=(0,$.useRef)(null),Ot=(0,$.useRef)(null),qn=(0,$.useRef)(null),ci=(0,$.useRef)(null),Ra=(0,$.useRef)(null),Pe=(0,$.useRef)(null),Fr=(0,$.useRef)(Ya),Ou=(0,$.useRef)(()=>{}),yi=(0,$.useRef)([]),Ca=(0,$.useRef)(0),_i=(0,$.useRef)(0),pr=(0,$.useRef)(new Set),we=(0,$.useRef)("orbit");we.current=v;let mr=e.walls.some(o=>o.length>0),_f=D?n:null,[L0,D0]=(0,$.useState)(0),vf=(0,$.useRef)(null),gr=(0,$.useRef)({}),dn=(0,$.useRef)({}),[xr,As]=(0,$.useState)(!1),ki=e.side==="wardrobe",bf=()=>{let o=[];for(let b of oe.current.walls){let d=(b.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,k)=>O.from-k.from),L=null,z=-1e9;for(let O of d){if(!L||O.from>z+2){L=O;let k=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let it=0;it<k;it++)o.push(L.id+"#s"+it)}z=Math.max(z,O.from+O.width)}}return o},N0=()=>bf().some(o=>dn.current[o]&&dn.current[o].to===1)||!!(l&&l.length),Ia=()=>{let o=is();for(let b of bf()){let d=/#s(\d+)$/.exec(b),L=d?Number(d[1]):0;dn.current[b]={from:zi(dn.current[b],0),to:L%2===0?1:0,t0:o,ms:900}}Pa(),c&&c()},Bu=()=>{Ia();let o=[];oe.current.walls.forEach((d,L)=>(d.units||[]).forEach(z=>{z.ward&&(z.ward.role==="wardrobe"||z.ward.role==="corner")&&!z.ward.cornerPost&&!z.ward.cornerBay&&o.push({wi:L,u:z})}));let b=o.find(d=>d.u.id===n)||o[0];b&&(r(b.wi,b.u.id),gi(!0),mi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:b.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Mf=()=>{let o=is();for(let b of Object.keys(dn.current))dn.current[b]={from:zi(dn.current[b],0),to:0,t0:o,ms:900};Pa(),As(!1),u&&u()},nl=(0,$.useRef)(0),ku=(0,$.useRef)(null),is=()=>typeof performance<"u"?performance.now():Date.now(),zi=(o,b)=>{if(!o)return b;let d=(is()-o.t0)/o.ms;return d>=1?o.to:o.from+(o.to-o.from)*wp(d)},Pa=()=>{if(nl.current)return;let o=()=>{nl.current=0,D0(d=>d+1),[...Object.values(gr.current),...Object.values(dn.current)].some(d=>is()-d.t0<d.ms)&&(nl.current=requestAnimationFrame(o))};nl.current=requestAnimationFrame(o)};{let o=[...l||[]];a&&o.push("@"+a);let b=ku.current;if(b===null)ku.current=o;else if(b.join("|")!==o.join("|")){let d=is(),L=dt=>{let mt=[];for(let yt of e.walls){let _t=(yt.units||[]).find(Xt=>Xt.id===dt);if(_t)try{Ep(e,_t,_t.width,us(_t,e.ceiling).height).forEach((Xt,qt)=>mt.push(dt+"#"+qt))}catch{}}return mt},z=dt=>{let mt=new Set;for(let yt of dt)yt.startsWith("@")?L(yt.slice(1)).forEach(_t=>mt.add(_t)):mt.add(yt);return mt},O=z(b),k=z(o),it=!1;for(let dt of k)O.has(dt)||(gr.current[dt]={from:zi(gr.current[dt],0),to:1,t0:d,ms:900},it=!0);for(let dt of O)k.has(dt)||(gr.current[dt]={from:zi(gr.current[dt],1),to:0,t0:d,ms:900},it=!0);ku.current=o,it&&Pa()}}let Sf=Object.keys(gr.current).filter(o=>zi(gr.current[o],0)>.001||gr.current[o].to===1),il={};for(let o of Sf)il[o]=zi(gr.current[o],1);let wf={};for(let o of Object.keys(dn.current))wf[o]=zi(dn.current[o],0);let U0=[...new Set([...l||[],...Sf])],yr=(0,$.useMemo)(()=>mr?qa(e,{legs:et,lights:Q,inside:ft,finishes:e.finishes,dark:W,openId:a||null,openFronts:U0,openFrac:il,slideFrac:wf,seamsFor:_f,people:xt.on&&xt.figs.length?xt.figs:void 0,ledAlways:!!e.dress,hobOn:j,fillCupboards:N}):null,[e,et,Q,ft,W,mr,a,l,_f,xt,j,N,L0]),Ce=(0,$.useRef)(null);Ce.current=yr;let Or=(0,$.useRef)(!1),F0=yr?`${yr.bbox.map(Math.round).join(",")}|${e.ceiling}|${kt.w}x${kt.h}`:"",oe=(0,$.useRef)(e);oe.current=e;let Hi=(0,$.useRef)(n);Hi.current=n;let jn=(0,$.useRef)(!1),Tf=(0,$.useRef)(!1);Tf.current=!!i,(0,$.useEffect)(()=>{La.current()},[i]);let Rs=(0,$.useRef)("small"),[Cs,O0]=(0,$.useState)("small"),B0=()=>{let o=Rs.current==="small"?"big":Rs.current==="big"?"off":"small";Rs.current=o,O0(o),La.current()},Br=()=>{let o=Ur.current,b=Ce.current;if(!o||!b)return;let d=o.getContext("2d");if(!d){o.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let L=Re.current.w,z=Re.current.h,O=Ap(L,z,window.devicePixelRatio||1,jn.current);(o.width!==Math.round(L*O)||o.height!==Math.round(z*O))&&(o.width=Math.round(L*O),o.height=Math.round(z*O)),d.setTransform(O,0,0,O,0,0),o.dataset.dpr=String(O),o.dataset.renderer=Xa.engine,o.dataset.toneMapping=Xa.toneMapping,o.dataset.colorSpace=Xa.outputColorSpace,o.dataset.lighting=Xa.lighting,o.dataset.draws=String((Number(o.dataset.draws)||0)+1),Ot.current||(Us(J.current),Ot.current=Ns(b,oe.current,L,z),qn.current={...Ot.current}),Ot.current&&(o.dataset.camDist=String(Math.round(Ot.current.dist)),o.dataset.camHome=qn.current?String(Math.round(qn.current.dist)):""),window.__unitBoxOf=tt=>Ot.current?Vi(tt,Ot.current):null,window.__aim=(tt,ht,Et,Bt,te,_e)=>{let ce=b.segs.find(Ne=>Ne.wi===tt);return ce?(Ot.current={target:[ce.a[0]+ce.dir[0]*ht,ce.a[1]+ce.dir[1]*ht,Et],yaw:Math.atan2(ce.n[1],ce.n[0])+te,elev:_e,dist:Bt},setTimeout(()=>Yn(),0),!0):!1},o.dataset.fov=String(we.current==="walk"?Fr.current:40),Pe.current&&(o.dataset.walk=`${Math.round(Pe.current.pos[0])},${Math.round(Pe.current.pos[1])},${Pe.current.yaw.toFixed(3)}`),Pe.current||(Pe.current=Ml(b,oe.current));let k=we.current==="orbit"?Mr(Ot.current,L,z):bl(Pe.current,L,z,Fr.current),it=Jn.current||ai.current!==1?{...k,oy:Jn.current,focal:k.focal*ai.current}:k;{let tt=oe.current.walls.flatMap(Et=>Et.units||[])[0],ht=tt&&we.current==="orbit"&&Ot.current?Vi(tt.id,Ot.current):null;o.dataset.firstUnitPx=ht?Math.round((ht[0]+ht[2])/2)+","+Math.round((ht[1]+ht[3])/2):""}{let tt=oe.current.walls.filter(Et=>!!Et.isl).flatMap(Et=>Et.units||[])[0],ht=tt&&we.current==="orbit"&&Ot.current?Vi(tt.id,Ot.current):null;o.dataset.islUnitPx=ht?Math.round((ht[0]+ht[2])/2)+","+Math.round(ht[1]+(ht[3]-ht[1])*.12):""}{let tt=Hi.current,ht=tt&&we.current==="orbit"&&Ot.current?Vi(tt,Ot.current):null;o.dataset.unitBox=ht?ht.map(Et=>Math.round(Et)).join(","):""}o.dataset.cam=it.pos.map(tt=>Math.round(tt)).join(","),o.dataset.fast=jn.current?"1":"0";{let tt=oe.current.island;if(tt&&tt.kind==="island"&&we.current==="orbit"){let ht=tt.rot*Math.PI/180,Et=Math.cos(ht),Bt=Math.sin(ht),te=tt.length/2,_e=Za(it,[tt.x+Et*te-Bt*560,-(tt.y+Bt*te+Et*560),420]);o.dataset.islPx=_e?_e.map(ce=>Math.round(ce)).join(","):""}else o.dataset.islPx=""}o.dataset.wire=Rt.current?"1":"0";{let tt=window.__probeUnit,ht=tt&&we.current==="orbit"&&Ot.current?Vi(tt,Ot.current):null;tt&&(o.dataset.probePx=ht?Math.round((ht[0]+ht[2])/2)+","+Math.round((ht[1]+ht[3])/2):"")}{let tt=oe.current;o.dataset.dressProps=String(pp(tt).length),o.dataset.dressPend=String(fp(tt).length),o.dataset.cupboardDress=String(b.objs.reduce((ht,Et)=>ht+Et.faces.filter(Bt=>Bt.cupboardDress).length,0)),o.dataset.fillCupboards=gt.current?"1":"0"}o.dataset.ledAlpha=lt.current.toFixed(3),o.dataset.mainFade=vt.current.toFixed(3),o.dataset.hobOn=ot.current.hob.join(","),o.dataset.openFronts=ot.current.open.join(",");{let tt=window.__probeTag;if(tt){let ht=Bt=>tt.startsWith("sw:")?Bt.part==="switch"&&Bt.label===tt:tt.startsWith("hob:")?Bt.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let te=tt.split(":");return Bt.part==="front"&&Bt.unitId===te[1]&&Bt.front===Number(te[2])})():!1,Et="";for(let Bt of yi.current){if(!ht(Bt.tag)||Bt.pts.length<3)continue;let te=Bt.pts.reduce((Ne,Xe)=>Ne+Xe[0],0)/Bt.pts.length,_e=Bt.pts.reduce((Ne,Xe)=>Ne+Xe[1],0)/Bt.pts.length,ce=cs(yi.current,te,_e);if(ce&&ht(ce)){Et=Math.round(te)+","+Math.round(_e);break}}o.dataset.probeTagPx=Et}}{let tt=oe.current.walls.filter(Et=>Et.isl).flatMap(Et=>Et.units||[])[0],ht=tt&&oe.current.island&&oe.current.island.kind!=="island"&&we.current==="orbit"&&Ot.current?Vi(tt.id,Ot.current):null;o.dataset.islUnitPx=ht?Math.round((ht[0]+ht[2])/2)+","+Math.round(ht[1]+(ht[3]-ht[1])*.12):""}we.current==="orbit"&&Ot.current&&(o.dataset.target=Ot.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(Ot.current.dist)),o.dataset.shadows=String(Vt.current);{let tt=new Set(oe.current.walls.filter(Et=>Et.isl).flatMap(Et=>(Et.units||[]).map(Bt=>Bt.id))),ht=b.objs.find(Et=>Et.unitId&&tt.has(Et.unitId)&&Et.fwd&&(oe.current.walls.find(Bt=>Bt.isl==="front"),!0));o.dataset.islFwd=ht&&ht.fwd?Math.round((Math.atan2(ht.fwd[1],ht.fwd[0])*180/Math.PI+360)%360)+"":""}let dt=Ot.current&&qn.current?Ot.current.yaw-qn.current.yaw:0,mt=we.current==="orbit"&&!Hi.current&&!!Ot.current&&!!qn.current&&Ot.current.dist>qn.current.dist*.7&&Ot.current.elev<1&&Math.abs(Math.sin(dt))>.8,yt=typeof window<"u"&&window.innerWidth<600?.45:1,_t={fadeNear:mt,shadows:Vt.current/100*yt,cutaway:we.current==="orbit",nice:!1,selected:Hi.current,accent:An.draftCopper,dark:W,lights:oe.current.lights===!0||vt.current>.001,level:(oe.current.lights===!0?Yi(oe.current):Pt.current)/100*vt.current,ledAlpha:lt.current,fast:jn.current,walk:we.current==="walk",wire:Rt.current};if(!!xi.current&&!Rt.current)try{xi.current.render(b,it,_t,L,z,O),o.dataset.glActive="1",o.dataset.glDrawCalls=String(xi.current.drawCalls)}catch(tt){o.dataset.glActive="0",o.dataset.glErr="render:"+(tt?.message||String(tt))}else o.dataset.glActive="0",Aa.current&&(o.dataset.glErr=Aa.current);let qt=o.dataset.glActive==="1";qt&&jn.current?d.clearRect(0,0,L,z):yi.current=ls(d,b,it,qt?{..._t,glOverlay:!0}:_t);{let tt=Pp;o.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(ht=>ht[0])))+","+Math.round(Math.min(...tt.map(ht=>ht[1])))+","+Math.round(Math.max(...tt.map(ht=>ht[0])))+","+Math.round(Math.max(...tt.map(ht=>ht[1]))):""}o.__hits=yi.current,o.dataset.doorAnimMs=String(900),o.dataset.slideState=Object.keys(dn.current).map(tt=>tt+"="+zi(dn.current[tt],0).toFixed(2)).join(","),o.dataset.openFrac=Object.keys(il).map(tt=>tt+"="+il[tt].toFixed(2)).join(",");{let tt=Ea.current;if(tt&&tt.id==="view3d-wrap"&&!bt&&!ct&&!h&&we.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(Kt.current?Kt.current.clientHeight:0)>tt.clientWidth*1.15){let Et=o.width/Math.max(1,o.clientWidth||tt.clientWidth),Bt=1e9,te=-1e9,_e=1e9,ce=-1e9;for(let Xe of yi.current)if(!(!Xe.tag||!Xe.tag.unitId))for(let Qe of Xe.pts)Bt=Math.min(Bt,Qe[0]),te=Math.max(te,Qe[0]),_e=Math.min(_e,Qe[1]),ce=Math.max(ce,Qe[1]);let Ne=Kt.current?Kt.current.clientHeight:tt.clientHeight;if(te>Bt&&ce>_e&&Ne>0){let Xe=tt.clientWidth,Qe=Math.round(Math.max(Ne*.45,Math.min(Ne*.6,Xe*((ce-_e)/(te-Bt))*1.12)));Qo.current=Qe;let Vn=typeof window<"u"&&window.innerWidth<600?Math.max(Qe,Math.min(361,Math.round(Ne-120))):Qe;Math.abs(Vn-Ko.current)>3&&(Ko.current=Vn,cf(Vn))}}else Ko.current&&(Ko.current=0,cf(0))}if(o.__sizeLabs=[],Tf.current&&!Rt.current){let tt=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ht=Rp(b,it,oe.current.ceiling,Hi.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let Et=we.current==="walk",Bt=Rs.current==="big",te=[],_e=[];if(ht.slice().sort((ce,Ne)=>(Ne.unitId===Hi.current?1:0)-(ce.unitId===Hi.current?1:0)||Ne.pxW-ce.pxW).forEach(ce=>{let Ne=d.measureText(ce.text).width+12*tt,Xe=20*tt,Qe=ce.x,Vn=ce.y;if(!(Qe<0||Qe>it.w||Vn<0||Vn>it.h)){{let Gi=yi.current||[],Wi=null;for(let hi=Gi.length-1;hi>=0;hi--){let wn=Gi[hi].pts,os=!1;for(let Si=0,Xi=wn.length-1;Si<wn.length;Xi=Si++)wn[Si][1]>Vn!=wn[Xi][1]>Vn&&Qe<(wn[Xi][0]-wn[Si][0])*(Vn-wn[Si][1])/(wn[Xi][1]-wn[Si][1]||1e-9)+wn[Si][0]&&(os=!os);if(os){Wi=Gi[hi].tag;break}}if(Wi&&Wi.unitId&&Wi.unitId!==ce.unitId||Wi&&!Wi.unitId&&Wi.part==="wall")return}Et&&(Qe-Ne/2<200*tt&&Vn+Xe/2>it.h-120*tt||Rs.current!=="off"&&Qe-Ne/2<(Bt?165:115)*tt&&Vn-Xe/2<(Bt?135:95)*tt)||te.some(Gi=>Math.abs(Gi[0]-Qe)<Gi[2]+Ne/2+2&&Math.abs(Gi[1]-Vn)<Gi[3]+Xe/2+1)||(te.push([Qe,Vn,Ne/2,Xe/2]),_e.push(ce))}}),d.restore(),ht=_e,ht.length&&!ht.some(ce=>/ x /.test(ce.text))){let ce=ht.reduce((Ne,Xe)=>Xe.pxW>Ne.pxW?Xe:Ne);ce.full&&(ce.text=ce.full)}}ht.sort((Et,Bt)=>Et.text.length-Bt.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",o.__sizeLabs=ht.map(Et=>({x:Et.x/tt,y:Et.y/tt,unitId:Et.unitId,text:Et.text})),window.__unitBoxOf=Et=>Ot.current?Vi(Et,Ot.current):null,ht.forEach((Et,Bt)=>{let te=d.measureText(Et.text).width+12*tt,_e=20*tt,ce=Et.x-te/2,Ne=Et.y-_e/2;if(d.fillStyle=W?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=W?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(ce,Ne,te,_e,6*tt):d.rect(ce,Ne,te,_e),d.fill(),d.stroke(),d.fillStyle=W?"#fff":"#222",d.fillText(Et.text,Et.x,Et.y+1*tt),Bt===0){let Xe=d.getTransform?d.getTransform().a:1;o.dataset.sizeProbe=Math.round((ce+4*tt)*Xe)+","+Math.round(Et.y*Xe)}}),d.restore(),o.dataset.sizeLabels=String(ht.length),o.dataset.sizeText=ht.slice(0,12).map(Et=>Et.text).join("|")}else try{delete o.dataset.sizeLabels,delete o.dataset.sizeText,delete o.dataset.sizeProbe}catch{}let le=()=>{let tt=Fu.current;if(!(!tt||tt===o)){for(let ht of Object.keys(o.dataset)){let Et=o.dataset[ht];tt.dataset[ht]!==Et&&(tt.dataset[ht]=Et)}for(let ht of Object.keys(tt.dataset))ht in o.dataset||delete tt.dataset[ht]}};{let tt=Cp(b,it),ht=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*ht)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(Et=>{let Bt=d.measureText("Boiler").width+12*ht,te=20*ht;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(Et.x-Bt/2,Et.y-te/2,Bt,te),d.strokeRect(Et.x-Bt/2,Et.y-te/2,Bt,te),d.fillStyle="#1d1d1f",d.fillText("Boiler",Et.x,Et.y)}),d.restore(),o.__boilerLabs=tt.map(Et=>({x:Et.x/ht,y:Et.y/ht,unitId:Et.unitId})),o.dataset.boilerLabels=String(tt.length)}if(we.current==="walk"&&Pe.current&&!Rt.current){let tt=o.clientWidth?o.width/o.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ht=Rs.current;if(ht==="off"){d.restore?.(),le();return}let Et=ht==="small",Bt=o.clientWidth||360,te=Pe.current,_e=(Et?Math.min(100,Bt*.28):150)*tt,ce=(Et?Math.min(80,Bt*.22):120)*tt,Ne=Bt>(o.clientHeight||0)?(Bt-64)*tt-_e:10*tt,Xe=10*tt,Qe=b.bbox,Vn=(_e-16*tt)/Math.max(1,Qe[2]-Qe[0]),Gi=(ce-30*tt)/Math.max(1,Qe[3]-Qe[1]),Wi=Math.min(Vn,Gi),hi=Te=>Ne+8*tt+(Te-Qe[0])*Wi,wn=Te=>Xe+20*tt+(Te-Qe[1])*Wi;d.save(),d.fillStyle=W?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=W?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(Ne,Xe,_e,ce,8):d.rect(Ne,Xe,_e,ce),d.fill(),d.stroke(),d.fillStyle=W?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",Et||d.fillText("You are here",Ne+8*tt,Xe+4*tt),d.strokeStyle=W?"#ddd":"#444",d.lineWidth=2,d.beginPath(),b.segs.forEach(Te=>{Te.isl||(d.moveTo(hi(Te.a[0]),wn(Te.a[1])),d.lineTo(hi(Te.a[0]+Te.dir[0]*Te.len),wn(Te.a[1]+Te.dir[1]*Te.len)))}),d.stroke(),d.fillStyle=W?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",b.segs.forEach(Te=>{if(!Te.isl)return;let xl=600;d.beginPath(),d.moveTo(hi(Te.a[0]),wn(Te.a[1])),d.lineTo(hi(Te.a[0]+Te.dir[0]*Te.len),wn(Te.a[1]+Te.dir[1]*Te.len)),d.lineTo(hi(Te.a[0]+Te.dir[0]*Te.len+Te.n[0]*xl),wn(Te.a[1]+Te.dir[1]*Te.len+Te.n[1]*xl)),d.lineTo(hi(Te.a[0]+Te.n[0]*xl),wn(Te.a[1]+Te.n[1]*xl)),d.closePath(),d.fill()});let os=hi(te.pos[0]),Si=wn(te.pos[1]),Xi=Math.cos(te.yaw),Va=Math.sin(te.yaw),wi=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*wi,d.beginPath(),d.moveTo(os+Xi*15*wi,Si+Va*15*wi),d.lineTo(os-Xi*8*wi-Va*9*wi,Si-Va*8*wi+Xi*9*wi),d.lineTo(os-Xi*8*wi+Va*9*wi,Si-Va*8*wi-Xi*9*wi),d.closePath(),d.stroke(),d.fill(),d.restore()}le()},rl=(0,$.useRef)(0);(0,$.useEffect)(()=>{let o=e.dress&&e.dress.led===!0?1:0,b=e.lights===!0?1:0;if(Math.abs(lt.current-o)<.001&&Math.abs(vt.current-b)<.001)return;let d=performance.now(),L=lt.current,z=vt.current;cancelAnimationFrame(rl.current);let O=k=>{let it=Math.min(1,(k-d)/300);lt.current=L+(o-L)*it,vt.current=z+(b-z)*it,Br(),it<1&&(rl.current=requestAnimationFrame(O))};return rl.current=requestAnimationFrame(O),()=>cancelAnimationFrame(rl.current)},[e.dress&&e.dress.led,e.lights]);let Yn=()=>{Ca.current||(Ca.current=requestAnimationFrame(()=>{Ca.current=0,Br()}))};fr.current=Yn;let La=(0,$.useRef)(Yn);La.current=Yn,(0,$.useEffect)(()=>{let o=()=>La.current();return window.addEventListener("millcut-repaint",o),()=>window.removeEventListener("millcut-repaint",o)},[]),(0,$.useEffect)(()=>{let o=gf.current;if(!gn||!o){xf(0);return}let b=()=>{xf(Math.round(o.getBoundingClientRect().height));let L=document.getElementById("unit-back-btn"),z=document.getElementById("open-unit-btn");P0((L?L.getBoundingClientRect().height+4:0)+(z?z.getBoundingClientRect().height+4:0))};if(b(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(b);return d.observe(o),()=>d.disconnect()},[gn,!!A,n]),(0,$.useEffect)(()=>{let o=Ce.current;!o||Or.current||!Ot.current||_i.current||(Us(J.current),Ot.current=Ns(o,oe.current,Re.current.w,jo(Re.current.w,Re.current.h)),qn.current={...Ot.current},Yn())},[F0]),(0,$.useEffect)(()=>{Yn()},[yr,kt,v,n,W,Y,ct,Mt,rt,m,pf,hr,gn,Hn,zn,bt]),(0,$.useEffect)(()=>{let o=Ea.current;if(!o)return;let b=()=>{let L=Math.max(h?60:200,Math.round(o.clientWidth)),z=Math.max(h?60:200,Math.round(o.clientHeight));Jo(O=>O.w===L&&O.h===z?O:{w:L,h:z})};b();let d=null;return typeof ResizeObserver<"u"?(d=new ResizeObserver(b),d.observe(o)):window.addEventListener("resize",b),()=>{d?d.disconnect():window.removeEventListener("resize",b)}},[mr,ct]),(0,$.useEffect)(()=>{let o=Kt.current;if(!o)return;let b=()=>{let L=window.innerWidth>=of;if(tn(mt=>mt===L?mt:L),ct){Fe(mt=>mt.w===o.clientWidth&&mt.h===o.clientHeight?mt:{w:o.clientWidth,h:o.clientHeight});return}if(h){Fe(mt=>mt.w===o.clientWidth&&mt.h===o.clientHeight?mt:{w:o.clientWidth,h:o.clientHeight});return}let z=o.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),k=window.visualViewport&&window.visualViewport.height||window.innerHeight,it=O&&getComputedStyle(O).display!=="none"&&!Wa()?O.getBoundingClientRect().top:k,dt=Math.round(vn(Math.min(it,k)-(z-window.scrollY)-(Wa()?30:10),L?420:300,4e3));Fe(mt=>mt.w===o.clientWidth&&mt.h===dt?mt:{w:o.clientWidth,h:dt})};b(),window.addEventListener("resize",b);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(b),d.observe(o),o.parentElement&&d.observe(o.parentElement),!ct&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",b),d&&d.disconnect()}},[ct,mr,h]),(0,$.useEffect)(()=>()=>{Ca.current&&cancelAnimationFrame(Ca.current),_i.current&&cancelAnimationFrame(_i.current)},[]),(0,$.useEffect)(()=>{if(!h)return;Yn();let o=setTimeout(()=>{let b=Ea.current;!mr||!b||b.clientWidth<80||b.clientHeight<80?R&&R():Yn()},700);return()=>clearTimeout(o)},[h,mr]),(0,$.useEffect)(()=>()=>{Tt&&URL.revokeObjectURL(Tt.url)},[Tt]);let vi=(o,b=700)=>{_i.current&&cancelAnimationFrame(_i.current);let d=Ot.current?{...Ot.current,target:[...Ot.current.target]}:o,L=performance.now(),z=O=>{let k=gS(vn((O-L)/b,0,1));Ot.current={target:[qo(d.target[0],o.target[0],k),qo(d.target[1],o.target[1],k),qo(d.target[2],o.target[2],k)],yaw:xS(d.yaw,o.yaw,k),elev:qo(d.elev,o.elev,k),dist:qo(d.dist,o.dist,k)},jn.current=k<1,Br(),_i.current=k<1?requestAnimationFrame(z):0};_i.current=requestAnimationFrame(z)},k0=()=>{let o=Pe.current;if(o){let b=[Math.cos(o.pitch)*Math.cos(o.yaw),Math.cos(o.pitch)*Math.sin(o.yaw),Math.sin(o.pitch)];Ot.current={target:[o.pos[0]+b[0]*1500,o.pos[1]+b[1]*1500,o.pos[2]+b[2]*1500],yaw:Math.atan2(-b[1],-b[0]),elev:Math.asin(vn(-b[2],-1,1)),dist:1500}}X("orbit"),we.current="orbit"},Vi=(o,b)=>{let d=Ce.current;if(!d)return null;let L=d.units.get(o);if(!L)return null;let z=us(L.u,oe.current.ceiling),O=oe.current.walls[L.wi],k=d.segs.find(ht=>ht.wi===L.wi);if(!k)return null;let it=O&&Bp(O.units||[],L.u)?{...z,height:Op(oe.current.ceiling)-z.bottom}:z,{w:dt,h:mt}=Re.current,yt=Mr(b,dt,mt),_t={...yt,oy:Jn.current,focal:yt.focal*ai.current},Xt=1e9,qt=1e9,le=-1e9,tt=-1e9;for(let ht of[L.u.from,L.u.from+L.u.width])for(let Et of[0,it.depth])for(let Bt of[it.bottom,it.bottom+it.height]){let te=Za(_t,[k.a[0]+k.dir[0]*ht+k.n[0]*Et,k.a[1]+k.dir[1]*ht+k.n[1]*Et,Bt]);if(!te)return null;Xt=Math.min(Xt,te[0]),le=Math.max(le,te[0]),qt=Math.min(qt,te[1]),tt=Math.max(tt,te[1])}return[Xt,qt,le,tt]},Ef=(o,b)=>{let{w:d,h:L}=Re.current,z=Ce.current&&Ce.current.units.get(b);if(!z)return o;let O=xh(z.u.kind),k={...o,elev:O?Math.min(o.elev,.14):o.elev},it=L/2+Jn.current,dt=36,mt=L-Math.max(8,L-it-(it-dt));for(let yt=0;yt<6;yt++){let _t=Vi(b,k);if(!_t)break;let Xt=Math.max((_t[2]-_t[0])/(($e?.6:.9)*d),(_t[3]-_t[1])/Math.max(60,2*Math.min(it-dt,mt-it)*($e?2*Math.min(it-dt,mt-it)<240?.97:.86:.98)));if(!isFinite(Xt)||Xt<=0||(k={...k,dist:Math.max(600,Math.min(o.dist*($e?3:1.05),k.dist*Xt))},Math.abs(Xt-1)<.03))break}return k},vS=o=>{for(let b of oe.current.walls){let d=(b.units||[]).find(L=>L.id===o);if(d)return xh(d.kind)}return!1},Af=(0,$.useRef)(!1);(0,$.useEffect)(()=>{!n&&!ci.current&&Oe("")},[n]);let zu=o=>{let b=Ce.current;if(!b)return;let d=Np(b,o,oe.current);if(!d)return;let{w:L,h:z}=Re.current,O=!!o.unitId&&o.part!=="legs"&&o.part!=="plinth"&&Math.min(L,z)<500,k=O?Ef(d,o.unitId):d;Ra.current=O?{id:o.unitId,f0:d}:null,Nr(null),we.current==="walk"&&k0(),!ci.current&&Ot.current&&(ci.current={...Ot.current}),Dr(!0),Oe(A0(oe.current,o)),Or.current=!0,vi(k)};(0,$.useEffect)(()=>{if(!a||ci.current&&Ra.current&&Ra.current.id===a)return;let o=oe.current.walls.findIndex(d=>(d.units||[]).some(L=>L.id===a));if(o<0)return;let b=setTimeout(()=>zu({part:"unit",unitId:a,wi:o,label:"",wide:!0}),30);return()=>clearTimeout(b)},[a]);let Rf=()=>{Nr(null);let o=ci.current||qn.current;ci.current=null,Dr(!1),Oe(""),o&&vi(o),f&&f()},Hu=()=>{ci.current=null,Dr(!1),Oe(""),f&&f()},bS=()=>{let o=Ce.current;o&&we.current!=="walk"&&(ci.current||(Or.current=!0,Nr(null),Us(J.current),vi(Ns(o,oe.current,Re.current.w,jo(Re.current.w,Re.current.h)),600)))};ee.current=o=>{let b=oe.current;o==="main"?s(b.lights===!0?{lights:!1}:{lights:!0,lightLevel:Yi({lights:!0,lightLevel:b.lightLevel})||100}):o==="led"?s({dress:{...b.dress||{},led:!dp(b)}}):o==="pend"&&s({dress:{...b.dress||{},pendants:!hp(b)}})};let z0=o=>{let b=Ce.current;b&&(Or.current=!0,Nr(o),vi(Lp(b,oe.current,o,Re.current.w,Re.current.h),600))},Vu=()=>{Nr(null),ci.current=null,Dr(!1),Oe("");let o=Ce.current;if(o){if(we.current==="walk"){Pe.current=Ml(o,oe.current),Fr.current=Ya,Br();return}Us(J.current),qn.current=Ns(o,oe.current,Re.current.w,jo(Re.current.w,Re.current.h)),Or.current=!1,vi(qn.current)}},H0=()=>{let o=oe.current,b=zp(o).filter(L=>Fp(L.unit.kind)&&L.unit.kind!=="filler"),d=b.find(L=>L.unit.id===Hi.current)||b[0];if(!d){Oi("Add a base unit first, then Look under shows its legs.");return}Oi(""),zu({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Pn=(0,$.useRef)(new Map),We=(0,$.useRef)(null),Gu=(0,$.useRef)(null),bi=(0,$.useRef)(0),Wu=(0,$.useRef)({vx:0,vy:0,t:0,x:0,y:0}),rs=(0,$.useRef)(0),sl=o=>{let b=Ur.current.getBoundingClientRect();return{x:o.clientX-b.left,y:o.clientY-b.top}},Cf=o=>{let b=Ce.current;if(!b)return o;let d=1500,L=b.bbox;return[vn(o[0],L[0]-d,L[2]+d),vn(o[1],L[1]-d,L[3]+d),vn(o[2],0,oe.current.ceiling)]},al=(o,b,d,L)=>{let z=Mr({...o,target:b},Re.current.w,Re.current.h),O=o.dist/(z.focal*ai.current);return Cf([b[0]-z.r[0]*d*O+z.u[0]*L*O,b[1]-z.r[1]*d*O+z.u[1]*L*O,b[2]-z.r[2]*d*O+z.u[2]*L*O])},If=(o,b,d,L,z,O)=>{let k=Re.current.w,it=Re.current.h,dt=Mr({...o,target:b,dist:d},k,it),mt=z-k/2,yt=O-it/2-Jn.current,_t=(d-L)/(dt.focal*ai.current);return Cf([b[0]+(dt.r[0]*mt-dt.u[0]*yt)*_t,b[1]+(dt.r[1]*mt-dt.u[1]*yt)*_t,b[2]+(dt.r[2]*mt-dt.u[2]*yt)*_t])},ol=()=>{let o=Ot.current;if(!o)return null;let b=Mr(o,Re.current.w,Re.current.h);return Jn.current||ai.current<1?{...b,oy:Jn.current,focal:b.focal*ai.current}:b},Pf=(o,b)=>{Wu.current={vx:0,vy:0,t:0,x:o.x,y:o.y},We.current={x:o.x,y:o.y,t:performance.now(),moved:b,o:Ot.current?{...Ot.current}:void 0,k:Pe.current?{...Pe.current,pos:[...Pe.current.pos]}:void 0}},V0=()=>{let o=[...Pn.current.values()];if(o.length<2)return;let b=Ot.current;We.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(o[0].x-o[1].x,o[0].y-o[1].y)||1,mx:(o[0].x+o[1].x)/2,my:(o[0].y+o[1].y)/2,dist:b?b.dist:3e3,fov:Fr.current,target:b?[...b.target]:[0,0,0]}}},G0=o=>{_i.current&&(cancelAnimationFrame(_i.current),_i.current=0),bi.current&&(cancelAnimationFrame(bi.current),bi.current=0,jn.current=!1),Or.current=!0,Nr(null);try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}let b=sl(o);if(Pn.current.set(o.pointerId,b),jn.current=!0,G.current&&(clearTimeout(G.current),G.current=0),q.current=!1,Pn.current.size===1&&o.pointerType!=="mouse"&&(G.current=window.setTimeout(()=>{G.current=0;let d=We.current;d&&!d.moved&&!d.grab&&Pn.current.size===1&&Ct(b.x,b.y)&&(q.current=!0,We.current=null)},550)),Pn.current.size===1){Pf(b,!1);let d=D&&we.current==="orbit"&&Ot.current?cs(yi.current,b.x,b.y):null;if(d&&We.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let L=Ce.current,z=Mr(Ot.current,Re.current.w,Re.current.h),O=Ot.current.dist/(z.focal*ai.current),k=0;if(d.part==="shelf"||d.part==="seam")k=-O/Math.max(.35,z.u[2]);else{let dt=L.units.get(d.unitId),mt=dt?dt.seg:null,yt=mt&&Math.hypot(mt.dx,mt.dy)||1,_t=mt?(z.r[0]*mt.dx+z.r[1]*mt.dy)/yt:0;k=Math.abs(_t)<.25?0:O/_t}let it=D("start",d);it!=null&&(We.current.grab={tag:d,v0:it,k,axis:d.part==="divider"?"x":"z"},k||M("Turn the view to face the unit to move this divider"),o.preventDefault&&o.preventDefault())}if(We.current&&!We.current.grab&&U&&n&&we.current==="orbit"&&Ot.current&&!(o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey))){let L=cs(yi.current,b.x,b.y),z=Vi(n,Ot.current),O=!!L&&!L.unitId&&(L.label==="Island"||L.label==="Peninsula")&&oe.current.walls.some(k=>!!k.isl&&(k.units||[]).some(it=>it.id===n));if(L&&(L.unitId===n||O)&&U.ok(n)){let k=oe.current.walls.flatMap(_t=>_t.units||[]).find(_t=>_t.id===n),it=k&&(k.kind==="wall"||k.kind==="wfiller")?1800:450,dt=ol(),mt=null,yt=it;if(dt)for(let _t of[450,it,900,1400,1800,2e3]){let Xt=$a(dt,b.x,b.y,_t);if(Xt){mt=Xt,yt=_t;break}}We.current.mv={p0:mt||[0,0],sx:b.x,sy:b.y,on:!1,z:yt,screen:!mt}}}if(We.current&&!We.current.grab&&!We.current.mv&&$t.current.on&&we.current==="orbit"&&Ot.current&&!(o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey))){let L=cs(yi.current,b.x,b.y),z=L&&L.part==="person"&&L.unitId?$t.current.figs.find(O=>"person:"+O.id===L.unitId):null;if(z){let O=ol(),k=z.h*.5,it=O?$a(O,b.x,b.y,k):null;it&&(We.current.fig={id:z.id,p0:it,x0:z.x,y0:z.y,z:k,sx:b.x,sy:b.y,on:!1})}}o.pointerType==="mouse"&&(o.button===2||o.button===1||o.shiftKey)&&We.current&&(We.current.pan=!0)}else V0()},Lf=(0,$.useRef)(0),W0=o=>{if(!Pn.current.has(o.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-Lf.current<16)return;Lf.current=O}let b=sl(o);G.current&&We.current&&We.current.moved&&(clearTimeout(G.current),G.current=0),Pn.current.set(o.pointerId,b);let d=We.current;if(!d)return;if(Pn.current.size>=2&&d.pinch){let O=[...Pn.current.values()],k=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,it=k/d.pinch.d;if(we.current==="orbit"&&Ot.current){let dt=Ce.current,mt=Ot.current,yt=vn(d.pinch.dist/it,350,dt.radius*6+4e3),_t=If(mt,d.pinch.target,d.pinch.dist,yt,d.pinch.mx,d.pinch.my);mt.dist=yt;let Xt=(O[0].x+O[1].x)/2-d.pinch.mx,qt=(O[0].y+O[1].y)/2-d.pinch.my;mt.target=al(mt,_t,Xt,qt)}else if(Pe.current&&Ce.current){let dt=d.pinch.last??d.pinch.d;Ou.current(Pe.current,Ce.current,(k-dt)*6),d.pinch.last=k,Fr.current=Ya}Yn();return}let L=b.x-d.x,z=b.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(b.x-d.fig.sx,b.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,o.preventDefault&&o.preventDefault();let O=ol(),k=O?$a(O,b.x,b.y,d.fig.z):null,it=Ce.current;if(k&&it){let dt=Math.round(d.fig.x0+(k[0]-d.fig.p0[0])),mt=Math.round(d.fig.y0-(k[1]-d.fig.p0[1]));if(Sp(it,dt,mt,e.ceiling,150)){let yt=$t.current;$t.current={...yt,figs:yt.figs.map(_t=>_t.id===d.fig.id?{..._t,x:dt,y:mt}:_t)},Lt($t.current)}}return}if(d.mv&&U){if(!d.mv.on&&Math.hypot(b.x-d.mv.sx,b.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,o.preventDefault&&o.preventDefault();let O=ol(),k=null;if(d.mv.screen||!O){let it=Hi.current,dt=Ce.current,mt=it&&dt?dt.units.get(it):void 0,yt=mt&&dt?dt.segs.find(_t=>_t.wi===mt.wi):void 0;if(O&&yt&&mt){let _t=mt.u.from+mt.u.width/2,Xt=us(mt.u,oe.current.ceiling),qt=Xt.bottom+Xt.height/2,le=Za(O,[yt.a[0]+yt.dir[0]*_t,yt.a[1]+yt.dir[1]*_t,qt]),tt=Za(O,[yt.a[0]+yt.dir[0]*(_t+100),yt.a[1]+yt.dir[1]*(_t+100),qt]);if(le&&tt){let ht=tt[0]-le[0],Et=tt[1]-le[1],Bt=Math.hypot(ht,Et)||1,te=((b.x-d.mv.sx)*ht+(b.y-d.mv.sy)*Et)/Bt*(100/Bt);k=U.move(yt.dir[0]*te,-yt.dir[1]*te)}}}else{let it=$a(O,b.x,b.y,d.mv.z||450);it&&(k=U.move(it[0]-d.mv.p0[0],-(it[1]-d.mv.p0[1])))}k!==null&&M(k),Yn();return}if(d.grab){if(!d.moved&&Math.hypot(L,z)>4&&(d.moved=!0),!d.moved||!d.grab.k||!D)return;let O=d.grab.v0+(d.grab.axis==="z"?z:L)*d.grab.k,k=D("move",d.grab.tag,O);k!=null&&M(d.grab.tag.part==="seam"?Wt(d.grab.tag,k):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(k)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(L,z)>8&&(d.moved=!0),!!d.moved){if(jn.current=!0,d.pan&&we.current==="orbit"&&Ot.current&&d.o)Ot.current.target=al(Ot.current,d.o.target,L,z);else if(we.current==="orbit"&&Ot.current&&d.o){Ot.current.yaw=d.o.yaw-L*S0,Ot.current.elev=vn(d.o.elev+z*w0,T0,E0);let O=performance.now(),k=Wu.current;if(k.t&&O-k.t>0){let it=O-k.t;k.vx=k.vx*.5+(b.x-k.x)/it*.5,k.vy=k.vy*.5+(b.y-k.y)/it*.5}k.t=O,k.x=b.x,k.y=b.y}else Pe.current&&d.k&&(Pe.current.yaw=d.k.yaw+L*.005,Pe.current.pitch=vn(d.k.pitch+z*.004,-1.1,1.1));Yn()}},X0=(o,b)=>{vf.current=[o,b];let d=cs(yi.current,o,b);if(d&&d.part==="person")return;if(d&&d.part==="switch"){ee.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=oe.current.walls.flatMap(k=>k.units||[]).find(k=>k.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let mt of Object.keys(dn.current)){if(dn.current[mt].to!==1||mt===O.id+"#s"+d.front)continue;let yt=vf.current;if(!yt)break;let _t=(Ur.current?.__hits||[]).filter(qt=>qt.tag&&qt.tag.unitId===mt.slice(0,mt.lastIndexOf("#s"))&&qt.tag.part==="front"&&"#s"+qt.tag.front===mt.slice(mt.lastIndexOf("#s"))&&qt.pts.length>=3),Xt=qt=>{let le=!1;for(let tt=0,ht=qt.length-1;tt<qt.length;ht=tt++){let[Et,Bt]=qt[tt],[te,_e]=qt[ht];Bt>yt[1]!=_e>yt[1]&&yt[0]<(te-Et)*(yt[1]-Bt)/(_e-Bt)+Et&&(le=!le)}return le};if(_t.some(qt=>Xt(qt.pts))){dn.current[mt]={from:zi(dn.current[mt],1),to:0,t0:is(),ms:900},Pa(),r(d.wi,d.unitId);return}}let k=O.id+"#s"+d.front,it=zi(dn.current[k],0),dt=(dn.current[k]?dn.current[k].to:0)===1;dn.current[k]={from:it,to:dt?0:1,t0:is(),ms:900},Pa(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Ce.current&&Ce.current.units.get(d.unitId);O&&O.u.kind==="hob"&&Z(k=>k.includes(d.unitId)?k.filter(it=>it!==d.unitId):[...k,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&oe.current.walls[d.wi]?.isl){let O=oe.current.walls.map((k,it)=>[k,it]).filter(([k])=>!!k.isl&&(k.units||[]).length);if(O.length){let[k,it]=O.find(([,dt])=>dt===d.wi)||O[0];Af.current=!0,r(it,k.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(Hi.current&&!y&&we.current==="orbit"){Hu();return}bt||ye("peek");return}let L=d.wi!==void 0&&d.wi>=0&&!!(oe.current.walls[d.wi]&&oe.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Af.current=L,L)return;if(!d.unitId){zu(d);return}if(Or.current=!0,Oe(A0(oe.current,d)),!(typeof window<"u"&&window.innerWidth<of)){let O=d.unitId;setTimeout(()=>q0(O),420)}},q0=o=>{let b=Ot.current;if(!b||we.current!=="orbit"||_i.current)return;let d=Vi(o,b);if(!d)return;let{w:L}=Re.current,z=Re.current.h/2+Jn.current,O=40,k=2*z-12;try{let Xt=document.getElementById("unit-pop"),qt=Ur.current;if(Xt&&qt){let le=Xt.getBoundingClientRect().top-qt.getBoundingClientRect().top-8;le>O+40&&(k=Math.min(k,le))}}catch{}let it=(d[0]+d[2])/2,dt=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>L-12||d[3]<O||d[1]>k||it<.1*L||it>.9*L||d[3]>k+4||d[1]<O-4&&d[3]-d[1]<k-O))return;if(d[3]>k&&d[1]-(d[3]-k)>=O&&d[2]>=12&&d[0]<=L-12&&it>=.1*L&&it<=.9*L){vi({...b,target:al(b,b.target,0,k-d[3])},450);return}let yt=L/2-it,_t=Math.min(Math.max(z-dt,-.5*(k-O)),.5*(k-O));vi({...b,target:al(b,b.target,yt,_t)},450)},Y0=()=>{if(we.current==="walk"&&Pe.current&&Ce.current){let d=Pe.current,L=d.pos[0]+Math.cos(d.yaw)*900,z=d.pos[1]+Math.sin(d.yaw)*900;gh(Ce.current,oe.current,L,z)&&(Pe.current={...d,pos:[L,z,d.pos[2]]},Br());return}let o=Ot.current,b=qn.current;!o||!b||vi({...o,dist:o.dist<b.dist*.3?b.dist:o.dist*.5},350)},$0=(o,b)=>{bi.current&&cancelAnimationFrame(bi.current);let d=Math.max(-2.5,Math.min(2.5,o)),L=Math.max(-2.5,Math.min(2.5,b)),z=performance.now();jn.current=!0;let O=k=>{let it=Ot.current,dt=Math.min(40,k-z);if(z=k,!it||we.current!=="orbit"){bi.current=0,jn.current=!1;return}it.yaw-=d*dt*S0,it.elev=vn(it.elev+L*dt*w0,T0,E0);let mt=Math.exp(-dt/260);if(d*=mt,L*=mt,Br(),Math.hypot(d,L)<.02){bi.current=0,jn.current=!1,Yn();return}bi.current=requestAnimationFrame(O)};bi.current=requestAnimationFrame(O)},Df=o=>{if(G.current&&(clearTimeout(G.current),G.current=0),q.current){q.current=!1,Pn.current.delete(o.pointerId),We.current=null;return}if(o.pointerType==="mouse"&&o.button===2&&We.current&&!We.current.moved&&Pn.current.size===1){let k=sl(o);Pn.current.delete(o.pointerId),We.current=null,Ct(k.x,k.y);return}let b=Pn.current.size;Pn.current.delete(o.pointerId),Pn.current.size===0&&jn.current&&(jn.current=!1,Yn());let d=We.current;if(b>=2){let k=[...Pn.current.values()];k.length===1?Pf(k[0],!0):We.current=null;return}if(We.current=null,d&&d.fig&&d.fig.on){fh($t.current);return}if(d&&d.mv&&d.mv.on&&U){U.end(o.type!=="pointercancel"),setTimeout(()=>M(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&b===1&&we.current==="orbit"&&Ot.current&&o.type!=="pointercancel"){let k=Wu.current;performance.now()-k.t<90&&Math.hypot(k.vx,k.vy)>.25&&$0(k.vx,k.vy)}if(d&&d.grab&&D){D("end",d.grab.tag),setTimeout(()=>M(""),1200),!d.moved&&o.type!=="pointercancel"&&D("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||o.type==="pointercancel")return;let L=sl(o),z=performance.now(),O=Gu.current;if(O&&z-O.t<320&&Math.hypot(L.x-O.x,L.y-O.y)<30){Gu.current=null,rs.current&&(clearTimeout(rs.current),rs.current=0),Y0();return}Gu.current={x:L.x,y:L.y,t:z},rs.current&&clearTimeout(rs.current),rs.current=window.setTimeout(()=>{rs.current=0,X0(L.x,L.y)},260)};(0,$.useEffect)(()=>{let o=Ur.current;if(!o)return;let b=d=>{if(d.preventDefault(),we.current==="orbit"&&Ot.current){let L=Ot.current,z=o.getBoundingClientRect(),O=vn(L.dist*Math.exp(d.deltaY*.0012),350,4e4);L.target=If(L,L.target,L.dist,O,d.clientX-z.left,d.clientY-z.top),L.dist=O}else Pe.current&&Ce.current&&(Ou.current(Pe.current,Ce.current,-d.deltaY*2.5),Fr.current=Ya);La.current()};return o.addEventListener("wheel",b,{passive:!1}),()=>o.removeEventListener("wheel",b)},[mr]),(0,$.useEffect)(()=>{let o=Ur.current;if(!o)return;let b=d=>{d.cancelable&&d.preventDefault()};return o.addEventListener("touchmove",b,{passive:!1}),o.addEventListener("gesturestart",b,{passive:!1}),o.addEventListener("gesturechange",b,{passive:!1}),()=>{o.removeEventListener("touchmove",b),o.removeEventListener("gesturestart",b),o.removeEventListener("gesturechange",b)}},[mr]),(0,$.useEffect)(()=>()=>{bi.current&&cancelAnimationFrame(bi.current)},[]);let ll=(0,$.useRef)(0);Ou.current=(o,b,d)=>cl(o,b,d);let cl=(o,b,d)=>{let L=(O,k)=>gh(b,oe.current,O,k),z=!L(o.pos[0],o.pos[1]);for(let O of[1,.5,.25]){let k=d*O,it=[[Math.cos(o.yaw)*k,Math.sin(o.yaw)*k],[Math.cos(o.yaw)*k,0],[0,Math.sin(o.yaw)*k],...[.5,-.5,1,-1].map(dt=>[Math.cos(o.yaw+dt)*k*.8,Math.sin(o.yaw+dt)*k*.8])];for(let dt=0;dt<it.length;dt++){let[mt,yt]=it[dt];if(Math.abs(mt)+Math.abs(yt)<.01)continue;let _t=o.pos[0]+mt,Xt=o.pos[1]+yt;if(L(_t,Xt)||z&&!L(o.pos[0],o.pos[1])&&Math.hypot(mt,yt)>0){if(dt>0&&dt<=2&&d>0){let le=Math.atan2(yt,mt)-o.yaw;le=Math.atan2(Math.sin(le),Math.cos(le)),o.yaw+=le*.5}return o.pos=[_t,Xt,o.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let k=d*.6,it=Math.cos(o.yaw+O)*k,dt=Math.sin(o.yaw+O)*k;if(L(o.pos[0]+it,o.pos[1]+dt))return o.pos=[o.pos[0]+it,o.pos[1]+dt,o.pos[2]],o.yaw+=O*.5,!0}return!1},Z0=()=>{if(ll.current)return;let o=performance.now(),b=d=>{let L=Math.min(.05,(d-o)/1e3);o=d;let z=Pe.current,O=Ce.current;if(!z||!O||pr.current.size===0){ll.current=0;return}pr.current.has("left")&&(z.yaw+=1.5*L),pr.current.has("right")&&(z.yaw-=1.5*L);let k=(pr.current.has("fwd")?1:0)-(pr.current.has("back")?1:0);k&&cl(z,O,1e3*L*k),Br(),ll.current=requestAnimationFrame(b)};ll.current=requestAnimationFrame(b)},Da=(o,b)=>{if(b){let d=Pe.current;d&&Ce.current&&we.current==="walk"&&!pr.current.has(o)&&(o==="left"?d.yaw+=.2:o==="right"?d.yaw-=.2:o==="fwd"?cl(d,Ce.current,250):o==="back"&&cl(d,Ce.current,-380),Br()),pr.current.add(o),Z0()}else pr.current.delete(o)},ul=(o,b)=>{let L={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[o.key];!L||we.current!=="walk"||(o.preventDefault(),Da(L,b))},Xu=(0,$.useRef)(ul);Xu.current=ul,(0,$.useEffect)(()=>{if(v!=="walk")return;let o=L=>{let z=L.target;return!!z&&(z.tagName==="INPUT"||z.tagName==="TEXTAREA"||z.tagName==="SELECT"||z.isContentEditable||z.tagName==="CANVAS")},b=L=>{o(L)||Xu.current(L,!0)},d=L=>{o(L)||Xu.current(L,!1)};return window.addEventListener("keydown",b),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",d),pr.current.clear()}},[v]);let J0=o=>{o!==v&&(Oe(""),Dr(!1),ci.current=null,o==="walk"&&Ce.current&&!Pe.current&&(Pe.current=Ml(Ce.current,oe.current)),X(o))},MS=()=>{!yr||!Ot.current||(ne(!0),setTimeout(()=>{try{let z=document.createElement("canvas");z.width=2400,z.height=1630;let O=z.getContext("2d"),k=qa(e,{legs:et,lights:Q,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:N}),it=v==="orbit"?Mr(Ot.current,2400,1500):bl(Pe.current,2400,1500,Fr.current),dt={shadows:Vt.current/100,cutaway:v==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:Q,level:Y/100,scale:2},mt=!1;if(xi.current&&!Rt.current)try{let _t=xi.current.capture(k,it,dt,2400,1500);O.drawImage(_t,0,0,2400,1500),ls(O,k,it,{...dt,glOverlay:!0,glKeep:!0}),mt=!0,requestAnimationFrame(()=>fr.current&&fr.current())}catch{mt=!1}mt||ls(O,k,it,dt),window.__millcutPicGl=mt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let yt=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(yt,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${Fs(e.finishes,"fronts")} \xB7 Worktop: ${Fs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${Fs(e.finishes,"splashback")}`:""} \xB7 ${et?"Legs":"Plinth"}${Q?` \xB7 Lights ${Y}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=An.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),z.toBlob(_t=>{if(ne(!1),!_t){Oi("Sorry, this phone couldn't make the picture.");return}let Xt=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Nt({url:URL.createObjectURL(_t),blob:_t,name:`millcut-${Xt}.png`}),window.__millcutPic={blob:_t,name:`millcut-${Xt}.png`},Oi("")},"image/png")}catch{ne(!1),Oi("Sorry, this phone couldn't make the picture.")}},30))},Na=()=>{let o=Ur.current;if(!o||!yr||!Ot.current||Ft)return;let d=Math.max(200,o.clientWidth||kt.w),L=Math.max(150,o.clientHeight||kt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,k=Math.min(2,O/Math.max(d,L)),it=Math.round(d*k),dt=Math.round(L*k),mt=v==="orbit"?Mr({...Ot.current},it,dt):bl({...Pe.current},it,dt,Fr.current),yt={legs:et,lights:Q,inside:!1,finishes:e.finishes,dark:!1,openId:a||null,openFronts:l,fillCupboards:N},_t=++xe.current,Xt=im(e,Eh(et,Q,N));de.current={cam:mt,W:it,H:dt,opts:yt,dopts:{shadows:Vt.current/100,cutaway:v==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:Q,level:Y/100,scale:k},extra:Eh(et,Q,N)},cn(!0),Oi("");let qt=()=>{xe.current===_t&&(cn(!1),Oi("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(xe.current!==_t)return;let le;try{le=qa(e,yt)}catch{qt();return}setTimeout(()=>{if(xe.current===_t)try{let tt=document.createElement("canvas");tt.width=it,tt.height=dt;let ht=tt.getContext("2d");if(!ht){qt();return}let Et={shadows:Vt.current/100,cutaway:v==="orbit",nice:!0,render:!0,selected:null,accent:An.copperBtn,dark:!1,lights:Q,level:Y/100,scale:k},Bt=!1;if(xi.current&&!Rt.current)try{let te=xi.current.capture(le,mt,Et,it,dt);ht.drawImage(te,0,0,it,dt),ls(ht,le,mt,{...Et,glOverlay:!0,glKeep:!0}),Bt=!0,requestAnimationFrame(()=>fr.current&&fr.current())}catch{Bt=!1}Bt||ls(ht,le,mt,Et),window.__millcutPicGl=Bt,setTimeout(()=>{xe.current===_t&&tt.toBlob(te=>{if(xe.current!==_t)return;if(!te){qt();return}let _e=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Yt(ce=>(ce&&URL.revokeObjectURL(ce.url),{url:URL.createObjectURL(te),blob:te,name:`millcut-render-${_e}.png`,w:it,h:dt,hash:Xt})),cn(!1)},"image/png")},0)}catch{qt()}},20)},20))},hl=(0,$.useRef)([]);hl.current=kn;let Ua=()=>{hl.current.forEach(o=>URL.revokeObjectURL(o.url)),hl.current=[],ve([]),un(null)},K0=()=>{Ee&&(hl.current.forEach(o=>{o.url!==Ee.url&&URL.revokeObjectURL(o.url)}),ve([Ee]),Mn(!0))},Q0=o=>new Promise((b,d)=>{let L=de.current;if(!L){d(new Error("no render"));return}try{let z=o==="open"?em(e):e,O=qa(z,{...L.opts,openId:null,openFronts:[]}),k=document.createElement("canvas");k.width=L.W,k.height=L.H;let it=k.getContext("2d");if(!it){d(new Error("no canvas"));return}let dt=ls(it,O,L.cam,L.dopts)||[],mt=new Set;dt.forEach(_t=>{let Xt=_t.tag&&_t.tag.unitId;Xt&&!mt.has(Xt)&&_t.pts.some(([qt,le])=>qt>=0&&qt<=L.W&&le>=0&&le<=L.H)&&mt.add(Xt)});let yt={};(O.appFaces||[]).forEach(_t=>{mt.has(_t.unitId)&&(yt[_t.kind]=(yt[_t.kind]||0)+1)}),k.toBlob(_t=>_t?b({blob:_t,inFrame:[...mt],drawn:yt}):d(new Error("blob")),"image/png")}catch(z){d(z)}}),dl=async o=>{let b=[];for(let d of o.images)try{b.push(d.dataUri?hm(d.dataUri):await(await fetch(d.url)).blob())}catch{}return b},Nf=async o=>{if(!jt||Kn)return;Ae(""),Ze("");let b=Rl();if(!b){Ae(om);return}if(typeof navigator<"u"&&navigator.onLine===!1){Ae(lm);return}let d=de.current;if(!d||Ah(jt.hash,e,d.extra)){Ae(rm);return}let L=Se,z=wh(L).calls;if(o!==!0){let it=am(z);if(it){Ze(it);return}}oi(!0);let O=!!d.opts.lights,k=async(it,dt,mt)=>{let yt=await um(it),_t=await cm({job:e,image:yt,key:b,prompt:dt,n:mt});return _t.ok&&Cl()&&sm(1),_t};try{let it=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",dt=qt=>/png/.test(qt.type)?"png":"jpg",mt=[],yt={mode:L,prompts:[],drawn:[],named:[]},_t=async(qt,le)=>{let tt=await Q0(qt),ht=Th(e,{mode:qt,lights:O,inFrame:tt.inFrame});return yt.prompts.push(ht),yt.drawn.push(tt.drawn),yt.named.push(nm(e,qt,tt.inFrame).byKind),{cap:tt,prompt:ht,r:await k(tt.blob,ht,le)}};if(L==="closed"||L==="open"){let{r:qt}=await _t(L);if(!qt.ok){Ae(qt.msg);return}mt=(await dl(qt)).map(le=>({blob:le}))}else{let qt=L==="compare"?1:void 0,[le,tt]=await Promise.all([_t("closed",qt),_t("open",qt)]),ht=[le.r,tt.r].find(Bt=>!Bt.ok),Et=null;if(L==="compare"){let Bt=await fm(le.cap.blob,tt.cap.blob),te=Th(e,{mode:"side",lights:O,inFrame:le.cap.inFrame,inFrameOpen:tt.cap.inFrame});yt.prompts.push(te);let _e=await k(Bt,te,1);if(_e.ok){let ce=await dl(_e);ce[0]&&(Et=await pm(ce[0]))}else if(!ht){Ae(_e.msg);return}}if(ht&&!Et){Ae(ht.msg);return}if(!ht){let Bt=await dl(le.r),te=await dl(tt.r);for(let _e=0;_e<Math.min(Bt.length,te.length);_e++)mt.push({blob:await dm(Bt[_e],te[_e]),label:L==="compare"?"Two renders joined":void 0})}Et&&mt.unshift({blob:Et,label:"One render, both halves"}),ht&&Ae("Only the one-render picture came back: "+ht.msg)}window.__millcutAiLast=yt;let Xt=mt.map((qt,le)=>({url:URL.createObjectURL(qt.blob),blob:qt.blob,label:qt.label,name:`millcut-ai-render-${it}${L==="closed"?"":"-"+L}${mt.length>1?"-"+(le+1):""}.${dt(qt.blob)}`}));if(!Xt.length){Ae("Couldn't make the AI picture. Try again.");return}Ua(),Mn(!1),ve(Xt),un(Xt[0])}catch{Ae("Couldn't make the AI picture. Try again.")}finally{oi(!1)}},j0=()=>{Ua(),Mn(!1),Ae(""),Ze(""),Na()},tx=()=>{Mn(!1),Ua(),oi(!1),Ae(""),xe.current++,cn(!1),Yt(o=>(o&&URL.revokeObjectURL(o.url),null))},fl=typeof navigator<"u"?navigator:{},SS=(()=>{if(!Tt||!fl.canShare||typeof File>"u")return!1;try{return fl.canShare({files:[new File([Tt.blob],Tt.name,{type:"image/png"})]})}catch{return!1}})(),Uf=o=>{o&&Jp(o.blob,o.name,"Kitchen design")},Ff=o=>{o&&(window.__millcutExports=[...window.__millcutExports||[],{name:o.name,supplier:!1,labels:[],blob:o.blob}],bh(o.name,o.blob,o.blob&&o.blob.type||"image/png"))},[Of,Bf]=(0,$.useState)(!1),[qu,ex]=(0,$.useState)(!0),[Yu,nx]=(0,$.useState)(!1),ix=async()=>{if(!jt)return;let o=[...qu?Ih(e.finishes):[],...Yu?["Coating: "+yh(e.finishes,e.walls.flatMap(b=>b.units||[]))]:[]];try{let b=o.length?await _m(jt.blob,o):jt.blob,d=jt.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:o,blob:b}],bh(d,b,b.type||"image/png"),Bf(!1)}catch{Oi("Sorry, this phone couldn't make the supplier picture.")}},wS=()=>Uf(Tt),TS=()=>Ff(Tt),Mi=!!Ee&&!hn,rx=(()=>{let o=Ee||jt;if(Mi)return!1;if(o&&Zp())return!0;if(!o||!fl.canShare||typeof File>"u")return!1;try{return fl.canShare({files:[new File([o.blob],o.name,{type:o.blob.type||"image/png"})]})}catch{return!1}})();if((0,$.useEffect)(()=>{if(bt||Gt!=="half"){Ue&&ge(!1);return}let o=document.getElementById("three-body"),b=()=>{let L=document.getElementById("three-body"),z=!!L&&L.scrollHeight-L.clientHeight-L.scrollTop>24;ge(O=>O===z?O:z)};b();let d=setTimeout(b,300);return o&&o.addEventListener("scroll",b,{passive:!0}),()=>{clearTimeout(d),o&&o.removeEventListener("scroll",b)}}),(0,$.useEffect)(()=>{if(!jt)return;let o=()=>{let d=document.getElementById("render-overlay"),L=document.getElementById("view3d-wrap");if(!d||!L)return;let z=L.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,k=document.getElementById("tab-bar"),it=k&&getComputedStyle(k).display!=="none"?k.getBoundingClientRect():null,dt=it&&it.top>O/2?Math.min(O,it.top):O,mt=Math.max(0,-z.top),yt=Math.round(Math.min(z.bottom,dt)-Math.max(0,z.top));yt>=200&&Math.round(z.height)-yt>1?(d.style.bottom="auto",d.style.top=mt+"px",d.style.height=yt+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};o();let b=setTimeout(o,250);return window.addEventListener("resize",o),window.addEventListener("scroll",o,{passive:!0}),()=>{clearTimeout(b),window.removeEventListener("resize",o),window.removeEventListener("scroll",o)}},[jt,Ee]),!mr||!yr)return(0,E.jsx)("div",{style:{color:S.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let sx={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},Sn=44,[_r,$u]=(0,$.useState)(!1),[Zu,ax]=(0,$.useState)(70);(0,$.useEffect)(()=>{let o=document.getElementById("zoom-stack-3d"),b=o&&o.parentElement?o.parentElement.offsetWidth:0,d=o?o.offsetWidth:0,L=b&&d>b*.5?0:d;Math.abs(L-Zu)>1&&ax(L)});let Je=!bt&&!h&&kt.w>=280,Ln={width:52,height:52,borderRadius:26,border:"none",background:W?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:S.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},pl=(o,b,d)=>(0,E.jsx)("button",{type:"button","aria-label":d,style:{...Ln,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:L=>{L.preventDefault(),Da(o,!0)},onPointerUp:()=>Da(o,!1),onPointerLeave:()=>Da(o,!1),onPointerCancel:()=>Da(o,!1),children:b}),ES=e.walls.some(o=>(o.units||[]).length>0),kf={width:44,height:44,borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,color:S.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Ju=o=>s({lights:!0,lightLevel:vn(Math.round(o),0,100)}),ox=(0,E.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,E.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:kf,onClick:()=>Ju(Y%10===0?Y-10:Math.floor(Y/10)*10),children:"\u2212"}),(0,E.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:Y,"aria-label":"Light brightness","aria-valuetext":`${Y}%`,onChange:o=>Ju(+o.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:kf,onClick:()=>Ju(Math.floor(Y/10)*10+10),children:"+"})]}),Ku=typeof window<"u"&&window.innerHeight<700,ss=typeof window<"u"&&window.innerHeight<500,zf=()=>{c&&c(),Or.current=!0},Hf=(0,$.useRef)(null),[Fa,lx]=(0,$.useState)(44),Qu=(0,$.useRef)(null),[Vf,Gf]=(0,$.useState)(!1);(0,$.useEffect)(()=>{let o=Qu.current;if(!o){Gf(!1);return}let b=0,d=()=>{let O=o.scrollWidth-o.clientWidth-o.scrollLeft>2;Gf(k=>k===O?k:O)};d();let L=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)};o.addEventListener("scroll",L,{passive:!0});let z=typeof ResizeObserver<"u"?new ResizeObserver(L):null;if(z){z.observe(o);for(let O of Array.from(o.children))z.observe(O)}return window.addEventListener("resize",L),()=>{cancelAnimationFrame(b),o.removeEventListener("scroll",L),z&&z.disconnect(),window.removeEventListener("resize",L)}}),(0,$.useEffect)(()=>{if(!xn)return;let o=Hf.current;if(!o)return;let b=0,d=()=>{let z=Math.round(o.getBoundingClientRect().height);z>0&&lx(O=>Math.abs(O-z)>1?z:O)};d();let L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)}):null;return L&&L.observe(o),window.addEventListener("resize",d),()=>{cancelAnimationFrame(b),L&&L.disconnect(),window.removeEventListener("resize",d)}});let on={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:S.font.family},Wf=e.walls.flatMap((o,b)=>(o.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:b}))).map((o,b)=>({...o,n:b+1})),ju=(o,b)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(L=>L.id===o?{...L,...b}:L)}))}),Xf=(o,b)=>s({finishes:{...e.finishes||$i,[o]:b}}),[th,qf]=(0,$.useState)(0);(0,$.useEffect)(()=>{if(bt){qf(0);return}let o=()=>{let O=document.getElementById("zoom-extra-3d"),k=O&&O.parentElement;if(!k)return;let it=k.getBoundingClientRect().top,dt=0;for(let yt of["tab-tip","top-bar"]){let _t=document.getElementById(yt);if(!_t)continue;let Xt=_t.getBoundingClientRect();Xt.height>0&&Xt.bottom>it&&Xt.top<it+120&&(dt=Math.max(dt,Xt.bottom))}let mt=Math.max(0,Math.round(dt-it));qf(yt=>Math.abs(yt-mt)>1?mt:yt)};o();let b=setTimeout(o,400);window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o);let d=0,L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(o)}):null,z=document.getElementById("tab-tip");return L&&z&&L.observe(z),()=>{cancelAnimationFrame(d),clearTimeout(b),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),L&&L.disconnect()}});let as={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:S.fill.secondary,color:S.text.primary,fontSize:16,fontWeight:600,fontFamily:S.font.family,cursor:"pointer"},Ke=o=>({...as,display:"inline-flex",alignItems:"center",gap:6,border:o?`2px solid ${S.text.accent}`:"2px solid transparent",background:o?S.fill.accentSubtle:S.fill.secondary}),vr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},eh=bt&&!h&&v==="orbit",cx=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),xn=eh&&(kt.h>=480||cx),br=xn&&kt.w>0&&kt.w<760&&kt.h<480,kr=!bt&&!h&&!ct&&Je&&typeof window<"u"&&window.innerHeight>=window.innerWidth;J.current=xn&&!br?10+Fa+12:0,Dp(xn?br?56:62:0),br&&!ki&&(Jn.current=14),(0,$.useEffect)(()=>{let o=Ot.current,b=qn.current;if(!o||!b||o.dist!==b.dist||o.yaw!==b.yaw||o.elev!==b.elev)return;let d=Ce.current;if(!d)return;Us(J.current);let L=Ns(d,oe.current,Re.current.w,jo(Re.current.w,Re.current.h));Ot.current=L,qn.current={...L},Yn()},[xn,Fa]);let Oa=(o,b,d)=>{let L=bt?Wn===o:en===o||o==="lights"&&en==="view";return(0,E.jsxs)("div",{id:`ctl-group-${o}`,role:"group","aria-label":b,"data-active":L?"1":"0",style:{display:bt||L?"block":"none",marginTop:!bt&&o==="lights"?12:void 0,borderBottom:bt?`1px solid ${S.border.weak}`:void 0,paddingBottom:bt?4:void 0},children:[bt?(0,E.jsxs)("button",{type:"button",id:`ctl-menu-${o}`,className:"ctl-menu-heading","aria-expanded":L,onClick:()=>ke(z=>z===o?null:o),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:S.text.primary,fontSize:15.5,fontWeight:700,fontFamily:S.font.family,textAlign:"left"},children:[(0,E.jsx)("span",{children:b}),(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:S.text.secondary},children:L?"\u25BE":"\u25B8"})]}):o==="lights"?(0,E.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:S.text.primary},children:b}):null,!bt||L?(0,E.jsx)("div",{style:bt?{padding:"4px 2px 10px"}:void 0,children:d}):null]},o)},Yf=(0,E.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:bt?2:0},children:[Oa("colours","Colours",(0,E.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Gp.filter(({key:o})=>e.side!=="wardrobe"||o!=="worktop"&&o!=="splashback").map(({key:o,label:b})=>[o==="floor"?(0,E.jsx)($p,{finishes:e.finishes,onPick:d=>Xf(o,d)},o):(0,E.jsx)(xm,{surface:o,label:b,finishes:e.finishes,wrap:!0,onPick:d=>Xf(o,d)},o),o==="fronts"||o==="ends"?(0,E.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:o==="fronts"?"Front coating":"End panel coating"}),(0,E.jsx)("select",{id:o==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":o==="fronts"?"Front coating":"End panel coating",value:Vp(e.finishes,o==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||$i,[o==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Hp.map(d=>(0,E.jsx)("option",{value:d.id,children:d.label},d.id))})]},o+"-coat"):null,o==="worktop"?(0,E.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),Xp.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":_h(e)===d,onClick:()=>s({wtBoard:d}),style:Ke(_h(e)===d),children:[d," mm"]},d))]},"wt-board"):null,o==="worktop"?(0,E.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),ip.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":oh(e)===d,onClick:()=>s({wtT:d}),style:Ke(oh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,o==="worktop"?(0,E.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,E.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:Ke((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Wf.length?(0,E.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,E.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),Wf.map(({o,wi:b,n:d})=>{let L=xp(o);return(0,E.jsxs)("div",{"data-door":o.id,"data-door-col":L.col,"data-grain":L.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,E.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",Ga(b),": ",(hh.find(z=>z.v===L.col)||{label:"Your colour"}).label]}),(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Tl(hh,z=>z.label).map(z=>(0,E.jsx)("button",{type:"button","data-leaf-pick":z.v,"aria-pressed":L.col===z.v,"aria-label":z.label+" door",title:z.label,onClick:()=>ju(o.id,{leafCol:z.v}),style:{width:44,height:44,borderRadius:10,background:z.hex,cursor:"pointer",border:L.col===z.v?"3px solid "+S.text.accent:"1px solid "+S.border.strong,padding:0}},z.v)),(0,E.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,E.jsx)("input",{id:"door-hex-"+o.id,type:"color","aria-label":"Your own door colour",value:L.hex,onChange:z=>ju(o.id,{leafCol:z.target.value}),style:{width:44,height:44,padding:2}})]}),(0,E.jsx)("button",{type:"button","data-grain-btn":o.id,"aria-pressed":L.grain,onClick:()=>ju(o.id,{grain:L.grain?void 0:!0}),style:Ke(L.grain),children:"Wood grain"})]})]},o.id)})]}):null]})),Oa("view","View",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,E.jsx)(vh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:v,onChange:o=>J0(o)}),(0,E.jsx)(Bs,{label:"Reset view",onClick:Vu}),(0,E.jsx)(ks,{label:"Show inside",value:ft,onChange:ut}),ki?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Bs,{label:"Open wardrobe",onClick:Ia}),(0,E.jsx)(Bs,{label:"Close wardrobe",onClick:Mf}),(0,E.jsx)(ks,{id:"ward-elev-toggle",label:"Inside elevation",value:xr,onChange:As})]}):null,(0,E.jsx)(ks,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:N,onChange:St,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,E.jsx)(ks,{label:"Show sizes",value:!!i,onChange:o=>t(o)}):null,(0,E.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600,color:S.text.primary},children:"Base"}),(0,E.jsx)(vh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:et?"legs":"plinth",onChange:o=>s({legs:o==="legs"})}),(0,E.jsx)("span",{style:{fontSize:13,color:S.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),et?(0,E.jsx)(Bs,{label:"Look under",onClick:H0}):null,(0,E.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,E.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,E.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:S.text.primary,strokeWidth:"1.6"}),(0,E.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:S.text.secondary,opacity:".5"})]}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,color:S.text.primary},children:"Shadows"}),(0,E.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":rt===0,onClick:()=>zt(0),style:Ke(rt===0),children:"Off"}),(0,E.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":rt===Ds,onClick:()=>zt(Ds),style:Ke(rt===Ds),children:"Soft"}),(0,E.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:rt,"aria-label":"Shadow strength","aria-valuetext":rt+"%",onChange:o=>zt(+o.target.value),style:{width:110,height:44,accentColor:An.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:S.text.secondary,minWidth:36},children:[rt,"%"]})]}),m?(0,E.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":Mt,title:"Wireframe: show edges only",onClick:()=>at(!Mt),style:Ke(Mt),children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:S.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),Oa("people","People",(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,E.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,E.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,E.jsx)(ks,{label:"People for scale",value:xt.on,onChange:o=>he(o)})}),(0,E.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:S.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:yl.map(o=>{let b=xt.figs.filter(d=>d.type===o.type).length;return(0,E.jsxs)("button",{type:"button",id:"people-add-"+o.type,"data-count":b,"aria-label":"Add a "+o.label.toLowerCase()+" ("+b+" now)",disabled:xt.figs.length>=dh,style:{...as,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Ce.current,L=d?vl(d,xt.figs,e.ceiling):{x:0,y:0},z={id:Math.random().toString(36).slice(2,8),type:o.type,x:Math.round(L.x),y:Math.round(L.y),h:o.h};pt({on:!0,figs:[...xt.figs,z]})},children:["+ ",o.label,b?(0,E.jsxs)("span",{style:{fontWeight:700,color:S.text.accent},children:[" \xB7 ",b]}):null]},o.type)})}),xt.figs.length?(0,E.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:xt.figs.map(o=>(0,E.jsxs)("div",{"data-fig":o.id,"data-type":o.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:_l(o,xt.figs)}),(0,E.jsx)("input",{id:"people-h-"+o.id,type:"text",inputMode:"numeric","aria-label":_l(o,xt.figs)+" height in mm",defaultValue:String(o.h),onFocus:b=>b.target.select(),onBlur:b=>{let d=Math.round(Number(b.target.value));isFinite(d)&&d>=vp&&d<=bp?pt({...xt,figs:xt.figs.map(L=>L.id===o.id?{...L,h:d}:L)}):b.target.value=String(o.h)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,boxSizing:"border-box"}},o.id+"-"+o.h),(0,E.jsx)("span",{style:{fontSize:13,color:S.text.secondary},children:"mm"}),(0,E.jsx)("button",{type:"button",id:"people-del-"+o.id,"aria-label":"Delete "+_l(o,xt.figs),style:as,onClick:()=>{let b=xt.figs.filter(d=>d.id!==o.id);pt({...xt,figs:b,on:b.length?xt.on:!1})},children:"Delete"})]},o.id))}):null,(0,E.jsxs)("details",{id:"people-src",children:[(0,E.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:S.text.secondary},children:"Where the starting sizes come from"}),(0,E.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:S.text.secondary},children:yl.map(o=>(0,E.jsxs)("li",{children:[o.label," ",o.h," mm: ",o.src]},o.type))})]})]})]})})),Oa("lights","Lights",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[eh?null:(0,E.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":Q,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(Q?{lights:!1}:{lights:!0,lightLevel:Yi({lights:!0,lightLevel:e.lightLevel})||100}),style:Ke(Q),children:[(0,E.jsx)(R0,{on:Q,color:S.text.primary})," ",Q?`Under-cabinet lights: On \xB7 ${Y}%`:"Under-cabinet lights: Off"]}),ox,(0,E.jsxs)("div",{style:{width:"100%"},children:[(0,E.jsx)(Al,{id:"lp-main",label:"Room lights",on:Q,onChange:()=>ee.current("main")}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)(Kp,{dress:e.dress,hasIsland:up(e),onChange:o=>s({dress:o})}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+S.border.default,background:"transparent",color:S.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),Oa("picture","Picture",(0,E.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[eh?(0,E.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,E.jsx)(Bs,{id:"make-picture-btn",label:Ft?"Making picture\u2026":"Make picture",variant:"primary",disabled:Ft,onClick:Na}),(0,E.jsxs)("div",{style:{fontSize:14,color:S.text.secondary},children:["Draws this view as a finished picture you can save or share",m?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),ux=(0,E.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":Jt,"aria-controls":"three-ctl",onClick:()=>I(!Jt),style:{...Ke(Jt),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:S.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),Jt?"Hide controls":"Controls"]}),hx=o=>{let b=performance.now();Tn.current={y:o.clientY,h:tl,cur:tl,vy:0,lastY:o.clientY,lastT:b,moved:!1,from:Gt}},dx=o=>{let b=Tn.current;if(!b)return;let d=o.clientY-b.y;if(!b.moved){if(Math.abs(d)<8)return;b.moved=!0;try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}}let L=performance.now();b.vy=(o.clientY-b.lastY)/Math.max(1,L-b.lastT),b.lastY=o.clientY,b.lastT=L,b.cur=vn(b.h-d,wa,Nu),nn(b.cur)},$f=(o,b)=>{let d=Tn.current;if(Tn.current=null,!d||!d.moved)return;B.current=!0,setTimeout(()=>{B.current=!1},0);let L;!b&&d.vy>.5?L="peek":!b&&d.vy<-.5?L=d.from==="peek"?"half":"full":L=[["peek",wa],["half",uf],["full",Nu]].reduce((O,k)=>Math.abs(k[1]-d.cur)<Math.abs(O[1]-d.cur)?k:O)[0],ye(L),nn(null)},fx=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],ml=o=>o==="lights"||o==="picture",Ba=an&&(Gt!=="peek"||!!y),Is=!bt&&!h?(0,E.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Jt||Ba?"1":"0","data-snap":Gt,"data-phone-sheet":Ba?"1":"0",style:an&&(Ba||!Qn)?{position:"fixed",inset:0,display:Ba?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:S.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:S.font.family,color:S.text.primary}:Qn?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Ta?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:S.bg.base,borderRadius:16,border:"1px solid "+S.border.default,overscrollBehavior:"contain",fontFamily:S.font.family,color:S.text.primary}:{position:"absolute",left:0,right:0,bottom:mf,height:wt!==null?wt:tl,display:Ta?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:S.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:wt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:S.font.family,color:S.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",onPointerDown:hx,onPointerMove:dx,onPointerUp:o=>$f(o),onPointerCancel:o=>$f(o,!0),style:{flex:"0 0 auto",touchAction:"none",userSelect:"none",WebkitUserSelect:"none"},children:[(0,E.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":Jt,"aria-controls":"three-body","aria-label":Jt?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{B.current||ye(Gt==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,E.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:S.border.strong}})}),(0,E.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:kt.w<353||an?"wrap":void 0},children:[fx.map(([o,b])=>(0,E.jsx)("button",{type:"button",id:`ctl-chip-${o}`,hidden:ml(o),"aria-hidden":ml(o)?"true":void 0,tabIndex:ml(o)?-1:void 0,"aria-pressed":Gt!=="peek"&&en===o,onClick:()=>{B.current||(Ge(o),Gt==="peek"&&ye("half"))},style:{...Ke(Gt!=="peek"&&en===o),...ml(o)?{display:"none"}:{},flex:kt.w<353||an?"1 1 22%":"1 1 0",minWidth:an?64:kt.w<353?44:0,minHeight:44,justifyContent:"center",padding:an?"0 8px":"0 2px",fontSize:kt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+S.border.default},children:b},o)),(0,E.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{B.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...Ke(!1),flex:kt.w<353||an?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:kt.w<420?13:15,border:"1px solid "+S.border.default},children:"+ Add"}),Gt!=="peek"||an?(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{B.current||ye("peek")},style:{...Ke(!1),flex:an?"1 1 100%":"0 0 44px",minWidth:44,minHeight:an?56:44,justifyContent:"center",padding:0,fontSize:an?18:20,fontWeight:700},children:an?"Done":"\xD7"}):null]})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:Gt==="half"&&Ue&&wt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:Gt==="peek"&&wt===null&&!Qn?"none":"block"},children:Yf}),Gt==="half"&&Ue&&wt===null?(0,E.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+S.border.default,background:S.bg.base},children:(0,E.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{B.current||ye("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+S.border.default,background:S.fill.secondary,color:S.text.primary,fontFamily:S.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,ka=Math.max(Ss,Math.floor((ze.w||1200)*.5)),zr=vn(Zn,Ss,ka),Ps=o=>{let b=Math.round(vn(o,Ss,ka));ln(b),Dt("millcut-3d-panel-w",String(b))},px=o=>{let b=o.shiftKey?80:20;o.key==="ArrowLeft"||o.key==="ArrowUp"?(o.preventDefault(),Ps(zr+b)):o.key==="ArrowRight"||o.key==="ArrowDown"?(o.preventDefault(),Ps(zr-b)):o.key==="Home"?(o.preventDefault(),Ps(Ss)):o.key==="End"?(o.preventDefault(),Ps(ka)):(o.key==="Enter"||o.key===" "||o.key==="Escape")&&(o.preventDefault(),I(!1))},mx=bt&&!h?(0,E.jsxs)(E.Fragment,{children:[bn?(0,E.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Ss,"aria-valuemax":ka,"aria-valuenow":Math.round(zr),onKeyDown:px,onPointerDown:o=>{pn.current={x:o.clientX,w:zr,cur:zr};try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerMove:o=>{let b=pn.current;b&&(b.cur=vn(b.w-(o.clientX-b.x),Ss,ka),ln(b.cur))},onPointerUp:()=>{let o=pn.current;pn.current=null,o&&Ps(o.cur)},onPointerCancel:()=>{let o=pn.current;pn.current=null,o&&Ps(o.cur)},onDoubleClick:()=>I(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:S.border.strong}})]}):(0,E.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>I(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:16,fontWeight:700,fontFamily:S.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,E.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":bn?"1":"0","data-width":Math.round(zr),style:{display:bn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(zr)}px`,width:Math.round(zr),minWidth:0,boxSizing:"border-box",background:S.bg.base,border:`1px solid ${S.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:S.font.family,color:S.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${S.border.default}`},children:[(0,E.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,E.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([o,b])=>(0,E.jsx)("button",{type:"button",id:"jump-"+o,onClick:()=>{o==="people"&&!$t.current.on&&he(!0),ke(o);let d=document.getElementById("ctl-group-"+o);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...as,minHeight:44,padding:"0 8px",fontSize:14},children:b},o))}),(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>I(!1),style:{...as,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Yf})]})]}):null,ui=ws&&n&&yr?yr.units.get(n):null,gx=o=>{gi(!0),window.setTimeout(()=>{let b=document.getElementById("unit-panel-3d");if(!b)return;let d=[...b.querySelectorAll("label")].find(it=>o.test((it.textContent||"").trim())&&it.querySelector("input, select, button")),L=d?d.querySelector("input, select, button"):null,z=L||[...b.querySelectorAll("div, span")].find(it=>it.children.length===0&&o.test((it.textContent||"").trim()));if(!z)return;if(z.scrollIntoView({block:"center",behavior:"smooth"}),L)try{L.focus({preventScroll:!0}),L.select&&L.select()}catch{}let O=L&&L.closest("label")||z,k=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+S.text.accent,window.setTimeout(()=>{O.style.boxShadow=k},1200)},60)},Ls=(o,b,d,L)=>(0,E.jsxs)("button",{type:"button",id:"side-chip-"+o,onClick:()=>gx(L),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+S.border.default,background:S.fill.secondary,color:S.text.primary,fontFamily:S.font.family,cursor:"pointer",textAlign:"left"},children:[(0,E.jsx)("span",{style:{fontSize:12,color:S.text.secondary,lineHeight:"14px"},children:b}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},o),xx=ws?(0,E.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":es?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+vn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:vn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:S.bg.base,border:"1px solid "+S.border.default,borderRadius:14,overflow:"hidden",fontFamily:S.font.family,color:S.text.primary,animation:"side-in .18s ease-out"},children:[(0,E.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+S.border.default},children:[(0,E.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:ui?"Unit "+Ja(e,ui.u.id)+" \xB7 "+Sl(ui.u):"Unit"}),(0,E.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":es,onClick:()=>gi(!es),style:{...as,fontSize:14},children:es?"Fewer options":"All options"}),(0,E.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>Hu(),style:{...as,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),ui?(()=>{let o=us(ui.u,e.ceiling),b=(ui.u.fittings||[]).length+kp(ui.u,e.ceiling);return(0,E.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+S.border.default},children:[Ls("width","Width",Math.round(ui.u.width)+" mm",/^Width/),Ls("height","Height",Math.round(o.height)+" mm",/^Height/),Ls("depth","Depth",Math.round(o.depth)+" mm",/^Depth/),lh(ui.u.kind)&&!ch(ui.u)?null:(0,E.jsxs)(E.Fragment,{children:[Ls("style","Door style",ap(rp(e,ui.u)),/Door style|Doors and drawers/),Ls("handle","Handle",op(sp(e,ui.u)),/Handle|Doors and drawers/)]}),Ls("extras","Extras",b?b+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,E.jsx)("div",{id:"unit-panel-3d",children:y})})]}):null,za=!!(U&&n&&!ns&&v==="orbit"&&U.ok(n)),Ha=bt&&!h&&v==="orbit",nh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,ih={width:nh,height:nh,minWidth:nh,opacity:.9},Zf=(0,E.jsxs)("div",{id:"zoom-extra-3d","data-cover":th,style:kr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+th,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,E.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":Q?"Turn lights off":"Turn lights on",title:Q?"Turn lights off":"Turn lights on","aria-pressed":Q,onClick:()=>s(Q?{lights:!1}:{lights:!0,lightLevel:Yi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ln,width:"auto",minWidth:Sn,height:Sn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:Q?S.fill.primary:S.bg.base,color:Q?S.text.onPrimary:S.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,E.jsx)("span",{children:Q?"Turn lights off":"Turn lights on"})]}),(0,E.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:Ft,onClick:Na,style:{...Ln,width:"auto",minWidth:Sn,height:Sn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[Ft?"\u2026":"\u{1F4F7}",(0,E.jsx)("span",{children:"Picture"})]})]}),Jf=(0,E.jsxs)("div",{id:"zoom-stack-3d","data-slim":Je?"1":"0","data-edge":Ha?"1":void 0,style:kr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:Ha?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Je?6:10,bottom:(Je?6:10)+($e?li+(ct?0:dr):gn&&!Bi&&!En?(Hn?Hn+14:66)+zn:zn),display:"flex",flexDirection:Je&&!h?"column":h||Je||!bt?"row":"column",flexWrap:Je&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Je&&!h?Math.max(96,kt.h-58-((Je?6:10)+($e?li+(ct?0:dr):gn&&!Bi&&!En?(Hn?Hn+14:66)+zn:zn))):void 0,gap:Je||!bt?3:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:Ha?{...Ln,...ih,fontSize:19}:Je?{...Ln,width:Sn,height:Sn,fontSize:Sn<44?16:19,opacity:.9}:Ln,onClick:()=>{let o=Ot.current;o&&vi({...o,dist:Math.max(350,o.dist/1.4)},250)},children:"+"}),(0,E.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:Ha?{...Ln,...ih,fontSize:19}:Je?{...Ln,width:Sn,height:Sn,fontSize:Sn<44?16:19,opacity:.9}:Ln,onClick:()=>{let o=Ot.current;o&&vi({...o,dist:Math.min(4e4,o.dist*1.4)},250)},children:"\u2212"}),(0,E.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:Ha?{...Ln,...ih,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Je?{...Ln,width:Sn,height:Sn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Ln,fontSize:13,fontWeight:700},onClick:Vu,children:"Reset"}),!bt&&!h&&(n||F)?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":Q?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":Q,onClick:()=>s(Q?{lights:!1}:{lights:!0,lightLevel:Yi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ln,width:Sn,height:Sn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:Q?S.fill.primary:S.bg.base,color:Q?S.text.onPrimary:S.text.primary},children:"\u{1F4A1}"}),(0,E.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:Ft,onClick:Na,style:{...Ln,width:Sn,height:Sn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:Ft?"\u2026":"\u{1F4F7}"})]}):null]}),Kf=v==="orbit"&&!h&&!(F&&!bt)?(0,E.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:kr?{display:$e&&kt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:xn?{position:"absolute",left:10,bottom:10+(gn&&!En?Hn?Hn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Je?{position:"absolute",left:6,bottom:6+($e?li+(ct?0:dr):gn&&!Bi&&!En?(Hn?Hn+14:66)+zn:zn),display:$e&&kt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+($e?li+(ct?0:dr):gn&&!Bi&&!En?(Hn?Hn+14:66)+zn:zn)+56,display:$e&&kt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",br?(0,E.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":_r,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>$u(o=>!o),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:_r?S.fill.primary:S.bg.base,color:_r?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:["Views ",_r?"\u25B4":"\u25BE"]}):null,Je&&!h?(0,E.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":_r,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>$u(o=>!o),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:_r?S.fill.primary:S.bg.base,color:_r?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer",order:2},children:["Views ",_r?"\u25B4":"\u25BE"]}):null,!Je&&!br||h||_r?(0,E.jsx)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([o,b])=>(0,E.jsx)("button",{type:"button",id:`view-${o}`,"aria-pressed":Es===o,onClick:d=>{z0(o),$u(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${b.toLowerCase()}`,style:{minWidth:Sn,height:Sn,padding:Je?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Je?.95:1,background:Es===o?S.fill.primary:S.bg.base,color:Es===o?S.text.onPrimary:S.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:b},o))}):null]}):null,Qf=(0,E.jsxs)("div",{id:"unit-pop",ref:gf,"data-docked":En?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Zu+16),bottom:10+zn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:S.bg.base,border:`1px solid ${S.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:S.font.family,...En?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Bi?{left:"auto",right:Math.max(56,Zu+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[En&&(ie||za)?(0,E.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[ie?(0,E.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:S.fill.secondary,fontSize:14,fontWeight:600,color:S.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:ie}):null,za?(0,E.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:S.fill.primary,color:S.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,E.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!bt||kt.h<500?(0,E.jsx)("button",{type:"button",id:"unit-back-btn",onClick:()=>Rf(),style:{...on,flex:"1 1 45%",minHeight:48,fontSize:15,fontWeight:700,whiteSpace:"normal",lineHeight:"18px"},children:"\u2190 Back to whole kitchen"}):null,p&&n?(0,E.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>p(n),style:{...on,flex:"1 1 45%",minHeight:48,fontSize:15,fontWeight:700,whiteSpace:"normal",lineHeight:"18px"},children:"Open this unit"}):null,ki?(0,E.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...on,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ia,children:"Open wardrobe"}):null,ki?(0,E.jsx)("button",{type:"button",id:"change-inside-btn",style:{...on,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Bu,children:"Change the inside"}):null,(0,E.jsx)("button",{type:"button",id:"open-all-btn",style:{...on,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:zf,children:"Open all"}),(0,E.jsx)("button",{type:"button",id:"close-all-btn",style:{...on,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,E.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...on,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{mi(!1),g&&g()},children:"Edit"}),(0,E.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...on,position:Bi||En?En?"absolute":"static":"absolute",top:4,right:4,width:Bi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>Hu(),children:"\xD7"}),A?(0,E.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:A}):null]}),yx=(0,E.jsxs)("div",{ref:Ea,id:ct?"view3d-wrap-full":"view3d-wrap","data-port-h":Qn?Sa:void 0,style:Qn?{position:"relative",flex:"0 0 auto",height:Sa,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:0,width:"100%",overflow:"hidden"},children:[(0,E.jsx)("canvas",{ref:Fu,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:kt.w,height:kt.h,borderRadius:ct?0:12,pointerEvents:"none"}}),(0,E.jsx)("canvas",{"data-open":new Set((l||[]).map(o=>o.slice(0,o.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:Ur,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:kt.w,height:kt.h,borderRadius:ct?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:G0,onPointerMove:W0,onPointerUp:Df,onPointerCancel:Df,onKeyDown:o=>ul(o,!0),onKeyUp:o=>ul(o,!1),onContextMenu:o=>o.preventDefault()}),(0,E.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),F?(()=>{let o=e.walls.flatMap(yt=>yt.units||[]).find(yt=>yt.id===F.id);if(!o)return null;let b=lh(o.kind)&&!ch(o),d=Math.max(160,Math.min(280,kt.w-16)),L=Math.max(8,Math.min(kt.w-d-8,F.x+8)),z=Math.max(120,kt.h-16),O=Math.max(8,Math.min(kt.h-8-Math.min(z,b?220:400),F.y+8)),k=Math.max(100,kt.h-O-8),it=(yt,_t)=>{let Xt=0,qt=[];H(tt=>{let ht=cp(tt,F.id,yt,_t);return Xt=ht.n,qt=ht.kept,ht.job});let le=()=>qt.length?" Kept its own "+(yt==="handle"?"handle":"style")+": "+qt.map(tt=>"unit "+Ja(e,tt)).join(", ")+".":"";setTimeout(()=>K({...F,done:(yt==="handle"?"Handles":yt==="height"?"Handle height":"Door style")+" copied to "+(_t==="all"?"every unit":_t+" units")+" ("+Xt+")."+le()+" Undo puts it back."}),0)},dt={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:14,cursor:"pointer"},mt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,E.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":o.id,onPointerDown:yt=>yt.stopPropagation(),"data-app":b?"1":void 0,style:{position:"absolute",left:L,top:O,width:d,maxHeight:k,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:S.bg.base,border:"1px solid "+S.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,E.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",Ja(e,o.id)," \xB7 ",Sl(o)]}),(0,E.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>K(null),style:{...dt,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),P?P(o.id):null,F.done&&F.done!=="remove?"?(0,E.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:S.text.secondary},children:F.done}):null,b?(0,E.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:S.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{K(null);let yt=e.walls.findIndex(_t=>(_t.units||[]).some(Xt=>Xt.id===o.id));r(yt,o.id)},style:dt,children:"Colour, type or size\u2026"}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(F.done!=="remove?"){K({...F,done:"remove?"});return}let yt=o.id;K(null),H(_t=>({..._t,walls:_t.walls.map(Xt=>({...Xt,units:(Xt.units||[]).filter(qt=>qt.id!==yt)}))}))},style:{...dt,color:S.text.danger||S.text.primary},children:F.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(b?[]:["handle","height","door"]).map(yt=>(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:yt==="handle"?"Use this handle on":yt==="height"?"Use this handle height on":"Use this door style on"}),(0,E.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:mt.map(([_t,Xt])=>(0,E.jsx)("button",{type:"button",role:"menuitem","data-what":yt,"data-group":_t,onClick:()=>it(yt,_t),style:dt,children:Xt},_t))})]},yt)),b?null:(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{K(null);let yt=e.walls.findIndex(_t=>(_t.units||[]).some(Xt=>Xt.id===o.id));r(yt,o.id)},style:dt,children:"Change just this unit\u2026"})]})})():null,!ct&&!h?(0,E.jsx)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full screen",onClick:()=>Ht(!0),style:{position:"absolute",top:bt?0:10+th,right:bt?0:10,width:44,height:44,borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",opacity:.92,zIndex:5},children:(0,E.jsx)(Qp,{color:S.text.primary})}):null,ie&&!pf&&!En?(0,E.jsx)("div",{id:"focus-label",style:{position:"absolute",left:Ts&&Je&&!h?116:10,top:xn?10+Fa+8:bt&&!h&&v==="orbit"?62:10,right:xn&&za?"auto":Ts&&!(Je&&!h)?ct?122:176:ct?10:58,maxWidth:xn&&za?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:S.font.family,background:W?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:S.text.primary,pointerEvents:"none"},children:ie}):null,Ts?(0,E.jsx)("button",{type:"button",id:"back-btn",onClick:Rf,style:{...Ln,position:"absolute",...Je&&!h?{left:10}:{right:ct?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,Qn?null:Is,Ft&&!jt?(0,E.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:S.fill.primary,color:S.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:S.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,jt?(0,E.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:ct?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,E.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,E.jsx)("img",{id:"render-img",src:(Ee||jt).url,"data-ai":Ee?"1":void 0,alt:Ee?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":jt.w,"data-h":jt.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Kn?(0,E.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:S.fill.primary,color:S.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,E.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:S.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Mi&&kn.length>1?(0,E.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:kn.map((o,b)=>(0,E.jsx)("button",{type:"button",id:`ai-pick-${b+1}`,role:"radio","aria-checked":!!Ee&&Ee.url===o.url,"aria-label":`Picture ${b+1} of ${kn.length}${o.label?": "+o.label:""}`,title:o.label||void 0,onClick:()=>un(o),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Ee&&Ee.url===o.url?`3px solid ${An.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,E.jsx)("img",{src:o.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},o.url))}):null,Mi?(0,E.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Ee&&Ee.label?(0,E.jsxs)("b",{id:"ai-pick-label",children:[Ee.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",kn.length>1?` Pick the best of the ${kn.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,m&&!Mi&&!Kn&&Ku?(0,E.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,E.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,E.jsx)("select",{id:"ai-mode-select",value:Se,onChange:o=>{De(o.target.value),Ze("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:Sh.map(o=>(0,E.jsxs)("option",{value:o.id,children:[o.label,o.calls>1?" ("+o.calls+" renders)":""]},o.id))}),(0,E.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[Se==="side"?"about 50p":Se==="compare"?"about 20p":"about 25p",Cl()?" \xB7 "+Ch()+"/"+Rh+" used":""]})]}):null,m&&!Mi&&!Kn&&!Ku?(0,E.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,E.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),Sh.map(o=>(0,E.jsxs)("button",{type:"button",id:`ai-mode-${o.id}`,role:"radio","aria-checked":Se===o.id,onClick:()=>{De(o.id),Ze("")},style:{...on,minHeight:ss?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:Se===o.id?`3px solid ${An.copperBtn}`:"1px solid #9a948c",background:Se===o.id?"#fff":"#3a3836",color:Se===o.id?"#111":"#fff"},children:[o.label,o.calls>1?(0,E.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[o.calls," renders"]}):null]},o.id))]}):null,m&&!Mi&&!Kn&&!Ku?(0,E.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[Se==="closed"||Se==="open"?(0,E.jsxs)(E.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",tm]}):Se==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",Se==="open"?" "+wh("open").note:"",Cl()?` Test renders used: ${Ch()} of ${Rh}.`:""]}):null,Ie?(0,E.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsx)("span",{style:{flex:"1 1 220px"},children:Ie}),(0,E.jsx)("button",{type:"button",id:"ai-cap-go",style:{...on,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:()=>Nf(!0),children:"Carry on"}),(0,E.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...on,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Ze(""),children:"Cancel"})]}):null,jt&&de.current&&Ah(jt.hash,e,de.current.extra)&&!Kn?(0,E.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsxs)("span",{style:{flex:"1 1 220px"},children:[Ee?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,E.jsx)("button",{type:"button",id:"ai-rerender",style:{...on,minHeight:44,border:"none",background:An.copperBtn,color:"#fff",fontWeight:700},onClick:j0,children:"Re-render"})]}):null,Be?(0,E.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:Be}):null,(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Mi?null:(0,E.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...on,flex:"1 1 100%",minHeight:ss?56:60,fontSize:20,fontWeight:800,border:"none",background:An.copperBtn,color:"#fff"},onClick:()=>Ff(Ee||jt),children:["\u2B07 ",Mh(Ee?"Save picture":"Download picture","Save / share picture")]}),Mi?(0,E.jsx)("button",{type:"button",id:"ai-keep",style:{...on,flex:"1 1 auto",minHeight:ss?44:52,fontSize:17,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:K0,children:"\u2713 Keep this picture"}):null,Mi?(0,E.jsx)("button",{type:"button",id:"ai-discard",style:{...on,flex:"1 1 auto",minHeight:ss?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Ua(),Mn(!1),Ae("")},children:kn.length>1?"Discard all":"Discard"}):null,m?(0,E.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Kn,style:{...on,flex:"1 1 auto",minHeight:ss?44:52,fontSize:17,fontWeight:700,...Ee?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:An.copperBtn,color:"#fff"}},onClick:()=>Nf(!1),children:Ee?"Try again":Rl()?"Photo render":"Photo render (needs your own key)"}):null,m&&!Ee&&!Kn&&!Rl()?(0,E.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Ee&&!Mi?(0,E.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...on,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{Ua(),Mn(!1),Ae("")},children:"Plain render"}):null,rx?(0,E.jsx)("button",{type:"button",id:"render-share",style:{...on,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Uf(Ee||jt),children:"Share"}):null,m&&!Mi&&!Ee?(0,E.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Of,"aria-describedby":"export-supplier-why",style:{...on,flex:"1 1 auto",minHeight:ss?44:52,border:"2px solid "+An.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Bf(o=>!o),children:["Export for supplier",(0,E.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,m&&Of&&!Ee?(0,E.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,E.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,E.jsx)(Al,{id:"sup-brand-switch",label:"Show worktop brand",on:qu,onChange:ex,hint:qu?Ih(e.finishes)[0]:void 0}),(0,E.jsx)(Al,{id:"sup-coat-switch",label:"Show door coating",on:Yu,onChange:nx,hint:Yu?yh(e.finishes,e.walls.flatMap(o=>o.units||[])):void 0}),(0,E.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,E.jsx)("input",{id:"sup-brand",defaultValue:Il(e.finishes).brand,onBlur:o=>s({finishes:{...e.finishes||$i,worktopBrand:o.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,E.jsx)("input",{id:"sup-range",defaultValue:Il(e.finishes).range,onBlur:o=>s({finishes:{...e.finishes||$i,worktopRange:o.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,E.jsxs)("button",{type:"button",id:"sup-export-go",style:{...on,minHeight:52,fontWeight:700,border:"none",background:An.copperBtn,color:"#fff"},onClick:ix,children:["\u2B07 ",Mh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,E.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...on,flex:"1 1 auto",minHeight:ss?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:tx,children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,za&&!En?(0,E.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:xn?10+Fa+8:bt&&!h&&v==="orbit"&&ie?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:S.fill.primary,color:S.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:S.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,E.jsx)("span",{children:U.hint||"Drag it to move"}),U.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:U.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,ns?(0,E.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:xn?10+Fa+8+(ie?48:0):bt&&!h&&v==="orbit"&&ie?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:ns.includes("\u26A0")?"#c0392b":S.fill.primary,color:S.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:S.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:ns}):null,gn?En?hf?(0,lf.createPortal)(Qf,hf):null:Qf:null,$e?(0,E.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":kt.h<320?"1":"0","data-size":an?"full":mn?"big":"peek",style:an?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:S.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:S.font.family,color:S.text.primary}:{position:"absolute",left:0,right:0,bottom:ct?0:dr,height:li,display:"flex",flexDirection:"column",zIndex:6,background:S.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:S.font.family,color:S.text.primary},children:[(0,E.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,E.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,E.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":mn?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:o=>{ts.current=o.clientY;try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerUp:o=>{let b=ts.current;if(ts.current=null,b===null)return;let d=o.clientY-b;d<-20?mi(!0):d>20?mi(!1):mi(!mn)},children:(0,E.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:S.border.strong}})}),(0,E.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":mn,onClick:()=>{if(an){f&&f();return}mi(!mn)},style:{flex:"0 0 auto",minHeight:an?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${S.border.default}`,background:S.fill.secondary,color:S.text.primary,fontSize:14,fontWeight:700,fontFamily:S.font.family,cursor:"pointer"},children:an?"Done":mn?"Smaller":"Expand"})]}),(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:ct?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,E.jsx)("div",{id:"unit-panel-3d",children:y})})]}):null,bt&&!h&&v==="orbit"?(0,E.jsxs)(E.Fragment,{children:[xn?(0,E.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,br?(0,E.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,E.jsxs)("div",{id:"pin-top-3d",ref:Hf,"data-compact":br?"1":void 0,style:xn?{position:"absolute",left:10,top:10,...br?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:Ts?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-actions-3d",ref:Qu,className:"pin-scroll-3d",style:xn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Vf?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:xn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:Ft,onClick:Na,style:{...Ke(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:Ft?"Making picture\u2026":"Make picture"}),(0,E.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":Q,onClick:()=>s(Q?{lights:!1}:{lights:!0,lightLevel:Yi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ke(Q),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,E.jsx)(R0,{on:Q,color:S.text.primary})," ",Q?"Turn lights off":"Turn lights on"]})]}),xn?(0,E.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:xn?"nowrap":"wrap",flex:"0 0 auto",gap:4,pointerEvents:"auto"},children:[ki?(0,E.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":N0(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Ia,style:{...Ke(!1),...vr},children:"Open wardrobe"}):null,ki?(0,E.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:Bu,style:{...Ke(!1),...vr},children:"Change the inside"}):null,(0,E.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:zf,style:{...Ke(!1),...vr},children:"Open doors"}),ki?(0,E.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":xr,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>As(!xr),style:{...Ke(xr),...vr},children:"Inside elevation"}):null,(0,E.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...Ke(!1),...vr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,E.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...Ke(!!i),...vr},children:"Sizes"}):null,(0,E.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":ft,title:"Show inside",onClick:()=>ut(!ft),style:{...Ke(ft),...vr},children:"Inside"}),(0,E.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":xt.on,title:"People for scale",onClick:()=>he(!xt.on),style:{...Ke(xt.on),...vr},children:"People"}),(0,E.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Vu,style:{...Ke(!1),...vr},children:"Reset view"})]}):null]}),xn&&Vf?(0,E.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let o=Qu.current;o&&o.scrollBy({left:Math.max(120,o.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:br?38:44,width:34,borderRadius:22,border:`1px solid ${S.border.default}`,background:S.bg.base,color:S.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,kr?null:Kf,v==="orbit"?(0,E.jsxs)(E.Fragment,{children:[kr?null:Jf,!bt&&!h&&!kr&&V&&!n&&!F&&!(kt.w>0&&kt.w<300)?(0,E.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Je?84:10,bottom:(Je?6:10)+($e?li+(ct?0:dr):gn&&!Bi&&!En?(Hn?Hn+14:66)+zn:zn),zIndex:5},children:V}):null,!kr&&!bt&&!h&&!n&&!F&&!Jt?Zf:null]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Cs==="small"?"Map. Tap to enlarge":Cs==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:B0,style:Cs==="off"?{...Ln,position:"absolute",...kt.w>kt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...kt.w>kt.h?{right:64}:{left:10},top:10,width:Cs==="small"?Math.min(100,kt.w*.28):150,height:Cs==="small"?Math.min(80,kt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Cs==="off"?"\u{1F5FA}":""}),(0,E.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+($e?li+(ct?0:dr):zn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",pl("left","\u25C0","Turn left"),pl("fwd","\u25B2","Walk forward"),pl("back","\u25BC","Walk back"),pl("right","\u25B6","Turn right")]})]})]}),gl=!bt&&!h&&m?(0,E.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,E.jsx)(mm,{id:"phone-price-job",compact:!0})}):null,_x=!ct&&(!bt||T)?(0,E.jsxs)("div",{id:"three-top","data-phone-price":gl?"1":void 0,style:{...sx,margin:"0 0 6px",flex:"0 0 auto"},children:[gl?(0,E.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,T,gl]}):null,jf=(0,E.jsxs)("div",{id:"view3d-layout",ref:Kt,style:h?{display:"flex",width:"100%",height:"100%"}:ct?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:an?"calc(100dvh - 140px)":ze.h||520},children:[(0,E.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:_x,yx,kr&&v==="orbit"&&!(F&&!bt)?(0,E.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,margin:"6px 0 0",flex:"0 0 auto"},children:[Kf,V&&!n&&!F?(0,E.jsx)("div",{id:"auto-3d-row",style:{display:"flex",alignItems:"center"},children:V}):null,Jf,!n&&!F&&!Jt?Zf:null]}):null,ki&&!h&&!xn?(0,E.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"wrap",gap:6,margin:"6px 0 0"},children:[(0,E.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Ia,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:Bu,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,E.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Mf,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":xr,onClick:()=>As(!xr),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:xr?S.fill.accentSubtle:S.bg.base,color:S.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,Qn&&Is?(0,E.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:an&&Ba&&typeof document<"u"?(0,lf.createPortal)(Is,document.body):Is}):null,an&&!h&&!ct?(0,E.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{Ge("colours"),ye("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+S.border.default,background:S.bg.base,color:S.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,an&&!Qn&&Is?Is:null,el?(0,E.jsx)("div",{id:"unit-pop-dock",ref:C0,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:En?ct?"6px 6px 10px":"6px 0 78px":0}}):null,ki&&!h&&!ct&&xr&&el?(0,E.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,E.jsx)(Ph,{job:e,selWall:n?e.walls.findIndex(o=>(o.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>As(!1)})}):null]}),ws?xx:mx]});return(0,E.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!ct&&!bt&&!h&&V&&kt.w>0&&kt.w<300?(0,E.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:V}):null,ct?(0,E.jsx)(jp,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Ht(!1),mi(!1)},title:(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[bt?ux:null,T,gl]}),children:jf}):jf,Zo?(0,E.jsx)("div",{style:{fontSize:15,color:S.text.danger,marginTop:6},children:Zo}):null,ki&&!h&&!ct&&xr&&!el?(0,E.jsx)(Ph,{job:e,selWall:n?e.walls.findIndex(o=>(o.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>As(!1)}):null]})}var $,lf,E,vn,of,Ss,b0,M0,S0,w0,T0,E0,gS,qo,_S=Hr(()=>{Ix();qp();Nx();Dx();$=qi(rh()),lf=qi(vx());Yp();yp();Lx();bx();Ka();Mx();ym();Cx();vm();Ka();Px();wx();Tx();Sx();Rx();Ex();bm();Up();v0();E=qi(Os()),vn=(i,t,e)=>Math.max(t,Math.min(e,i)),of=900,Ss=240,b0=72,M0=264,S0=.006,w0=.005,T0=.05,E0=1.4,gS=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,qo=(i,t,e)=>i+(t-i)*e});_S();export{E0 as ELEV_MAX,T0 as ELEV_MIN,w0 as ORBIT_ELEV,S0 as ORBIT_YAW,yS as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

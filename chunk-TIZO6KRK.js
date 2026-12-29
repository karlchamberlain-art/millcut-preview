import{$ as jm,D as Gm,F as Vm,G as Ly,H as Xm,I as jl,M as jh,N as td,O as qm,P as Ym,Q as ed,R as $m,S as nd,T as id,U as Zm,V as rd,W as tc,X as sd,Y as Jm,Z as Km,_ as Qm,a as Hm,aa as tg,b as no,ba as eg,ca as ng,d as Iy,da as ig,e as Ql,ea as rg,f as Wm,fa as sg,g as Py,ga as Dy,ka as og,ma as Ny}from"./chunk-PX4RD72H.js?v=va9a7fc3";import{H as Bm,I as Ry,a as _y,k as Kl,m as Fm,ma as km,oa as Kh,pa as zm,ra as Qh,sa as Cy}from"./chunk-254PAP3U.js?v=va9a7fc3";import"./chunk-OYQKSZQS.js?v=va9a7fc3";import{$b as Sy,$e as vm,$h as or,Ad as sm,Ai as Ln,Bd as om,Bi as ya,Ca as Yp,Cd as ql,Cg as Cm,Da as $p,Dd as am,Ea as My,Ed as Gh,Fd as lm,Gd as Yl,Ge as mm,Hd as wy,I as Wp,Id as cm,Ii as to,Jd as um,Kd as hm,Ld as dm,Le as Ay,Li as Jh,Md as fm,Mi as eo,Ni as Om,Pd as Ty,Qb as Zp,Qe as ua,Rb as Jp,Rc as ca,Re as gm,Sb as Kp,Sc as wi,Te as ha,Th as Pm,U as Oh,Ue as sr,Vb as Qp,Ve as da,Vh as Lm,Wb as jp,We as $l,Wh as $h,Xe as xm,Xh as Dm,Y as vy,Ye as ym,Yh as ga,Zb as tm,Ze as Zs,_b as em,_d as Vh,_e as _m,_h as Nm,a as Nh,af as bs,ba as Bh,be as Xh,bf as Ms,bi as Qs,cc as Hh,cd as im,cf as bm,ch as Im,da as kh,dc as nm,df as Mm,dh as ma,ef as Js,ff as Ks,ha as zh,hf as Sm,ie as pm,if as wm,ig as Jl,jf as qh,ji as Um,kf as Zl,ki as Zh,le as Ey,lf as fa,ma as by,mf as pa,nf as Tm,o as Uh,og as Em,p as kp,q as zp,qg as Yh,r as Fh,rc as la,s as Hp,si as xa,ua as Gp,va as Vp,vg as Am,wa as Xp,xa as qp,xd as Wh,yd as Xl,yg as Rm,yi as js,zd as rm,zg as Ss}from"./chunk-LHMDQ5AN.js?v=va9a7fc3";import{a as Jr,c as rr,d as Fe}from"./chunk-AZRONB6N.js?v=va9a7fc3";function ag(i,t,e){if(t==="match"){let r=e&&e.fronts||or.fronts;return/^(tex|metal|glass|tng):/.test(r)?or.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Fh(t,zp,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Fh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:Nm(t))}function Uy({surface:i,c:t,finishes:e,style:n}){let r=(0,Kr.useRef)(null),[s,o]=(0,Kr.useState)(typeof IntersectionObserver>"u");return(0,Kr.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(f=>f.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Dn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?ag(i,t,e):"#d9d5cc"}})}function Fy({surface:i,label:t,cur:e,onPick:n}){let r=ya(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!ga[i].some(m=>m.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,Kr.useState)(o);(0,Kr.useEffect)(()=>{u(o)},[o]);let f=(m,p=s)=>{let g=od(m);g&&n(i==="walls"&&p?"tng:"+g:g)};return(0,Dn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Dn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Dn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:m=>{u(m.target.value),f(m.target.value)},onChange:m=>{u(m.target.value),f(m.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Dn.jsx)("span",{children:"Pick any colour"})]}),(0,Dn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:m=>{let p=m.target.value;u(p);let g=od(p);g&&f(g)},onBlur:()=>{let m=od(c);m?(u(m),f(m)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Dn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>f(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function lg({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=ya(),o=((e||or)[i]||or[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,f=Kl(ga[i].filter(p=>!p.dup||p.c.toLowerCase()===o),p=>p.name),m=i==="walls"||i==="fronts";return(0,Dn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Dn.jsx)("div",{style:{fontSize:14,fontWeight:700,margin:"0 0 4px",color:s.text.primary},children:t}),(0,Dn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:f.map(p=>{let g=p.c.toLowerCase()===o;return(0,Dn.jsxs)("button",{type:"button","data-swatch":i,"data-value":p.c,"aria-pressed":g,"aria-label":`${t}: ${p.name}`,onClick:()=>r(p.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Dn.jsx)(Uy,{surface:i,c:p.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Dn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:ag(i,p.c,e),border:g?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:g?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Dn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:g?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:p.name})]},p.c)})}),m?(0,Dn.jsx)(Fy,{surface:i,label:t,cur:o,onPick:r}):null]})}var Kr,Dn,od,cg=Jr(()=>{Kr=rr(Nh());Fm();Om();xa();Hp();Dn=rr(js());od=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function ec(i){let t=(i&&i.worktop||"").toLowerCase(),e=ga.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:Qs(i,"worktop")}}function ad(i){let t=ec(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function Oy(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let f=(n.length>1,"Worktop: "+u),m=Math.ceil(i.measureText(f).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let p=Math.round(20*r),g=m+o*2,_=s+o*2,C=Math.round(8*r);i.beginPath(),i.moveTo(p+C,c),i.arcTo(p+g,c,p+g,c+_,C),i.arcTo(p+g,c+_,p,c+_,C),i.arcTo(p,c+_,p,c,C),i.arcTo(p,c,p+g,c,C),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(f,p+o,c+o),c+=_+l}),i.restore()}function ug(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),Oy(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var hg=Jr(()=>{xa()});function ld({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,I)=>({w:h,wi:I})).filter(({w:h})=>(h.units||[]).some(I=>Vh(I))),[s,o]=(0,_a.useState)(-1);(0,_a.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,_a.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],f={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,_e.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let m=u.w,p=Math.max(1,m.length),g=Math.max(i.ceiling,1),_=640,C=40,x=16,y=26,P=Math.min((_-C-12)/p,300/g),M=x+g*P+y,w=h=>C+h*P,R=h=>x+(g-h)*P,A=(m.units||[]).filter(h=>Vh(h)).slice().sort((h,I)=>h.from-I.from);return(0,_e.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,_e.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,_e.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,_e.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...f,border:h===u.wi?"2px solid #b87333":f.border},children:["Wall ",la(h)]},h)),(0,_e.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...f,marginLeft:"auto"},children:"Close"})]}),(0,_e.jsxs)("svg",{viewBox:"0 0 "+_+" "+M,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+la(u.wi),children:[(0,_e.jsx)("line",{x1:w(0),y1:R(0),x2:w(p),y2:R(0),stroke:"#555",strokeWidth:1.5}),(0,_e.jsx)("line",{className:"ward-elev-scale",x1:w(0)-6,y1:R(0),x2:w(0)-6,y2:R(g),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(g/500)+1},(h,I)=>I*500).map(h=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("line",{x1:w(0)-10,y1:R(h),x2:w(0)-6,y2:R(h),stroke:"#1f4f7a"}),(0,_e.jsx)("text",{x:w(0)-12,y:R(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,_e.jsx)("line",{x1:w(0),y1:R(g),x2:w(p),y2:R(g),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),A.map(h=>{let I=Ss(h,i.ceiling),z=I.bottom,N=I.bottom+I.height,W=18,K=h.from+W,b=h.from+h.width-W,X=z+W,it=N-W,$=Xh(h,i.ceiling),Z=b-K;return(0,_e.jsxs)("g",{className:"ward-elev-bay","data-items":$.length,children:[(0,_e.jsx)("rect",{x:w(h.from),y:R(N),width:h.width*P,height:I.height*P,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,_e.jsx)("rect",{x:w(K),y:R(it),width:Z*P,height:(it-X)*P,fill:"#fbf8f2"}),$.map(et=>{let j=K+(et.x??0),ut=et.w!==void 0||et.x!==void 0?Math.min(b,j+(et.w??Z)):b,vt=X+et.z;if(et.kind==="shelf")return(0,_e.jsx)("rect",{x:w(j),y:R(vt+18),width:(ut-j)*P,height:Math.max(1.5,18*P),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},et.id);if(et.kind==="rail")return(0,_e.jsxs)("g",{className:"ward-elev-rail",children:[(0,_e.jsx)("line",{x1:w(j),y1:R(vt),x2:w(ut),y2:R(vt),stroke:"#5d6770",strokeWidth:2.5}),(0,_e.jsx)("circle",{cx:w(j),cy:R(vt),r:2.5,fill:"#5d6770"}),(0,_e.jsx)("circle",{cx:w(ut),cy:R(vt),r:2.5,fill:"#5d6770"})]},et.id);if(et.kind==="drawer"){let Lt=et.n??3,ee=(et.h??Lt*192)/Lt;return(0,_e.jsx)("g",{children:Array.from({length:Lt},(lt,at)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:w(j+6),y:R(vt+(at+1)*ee-8),width:(ut-j-12)*P,height:(ee-8)*P,fill:et.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,_e.jsx)("rect",{x:w((j+ut)/2-40),y:R(vt+at*ee+ee*.6),width:80*P,height:Math.max(1,12*P),fill:"#7e858c"})]},at))},et.id)}if(et.kind==="shoe"){let Lt=et.n??3,ee=(et.h??Lt*192)/Lt;return(0,_e.jsx)("g",{children:Array.from({length:Lt},(lt,at)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:w(j),y:R(vt+at*ee+16),width:(ut-j)*P,height:Math.max(1.2,16*P),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-j)/150)))},(Vt,Yt)=>(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:w(j+16+Yt*150),y:R(vt+at*ee+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]}),(0,_e.jsx)("rect",{x:w(j+74+Yt*150),y:R(vt+at*ee+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][Yt%3]})]},Yt))]},at))},et.id)}if(et.kind==="basket")return(0,_e.jsx)("rect",{x:w(j+10),y:R(vt+(et.h??160)),width:(ut-j-20)*P,height:(et.h??160)*P,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},et.id);if(et.kind==="trouser")return(0,_e.jsxs)("g",{children:[(0,_e.jsx)("rect",{x:w(j+6),y:R(vt+18),width:(ut-j-12)*P,height:18*P,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-j)/70)))},(Lt,ee)=>(0,_e.jsx)("rect",{x:w(j+24+ee*((ut-j-48)/Math.max(3,Math.min(8,Math.floor((ut-j)/70))))),y:R(vt+10),width:24*P,height:Math.min(520,vt-X-30)*P,fill:["#2e3948","#4d5259","#9e8f77"][ee%3]},ee))]},et.id);if(et.kind==="divider"){let Lt=K+(et.x??Z/2);return(0,_e.jsx)("rect",{x:w(Lt-9),y:R(vt+(et.h??960)),width:18*P,height:(et.h??960)*P,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},et.id)}return null}),$.filter(et=>et.kind!=="divider").map(et=>(0,_e.jsx)("text",{className:"ward-elev-h",x:w(b)-3,y:R(X+et.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(X+et.z)},"h"+et.id)),(0,_e.jsx)("text",{x:w(h.from+h.width/2),y:R(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,_e.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:A.map(h=>h.width+" mm: "+Xh(h,i.ceiling).map(I=>pm(I).toLowerCase()+" "+Math.round(I.z)).join(", ")).join(" \xB7 ")})]})}var _a,_e,dg=Jr(()=>{_a=rr(Nh());im();xa();Ey();_e=rr(js())});function By(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){let i=Mo("canvas");return i.style.display="block",i}function mf(...i){let t="THREE."+i.shift();So?So("log",t,...i):console.log(t,...i)}function w0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=w0(i);let t="THREE."+i.shift();if(So)So("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=w0(i);let t="THREE."+i.shift();if(So)So("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in fg||(fg[t]=!0,ae(...i))}function T0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function hl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Hy(i,t){return(i%t+t)%t}function ud(i,t,e){return(1-e)*i+e*t}function Zu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gy(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Vy(){let i={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Oe&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(r.r=_o(r.r),r.g=_o(r.g),r.b=_o(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?Ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ra]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:mg,fromXYZ:gg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}function Or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _o(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function fd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function yd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ed(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Es.fromArray(i,s);let l=r.x*Math.abs(Es.x)+r.y*Math.abs(Es.y)+r.z*Math.abs(Es.z),c=t.dot(Es),u=e.dot(Es),f=n.dot(Es);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function a_(i,t,e,n,r,s,o,l){let c;if(t.side===Fn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===xr,l),c===null)return null;vc.copy(l),vc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(vc);return u<e.near||u>e.far?null:{distance:u,point:vc.clone(),object:i}}function bc(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,fc),i.getVertexAttribute("position",c,pc),i.getVertexAttribute("position",u,mc);let f=a_(i,t,e,n,fc,pc,mc,Ig);if(f){let m=new rt;La.getBarycoord(Ig,fc,pc,mc,m),r&&(i.getVertexAttribute("uv",l,gc),i.getVertexAttribute("uv",c,xc),i.getVertexAttribute("uv",u,yc),f.uv=new de().addScaledVector(gc,m.x).addScaledVector(xc,m.y).addScaledVector(yc,m.z)),s&&(i.getVertexAttribute("uv1",l,gc),i.getVertexAttribute("uv1",c,xc),i.getVertexAttribute("uv1",u,yc),f.uv1=new de().addScaledVector(gc,m.x).addScaledVector(xc,m.y).addScaledVector(yc,m.z)),o&&(i.getVertexAttribute("normal",l,Ag),i.getVertexAttribute("normal",c,Rg),i.getVertexAttribute("normal",u,Cg),f.normal=new rt().addScaledVector(Ag,m.x).addScaledVector(Rg,m.y).addScaledVector(Cg,m.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:l,b:c,c:u,normal:new rt,materialIndex:0};La.getNormal(fc,pc,mc,p.normal),f.face=p,f.barycoord=m}return f}function u_(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=R0(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=m_(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let f=l,m=c;for(let p=e;p<r;p+=e){let g=i[p],_=i[p+1];g<l&&(l=g),_<c&&(c=_),g>f&&(f=g),_>m&&(m=_)}u=Math.max(f-l,m-c),u=u!==0?32767/u:0}return Ha(s,o,e,l,c,u,0),o}function R0(i,t,e,n,r){let s;if(r===E_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ng(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ng(o/n|0,i[o],i[o+1],s);return s&&Eo(s,s.next)&&(Ga(s),s=s.next),s}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Eo(e,e.next)||nn(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ha(i,t,e,n,r,s,o){if(!i)return;!o&&s&&v_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?d_(i,n,r,s):h_(i)){t.push(c.i,i.i,u.i),Ga(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=f_(Is(i),t),Ha(i,t,e,n,r,s,2)):o===2&&p_(i,t,e,n,r,s):Ha(Is(i),t,e,n,r,s,1);break}}}function h_(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,s,o),m=Math.min(l,c,u),p=Math.max(r,s,o),g=Math.max(l,c,u),_=n.next;for(;_!==t;){if(_.x>=f&&_.x<=p&&_.y>=m&&_.y<=g&&Ea(r,l,s,c,o,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function d_(i,t,e,n){let r=i.prev,s=i,o=i.next;if(nn(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,f=r.y,m=s.y,p=o.y,g=Math.min(l,c,u),_=Math.min(f,m,p),C=Math.max(l,c,u),x=Math.max(f,m,p),y=Od(g,_,t,e,n),P=Od(C,x,t,e,n),M=i.prevZ,w=i.nextZ;for(;M&&M.z>=y&&w&&w.z<=P;){if(M.x>=g&&M.x<=C&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Ea(l,f,c,m,u,p,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=g&&w.x<=C&&w.y>=_&&w.y<=x&&w!==r&&w!==o&&Ea(l,f,c,m,u,p,w.x,w.y)&&nn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=y;){if(M.x>=g&&M.x<=C&&M.y>=_&&M.y<=x&&M!==r&&M!==o&&Ea(l,f,c,m,u,p,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=P;){if(w.x>=g&&w.x<=C&&w.y>=_&&w.y<=x&&w!==r&&w!==o&&Ea(l,f,c,m,u,p,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function f_(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Eo(n,r)&&I0(n,e,e.next,r)&&Wa(n,r)&&Wa(r,n)&&(t.push(n.i,e.i,r.i),Ga(e),Ga(e.next),e=i=r),e=e.next}while(e!==i);return Is(e)}function p_(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&S_(o,l)){let c=P0(o,l);o=Is(o,o.next),c=Is(c,c.next),Ha(o,t,e,n,r,s,0),Ha(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function m_(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=R0(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(M_(u))}r.sort(g_);for(let s=0;s<r.length;s++)e=x_(r[s],e);return e}function g_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function x_(i,t){let e=y_(i,t);if(!e)return t;let n=P0(e,i);return Is(n,n.next),Is(e,e.next)}function y_(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Eo(i,e))return e;do{if(Eo(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&C0(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Wa(e,i)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&__(o,e)))&&(o=e,f=m)}e=e.next}while(e!==l);return o}function __(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function v_(i,t,e,n){let r=i;do r.z===0&&(r.z=Od(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,b_(r)}function b_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Od(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function M_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function C0(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function Ea(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&C0(i,t,e,n,r,s,o,l)}function S_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w_(i,t)&&(Wa(i,t)&&Wa(t,i)&&T_(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Eo(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Eo(i,t){return i.x===t.x&&i.y===t.y}function I0(i,t,e,n){let r=Tc(nn(i,t,e)),s=Tc(nn(i,t,n)),o=Tc(nn(e,n,i)),l=Tc(nn(e,n,t));return!!(r!==s&&o!==l||r===0&&wc(i,e,t)||s===0&&wc(i,n,t)||o===0&&wc(e,i,n)||l===0&&wc(e,t,n))}function wc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tc(i){return i>0?1:i<0?-1:0}function w_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&I0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wa(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function T_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function P0(i,t){let e=Bd(i.i,i.x,i.y),n=Bd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ng(i,t,e,n){let r=Bd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function Ug(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Og(r))r.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Og(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Yn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let r in n)t[r]=n[r]}return t}function Og(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function A_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}function mo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ec(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function D0(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function I_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function P_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=D0(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=I_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function Bg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function kg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function zg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function vf(i,t,e,n){let r=z_(n);switch(e){case cf:return i*t;case mu:return i*t/r.components*r.byteLength;case gu:return i*t/r.components*r.byteLength;case us:return i*t*2/r.components*r.byteLength;case xu:return i*t*2/r.components*r.byteLength;case uf:return i*t*3/r.components*r.byteLength;case Yi:return i*t*4/r.components*r.byteLength;case yu:return i*t*4/r.components*r.byteLength;case rl:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vu:case Mu:return Math.max(i,16)*Math.max(t,8)/4;case _u:case bu:return Math.max(i,8)*Math.max(t,8)/2;case Su:case wu:case Eu:case Au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tu:case ll:case Ru:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gu:case Vu:case Xu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case Yu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cl:case $u:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z_(i){switch(i){case si:case sf:return{byteLength:1,components:1};case Do:case of:case qi:return{byteLength:2,components:1};case fu:case pu:return{byteLength:2,components:4};case Xi:case du:case pi:return{byteLength:4,components:1};case af:case lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Xg,Vd,qg,tl,cu,Po,xr,Fn,qn,Ls,Lo,Xd,qd,Yd,Yg,Ds,$g,Zg,Jg,Kg,Qg,jg,t0,e0,$d,Zd,n0,i0,r0,s0,o0,a0,l0,c0,u0,Dc,Nc,Uc,vo,Fc,Oc,Bc,kc,uu,h0,d0,yr,Jd,Kd,Qd,el,jd,tf,ef,nf,Hr,cs,nl,il,Qn,Nn,zc,rn,hu,rf,jn,f0,Ns,si,sf,of,Do,du,Xi,pi,qi,fu,pu,Us,af,lf,cf,uf,Yi,cr,_r,mu,gu,us,xu,yu,rl,sl,ol,al,_u,vu,bu,Mu,Su,wu,Tu,Eu,Au,ll,Ru,Cu,Iu,Pu,Lu,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Wu,Gu,Vu,Xu,qu,Yu,cl,$u,Aa,Hc,Ic,Dd,Nd,Ud,Fd,p0,ul,m0,$i,dn,Ra,Ca,Oe,Pc,g0,x0,y0,_0,hf,v0,b0,df,ff,M0,pf,Ei,bo,ky,fg,So,E0,ur,Hn,cd,Wc,bf,de,hr,Mf,rt,hd,pg,Sf,fe,dd,mg,gg,Te,io,Gc,Xy,wo,qy,pd,Vn,wf,Xe,Vc,di,Ia,Xc,lu,Ge,ro,ki,Yy,$y,Qr,nc,ui,xg,yg,dr,Pa,Zy,_g,so,Lr,ic,va,Jy,Ky,vg,bg,Mg,Sg,Qy,oo,md,gd,xd,Xn,ri,jy,To,A0,zi,ws,re,Wn,Cs,Hi,Dr,_d,Nr,ao,lo,wg,vd,bd,Md,Sd,wd,Td,La,fr,Ur,Wi,rc,co,uo,ho,jr,ts,Ts,ba,sc,oc,Es,t_,xn,ac,e_,Vi,Da,Na,Un,n_,Ma,Ad,ns,i_,Ti,Rd,fo,hi,Sa,ar,lc,cc,pr,Cd,r_,s_,Gi,o_,Br,Fr,Id,uc,hc,qc,is,Tg,As,dc,Eg,fc,pc,mc,Ag,Rg,Cg,gc,xc,yc,Pd,_c,Ig,vc,an,Ua,Fa,po,Pg,Mc,Lg,l_,wa,Ta,Oa,Rs,c_,Sc,rs,Dg,Yc,Ba,mr,kr,ka,za,ss,kd,Va,Xa,L0,R_,C_,gr,$c,zr,qa,Ya,Zc,Jc,os,Kc,Qc,jc,tu,fi,as,eu,nu,iu,$a,ls,ru,Lc,su,N0,Ao,go,ou,Za,Ro,Ja,Ld,Hg,Wg,Ka,Ac,Rc,lr,Qa,es,Gg,Vg,Gn,zd,Ps,ja,Hd,Co,xo,yo,Io,au,yf,L_,_f,D_,N_,U_,F_,O_,B_,k_,Cc,Wd,Ke,o1,Tf,Gd,Ef=Jr(()=>{Xg=0,Vd=1,qg=2,tl=1,cu=2,Po=3,xr=0,Fn=1,qn=2,Ls=0,Lo=1,Xd=2,qd=3,Yd=4,Yg=5,Ds=100,$g=101,Zg=102,Jg=103,Kg=104,Qg=200,jg=201,t0=202,e0=203,$d=204,Zd=205,n0=206,i0=207,r0=208,s0=209,o0=210,a0=211,l0=212,c0=213,u0=214,Dc=0,Nc=1,Uc=2,vo=3,Fc=4,Oc=5,Bc=6,kc=7,uu=0,h0=1,d0=2,yr=0,Jd=1,Kd=2,Qd=3,el=4,jd=5,tf=6,ef=7,nf=300,Hr=301,cs=302,nl=303,il=304,Qn=1e3,Nn=1001,zc=1002,rn=1003,hu=1004,rf=1005,jn=1006,f0=1007,Ns=1008,si=1009,sf=1010,of=1011,Do=1012,du=1013,Xi=1014,pi=1015,qi=1016,fu=1017,pu=1018,Us=1020,af=35902,lf=35899,cf=1021,uf=1022,Yi=1023,cr=1026,_r=1027,mu=1028,gu=1029,us=1030,xu=1031,yu=1033,rl=33776,sl=33777,ol=33778,al=33779,_u=35840,vu=35841,bu=35842,Mu=35843,Su=36196,wu=37492,Tu=37496,Eu=37488,Au=37489,ll=37490,Ru=37491,Cu=37808,Iu=37809,Pu=37810,Lu=37811,Du=37812,Nu=37813,Uu=37814,Fu=37815,Ou=37816,Bu=37817,ku=37818,zu=37819,Hu=37820,Wu=37821,Gu=36492,Vu=36494,Xu=36495,qu=36283,Yu=36284,cl=36285,$u=36286,Aa=2300,Hc=2301,Ic=2302,Dd=2303,Nd=2400,Ud=2401,Fd=2402,p0=3200,ul=0,m0=1,$i="",dn="srgb",Ra="srgb-linear",Ca="linear",Oe="srgb",Pc=7680,g0=519,x0=512,y0=513,_0=514,hf=515,v0=516,b0=517,df=518,ff=519,M0=35044,pf="300 es",Ei=2e3,bo=2001;ky={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ky.Float16Array=Float16Array);fg={},So=null;E0={[Dc]:Dc,[Uc]:Bc,[Fc]:Fc,[vo]:Oc,[Nc]:Nc,[Bc]:Uc,[kc]:kc,[Oc]:vo},ur=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=Math.PI/180,Wc=180/Math.PI;bf=class bf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bf.prototype.isVector2=!0;de=bf,hr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],f=n[r+2],m=n[r+3],p=s[o+0],g=s[o+1],_=s[o+2],C=s[o+3];if(m!==C||c!==p||u!==g||f!==_){let x=c*p+u*g+f*_+m*C;x<0&&(p=-p,g=-g,_=-_,C=-C,x=-x);let y=1-l;if(x<.9995){let P=Math.acos(x),M=Math.sin(P);y=Math.sin(y*P)/M,l=Math.sin(l*P)/M,c=c*y+p*l,u=u*y+g*l,f=f*y+_*l,m=m*y+C*l}else{c=c*y+p*l,u=u*y+g*l,f=f*y+_*l,m=m*y+C*l;let P=1/Math.sqrt(c*c+u*u+f*f+m*m);c*=P,u*=P,f*=P,m*=P}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o],p=s[o+1],g=s[o+2],_=s[o+3];return t[e]=l*_+f*m+c*g-u*p,t[e+1]=c*_+f*p+u*m-l*g,t[e+2]=u*_+f*g+l*p-c*m,t[e+3]=f*_-l*m-c*p-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),m=l(s/2),p=c(n/2),g=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=p*f*m+u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m-p*g*_;break;case"YXZ":this._x=p*f*m+u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m+p*g*_;break;case"ZXY":this._x=p*f*m-u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m-p*g*_;break;case"ZYX":this._x=p*f*m-u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m+p*g*_;break;case"YZX":this._x=p*f*m+u*g*_,this._y=u*g*m+p*f*_,this._z=u*f*_-p*g*m,this._w=u*f*m-p*g*_;break;case"XZY":this._x=p*f*m-u*g*_,this._y=u*g*m-p*f*_,this._z=u*f*_+p*g*m,this._w=u*f*m+p*g*_;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],f=e[6],m=e[10],p=n+l+m;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-c)*g,this._y=(s-u)*g,this._z=(o-r)*g}else if(n>l&&n>m){let g=2*Math.sqrt(1+n-l-m);this._w=(f-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+u)/g}else if(l>m){let g=2*Math.sqrt(1+l-n-m);this._w=(s-u)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+f)/g}else{let g=2*Math.sqrt(1+m-n-l);this._w=(o-r)/g,this._x=(s+u)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-r*l,this._w=o*f-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),f=2*(l*e-s*r),m=2*(s*n-o*e);return this.x=e+c*u+o*m-l*f,this.y=n+c*f+l*u-s*m,this.z=r+c*m+s*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hd.copy(this).projectOnVector(t),this.sub(hd)}reflect(t){return this.sub(hd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;rt=Mf,hd=new rt,pg=new hr,Sf=class Sf{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],m=n[7],p=n[2],g=n[5],_=n[8],C=r[0],x=r[3],y=r[6],P=r[1],M=r[4],w=r[7],R=r[2],A=r[5],h=r[8];return s[0]=o*C+l*P+c*R,s[3]=o*x+l*M+c*A,s[6]=o*y+l*w+c*h,s[1]=u*C+f*P+m*R,s[4]=u*x+f*M+m*A,s[7]=u*y+f*w+m*h,s[2]=p*C+g*P+_*R,s[5]=p*x+g*M+_*A,s[8]=p*y+g*w+_*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*s*f+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=f*o-l*u,p=l*c-f*s,g=u*s-o*c,_=e*m+n*p+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/_;return t[0]=m*C,t[1]=(r*u-f*n)*C,t[2]=(l*n-r*o)*C,t[3]=p*C,t[4]=(f*e-r*c)*C,t[5]=(r*s-l*e)*C,t[6]=g*C,t[7]=(n*c-u*e)*C,t[8]=(o*e-n*s)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Sf.prototype.isMatrix3=!0;fe=Sf,dd=new fe,mg=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gg=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te=Vy();Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=Mo("canvas")),io.width=t.width,io.height=t.height;let r=io.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Or(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Or(e[n]/255)*255):e[n]=Or(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xy=0,wo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=hl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(fd(r[o].image)):s.push(fd(r[o]))}else s=fd(r);n.url=s}return e||(t.images[this.uuid]=n),n}};qy=0,pd=new rt,Vn=class i extends ur{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,r=Nn,s=jn,o=Ns,l=Yi,c=si,u=i.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=hl(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pd).x}get height(){return this.source.getSize(pd).y}get depth(){return this.source.getSize(pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=nf;Vn.DEFAULT_ANISOTROPY=1;wf=class wf{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],f=c[4],m=c[8],p=c[1],g=c[5],_=c[9],C=c[2],x=c[6],y=c[10];if(Math.abs(f-p)<.01&&Math.abs(m-C)<.01&&Math.abs(_-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+C)<.1&&Math.abs(_+x)<.1&&Math.abs(u+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,w=(g+1)/2,R=(y+1)/2,A=(f+p)/4,h=(m+C)/4,I=(_+x)/4;return M>w&&M>R?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=h/n):w>R?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=A/r,s=I/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=h/s,r=I/s),this.set(n,r,s,e),this}let P=Math.sqrt((x-_)*(x-_)+(m-C)*(m-C)+(p-f)*(p-f));return Math.abs(P)<.001&&(P=1),this.x=(x-_)/P,this.y=(m-C)/P,this.z=(p-f)/P,this.w=Math.acos((u+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wf.prototype.isVector4=!0;Xe=wf,Vc=class extends ur{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new wo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Xc=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},lu=class lu{constructor(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x)}set(t,e,n,r,s,o,l,c,u,f,m,p,g,_,C,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=f,y[10]=m,y[14]=p,y[3]=g,y[7]=_,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ro.setFromMatrixColumn(t,0).length(),s=1/ro.setFromMatrixColumn(t,1).length(),o=1/ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let p=o*f,g=o*m,_=l*f,C=l*m;e[0]=c*f,e[4]=-c*m,e[8]=u,e[1]=g+_*u,e[5]=p-C*u,e[9]=-l*c,e[2]=C-p*u,e[6]=_+g*u,e[10]=o*c}else if(t.order==="YXZ"){let p=c*f,g=c*m,_=u*f,C=u*m;e[0]=p+C*l,e[4]=_*l-g,e[8]=o*u,e[1]=o*m,e[5]=o*f,e[9]=-l,e[2]=g*l-_,e[6]=C+p*l,e[10]=o*c}else if(t.order==="ZXY"){let p=c*f,g=c*m,_=u*f,C=u*m;e[0]=p-C*l,e[4]=-o*m,e[8]=_+g*l,e[1]=g+_*l,e[5]=o*f,e[9]=C-p*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let p=o*f,g=o*m,_=l*f,C=l*m;e[0]=c*f,e[4]=_*u-g,e[8]=p*u+C,e[1]=c*m,e[5]=C*u+p,e[9]=g*u-_,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*u,_=l*c,C=l*u;e[0]=c*f,e[4]=C-p*m,e[8]=_*m+g,e[1]=m,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=g*m+_,e[10]=p-C*m}else if(t.order==="XZY"){let p=o*c,g=o*u,_=l*c,C=l*u;e[0]=c*f,e[4]=-m,e[8]=u*f,e[1]=p*m+C,e[5]=o*f,e[9]=g*m-_,e[2]=_*m-g,e[6]=l*f,e[10]=C*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yy,t,$y)}lookAt(t,e,n){let r=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Qr.crossVectors(n,ui),Qr.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Qr.crossVectors(n,ui)),Qr.normalize(),nc.crossVectors(ui,Qr),r[0]=Qr.x,r[4]=nc.x,r[8]=ui.x,r[1]=Qr.y,r[5]=nc.y,r[9]=ui.y,r[2]=Qr.z,r[6]=nc.z,r[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],m=n[5],p=n[9],g=n[13],_=n[2],C=n[6],x=n[10],y=n[14],P=n[3],M=n[7],w=n[11],R=n[15],A=r[0],h=r[4],I=r[8],z=r[12],N=r[1],W=r[5],K=r[9],b=r[13],X=r[2],it=r[6],$=r[10],Z=r[14],et=r[3],j=r[7],ut=r[11],vt=r[15];return s[0]=o*A+l*N+c*X+u*et,s[4]=o*h+l*W+c*it+u*j,s[8]=o*I+l*K+c*$+u*ut,s[12]=o*z+l*b+c*Z+u*vt,s[1]=f*A+m*N+p*X+g*et,s[5]=f*h+m*W+p*it+g*j,s[9]=f*I+m*K+p*$+g*ut,s[13]=f*z+m*b+p*Z+g*vt,s[2]=_*A+C*N+x*X+y*et,s[6]=_*h+C*W+x*it+y*j,s[10]=_*I+C*K+x*$+y*ut,s[14]=_*z+C*b+x*Z+y*vt,s[3]=P*A+M*N+w*X+R*et,s[7]=P*h+M*W+w*it+R*j,s[11]=P*I+M*K+w*$+R*ut,s[15]=P*z+M*b+w*Z+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],f=t[2],m=t[6],p=t[10],g=t[14],_=t[3],C=t[7],x=t[11],y=t[15],P=c*g-u*p,M=l*g-u*m,w=l*p-c*m,R=o*g-u*f,A=o*p-c*f,h=o*m-l*f;return e*(C*P-x*M+y*w)-n*(_*P-x*R+y*A)+r*(_*M-C*R+y*h)-s*(_*w-C*A+x*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(s*f-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],m=t[9],p=t[10],g=t[11],_=t[12],C=t[13],x=t[14],y=t[15],P=e*l-n*o,M=e*c-r*o,w=e*u-s*o,R=n*c-r*l,A=n*u-s*l,h=r*u-s*c,I=f*C-m*_,z=f*x-p*_,N=f*y-g*_,W=m*x-p*C,K=m*y-g*C,b=p*y-g*x,X=P*b-M*K+w*W+R*N-A*z+h*I;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/X;return t[0]=(l*b-c*K+u*W)*it,t[1]=(r*K-n*b-s*W)*it,t[2]=(C*h-x*A+y*R)*it,t[3]=(p*A-m*h-g*R)*it,t[4]=(c*N-o*b-u*z)*it,t[5]=(e*b-r*N+s*z)*it,t[6]=(x*w-_*h-y*M)*it,t[7]=(f*h-p*w+g*M)*it,t[8]=(o*K-l*N+u*I)*it,t[9]=(n*N-e*K-s*I)*it,t[10]=(_*A-C*w+y*P)*it,t[11]=(m*w-f*A-g*P)*it,t[12]=(l*z-o*W-c*I)*it,t[13]=(e*W-n*z+r*I)*it,t[14]=(C*M-_*R-x*P)*it,t[15]=(f*R-m*M+p*P)*it,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,f=o+o,m=l+l,p=s*u,g=s*f,_=s*m,C=o*f,x=o*m,y=l*m,P=c*u,M=c*f,w=c*m,R=n.x,A=n.y,h=n.z;return r[0]=(1-(C+y))*R,r[1]=(g+w)*R,r[2]=(_-M)*R,r[3]=0,r[4]=(g-w)*A,r[5]=(1-(p+y))*A,r[6]=(x+P)*A,r[7]=0,r[8]=(_+M)*h,r[9]=(x-P)*h,r[10]=(1-(p+C))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ro.set(r[0],r[1],r[2]).length(),l=ro.set(r[4],r[5],r[6]).length(),c=ro.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ki.copy(this);let u=1/o,f=1/l,m=1/c;return ki.elements[0]*=u,ki.elements[1]*=u,ki.elements[2]*=u,ki.elements[4]*=f,ki.elements[5]*=f,ki.elements[6]*=f,ki.elements[8]*=m,ki.elements[9]*=m,ki.elements[10]*=m,e.setFromRotationMatrix(ki),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=Ei,c=!1){let u=this.elements,f=2*s/(e-t),m=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),_,C;if(c)_=s/(o-s),C=o*s/(o-s);else if(l===Ei)_=-(o+s)/(o-s),C=-2*o*s/(o-s);else if(l===bo)_=-o/(o-s),C=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=m,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=C,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=Ei,c=!1){let u=this.elements,f=2/(e-t),m=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),_,C;if(c)_=1/(o-s),C=o/(o-s);else if(l===Ei)_=-2/(o-s),C=-(o+s)/(o-s);else if(l===bo)_=-1/(o-s),C=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=m,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=_,u[14]=C,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lu.prototype.isMatrix4=!0;Ge=lu,ro=new rt,ki=new Ge,Yy=new rt(0,0,0),$y=new rt(1,1,1),Qr=new rt,nc=new rt,ui=new rt,xg=new Ge,yg=new hr,dr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],m=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yg.setFromEuler(this),this.setFromQuaternion(yg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER="XYZ";Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zy=0,_g=new rt,so=new hr,Lr=new Ge,ic=new rt,va=new rt,Jy=new rt,Ky=new hr,vg=new rt(1,0,0),bg=new rt(0,1,0),Mg=new rt(0,0,1),Sg={type:"added"},Qy={type:"removed"},oo={type:"childadded",child:null},md={type:"childremoved",child:null},gd=!0,xd=!0,Xn=class i extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=hl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new dr,n=new hr,r=new rt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new fe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=gd,this.matrixWorldAutoUpdate=xd,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return so.setFromAxisAngle(t,e),this.quaternion.multiply(so),this}rotateOnWorldAxis(t,e){return so.setFromAxisAngle(t,e),this.quaternion.premultiply(so),this}rotateX(t){return this.rotateOnAxis(vg,t)}rotateY(t){return this.rotateOnAxis(bg,t)}rotateZ(t){return this.rotateOnAxis(Mg,t)}translateOnAxis(t,e){return _g.copy(t).applyQuaternion(this.quaternion),this.position.add(_g.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vg,t)}translateY(t){return this.translateOnAxis(bg,t)}translateZ(t){return this.translateOnAxis(Mg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ic.copy(t):ic.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(va,ic,this.up):Lr.lookAt(ic,va,this.up),this.quaternion.setFromRotationMatrix(Lr),r&&(Lr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(Lr),this.quaternion.premultiply(so.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sg),oo.child=t,this.dispatchEvent(oo),oo.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qy),md.child=t,this.dispatchEvent(md),md.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sg),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,Jy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Ky,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let m=c[u];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),f=o(t.images),m=o(t.shapes),p=o(t.skeletons),g=o(t.animations),_=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xd=t}};Xn.DEFAULT_UP=new rt(0,1,0);ri=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jy={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let C of t.hand.values()){let x=e.getJointPose(C,n),y=this._getHandJoint(u,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let f=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],p=f.position.distanceTo(m.position),g=.02,_=.005;u.inputState.pinching&&p>g+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=g-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jy)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ws={h:0,s:0,l:0};re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Te.workingColorSpace){if(t=Hy(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=yd(o,s,t+1/3),this.g=yd(o,s,t),this.b=yd(o,s,t-1/3)}return Te.colorSpaceToWorking(this,r),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Te.workingToColorSpace(Wn.copy(this),t),Math.round(we(Wn.r*255,0,255))*65536+Math.round(we(Wn.g*255,0,255))*256+Math.round(we(Wn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,f=(l+o)/2;if(l===o)c=0,u=0;else{let m=o-l;switch(u=f<=.5?m/(o+l):m/(2-o-l),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=dn){Te.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,r=Wn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(ws),zi.s===0&&(zi.h=ws.h),ws.s===0&&(ws.h=zi.h);let n=ud(zi.h,ws.h,e),r=ud(zi.s,ws.s,e),s=ud(zi.l,ws.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new re;re.NAMES=A0;Cs=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new rt,Dr=new rt,_d=new rt,Nr=new rt,ao=new rt,lo=new rt,wg=new rt,vd=new rt,bd=new rt,Md=new rt,Sd=new Xe,wd=new Xe,Td=new Xe,La=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Hi.subVectors(t,e),r.cross(Hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Hi.subVectors(r,e),Dr.subVectors(n,e),_d.subVectors(t,e);let o=Hi.dot(Hi),l=Hi.dot(Dr),c=Hi.dot(_d),u=Dr.dot(Dr),f=Dr.dot(_d),m=o*u-l*l;if(m===0)return s.set(0,0,0),null;let p=1/m,g=(u*c-l*f)*p,_=(o*f-l*c)*p;return s.set(1-g-_,_,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Nr)===null?!1:Nr.x>=0&&Nr.y>=0&&Nr.x+Nr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,Nr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Nr.x),c.addScaledVector(o,Nr.y),c.addScaledVector(l,Nr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Sd.setScalar(0),wd.setScalar(0),Td.setScalar(0),Sd.fromBufferAttribute(t,e),wd.fromBufferAttribute(t,n),Td.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Sd,s.x),o.addScaledVector(wd,s.y),o.addScaledVector(Td,s.z),o}static isFrontFacing(t,e,n,r){return Hi.subVectors(n,e),Dr.subVectors(t,e),Hi.cross(Dr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),Hi.cross(Dr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;ao.subVectors(r,n),lo.subVectors(s,n),vd.subVectors(t,n);let c=ao.dot(vd),u=lo.dot(vd);if(c<=0&&u<=0)return e.copy(n);bd.subVectors(t,r);let f=ao.dot(bd),m=lo.dot(bd);if(f>=0&&m<=f)return e.copy(r);let p=c*m-f*u;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(ao,o);Md.subVectors(t,s);let g=ao.dot(Md),_=lo.dot(Md);if(_>=0&&g<=_)return e.copy(s);let C=g*u-c*_;if(C<=0&&u>=0&&_<=0)return l=u/(u-_),e.copy(n).addScaledVector(lo,l);let x=f*_-g*m;if(x<=0&&m-f>=0&&g-_>=0)return wg.subVectors(s,r),l=(m-f)/(m-f+(g-_)),e.copy(r).addScaledVector(wg,l);let y=1/(x+C+p);return o=C*y,l=p*y,e.copy(n).addScaledVector(ao,o).addScaledVector(lo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fr=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(s,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ba),sc.subVectors(this.max,ba),co.subVectors(t.a,ba),uo.subVectors(t.b,ba),ho.subVectors(t.c,ba),!Ed(t_,co,uo,ho,sc)))return!1;jr.subVectors(uo,co),ts.subVectors(ho,uo),Ts.subVectors(co,ho);let e=[0,-jr.z,jr.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,jr.z,0,-jr.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-jr.y,jr.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return Ed(e,co,uo,ho,sc)?(oc.crossVectors(jr,ts),e=[oc.x,oc.y,oc.z],Ed(e,co,uo,ho,sc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ur=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Wi=new rt,rc=new fr,co=new rt,uo=new rt,ho=new rt,jr=new rt,ts=new rt,Ts=new rt,ba=new rt,sc=new rt,oc=new rt,Es=new rt,t_=[1,0,0,0,1,0,0,0,1];xn=new rt,ac=new de,e_=0,Vi=class extends ur{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=M0,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?gf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wy(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gy(t,this.array)}},Da=class extends Vi{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Na=class extends Vi{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Un=class extends Vi{constructor(t,e,n){super(new Float32Array(t),e,n)}},n_=new fr,Ma=new rt,Ad=new rt,ns=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n_.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ma,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Ad)),this.expandByPoint(Ma.copy(t.center).sub(Ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i_=0,Ti=new Ge,Rd=new Xn,fo=new rt,hi=new fr,Sa=new fr,ar=new rt,lc=new rt,cc=new rt,pr=class i extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=hl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(By(t)?Na:Da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new fe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,n){return Ti.makeTranslation(t,e,n),this.applyMatrix4(Ti),this}scale(t,e,n){return Ti.makeScale(t,e,n),this.applyMatrix4(Ti),this}lookAt(t){return Rd.lookAt(t),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Un(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];hi.setFromBufferAttribute(s),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,hi.min),cc.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Sa.setFromBufferAttribute(l),this.morphTargetsRelative?(lc.addVectors(hi.min,Sa.min),cc.addVectors(hi.max,Sa.max),hi.expandByPoint(lc),hi.expandByPoint(cc)):(hi.expandByPoint(Sa.min),hi.expandByPoint(Sa.max))}hi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)ar.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ar));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)ar.fromBufferAttribute(l,u),c&&(fo.fromBufferAttribute(t,u),ar.add(fo)),r=Math.max(r,n.distanceToSquared(ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let z=0;z<n.count;z++)l[z]=new rt,c[z]=new rt;let f=new rt,m=new rt,p=new rt,g=new de,_=new de,C=new de,x=new rt,y=new rt;function P(z,N,W){u[z]=u[N]=u[W]=1,f.fromBufferAttribute(n,z),m.fromBufferAttribute(n,N),p.fromBufferAttribute(n,W),g.fromBufferAttribute(s,z),_.fromBufferAttribute(s,N),C.fromBufferAttribute(s,W),m.sub(f),p.sub(f),_.sub(g),C.sub(g);let K=1/(_.x*C.y-C.x*_.y);isFinite(K)&&(x.copy(m).multiplyScalar(C.y).addScaledVector(p,-_.y).multiplyScalar(K),y.copy(p).multiplyScalar(_.x).addScaledVector(m,-C.x).multiplyScalar(K),l[z].add(x),l[N].add(x),l[W].add(x),c[z].add(y),c[N].add(y),c[W].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,N=M.length;z<N;++z){let W=M[z],K=W.start,b=W.count;for(let X=K,it=Math.min(t.count,K+b);X<it;X+=3)P(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let w=new rt,R=new rt,A=new rt,h=new rt;function I(z){A.fromBufferAttribute(r,z),h.copy(A);let N=l[z];w.copy(N),w.sub(A.multiplyScalar(A.dot(N))).normalize(),w.lengthSq()===0&&(Math.abs(h.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(h,w).normalize()),R.crossVectors(h,N);let K=R.dot(c[z])<0?-1:1;o.setXYZW(z,w.x,w.y,w.z,K)}for(let z=0,N=n.count;z<N;++z)u[z]&&I(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new rt,s=new rt,o=new rt,l=new rt,c=new rt,u=new rt,f=new rt,m=new rt;if(t)for(let p=0,g=t.count;p<g;p+=3){let _=t.getX(p+0),C=t.getX(p+1),x=t.getX(p+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,C),o.fromBufferAttribute(e,x),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,x),l.add(f),c.add(f),u.add(f),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,s),m.subVectors(r,s),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ar.fromBufferAttribute(t,e),ar.normalize(),t.setXYZ(e,ar.x,ar.y,ar.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,m=l.normalized,p=new u.constructor(c.length*f),g=0,_=0;for(let C=0,x=c.length;C<x;C++){l.isInterleavedBufferAttribute?g=c[C]*l.data.stride+l.offset:g=c[C]*f;for(let y=0;y<f;y++)p[_++]=u[g++]}return new Vi(p,f,m)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,m=u.length;f<m;f++){let p=u[f],g=t(p,n);c.push(g)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let m=0,p=u.length;m<p;m++){let g=u[m];f.push(g.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],m=s[u];for(let p=0,g=m.length;p<g;p++)f.push(m[p].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cd=new rt,r_=new rt,s_=new fe,Gi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Cd.subVectors(n,e).cross(r_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Cd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s_.getNormalMatrix(t),r=this.coplanarPoint(Cd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o_=0,Br=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=hl(),this.name="",this.type="Material",this.blending=Lo,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=Zd,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=g0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pc,this.stencilZFail=Pc,this.stencilZPass=Pc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fr=new rt,Id=new rt,uc=new rt,hc=new rt,qc=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fr.copy(this.origin).addScaledVector(this.direction,e),Fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Id.copy(t).add(e).multiplyScalar(.5),uc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(Id);let s=t.distanceTo(e)*.5,o=-this.direction.dot(uc),l=hc.dot(this.direction),c=-hc.dot(uc),u=hc.lengthSq(),f=Math.abs(1-o*o),m,p,g,_;if(f>0)if(m=o*c-l,p=o*l-c,_=s*f,m>=0)if(p>=-_)if(p<=_){let C=1/f;m*=C,p*=C,g=m*(m+o*p+2*l)+p*(o*m+p+2*c)+u}else p=s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;else p=-s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;else p<=-_?(m=Math.max(0,-(-o*s+l)),p=m>0?-s:Math.min(Math.max(-s,-c),s),g=-m*m+p*(p+2*c)+u):p<=_?(m=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+u):(m=Math.max(0,-(o*s+l)),p=m>0?s:Math.min(Math.max(-s,-c),s),g=-m*m+p*(p+2*c)+u);else p=o>0?-s:s,m=Math.max(0,-(o*p+l)),g=-m*m+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Id).addScaledVector(uc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Fr.subVectors(t.center,this.origin);let n=Fr.dot(this.direction),r=Fr.dot(Fr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,r=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,r=(t.min.x-p.x)*u),f>=0?(s=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(s=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(l=(t.min.z-p.z)*m,c=(t.max.z-p.z)*m):(l=(t.max.z-p.z)*m,c=(t.min.z-p.z)*m),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Fr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,m=t.x-o.x,p=t.y-o.y,g=t.z-o.z,_=e.x-o.x,C=e.y-o.y,x=e.z-o.z,y=n.x-o.x,P=n.y-o.y,M=n.z-o.z,w=Math.abs(c),R=Math.abs(u),A=Math.abs(f),h,I,z,N,W,K,b,X,it,$,Z,et;if(w>=R&&w>=A?(z=c,K=m,it=_,et=y,c>=0?(h=u,I=f,N=p,W=g,b=C,X=x,$=P,Z=M):(h=f,I=u,N=g,W=p,b=x,X=C,$=M,Z=P)):R>=A?(z=u,K=p,it=C,et=P,u>=0?(h=f,I=c,N=g,W=m,b=x,X=_,$=M,Z=y):(h=c,I=f,N=m,W=g,b=_,X=x,$=y,Z=M)):(z=f,K=g,it=x,et=M,f>=0?(h=c,I=u,N=m,W=p,b=_,X=C,$=y,Z=P):(h=u,I=c,N=p,W=m,b=C,X=_,$=P,Z=y)),z===0)return null;let j=h/z,ut=I/z,vt=1/z,Lt=N-j*K,ee=W-ut*K,lt=b-j*it,at=X-ut*it,Vt=$-j*et,Yt=Z-ut*et,Nt=Vt*at-Yt*lt,ue=Lt*Yt-ee*Vt,je=lt*ee-at*Lt;if(r){if(Nt<0||ue<0||je<0)return null}else if((Nt<0||ue<0||je<0)&&(Nt>0||ue>0||je>0))return null;let _t=Nt+ue+je;if(_t===0)return null;let De=vt*(Nt*K+ue*it+je*et);return(_t>0?De<0:De>0)?null:this.at(De/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends Br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tg=new Ge,As=new qc,dc=new ns,Eg=new rt,fc=new rt,pc=new rt,mc=new rt,Ag=new rt,Rg=new rt,Cg=new rt,gc=new de,xc=new de,yc=new de,Pd=new Xe,_c=new Xe,Ig=new rt,vc=new rt,an=class extends Xn{constructor(t=new pr,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){_c.setScalar(0);for(let u=0,f=o.length;u<f;u++){let m=c[u];m!==0&&(Pd.fromBufferAttribute(o[u],e),l?_c.addScaledVector(Pd,m):_c.addScaledVector(Pd.sub(n),m))}n.add(_c)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),As.copy(t.ray).recast(t.near),!(dc.containsPoint(As.origin)===!1&&(As.intersectSphere(dc,Eg)===null||As.origin.distanceToSquared(Eg)>(t.far-t.near)**2))&&(Tg.copy(s).invert(),As.copy(t.ray).applyMatrix4(Tg),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,m=s.attributes.normal,p=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,C=p.length;_<C;_++){let x=p[_],y=o[x.materialIndex],P=Math.max(x.start,g.start),M=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let w=P,R=M;w<R;w+=3){let A=l.getX(w),h=l.getX(w+1),I=l.getX(w+2);r=bc(this,y,t,n,u,f,m,A,h,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),C=Math.min(l.count,g.start+g.count);for(let x=_,y=C;x<y;x+=3){let P=l.getX(x),M=l.getX(x+1),w=l.getX(x+2);r=bc(this,o,t,n,u,f,m,P,M,w),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,C=p.length;_<C;_++){let x=p[_],y=o[x.materialIndex],P=Math.max(x.start,g.start),M=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let w=P,R=M;w<R;w+=3){let A=w,h=w+1,I=w+2;r=bc(this,y,t,n,u,f,m,A,h,I),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let _=Math.max(0,g.start),C=Math.min(c.count,g.start+g.count);for(let x=_,y=C;x<y;x+=3){let P=x,M=x+1,w=x+2;r=bc(this,o,t,n,u,f,m,P,M,w),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};Ua=class extends Vn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=rn,f=rn,m,p){super(null,o,l,c,u,f,r,s,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fa=class extends Vi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new Ge,Pg=new Ge,Mc=[],Lg=new fr,l_=new Ge,wa=new an,Ta=new ns,Oa=class extends an{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,l_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),Lg.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(Lg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,po),Ta.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),t.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,po),Pg.multiplyMatrices(n,po),wa.matrixWorld=Pg,wa.raycast(t,Mc);for(let o=0,l=Mc.length;o<l;o++){let c=Mc[o];c.instanceId=s,c.object=this,e.push(c)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ua(new Float32Array(r*this.count),r,this.count,mu,pi));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new ns,c_=new de(.5,.5),Sc=new rt,rs=class{constructor(t=new Gi,e=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],m=s[5],p=s[6],g=s[7],_=s[8],C=s[9],x=s[10],y=s[11],P=s[12],M=s[13],w=s[14],R=s[15];if(r[0].setComponents(u-o,g-f,y-_,R-P).normalize(),r[1].setComponents(u+o,g+f,y+_,R+P).normalize(),r[2].setComponents(u+l,g+m,y+C,R+M).normalize(),r[3].setComponents(u-l,g-m,y-C,R-M).normalize(),n)r[4].setComponents(c,p,x,w).normalize(),r[5].setComponents(u-c,g-p,y-x,R-w).normalize();else if(r[4].setComponents(u-c,g-p,y-x,R-w).normalize(),e===Ei)r[5].setComponents(u+c,g+p,y+x,R+w).normalize();else if(e===bo)r[5].setComponents(c,p,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=c_.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Sc.x=r.normal.x>0?t.max.x:t.min.x,Sc.y=r.normal.y>0?t.max.y:t.min.y,Sc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dg=new Ge,Yc=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Dg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new rs),n[r].setFromProjectionMatrix(Dg,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new rs),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Ba=class extends Vn{constructor(t=[],e=Hr,n,r,s,o,l,c,u,f){super(t,e,n,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},mr=class extends Vn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},kr=class extends Vn{constructor(t,e,n=Xi,r,s,o,l=rn,c=rn,u,f=cr,m=1){if(f!==cr&&f!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,r,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ka=class extends kr{constructor(t,e=Xi,n=Hr,r,s,o=rn,l=rn,c,u=cr){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,r,s,o,l,c,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ss=class i extends pr{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],m=[],p=0,g=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Un(u,3)),this.setAttribute("normal",new Un(f,3)),this.setAttribute("uv",new Un(m,2));function _(C,x,y,P,M,w,R,A,h,I,z){let N=w/h,W=R/I,K=w/2,b=R/2,X=A/2,it=h+1,$=I+1,Z=0,et=0,j=new rt;for(let ut=0;ut<$;ut++){let vt=ut*W-b;for(let Lt=0;Lt<it;Lt++){let ee=Lt*N-K;j[C]=ee*P,j[x]=vt*M,j[y]=X,u.push(j.x,j.y,j.z),j[C]=0,j[x]=0,j[y]=A>0?1:-1,f.push(j.x,j.y,j.z),m.push(Lt/h),m.push(1-ut/I),Z+=1}}for(let ut=0;ut<I;ut++)for(let vt=0;vt<h;vt++){let Lt=p+vt+it*ut,ee=p+vt+it*(ut+1),lt=p+(vt+1)+it*(ut+1),at=p+(vt+1)+it*ut;c.push(Lt,ee,at),c.push(ee,lt,at),et+=6}l.addGroup(g,et,z),g+=et,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};kd=class{static triangulate(t,e,n=2){return u_(t,e,n)}},Va=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Ug(t),Fg(n,t);let o=t.length;e.forEach(Ug);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Fg(n,e[c]);let l=kd.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Xa=class i extends pr{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,m=t/l,p=e/c,g=[],_=[],C=[],x=[];for(let y=0;y<f;y++){let P=y*p-o;for(let M=0;M<u;M++){let w=M*m-s;_.push(w,-P,0),C.push(0,0,1),x.push(M/l),x.push(1-y/c)}}for(let y=0;y<c;y++)for(let P=0;P<l;P++){let M=P+u*y,w=P+u*(y+1),R=P+1+u*(y+1),A=P+1+u*y;g.push(M,w,A),g.push(w,R,A)}this.setIndex(g),this.setAttribute("position",new Un(_,3)),this.setAttribute("normal",new Un(C,3)),this.setAttribute("uv",new Un(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};L0={clone:Fs,merge:Yn},R_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gr=class extends Br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=A_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(r.value);break;case"v2":this.uniforms[n].value=new de().fromArray(r.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Xe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$c=class extends gr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zr=class extends Br{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qa=class extends zr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ya=class extends Br{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=uu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zc=class extends Br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};os=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends os{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Ud:s=t,l=2*e-n;break;case Fd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ud:o=t,c=2*n-e;break;case Fd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,g=this._weightNext,_=(n-e)/(r-e),C=_*_,x=C*_,y=-p*x+2*p*C-p*_,P=(1+p)*x+(-1.5-2*p)*C+(-.5+p)*_+1,M=(-1-g)*x+(1.5+g)*C+.5*_,w=g*x-g*C;for(let R=0;R!==l;++R)s[R]=y*o[f+R]+P*o[u+R]+M*o[c+R]+w*o[m+R];return s}},Qc=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),m=1-f;for(let p=0;p!==l;++p)s[p]=o[u+p]*m+o[c+p]*f;return s}},jc=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},tu=class extends os{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,m=this.outTangents;if(!f||!m){let _=(n-e)/(r-e),C=1-_;for(let x=0;x!==l;++x)s[x]=o[u+x]*C+o[c+x]*_;return s}let p=l*2,g=t-1;for(let _=0;_!==l;++_){let C=o[u+_],x=o[c+_],y=g*p+_*2,P=m[y],M=m[y+1],w=t*p+_*2,R=f[w],A=f[w+1],h=P_(n,e,P,R,r);s[_]=D0(h,C,M,A,x)}return s}};fi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ec(t.settings)&&(n.settings={inTangents:mo(t.settings.inTangents,Array),outTangents:mo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Ic:e=this.InterpolantFactoryMethodSmooth;break;case Dd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Ic;case this.InterpolantFactoryMethodBezier:return Dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ec(this.settings)&&(Bg(this.settings.inTangents,t),Bg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ec(this.settings)&&(kg(this.settings.inTangents,t),kg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){se("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){se("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&zy(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){se("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ic,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let m=l*n,p=m-n,g=m+n;for(let _=0;_!==n;++_){let C=e[m+_];if(C!==e[p+_]||C!==e[g+_]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let m=l*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[m+g]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ec(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Hc;as=class extends fi{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Aa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;eu=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};eu.prototype.ValueTypeName="color";nu=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};nu.prototype.ValueTypeName="number";iu=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)hr.slerpFlat(s,0,o,u-l,o,u,c);return s}},$a=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;ls=class extends fi{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Aa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;ru=class extends fi{constructor(t,e,n,r){super(t,e,n,r)}};ru.prototype.ValueTypeName="vector";Lc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(zg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!zg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};su=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,m){return u.push(f,m),this},this.removeHandler=function(f){let m=u.indexOf(f);return m!==-1&&u.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=u.length;m<p;m+=2){let g=u[m],_=u[m+1];if(g.global&&(g.lastIndex=0),g.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},N0=new su,Ao=class{constructor(t){this.manager=t!==void 0?t:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";go=new WeakMap,ou=class extends Ao{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Lc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let m=go.get(o);m===void 0&&(m=[],go.set(o,m)),m.push({onLoad:e,onError:r})}return o}let l=Mo("img");function c(){f(),e&&e(this);let m=go.get(this)||[];for(let p=0;p<m.length;p++){let g=m[p];g.onLoad&&g.onLoad(this)}go.delete(this),s.manager.itemEnd(t)}function u(m){f(),r&&r(m),Lc.remove(`image:${t}`);let p=go.get(this)||[];for(let g=0;g<p.length;g++){let _=p[g];_.onError&&_.onError(m)}go.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Lc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},Za=class extends Ao{constructor(t){super(t)}load(t,e,n,r){let s=new Vn,o=new ou(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Ro=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ja=class extends Ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ld=new Ge,Hg=new rt,Wg=new rt,Ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hg),Wg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Ld.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ld,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===bo||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new rt,Rc=new hr,lr=new rt,Qa=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Rc,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,lr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ac,Rc,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Rc,lr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},es=new rt,Gg=new de,Vg=new de,Gn=class extends Qa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(cd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Gg,Vg),e.subVectors(Vg,Gg)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cd*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zd=class extends Ka{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Ps=class extends Ro{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ja=class extends Qa{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hd=class extends Ka{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new Hd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},xo=-90,yo=1,Io=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(xo,yo,t,e);r.layers=this.layers,this.add(r);let s=new Gn(xo,yo,t,e);s.layers=this.layers,this.add(s);let o=new Gn(xo,yo,t,e);o.layers=this.layers,this.add(o);let l=new Gn(xo,yo,t,e);l.layers=this.layers,this.add(l);let c=new Gn(xo,yo,t,e);c.layers=this.layers,this.add(c);let u=new Gn(xo,yo,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,r),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,p,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},au=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},yf="\\[\\]\\.:\\/",L_=new RegExp("["+yf+"]","g"),_f="[^"+yf+"]",D_="[^"+yf.replace("\\.","")+"]",N_=/((?:WC+[\/:])*)/.source.replace("WC",_f),U_=/(WCOD+)?/.source.replace("WCOD",D_),F_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_f),O_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_f),B_=new RegExp("^"+N_+U_+F_+O_+"$"),k_=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Wd=class{constructor(t,e,n){let r=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(t){let e=B_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);k_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(e.objectIndex)||Cc.includes(r)||Cc.includes(s)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;se("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Wd;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];o1=new Float32Array(1),Tf=class Tf{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Tf.prototype.isMatrix2=!0;Gd=Tf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function nx(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function W_(i){let t=new WeakMap;function e(c,u){let f=c.array,m=c.usage,p=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,m),c.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,u,f){let m=u.array,p=u.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,m);else{p.sort(r);let g=0;for(let _=1;_<p.length;_++){let C=p[g],x=p[_];x.start<=C.start+C.count+1?C.count=Math.max(C.count,x.start+x.count-C.start):(++g,p[g]=x)}p.length=g+1;for(let _=0,C=p.length;_<C;_++){let x=p[_];i.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let m=t.get(c);(!m||m.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}function ju(i,t,e){return new pl(i,{minFilter:Ns,generateMipmaps:t,type:qi,colorSpace:Ra,depthBuffer:e})}function Fo(i,t,e){return new gr({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Fn,blending:Ls,depthTest:!1,depthWrite:!1})}function U0(i){return Fo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function F0(i){return Fo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function wM(){return Fo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function EM(i,t,e,n,r,s){let o=new re(0),l=r===!0?0:1,c,u,f=null,m=0,p=null,g=new WeakMap,_=null;function C(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let h=A.mapping;(h===Hr||h===cs||h===nl||h===il)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(R):A=t.get(A)}return A}function x(R){let A=R.background,h=g.get(R);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},g.set(R,h));let I=R.backgroundBlurriness;if(h.texture!==A||h.version!==A.pmremVersion||h.blurriness!==I){let z=A.image;if(!(z&&(A.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;_===null&&(_=new Cf(i)),h.renderTarget=_.fromTexture(A,I,h.renderTarget),h.texture!==A&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),A.addEventListener("dispose",h.onTextureDispose),h.texture=A),h.version=A.pmremVersion,h.blurriness=I}return h.renderTarget.texture}function y(R){let A=!1,h=C(R);h===null?M(o,l):h&&h.isColor&&(M(h,1),A=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,s):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(R,A){let h=C(A);h&&h.isCubeTexture?(u===void 0&&(u=new an(new ss(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:Fs(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,z,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(TM.makeRotationFromEuler(A.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ix),u.material.toneMapped=Te.getTransfer(h.colorSpace)!==Oe,(f!==h||m!==h.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=h,m=h.version,p=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new an(new Xa(2,2),new gr({name:"BackgroundMaterial",uniforms:Fs(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Te.getTransfer(h.colorSpace)!==Oe,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||m!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=h,m=h.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function M(R,A){R.getRGB(Ju,xf(i)),e.buffers.color.setClear(Ju.r,Ju.g,Ju.b,A,s)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),l=A,M(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,M(o,l)},render:y,addToRenderList:P,dispose:w}}function AM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function l(W,K,b,X,it){let $=!1,Z=m(W,X,b,K);s!==Z&&(s=Z,u(s.object)),$=g(W,X,b,it),$&&_(W,X,b,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,w(W,K,b,X),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function u(W){return i.bindVertexArray(W)}function f(W){return i.deleteVertexArray(W)}function m(W,K,b,X){let it=X.wireframe===!0,$=n[K.id];$===void 0&&($={},n[K.id]=$);let Z=W.isInstancedMesh===!0?W.id:0,et=$[Z];et===void 0&&(et={},$[Z]=et);let j=et[b.id];j===void 0&&(j={},et[b.id]=j);let ut=j[it];return ut===void 0&&(ut=p(c()),j[it]=ut),ut}function p(W){let K=[],b=[],X=[];for(let it=0;it<e;it++)K[it]=0,b[it]=0,X[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:b,attributeDivisors:X,object:W,attributes:{},index:null}}function g(W,K,b,X){let it=s.attributes,$=K.attributes,Z=0,et=b.getAttributes();for(let j in et)if(et[j].location>=0){let vt=it[j],Lt=$[j];if(Lt===void 0&&(j==="instanceMatrix"&&W.instanceMatrix&&(Lt=W.instanceMatrix),j==="instanceColor"&&W.instanceColor&&(Lt=W.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==X}function _(W,K,b,X){let it={},$=K.attributes,Z=0,et=b.getAttributes();for(let j in et)if(et[j].location>=0){let vt=$[j];vt===void 0&&(j==="instanceMatrix"&&W.instanceMatrix&&(vt=W.instanceMatrix),j==="instanceColor"&&W.instanceColor&&(vt=W.instanceColor));let Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),it[j]=Lt,Z++}s.attributes=it,s.attributesNum=Z,s.index=X}function C(){let W=s.newAttributes;for(let K=0,b=W.length;K<b;K++)W[K]=0}function x(W){y(W,0)}function y(W,K){let b=s.newAttributes,X=s.enabledAttributes,it=s.attributeDivisors;b[W]=1,X[W]===0&&(i.enableVertexAttribArray(W),X[W]=1),it[W]!==K&&(i.vertexAttribDivisor(W,K),it[W]=K)}function P(){let W=s.newAttributes,K=s.enabledAttributes;for(let b=0,X=K.length;b<X;b++)K[b]!==W[b]&&(i.disableVertexAttribArray(b),K[b]=0)}function M(W,K,b,X,it,$,Z){Z===!0?i.vertexAttribIPointer(W,K,b,it,$):i.vertexAttribPointer(W,K,b,X,it,$)}function w(W,K,b,X){C();let it=X.attributes,$=b.getAttributes(),Z=K.defaultAttributeValues;for(let et in $){let j=$[et];if(j.location>=0){let ut=it[et];if(ut===void 0&&(et==="instanceMatrix"&&W.instanceMatrix&&(ut=W.instanceMatrix),et==="instanceColor"&&W.instanceColor&&(ut=W.instanceColor)),ut!==void 0){let vt=ut.normalized,Lt=ut.itemSize,ee=t.get(ut);if(ee===void 0)continue;let lt=ee.buffer,at=ee.type,Vt=ee.bytesPerElement,Yt=at===i.INT||at===i.UNSIGNED_INT||ut.gpuType===du;if(ut.isInterleavedBufferAttribute){let Nt=ut.data,ue=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,je=ut.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)y(j.location+_t,Nt.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let _t=0;_t<j.locationSize;_t++)x(j.location+_t);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let _t=0;_t<j.locationSize;_t++)M(j.location+_t,Lt/j.locationSize,at,vt,ue*Vt,(je+Lt/j.locationSize*_t)*Vt,Yt)}else{if(ut.isInstancedBufferAttribute){for(let Nt=0;Nt<j.locationSize;Nt++)y(j.location+Nt,ut.meshPerAttribute);W.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)x(j.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Nt=0;Nt<j.locationSize;Nt++)M(j.location+Nt,Lt/j.locationSize,at,vt,Lt*Vt,Lt/j.locationSize*Nt*Vt,Yt)}}else if(Z!==void 0){let vt=Z[et];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(j.location,vt);break;case 3:i.vertexAttrib3fv(j.location,vt);break;case 4:i.vertexAttrib4fv(j.location,vt);break;default:i.vertexAttrib1fv(j.location,vt)}}}}P()}function R(){z();for(let W in n){let K=n[W];for(let b in K){let X=K[b];for(let it in X){let $=X[it];for(let Z in $)f($[Z].object),delete $[Z];delete X[it]}}delete n[W]}}function A(W){if(n[W.id]===void 0)return;let K=n[W.id];for(let b in K){let X=K[b];for(let it in X){let $=X[it];for(let Z in $)f($[Z].object),delete $[Z];delete X[it]}}delete n[W.id]}function h(W){for(let K in n){let b=n[K];for(let X in b){let it=b[X];if(it[W.id]===void 0)continue;let $=it[W.id];for(let Z in $)f($[Z].object),delete $[Z];delete it[W.id]}}}function I(W){for(let K in n){let b=n[K],X=W.isInstancedMesh===!0?W.id:0,it=b[X];if(it!==void 0){for(let $ in it){let Z=it[$];for(let et in Z)f(Z[et].object),delete Z[et];delete it[$]}delete b[X],Object.keys(b).length===0&&delete n[K]}}}function z(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:z,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:I,releaseStatesOfProgram:h,initAttributes:C,enableAttribute:x,disableUnusedAttributes:P}}function RM(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function CM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Yi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let I=h===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==si&&h!==pi&&!I&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(ae("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:P,maxVaryings:M,maxFragmentUniforms:w,maxSamples:R,samples:A}}function IM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Gi,l=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let g=m.length!==0||p||n!==0||r;return r=p,n=m.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,g){let _=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,y=i.get(m);if(!r||_===null||_.length===0||s&&!x)s?f(null):u();else{let P=s?0:n,M=P*4,w=y.clippingState||null;c.value=w,w=f(_,p,M,g);for(let R=0;R!==M;++R)w[R]=e[R];y.clippingState=w,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=P}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,g,_){let C=m!==null?m.length:0,x=null;if(C!==0){if(x=c.value,_!==!0||x===null){let y=g+C*4,P=p.matrixWorldInverse;l.getNormalMatrix(P),(x===null||x.length<y)&&(x=new Float32Array(y));for(let M=0,w=g;M!==C;++M,w+=4)o.copy(m[M]).applyMatrix4(P,l),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,x}}function FM(){return Fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rx}u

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
	`)}function OM(){return Fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sx}},`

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
	`)}function BM(){return Fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LM}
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
	`)}function kM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===nl||g===il)if(t.has(p)){let _=t.get(p).texture;return l(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let C=new pl(_.height);return C.fromEquirectangularTexture(i,p),t.set(p,C),p.addEventListener("dispose",u),l(C.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,_=g===nl||g===il,C=g===Hr||g===cs;if(_||C){let x=e.get(p),y=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Uo(i)),x=_?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let P=p.image;return _&&P&&P.height>0||C&&P&&c(P)?(n===null&&(n=new Uo(i)),x=_?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",f),x.texture):null}}}return p}function l(p,g){return g===nl?p.mapping=Hr:g===il&&(p.mapping=cs),p}function c(p){let g=0,_=6;for(let C=0;C<_;C++)p[C]!==void 0&&g++;return g===_}function u(p){let g=p.target;g.removeEventListener("dispose",u);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(p){let g=p.target;g.removeEventListener("dispose",f);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function zM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ai("WebGLRenderer: "+n+" extension not supported."),r}}}function HM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function l(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",l),delete r[_.id],o.unregister(_);let C=s.get(_);C&&(t.remove(C),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function u(_,C){return r[C.id]!==void 0||(C.addEventListener("dispose",l),r[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function f(_){let C=_.attributes;for(let x in C)t.update(C[x],i.ARRAY_BUFFER)}function m(_){let C=_.index,x=_.attributes.position,y=0;if(x===void 0)return;let P=C!==null?C.count:x.count-1,M=x.count>=65535?Na:Da,w=new M(Math.ceil(P/3)*6,1),R=w.array;if(C!==null){let h=C.array;y=C.version;for(let I=0,z=0;I<P;I+=3){let N=h[I+0],W=h[I+1],K=h[I+2];R[z++]=N,R[z++]=W,R[z++]=W,R[z++]=K,R[z++]=K,R[z++]=N}}else{y=x.version;for(let h=0,I=0;h<P;h+=3){let z=h+0,N=h+1,W=h+2;R[I++]=z,R[I++]=N,R[I++]=N,R[I++]=W,R[I++]=W,R[I++]=z}}w.version=y;let A=s.get(_);A&&t.remove(A),s.set(_,w)}function p(_){let C=s.get(_);if(C){let x=_.index;x!==null&&C.version<x.version&&m(_)}else m(_);return s.get(_)}function g(){for(let _ in r){let C=r[_].deref();C!==void 0&&c(C)}}return{get:u,update:f,getWireframeAttribute:p,dispose:g}}function WM(i,t,e){let n;function r(m){n=m}let s,o;function l(m){s=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,s,m*o),e.update(p,n,1)}function u(m,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,m*o,g),e.update(p,n,g))}function f(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,m,0,g);let C=0;for(let x=0;x<g;x++)C+=p[x];e.update(C,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function GM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function VM(i,t,e){let n=new WeakMap,r=new Xe;function s(o,l,c){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=f!==void 0?f.length:0,p=n.get(l);if(p===void 0||p.count!==m){let z=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",z)};p!==void 0&&p.texture.dispose();let g=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],M=0;g===!0&&(M=1),_===!0&&(M=2),C===!0&&(M=3);let w=l.attributes.position.count*M,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let A=new Float32Array(w*R*4*m),h=new Ia(A,w,R,m);h.type=pi,h.needsUpdate=!0;let I=M*4;for(let N=0;N<m;N++){let W=x[N],K=y[N],b=P[N],X=w*R*4*N;for(let it=0;it<W.count;it++){let $=it*I;g===!0&&(r.fromBufferAttribute(W,it),A[X+$+0]=r.x,A[X+$+1]=r.y,A[X+$+2]=r.z,A[X+$+3]=0),_===!0&&(r.fromBufferAttribute(K,it),A[X+$+4]=r.x,A[X+$+5]=r.y,A[X+$+6]=r.z,A[X+$+7]=0),C===!0&&(r.fromBufferAttribute(b,it),A[X+$+8]=r.x,A[X+$+9]=r.y,A[X+$+10]=r.z,A[X+$+11]=b.itemSize===4?r.w:1)}}p={count:m,texture:h,size:new de(w,R)},n.set(l,p),l.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let C=0;C<u.length;C++)g+=u[C];let _=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function XM(i,t,e,n,r){let s=new WeakMap;function o(u){let f=r.render.frame,m=u.geometry,p=t.get(u,m);if(s.get(p)!==f&&(t.update(p),s.set(p,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let g=u.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return p}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}function YM(i,t,e,n,r,s){let o=new di(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new pr;f.setAttribute("position",new Un([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Un([0,2,0,0,2,0],2));let m=new $c({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new an(f,m),g=new ja(-1,1,1,-1,0,1),_=null,C=null,x=!1,y,P=null,M=[],w=!1,R=performance.now();this.setSize=function(A,h){o.setSize(A,h),l!==null&&l.setSize(A,h),c!==null&&c.setSize(A,h);for(let I=0;I<M.length;I++){let z=M[I];z.setSize&&z.setSize(A,h)}},this.setEffects=function(A){M=A,w=M.length>0&&M[0].isRenderPass===!0;let h=o.width,I=o.height;M.length>0&&l===null&&(l=new di(h,I,{type:qi,depthBuffer:!1,stencilBuffer:!1}),c=new di(h,I,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&M.some(N=>N.needsDepthTexture===!0);z!==(o.depthTexture!==null)&&(z===!0&&u===null&&(u=new kr(h,I),s===!0&&(u.format=_r,u.type=Us)),o.dispose(),o.depthTexture=z?u:null,o.resolveDepthBuffer=z,o.storeMultisampledDepthBuffer=z);for(let N=0;N<M.length;N++){let W=M[N];W.setSize&&W.setSize(h,I),z&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(u)}},this.begin=function(A,h){if(x||A.toneMapping===yr&&M.length===0)return!1;if(P=h,h!==null){let I=h.width,z=h.height;(o.width!==I||o.height!==z)&&this.setSize(I,z)}return w===!1&&A.setRenderTarget(o),y=A.toneMapping,A.toneMapping=yr,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=y,x=!0;let h=performance.now(),I=(h-R)/1e3;R=h;let z=o,N=l;for(let W=0;W<M.length;W++){let K=M[W];K.enabled!==!1&&(K.render(A,N,z,I),K.needsSwap!==!1&&(z=N,N=N===l?c:l))}if(_!==A.outputColorSpace||C!==A.toneMapping){_=A.outputColorSpace,C=A.toneMapping,m.defines={},Te.getTransfer(_)===Oe&&(m.defines.SRGB_TRANSFER="");let W=qM[C];W&&(m.defines[W]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=z.texture,A.setRenderTarget(P),A.render(p,g),P=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),m.dispose()}}function Oo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=k0[r];if(s===void 0&&(s=new Float32Array(r),k0[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=z0[t];e===void 0&&(e=new Int32Array(t),z0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $M(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ZM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function JM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function KM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function QM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),vn(e,n)}}function jM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;W0.set(n),i.uniformMatrix3fv(this.addr,!1,W0),vn(e,n)}}function tS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;H0.set(n),i.uniformMatrix4fv(this.addr,!1,H0),vn(e,n)}}function eS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function iS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function rS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function sS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function aS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function lS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function nh(i){return i.version===0&&(i.compareFunction=ff,i.needsUpdate=!0),i}function cS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=nh(ax):s=ox,e.setTexture2D(t||s,r)}function uS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||ux,r)}function hS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=nh(lx):s=hx,e.setTextureCube(t||s,r)}function dS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||cx,r)}function fS(i){switch(i){case 5126:return $M;case 35664:return ZM;case 35665:return JM;case 35666:return KM;case 35674:return QM;case 35675:return jM;case 35676:return tS;case 5124:case 35670:return eS;case 35667:case 35671:return nS;case 35668:case 35672:return iS;case 35669:case 35673:return rS;case 5125:return sS;case 36294:return oS;case 36295:return aS;case 36296:return lS;case 35678:case 36198:case 36298:case 36306:case 35682:return cS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return hS;case 36289:case 36303:case 36311:case 36292:return dS}}function pS(i,t){i.uniform1fv(this.addr,t)}function mS(i,t){let e=Oo(t,this.size,2);i.uniform2fv(this.addr,e)}function gS(i,t){let e=Oo(t,this.size,3);i.uniform3fv(this.addr,e)}function xS(i,t){let e=Oo(t,this.size,4);i.uniform4fv(this.addr,e)}function yS(i,t){let e=Oo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _S(i,t){let e=Oo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vS(i,t){let e=Oo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bS(i,t){i.uniform1iv(this.addr,t)}function MS(i,t){i.uniform2iv(this.addr,t)}function SS(i,t){i.uniform3iv(this.addr,t)}function wS(i,t){i.uniform4iv(this.addr,t)}function TS(i,t){i.uniform1uiv(this.addr,t)}function ES(i,t){i.uniform2uiv(this.addr,t)}function AS(i,t){i.uniform3uiv(this.addr,t)}function RS(i,t){i.uniform4uiv(this.addr,t)}function CS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);_n(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=nh(ax):o=ox;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function IS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);_n(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||ux,s[o])}function PS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);_n(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nh(lx):o=hx;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function LS(i,t,e){let n=this.cache,r=t.length,s=eh(e,r);_n(n,s)||(i.uniform1iv(this.addr,s),vn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||cx,s[o])}function DS(i){switch(i){case 5126:return pS;case 35664:return mS;case 35665:return gS;case 35666:return xS;case 35674:return yS;case 35675:return _S;case 35676:return vS;case 5124:case 35670:return bS;case 35667:case 35671:return MS;case 35668:case 35672:return SS;case 35669:case 35673:return wS;case 5125:return TS;case 36294:return ES;case 36295:return AS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return CS;case 35679:case 36299:case 36307:return IS;case 35680:case 36300:case 36308:case 36293:return PS;case 36289:case 36303:case 36311:case 36292:return LS}}function V0(i,t){i.seq.push(t),i.map[t.id]=t}function NS(i,t,e){let n=i.name,r=n.length;for(Af.lastIndex=0;;){let s=Af.exec(n),o=Af.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){V0(e,u===void 0?new If(l,i,t):new Pf(l,i,t));break}else{let m=e.map[l];m===void 0&&(m=new Lf(l),V0(e,m)),e=m}}}function X0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function OS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function BS(i){Te._getMatrix(q0,Te.workingColorSpace,i);let t=`mat3( ${q0.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Y0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+OS(i.getShaderSource(t),l)}else return s}function kS(i,t){let e=BS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function HS(i,t){let e=zS[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function WS(){Te.getLuminanceCoefficients(Ku);let i=Ku.x.toFixed(4),t=Ku.y.toFixed(4),e=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function VS(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function XS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function fl(i){return i!==""}function $0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Z0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Df(i){return i.replace(qS,YS)}function YS(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Df(e)}function J0(i){return i.replace($S,ZS)}function ZS(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function K0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function KS(i){return JS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function jS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":QS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function ew(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tw[i.combine]||"ENVMAP_BLENDING_NONE"}function nw(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=KS(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=jS(e),m=ew(e),p=GS(e),g=VS(s),_=r.createProgram(),C,x,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fl).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fl).join(`
`),x.length>0&&(x+=`
`)):(C=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),x=[K0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yr?"#define TONE_MAPPING":"",e.toneMapping!==yr?be.tonemapping_pars_fragment:"",e.toneMapping!==yr?HS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,kS("linearToOutputTexel",e.outputColorSpace),WS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fl).join(`
`)),o=Df(o),o=$0(o,e),o=Z0(o,e),l=Df(l),l=$0(l,e),l=Z0(l,e),o=J0(o),l=J0(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",e.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let P=y+C+o,M=y+x+l,w=X0(r,r.VERTEX_SHADER,P),R=X0(r,r.FRAGMENT_SHADER,M);r.attachShader(_,w),r.attachShader(_,R),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(N){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(_)||"",K=r.getShaderInfoLog(w)||"",b=r.getShaderInfoLog(R)||"",X=W.trim(),it=K.trim(),$=b.trim(),Z=!0,et=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,R);else{let j=Y0(r,w,"vertex"),ut=Y0(r,R,"fragment");se("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+X+`
`+j+`
`+ut)}else X!==""?ae("WebGLProgram: Program Info Log:",X):(it===""||$==="")&&(et=!1);et&&(N.diagnostics={runnable:Z,programLog:X,vertexShader:{log:it,prefix:C},fragmentShader:{log:$,prefix:x}})}r.deleteShader(w),r.deleteShader(R),h=new No(r,_),I=XS(r,_)}let h;this.getUniforms=function(){return h===void 0&&A(this),h};let I;this.getAttributes=function(){return I===void 0&&A(this),I};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(_,US)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=FS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=R,this}function rw(i){return i===us||i===ll||i===cl}function sw(i,t,e,n,r,s){let o=new Pa,l=new Nf,c=new Set,u=[],f=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(h){return c.add(h),h===0?"uv":`uv${h}`}function _(h,I,z,N,W,K){let b=N.fog,X=W.geometry,it=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,$=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Z=t.get(h.envMap||it,$),et=p[h.type],j=n.precision;h.precision!==null&&(j=n.getMaxPrecision(h.precision),j!==h.precision&&ae("WebGLProgram.getParameters:",h.precision,"not supported, using",j,"instead."));let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,vt=ut!==void 0?ut.length:0,Lt=0;X.morphAttributes.position!==void 0&&(Lt=1),X.morphAttributes.normal!==void 0&&(Lt=2),X.morphAttributes.color!==void 0&&(Lt=3);let ee,lt,at,Vt;if(et){let Pt=br[et];ee=Pt.vertexShader,lt=Pt.fragmentShader}else{ee=h.vertexShader,lt=h.fragmentShader;let Pt=l.getVertexShaderStage(h),le=l.getFragmentShaderStage(h);l.update(h,Pt,le),at=Pt.id,Vt=le.id}let Yt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),ue=W.isInstancedMesh===!0,je=W.isBatchedMesh===!0,_t=!!h.map,De=!!h.matcap,ve=!!Z,pe=ve&&Z.isPMREMTexture===!0,ln=!!h.aoMap,qe=!!h.lightMap,Rn=!!h.bumpMap&&h.wireframe===!1,We=!!h.normalMap,oi=!!h.displacementMap,fn=!!h.emissiveMap,$n=!!h.metalnessMap,Zn=!!h.roughnessMap,Cn=h.anisotropy>0,H=h.clearcoat>0,Mn=h.diffuseRoughness>0,Le=h.dispersion>0,Ne=h.retroreflectivity>0,At=h.iridescence>0,tn=h.sheen>0,Kt=h.transmission>0,oe=Cn&&!!h.anisotropyMap,L=H&&!!h.clearcoatMap,S=H&&!!h.clearcoatNormalMap,q=H&&!!h.clearcoatRoughnessMap,ft=Mn&&!!h.diffuseRoughnessMap,pt=At&&!!h.iridescenceMap,Mt=At&&!!h.iridescenceThicknessMap,Rt=tn&&!!h.sheenColorMap,ot=tn&&!!h.sheenRoughnessMap,ct=!!h.specularMap,Et=!!h.specularColorMap,Ot=!!h.specularIntensityMap,U=Kt&&!!h.transmissionMap,st=Kt&&!!h.thicknessMap,xt=!!h.gradientMap,St=!!h.alphaMap,Ct=h.alphaTest>0,Dt=!!h.alphaHash,zt=!!h.extensions,yt=yr;h.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let ne=pe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Xt={shaderID:et,shaderType:h.type,shaderName:h.name,vertexShader:ee,fragmentShader:lt,defines:h.defines,customVertexShaderID:at,customFragmentShaderID:Vt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:j,batching:je,batchingColor:je&&W._colorsTexture!==null,instancing:ue,instancingColor:ue&&W.instanceColor!==null,instancingMorph:ue&&W.morphTexture!==null,outputColorSpace:Yt===null?i.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:_t,matcap:De,envMap:ve,envMapMode:ve&&Z.mapping,envMapPMREM:pe,envMapMaxLod:pe?ne.length-1:null,envMapSize:pe?ne[0].width:null,aoMap:ln,lightMap:qe,bumpMap:Rn,normalMap:We,displacementMap:oi,emissiveMap:fn,normalMapObjectSpace:We&&h.normalMapType===m0,normalMapTangentSpace:We&&h.normalMapType===ul,packedNormalMap:We&&h.normalMapType===ul&&rw(h.normalMap.format),metalnessMap:$n,roughnessMap:Zn,anisotropy:Cn,anisotropyMap:oe,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Mn,diffuseRoughnessMap:ft,dispersion:Le,retroreflection:Ne,iridescence:At,iridescenceMap:pt,iridescenceThicknessMap:Mt,sheen:tn,sheenColorMap:Rt,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:Et,specularIntensityMap:Ot,transmission:Kt,transmissionMap:U,thicknessMap:st,gradientMap:xt,opaque:h.transparent===!1&&h.blending===Lo&&h.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:Dt,combine:h.combine,mapUv:_t&&g(h.map.channel),aoMapUv:ln&&g(h.aoMap.channel),lightMapUv:qe&&g(h.lightMap.channel),bumpMapUv:Rn&&g(h.bumpMap.channel),normalMapUv:We&&g(h.normalMap.channel),displacementMapUv:oi&&g(h.displacementMap.channel),emissiveMapUv:fn&&g(h.emissiveMap.channel),metalnessMapUv:$n&&g(h.metalnessMap.channel),roughnessMapUv:Zn&&g(h.roughnessMap.channel),anisotropyMapUv:oe&&g(h.anisotropyMap.channel),clearcoatMapUv:L&&g(h.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&g(h.diffuseRoughnessMap.channel),iridescenceMapUv:pt&&g(h.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&g(h.sheenColorMap.channel),sheenRoughnessMapUv:ot&&g(h.sheenRoughnessMap.channel),specularMapUv:ct&&g(h.specularMap.channel),specularColorMapUv:Et&&g(h.specularColorMap.channel),specularIntensityMapUv:Ot&&g(h.specularIntensityMap.channel),transmissionMapUv:U&&g(h.transmissionMap.channel),thicknessMapUv:st&&g(h.thicknessMap.channel),alphaMapUv:St&&g(h.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(We||Cn),vertexNormals:!!X.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!X.attributes.uv&&(_t||St),fog:!!b,useFog:h.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||X.attributes.normal===void 0&&We===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Nt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:_t&&h.map.isVideoTexture===!0&&Te.getTransfer(h.map.colorSpace)===Oe,decodeVideoTextureEmissive:fn&&h.emissiveMap.isVideoTexture===!0&&Te.getTransfer(h.emissiveMap.colorSpace)===Oe,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===qn,flipSided:h.side===Fn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:zt&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&h.extensions.multiDraw===!0||je)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function C(h){let I=[];if(h.shaderID?I.push(h.shaderID):(I.push(h.customVertexShaderID),I.push(h.customFragmentShaderID)),h.defines!==void 0)for(let z in h.defines)I.push(z),I.push(h.defines[z]);return h.isRawShaderMaterial===!1&&(x(I,h),y(I,h)),I.push(h.customProgramCacheKey),I.join()}function x(h,I){h.push(I.precision),h.push(I.outputColorSpace),h.push(I.envMapMode),h.push(I.envMapPMREM),h.push(I.envMapMaxLod),h.push(I.envMapSize),h.push(I.mapUv),h.push(I.alphaMapUv),h.push(I.lightMapUv),h.push(I.aoMapUv),h.push(I.bumpMapUv),h.push(I.normalMapUv),h.push(I.displacementMapUv),h.push(I.emissiveMapUv),h.push(I.metalnessMapUv),h.push(I.roughnessMapUv),h.push(I.anisotropyMapUv),h.push(I.clearcoatMapUv),h.push(I.clearcoatNormalMapUv),h.push(I.clearcoatRoughnessMapUv),h.push(I.diffuseRoughnessMapUv),h.push(I.iridescenceMapUv),h.push(I.iridescenceThicknessMapUv),h.push(I.sheenColorMapUv),h.push(I.sheenRoughnessMapUv),h.push(I.specularMapUv),h.push(I.specularColorMapUv),h.push(I.specularIntensityMapUv),h.push(I.transmissionMapUv),h.push(I.thicknessMapUv),h.push(I.combine),h.push(I.fogExp2),h.push(I.sizeAttenuation),h.push(I.morphTargetsCount),h.push(I.numSunLights),h.push(I.numDirLights),h.push(I.numPointLights),h.push(I.numSpotLights),h.push(I.numSpotLightMaps),h.push(I.numHemiLights),h.push(I.numRectAreaLights),h.push(I.numSunLightShadows),h.push(I.numDirLightShadows),h.push(I.numPointLightShadows),h.push(I.numSpotLightShadows),h.push(I.numSpotLightShadowsWithMaps),h.push(I.numLightProbeGrids),h.push(I.shadowMapType),h.push(I.toneMapping),h.push(I.numClippingPlanes),h.push(I.numClipIntersection),h.push(I.depthPacking)}function y(h,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.diffuseRoughness&&o.enable(25),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function P(h){let I=p[h.type],z;if(I){let N=br[I];z=L0.clone(N.uniforms)}else z=h.uniforms;return z}function M(h,I){let z=f.get(I);return z!==void 0?++z.usedTimes:(z=new nw(i,I,h,r),u.push(z),f.set(I,z)),z}function w(h){if(--h.usedTimes===0){let I=u.indexOf(h);u[I]=u[u.length-1],u.pop(),f.delete(h.cacheKey),h.destroy()}}function R(h){l.remove(h)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:C,getUniforms:P,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:u,dispose:A}}function ow(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function aw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Q0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function j0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function l(p,g,_,C,x,y){let P=i[t];return P===void 0?(P={id:p.id,object:p,geometry:g,material:_,materialVariant:o(p),groupOrder:C,renderOrder:p.renderOrder,z:x,group:y},i[t]=P):(P.id=p.id,P.object=p,P.geometry=g,P.material=_,P.materialVariant=o(p),P.groupOrder=C,P.renderOrder=p.renderOrder,P.z=x,P.group=y),t++,P}function c(p,g,_,C,x,y,P){P.reversedDepth===!0&&(x=-x);let M=l(p,g,_,C,x,y);_.transmission>0?n.push(M):_.transparent===!0?r.push(M):e.push(M)}function u(p,g,_,C,x,y){let P=l(p,g,_,C,x,y);_.transmission>0?n.unshift(P):_.transparent===!0?r.unshift(P):e.unshift(P)}function f(p,g){e.length>1&&e.sort(p||aw),n.length>1&&n.sort(g||Q0),r.length>1&&r.sort(g||Q0)}function m(){for(let p=t,g=i.length;p<g;p++){let _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:m,sort:f}}function lw(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new j0,i.set(n,[o])):r>=s.length?(o=new j0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new re};break;case"SpotLight":e={position:new rt,direction:new rt,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function uw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function dw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fw(i){let t=new cw,e=uw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new rt,s=new Ge,o=new Ge;function l(u){let f=0,m=0,p=0,g=0,_=0,C=0,x=0,y=0,P=0,M=0,w=0,R=0,A=0,h=0,I=0,z=0;u.sort(dw);for(let W=0,K=u.length;W<K;W++){let b=u[W],X=b.color,it=b.intensity,$=b.distance,Z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===us?Z=b.shadow.map.texture:Z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)f+=X.r*it,m+=X.g*it,p+=X.b*it;else if(b.isSunLight){let et=t.get(b);if(et.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let j=b.shadow,ut=e.get(b);ut.shadowIntensity=j.intensity,ut.shadowBias=j.bias,ut.shadowNormalBias=j.normalBias,ut.shadowRadius=j.radius,ut.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=Z;let vt=j.getViewportCount();for(let Lt=0;Lt<vt;Lt++)n.sunShadowMatrix[C+Lt]=j.getMatrix(Lt),n.sunShadowCascade[C+Lt]=j._cascadeData[Lt];C+=vt,_++}n.sun[g]=et,g++}else if(b.isDirectionalLight){let et=t.get(b);if(et.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let j=b.shadow,ut=e.get(b);ut.shadowIntensity=j.intensity,ut.shadowBias=j.bias,ut.shadowNormalBias=j.normalBias,ut.shadowRadius=j.radius,ut.shadowMapSize=j.mapSize,n.directionalShadow[x]=ut,n.directionalShadowMap[x]=Z,n.directionalShadowMatrix[x]=b.shadow.matrix,R++}n.directional[x]=et,x++}else if(b.isSpotLight){let et=t.get(b);et.position.setFromMatrixPosition(b.matrixWorld),et.color.copy(X).multiplyScalar(it),et.distance=$,et.coneCos=Math.cos(b.angle),et.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),et.decay=b.decay,n.spot[P]=et;let j=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,j.updateMatrices(b),b.castShadow&&z++),n.spotLightMatrix[P]=j.matrix,b.castShadow){let ut=e.get(b);ut.shadowIntensity=j.intensity,ut.shadowBias=j.bias,ut.shadowNormalBias=j.normalBias,ut.shadowRadius=j.radius,ut.shadowMapSize=j.mapSize,n.spotShadow[P]=ut,n.spotShadowMap[P]=Z,h++}P++}else if(b.isRectAreaLight){let et=t.get(b);et.color.copy(X).multiplyScalar(it),et.halfWidth.set(b.width*.5,0,0),et.halfHeight.set(0,b.height*.5,0),n.rectArea[M]=et,M++}else if(b.isPointLight){let et=t.get(b);if(et.color.copy(b.color).multiplyScalar(b.intensity),et.distance=b.distance,et.decay=b.decay,b.castShadow){let j=b.shadow,ut=e.get(b);ut.shadowIntensity=j.intensity,ut.shadowBias=j.bias,ut.shadowNormalBias=j.normalBias,ut.shadowRadius=j.radius,ut.shadowMapSize=j.mapSize,ut.shadowCameraNear=j.camera.near,ut.shadowCameraFar=j.camera.far,n.pointShadow[y]=ut,n.pointShadowMap[y]=Z,n.pointShadowMatrix[y]=b.shadow.matrix,A++}n.point[y]=et,y++}else if(b.isHemisphereLight){let et=t.get(b);et.skyColor.copy(b.color).multiplyScalar(it),et.groundColor.copy(b.groundColor).multiplyScalar(it),n.hemi[w]=et,w++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=p;let N=n.hash;(N.sunLength!==g||N.directionalLength!==x||N.pointLength!==y||N.spotLength!==P||N.rectAreaLength!==M||N.hemiLength!==w||N.numSunShadows!==_||N.numDirectionalShadows!==R||N.numPointShadows!==A||N.numSpotShadows!==h||N.numSpotMaps!==I)&&(n.sun.length=g,n.directional.length=x,n.spot.length=P,n.rectArea.length=M,n.point.length=y,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+I-z,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=z,N.sunLength=g,N.directionalLength=x,N.pointLength=y,N.spotLength=P,N.rectAreaLength=M,N.hemiLength=w,N.numSunShadows=_,N.numDirectionalShadows=R,N.numPointShadows=A,N.numSpotShadows=h,N.numSpotMaps=I,n.version=hw++)}function c(u,f){let m=0,p=0,g=0,_=0,C=0,x=0,y=f.matrixWorldInverse;for(let P=0,M=u.length;P<M;P++){let w=u[P];if(w.isSunLight){let R=n.sun[m];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(y),m++}else if(w.isDirectionalLight){let R=n.directional[p];R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(y),p++}else if(w.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(y),_++}else if(w.isRectAreaLight){let R=n.rectArea[C];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(y),o.identity(),s.copy(w.matrixWorld),s.premultiply(y),o.extractRotation(s),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),C++}else if(w.isPointLight){let R=n.point[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(y),g++}else if(w.isHemisphereLight){let R=n.hemi[x];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(y),x++}}}return{setup:l,setupView:c,state:n}}function tx(i){let t=new fw(i),e=[],n=[],r=[];function s(m){f.camera=m,e.length=0,n.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):e.push(m)}function l(m){n.push(m)}function c(){t.setup(e),r.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function u(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function pw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new tx(i),t.set(r,[l])):s>=o.length?(l=new tx(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function _w(i,t,e){let n=new rs,r=new de,s=new de,o=new Xe,l=new Zc,c=new Jc,u={},f=e.maxTextureSize,m={[xr]:Fn,[Fn]:xr,[qn]:qn},p=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:mw,fragmentShader:gw}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let _=new pr;_.setAttribute("position",new Vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new an(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tl;let y=this.type;this.render=function(A,h,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===cu&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tl);let z=i.getRenderTarget(),N=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Ls),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let b=y!==this.type;b&&h.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(it=>it.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,it=A.length;X<it;X++){let $=A[X],Z=$.shadow;if(Z===void 0){ae("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let et=Z.getFrameExtents();r.multiply(et),s.copy(Z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/et.x),r.x=s.x*et.x,Z.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/et.y),r.y=s.y*et.y,Z.mapSize.y=s.y));let j=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=j,Z.map===null||b===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Po){if($.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new di(r.x,r.y,{format:us,type:qi,minFilter:jn,magFilter:jn,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new kr(r.x,r.y,pi),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=cr,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=rn,Z.map.depthTexture.magFilter=rn}else $.isPointLight?(Z.map=new pl(r.x),Z.map.depthTexture=new ka(r.x,Xi)):(Z.map=new di(r.x,r.y),Z.map.depthTexture=new kr(r.x,r.y,Xi)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=cr,this.type===tl?(Z.map.depthTexture.compareFunction=j?df:hf,Z.map.depthTexture.minFilter=jn,Z.map.depthTexture.magFilter=jn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=rn,Z.map.depthTexture.magFilter=rn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let ut=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();$.isPointLight!==!0&&Z.updateMatrices($,I);let vt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:I.layers;for(let Lt=0;Lt<ut;Lt++){let ee=Z.getCamera(Lt);if($.isPointLight){let lt=Z.camera,at=Z.matrix,Vt=$.distance||lt.far;Vt!==lt.far&&(lt.far=Vt,lt.updateProjectionMatrix()),dl.setFromMatrixPosition($.matrixWorld),lt.position.copy(dl),Rf.copy(lt.position),Rf.add(xw[Lt]),lt.up.copy(yw[Lt]),lt.lookAt(Rf),lt.updateMatrixWorld(),at.makeTranslation(-dl.x,-dl.y,-dl.z),ex.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(ex,lt.coordinateSystem,lt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(Z.map),i.clear());let lt=Z.getViewport(Lt);o.set(s.x*lt.x,s.y*lt.y,s.x*lt.z,s.y*lt.w),K.viewport(o)}n=Z.getFrustum(Lt),w(h,I,ee,$,vt,this.type)}Z.isPointLightShadow!==!0&&this.type===Po&&P(Z,I),Z.needsUpdate=!1}y=this.type,x.needsUpdate=!1,i.setRenderTarget(z,N,W)};function P(A,h){let I=t.update(C);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new di(r.x,r.y,{format:us,type:qi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(h,null,I,p,C,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(h,null,I,g,C,null)}function M(A,h,I,z){let N=null,W=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)N=W;else if(N=I.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let K=N.uuid,b=h.uuid,X=u[K];X===void 0&&(X={},u[K]=X);let it=X[b];it===void 0&&(it=N.clone(),X[b]=it,h.addEventListener("dispose",R)),N=it}if(N.visible=h.visible,N.wireframe=h.wireframe,z===Po?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:m[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,I.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let K=i.properties.get(N);K.light=I}return N}function w(A,h,I,z,N,W){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===Po)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let X=t.update(A),it=A.material;if(Array.isArray(it)){let $=X.groups;for(let Z=0,et=$.length;Z<et;Z++){let j=$[Z],ut=it[j.materialIndex];if(ut&&ut.visible){let vt=M(A,ut,z,W);A.onBeforeShadow(i,A,h,I,X,vt,j),i.renderBufferDirect(I,null,X,vt,A,j),A.onAfterShadow(i,A,h,I,X,vt,j)}}}else if(it.visible){let $=M(A,it,z,W);A.onBeforeShadow(i,A,h,I,X,$,null),i.renderBufferDirect(I,null,X,$,A,null),A.onAfterShadow(i,A,h,I,X,$,null)}}let b=A.children;for(let X=0,it=b.length;X<it;X++)w(b[X],h,I,z,N,W)}function R(A){A.target.removeEventListener("dispose",R);for(let I in u){let z=u[I],N=A.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function vw(i,t){function e(){let U=!1,st=new Xe,xt=null,St=new Xe(0,0,0,0);return{setMask:function(Ct){xt!==Ct&&!U&&(i.colorMask(Ct,Ct,Ct,Ct),xt=Ct)},setLocked:function(Ct){U=Ct},setClear:function(Ct,Dt,zt,yt,ne){ne===!0&&(Ct*=yt,Dt*=yt,zt*=yt),st.set(Ct,Dt,zt,yt),St.equals(st)===!1&&(i.clearColor(Ct,Dt,zt,yt),St.copy(st))},reset:function(){U=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,xt=null,St=null,Ct=null;return{setReversed:function(Dt){if(st!==Dt){let zt=t.get("EXT_clip_control");Dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),st=Dt;let yt=Ct;Ct=null,this.setClear(yt)}},getReversed:function(){return st},setTest:function(Dt){Dt?Nt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Dt){xt!==Dt&&!U&&(i.depthMask(Dt),xt=Dt)},setFunc:function(Dt){if(st&&(Dt=E0[Dt]),St!==Dt){switch(Dt){case Dc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case Bc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Dt}},setLocked:function(Dt){U=Dt},setClear:function(Dt){Ct!==Dt&&(Ct=Dt,st&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){U=!1,xt=null,St=null,Ct=null,st=!1}}}function r(){let U=!1,st=null,xt=null,St=null,Ct=null,Dt=null,zt=null,yt=null,ne=null;return{setTest:function(Xt){U||(Xt?Nt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!U&&(i.stencilMask(Xt),st=Xt)},setFunc:function(Xt,Pt,le){(xt!==Xt||St!==Pt||Ct!==le)&&(i.stencilFunc(Xt,Pt,le),xt=Xt,St=Pt,Ct=le)},setOp:function(Xt,Pt,le){(Dt!==Xt||zt!==Pt||yt!==le)&&(i.stencilOp(Xt,Pt,le),Dt=Xt,zt=Pt,yt=le)},setLocked:function(Xt){U=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){U=!1,st=null,xt=null,St=null,Ct=null,Dt=null,zt=null,yt=null,ne=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,f={},m={},p={},g=new WeakMap,_=[],C=null,x=!1,y=null,P=null,M=null,w=null,R=null,A=null,h=null,I=new re(0,0,0),z=0,N=!1,W=null,K=null,b=null,X=null,it=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,et=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=et>=1):j.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=et>=2);let ut=null,vt={},Lt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),lt=new Xe().fromArray(Lt),at=new Xe().fromArray(ee);function Vt(U,st,xt,St){let Ct=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(U,Dt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<xt;zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(st+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Dt}let Yt={};Yt[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Nt(i.DEPTH_TEST),o.setFunc(vo),We(!1),oi(Vd),Nt(i.CULL_FACE),qe(Ls);function Nt(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ue(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function je(U,st){return U===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===st&&p[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),p[i.DRAW_FRAMEBUFFER]=st,p[i.READ_FRAMEBUFFER]=st,!0):p[U]===st?!1:(i.bindFramebuffer(U,st),p[U]=st,!0)}function _t(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),p[U]||null}function De(U,st){let xt=_,St=!1;if(U){xt=g.get(st),xt===void 0&&(xt=[],g.set(st,xt));let Ct=U.textures;if(xt.length!==Ct.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,zt=Ct.length;Dt<zt;Dt++)xt[Dt]=i.COLOR_ATTACHMENT0+Dt;xt.length=Ct.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function ve(U){return C!==U?(i.useProgram(U),C=U,!0):!1}let pe={[Ds]:i.FUNC_ADD,[$g]:i.FUNC_SUBTRACT,[Zg]:i.FUNC_REVERSE_SUBTRACT};pe[Jg]=i.MIN,pe[Kg]=i.MAX;let ln={[Qg]:i.ZERO,[jg]:i.ONE,[t0]:i.SRC_COLOR,[$d]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[r0]:i.DST_COLOR,[n0]:i.DST_ALPHA,[e0]:i.ONE_MINUS_SRC_COLOR,[Zd]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[i0]:i.ONE_MINUS_DST_ALPHA,[a0]:i.CONSTANT_COLOR,[l0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(U,st,xt,St,Ct,Dt,zt,yt,ne,Xt){if(U===Ls){x===!0&&(ue(i.BLEND),x=!1);return}if(x===!1&&(Nt(i.BLEND),x=!0),U!==Yg){if(U!==y||Xt!==N){if((P!==Ds||R!==Ds)&&(i.blendEquation(i.FUNC_ADD),P=Ds,R=Ds),Xt)switch(U){case Lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",U);break}else switch(U){case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qd:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",U);break}M=null,w=null,A=null,h=null,I.set(0,0,0),z=0,y=U,N=Xt}return}Ct=Ct||st,Dt=Dt||xt,zt=zt||St,(st!==P||Ct!==R)&&(i.blendEquationSeparate(pe[st],pe[Ct]),P=st,R=Ct),(xt!==M||St!==w||Dt!==A||zt!==h)&&(i.blendFuncSeparate(ln[xt],ln[St],ln[Dt],ln[zt]),M=xt,w=St,A=Dt,h=zt),(yt.equals(I)===!1||ne!==z)&&(i.blendColor(yt.r,yt.g,yt.b,ne),I.copy(yt),z=ne),y=U,N=!1}function Rn(U,st){U.side===qn?ue(i.CULL_FACE):Nt(i.CULL_FACE);let xt=U.side===Fn;st&&(xt=!xt),We(xt),U.blending===Lo&&U.transparent===!1?qe(Ls):qe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let St=U.stencilWrite;l.setTest(St),St&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$n(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){W!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),W=U)}function oi(U){U!==Xg?(Nt(i.CULL_FACE),U!==K&&(U===Vd?i.cullFace(i.BACK):U===qg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),K=U}function fn(U){U!==b&&(Z&&i.lineWidth(U),b=U)}function $n(U,st,xt){U?(Nt(i.POLYGON_OFFSET_FILL),(X!==st||it!==xt)&&(X=st,it=xt,o.getReversed()&&(st=-st,xt=-xt),i.polygonOffset(st,xt))):ue(i.POLYGON_OFFSET_FILL)}function Zn(U){U?Nt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Cn(U){U===void 0&&(U=i.TEXTURE0+$-1),ut!==U&&(i.activeTexture(U),ut=U)}function H(U,st,xt){xt===void 0&&(ut===null?xt=i.TEXTURE0+$-1:xt=ut);let St=vt[xt];St===void 0&&(St={type:void 0,texture:void 0},vt[xt]=St),(St.type!==U||St.texture!==st)&&(ut!==xt&&(i.activeTexture(xt),ut=xt),i.bindTexture(U,st||Yt[U]),St.type=U,St.texture=st)}function Mn(){let U=vt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Le(){try{i.compressedTexImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function At(){try{i.texSubImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function tn(){try{i.texSubImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){se("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){se("WebGLState:",U)}}function q(){try{i.texImage2D(...arguments)}catch(U){se("WebGLState:",U)}}function ft(){try{i.texImage3D(...arguments)}catch(U){se("WebGLState:",U)}}function pt(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function Mt(U,st){m[U]!==st&&(i.pixelStorei(U,st),m[U]=st)}function Rt(U){lt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function ot(U){at.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),at.copy(U))}function ct(U,st){let xt=u.get(st);xt===void 0&&(xt=new WeakMap,u.set(st,xt));let St=xt.get(U);St===void 0&&(St=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,St,St),xt.set(U,St))}function Et(U,st,xt){let Ct=u.get(st).get(U);c[Ct]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,xt),c[Ct]=xt)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},ut=null,vt={},p={},c={},g=new WeakMap,_=[],C=null,x=!1,y=null,P=null,M=null,w=null,R=null,A=null,h=null,I=new re(0,0,0),z=0,N=!1,W=null,K=null,b=null,X=null,it=null,lt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Nt,disable:ue,bindFramebuffer:je,getBoundFramebuffer:_t,drawBuffers:De,useProgram:ve,setBlending:qe,setMaterial:Rn,setFlipSided:We,setCullFace:oi,setLineWidth:fn,setPolygonOffset:$n,setScissorTest:Zn,activeTexture:Cn,bindTexture:H,unbindTexture:Mn,compressedTexImage2D:Le,compressedTexImage3D:Ne,texImage2D:q,texImage3D:ft,pixelStorei:Mt,getParameter:pt,updateUBOMapping:ct,uniformBlockBinding:Et,texStorage2D:L,texStorage3D:S,texSubImage2D:At,texSubImage3D:tn,compressedTexSubImage2D:Kt,compressedTexSubImage3D:oe,scissor:Rt,viewport:ot,reset:Ot}}function bw(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,f=new WeakMap,m=new Set,p,g=new WeakMap,_=new Set,C=new FinalizationRegistry(L=>_.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,S){return x?new OffscreenCanvas(L,S):Mo("canvas")}function P(L,S,q){let ft=1,pt=oe(L);if((pt.width>q||pt.height>q)&&(ft=q/Math.max(pt.width,pt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Mt=Math.floor(ft*pt.width),Rt=Math.floor(ft*pt.height);p===void 0&&(p=y(Mt,Rt));let ot=S?y(Mt,Rt):p;return ot.width=Mt,ot.height=Rt,ot.getContext("2d").drawImage(L,0,0,Mt,Rt),ae("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+Mt+"x"+Rt+")."),ot}else return"data"in L&&ae("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function M(L){return L.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,q,ft,pt,Mt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;ft&&(Rt=t.get("EXT_texture_norm16"),Rt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=S;if(S===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.R16_EXT),q===i.SHORT&&Rt&&(ot=Rt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),S===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RG16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&(q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGB16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),S===i.RGBA){let ct=Mt?Ca:Te.getTransfer(pt);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=ct===Oe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGBA16_EXT),q===i.SHORT&&Rt&&(ot=Rt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function h(L,S){let q;return L?S===null||S===Xi||S===Us?q=i.DEPTH24_STENCIL8:S===pi?q=i.DEPTH32F_STENCIL8:S===Do&&(q=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xi||S===Us?q=i.DEPTH_COMPONENT24:S===pi?q=i.DEPTH_COMPONENT32F:S===Do&&(q=i.DEPTH_COMPONENT16),q}function I(L,S){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==rn&&L.minFilter!==jn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function z(L){let S=new WeakRef(L);n.get(L).__ref=S,_.add(S),C.register(L,S,S)}function N(L){let S=n.get(L).__ref;S!==void 0&&(_.delete(S),C.unregister(S))}function W(L){b(L.target)}function K(L){X(L.target)}function b(L){L.removeEventListener("dispose",W),N(L),$(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&m.delete(L)}function X(L){L.removeEventListener("dispose",K),N(L),et(L)}function it(){for(let L of _){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?X(S):b(S))}_.clear(),m.clear()}function $(L){let S=n.get(L);if(S.__webglInit===void 0)return;let q=L.source,ft=g.get(q);if(ft){let pt=ft[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&Z(L),Object.keys(ft).length===0&&g.delete(q)}n.remove(L)}function Z(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let q=L.source,ft=g.get(q);delete ft[S.__cacheKey],o.memory.textures--}function et(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&b(q),L.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(S.__webglFramebuffer[pt]))for(let Mt=0;Mt<S.__webglFramebuffer[pt].length;Mt++)i.deleteFramebuffer(S.__webglFramebuffer[pt][Mt]);else i.deleteFramebuffer(S.__webglFramebuffer[pt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pt])}else{if(Array.isArray(S.__webglFramebuffer))for(let pt=0;pt<S.__webglFramebuffer.length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[pt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pt=0;pt<S.__webglColorRenderbuffer.length;pt++)S.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ft=L.textures;for(let pt=0,Mt=ft.length;pt<Mt;pt++){let Rt=n.get(ft[pt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(ft[pt])}n.remove(L)}let j=0;function ut(){j=0}function vt(){return j}function Lt(L){j=L}function ee(){let L=j;return L>=r.maxTextures&&ae("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,L}function lt(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function at(L,S){let q=n.get(L);if(L.isVideoTexture&&tn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ft=L.image;if(ft===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(q,L,S);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function Vt(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){qe(q,L,S);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function Yt(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){qe(q,L,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function Nt(L,S){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Rn(q,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let ue={[Qn]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},je={[rn]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[rf]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[f0]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},_t={[x0]:i.NEVER,[ff]:i.ALWAYS,[y0]:i.LESS,[hf]:i.LEQUAL,[_0]:i.EQUAL,[df]:i.GEQUAL,[v0]:i.GREATER,[b0]:i.NOTEQUAL};function De(L,S){let q=S.magFilter,ft=S.minFilter;if(S.type===pi&&S.format!==cr&&S.format!==_r&&t.has("OES_texture_float_linear")===!1&&((q!==rn||ft!==rn&&ft!==hu)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=rn,ft=ft!==rn&&ft!==jn&&S.mipmaps.length>0?hu:rn),i.texParameteri(L,i.TEXTURE_WRAP_S,ue[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ue[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ue[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,je[q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,je[ft]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==rf&&S.minFilter!==Ns||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let pt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ve(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",W),z(S));let ft=S.source,pt=g.get(ft);pt===void 0&&(pt={},g.set(ft,pt));let Mt=lt(S);if(Mt!==L.__cacheKey){pt[Mt]===void 0&&(pt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),pt[Mt].usedTimes++;let Rt=pt[L.__cacheKey];Rt!==void 0&&(pt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&Z(S)),L.__cacheKey=Mt,L.__webglTexture=pt[Mt].texture}return q}function pe(L,S,q){return Math.floor(Math.floor(L/q)/S)}function ln(L,S,q,ft){let Mt=L.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,q,ft,S.data);else{Mt.sort((Ot,U)=>Ot.start-U.start);let Rt=0;for(let Ot=1;Ot<Mt.length;Ot++){let U=Mt[Rt],st=Mt[Ot],xt=U.start+U.count,St=pe(st.start,S.width,4),Ct=pe(U.start,S.width,4);st.start<=xt+1&&St===Ct&&pe(st.start+st.count-1,S.width,4)===St?U.count=Math.max(U.count,st.start+st.count-U.start):(++Rt,Mt[Rt]=st)}Mt.length=Rt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ot=0,U=Mt.length;Ot<U;Ot++){let st=Mt[Ot],xt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Ct=xt%S.width,Dt=Math.floor(xt/S.width),zt=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Dt,zt,yt,q,ft,S.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function qe(L,S,q){let ft=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ft=i.TEXTURE_3D);let pt=ve(L,S),Mt=S.source;e.bindTexture(ft,L.__webglTexture,i.TEXTURE0+q);let Rt=n.get(Mt);if(Mt.version!==Rt.__version||pt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let yt=Te.getPrimaries(Te.workingColorSpace),ne=S.colorSpace===$i?null:Te.getPrimaries(S.colorSpace),Xt=S.colorSpace===$i||yt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ct=P(S.image,!1,r.maxTextureSize);ct=Kt(S,ct);let Et=s.convert(S.format,S.colorSpace),Ot=s.convert(S.type),U=A(S.internalFormat,Et,Ot,S.normalized,S.colorSpace,S.isVideoTexture);De(ft,S);let st,xt=S.mipmaps,St=S.isVideoTexture!==!0,Ct=Rt.__version===void 0||pt===!0,Dt=Mt.dataReady,zt=I(S,ct);if(S.isDepthTexture)U=h(S.format===_r,S.type),Ct&&(St?e.texStorage2D(i.TEXTURE_2D,1,U,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Et,Ot,null));else if(S.isDataTexture)if(xt.length>0){St&&Ct&&e.texStorage2D(i.TEXTURE_2D,zt,U,xt[0].width,xt[0].height);for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,Ot,st.data):e.texImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,Et,Ot,st.data);S.generateMipmaps=!1}else St?(Ct&&e.texStorage2D(i.TEXTURE_2D,zt,U,ct.width,ct.height),Dt&&ln(S,ct,Et,Ot)):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Et,Ot,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){St&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,U,xt[0].width,xt[0].height,ct.depth);for(let yt=0,ne=xt.length;yt<ne;yt++)if(st=xt[yt],S.format!==Yi)if(Et!==null)if(St){if(Dt)if(S.layerUpdates.size>0){let Xt=vf(st.width,st.height,S.format,S.type);for(let Pt of S.layerUpdates){let le=st.data.subarray(Pt*Xt/st.data.BYTES_PER_ELEMENT,(Pt+1)*Xt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Pt,st.width,st.height,1,Et,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Et,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,U,st.width,st.height,ct.depth,0,st.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,st.width,st.height,ct.depth,Et,Ot,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,U,st.width,st.height,ct.depth,0,Et,Ot,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{St&&Ct&&e.texStorage2D(i.TEXTURE_2D,zt,U,xt[0].width,xt[0].height);for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],S.format!==Yi?Et!==null?St?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,st.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,st.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,st.width,st.height,Et,Ot,st.data):e.texImage2D(i.TEXTURE_2D,yt,U,st.width,st.height,0,Et,Ot,st.data)}else if(S.isDataArrayTexture)if(St){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,U,ct.width,ct.height,ct.depth),Dt)if(S.layerUpdates.size>0){let yt=vf(ct.width,ct.height,S.format,S.type);for(let ne of S.layerUpdates){let Xt=ct.data.subarray(ne*yt/ct.data.BYTES_PER_ELEMENT,(ne+1)*yt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ct.width,ct.height,1,Et,Ot,Xt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Et,Ot,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ct.width,ct.height,ct.depth,0,Et,Ot,ct.data);else if(S.isData3DTexture)St?(Ct&&e.texStorage3D(i.TEXTURE_3D,zt,U,ct.width,ct.height,ct.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Et,Ot,ct.data)):e.texImage3D(i.TEXTURE_3D,0,U,ct.width,ct.height,ct.depth,0,Et,Ot,ct.data);else if(S.isFramebufferTexture){if(Ct)if(St)e.texStorage2D(i.TEXTURE_2D,zt,U,ct.width,ct.height);else{let yt=ct.width,ne=ct.height;for(let Xt=0;Xt<zt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,U,yt,ne,0,Et,Ot,null),yt>>=1,ne>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==yt){yt.appendChild(ct),m.add(S),yt.onpaint=le=>{let Be=le.changedElements;for(let cn of m)Be.includes(cn.image)&&(cn.needsUpdate=!0)},yt.requestPaint();return}let ne;try{ne=yt.getElementImageDefaultSize(ct)}catch(le){if(le.name!=="InvalidStateError")throw le;yt.requestPaint();return}let Xt=Math.ceil(ne.width),Pt=Math.ceil(ne.height);if(Xt===0||Pt===0)return;(Ct||L.__width!==Xt||L.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Xt,L.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Xt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&Ct){let yt=oe(xt[0]);e.texStorage2D(i.TEXTURE_2D,zt,U,yt.width,yt.height)}for(let yt=0,ne=xt.length;yt<ne;yt++)st=xt[yt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Et,Ot,st):e.texImage2D(i.TEXTURE_2D,yt,U,Et,Ot,st);S.generateMipmaps=!1}else if(St){if(Ct){let yt=oe(ct);e.texStorage2D(i.TEXTURE_2D,zt,U,yt.width,yt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ot,ct)}else e.texImage2D(i.TEXTURE_2D,0,U,Et,Ot,ct);M(S)&&S.mipmapsAutoUpdate===!0&&w(ft),Rt.__version=Mt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Rn(L,S,q){if(S.image.length!==6)return;let ft=ve(L,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let Mt=n.get(pt);if(pt.version!==Mt.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let Rt=Te.getPrimaries(Te.workingColorSpace),ot=S.colorSpace===$i?null:Te.getPrimaries(S.colorSpace),ct=S.colorSpace===$i||Rt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,Ot=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!Et&&!Ot?U[Pt]=P(S.image[Pt],!0,r.maxCubemapSize):U[Pt]=Ot?S.image[Pt].image:S.image[Pt],U[Pt]=Kt(S,U[Pt]);let st=U[0],xt=s.convert(S.format,S.colorSpace),St=s.convert(S.type),Ct=A(S.internalFormat,xt,St,S.normalized,S.colorSpace),Dt=S.isVideoTexture!==!0,zt=Mt.__version===void 0||ft===!0,yt=pt.dataReady,ne=I(S,st);De(i.TEXTURE_CUBE_MAP,S);let Xt;if(S.isDepthTexture){if(Ct=h(S.format===_r,S.type),zt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,st.width,st.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,st.width,st.height,0,xt,St,null)}else if(Et){Dt&&zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ct,st.width,st.height);for(let Pt=0;Pt<6;Pt++){Xt=U[Pt].mipmaps;for(let le=0;le<Xt.length;le++){let Be=Xt[le];S.format!==Yi?xt!==null?Dt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,0,0,Be.width,Be.height,xt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,Ct,Be.width,Be.height,0,Be.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,0,0,Be.width,Be.height,xt,St,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le,Ct,Be.width,Be.height,0,xt,St,Be.data)}}}else{if(Xt=S.mipmaps,Dt&&zt){Xt.length>0&&ne++;let Pt=oe(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Ct,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ot){Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,xt,St,U[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,U[Pt].width,U[Pt].height,0,xt,St,U[Pt].data);for(let le=0;le<Xt.length;le++){let cn=Xt[le].image[Pt].image;Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,0,0,cn.width,cn.height,xt,St,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,Ct,cn.width,cn.height,0,xt,St,cn.data)}}else{Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,xt,St,U[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,xt,St,U[Pt]);for(let le=0;le<Xt.length;le++){let Be=Xt[le];Dt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,0,0,xt,St,Be.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,le+1,Ct,xt,St,Be.image[Pt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Mt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function We(L,S,q,ft,pt,Mt){let Rt=s.convert(q.format,q.colorSpace),ot=s.convert(q.type),ct=A(q.internalFormat,Rt,ot,q.normalized,q.colorSpace),Et=n.get(S),Ot=n.get(q);if(Ot.__renderTarget=S,!Et.__hasExternalTextures){let U=Math.max(1,S.width>>Mt),st=Math.max(1,S.height>>Mt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,Mt,ct,U,st,S.depth,0,Rt,ot,null):e.texImage2D(pt,Mt,ct,U,st,0,Rt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,pt,Ot.__webglTexture,0,Ne(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,pt,Ot.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(L,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let ft=S.depthTexture,pt=ft&&ft.isDepthTexture?ft.type:null,Mt=h(S.stencilBuffer,pt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),Mt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let ft=S.textures;for(let pt=0;pt<ft.length;pt++){let Mt=ft[pt],Rt=s.convert(Mt.format,Mt.colorSpace),ot=s.convert(Mt.type),ct=A(Mt.internalFormat,Rt,ot,Mt.normalized,Mt.colorSpace);At(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne(S),ct,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fn(L,S,q){let ft=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pt=n.get(S.depthTexture);pt.__renderTarget=S;let Mt=ft?S.depthTexture.image[0]:S.depthTexture.image;(!pt.__webglTexture||Mt.width!==S.width||Mt.height!==S.height)&&(Mt.width=S.width,Mt.height=S.height,S.depthTexture.needsUpdate=!0),ft?Nt(S.depthTexture,0):at(S.depthTexture,0);let Rt=pt.__webglTexture,ot=Ne(S),ct=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Et=S.depthTexture.format===_r?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===cr)At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ct,Rt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ct,Rt,0);else if(S.depthTexture.format===_r)At(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ct,Rt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ct,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $n(L){let S=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ft){let pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ft.removeEventListener("dispose",pt)};ft.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=ft}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)fn(S.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?fn(S.__webglFramebuffer[0],L,0):fn(S.__webglFramebuffer,L,0);else if(q){S.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ft]),S.__webglDepthbuffer[ft]===void 0)S.__webglDepthbuffer[ft]=i.createRenderbuffer(),oi(S.__webglDepthbuffer[ft],L,!1);else{let pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Mt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),oi(S.__webglDepthbuffer,L,!1);else{let pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(L,S,q){let ft=n.get(L);S!==void 0&&We(ft.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&$n(L)}function Cn(L){let S=L.texture,q=n.get(L),ft=n.get(S);L.addEventListener("dispose",K),z(L);let pt=L.textures,Mt=L.isWebGLCubeRenderTarget===!0,Rt=pt.length>1;if(Rt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=S.version,o.memory.textures++),Mt){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ct=0;ct<S.mipmaps.length;ct++)q.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)q.__webglFramebuffer[ot]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ot=0,ct=pt.length;ot<ct;ot++){let Et=n.get(pt[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&At(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<pt.length;ot++){let ct=pt[ot];q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let Et=s.convert(ct.format,ct.colorSpace),Ot=s.convert(ct.type),U=A(ct.internalFormat,Et,Ot,ct.normalized,ct.colorSpace,L.isXRRenderTarget===!0),st=Ne(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),oi(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0)for(let ct=0;ct<S.mipmaps.length;ct++)We(q.__webglFramebuffer[ot][ct],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else We(q.__webglFramebuffer[ot],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ot=0,ct=pt.length;ot<ct;ot++){let Et=pt[ot],Ot=n.get(Et),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Ot.__webglTexture),De(U,Et),We(q.__webglFramebuffer,L,Et,i.COLOR_ATTACHMENT0+ot,U,0),M(Et)&&w(U)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ft.__webglTexture),De(ot,S),S.mipmaps.length>0)for(let ct=0;ct<S.mipmaps.length;ct++)We(q.__webglFramebuffer[ct],L,S,i.COLOR_ATTACHMENT0,ot,ct);else We(q.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,ot,0);M(S)?w(ot):S.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&$n(L)}function H(L){let S=L.textures;for(let q=0,ft=S.length;q<ft;q++){let pt=S[q];if(M(pt)&&pt.mipmapsAutoUpdate===!0){let Mt=R(L),Rt=n.get(pt).__webglTexture;e.bindTexture(Mt,Rt),w(Mt),e.unbindTexture()}}}let Mn=[];function Le(L){if(L.samples>0){if(At(L)===!1){let S=L.textures,q=L.width,ft=L.height,pt=i.COLOR_BUFFER_BIT,Mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),ot=S.length>1;if(ot)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ot=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,q,ft,0,0,q,ft,pt,i.NEAREST),c===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Mn.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Ot=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ne(L){return Math.min(r.maxSamples,L.samples)}function At(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function tn(L){let S=o.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function Kt(L,S){let q=L.colorSpace,ft=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ra&&q!==$i&&(Te.getTransfer(q)===Oe?(ft!==Yi||pt!==si)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",q)),S}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=ee,this.resetTextureUnits=ut,this.getTextureUnits=vt,this.setTextureUnits=Lt,this.setTexture2D=at,this.setTexture2DArray=Vt,this.setTexture3D=Yt,this.setTextureCube=Nt,this.rebindTextures=Zn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=$n,this.setupFrameBufferTexture=We,this.useMultisampledRTT=At,this.dispose=it}function Mw(i,t){function e(n,r=$i){let s,o=Te.getTransfer(r);if(n===si)return i.UNSIGNED_BYTE;if(n===fu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===of)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===du)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===cf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Yi)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===mu)return i.RED;if(n===gu)return i.RED_INTEGER;if(n===us)return i.RG;if(n===xu)return i.RG_INTEGER;if(n===yu)return i.RGBA_INTEGER;if(n===rl||n===sl||n===ol||n===al)if(o===Oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_u||n===vu||n===bu||n===Mu)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_u)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Su||n===wu||n===Tu||n===Eu||n===Au||n===ll||n===Ru)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Su||n===wu)return o===Oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Tu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eu)return s.COMPRESSED_R11_EAC;if(n===Au)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ll)return s.COMPRESSED_RG11_EAC;if(n===Ru)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Wu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Cu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ku)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wu)return o===Oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gu||n===Vu||n===Xu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Gu)return o===Oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===Yu||n===cl||n===$u)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===qu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Ew(i,t){function e(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function n(x,y){y.color.getRGB(x.fogColor.value,xf(i)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,P,M,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),m(x,y)):y.isMeshPhongMaterial?(s(x,y),f(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),p(x,y),y.isMeshPhysicalMaterial&&g(x,y,w)):y.isMeshMatcapMaterial?(s(x,y),_(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),C(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&l(x,y)):y.isPointsMaterial?c(x,y,P,M):y.isSpriteMaterial?u(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,e(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Fn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,e(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Fn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,e(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,e(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let P=t.get(y),M=P.envMap,w=P.envMapRotation;M&&(x.envMap.value=M,x.envMapRotation.value.setFromMatrix4(Tw.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(dx),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform))}function l(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function c(x,y,P,M){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*P,x.scale.value=M*.5,y.map&&(x.map.value=y.map,e(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,e(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,e(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function f(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function p(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,P){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Fn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){let P=t.get(y).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Aw(i,t,e,n){let r={},s={};function o(P,M){let w=M.program;n.uniformBlockBinding(P,w,r[P.id])}function l(P,M){let w=r[P.id];w===void 0&&(_(P),w=c(P),r[P.id]=w,P.addEventListener("dispose",x));let R=M.program;n.updateUBOMapping(P,R);let A=t.render.frame;s[P.id]!==A&&(u(P),s[P.id]=A)}function c(P){let M=i.createBuffer(),w=P.__size,R=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function u(P){let M=r[P.id],w=P.uniforms,R=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,h=w.length;A<h;A++){let I=w[A];if(Array.isArray(I))for(let z=0,N=I.length;z<N;z++)f(I[z],A,z,R);else f(I,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,M,w,R){if(p(P,M,w,R)===!0){let A=P.__offset,h=P.value;if(Array.isArray(h)){let I=0;for(let z=0;z<h.length;z++){let N=h[z],W=C(N,!0);m(N,P.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,P.__data)}}function m(P,M,w){typeof P=="number"||typeof P=="boolean"?M[w]=P:P.isMatrix3?(M[w]=P.elements[0],M[w+1]=P.elements[1],M[w+2]=P.elements[2],M[w+3]=0,M[w+4]=P.elements[3],M[w+5]=P.elements[4],M[w+6]=P.elements[5],M[w+7]=0,M[w+8]=P.elements[6],M[w+9]=P.elements[7],M[w+10]=P.elements[8],M[w+11]=0):ArrayBuffer.isView(P)?M.set(P.subarray(0,M.length-w),w):P.toArray(M,w)}function p(P,M,w,R){let A=P.value,h=M+"_"+w;if(Array.isArray(A)){R[h]===void 0&&(R[h]=[]);let I=R[h],z=!1;for(let N=0;N<A.length;N++)g(A[N],I,N)===!0&&(z=!0);return z}return g(A,R,h)}function g(P,M,w){if(M[w]===void 0)return typeof P=="number"||typeof P=="boolean"?M[w]=P:ArrayBuffer.isView(P)?M[w]=P.slice():M[w]=P.clone(),!0;{let R=M[w];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return M[w]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(R.equals(P)===!1)return R.copy(P),!0}}return!1}function _(P){let M=P.uniforms,w=0,R=16;for(let h=0,I=M.length;h<I;h++){let z=Array.isArray(M[h])?M[h]:[M[h]];for(let N=0,W=z.length;N<W;N++){let K=z[N],b=Array.isArray(K.value)?K.value:[K.value],X=Array.isArray(M[h])||Array.isArray(K.value),it=w;for(let Z=0,et=b.length;Z<et;Z++){let j=b[Z],ut=C(j,X),vt=w%R,Lt=vt%ut.boundary,ee=vt+Lt;w+=Lt,ee!==0&&R-ee<ut.storage&&(w+=R-ee),Z===0&&(it=w),w+=ut.storage}let $=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new $((w-it)/Float32Array.BYTES_PER_ELEMENT),K.__offset=it}}let A=w%R;return A>0&&(w+=R-A),P.__size=w,P.__cache={},this}function C(P,M){let w={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(w.boundary=4,w.storage=4):P.isVector2?(w.boundary=8,w.storage=8):P.isVector3||P.isColor?(w.boundary=16,w.storage=12):P.isVector4?(w.boundary=16,w.storage=16):P.isMatrix3?(w.boundary=16,w.storage=48):P.isMatrix4?(w.boundary=16,w.storage=64):P.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(w.boundary=16,w.storage=P.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",P),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(P){let M=P.target;M.removeEventListener("dispose",x),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function y(){for(let P in r)i.deleteBuffer(r[P]);r={},s={}}return{bind:o,update:l,dispose:y}}function Cw(){return vr===null&&(vr=new Ua(Rw,16,16,us,qi),vr.name="DFG_LUT",vr.minFilter=jn,vr.magFilter=jn,vr.wrapS=Nn,vr.wrapT=Nn,vr.generateMipmaps=!1,vr.needsUpdate=!0),vr}var G_,V_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tv,ev,nv,iv,rv,sv,ov,av,lv,cv,uv,hv,dv,fv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Ev,Av,Rv,Cv,Iv,Pv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Hv,Wv,Gv,Vv,Xv,qv,Yv,$v,Zv,Jv,Kv,Qv,jv,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,_b,vb,bb,Mb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Wb,Gb,Vb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,yM,_M,vM,bM,be,pl,Qu,MM,O0,SM,Cf,kt,br,Ju,TM,ix,B0,PM,LM,rx,sx,DM,NM,UM,Uo,qM,ox,ax,lx,cx,ux,hx,k0,z0,H0,W0,G0,If,Pf,Lf,Af,No,US,FS,q0,zS,Ku,qS,$S,JS,QS,tw,iw,Nf,Uf,hw,mw,gw,xw,yw,ex,dl,Rf,Sw,ww,Ff,Of,Tw,dx,Rw,vr,th,Bf=Jr(()=>{Ef();Ef();G_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V_=`#ifdef USE_ALPHAHASH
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
#endif`,X_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z_=`#ifdef USE_AOMAP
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
#endif`,J_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K_=`#ifdef USE_BATCHING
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
#endif`,Q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nv=`#ifdef USE_IRIDESCENCE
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
#endif`,iv=`#ifdef USE_BUMPMAP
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dv=`#define PI 3.141592653589793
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
} // validated`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nv=`#ifdef USE_ANISOTROPY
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
#endif`,Uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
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
#endif`,zv=`uniform sampler2D dfgLUT;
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
}`,Hv=`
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qv=`#if defined( USE_POINTS_UV )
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
#endif`,jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`#ifdef USE_MORPHTARGETS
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
#endif`,sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ob=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ub=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hb=`#ifdef USE_NORMALMAP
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
#endif`,db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ab=`float getShadowMask() {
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
}`,Rb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cb=`#ifdef USE_SKINNING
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
#endif`,Ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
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
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ub=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fb=`#ifdef USE_TRANSMISSION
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
#endif`,Ob=`#ifdef USE_TRANSMISSION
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform float backgroundBlurriness;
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
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$b=`#include <common>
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
}`,Zb=`#if DEPTH_PACKING == 3200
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
}`,Jb=`#define DISTANCE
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
}`,Kb=`#define DISTANCE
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`uniform float scale;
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
}`,eM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define LAMBERT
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
}`,oM=`#define MATCAP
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
}`,aM=`#define MATCAP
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
}`,lM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,uM=`#define PHONG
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
}`,hM=`#define PHONG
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
}`,dM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,pM=`#define TOON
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
}`,mM=`#define TOON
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
}`,gM=`uniform float size;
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
}`,xM=`uniform vec3 diffuse;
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
}`,yM=`#include <common>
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
}`,_M=`uniform vec3 color;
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
}`,vM=`uniform float rotation;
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
}`,bM=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:G_,alphahash_pars_fragment:V_,alphamap_fragment:X_,alphamap_pars_fragment:q_,alphatest_fragment:Y_,alphatest_pars_fragment:$_,aomap_fragment:Z_,aomap_pars_fragment:J_,batching_pars_vertex:K_,batching_vertex:Q_,begin_vertex:j_,beginnormal_vertex:tv,bsdfs:ev,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:rv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:ov,clipping_planes_vertex:av,color_fragment:lv,color_pars_fragment:cv,color_pars_vertex:uv,color_vertex:hv,common:dv,defaultnormal_vertex:fv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:xv,colorspace_fragment:yv,colorspace_pars_fragment:_v,envmap_fragment:vv,envmap_common_pars_fragment:bv,envmap_pars_fragment:Mv,envmap_pars_vertex:Sv,envmap_physical_pars_fragment:Nv,envmap_vertex:wv,fog_vertex:Tv,fog_pars_vertex:Ev,fog_fragment:Av,fog_pars_fragment:Rv,gradientmap_pars_fragment:Cv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Dv,lights_toon_fragment:Uv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Ov,lights_phong_pars_fragment:Bv,lights_physical_fragment:kv,lights_physical_pars_fragment:zv,lights_fragment_begin:Hv,lights_fragment_maps:Wv,lights_fragment_end:Gv,lightprobes_pars_fragment:Vv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:$v,map_fragment:Zv,map_pars_fragment:Jv,map_particle_fragment:Kv,map_particle_pars_fragment:Qv,metalnessmap_fragment:jv,metalnessmap_pars_fragment:tb,morphinstance_vertex:eb,morphcolor_vertex:nb,morphnormal_vertex:ib,morphtarget_pars_vertex:rb,morphtarget_vertex:sb,normal_fragment_begin:ob,normal_fragment_maps:ab,normal_pars_fragment:lb,normal_pars_vertex:cb,normal_vertex:ub,normalmap_pars_fragment:hb,clearcoat_normal_fragment_begin:db,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:pb,iridescence_pars_fragment:mb,opaque_fragment:gb,packing:xb,premultiplied_alpha_fragment:yb,project_vertex:_b,dithering_fragment:vb,dithering_pars_fragment:bb,roughnessmap_fragment:Mb,roughnessmap_pars_fragment:Sb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Tb,shadowmap_vertex:Eb,shadowmask_pars_fragment:Ab,skinbase_vertex:Rb,skinning_pars_vertex:Cb,skinning_vertex:Ib,skinnormal_vertex:Pb,specularmap_fragment:Lb,specularmap_pars_fragment:Db,tonemapping_fragment:Nb,tonemapping_pars_fragment:Ub,transmission_fragment:Fb,transmission_pars_fragment:Ob,uv_pars_fragment:Bb,uv_pars_vertex:kb,uv_vertex:zb,worldpos_vertex:Hb,background_vert:Wb,background_frag:Gb,backgroundCube_vert:Vb,backgroundCube_frag:Xb,cube_vert:qb,cube_frag:Yb,depth_vert:$b,depth_frag:Zb,distance_vert:Jb,distance_frag:Kb,equirect_vert:Qb,equirect_frag:jb,linedashed_vert:tM,linedashed_frag:eM,meshbasic_vert:nM,meshbasic_frag:iM,meshlambert_vert:rM,meshlambert_frag:sM,meshmatcap_vert:oM,meshmatcap_frag:aM,meshnormal_vert:lM,meshnormal_frag:cM,meshphong_vert:uM,meshphong_frag:hM,meshphysical_vert:dM,meshphysical_frag:fM,meshtoon_vert:pM,meshtoon_frag:mM,points_vert:gM,points_frag:xM,shadow_vert:yM,shadow_frag:_M,sprite_vert:vM,sprite_frag:bM},pl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ba(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ss(5,5,5),s=new gr({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Ls});s.uniforms.tEquirect.value=e;let o=new an(r,s),l=e.minFilter;return e.minFilter===Ns&&(e.minFilter=jn),new Io(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Qu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Io(1,10,null),this._boxMesh=new an(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hr||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};MM=256,O0=256,SM=512,Cf=class{constructor(t){this._cubeMapGenerator=new Qu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Zu(6/s),16),MM),l=Math.min(2*o,O0),c=2/l,u=2/o,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ju(o,!1,!1),n.texture.minFilter=jn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wM());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(m.width/l),p.sourceSize.value=l,p.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Hr||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Zu(r),O0),SM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ju(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},br={basic:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Yn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Yn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Yn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Yn([kt.points,kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Yn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Yn([kt.common,kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Yn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Yn([kt.sprite,kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Yn([kt.common,kt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Yn([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};br.physical={uniforms:Yn([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};Ju={r:0,b:0,g:0},TM=new Ge,ix=new fe;ix.set(-1,0,0,0,1,0,0,0,1);B0=256,PM=3,LM=20,rx=256,sx=16,DM=3,NM=new rt,UM=new re,Uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=NM}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(UM));let x=new Io(n,r,f);return x.position.copy(l),x.update(c,t),c.autoClear=m,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=_,t.background=C,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(B0,Zu(t))}_fromTexture(t,e){t.mapping===Hr||t.mapping===cs?this._setSize(t.image.length===0?B0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ju(t,!1,!1),n=Math.log2(t)-PM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ju(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=FM(),this._integrationMaterial=OM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/sx);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-DM)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(rx*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=BM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};qM={[Jd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Qd]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[tf]:"AGX_TONE_MAPPING",[ef]:"NEUTRAL_TONE_MAPPING",[jd]:"CUSTOM_TONE_MAPPING"};ox=new Vn,ax=new kr(1,1),lx=new ka(1),cx=new Ia,ux=new Xc,hx=new Ba,k0=[],z0=[],H0=new Float32Array(16),W0=new Float32Array(9),G0=new Float32Array(4);If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fS(e.type)}},Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=DS(e.type)}},Lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},Af=/(\w+)(\])?(\[|\.)?/g;No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);NS(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};US=37297,FS=0;q0=new fe;zS={[Jd]:"Linear",[Kd]:"Reinhard",[Qd]:"Cineon",[el]:"ACESFilmic",[tf]:"AgX",[ef]:"Neutral",[jd]:"Custom"};Ku=new rt;qS=/^[ \t]*#include +<([\w\d./]+)>/gm;$S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;JS={[tl]:"SHADOWMAP_TYPE_PCF",[Po]:"SHADOWMAP_TYPE_VSM"};QS={[cs]:"ENVMAP_MODE_REFRACTION"};tw={[uu]:"ENVMAP_BLENDING_MULTIPLY",[h0]:"ENVMAP_BLENDING_MIX",[d0]:"ENVMAP_BLENDING_ADD"};iw=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uf(t),e.set(t,n)),n}},Uf=class{constructor(t){this.id=iw++,this.code=t,this.usedTimes=0}};hw=0;mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gw=`uniform sampler2D shadow_pass;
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
}`,xw=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],yw=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],ex=new Ge,dl=new rt,Rf=new rt;Sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ww=`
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

}`,Ff=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gr({vertexShader:Sw,fragmentShader:ww,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new Xa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Of=class extends ur{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,m=null,p=null,g=null,_=null,C=typeof XRWebGLBinding<"u",x=new Ff,y={},P=e.getContextAttributes(),M=null,w=null,R=[],A=[],h=new de,I=null,z=null,N=new Gn;N.viewport=new Xe;let W=new Gn;W.viewport=new Xe;let K=[N,W],b=new au,X=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let at=R[lt];return at===void 0&&(at=new To,R[lt]=at),at.getTargetRaySpace()},this.getControllerGrip=function(lt){let at=R[lt];return at===void 0&&(at=new To,R[lt]=at),at.getGripSpace()},this.getHand=function(lt){let at=R[lt];return at===void 0&&(at=new To,R[lt]=at),at.getHandSpace()};function $(lt){let at=A.indexOf(lt.inputSource);if(at===-1)return;let Vt=R[at];Vt!==void 0&&(Vt.update(lt.inputSource,lt.frame,u||o),Vt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",et);for(let lt=0;lt<R.length;lt++){let at=A[lt];at!==null&&(A[lt]=null,R[lt].disconnect(at))}X=null,it=null,x.reset();for(let lt in y)delete y[lt];if(t.setRenderTarget(M),g=null,p=null,m=null,r=null,w=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(h.width,h.height,!1),z!==null){let lt=z.camera;lt.fov=z.fov,lt.zoom=z.zoom,lt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",et),P.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(h),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Yt=null,Nt=null;P.depth&&(Nt=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=P.stencil?_r:cr,Yt=P.stencil?Us:Xi);let ue={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};m=this.getBinding(),p=m.createProjectionLayer(ue),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new di(p.textureWidth,p.textureHeight,{format:Yi,type:si,depthTexture:new kr(p.textureWidth,p.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Vt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,Vt),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new di(g.framebufferWidth,g.framebufferHeight,{format:Yi,type:si,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function et(lt){for(let at=0;at<lt.removed.length;at++){let Vt=lt.removed[at],Yt=A.indexOf(Vt);Yt>=0&&(A[Yt]=null,R[Yt].disconnect(Vt))}for(let at=0;at<lt.added.length;at++){let Vt=lt.added[at],Yt=A.indexOf(Vt);if(Yt===-1){for(let ue=0;ue<R.length;ue++)if(ue>=A.length){A.push(Vt),Yt=ue;break}else if(A[ue]===null){A[ue]=Vt,Yt=ue;break}if(Yt===-1)break}let Nt=R[Yt];Nt&&Nt.connect(Vt)}}function j(lt,at){at===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(at.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;let at=lt.near,Vt=lt.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(Vt=x.depthFar)),b.near=W.near=N.near=at,b.far=W.far=N.far=Vt,(X!==b.near||it!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),X=b.near,it=b.far),b.layers.mask=lt.layers.mask|6,N.layers.mask=b.layers.mask&-5,W.layers.mask=b.layers.mask&-3;let Yt=lt.parent,Nt=b.cameras;j(b,Yt);for(let ue=0;ue<Nt.length;ue++)j(Nt[ue],Yt);b.projectionMatrix.copy(N.projectionMatrix),b.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&lt.isPerspectiveCamera&&(z={camera:lt,fov:lt.fov,zoom:lt.zoom}),ut(lt,b,Yt)};function ut(lt,at,Vt){Vt===null?lt.matrix.copy(at.matrixWorld):(lt.matrix.copy(Vt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(at.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(at.projectionMatrix),lt.projectionMatrixInverse.copy(at.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Wc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(lt){c=lt,p!==null&&(p.fixedFoveation=lt),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=lt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)},this.getCameraTexture=function(lt){return y[lt]};let vt=null;function Lt(lt,at){if(f=at.getViewerPose(u||o),_=at,f!==null){let Vt=f.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let Yt=!1;Vt.length!==b.cameras.length&&(b.cameras.length=0,Yt=!0);for(let _t=0;_t<Vt.length;_t++){let De=Vt[_t],ve=null;if(g!==null)ve=g.getViewport(De);else{let ln=m.getViewSubImage(p,De);ve=ln.viewport,_t===0&&(t.setRenderTargetTextures(w,ln.colorTexture,ln.depthStencilTexture),t.setRenderTarget(w))}let pe=K[_t];pe===void 0&&(pe=new Gn,pe.layers.enable(_t),pe.viewport=new Xe,K[_t]=pe),pe.matrix.fromArray(De.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(De.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(ve.x,ve.y,ve.width,ve.height),_t===0&&(b.matrix.copy(pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Yt===!0&&b.cameras.push(pe)}let Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){m=n.getBinding();let _t=m.getDepthInformation(Vt[0]);_t&&_t.isValid&&_t.texture&&x.init(_t,r.renderState)}if(Nt&&Nt.includes("camera-access")&&C){t.state.unbindTexture(),m=n.getBinding();for(let _t=0;_t<Vt.length;_t++){let De=Vt[_t].camera;if(De){let ve=y[De];ve||(ve=new za,y[De]=ve);let pe=m.getCameraImage(De);ve.sourceTexture=pe}}}}for(let Vt=0;Vt<R.length;Vt++){let Yt=A[Vt],Nt=R[Vt];Yt!==null&&Nt!==void 0&&Nt.update(Yt,at,u||o)}vt&&vt(lt,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),_=null}let ee=new nx;ee.setAnimationLoop(Lt),this.setAnimationLoop=function(lt){vt=lt},this.dispose=function(){}}},Tw=new Ge,dx=new fe;dx.set(-1,0,0,0,1,0,0,0,1);Rw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vr=null;th=class{constructor(t={}){let{canvas:e=S0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:g=si}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let C=g,x=new Set([yu,xu,gu]),y=new Set([si,Xi,Do,Us,fu,pu]),P=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,h=[],I=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,W=!1,K=null,b=null,X=null,it=null;this._outputColorSpace=dn;let $=0,Z=0,et=null,j=-1,ut=null,vt=new Xe,Lt=new Xe,ee=null,lt=new re(0),at=0,Vt=e.width,Yt=e.height,Nt=1,ue=null,je=null,_t=new Xe(0,0,Vt,Yt),De=new Xe(0,0,Vt,Yt),ve=!1,pe=new rs,ln=new Yc,qe=!1,Rn=!1,We=new Ge,oi=new rt,fn=new Xe,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function Cn(){return et===null?Nt:1}let H=n;function Mn(T,k){return e.getContext(T,k)}let Le,Ne,At,tn,Kt,oe,L,S,q,ft,pt,Mt,Rt,ot,ct,Et,Ot,U,st,xt,St,Ct,Dt;try{let T={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let k="webgl2";if(H=Mn(k,T),H===null)throw Mn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(T){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),se("WebGLRenderer: "+T.message),T}function zt(){Le=new zM(H),Le.init(),St=new Mw(H,Le),Ne=new CM(H,Le,t,St),At=new vw(H,Le),Ne.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),b=H.createFramebuffer(),X=H.createFramebuffer(),it=H.createFramebuffer(),tn=new GM(H),Kt=new ow,oe=new bw(H,Le,At,Kt,Ne,St,tn),L=new kM(N),S=new W_(H),Ct=new AM(H,S),q=new HM(H,S,tn,Ct),ft=new XM(H,q,S,Ct,tn),U=new VM(H,Ne,oe),ct=new IM(Kt),pt=new sw(N,L,Le,Ne,Ct,ct),Mt=new Ew(N,Kt),Rt=new lw,ot=new pw(Le),Ot=new EM(N,L,At,ft,_,c),Et=new _w(N,ft,Ne),Dt=new Aw(H,tn,Ne,At),st=new RM(H,Le,tn),xt=new WM(H,Le,tn),tn.programs=pt.programs,N.capabilities=Ne,N.extensions=Le,N.properties=Kt,N.renderLists=Rt,N.shadowMap=Et,N.state=At,N.info=tn}C!==si&&(z=new YM(C,e.width,e.height,l,r,s));let yt=new Of(N,H);this.xr=yt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Le.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Le.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(T){T===void 0||T===Nt||(Nt=T,this.setSize(Vt,Yt,!1))},this.getSize=function(T){return T.set(Vt,Yt)},this.setSize=function(T,k,nt=!0){if(yt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=T,Yt=k,e.width=Math.floor(T*Nt),e.height=Math.floor(k*Nt),nt===!0&&(e.style.width=T+"px",e.style.height=k+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Vt*Nt,Yt*Nt).floor()},this.setDrawingBufferSize=function(T,k,nt){Vt=T,Yt=k,Nt=nt,e.width=Math.floor(T*nt),e.height=Math.floor(k*nt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(C===si){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(vt)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,k,nt,Y){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,k,nt,Y),At.viewport(vt.copy(_t).multiplyScalar(Cn()).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,k,nt,Y){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,k,nt,Y),At.scissor(Lt.copy(De).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){At.setScissorTest(ve=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){je=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,nt=!0){let Y=0;if(T){let G=!1;if(et!==null){let wt=et.texture.format;G=x.has(wt)}if(G){let wt=et.texture.type,Bt=y.has(wt),Tt=Ot.getClearColor(),Ut=Ot.getClearAlpha(),te=Tt.r,Qt=Tt.g,Me=Tt.b;Bt?(P[0]=te,P[1]=Qt,P[2]=Me,P[3]=Ut,H.clearBufferuiv(H.COLOR,0,P)):(M[0]=te,M[1]=Qt,M[2]=Me,M[3]=Ut,H.clearBufferiv(H.COLOR,0,M))}else Y|=H.COLOR_BUFFER_BIT}k&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),K=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),z!==null&&z.dispose(),Ot.dispose(),Rt.dispose(),ot.dispose(),oe.dispose(),Kt.dispose(),L.dispose(),ft.dispose(),q.dispose(),Ct.dispose(),Dt.dispose(),pt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Bs),yt.removeEventListener("sessionend",Ho),Ci.stop()};function ne(T){T.preventDefault(),mf("WebGLRenderer: Context Lost."),W=!0}function Xt(){mf("WebGLRenderer: Context Restored."),W=!1;let T=tn.autoReset,k=Et.enabled,nt=Et.autoUpdate,Y=Et.needsUpdate,G=Et.type;zt(),tn.autoReset=T,Et.enabled=k,Et.autoUpdate=nt,Et.needsUpdate=Y,Et.type=G}function Pt(T){se("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function le(T){let k=T.target;k.removeEventListener("dispose",le),Be(k)}function Be(T){cn(T),Kt.remove(T)}function cn(T){let k=Kt.get(T).programs;k!==void 0&&(k.forEach(function(nt){pt.releaseProgram(nt)}),(T.isShaderMaterial||T.isNodeMaterial)&&pt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,nt,Y,G,wt){k===null&&(k=$n);let Bt=G.isMesh&&G.matrixWorld.determinantAffine()<0,Tt=fs(T,k,nt,Y,G);At.setMaterial(Y,Bt);let Ut=nt.index,te=1;if(Y.wireframe===!0){if(Ut=q.getWireframeAttribute(nt),Ut===void 0)return;te=2}let Qt=nt.drawRange,Me=nt.attributes.position,Zt=Qt.start*te,me=(Qt.start+Qt.count)*te;wt!==null&&(Zt=Math.max(Zt,wt.start*te),me=Math.min(me,(wt.start+wt.count)*te)),Ut!==null?(Zt=Math.max(Zt,0),me=Math.min(me,Ut.count)):Me!=null&&(Zt=Math.max(Zt,0),me=Math.min(me,Me.count));let ye=me-Zt;if(ye<0||ye===1/0)return;Ct.setup(G,Y,Tt,nt,Ut);let ke,Pe=st;if(Ut!==null&&(ke=S.get(Ut),Pe=xt,Pe.setIndex(ke)),G.isMesh)Y.wireframe===!0?(At.setLineWidth(Y.wireframeLinewidth*Cn()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if(G.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),At.setLineWidth(ze*Cn()),G.isLineSegments?Pe.setMode(H.LINES):G.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else G.isPoints?Pe.setMode(H.POINTS):G.isSprite&&Pe.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,qt=G._multiDrawCounts,Sn=G._multiDrawCount,Se=Ut?S.get(Ut).bytesPerElement:1,wn=Kt.get(Y).currentProgram.getUniforms();for(let un=0;un<Sn;un++)wn.setValue(H,"_gl_DrawID",un),Pe.render(ze[un]/Se,qt[un])}else if(G.isInstancedMesh)Pe.renderInstances(Zt,ye,G.count);else if(nt.isInstancedBufferGeometry){let ze=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,qt=Math.min(nt.instanceCount,ze);Pe.renderInstances(Zt,ye,qt)}else Pe.render(Zt,ye)};function Zi(T,k,nt,Y){K!==null&&T.isNodeMaterial&&K.setObject(Y,T),qe===!0&&ct.setState(T,nt,!1),T.transparent===!0&&T.side===qn&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,On(T,k,Y),T.side=xr,T.needsUpdate=!0,On(T,k,Y),T.side=qn):On(T,k,Y)}this.compile=function(T,k,nt=null){nt===null&&(nt=T),K!==null&&K.renderStart(T,k,nt),A=ot.get(nt),A.init(k),I.push(A),nt.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),T!==nt&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),K!==null&&K.updateLights(A.state.lightsArray),Rn=this.localClippingEnabled,qe=ct.init(this.clippingPlanes,Rn),qe===!0&&ct.setGlobalState(this.clippingPlanes,k),K!==null&&Et.render(A.state.shadowsArray,nt,k);let Y=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let wt=G.material;if(wt)if(Array.isArray(wt))for(let Bt=0;Bt<wt.length;Bt++){let Tt=wt[Bt];Zi(Tt,nt,k,G),Y.add(Tt)}else Zi(wt,nt,k,G),Y.add(wt)}),A=I.pop(),K!==null&&K.renderEnd(),Y},this.compileAsync=function(T,k,nt=null){let Y=this.compile(T,k,nt);return new Promise(G=>{function wt(){if(Y.forEach(function(Bt){let Ut=Kt.get(Bt).currentProgram;(Ut===void 0||Ut.isReady())&&Y.delete(Bt)}),Y.size===0){G(T);return}setTimeout(wt,10)}Le.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ri=null;function Ji(T){Ri&&Ri(T)}function Bs(){Ci.stop()}function Ho(){Ci.start()}let Ci=new nx;Ci.setAnimationLoop(Ji),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(T){Ri=T,yt.setAnimationLoop(T),T===null?Ci.stop():Ci.start()},yt.addEventListener("sessionstart",Bs),yt.addEventListener("sessionend",Ho),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;K!==null&&K.renderStart(T,k);let nt=yt.enabled===!0&&yt.isPresenting===!0,Y=z!==null&&(et===null||nt)&&z.begin(N,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(k),k=yt.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,k,et),A=ot.get(T,I.length),A.init(k),A.state.textureUnits=oe.getTextureUnits(),I.push(A),We.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ln.setFromArrayCamera(k):pe.setFromProjectionMatrix(We,Ei,k.reversedDepth),Rn=this.localClippingEnabled,qe=ct.init(this.clippingPlanes,Rn),R=Rt.get(T,h.length),R.init(),h.push(R),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Bt=N.xr.getDepthSensingMesh();Bt!==null&&Wr(Bt,k,-1/0,N.sortObjects)}Wr(T,k,0,N.sortObjects),R.finish(),K!==null&&K.updateLights(A.state.lightsArray),N.sortObjects===!0&&R.sort(ue,je),Zn=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Zn&&Ot.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),qe===!0&&ct.beginShadows();let G=A.state.shadowsArray;if(Et.render(G,T,k),qe===!0&&ct.endShadows(),(Y&&z.hasRenderPass())===!1){let Bt=R.opaque,Tt=R.transmissive;if(A.setupLights(),k.isArrayCamera){let Ut=k.cameras;if(Tt.length>0)for(let te=0,Qt=Ut.length;te<Qt;te++){let Me=Ut[te];sn(Bt,Tt,T,Me)}Zn&&Ot.render(T);for(let te=0,Qt=Ut.length;te<Qt;te++){let Me=Ut[te];ks(R,T,Me,Me.viewport)}}else Tt.length>0&&sn(Bt,Tt,T,k),Zn&&Ot.render(T),ks(R,T,k)}et!==null&&Z===0&&(oe.updateMultisampleRenderTarget(et),oe.updateRenderTargetMipmap(et)),Y&&z.end(N),T.isScene===!0&&T.onAfterRender(N,T,k),Ct.resetDefaultState(),j=-1,ut=null,I.pop(),I.length>0?(A=I[I.length-1],oe.setTextureUnits(A.state.textureUnits),qe===!0&&ct.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,h.pop(),h.length>0?R=h[h.length-1]:R=null,K!==null&&K.renderEnd()};function Wr(T,k,nt,Y){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)nt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Bt=k.isArrayCamera?ln:pe;if(!T.frustumCulled||T.intersectsFrustum(Bt)){Y&&fn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(We);let Tt=ft.update(T),Ut=T.material;Ut.visible&&R.push(T,Tt,Ut,nt,fn.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Bt=k.isArrayCamera?ln:pe;if(!T.frustumCulled||T.intersectsFrustum(Bt)){let Tt=ft.update(T),Ut=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),fn.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),fn.copy(Tt.boundingSphere.center)),fn.applyMatrix4(T.matrixWorld).applyMatrix4(We)),Array.isArray(Ut)){let te=Tt.groups;for(let Qt=0,Me=te.length;Qt<Me;Qt++){let Zt=te[Qt],me=Ut[Zt.materialIndex];me&&me.visible&&R.push(T,Tt,me,nt,fn.z,Zt,k)}}else Ut.visible&&R.push(T,Tt,Ut,nt,fn.z,null,k)}}}let wt=T.children;for(let Bt=0,Tt=wt.length;Bt<Tt;Bt++)Wr(wt[Bt],k,nt,Y)}function ks(T,k,nt,Y){let{opaque:G,transmissive:wt,transparent:Bt}=T;A.setupLightsView(nt),qe===!0&&ct.setGlobalState(N.clippingPlanes,nt),Y&&At.viewport(vt.copy(Y)),G.length>0&&hs(G,k,nt),wt.length>0&&hs(wt,k,nt),Bt.length>0&&hs(Bt,k,nt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function sn(T,k,nt,Y){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Zt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new di(1,1,{generateMipmaps:!0,type:Zt?qi:si,minFilter:Ns,samples:Math.max(4,Ne.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let wt=A.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||vt;wt.setSize(Bt.z*N.transmissionResolutionScale,Bt.w*N.transmissionResolutionScale);let Tt=N.getRenderTarget(),Ut=N.getActiveCubeFace(),te=N.getActiveMipmapLevel();N.setRenderTarget(wt),N.getClearColor(lt),at=N.getClearAlpha(),at<1&&N.setClearColor(16777215,.5),N.clear(),Zn&&Ot.render(nt);let Qt=N.toneMapping;N.toneMapping=yr;let Me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),qe===!0&&ct.setGlobalState(N.clippingPlanes,Y),hs(T,nt,Y),oe.updateMultisampleRenderTarget(wt),oe.updateRenderTargetMipmap(wt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let me=0,ye=k.length;me<ye;me++){let ke=k[me],{object:Pe,geometry:ze,material:qt,group:Sn}=ke;if(qt.side===qn&&Pe.layers.test(Y.layers)){let Se=qt.side;qt.side=Fn,qt.needsUpdate=!0,xl(Pe,nt,Y,ze,qt,Sn),qt.side=Se,qt.needsUpdate=!0,Zt=!0}}Zt===!0&&(oe.updateMultisampleRenderTarget(wt),oe.updateRenderTargetMipmap(wt))}N.setRenderTarget(Tt,Ut,te),N.setClearColor(lt,at),Me!==void 0&&(Y.viewport=Me),N.toneMapping=Qt}function hs(T,k,nt){let Y=k.isScene===!0?k.overrideMaterial:null;for(let G=0,wt=T.length;G<wt;G++){let Bt=T[G],{object:Tt,geometry:Ut,group:te}=Bt,Qt=Bt.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Tt.layers.test(nt.layers)&&xl(Tt,k,nt,Ut,Qt,te)}}function xl(T,k,nt,Y,G,wt){K!==null&&G.isNodeMaterial&&K.setObject(T,G),T.onBeforeRender(N,k,nt,Y,G,wt),T.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(N,k,nt,Y,T,wt),G.transparent===!0&&G.side===qn&&G.forceSinglePass===!1?(G.side=Fn,G.needsUpdate=!0,N.renderBufferDirect(nt,k,Y,G,T,wt),G.side=xr,G.needsUpdate=!0,N.renderBufferDirect(nt,k,Y,G,T,wt),G.side=qn):N.renderBufferDirect(nt,k,Y,G,T,wt),T.onAfterRender(N,k,nt,Y,G,wt)}function In(T){let k=0;for(let nt of T)nt.texture!==null&&k++;return k}function On(T,k,nt){k.isScene!==!0&&(k=$n);let Y=Kt.get(T),G=A.state.lights,wt=A.state.shadowsArray,Bt=G.state.version,Tt=pt.getParameters(T,G.state,wt,k,nt,A.state.lightProbeGridArray),Ut=pt.getProgramCacheKey(Tt),te=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=L.get(T.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,te===void 0&&(T.addEventListener("dispose",le),te=new Map,Y.programs=te,Y.programVariants=new Map);let Me=te.get(Ut);if(Me!==void 0){if(Y.currentProgram===Me&&Y.lightsStateVersion===Bt)return ds(T,Tt),Me}else Tt.uniforms=pt.getUniforms(T),K!==null&&T.isNodeMaterial&&K.build(T,nt,Tt),T.onBeforeCompile(Tt,N),Me=pt.acquireProgram(Tt,Ut),te.set(Ut,Me),Y.uniforms=Tt.uniforms;let Zt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Zt.clippingPlanes=ct.uniform),ds(T,Tt),Y.needsLights=Mr(T),Y.lightsStateVersion=Bt,Y.needsLights&&(Zt.ambientLightColor.value=G.state.ambient,Zt.sunLights.value=G.state.sun,Zt.sunLightShadows.value=G.state.sunShadow,Zt.directionalLights.value=G.state.directional,Zt.directionalLightShadows.value=G.state.directionalShadow,Zt.spotLights.value=G.state.spot,Zt.spotLightShadows.value=G.state.spotShadow,Zt.rectAreaLights.value=G.state.rectArea,Zt.ltc_1.value=G.state.rectAreaLTC1,Zt.ltc_2.value=G.state.rectAreaLTC2,Zt.pointLights.value=G.state.point,Zt.pointLightShadows.value=G.state.pointShadow,Zt.hemisphereLights.value=G.state.hemi,Zt.sunShadowMatrix.value=G.state.sunShadowMatrix,Zt.sunShadowCascade.value=G.state.sunShadowCascade,Zt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Zt.spotLightMatrix.value=G.state.spotLightMatrix,Zt.spotLightMap.value=G.state.spotLightMap,Zt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.numLightProbeGrids=In(A.state.lightProbeGridArray),Y.currentProgram=Me,Y.uniformsList=null,Me}function Ii(T,k,nt,Y,G){let wt=Kt.get(T),Bt=wt.currentProgram.id+","+Y+","+G,Tt=wt.programVariants.get(Bt);return Tt===void 0?(Tt=On(T,k,nt),wt.programVariants.set(Bt,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=Y,wt.toneMapping=G),Tt}function zs(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=No.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function ds(T,k){let nt=Kt.get(T);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function fs(T,k,nt,Y,G){k.isScene!==!0&&(k=$n),oe.resetTextureUnits();let wt=k.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Tt=et===null?N.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Te.workingColorSpace,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,te=L.get(Y.envMap||Bt,Ut),Qt=Y.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Me=!!nt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Zt=!!nt.morphAttributes.position,me=!!nt.morphAttributes.normal,ye=!!nt.morphAttributes.color,ke=yr;Y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ke=N.toneMapping);let Pe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ze=Pe!==void 0?Pe.length:0,qt=Kt.get(Y),Sn=A.state.lights;if(qe===!0&&(Rn===!0||T!==ut)){let He=T===ut&&Y.id===j;ct.setState(Y,T,He)}let Se=!1,wn=!1;Y.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Sn.state.version||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==te||Y.fog===!0&&qt.fog!==wt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ct.numPlanes||qt.numIntersection!==ct.numIntersection)||qt.vertexAlphas!==Qt||qt.vertexTangents!==Me||qt.morphTargets!==Zt||qt.morphNormals!==me||qt.morphColors!==ye||qt.morphTargetsCount!==ze||qt.numLightProbeGrids!==In(A.state.lightProbeGridArray)?Se=!0:(qt.outputColorSpace!==Tt||qt.toneMapping!==ke)&&(wn=!0):(Se=!0,qt.__version=Y.version);let un=qt.currentProgram;(Se===!0||wn===!0)&&(un=wn===!0?Ii(Y,k,G,Tt,ke):On(Y,k,G),K&&Y.isNodeMaterial&&K.onUpdateProgram(Y,un,qt));let mi=!1,Ee=!1,Pi=!1,ge=un.getUniforms(),on=qt.uniforms;if(At.useProgram(un.program)&&(mi=!0,Ee=!0,Pi=!0),Y.id!==j&&(j=Y.id,Ee=!0),mi||ut!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ge.setValue(H,"projectionMatrix",T.projectionMatrix),ge.setValue(H,"viewMatrix",T.matrixWorldInverse);let hn=ge.map.cameraPosition;hn!==void 0&&hn.setValue(H,oi.setFromMatrixPosition(T.matrixWorld)),Ne.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),ut!==T&&(ut=T,Ee=!0,Pi=!0)}if(qt.needsLights&&(Sn.state.sunShadowMap.length>0&&ge.setValue(H,"sunShadowMap",Sn.state.sunShadowMap,oe),Sn.state.directionalShadowMap.length>0&&ge.setValue(H,"directionalShadowMap",Sn.state.directionalShadowMap,oe),Sn.state.spotShadowMap.length>0&&ge.setValue(H,"spotShadowMap",Sn.state.spotShadowMap,oe),Sn.state.pointShadowMap.length>0&&ge.setValue(H,"pointShadowMap",Sn.state.pointShadowMap,oe)),G.isSkinnedMesh){ge.setOptional(H,G,"bindMatrix"),ge.setOptional(H,G,"bindMatrixInverse");let He=G.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ge.setValue(H,"boneTexture",He.boneTexture,oe))}G.isBatchedMesh&&(ge.setOptional(H,G,"batchingTexture"),ge.setValue(H,"batchingTexture",G._matricesTexture,oe),ge.setOptional(H,G,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",G._indirectTexture,oe),ge.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",G._colorsTexture,oe));let yn=nt.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&U.update(G,nt,un),(Ee||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,ge.setValue(H,"receiveShadow",G.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Cw()),Ee){if(ge.setValue(H,"toneMappingExposure",N.toneMappingExposure),qt.needsLights&&Gr(on,Pi),wt&&Y.fog===!0&&Mt.refreshFogUniforms(on,wt),Mt.refreshMaterialUniforms(on,Y,Nt,Yt,A.state.transmissionRenderTarget[T.id]),qt.needsLights&&qt.numLightProbeGrids>0){let He=w,hn=0;for(let Pn of A.state.lightProbeGridArray)Pn.texture!==null&&(He.textures[hn]=Pn.texture,He.min[hn]=Pn.boundingBox.min,He.max[hn]=Pn.boundingBox.max,He.resolution[hn]=Pn.resolution,He.intensity[hn]=Pn.intensity,hn++);for(let Pn in He)He[Pn].length=hn;on.probesSH.value=He.textures,on.probesMin.value=He.min,on.probesMax.value=He.max,on.probesResolution.value=He.resolution,on.probesIntensity.value=He.intensity}No.upload(H,zs(qt),on,oe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(No.upload(H,zs(qt),on,oe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(H,"center",G.center),ge.setValue(H,"modelViewMatrix",G.modelViewMatrix),ge.setValue(H,"normalMatrix",G.normalMatrix),ge.setValue(H,"modelMatrix",G.matrixWorld),Y.uniformsGroups!==void 0){let He=Y.uniformsGroups;for(let hn=0,Pn=He.length;hn<Pn;hn++){let Wo=He[hn];Dt.update(Wo,un),Dt.bind(Wo,un)}}return un}function Gr(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Mr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,k,nt){let Y=Kt.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Kt.get(T.texture).__webglTexture=k,Kt.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:nt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let nt=Kt.get(T);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,nt=0){et=T,$=k,Z=nt;let Y=null,G=!1,wt=!1;if(T){let Tt=Kt.get(T);if(Tt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),vt.copy(T.viewport),Lt.copy(T.scissor),ee=T.scissorTest,At.viewport(vt),At.scissor(Lt),At.setScissorTest(ee),j=-1;return}else if(Tt.__webglFramebuffer===void 0)oe.setupRenderTarget(T);else if(Tt.__hasExternalTextures)oe.rebindTextures(T,Kt.get(T.texture).__webglTexture,Kt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&Kt.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(wt=!0);let te=Kt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(te[k])?Y=te[k][nt]:Y=te[k],G=!0):T.samples>0&&oe.useMultisampledRTT(T)===!1?Y=Kt.get(T).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[nt]:Y=te,vt.copy(T.viewport),Lt.copy(T.scissor),ee=T.scissorTest}else vt.copy(_t).multiplyScalar(Nt).round(),Lt.copy(De).multiplyScalar(Nt).round(),ee=ve;if(nt!==0&&(Y=b),At.bindFramebuffer(H.FRAMEBUFFER,Y)&&At.drawBuffers(T,Y),At.viewport(vt),At.scissor(Lt),At.setScissorTest(ee),G){let Tt=Kt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,nt)}else if(wt){let Tt=k;for(let Ut=0;Ut<T.textures.length;Ut++){let te=Kt.get(T.textures[Ut]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ut,te.__webglTexture,nt,Tt)}}else if(T!==null&&nt!==0){let Tt=Kt.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,nt)}j=-1};function Ki(T){let k=Kt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Ne.textureFormatReadable(T.format),k.__typeReadable=Ne.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,nt,Y,G,wt,Bt,Tt=0){if(!(T&&T.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let te=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);try{let Qt=T.textures[Tt],Me=Qt.format,Zt=Qt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let me=Ki(Qt);if(me.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Y&&nt>=0&&nt<=T.height-G&&H.readPixels(k,nt,Y,G,St.convert(Me),St.convert(Zt),wt)}finally{At.bindFramebuffer(H.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(T,k,nt,Y,G,wt,Bt,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Kt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ut=Ut[Bt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(k>=0&&k<=T.width-Y&&nt>=0&&nt<=T.height-G){let te=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,Ut);let Qt=T.textures[Tt],Me=Qt.format,Zt=Qt.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let me=Ki(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),H.readPixels(k,nt,Y,G,St.convert(Me),St.convert(Zt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(H.READ_FRAMEBUFFER,te);let ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await T0(H,ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ye),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ye),H.deleteSync(ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,nt=0){let Y=Math.pow(2,-nt),G=Math.floor(T.image.width*Y),wt=Math.floor(T.image.height*Y),Bt=k!==null?k.x:0,Tt=k!==null?k.y:0;oe.setTexture2D(T,0),At.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,nt,0,0,Bt,Tt,G,wt),At.unbindTexture()},this.copyTextureToTexture=function(T,k,nt=null,Y=null,G=0,wt=0){let Bt,Tt,Ut,te,Qt,Me,Zt,me,ye,ke=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(nt!==null)Bt=nt.max.x-nt.min.x,Tt=nt.max.y-nt.min.y,Ut=nt.isBox3?nt.max.z-nt.min.z:1,te=nt.min.x,Qt=nt.min.y,Me=nt.isBox3?nt.min.z:0;else{let ge=Math.pow(2,-G);Bt=Math.floor(T.width*ge),Tt=Math.floor(T.height*ge),T.isDataArrayTexture?Ut=ke.depth:T.isData3DTexture?Ut=Math.floor(ke.depth*ge):Ut=1,te=0,Qt=0,Me=0}Y!==null?(Zt=Y.x,me=Y.y,ye=Y.z):(Zt=0,me=0,ye=0);let Pe=St.convert(k.format),ze=St.convert(k.type),qt;k.isData3DTexture?(oe.setTexture3D(k,0),qt=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(oe.setTexture2DArray(k,0),qt=H.TEXTURE_2D_ARRAY):(oe.setTexture2D(k,0),qt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Sn=At.getParameter(H.UNPACK_ROW_LENGTH),Se=At.getParameter(H.UNPACK_IMAGE_HEIGHT),wn=At.getParameter(H.UNPACK_SKIP_PIXELS),un=At.getParameter(H.UNPACK_SKIP_ROWS),mi=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,ke.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ke.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,te),At.pixelStorei(H.UNPACK_SKIP_ROWS,Qt),At.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let Ee=T.isDataArrayTexture||T.isData3DTexture,Pi=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ge=Kt.get(T),on=Kt.get(k),yn=Kt.get(ge.__renderTarget),He=Kt.get(on.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,yn.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let hn=0;hn<Ut;hn++)Ee&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(T).__webglTexture,G,Me+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(k).__webglTexture,wt,ye+hn)),H.blitFramebuffer(te,Qt,te+Bt,Qt+Tt,Zt,me,Zt+Bt,me+Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Kt.has(T)){let ge=Kt.get(T),on=Kt.get(k);At.bindFramebuffer(H.READ_FRAMEBUFFER,X),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,it);for(let yn=0;yn<Ut;yn++)Ee?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.__webglTexture,G,Me+yn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,G),Pi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,wt,ye+yn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,wt),G!==0?H.blitFramebuffer(te,Qt,te+Bt,Qt+Tt,Zt,me,Zt+Bt,me+Tt,H.COLOR_BUFFER_BIT,H.NEAREST):Pi?H.copyTexSubImage3D(qt,wt,Zt,me,ye+yn,te,Qt,Bt,Tt):H.copyTexSubImage2D(qt,wt,Zt,me,te,Qt,Bt,Tt);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Pi?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(qt,wt,Zt,me,ye,Bt,Tt,Ut,Pe,ze,ke.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(qt,wt,Zt,me,ye,ke.width,ke.height,Ut,Pe,ke.data):H.texSubImage3D(qt,wt,Zt,me,ye,Bt,Tt,Ut,Pe,ze,ke):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,Zt,me,Bt,Tt,Pe,ze,ke.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,Zt,me,ke.width,ke.height,Pe,ke.data):H.texSubImage2D(H.TEXTURE_2D,wt,Zt,me,Bt,Tt,Pe,ze,ke);At.pixelStorei(H.UNPACK_ROW_LENGTH,Sn),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se),At.pixelStorei(H.UNPACK_SKIP_PIXELS,wn),At.pixelStorei(H.UNPACK_SKIP_ROWS,un),At.pixelStorei(H.UNPACK_SKIP_IMAGES,mi),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(qt),At.unbindTexture()},this.initRenderTarget=function(T){Kt.get(T).__webglFramebuffer===void 0&&oe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?oe.setTextureCube(T,0):T.isData3DTexture?oe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?oe.setTexture2DArray(T,0):oe.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){$=0,Z=0,et=null,At.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}});function Bo(i){return new Ya({color:0,emissive:16777215,emissiveIntensity:i})}var ih,fx=Jr(()=>{Bf();ih=class extends Cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ss;t.deleteAttribute("uv");let e=new zr({side:Fn}),n=new zr,r=new Ps(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new an(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Oa(t,n,6),l=new Xn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new an(t,Bo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new an(t,Bo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new an(t,Bo(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new an(t,Bo(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new an(t,Bo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new an(t,Bo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function gx(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function kf(i){let t=gx(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return rh[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function Pw(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function px(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":"",i.quartz?"Q":"",i.darkStone?"K":"",i.view?"V":"",i.softGlow?"G":"",i.aoShadow?"A":"",i.floorMat?"FL":""].join("|")}function Lw(i,t){let e=i.ao,n=e?{hex:"#1b140d",alpha:Math.min(.44,Math.max(.08,e.a*1.65))}:Pw(i.c),s=(n.hex.toLowerCase()==="#9db3c0"||n.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:n.hex,alpha:.38}:n,o=gx(i.tex),l=!1,c=!1;if(!o&&i.tag?.part==="worktop"&&typeof s.hex=="string"&&s.hex.startsWith("#")&&s.hex.length>=7){let M=parseInt(s.hex.slice(1,3),16),w=parseInt(s.hex.slice(3,5),16),R=parseInt(s.hex.slice(5,7),16),A=.299*M+.587*w+.114*R;M>w+18&&w>R+8&&A>90&&A<210?o="oak":A>150?l=!0:c=!0}let u=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),f=!!e,m=!f&&i.tag?.part==="softglow",p=!!i.glow&&(n.hex.toLowerCase()==="#edf6fd"||n.hex.toLowerCase()==="#dfeef8"),g=!!(i.glow||t)&&!p&&!m&&s.alpha>=.99,_=!!(i.wtJoint||i.flat&&!u&&!g),C=!o&&!_&&!u&&!g&&i.tag?.part==="wall"&&s.alpha>.98,x=!f&&!m&&!!i.flat&&!!i.n&&i.n[2]>.9&&i.p.length>=3&&i.p.every(M=>Math.abs(M[2])<1.5),y=!o&&!l&&!c&&!g&&!p&&s.alpha>=.99;return{spec:{color:o||y?"#ffffff":s.hex,vertexColors:y,alpha:s.alpha,texKey:o,metal:u,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:g,doubleSide:!!(i.two||_||!i.n||i.carcSide),decal:_,wallPlaster:C,floorMat:x,view:p},vColor:s.hex}}function mx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function zo(i,t,e,n,r,s,o,l,c,u,f){let m=e[0]-t[0],p=e[1]-t[1],g=e[2]-t[2],_=n[0]-t[0],C=n[1]-t[1],x=n[2]-t[2],y=p*x-g*C,P=g*_-m*x,M=m*C-p*_;if(y*r+P*s+M*o<0){let h=e;e=n,n=h}let w=l(t),R=l(e),A=l(n);i.pos.push(t[0]*Qe,t[1]*Qe,t[2]*Qe,e[0]*Qe,e[1]*Qe,e[2]*Qe,n[0]*Qe,n[1]*Qe,n[2]*Qe),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(w[0],w[1],R[0],R[1],A[0],A[1]),i.matSpec.vertexColors&&i.col.push(c,u,f,c,u,f,c,u,f)}function Dw(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let M=r[1][0]-r[0][0],w=r[1][1]-r[0][1],R=r[1][2]-r[0][2],A=r[2][0]-r[0][0],h=r[2][1]-r[0][1],I=r[2][2]-r[0][2],z=w*I-R*h,N=R*A-M*I,W=M*h-w*A,K=Math.hypot(z,N,W);K>1e-6&&(s=z/K,o=N/K,l=W/K)}let c=Math.abs(s),u=Math.abs(o),f=Math.abs(l),m=1/Math.max(.05,e),p=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,g=M=>{if(p){let h=(M[0]-p.o[0])*Qe,I=(M[1]-p.o[1])*Qe,z=(M[2]-p.o[2])*Qe,N=(h*p.ux[0]+I*p.ux[1]+z*p.ux[2])*m,W=(h*p.uy[0]+I*p.uy[1]+z*p.uy[2])*m;return[N,W]}let w=M[0]*Qe,R=M[1]*Qe,A=M[2]*Qe;if(i.matSpec.aoShadow&&t.ao){let h=t.ao,I=h.to[0]-h.from[0],z=h.to[1]-h.from[1],N=h.to[2]-h.from[2],W=I*I+z*z+N*N||1;return[.5,Math.max(0,Math.min(1,((M[0]-h.from[0])*I+(M[1]-h.from[1])*z+(M[2]-h.from[2])*N)/W))]}return(i.matSpec.softGlow||i.matSpec.view)&&r.length===4?M===r[0]?[0,0]:M===r[1]?[1,0]:M===r[2]?[1,1]:[0,1]:f>=c&&f>=u?[w*m,R*m]:c>=u?[R*m,A*m]:[w*m,A*m]},_=1,C=1,x=1;if(i.matSpec.vertexColors&&(ko.set(n),t.tag?.part==="front"&&!mx(r)&&!t.hole&&(t.stroke?ko.multiplyScalar(.92):t.fine&&t.noEdge&&ko.multiplyScalar(.82)),_=ko.r,C=ko.g,x=ko.b),mx(r)){let M=[r[0],r[1],r[2],r[3]],w=[r[5],r[8],r[7],r[6]];for(let R=0;R<4;R++){let A=(R+1)%4;zo(i,M[R],M[A],w[A],s,o,l,g,_,C,x),zo(i,M[R],w[A],w[R],s,o,l,g,_,C,x)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let M=r.map(w=>{let R=y[0],A=1/0;for(let h of y){let I=(h[0]-w[0])**2+(h[1]-w[1])**2+(h[2]-w[2])**2;I<A&&(A=I,R=h)}return R});for(let w=0;w<4;w++){let R=(w+1)%4;zo(i,r[w],r[R],M[R],s,o,l,g,_,C,x),zo(i,r[w],M[R],M[w],s,o,l,g,_,C,x)}return}if(r.length>=4){let M=[];for(let w of r)(!M.length||Math.hypot(w[0]-M[M.length-1][0],w[1]-M[M.length-1][1],w[2]-M[M.length-1][2])>.1)&&M.push(w);if(M.length>=2&&Math.hypot(M[0][0]-M[M.length-1][0],M[0][1]-M[M.length-1][1],M[0][2]-M[M.length-1][2])<.1&&M.pop(),M.length>=3){let w=M.map(A=>f>=c&&f>=u?new de(A[0],A[1]):c>=u?new de(A[1],A[2]):new de(A[0],A[2])),R=Va.triangulateShape(w,[]);if(R.length>0){for(let[A,h,I]of R)zo(i,M[A],M[h],M[I],s,o,l,g,_,C,x);return}}}let P=r[0];for(let M=1;M<r.length-1;M++)zo(i,P,r[M],r[M+1],s,o,l,g,_,C,x)}var Qe,rh,ko,sh,xx=Jr(()=>{Bf();fx();Tm();Hp();Qe=.001,rh={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};ko=new re;sh=class{constructor(t,e){Fe(this,"renderer");Fe(this,"threeScene");Fe(this,"camera");Fe(this,"pmrem");Fe(this,"envRT");Fe(this,"keyLight");Fe(this,"hemiLight");Fe(this,"fillLight");Fe(this,"roomLight");Fe(this,"loader");Fe(this,"texCache",new Map);Fe(this,"roughCache",new Map);Fe(this,"matCache",new Map);Fe(this,"rootGroup",new ri);Fe(this,"ceilingGroup",new ri);Fe(this,"backdropTex",null);Fe(this,"wallGroups",new Map);Fe(this,"virtWallMeta",new Map);Fe(this,"stubGroups",new Map);Fe(this,"hungGroups",new Map);Fe(this,"builtFor",null);Fe(this,"surroundFloor",null);Fe(this,"lastDark",null);Fe(this,"darkHemiAdded",0);Fe(this,"lastLights",null);Fe(this,"lastLevel",-1);Fe(this,"onTexReady");Fe(this,"drawCalls",0);Fe(this,"showroomTex",new Map);this.onTexReady=e;let n=new th({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=dn,n.toneMapping=el,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=cu,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Cs;r.background=new re("#f3efe8"),this.threeScene=r,this.pmrem=new Uo(n),this.envRT=this.pmrem.fromScene(new ih,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new Gn(46,1,.08,45),this.hemiLight=new Ja("#fcf7ee","#bca992",.34),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new Co("#fff1d6",1.92),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new Co("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Ps("#ffe2b3",.65,8,1.5),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new Za}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=kf(t);if(n){let s=rh[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=dn,o.wrapS=Qn,o.wrapT=Qn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Uh(t)&&typeof document<"u"){let s=kp(t);if(s){let o=new mr(s);o.colorSpace=dn,o.wrapS=Qn,o.wrapT=Qn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=rh[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=$i,r.wrapS=Qn,r.wrapT=Qn;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getShowroomTex(t){let e=this.showroomTex.get(t);if(e)return e;if(typeof document>"u")return null;if(t==="plaster"){let c=this.loader.load("tex/plaster.jpg",u=>{let f=u.image,m=document.createElement("canvas");m.width=f.width||512,m.height=f.height||512;let p=m.getContext("2d");if(p){p.drawImage(f,0,0);let g=p.getImageData(0,0,m.width,m.height),_=g.data;for(let C=0;C<_.length;C+=4)for(let x=0;x<3;x++)_[C+x]=Math.round(255*(.82+.18*(_[C+x]/255)));p.putImageData(g,0,0),u.image=m}u.needsUpdate=!0,this.onTexReady()});return c.colorSpace=dn,c.wrapS=Qn,c.wrapT=Qn,this.showroomTex.set(t,c),c}let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d");if(!r)return null;let s=t==="quartz"?7:31,o=()=>(s=s*16807%2147483647,s/2147483647);if(t==="quartz"){r.fillStyle="#faf8f3",r.fillRect(0,0,512,512);for(let c=0;c<11;c++){r.strokeStyle=c%3===0?"rgba(142,136,126,0.36)":"rgba(170,164,154,0.22)",r.lineWidth=c%3===0?2.4:1.2,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.45)*68,f+=28+o()*38,r.lineTo(u,f);r.stroke()}for(let c=0;c<1100;c++)r.fillStyle="rgba(120,115,106,"+(.05+o()*.12).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.5,1.5)}else if(t==="ao"){let c=r.createImageData(16,256),u=c.data;for(let m=0;m<256;m++){let p=m/255,g=Math.round(255*Math.pow(Math.max(0,1-p),2.1));for(let _=0;_<16;_++){let C=(m*16+_)*4;u[C]=255,u[C+1]=255,u[C+2]=255,u[C+3]=g}}r.putImageData(c,0,0);let f=new mr(n.width===16?n:(()=>{let m=document.createElement("canvas");return m.width=16,m.height=256,m.getContext("2d").putImageData(c,0,0),m})());return f.wrapS=Nn,f.wrapT=Nn,this.showroomTex.set(t,f),f}else if(t==="softglow"){let c=r.createImageData(512,512),u=c.data;for(let m=0;m<512;m++){let p=m/511,g=Math.pow(Math.max(0,1-p),1.75)*Math.min(1,p*12);for(let _=0;_<512;_++){let C=_/511,x=Math.min(C,1-C),y=Math.min(1,x/.14),P=Math.round(255*g*(y*y*(3-2*y))),M=(m*512+_)*4;u[M]=255,u[M+1]=255,u[M+2]=255,u[M+3]=P}}r.putImageData(c,0,0);let f=new mr(n);return f.wrapS=Nn,f.wrapT=Nn,this.showroomTex.set(t,f),f}else if(t==="view"){let c=r.createLinearGradient(0,0,0,512);c.addColorStop(0,"#f5f9fc"),c.addColorStop(.46,"#e5f0f6"),c.addColorStop(.64,"#d6e4d2"),c.addColorStop(1,"#bacaa8"),r.fillStyle=c,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.58)",r.beginPath(),r.ellipse(150,115,130,48,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(380,185,105,38,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(116,144,100,0.36)",r.beginPath(),r.ellipse(90,425,160,92,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(425,445,175,100,0,0,Math.PI*2),r.fill();let u=new mr(n);return u.colorSpace=dn,u.wrapS=Nn,u.wrapT=Nn,this.showroomTex.set(t,u),u}else{r.fillStyle="#d8d4ce",r.fillRect(0,0,512,512);for(let c=0;c<2400;c++){let u=o()>.5?245:155;r.fillStyle="rgba("+u+","+(u-4)+","+(u-8)+","+(.1+o()*.16).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.8,1.8)}for(let c=0;c<7;c++){r.strokeStyle="rgba(248,244,236,0.24)",r.lineWidth=1.4,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.46)*72,f+=30+o()*40,r.lineTo(u,f);r.stroke()}}let l=new mr(n);return l.colorSpace=dn,l.wrapS=Qn,l.wrapT=Qn,this.showroomTex.set(t,l),l}getMaterial(t){let e=px(t),n=this.matCache.get(e);if(n)return n;let r=t.view?this.getShowroomTex("view"):t.quartz?this.getShowroomTex("quartz"):t.darkStone?this.getShowroomTex("darkstone"):t.texKey?this.getColorTex(t.texKey):t.wallPlaster?this.getShowroomTex("plaster"):null,s=t.texKey?kf(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let g=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",_=new zr({color:new re(t.color),emissive:new re(t.color),emissiveIntensity:g?.92:1.35,roughness:.4,metalness:0,side:qn});return this.matCache.set(e,_),_}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"||t.quartz||t.darkStone?.24:t.floorMat?.92:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,f=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:t.floorMat?0:c?.14:t.frontSatin?.1:.04,m=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18;if(t.aoShadow){let g=this.getShowroomTex("ao"),_=new is({color:new re(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:qn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return this.matCache.set(e,_),_}if(t.softGlow){let g=this.getShowroomTex("softglow"),_=new is({color:new re(t.color),...g?{map:g}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:qn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,_),_}if(t.view&&r){let g=new is({map:r,side:qn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,g),g}let p=new qa({color:new re(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o&&!t.floorMat?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:f,clearcoatRoughness:m,...t.floorMat?{envMapIntensity:.15,specularIntensity:.1}:{},transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?qn:xr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,p),p}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(M,w)=>{let R=M.get(w);return R||(R=new Map,M.set(w,R)),R},u=(M,w,R)=>{if(w.hitOnly)return;let{spec:A,vColor:h}=Lw(w,R);if(A.alpha<=.01)return;let I=px(A),z=M.get(I);z||(z={pos:[],norm:[],uv:[],col:[],matSpec:A},M.set(I,z));let N=A.texKey?kf(A.texKey):null,W=N?rh[N].tileM:A.texKey?(Uh(A.texKey)?.def?.tileW||600)*Qe:1;Dw(z,w,W,h)};for(let M of t.objs){let w=!!(M.dress&&M.dress.startsWith("led:"));if(M.ceiling){for(let z of M.faces)u(r,z,w);continue}let R=M.wi!==void 0?M.wi:M.faces.find(z=>z.tag&&z.tag.wi!==void 0)?.tag?.wi;M.virtWall&&R!==void 0&&this.virtWallMeta.set(R,M.virtWall);let A=(M.layer===1||M.layer===1.5||M.layer===2)&&!M.unitId&&R!==void 0,h;if(M.unitId&&t.units.has(M.unitId)){let z=t.units.get(M.unitId),N=z.u,W=Math.min(...M.faces.flatMap(b=>(b.p||[]).map(X=>X[2])));(N.kind==="wall"||N.kind==="wfiller"||N.kind==="hood"||/hood|shelf|shelves/i.test(String(N.kind)))&&W>900&&!N.ward&&(h=z.wi)}let I=M.surround?n:A?c(s,R):h!==void 0?c(l,h):e;for(let z of M.faces)u(I,z,w)}for(let M of t.trim){let w=c(s,M.wi);for(let R of M.faces)u(w,R,!1)}for(let M of t.segs){if(M.isl)continue;let w=(A,h,I)=>[M.a[0]+M.dir[0]*A+M.n[0]*h,M.a[1]+M.dir[1]*A+M.n[1]*h,I],R=c(o,M.wi);for(let A of _m(M,w))u(R,A,!1)}let f=(M,w,R)=>{for(let A of M.values()){if(A.pos.length===0)continue;let h=new pr;h.setAttribute("position",new Un(A.pos,3)),h.setAttribute("normal",new Un(A.norm,3)),h.setAttribute("uv",new Un(A.uv,2)),A.matSpec.vertexColors&&A.col.length===A.pos.length&&h.setAttribute("color",new Un(A.col,3));let I=this.getMaterial(A.matSpec),z=new an(h,I);z.castShadow=R&&!A.matSpec.decal&&A.matSpec.alpha>=.95&&!A.matSpec.emissive,z.receiveShadow=!A.matSpec.emissive,w.add(z)}};f(e,this.rootGroup,!0);{let M=new ri;f(n,M,!0),this.surroundFloor=M,this.rootGroup.add(M)}f(r,this.ceilingGroup,!1);for(let[M,w]of s){let R=new ri;f(w,R,!1),this.wallGroups.set(M,R),this.rootGroup.add(R)}for(let[M,w]of l){let R=new ri;f(w,R,!0),this.hungGroups.set(M,R),this.rootGroup.add(R)}for(let[M,w]of o){let R=new ri;R.visible=!1,f(w,R,!1),this.stubGroups.set(M,R),this.rootGroup.add(R)}let[m,p,g,_]=t.bbox,C=(m+g)*.5*Qe,x=(p+_)*.5*Qe,y=Math.max(2.5,Math.hypot(g-m,_-p)*Qe*.72);this.keyLight.position.set(C-y*.85,x-y*.65,3.1),this.keyLight.target.position.set(C,x,.9),this.roomLight.position.set(C,x,2.2),this.keyLight.target.updateMatrixWorld();let P=this.keyLight.shadow.camera;P.left=-y,P.right=y,P.top=y,P.bottom=-y,P.near=.5,P.far=16,P.updateProjectionMatrix(),this.fillLight.position.set(C+y*.8,x+y*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new de);if((Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new re(t.wallColour)),!n.dark){if(!this.backdropTex&&typeof document<"u"){let M=document.createElement("canvas");M.width=4,M.height=256;let w=M.getContext("2d");if(w){let R=w.createLinearGradient(0,0,0,256);R.addColorStop(0,"#f3f0ea"),R.addColorStop(.55,"#e4ded4"),R.addColorStop(1,"#c9c1b4"),w.fillStyle=R,w.fillRect(0,0,4,256);let A=new mr(M);A.colorSpace=dn,this.backdropTex=A}}this.backdropTex&&(this.threeScene.background=this.backdropTex)}let f=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),m=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==m||Math.abs(this.lastLevel-f)>.02){this.darkHemiAdded=0,this.threeScene.background=new re(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let M=m?1+.14*f:1;this.keyLight.intensity=1.75*M,this.hemiLight.intensity=(n.dark?.28:.38)*M,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(m?1+.08*f:1),this.roomLight.intensity=m?.65*Math.max(.25,f):0;let w=typeof n.shadows=="number"?n.shadows:n.shadows?1:0;this.renderer.shadowMap.enabled=w>.02,this.renderer.shadowMap.needsUpdate=!0,this.lastDark=n.dark,this.lastLights=m,this.lastLevel=f}let p=e.pos[2]<=1900&&e.f[2]>-.35,g=new Set;if(n.cutaway){for(let M of t.segs)if(!M.isl){let w=e.pos[0]-M.a[0],R=e.pos[1]-M.a[1],A=e.pos[2]-M.a[2];if(w*M.n[0]+R*M.n[1]+A*M.n[2]<=0)g.add(M.wi);else if(p){let I=M.a[0]+M.dir[0]*M.len/2,z=M.a[1]+M.dir[1]*M.len/2,N=(I-e.pos[0])*e.f[0]+(z-e.pos[1])*e.f[1]<0,W=M.n[0]*e.f[0]+M.n[1]*e.f[1]>.55;N&&W&&g.add(M.wi)}}}for(let[M,w]of this.wallGroups){let R=this.virtWallMeta.get(M);if(R){let A=(e.pos[0]-R.mx)*R.nx+(e.pos[1]-R.my)*R.ny,h=(R.mx-e.pos[0])*e.f[0]+(R.my-e.pos[1])*e.f[1]<0,I=R.nx*e.f[0]+R.ny*e.f[1]>.55;w.visible=A>120&&!(p&&h&&I)}else w.visible=!g.has(M)}for(let[M,w]of this.stubGroups)w.visible=g.has(M)&&!p;for(let[M,w]of this.hungGroups)w.visible=!g.has(M);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let _=this.camera;_.position.set(e.pos[0]*Qe,e.pos[1]*Qe,e.pos[2]*Qe),_.up.set(e.u[0],e.u[1],e.u[2]),_.lookAt((e.pos[0]+e.f[0]*1e3)*Qe,(e.pos[1]+e.f[1]*1e3)*Qe,(e.pos[2]+e.f[2]*1e3)*Qe);let C=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;_.fov=C,_.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?_.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):_.clearViewOffset(),_.updateProjectionMatrix();let x=/^#([0-9a-f]{6})$/i.exec(t.frontColour||""),y=0;if(x){let M=parseInt(x[1],16),w=(M>>16&255)*.299+(M>>8&255)*.587+(M&255)*.114;y=Math.max(0,Math.min(1,(105-w)/25))}this.renderer.toneMappingExposure=1.06+y*1.14;let P=y*.994;this.hemiLight.intensity+=P-this.darkHemiAdded,this.darkHemiAdded=P,this.renderer.render(this.threeScene,_),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new de),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let f=u.getContext("2d");return f&&f.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function Fw(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function Sx(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?zh(e)==="freezer"?"Freezer":zh(e)==="fridge"?"Fridge":"Fridge freezer":Jl(e);return`Unit ${ma(i,e.id)} \xB7 ${r} ${e.width}${n}`}function Wf({on:i,color:t}){return(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function Ow({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:f,onEdit:m,onCloseUnit:p,panel:g,tools:_,total:C,trade:x=!0,fill:y,finishes:P,grab:M,interior:w,faces:R,seamLabel:A,preview:h,onBlank:I,onJob:z,moveIsland:N,autoBtn:W}){let K=(0,V.useRef)(0),b=ya(),X=b.kind==="dark",it=e.legs===!0,$=e.lights===!0,Z=wi(e),[et,j]=(0,V.useState)([]),ut=(0,V.useRef)(e.dress&&e.dress.led===!0?1:0),vt=(0,V.useRef)(e.lights===!0?1:0),Lt=(0,V.useRef)(wi(e)||100);e.lights===!0&&(Lt.current=wi(e)||Lt.current);let ee=(0,V.useRef)(()=>{}),lt=(0,V.useRef)({hob:[],open:[]});lt.current={hob:et,open:l||[]};let[at,Vt]=(0,V.useState)(!1),[Yt,Nt]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let a=()=>{if(!h){Vt(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let ue=(a,v)=>{try{let d=localStorage.getItem(a);return d===null?v:d}catch{return v}},je=(a,v)=>{try{localStorage.setItem(a,v)}catch{}},[_t,De]=(0,V.useState)(()=>typeof window<"u"&&window.innerWidth>=ah),[ve,pe]=(0,V.useState)("peek"),[ln,qe]=(0,V.useState)(!1),[Rn,We]=(0,V.useState)("colours"),[oi,fn]=(0,V.useState)(null),[$n,Zn]=(0,V.useState)(()=>bn(Number(ue("millcut-3d-panel-w",String(_x)))||_x,Os,4e3)),[Cn,H]=(0,V.useState)(()=>ue("millcut-3d-panel","1")!=="0"),Mn=(0,V.useRef)(null),Le=(0,V.useRef)(!1),Ne=(0,V.useRef)(null),[At,tn]=(0,V.useState)({w:0,h:0}),[Kt,oe]=(0,V.useState)(null),L=(0,V.useRef)(null),S=_t?Cn:ve!=="peek",q=a=>{let v=typeof a=="function"?a(S):a;_t?(H(v),je("millcut-3d-panel",v?"1":"0")):pe(v?"half":"peek")},[ft,pt]=(0,V.useState)("orbit"),[Mt,Rt]=(0,V.useState)(!1),[ot,ct]=(0,V.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),Et=a=>{ct(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},[Ot,U]=(0,V.useState)(()=>{try{let a=localStorage.getItem("millcut-shadow-level");return a!==null&&isFinite(+a)?Math.max(0,Math.min(100,Math.round(+a))):localStorage.getItem("millcut-shadows")==="0"?0:Zs}catch{return Zs}}),st=a=>{let v=Math.max(0,Math.min(100,Math.round(a)));U(v);try{localStorage.setItem("millcut-shadow-level",String(v))}catch{}},[xt,St]=(0,V.useState)(()=>tm()),Ct=(0,V.useRef)(xt);Ct.current=xt;let Dt=a=>{Ct.current=a,St(a),em(a)},[zt,yt]=(0,V.useState)(()=>am()),ne=(0,V.useRef)(zt);ne.current=zt,(0,V.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let D=Re.current,B=ne.current;d.forEach(O=>{let F=Xl.find(J=>J.type===O);if(!F||B.figs.length>=Wh)return;let Q=D?Yl(D,B.figs,e.ceiling):{x:0,y:0};B={on:!0,figs:[...B.figs,{id:Math.random().toString(36).slice(2,8),type:F.type,x:Math.round(Q.x),y:Math.round(Q.y),h:F.h}]}}),Xt(B)},v=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(v),window.removeEventListener("millcut-people-drain",a)}},[]);let Xt=a=>{ne.current=a,yt(a),Gh(a)},Pt=a=>{let v=ne.current;if(a&&!v.figs.length){let d=Re.current,D=d?Yl(d,[],e.ceiling):{x:0,y:0};Xt({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(D.x),y:Math.round(D.y),h:rm("man").h}]})}else Xt({...v,on:a})},le=(0,V.useRef)(Ot);le.current=Ot;let Be=(0,V.useRef)(ot);Be.current=ot&&x;let[cn,Zi]=(0,V.useState)(""),[Ri,Ji]=(0,V.useState)(!1),Bs=(0,V.useRef)(null),Ho=_t&&!at&&!h,Ci=!!g&&Ho,[Wr,ks]=(0,V.useState)(!0),sn=!!g&&!Ho,hs=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),xl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(hs(a),Math.min(a*.7,a-260))),In=!!n&&!g&&ft!=="walk"&&(_t||!S)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(v=>v.id===n))),On=(0,V.useRef)(0),Ii=(0,V.useRef)(1),zs=0,[ds,fs]=(0,V.useState)(!1),[Gr,Mr]=(0,V.useState)(null),Ki=(0,V.useRef)(!1),[T,k]=(0,V.useState)(""),[nt,Y]=(0,V.useState)(""),[G,wt]=(0,V.useState)(null),Bt=(0,V.useRef)(0),Tt=(0,V.useRef)(!1),Ut=(a,v)=>{if(!z||h)return!1;let d=Ms(Di.current,a,v);if(!d||!d.unitId)return!1;let D=e.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);return!D||!Yp(D)?!1:(wt({x:a,y:v,id:D.id}),!0)};(0,V.useLayoutEffect)(()=>{if(!G)return;let a=document.getElementById("unit-menu"),v=qo.current;if(!a||!v)return;let d=v.clientWidth,D=v.clientHeight,B=v.getBoundingClientRect(),O=8,F=d-8,Q=8,J=D-8;v.querySelectorAll("button, [role=button], select").forEach(mt=>{if(a.contains(mt))return;let Ht=mt.getBoundingClientRect();if(Ht.width<2||Ht.height<2)return;let $t=Ht.left-B.left,Ft=Ht.right-B.left,tt=Ht.top-B.top,gt=Ht.bottom-B.top,bt=($t+Ft)/2,Wt=(tt+gt)/2;bt>d*.62?F=Math.min(F,$t-6):Wt<D*.4?Q=Math.max(Q,gt+6):Wt>D*.6?J=Math.min(J,tt-6):bt<d*.3&&(O=Math.max(O,Ft+6))}),F-O<170&&(O=8,F=d-8),J-Q<110&&(Q=8,J=D-8);let dt=Math.max(150,Math.min(280,F-O));a.style.width=dt+"px",a.style.maxHeight=Math.max(100,J-Q)+"px";let ht=Math.min(a.scrollHeight,J-Q);a.style.left=Math.round(Math.max(O,Math.min(F-dt,G.x+8)))+"px",a.style.top=Math.round(Math.max(Q,Math.min(J-ht,G.y+8)))+"px"});let te=(a,v)=>A?A(a):`Line at ${Math.round(v)} mm`,[Qt,Me]=(0,V.useState)(null),[Zt,me]=(0,V.useState)(!1),[ye,ke]=(0,V.useState)(null),Pe=(0,V.useRef)(null),[ze,qt]=(0,V.useState)("closed"),[Sn,Se]=(0,V.useState)(""),[wn,un]=(0,V.useState)(!1),mi=(0,V.useRef)(0),[Ee,Pi]=(0,V.useState)(null),[ge,on]=(0,V.useState)(!1),[yn,He]=(0,V.useState)([]),[hn,Pn]=(0,V.useState)(!1),[Wo,ti]=(0,V.useState)(""),[jt,wx]=(0,V.useState)({w:360,h:300}),[Go,Xf]=(0,V.useState)(0),yl=(0,V.useRef)(0),_l=(0,V.useRef)(0),Ye=typeof window<"u"&&window.innerWidth<600,ai=!_t&&!at&&!h&&Go>0,Vr=(a,v)=>ai&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(v,Math.ceil(a*1.2)):v,ce=(0,V.useRef)(jt);ce.current=jt;let Vo=jt.w<353?yx+50:yx,qf=Math.max(Vo+100,Math.round(jt.h*(jt.h<400?.55:.3))),lh=Math.round(jt.h*(jt.h<400?.78:.6)),vl=ve==="peek"?Vo:ve==="half"?qf:lh,bl=!_t&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,Tn=bl&&In,[Yf,Tx]=(0,V.useState)(null),Xo=!_t&&(!!g||Tn||In&&jt.w>jt.h&&jt.h<360),$f=_t||Xo||ai?0:Vo,Zf=_t||Xo||ai?0:Kt!==null?Kt:vl,gi=sn?Ri?xl(jt.h):hs(jt.h):0,Jf=jt.h?gi/jt.h:0,[Sr,ch]=(0,V.useState)(0);(0,V.useEffect)(()=>{let a=()=>{if(at){ch(0);return}let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v||!d||getComputedStyle(d).display==="none"||ca()){ch(0);return}let D=Math.round(v.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);ch(B=>B===Math.max(0,D)?B:Math.max(0,D))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[at,sn,gi,jt.h,Zf]);let Kf=!_t&&!Xo&&!sn&&!at?Sr:0,Jn=Zf+Kf;(0,V.useEffect)(()=>{if(!g){Ji(!1);return}if(at)return;let a=window.setTimeout(()=>{let v=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!v)return;let D=d&&getComputedStyle(d).display!=="none"&&!ca()?d.getBoundingClientRect().top:window.innerHeight,B=v.getBoundingClientRect();B.bottom>D-8&&window.scrollBy({top:B.bottom-D+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!g,at,gi]);let Qf=(0,V.useRef)(null),[Kn,jf]=(0,V.useState)(0),[Ex,Ax]=(0,V.useState)(0),Qi=!!In&&!w&&!_t&&!h&&jt.w>=340&&jt.w>jt.h&&!sn,tp=sn?gi+Sr:In&&!Qi&&!Tn?(Kn?Math.max(0,Kn-Ex)+14:w?100:66)+Jn:Jn;On.current=ai?-Math.round(ce.current.h*.0245):(zs-Math.max(tp,$f))/2,Ii.current=ai?1.12*(_l.current>0&&Go>_l.current?Go/_l.current:1):Math.max(.3,Math.min(1,(ce.current.h-zs-Math.max(tp,$f))/Math.max(1,ce.current.h))),(0,V.useEffect)(()=>{let a=$o.current;if(!a||!xi.current||Ae.current!=="orbit")return;let v=window.setTimeout(()=>{$o.current===a&&xi.current&&_i(lp(a.f0,a.id),400)},80);return()=>window.clearTimeout(v)},[sn,gi,Qi]);let qo=(0,V.useRef)(null),wr=(0,V.useRef)(null),uh=(0,V.useRef)(null),Li=(0,V.useRef)(null),Yo=(0,V.useRef)("");(0,V.useEffect)(()=>{let a=uh.current;if(!a){Yo.current="no-glCv";return}let v=null;try{v=new sh(a,()=>{requestAnimationFrame(()=>Tr.current&&Tr.current())}),Li.current=v,Yo.current="",requestAnimationFrame(()=>Tr.current&&Tr.current())}catch(d){Yo.current="init:"+(d?.message||String(d)),Li.current=null}return()=>{v&&v.dispose(),Li.current===v&&(Li.current=null)}},[at]);let Tr=(0,V.useRef)(null),Gt=(0,V.useRef)(null),ei=(0,V.useRef)(null),xi=(0,V.useRef)(null),$o=(0,V.useRef)(null),Ue=(0,V.useRef)(null),Xr=(0,V.useRef)(da),hh=(0,V.useRef)(()=>{}),Di=(0,V.useRef)([]),Zo=(0,V.useRef)(0),Ni=(0,V.useRef)(0),Er=(0,V.useRef)(new Set),Ae=(0,V.useRef)("orbit");Ae.current=ft;let Ar=e.walls.some(a=>a.length>0),ep=M?n:null,[Rx,Cx]=(0,V.useState)(0),np=(0,V.useRef)(null),Rr=(0,V.useRef)({}),pn=(0,V.useRef)({}),[yi,ps]=(0,V.useState)(!1),li=e.side==="wardrobe",dh=()=>{let a=[],v=ie.current.walls,d=v.length;return v.forEach((D,B)=>{let O=(D.units||[]).filter(J=>J.ward?.doorMode==="sliding"&&(J.ward.role==="wardrobe"||J.ward.role==="corner")).slice().sort((J,dt)=>J.from-dt.from),F=[];for(let J of O){let dt=F[F.length-1];dt&&Math.abs(J.from-dt.a1)<=10?(dt.a1=Math.max(dt.a1,J.from+J.width),dt.bays.push({id:J.id,a0:J.from,a1:J.from+J.width})):F.push({a0:J.from,a1:J.from+J.width,firstId:J.id,nP:Math.max(2,Math.min(5,J.ward?.slidePanels||2)),bays:[{id:J.id,a0:J.from,a1:J.from+J.width}]})}let Q=O.find(J=>J.ward?.cornerKind==="sliding"&&J.ward?.leg==="A"&&J.ward?.cornerId);if(Q&&Q.ward?.cornerId){let J=Q.ward.cornerId,dt=B+1<d?v[B+1]:d>=3?v[0]:void 0,ht=B>0?v[B-1]:d>=3?v[d-1]:void 0,mt=!!(dt&&(dt.units||[]).some(Ft=>Ft.ward?.cornerId===J&&(Ft.ward?.leg==="B"||Ft.ward?.cornerPost)&&Ft.from<800)),Ht=!!(ht&&(ht.units||[]).some(Ft=>Ft.ward?.cornerId===J&&(Ft.ward?.leg==="B"||Ft.ward?.cornerPost)&&Ft.from+Ft.width>ht.length-800)),$t=Q.depth??650;for(let Ft of F)mt&&Ft.a1>=D.length-20&&(Ft.a1=Math.max(Ft.a0+400,D.length-$t)),Ht&&Ft.a0<=20&&(Ft.a0=Math.min(Ft.a1-400,$t))}a.push(...F)}),a},ip=a=>a?dh().find(v=>v.bays.some(d=>d.id===a)):void 0,rp=a=>{let v=ms(),d=dh(),D=a?d.find(B=>B.bays.some(O=>O.id===a)):void 0;for(let B of d){let O=fm(B.a0,B.a1,B.nP,B.bays,D&&B===D?a:null);for(let F=0;F<B.nP;F++){let Q=B.firstId+"#s"+F;pn.current[Q]={from:ji(pn.current[Q],0),to:O[F]||0,t0:v,ms:900}}}Jo()},Ix=()=>{let a=[];for(let v of ie.current.walls){let d=(v.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,F)=>O.from-F.from),D=null,B=-1e9;for(let O of d){if(!D||O.from>B+2){D=O;let F=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let Q=0;Q<F;Q++)a.push(D.id+"#s"+Q)}B=Math.max(B,O.from+O.width)}}return a},sp=()=>Ix().some(a=>pn.current[a]&&pn.current[a].to!==0)||!!(l&&l.length),Hs=()=>{if(sp()){Sl();return}let a=n&&ip(n)?n:null;rp(a),c&&c()},Ml=()=>{Hs();let a=[];ie.current.walls.forEach((d,D)=>(d.units||[]).forEach(B=>{B.ward&&(B.ward.role==="wardrobe"||B.ward.role==="corner")&&!B.ward.cornerPost&&!B.ward.cornerBay&&a.push({wi:D,u:B})}));let v=a.find(d=>d.u.id===n)||a[0];v&&(r(v.wi,v.u.id),ks(!0),Ji(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:v.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Sl=()=>{let a=ms();for(let v of Object.keys(pn.current))pn.current[v]={from:ji(pn.current[v],0),to:0,t0:a,ms:900};Jo(),ps(!1),u&&u()},wl=(0,V.useRef)(0),fh=(0,V.useRef)(null),ms=()=>typeof performance<"u"?performance.now():Date.now(),ji=(a,v)=>{if(!a)return v;let d=(ms()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*cm(d)},Jo=()=>{if(wl.current)return;let a=()=>{wl.current=0,Cx(d=>d+1),[...Object.values(Rr.current),...Object.values(pn.current)].some(d=>ms()-d.t0<d.ms)&&(wl.current=requestAnimationFrame(a))};wl.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let v=fh.current;if(v===null)fh.current=a;else if(v.join("|")!==a.join("|")){let d=ms(),D=J=>{let dt=[];for(let ht of e.walls){let mt=(ht.units||[]).find(Ht=>Ht.id===J);if(mt)try{mm(e,mt,mt.width,Ss(mt,e.ceiling).height).forEach((Ht,$t)=>dt.push(J+"#"+$t))}catch{}}return dt},B=J=>{let dt=new Set;for(let ht of J)ht.startsWith("@")?D(ht.slice(1)).forEach(mt=>dt.add(mt)):dt.add(ht);return dt},O=B(v),F=B(a),Q=!1;for(let J of F)O.has(J)||(Rr.current[J]={from:ji(Rr.current[J],0),to:1,t0:d,ms:900},Q=!0);for(let J of O)F.has(J)||(Rr.current[J]={from:ji(Rr.current[J],1),to:0,t0:d,ms:900},Q=!0);fh.current=a,Q&&Jo()}}let op=Object.keys(Rr.current).filter(a=>ji(Rr.current[a],0)>.001||Rr.current[a].to===1),Tl={};for(let a of op)Tl[a]=ji(Rr.current[a],1);let ap={};for(let a of Object.keys(pn.current))ap[a]=ji(pn.current[a],0);let Px=[...new Set([...l||[],...op])],Cr=(0,V.useMemo)(()=>Ar?ha(e,{legs:it,lights:$,inside:Mt,finishes:e.finishes,dark:X,openId:o||null,openFronts:Px,openFrac:Tl,slideFrac:ap,seamsFor:ep,people:zt.on&&zt.figs.length?zt.figs:void 0,ledAlways:!1,hobOn:et,fillCupboards:xt}):null,[e,it,$,Mt,X,Ar,o,l,ep,zt,et,xt,Rx]),Re=(0,V.useRef)(null);Re.current=Cr;let Ir=(0,V.useRef)(!1),Lx=Cr?`${Cr.bbox.map(Math.round).join(",")}|${e.ceiling}|${jt.w}x${jt.h}`:"",ie=(0,V.useRef)(e);ie.current=e;let tr=(0,V.useRef)(n);tr.current=n;let ci=(0,V.useRef)(!1),ph=(0,V.useRef)(!1);ph.current=!!i,(0,V.useEffect)(()=>{Ko.current()},[i]);let Ws=(0,V.useRef)("small"),[Gs,Dx]=(0,V.useState)("small"),Nx=()=>{let a=Ws.current==="small"?"big":Ws.current==="big"?"off":"small";Ws.current=a,Dx(a),Ko.current()},qr=()=>{let a=wr.current,v=Re.current;if(!a||!v)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let tt=document.getElementById("view3d-fallback");tt&&(tt.hidden=!1,tt.style.display="flex");return}let D=ce.current.w,B=ce.current.h,O=gm(D,B,window.devicePixelRatio||1,ci.current);(a.width!==Math.round(D*O)||a.height!==Math.round(B*O))&&(a.width=Math.round(D*O),a.height=Math.round(B*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=ua.engine,a.dataset.toneMapping=ua.toneMapping,a.dataset.colorSpace=ua.outputColorSpace,a.dataset.lighting=ua.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Gt.current||(Ks(K.current),Gt.current=no(v,ie.current,Js(v,ie.current,D,B),D,B),ei.current={...Gt.current}),Gt.current&&(a.dataset.camDist=String(Math.round(Gt.current.dist)),a.dataset.camHome=ei.current?String(Math.round(ei.current.dist)):""),window.__unitBoxOf=tt=>Gt.current?er(tt,Gt.current):null,window.__aim=(tt,gt,bt,Wt,Jt,he)=>{let It=v.segs.find(xe=>xe.wi===tt);return It?(Gt.current={target:[It.a[0]+It.dir[0]*gt,It.a[1]+It.dir[1]*gt,bt],yaw:Math.atan2(It.n[1],It.n[0])+Jt,elev:he,dist:Wt},setTimeout(()=>ni(),0),!0):!1},a.dataset.fov=String(Ae.current==="walk"?Xr.current:40),Ue.current&&(a.dataset.walk=`${Math.round(Ue.current.pos[0])},${Math.round(Ue.current.pos[1])},${Ue.current.yaw.toFixed(3)}`),Ue.current||(Ue.current=Zl(v,ie.current));let F=Ae.current==="orbit"?sr(Gt.current,D,B):$l(Ue.current,D,B,Xr.current),Q=On.current||Ii.current!==1?{...F,oy:On.current,focal:F.focal*Ii.current}:F;{let tt=ie.current.walls.flatMap(bt=>bt.units||[])[0],gt=tt&&Ae.current==="orbit"&&Gt.current?er(tt.id,Gt.current):null;a.dataset.firstUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):""}{let tt=ie.current.walls.filter(bt=>!!bt.isl).flatMap(bt=>bt.units||[])[0],gt=tt&&Ae.current==="orbit"&&Gt.current?er(tt.id,Gt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}{let tt=tr.current,gt=tt&&Ae.current==="orbit"&&Gt.current?er(tt,Gt.current):null;a.dataset.unitBox=gt?gt.map(bt=>Math.round(bt)).join(","):""}a.dataset.cam=Q.pos.map(tt=>Math.round(tt)).join(","),a.dataset.fast=ci.current?"1":"0";{let tt=ie.current.island;if(tt&&tt.kind==="island"&&Ae.current==="orbit"){let gt=tt.rot*Math.PI/180,bt=Math.cos(gt),Wt=Math.sin(gt),Jt=tt.length/2,he=pa(Q,[tt.x+bt*Jt-Wt*560,-(tt.y+Wt*Jt+bt*560),420]);a.dataset.islPx=he?he.map(It=>Math.round(It)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=Be.current?"1":"0";{let tt=window.__probeUnit,gt=tt&&Ae.current==="orbit"&&Gt.current?er(tt,Gt.current):null;tt&&(a.dataset.probePx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round((gt[1]+gt[3])/2):"")}{let tt=ie.current;a.dataset.dressProps=String(jp(tt).length),a.dataset.dressPend=String(Qp(tt).length),a.dataset.cupboardDress=String(v.objs.reduce((gt,bt)=>gt+bt.faces.filter(Wt=>Wt.cupboardDress).length,0)),a.dataset.fillCupboards=Ct.current?"1":"0"}a.dataset.ledAlpha=ut.current.toFixed(3),a.dataset.mainFade=vt.current.toFixed(3),a.dataset.hobOn=lt.current.hob.join(","),a.dataset.openFronts=lt.current.open.join(",");{let tt=window.__probeTag;if(tt){let gt=Wt=>tt.startsWith("sw:")?Wt.part==="switch"&&Wt.label===tt:tt.startsWith("hob:")?Wt.unitId===tt.slice(4):tt.startsWith("front:")?(()=>{let Jt=tt.split(":");return Wt.part==="front"&&Wt.unitId===Jt[1]&&Wt.front===Number(Jt[2])})():!1,bt="";for(let Wt of Di.current){if(!gt(Wt.tag)||Wt.pts.length<3)continue;let Jt=Wt.pts.reduce((xe,Ce)=>xe+Ce[0],0)/Wt.pts.length,he=Wt.pts.reduce((xe,Ce)=>xe+Ce[1],0)/Wt.pts.length,It=Ms(Di.current,Jt,he);if(It&&gt(It)){bt=Math.round(Jt)+","+Math.round(he);break}}a.dataset.probeTagPx=bt}}{let tt=ie.current.walls.filter(bt=>bt.isl).flatMap(bt=>bt.units||[])[0],gt=tt&&ie.current.island&&ie.current.island.kind!=="island"&&Ae.current==="orbit"&&Gt.current?er(tt.id,Gt.current):null;a.dataset.islUnitPx=gt?Math.round((gt[0]+gt[2])/2)+","+Math.round(gt[1]+(gt[3]-gt[1])*.12):""}Ae.current==="orbit"&&Gt.current&&(a.dataset.target=Gt.current.target.map(tt=>Math.round(tt)).join(",")+","+Math.round(Gt.current.dist)),a.dataset.shadows=String(le.current);{let tt=new Set(ie.current.walls.filter(bt=>bt.isl).flatMap(bt=>(bt.units||[]).map(Wt=>Wt.id))),gt=v.objs.find(bt=>bt.unitId&&tt.has(bt.unitId)&&bt.fwd&&(ie.current.walls.find(Wt=>Wt.isl==="front"),!0));a.dataset.islFwd=gt&&gt.fwd?Math.round((Math.atan2(gt.fwd[1],gt.fwd[0])*180/Math.PI+360)%360)+"":""}let J=Gt.current&&ei.current?Gt.current.yaw-ei.current.yaw:0,dt=Ae.current==="orbit"&&!tr.current&&!!Gt.current&&!!ei.current&&Gt.current.dist>ei.current.dist*.7&&Gt.current.elev<1&&Math.abs(Math.sin(J))>.8,ht=typeof window<"u"&&window.innerWidth<600?.45:1,mt={clipFloor:!0,fadeNear:dt,shadows:le.current/100*ht,cutaway:Ae.current==="orbit",nice:!1,selected:tr.current,accent:Ln.draftCopper,dark:X,lights:ie.current.lights===!0||vt.current>.001,level:(ie.current.lights===!0?wi(ie.current):Lt.current)/100*vt.current,ledAlpha:ut.current,fast:ci.current,walk:Ae.current==="walk",wire:Be.current};if(!!Li.current&&!Be.current)try{Li.current.render(v,Q,mt,D,B,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Li.current.drawCalls)}catch(tt){a.dataset.glActive="0",a.dataset.glErr="render:"+(tt?.message||String(tt))}else a.dataset.glActive="0",Yo.current&&(a.dataset.glErr=Yo.current);let $t=a.dataset.glActive==="1";$t&&ci.current?d.clearRect(0,0,D,B):Di.current=bs(d,v,Q,$t?{...mt,glOverlay:!0}:mt);{let tt=vm;a.dataset.selOutline=tt?tt.length+":"+Math.round(Math.min(...tt.map(gt=>gt[0])))+","+Math.round(Math.min(...tt.map(gt=>gt[1])))+","+Math.round(Math.max(...tt.map(gt=>gt[0])))+","+Math.round(Math.max(...tt.map(gt=>gt[1]))):""}a.__hits=Di.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(pn.current).map(tt=>tt+"="+ji(pn.current[tt],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(Tl).map(tt=>tt+"="+Tl[tt].toFixed(2)).join(",");{let tt=qo.current;if(tt&&tt.id==="view3d-wrap"&&!_t&&!at&&!h&&Ae.current==="orbit"&&tt.clientWidth>0&&tt.parentElement&&(L.current?L.current.clientHeight:0)>tt.clientWidth*1.15){let bt=a.width/Math.max(1,a.clientWidth||tt.clientWidth),Wt=1e9,Jt=-1e9,he=1e9,It=-1e9;for(let Ce of Di.current)if(!(!Ce.tag||!Ce.tag.unitId))for(let Je of Ce.pts)Wt=Math.min(Wt,Je[0]),Jt=Math.max(Jt,Je[0]),he=Math.min(he,Je[1]),It=Math.max(It,Je[1]);let xe=L.current?L.current.clientHeight:tt.clientHeight;if(Jt>Wt&&It>he&&xe>0){let Ce=tt.clientWidth,Je=Math.round(Math.max(xe*.45,Math.min(xe*.6,Ce*((It-he)/(Jt-Wt))*1.12)));_l.current=Je;let En=typeof window<"u"&&window.innerWidth<600?Math.max(Je,Math.min(361,Math.round(xe-120))):Je;Math.abs(En-yl.current)>3&&(yl.current=En,Xf(En))}}else yl.current&&(yl.current=0,Xf(0))}if(a.__sizeLabs=[],ph.current&&!Be.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=xm(v,Q,ie.current.ceiling,tr.current);{d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif";let bt=Ae.current==="walk",Wt=Ws.current==="big",Jt=[],he=[];if(gt.slice().sort((It,xe)=>(xe.unitId===tr.current?1:0)-(It.unitId===tr.current?1:0)||xe.pxW-It.pxW).forEach(It=>{let xe=d.measureText(It.text).width+12*tt,Ce=20*tt,Je=It.x,En=It.y;if(!(Je<0||Je>Q.w||En<0||En>Q.h)){{let Si=Di.current||[],ii=null;for(let zn=Si.length-1;zn>=0;zn--){let An=Si[zn].pts,vs=!1;for(let Oi=0,ir=An.length-1;Oi<An.length;ir=Oi++)An[Oi][1]>En!=An[ir][1]>En&&Je<(An[ir][0]-An[Oi][0])*(En-An[Oi][1])/(An[ir][1]-An[Oi][1]||1e-9)+An[Oi][0]&&(vs=!vs);if(vs){ii=Si[zn].tag;break}}if(ii&&ii.unitId&&ii.unitId!==It.unitId||ii&&!ii.unitId&&ii.part==="wall")return}bt&&(Je-xe/2<200*tt&&En+Ce/2>Q.h-120*tt||Ws.current!=="off"&&Je-xe/2<(Wt?165:115)*tt&&En-Ce/2<(Wt?135:95)*tt)||Jt.some(Si=>Math.abs(Si[0]-Je)<Si[2]+xe/2+2&&Math.abs(Si[1]-En)<Si[3]+Ce/2+1)||(Jt.push([Je,En,xe/2,Ce/2]),he.push(It))}}),d.restore(),gt=he,gt.length&&!gt.some(It=>/ x /.test(It.text))){let It=gt.reduce((xe,Ce)=>Ce.pxW>xe.pxW?Ce:xe);It.full&&(It.text=It.full)}}gt.sort((bt,Wt)=>bt.text.length-Wt.text.length),d.save(),d.font="bold "+Math.round(12*tt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=gt.map(bt=>({x:bt.x/tt,y:bt.y/tt,unitId:bt.unitId,text:bt.text})),window.__unitBoxOf=bt=>Gt.current?er(bt,Gt.current):null,gt.forEach((bt,Wt)=>{let Jt=d.measureText(bt.text).width+12*tt,he=20*tt,It=bt.x-Jt/2,xe=bt.y-he/2;if(d.fillStyle=X?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=X?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(It,xe,Jt,he,6*tt):d.rect(It,xe,Jt,he),d.fill(),d.stroke(),d.fillStyle=X?"#fff":"#222",d.fillText(bt.text,bt.x,bt.y+1*tt),Wt===0){let Ce=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((It+4*tt)*Ce)+","+Math.round(bt.y*Ce)}}),d.restore(),a.dataset.sizeLabels=String(gt.length),a.dataset.sizeText=gt.slice(0,12).map(bt=>bt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Ft=()=>{let tt=uh.current;if(!(!tt||tt===a)){for(let gt of Object.keys(a.dataset)){let bt=a.dataset[gt];tt.dataset[gt]!==bt&&(tt.dataset[gt]=bt)}for(let gt of Object.keys(tt.dataset))gt in a.dataset||delete tt.dataset[gt]}};{let tt=ph.current?ym(v,Q):[],gt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*gt)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",tt.forEach(bt=>{let Wt=d.measureText("Boiler").width+12*gt,Jt=20*gt;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(bt.x-Wt/2,bt.y-Jt/2,Wt,Jt),d.strokeRect(bt.x-Wt/2,bt.y-Jt/2,Wt,Jt),d.fillStyle="#1d1d1f",d.fillText("Boiler",bt.x,bt.y)}),d.restore(),a.__boilerLabs=tt.map(bt=>({x:bt.x/gt,y:bt.y/gt,unitId:bt.unitId})),a.dataset.boilerLabels=String(tt.length)}if(Ae.current==="walk"&&Ue.current&&!Be.current){let tt=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,gt=Ws.current;if(gt==="off"){d.restore?.(),Ft();return}let bt=gt==="small",Wt=a.clientWidth||360,Jt=Ue.current,he=(bt?Math.min(100,Wt*.28):150)*tt,It=(bt?Math.min(80,Wt*.22):120)*tt,xe=Wt>(a.clientHeight||0)?(Wt-64)*tt-he:10*tt,Ce=10*tt,Je=v.bbox,En=(he-16*tt)/Math.max(1,Je[2]-Je[0]),Si=(It-30*tt)/Math.max(1,Je[3]-Je[1]),ii=Math.min(En,Si),zn=Ie=>xe+8*tt+(Ie-Je[0])*ii,An=Ie=>Ce+20*tt+(Ie-Je[1])*ii;d.save(),d.fillStyle=X?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=X?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(xe,Ce,he,It,8):d.rect(xe,Ce,he,It),d.fill(),d.stroke(),d.fillStyle=X?"#eee":"#333",d.font=`bold ${Math.round(12*tt)}px sans-serif`,d.textBaseline="top",bt||d.fillText("You are here",xe+8*tt,Ce+4*tt),d.strokeStyle=X?"#ddd":"#444",d.lineWidth=2,d.beginPath(),v.segs.forEach(Ie=>{Ie.isl||(d.moveTo(zn(Ie.a[0]),An(Ie.a[1])),d.lineTo(zn(Ie.a[0]+Ie.dir[0]*Ie.len),An(Ie.a[1]+Ie.dir[1]*Ie.len)))}),d.stroke(),d.fillStyle=X?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",v.segs.forEach(Ie=>{if(!Ie.isl)return;let Vl=600;d.beginPath(),d.moveTo(zn(Ie.a[0]),An(Ie.a[1])),d.lineTo(zn(Ie.a[0]+Ie.dir[0]*Ie.len),An(Ie.a[1]+Ie.dir[1]*Ie.len)),d.lineTo(zn(Ie.a[0]+Ie.dir[0]*Ie.len+Ie.n[0]*Vl),An(Ie.a[1]+Ie.dir[1]*Ie.len+Ie.n[1]*Vl)),d.lineTo(zn(Ie.a[0]+Ie.n[0]*Vl),An(Ie.a[1]+Ie.n[1]*Vl)),d.closePath(),d.fill()});let vs=zn(Jt.pos[0]),Oi=An(Jt.pos[1]),ir=Math.cos(Jt.yaw),aa=Math.sin(Jt.yaw),Bi=tt;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Bi,d.beginPath(),d.moveTo(vs+ir*15*Bi,Oi+aa*15*Bi),d.lineTo(vs-ir*8*Bi-aa*9*Bi,Oi-aa*8*Bi+ir*9*Bi),d.lineTo(vs-ir*8*Bi+aa*9*Bi,Oi-aa*8*Bi-ir*9*Bi),d.closePath(),d.stroke(),d.fill(),d.restore()}Ft()},El=(0,V.useRef)(0);(0,V.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,v=e.lights===!0?1:0;if(Math.abs(ut.current-a)<.001&&Math.abs(vt.current-v)<.001)return;let d=performance.now(),D=ut.current,B=vt.current;cancelAnimationFrame(El.current);let O=F=>{let Q=Math.min(1,(F-d)/300);ut.current=D+(a-D)*Q,vt.current=B+(v-B)*Q,qr(),Q<1&&(El.current=requestAnimationFrame(O))};return El.current=requestAnimationFrame(O),()=>cancelAnimationFrame(El.current)},[e.dress&&e.dress.led,e.lights]);let ni=()=>{Zo.current||(Zo.current=requestAnimationFrame(()=>{Zo.current=0,qr()}))};Tr.current=ni;let Ko=(0,V.useRef)(ni);Ko.current=ni,(0,V.useEffect)(()=>{let a=()=>Ko.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,V.useEffect)(()=>{let a=Qf.current;if(!In||!a){jf(0);return}let v=()=>{jf(Math.round(a.getBoundingClientRect().height));let D=document.getElementById("unit-back-btn"),B=document.getElementById("open-unit-btn");Ax((D?D.getBoundingClientRect().height+4:0)+(B?B.getBoundingClientRect().height+4:0))};if(v(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(v);return d.observe(a),()=>d.disconnect()},[In,!!w,n]),(0,V.useEffect)(()=>{let a=Re.current;!a||Ir.current||!Gt.current||Ni.current||(Ks(K.current),Gt.current=no(a,ie.current,Js(a,ie.current,ce.current.w,Vr(ce.current.w,ce.current.h)),ce.current.w,Vr(ce.current.w,ce.current.h)),ei.current={...Gt.current},ni())},[Lx]),(0,V.useEffect)(()=>{ni()},[Cr,jt,ft,n,X,Z,at,ot,Ot,x,Jf,zs,In,Kn,Jn,_t]),(0,V.useEffect)(()=>{let a=qo.current;if(!a)return;let v=()=>{let B=Math.max(h?60:200,Math.round(a.clientWidth)),O=Math.max(h?60:200,Math.round(a.clientHeight));wx(F=>F.w===B&&F.h===O?F:{w:B,h:O})};v();let d=requestAnimationFrame(v),D=null;return typeof ResizeObserver<"u"?(D=new ResizeObserver(v),D.observe(a)):window.addEventListener("resize",v),()=>{cancelAnimationFrame(d),D?D.disconnect():window.removeEventListener("resize",v)}},[Ar,at]),(0,V.useEffect)(()=>{let a=L.current;if(!a)return;let v=()=>{let D=window.innerWidth>=ah;if(De(dt=>dt===D?dt:D),at){tn(dt=>dt.w===a.clientWidth&&dt.h===a.clientHeight?dt:{w:a.clientWidth,h:a.clientHeight});return}if(h){tn(dt=>dt.w===a.clientWidth&&dt.h===a.clientHeight?dt:{w:a.clientWidth,h:a.clientHeight});return}let B=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,Q=O&&getComputedStyle(O).display!=="none"&&!ca()?O.getBoundingClientRect().top:F,J=Math.round(bn(Math.min(Q,F)-(B-window.scrollY)-(ca()?30:10),D?420:300,4e3));tn(dt=>dt.w===a.clientWidth&&dt.h===J?dt:{w:a.clientWidth,h:J})};v(),window.addEventListener("resize",v);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(v),d.observe(a),a.parentElement&&d.observe(a.parentElement),!at&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",v),d&&d.disconnect()}},[at,Ar,h]),(0,V.useEffect)(()=>()=>{Zo.current&&cancelAnimationFrame(Zo.current),Ni.current&&cancelAnimationFrame(Ni.current)},[]),(0,V.useEffect)(()=>{if(!h)return;ni();let a=setTimeout(()=>{let v=qo.current;!Ar||!v||v.clientWidth<80||v.clientHeight<80?I&&I():ni()},700);return()=>clearTimeout(a)},[h,Ar]),(0,V.useEffect)(()=>()=>{Qt&&URL.revokeObjectURL(Qt.url)},[Qt]);let _i=(a,v=700)=>{Ni.current&&cancelAnimationFrame(Ni.current);let d=Gt.current?{...Gt.current,target:[...Gt.current.target]}:a,D=performance.now(),B=O=>{let F=Uw(bn((O-D)/v,0,1));Gt.current={target:[gl(d.target[0],a.target[0],F),gl(d.target[1],a.target[1],F),gl(d.target[2],a.target[2],F)],yaw:Fw(d.yaw,a.yaw,F),elev:gl(d.elev,a.elev,F),dist:gl(d.dist,a.dist,F)},ci.current=F<1,qr(),Ni.current=F<1?requestAnimationFrame(B):0};Ni.current=requestAnimationFrame(B)},Ux=()=>{let a=Ue.current;if(a){let v=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Gt.current={target:[a.pos[0]+v[0]*1500,a.pos[1]+v[1]*1500,a.pos[2]+v[2]*1500],yaw:Math.atan2(-v[1],-v[0]),elev:Math.asin(bn(-v[2],-1,1)),dist:1500}}pt("orbit"),Ae.current="orbit"},er=(a,v)=>{let d=Re.current;if(!d)return null;let D=d.units.get(a);if(!D)return null;let B=Ss(D.u,ie.current.ceiling),O=ie.current.walls[D.wi],F=d.segs.find(gt=>gt.wi===D.wi);if(!F)return null;let Q=O&&Rm(O.units||[],D.u)?{...B,height:Am(ie.current.ceiling)-B.bottom}:B,{w:J,h:dt}=ce.current,ht=sr(v,J,dt),mt={...ht,oy:On.current,focal:ht.focal*Ii.current},Ht=1e9,$t=1e9,Ft=-1e9,tt=-1e9;for(let gt of[D.u.from,D.u.from+D.u.width])for(let bt of[0,Q.depth])for(let Wt of[Q.bottom,Q.bottom+Q.height]){let Jt=pa(mt,[F.a[0]+F.dir[0]*gt+F.n[0]*bt,F.a[1]+F.dir[1]*gt+F.n[1]*bt,Wt]);if(!Jt)return null;Ht=Math.min(Ht,Jt[0]),Ft=Math.max(Ft,Jt[0]),$t=Math.min($t,Jt[1]),tt=Math.max(tt,Jt[1])}return[Ht,$t,Ft,tt]},lp=(a,v)=>{let{w:d,h:D}=ce.current,B=Re.current&&Re.current.units.get(v);if(!B)return a;let O=Yh(B.u.kind),F={...a,elev:O?Math.min(a.elev,.14):a.elev},Q=D/2+On.current,J=36,dt=D-Math.max(8,D-Q-(Q-J));for(let ht=0;ht<6;ht++){let mt=er(v,F);if(!mt)break;let Ht=Math.max((mt[2]-mt[0])/((sn?.6:.9)*d),(mt[3]-mt[1])/Math.max(60,2*Math.min(Q-J,dt-Q)*(sn?2*Math.min(Q-J,dt-Q)<240?.97:.86:.98)));if(!isFinite(Ht)||Ht<=0||(F={...F,dist:Math.max(600,Math.min(a.dist*(sn?3:1.05),F.dist*Ht))},Math.abs(Ht-1)<.03))break}return F},kw=a=>{for(let v of ie.current.walls){let d=(v.units||[]).find(D=>D.id===a);if(d)return Yh(d.kind)}return!1},cp=(0,V.useRef)(!1);(0,V.useEffect)(()=>{!n&&!xi.current&&Zi("")},[n]);let mh=a=>{let v=Re.current;if(!v)return;let d=wm(v,a,ie.current);if(!d)return;let{w:D,h:B}=ce.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(D,B)<500,F=O?lp(d,a.unitId):d;$o.current=O?{id:a.unitId,f0:d}:null,Mr(null),Ki.current=!1,Ae.current==="walk"&&Ux(),!xi.current&&Gt.current&&(xi.current={...Gt.current}),fs(!0),Zi(Sx(ie.current,a)),Ir.current=!0,_i(F)};(0,V.useEffect)(()=>{if(!o||xi.current&&$o.current&&$o.current.id===o)return;let a=ie.current.walls.findIndex(d=>(d.units||[]).some(D=>D.id===o));if(a<0)return;let v=setTimeout(()=>mh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(v)},[o]);let up=()=>{Mr(null),Ki.current=!1;let a=xi.current||ei.current;xi.current=null,fs(!1),Zi(""),a&&_i(a),p&&p()},Al=()=>{xi.current=null,fs(!1),Zi(""),p&&p()},zw=()=>{let a=Re.current;a&&Ae.current!=="walk"&&(xi.current||(Ir.current=!0,Mr(null),Ki.current=!1,Ks(K.current),_i(no(a,ie.current,Js(a,ie.current,ce.current.w,Vr(ce.current.w,ce.current.h)),ce.current.w,Vr(ce.current.w,ce.current.h)),600)))};ee.current=a=>{let v=ie.current;if(a==="main")s(v.lights===!0?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:v.lightLevel})||100});else if(a==="led"){let d=!Kp(v);s({dress:{...v.dress||{},led:d},lighting:{...v.lighting||{},underCab:d}})}else if(a==="pend"){let d=!Jp(v);s({dress:{...v.dress||{},pendants:d},lighting:{...v.lighting||{},pendants:d}})}};let Fx=()=>{let a=Re.current;if(!a)return;let v=null;try{v=Hm(ie.current,ce.current.w,ce.current.h,a)?.orbit||null}catch{v=null}v&&(Ir.current=!0,Mr("showroom"),Ki.current=!0,_i(v,600))},Ox=a=>{let v=Re.current;v&&(Ir.current=!0,Mr(a),Ki.current=!0,_i(Mm(v,ie.current,a,ce.current.w,ce.current.h),600))},Rl=()=>{Mr(null),Ki.current=!1,xi.current=null,fs(!1),Zi("");let a=Re.current;if(a){if(Ae.current==="walk"){Ue.current=Zl(a,ie.current),Xr.current=da,qr();return}Ks(K.current),ei.current=no(a,ie.current,Js(a,ie.current,ce.current.w,Vr(ce.current.w,ce.current.h)),ce.current.w,Vr(ce.current.w,ce.current.h)),Ir.current=!1,_i(ei.current)}},Bx=()=>{let a=ie.current,v=Im(a).filter(D=>Em(D.unit.kind)&&D.unit.kind!=="filler"),d=v.find(D=>D.unit.id===tr.current)||v[0];if(!d){k("Add a base unit first, then Look under shows its legs.");return}k(""),mh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},Bn=(0,V.useRef)(new Map),$e=(0,V.useRef)(null),gh=(0,V.useRef)(null),Ui=(0,V.useRef)(0),xh=(0,V.useRef)({vx:0,vy:0,t:0,x:0,y:0}),gs=(0,V.useRef)(0),Cl=a=>{let v=wr.current.getBoundingClientRect();return{x:a.clientX-v.left,y:a.clientY-v.top}},hp=a=>{let v=Re.current;if(!v)return a;let d=1500,D=v.bbox;return[bn(a[0],D[0]-d,D[2]+d),bn(a[1],D[1]-d,D[3]+d),bn(a[2],0,ie.current.ceiling)]},Il=(a,v,d,D)=>{let B=sr({...a,target:v},ce.current.w,ce.current.h),O=a.dist/(B.focal*Ii.current);return hp([v[0]-B.r[0]*d*O+B.u[0]*D*O,v[1]-B.r[1]*d*O+B.u[1]*D*O,v[2]-B.r[2]*d*O+B.u[2]*D*O])},dp=(a,v,d,D,B,O)=>{let F=ce.current.w,Q=ce.current.h,J=sr({...a,target:v,dist:d},F,Q),dt=B-F/2,ht=O-Q/2-On.current,mt=(d-D)/(J.focal*Ii.current);return hp([v[0]+(J.r[0]*dt-J.u[0]*ht)*mt,v[1]+(J.r[1]*dt-J.u[1]*ht)*mt,v[2]+(J.r[2]*dt-J.u[2]*ht)*mt])},Pl=()=>{let a=Gt.current;if(!a)return null;let v=sr(a,ce.current.w,ce.current.h);return On.current||Ii.current<1?{...v,oy:On.current,focal:v.focal*Ii.current}:v},fp=(a,v)=>{xh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},$e.current={x:a.x,y:a.y,t:performance.now(),moved:v,o:Gt.current?{...Gt.current}:void 0,k:Ue.current?{...Ue.current,pos:[...Ue.current.pos]}:void 0}},kx=()=>{let a=[...Bn.current.values()];if(a.length<2)return;let v=Gt.current;$e.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:v?v.dist:3e3,fov:Xr.current,target:v?[...v.target]:[0,0,0]}}},zx=a=>{Ni.current&&(cancelAnimationFrame(Ni.current),Ni.current=0),Ui.current&&(cancelAnimationFrame(Ui.current),Ui.current=0,ci.current=!1),Ir.current=!0,Mr(null),Ki.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let v=Cl(a);if(Bn.current.set(a.pointerId,v),ci.current=!0,Bt.current&&(clearTimeout(Bt.current),Bt.current=0),Tt.current=!1,Bn.current.size===1&&a.pointerType!=="mouse"&&(Bt.current=window.setTimeout(()=>{Bt.current=0;let d=$e.current;d&&!d.moved&&!d.grab&&Bn.current.size===1&&Ut(v.x,v.y)&&(Tt.current=!0,$e.current=null)},550)),Bn.current.size===1){fp(v,!1);let d=M&&Ae.current==="orbit"&&Gt.current?Ms(Di.current,v.x,v.y):null;if(d&&$e.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let D=Re.current,B=sr(Gt.current,ce.current.w,ce.current.h),O=Gt.current.dist/(B.focal*Ii.current),F=0;if(d.part==="shelf"||d.part==="seam")F=-O/Math.max(.35,B.u[2]);else{let J=D.units.get(d.unitId),dt=J?J.seg:null,ht=dt&&Math.hypot(dt.dx,dt.dy)||1,mt=dt?(B.r[0]*dt.dx+B.r[1]*dt.dy)/ht:0;F=Math.abs(mt)<.25?0:O/mt}let Q=M("start",d);Q!=null&&($e.current.grab={tag:d,v0:Q,k:F,axis:d.part==="divider"?"x":"z"},F||Y("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if($e.current&&!$e.current.grab&&N&&n&&Ae.current==="orbit"&&Gt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ms(Di.current,v.x,v.y),B=er(n,Gt.current),O=!!D&&!D.unitId&&(D.label==="Island"||D.label==="Peninsula")&&ie.current.walls.some(F=>!!F.isl&&(F.units||[]).some(Q=>Q.id===n));if(D&&(D.unitId===n||O)&&N.ok(n)){let F=ie.current.walls.flatMap(mt=>mt.units||[]).find(mt=>mt.id===n),Q=F&&(F.kind==="wall"||F.kind==="wfiller")?1800:450,J=Pl(),dt=null,ht=Q;if(J)for(let mt of[450,Q,900,1400,1800,2e3]){let Ht=fa(J,v.x,v.y,mt);if(Ht){dt=Ht,ht=mt;break}}$e.current.mv={p0:dt||[0,0],sx:v.x,sy:v.y,on:!1,z:ht,screen:!dt}}}if($e.current&&!$e.current.grab&&!$e.current.mv&&ne.current.on&&Ae.current==="orbit"&&Gt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let D=Ms(Di.current,v.x,v.y),B=D&&D.part==="person"&&D.unitId?ne.current.figs.find(O=>"person:"+O.id===D.unitId):null;if(B){let O=Pl(),F=B.h*.5,Q=O?fa(O,v.x,v.y,F):null;Q&&($e.current.fig={id:B.id,p0:Q,x0:B.x,y0:B.y,z:F,sx:v.x,sy:v.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&$e.current&&($e.current.pan=!0)}else kx()},pp=(0,V.useRef)(0),Hx=a=>{if(!Bn.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-pp.current<16)return;pp.current=O}let v=Cl(a);Bt.current&&$e.current&&$e.current.moved&&(clearTimeout(Bt.current),Bt.current=0),Bn.current.set(a.pointerId,v);let d=$e.current;if(!d)return;if(Bn.current.size>=2&&d.pinch){let O=[...Bn.current.values()],F=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,Q=F/d.pinch.d;if(Ae.current==="orbit"&&Gt.current){let J=Re.current,dt=Gt.current,ht=bn(d.pinch.dist/Q,350,J.radius*6+4e3),mt=dp(dt,d.pinch.target,d.pinch.dist,ht,d.pinch.mx,d.pinch.my);dt.dist=ht;let Ht=(O[0].x+O[1].x)/2-d.pinch.mx,$t=(O[0].y+O[1].y)/2-d.pinch.my;dt.target=Il(dt,mt,Ht,$t)}else if(Ue.current&&Re.current){let J=d.pinch.last??d.pinch.d;hh.current(Ue.current,Re.current,(F-J)*6),d.pinch.last=F,Xr.current=da}ni();return}let D=v.x-d.x,B=v.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(v.x-d.fig.sx,v.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Pl(),F=O?fa(O,v.x,v.y,d.fig.z):null,Q=Re.current;if(F&&Q){let J=Math.round(d.fig.x0+(F[0]-d.fig.p0[0])),dt=Math.round(d.fig.y0-(F[1]-d.fig.p0[1]));if(lm(Q,J,dt,e.ceiling,150)){let ht=ne.current;ne.current={...ht,figs:ht.figs.map(mt=>mt.id===d.fig.id?{...mt,x:J,y:dt}:mt)},yt(ne.current)}}return}if(d.mv&&N){if(!d.mv.on&&Math.hypot(v.x-d.mv.sx,v.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Pl(),F=null;if(d.mv.screen||!O){let Q=tr.current,J=Re.current,dt=Q&&J?J.units.get(Q):void 0,ht=dt&&J?J.segs.find(mt=>mt.wi===dt.wi):void 0;if(O&&ht&&dt){let mt=dt.u.from+dt.u.width/2,Ht=Ss(dt.u,ie.current.ceiling),$t=Ht.bottom+Ht.height/2,Ft=pa(O,[ht.a[0]+ht.dir[0]*mt,ht.a[1]+ht.dir[1]*mt,$t]),tt=pa(O,[ht.a[0]+ht.dir[0]*(mt+100),ht.a[1]+ht.dir[1]*(mt+100),$t]);if(Ft&&tt){let gt=tt[0]-Ft[0],bt=tt[1]-Ft[1],Wt=Math.hypot(gt,bt)||1,Jt=((v.x-d.mv.sx)*gt+(v.y-d.mv.sy)*bt)/Wt*(100/Wt);F=N.move(ht.dir[0]*Jt,-ht.dir[1]*Jt)}}}else{let Q=fa(O,v.x,v.y,d.mv.z||450);Q&&(F=N.move(Q[0]-d.mv.p0[0],-(Q[1]-d.mv.p0[1])))}F!==null&&Y(F),ni();return}if(d.grab){if(!d.moved&&Math.hypot(D,B)>4&&(d.moved=!0),!d.moved||!d.grab.k||!M)return;let O=d.grab.v0+(d.grab.axis==="z"?B:D)*d.grab.k,F=M("move",d.grab.tag,O);F!=null&&Y(d.grab.tag.part==="seam"?te(d.grab.tag,F):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(F)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(D,B)>8&&(d.moved=!0),!!d.moved){if(ci.current=!0,d.pan&&Ae.current==="orbit"&&Gt.current&&d.o)Gt.current.target=Il(Gt.current,d.o.target,D,B);else if(Ae.current==="orbit"&&Gt.current&&d.o){Gt.current.yaw=d.o.yaw-D*vx,Gt.current.elev=bn(d.o.elev+B*bx,Mx,Hf),Pp();let O=performance.now(),F=xh.current;if(F.t&&O-F.t>0){let Q=O-F.t;F.vx=F.vx*.5+(v.x-F.x)/Q*.5,F.vy=F.vy*.5+(v.y-F.y)/Q*.5}F.t=O,F.x=v.x,F.y=v.y}else Ue.current&&d.k&&(Ue.current.yaw=d.k.yaw+D*.005,Ue.current.pitch=bn(d.k.pitch+B*.004,-1.1,1.1));ni()}},Wx=(a,v)=>{np.current=[a,v];let d=Ms(Di.current,a,v);if(d&&d.part==="person")return;if(d&&d.part==="switch"){ee.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=ie.current.walls.flatMap(F=>F.units||[]).find(F=>F.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let ht of Object.keys(pn.current)){if(pn.current[ht].to===0||ht===O.id+"#s"+d.front)continue;let mt=np.current;if(!mt)break;let Ht=(wr.current?.__hits||[]).filter(Ft=>Ft.tag&&Ft.tag.unitId===ht.slice(0,ht.lastIndexOf("#s"))&&Ft.tag.part==="front"&&"#s"+Ft.tag.front===ht.slice(ht.lastIndexOf("#s"))&&Ft.pts.length>=3),$t=Ft=>{let tt=!1;for(let gt=0,bt=Ft.length-1;gt<Ft.length;bt=gt++){let[Wt,Jt]=Ft[gt],[he,It]=Ft[bt];Jt>mt[1]!=It>mt[1]&&mt[0]<(he-Wt)*(mt[1]-Jt)/(It-Jt)+Wt&&(tt=!tt)}return tt};if(Ht.some(Ft=>$t(Ft.pts))){pn.current[ht]={from:ji(pn.current[ht],1),to:0,t0:ms(),ms:900},Jo(),r(d.wi,d.unitId);return}}let F=O.id+"#s"+d.front,Q=ji(pn.current[F],0),J=pn.current[F]?pn.current[F].to:0,dt=0;if(J===0)dt=1;else if(J>0){let ht=dh().find(mt=>mt.firstId===O.id);if(ht){let mt=um(ht.a0,ht.a1,ht.nP),Ht=Number(d.front),$t=-hm(mt,Ht);dm(mt,Ht,$t,ht.a0,ht.a1)!==0&&(dt=-1)}}pn.current[F]={from:Q,to:dt,t0:ms(),ms:900},Jo(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Re.current&&Re.current.units.get(d.unitId);O&&O.u.kind==="hob"&&j(F=>F.includes(d.unitId)?F.filter(Q=>Q!==d.unitId):[...F,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&ie.current.walls[d.wi]?.isl){let O=ie.current.walls.map((F,Q)=>[F,Q]).filter(([F])=>!!F.isl&&(F.units||[]).length);if(O.length){let[F,Q]=O.find(([,J])=>J===d.wi)||O[0];cp.current=!0,r(Q,F.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(tr.current&&!g&&Ae.current==="orbit"){Al();return}_t||pe("peek");return}let D=d.wi!==void 0&&d.wi>=0&&!!(ie.current.walls[d.wi]&&ie.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),cp.current=D,D)return;if(!d.unitId){mh(d);return}if(Ir.current=!0,Zi(Sx(ie.current,d)),!(typeof window<"u"&&window.innerWidth<ah)){let O=d.unitId;setTimeout(()=>Gx(O),420)}},Gx=a=>{let v=Gt.current;if(!v||Ae.current!=="orbit"||Ni.current)return;let d=er(a,v);if(!d)return;let{w:D}=ce.current,B=ce.current.h/2+On.current,O=40,F=2*B-12;try{let Ht=document.getElementById("unit-pop"),$t=wr.current;if(Ht&&$t){let Ft=Ht.getBoundingClientRect().top-$t.getBoundingClientRect().top-8;Ft>O+40&&(F=Math.min(F,Ft))}}catch{}let Q=(d[0]+d[2])/2,J=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>D-12||d[3]<O||d[1]>F||Q<.1*D||Q>.9*D||d[3]>F+4||d[1]<O-4&&d[3]-d[1]<F-O))return;if(d[3]>F&&d[1]-(d[3]-F)>=O&&d[2]>=12&&d[0]<=D-12&&Q>=.1*D&&Q<=.9*D){_i({...v,target:Il(v,v.target,0,F-d[3])},450);return}let ht=D/2-Q,mt=Math.min(Math.max(B-J,-.5*(F-O)),.5*(F-O));_i({...v,target:Il(v,v.target,ht,mt)},450)},Vx=()=>{if(Ae.current==="walk"&&Ue.current&&Re.current){let d=Ue.current,D=d.pos[0]+Math.cos(d.yaw)*900,B=d.pos[1]+Math.sin(d.yaw)*900;qh(Re.current,ie.current,D,B)&&(Ue.current={...d,pos:[D,B,d.pos[2]]},qr());return}let a=Gt.current,v=ei.current;!a||!v||_i({...a,dist:a.dist<v.dist*.3?v.dist:a.dist*.5},350)},Xx=(a,v)=>{Ui.current&&cancelAnimationFrame(Ui.current);let d=Math.max(-2.5,Math.min(2.5,a)),D=Math.max(-2.5,Math.min(2.5,v)),B=performance.now();ci.current=!0;let O=F=>{let Q=Gt.current,J=Math.min(40,F-B);if(B=F,!Q||Ae.current!=="orbit"){Ui.current=0,ci.current=!1;return}Q.yaw-=d*J*vx,Q.elev=bn(Q.elev+D*J*bx,Mx,Hf),Pp();let dt=Math.exp(-J/260);if(d*=dt,D*=dt,qr(),Math.hypot(d,D)<.02){Ui.current=0,ci.current=!1,ni();return}Ui.current=requestAnimationFrame(O)};Ui.current=requestAnimationFrame(O)},mp=a=>{if(Bt.current&&(clearTimeout(Bt.current),Bt.current=0),Tt.current){Tt.current=!1,Bn.current.delete(a.pointerId),$e.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&$e.current&&!$e.current.moved&&Bn.current.size===1){let F=Cl(a);Bn.current.delete(a.pointerId),$e.current=null,Ut(F.x,F.y);return}let v=Bn.current.size;Bn.current.delete(a.pointerId),Bn.current.size===0&&ci.current&&(ci.current=!1,ni());let d=$e.current;if(v>=2){let F=[...Bn.current.values()];F.length===1?fp(F[0],!0):$e.current=null;return}if($e.current=null,d&&d.fig&&d.fig.on){Gh(ne.current);return}if(d&&d.mv&&d.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>Y(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&v===1&&Ae.current==="orbit"&&Gt.current&&a.type!=="pointercancel"){let F=xh.current;performance.now()-F.t<90&&Math.hypot(F.vx,F.vy)>.25&&Xx(F.vx,F.vy)}if(d&&d.grab&&M){M("end",d.grab.tag),setTimeout(()=>Y(""),1200),!d.moved&&a.type!=="pointercancel"&&M("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let D=Cl(a),B=performance.now(),O=gh.current;if(O&&B-O.t<320&&Math.hypot(D.x-O.x,D.y-O.y)<30){gh.current=null,gs.current&&(clearTimeout(gs.current),gs.current=0),Vx();return}gh.current={x:D.x,y:D.y,t:B},gs.current&&clearTimeout(gs.current),gs.current=window.setTimeout(()=>{gs.current=0,Wx(D.x,D.y)},260)};(0,V.useEffect)(()=>{let a=wr.current;if(!a)return;let v=d=>{if(d.preventDefault(),Ae.current==="orbit"&&Gt.current){let D=Gt.current,B=a.getBoundingClientRect(),O=bn(D.dist*Math.exp(d.deltaY*.0012),350,4e4);D.target=dp(D,D.target,D.dist,O,d.clientX-B.left,d.clientY-B.top),D.dist=O}else Ue.current&&Re.current&&(hh.current(Ue.current,Re.current,-d.deltaY*2.5),Xr.current=da);Ko.current()};return a.addEventListener("wheel",v,{passive:!1}),()=>a.removeEventListener("wheel",v)},[Ar]),(0,V.useEffect)(()=>{let a=wr.current;if(!a)return;let v=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",v,{passive:!1}),a.addEventListener("gesturestart",v,{passive:!1}),a.addEventListener("gesturechange",v,{passive:!1}),()=>{a.removeEventListener("touchmove",v),a.removeEventListener("gesturestart",v),a.removeEventListener("gesturechange",v)}},[Ar]),(0,V.useEffect)(()=>()=>{Ui.current&&cancelAnimationFrame(Ui.current)},[]);let Ll=(0,V.useRef)(0);hh.current=(a,v,d)=>Dl(a,v,d);let Dl=(a,v,d)=>{let D=(O,F)=>qh(v,ie.current,O,F),B=!D(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let F=d*O,Q=[[Math.cos(a.yaw)*F,Math.sin(a.yaw)*F],[Math.cos(a.yaw)*F,0],[0,Math.sin(a.yaw)*F],...[.5,-.5,1,-1].map(J=>[Math.cos(a.yaw+J)*F*.8,Math.sin(a.yaw+J)*F*.8])];for(let J=0;J<Q.length;J++){let[dt,ht]=Q[J];if(Math.abs(dt)+Math.abs(ht)<.01)continue;let mt=a.pos[0]+dt,Ht=a.pos[1]+ht;if(D(mt,Ht)||B&&!D(a.pos[0],a.pos[1])&&Math.hypot(dt,ht)>0){if(J>0&&J<=2&&d>0){let Ft=Math.atan2(ht,dt)-a.yaw;Ft=Math.atan2(Math.sin(Ft),Math.cos(Ft)),a.yaw+=Ft*.5}return a.pos=[mt,Ht,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let F=d*.6,Q=Math.cos(a.yaw+O)*F,J=Math.sin(a.yaw+O)*F;if(D(a.pos[0]+Q,a.pos[1]+J))return a.pos=[a.pos[0]+Q,a.pos[1]+J,a.pos[2]],a.yaw+=O*.5,!0}return!1},qx=()=>{if(Ll.current)return;let a=performance.now(),v=d=>{let D=Math.min(.05,(d-a)/1e3);a=d;let B=Ue.current,O=Re.current;if(!B||!O||Er.current.size===0){Ll.current=0;return}Er.current.has("left")&&(B.yaw+=1.5*D),Er.current.has("right")&&(B.yaw-=1.5*D);let F=(Er.current.has("fwd")?1:0)-(Er.current.has("back")?1:0);F&&Dl(B,O,1e3*D*F),qr(),Ll.current=requestAnimationFrame(v)};Ll.current=requestAnimationFrame(v)},Qo=(a,v)=>{if(v){let d=Ue.current;d&&Re.current&&Ae.current==="walk"&&!Er.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?Dl(d,Re.current,250):a==="back"&&Dl(d,Re.current,-380),qr()),Er.current.add(a),qx()}else Er.current.delete(a)},Nl=(a,v)=>{let D={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!D||Ae.current!=="walk"||(a.preventDefault(),Qo(D,v))},yh=(0,V.useRef)(Nl);yh.current=Nl,(0,V.useEffect)(()=>{if(ft!=="walk")return;let a=D=>{let B=D.target;return!!B&&(B.tagName==="INPUT"||B.tagName==="TEXTAREA"||B.tagName==="SELECT"||B.isContentEditable||B.tagName==="CANVAS")},v=D=>{a(D)||yh.current(D,!0)},d=D=>{a(D)||yh.current(D,!1)};return window.addEventListener("keydown",v),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",v),window.removeEventListener("keyup",d),Er.current.clear()}},[ft]);let Yx=a=>{a!==ft&&(Zi(""),fs(!1),xi.current=null,a==="walk"&&Re.current&&!Ue.current&&(Ue.current=Zl(Re.current,ie.current)),pt(a))},Hw=()=>{!Cr||!Gt.current||(me(!0),setTimeout(()=>{try{let B=document.createElement("canvas");B.width=2400,B.height=1630;let O=B.getContext("2d"),F=ha(e,{legs:it,lights:$,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:xt}),Q=ft==="orbit"?sr(Gt.current,2400,1500):$l(Ue.current,2400,1500,Xr.current),J={shadows:le.current/100,cutaway:ft==="orbit",nice:!0,render:!0,selected:null,accent:Ln.copperBtn,dark:!1,lights:$,level:Z/100,scale:2},dt=!1;if(Li.current&&!Be.current)try{let mt=Li.current.capture(F,Q,J,2400,1500);O.drawImage(mt,0,0,2400,1500),bs(O,F,Q,{...J,glOverlay:!0,glKeep:!0}),dt=!0,requestAnimationFrame(()=>Tr.current&&Tr.current())}catch{dt=!1}dt||bs(O,F,Q,J),window.__millcutPicGl=dt,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let ht=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(ht,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${Qs(e.finishes,"fronts")} \xB7 Worktop: ${Qs(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${Qs(e.finishes,"splashback")}`:""} \xB7 ${it?"Legs":"Plinth"}${$?` \xB7 Lights ${Z}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=Ln.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),B.toBlob(mt=>{if(me(!1),!mt){k("Sorry, this phone couldn't make the picture.");return}let Ht=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Me({url:URL.createObjectURL(mt),blob:mt,name:`millcut-${Ht}.png`}),window.__millcutPic={blob:mt,name:`millcut-${Ht}.png`},k("")},"image/png")}catch{me(!1),k("Sorry, this phone couldn't make the picture.")}},30))},jo=()=>{let a=wr.current;if(!a||!Cr||!Gt.current||wn)return;let d=Math.max(200,a.clientWidth||jt.w),D=Math.max(150,a.clientHeight||jt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,F=Math.min(2,O/Math.max(d,D)),Q=Math.round(d*F),J=Math.round(D*F),dt=ft==="orbit"?sr({...Gt.current},Q,J):$l({...Ue.current},Q,J,Xr.current),ht={legs:it,lights:$,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:xt},mt=++mi.current,Ht=$m(e,nd(it,$,xt));Pe.current={cam:dt,W:Q,H:J,opts:ht,dopts:{shadows:le.current/100,cutaway:ft==="orbit",nice:!0,render:!0,selected:null,accent:Ln.copperBtn,dark:!1,lights:$,level:Z/100,scale:F},extra:nd(it,$,xt)},un(!0),k("");let $t=()=>{mi.current===mt&&(un(!1),k("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(mi.current!==mt)return;let Ft;try{Ft=ha(e,ht)}catch{$t();return}setTimeout(()=>{if(mi.current===mt)try{let tt=document.createElement("canvas");tt.width=Q,tt.height=J;let gt=tt.getContext("2d");if(!gt){$t();return}let bt={shadows:le.current/100,cutaway:ft==="orbit",nice:!0,render:!0,selected:null,accent:Ln.copperBtn,dark:!1,lights:$,level:Z/100,scale:F},Wt=!1;if(Li.current&&!Be.current)try{let Jt=Li.current.capture(Ft,dt,bt,Q,J);gt.drawImage(Jt,0,0,Q,J),bs(gt,Ft,dt,{...bt,glOverlay:!0,glKeep:!0}),Wt=!0,requestAnimationFrame(()=>Tr.current&&Tr.current())}catch{Wt=!1}Wt||bs(gt,Ft,dt,bt),window.__millcutPicGl=Wt,setTimeout(()=>{mi.current===mt&&tt.toBlob(Jt=>{if(mi.current!==mt)return;if(!Jt){$t();return}let he=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ke(It=>(It&&URL.revokeObjectURL(It.url),{url:URL.createObjectURL(Jt),blob:Jt,name:`millcut-render-${he}.png`,w:Q,h:J,hash:Ht})),un(!1)},"image/png")},0)}catch{$t()}},20)},20))},Ul=(0,V.useRef)([]);Ul.current=yn;let ta=()=>{Ul.current.forEach(a=>URL.revokeObjectURL(a.url)),Ul.current=[],He([]),Pi(null)},$x=()=>{Ee&&(Ul.current.forEach(a=>{a.url!==Ee.url&&URL.revokeObjectURL(a.url)}),He([Ee]),Pn(!0))},Zx=a=>new Promise((v,d)=>{let D=Pe.current;if(!D){d(new Error("no render"));return}try{let B=a==="open"?qm(e):e,O=ha(B,{...D.opts,openId:null,openFronts:[]}),F=document.createElement("canvas");F.width=D.W,F.height=D.H;let Q=F.getContext("2d");if(!Q){d(new Error("no canvas"));return}let J=bs(Q,O,D.cam,D.dopts)||[],dt=new Set;J.forEach(mt=>{let Ht=mt.tag&&mt.tag.unitId;Ht&&!dt.has(Ht)&&mt.pts.some(([$t,Ft])=>$t>=0&&$t<=D.W&&Ft>=0&&Ft<=D.H)&&dt.add(Ht)});let ht={};(O.appFaces||[]).forEach(mt=>{dt.has(mt.unitId)&&(ht[mt.kind]=(ht[mt.kind]||0)+1)}),F.toBlob(mt=>mt?v({blob:mt,inFrame:[...dt],drawn:ht}):d(new Error("blob")),"image/png")}catch(B){d(B)}}),Fl=async a=>{let v=[];for(let d of a.images)try{v.push(d.dataUri?ng(d.dataUri):await(await fetch(d.url)).blob())}catch{}return v},gp=async a=>{if(!ye||ge)return;ti(""),Se("");let v=jl();if(!v){ti(Qm);return}if(typeof navigator<"u"&&navigator.onLine===!1){ti(jm);return}let d=Pe.current;if(!d||id(ye.hash,e,d.extra)){ti(Zm);return}let D=ze,B=td(D).calls;if(a!==!0){let Q=Km(B);if(Q){Se(Q);return}}on(!0);let O=!!d.opts.lights,F=async(Q,J,dt)=>{let ht=await eg(Q),mt=await tg({job:e,image:ht,key:v,prompt:J,n:dt});return mt.ok&&tc()&&Jm(1),mt};try{let Q=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",J=$t=>/png/.test($t.type)?"png":"jpg",dt=[],ht={mode:D,prompts:[],drawn:[],named:[]},mt=async($t,Ft)=>{let tt=await Zx($t),gt=ed(e,{mode:$t,lights:O,inFrame:tt.inFrame});return ht.prompts.push(gt),ht.drawn.push(tt.drawn),ht.named.push(Ym(e,$t,tt.inFrame).byKind),{cap:tt,prompt:gt,r:await F(tt.blob,gt,Ft)}};if(D==="closed"||D==="open"){let{r:$t}=await mt(D);if(!$t.ok){ti($t.msg);return}dt=(await Fl($t)).map(Ft=>({blob:Ft}))}else{let $t=D==="compare"?1:void 0,[Ft,tt]=await Promise.all([mt("closed",$t),mt("open",$t)]),gt=[Ft.r,tt.r].find(Wt=>!Wt.ok),bt=null;if(D==="compare"){let Wt=await rg(Ft.cap.blob,tt.cap.blob),Jt=ed(e,{mode:"side",lights:O,inFrame:Ft.cap.inFrame,inFrameOpen:tt.cap.inFrame});ht.prompts.push(Jt);let he=await F(Wt,Jt,1);if(he.ok){let It=await Fl(he);It[0]&&(bt=await sg(It[0]))}else if(!gt){ti(he.msg);return}}if(gt&&!bt){ti(gt.msg);return}if(!gt){let Wt=await Fl(Ft.r),Jt=await Fl(tt.r);for(let he=0;he<Math.min(Wt.length,Jt.length);he++)dt.push({blob:await ig(Wt[he],Jt[he]),label:D==="compare"?"Two renders joined":void 0})}bt&&dt.unshift({blob:bt,label:"One render, both halves"}),gt&&ti("Only the one-render picture came back: "+gt.msg)}window.__millcutAiLast=ht;let Ht=dt.map(($t,Ft)=>({url:URL.createObjectURL($t.blob),blob:$t.blob,label:$t.label,name:`millcut-ai-render-${Q}${D==="closed"?"":"-"+D}${dt.length>1?"-"+(Ft+1):""}.${J($t.blob)}`}));if(!Ht.length){ti("Couldn't make the AI picture. Try again.");return}ta(),Pn(!1),He(Ht),Pi(Ht[0])}catch{ti("Couldn't make the AI picture. Try again.")}finally{on(!1)}},Jx=()=>{ta(),Pn(!1),ti(""),Se(""),jo()},Kx=()=>{Pn(!1),ta(),on(!1),ti(""),mi.current++,un(!1),ke(a=>(a&&URL.revokeObjectURL(a.url),null))},Ol=typeof navigator<"u"?navigator:{},Ww=(()=>{if(!Qt||!Ol.canShare||typeof File>"u")return!1;try{return Ol.canShare({files:[new File([Qt.blob],Qt.name,{type:"image/png"})]})}catch{return!1}})(),xp=a=>{a&&zm(a.blob,a.name,"Kitchen design")},yp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],Kh(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[_p,vp]=(0,V.useState)(!1),[_h,Qx]=(0,V.useState)(!0),[vh,jx]=(0,V.useState)(!1),ty=async()=>{if(!ye)return;let a=[..._h?ad(e.finishes):[],...vh?["Coating: "+$h(e.finishes,e.walls.flatMap(v=>v.units||[]))]:[]];try{let v=a.length?await ug(ye.blob,a):ye.blob,d=ye.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:v}],Kh(d,v,v.type||"image/png"),vp(!1)}catch{k("Sorry, this phone couldn't make the supplier picture.")}},Gw=()=>xp(Qt),Vw=()=>yp(Qt),Fi=!!Ee&&!hn,ey=(()=>{let a=Ee||ye;if(Fi)return!1;if(a&&km())return!0;if(!a||!Ol.canShare||typeof File>"u")return!1;try{return Ol.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,V.useEffect)(()=>{if(_t||ve!=="half"){ln&&qe(!1);return}let a=document.getElementById("three-body"),v=()=>{let D=document.getElementById("three-body"),B=!!D&&D.scrollHeight-D.clientHeight-D.scrollTop>24;qe(O=>O===B?O:B)};v();let d=setTimeout(v,300);return a&&a.addEventListener("scroll",v,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",v)}}),(0,V.useEffect)(()=>{if(!ye)return;let a=()=>{let d=document.getElementById("render-overlay"),D=document.getElementById("view3d-wrap");if(!d||!D)return;let B=D.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,F=document.getElementById("tab-bar"),Q=F&&getComputedStyle(F).display!=="none"?F.getBoundingClientRect():null,J=Q&&Q.top>O/2?Math.min(O,Q.top):O,dt=Math.max(0,-B.top),ht=Math.round(Math.min(B.bottom,J)-Math.max(0,B.top));ht>=200&&Math.round(B.height)-ht>1?(d.style.bottom="auto",d.style.top=dt+"px",d.style.height=ht+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let v=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(v),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[ye,Ee]),!Ar||!Cr)return(0,E.jsx)("div",{style:{color:b.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let ny={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},mn=44,[Pr,Bl]=(0,V.useState)(!1),[kl,bp]=(0,V.useState)(!1);(0,V.useEffect)(()=>{bp(!1)},[n,at]);let[bh,iy]=(0,V.useState)(70);(0,V.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),v=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,D=v&&d>v*.5?0:d;Math.abs(D-bh)>1&&iy(D)});let Ve=!_t&&!h&&jt.w>=280,kn={width:52,height:52,borderRadius:26,border:"none",background:X?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:b.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},zl=(a,v,d)=>(0,E.jsx)("button",{type:"button","aria-label":d,style:{...kn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:D=>{D.preventDefault(),Qo(a,!0)},onPointerUp:()=>Qo(a,!1),onPointerLeave:()=>Qo(a,!1),onPointerCancel:()=>Qo(a,!1),children:v}),Xw=e.walls.some(a=>(a.units||[]).length>0),Mp={width:44,height:44,borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Mh=a=>s({lights:!0,lightLevel:bn(Math.round(a),0,100)}),ry=(0,E.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,E.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:Mp,onClick:()=>Mh(Z%10===0?Z-10:Math.floor(Z/10)*10),children:"\u2212"}),(0,E.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:Z,"aria-label":"Light brightness","aria-valuetext":`${Z}%`,onChange:a=>Mh(+a.target.value),style:{width:110,height:44,accentColor:Ln.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:Mp,onClick:()=>Mh(Math.floor(Z/10)*10+10),children:"+"})]}),Sh=typeof window<"u"&&window.innerHeight<700,xs=typeof window<"u"&&window.innerHeight<500,wh=()=>{c&&c(),Ir.current=!0},Th=(0,V.useRef)(null),[Vs,sy]=(0,V.useState)(44),Hl=(0,V.useRef)(null),[Sp,wp]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let a=Hl.current;if(!a){wp(!1);return}let v=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;wp(F=>F===O?F:O)};d();let D=()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)};a.addEventListener("scroll",D,{passive:!0});let B=typeof ResizeObserver<"u"?new ResizeObserver(D):null;if(B){B.observe(a);for(let O of Array.from(a.children))B.observe(O)}return window.addEventListener("resize",D),()=>{cancelAnimationFrame(v),a.removeEventListener("scroll",D),B&&B.disconnect(),window.removeEventListener("resize",D)}}),(0,V.useEffect)(()=>{if(!gn)return;let a=Th.current;if(!a)return;let v=0,d=()=>{let B=Math.round(a.getBoundingClientRect().height);B>0&&sy(O=>Math.abs(O-B)>1?B:O)};d();let D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(v),v=requestAnimationFrame(d)}):null;return D&&D.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(v),D&&D.disconnect(),window.removeEventListener("resize",d)}});let en={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:b.font.family},Tp=e.walls.flatMap((a,v)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:v}))).map((a,v)=>({...a,n:v+1})),Eh=(a,v)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(D=>D.id===a?{...D,...v}:D)}))}),Ep=(a,v)=>s({finishes:{...e.finishes||or,[a]:v}}),[Ah,Ap]=(0,V.useState)(0);(0,V.useEffect)(()=>{if(_t){Ap(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),F=O&&O.parentElement;if(!F)return;let Q=F.getBoundingClientRect().top,J=0;for(let ht of["tab-tip","top-bar"]){let mt=document.getElementById(ht);if(!mt)continue;let Ht=mt.getBoundingClientRect();Ht.height>0&&Ht.bottom>Q&&Ht.top<Q+120&&(J=Math.max(J,Ht.bottom))}let dt=Math.max(0,Math.round(J-Q));Ap(ht=>Math.abs(ht-dt)>1?dt:ht)};a();let v=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,D=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,B=document.getElementById("tab-tip");return D&&B&&D.observe(B),()=>{cancelAnimationFrame(d),clearTimeout(v),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),D&&D.disconnect()}});let ys={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:b.fill.secondary,color:b.text.primary,fontSize:16,fontWeight:600,fontFamily:b.font.family,cursor:"pointer"},Ze=a=>({...ys,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${b.text.accent}`:"2px solid transparent",background:a?b.fill.accentSubtle:b.fill.secondary}),nr={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Rh=_t&&!h&&ft==="orbit",oy=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),gn=Rh&&(jt.h>=480||oy),vi=gn&&jt.w>0&&jt.w<760&&jt.h<480,bi=gn&&(typeof window>"u"||window.innerWidth>=ah),[Xs,Rp]=(0,V.useState)(0),[_s,Yr]=(0,V.useState)(!1),[Cp,ay]=(0,V.useState)(0),Ch=(0,V.useRef)({}),Ih=(0,V.useRef)(null);(0,V.useEffect)(()=>{if(!bi)return;let a=[],v=()=>Ih.current?.(),d=()=>{a.forEach(B=>window.clearTimeout(B)),a=[0,100,300,700,1500].map(B=>window.setTimeout(v,B))};d(),window.addEventListener("resize",d),window.addEventListener("load",d),document.addEventListener("transitionend",v),document.fonts?.addEventListener?.("loadingdone",v);let D=window.setInterval(()=>{document.hidden||v()},500);return()=>{a.forEach(B=>window.clearTimeout(B)),window.clearInterval(D),window.removeEventListener("resize",d),window.removeEventListener("load",d),document.removeEventListener("transitionend",v),document.fonts?.removeEventListener?.("loadingdone",v)}},[bi]),(0,V.useLayoutEffect)(()=>{let a=Th.current,v=Hl.current;if(Ih.current=null,!bi||!a||!v){Xs!==0&&Rp(0),_s&&Yr(!1);return}let d=()=>{let F=a.offsetParent;if(!F)return;let Q=F.getBoundingClientRect(),J=a.getBoundingClientRect();if(!Q.width)return;let dt=Q.left+F.clientLeft+F.clientWidth-10;for(let It of["view3d-full-btn","back-btn"]){let xe=F.querySelector("#"+It);if(!xe)continue;let Ce=xe.getBoundingClientRect();Ce.width>0&&Ce.height>0&&Ce.left>J.left+100&&Ce.top<J.top+44&&Ce.bottom>J.top&&(dt=Math.min(dt,Ce.left-8))}let ht=Math.max(1,Math.floor(dt-J.left)),mt=Array.from(v.querySelectorAll("button"));for(let It of mt){let xe=It.getBoundingClientRect().width;It.id&&xe>0&&(!It.closest("#pin-more-menu")||!Ch.current[It.id])&&(Ch.current[It.id]=xe)}let Ht=It=>Ch.current[It]||0,$t=mt.filter(It=>It.id!=="pin-more-btn"),Ft=It=>It.id==="make-picture-btn"||It.id==="pin-lights",tt=$t.filter(Ft),gt=$t.filter(It=>!Ft(It)),bt=vi?6:8,Wt=(It,xe,Ce=tt)=>{let Je=Ce.reduce((ii,zn)=>ii+Ht(zn.id),0)+Math.max(0,Ce.length-1)*bt,En=It.length+(xe?1:0),Si=vi?6:4;return Je+(En?6:0)+It.reduce((ii,zn)=>ii+Ht(zn.id),0)+(xe?Ht("pin-more-btn")||88:0)+Math.max(0,En-1)*Si},Jt=Wt(gt,!1),he=0;if(Jt>ht+.5)for(he=1;he<=1+Vf.length;he++){let It=ml(he);if(Wt(gt.filter(xe=>!It.includes(xe.id)),!0,tt.filter(xe=>!It.includes(xe.id)))<=ht+.5||he===1+Vf.length)break}v.scrollLeft=0,ay(It=>It===ht?It:ht),Rp(It=>It===he?It:he),he===0&&Yr(It=>It&&!1)};d(),Ih.current=d;let D=0,B=()=>{cancelAnimationFrame(D),D=requestAnimationFrame(d)},O=typeof ResizeObserver<"u"?new ResizeObserver(B):null;if(O){a.offsetParent&&O.observe(a.offsetParent),O.observe(v);for(let Q of Array.from(v.querySelectorAll("button")))O.observe(Q);let F=a.parentElement?.querySelector("#view3d-full-btn");F&&O.observe(F)}return window.addEventListener("resize",B),()=>{cancelAnimationFrame(D),O&&O.disconnect(),window.removeEventListener("resize",B)}}),(0,V.useEffect)(()=>{if(!_s)return;let a=d=>{let D=document.getElementById("pin-more-wrap");D&&!D.contains(d.target)&&Yr(!1)},v=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),Yr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",v,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",v,!0)}},[_s]);let $r=!_t&&!h&&!at&&Ve&&typeof window<"u"&&window.innerHeight>=window.innerWidth;K.current=gn&&!vi?10+Vs+12:0,Sm(gn?vi?56:62:0),vi&&!li&&(On.current=14),(0,V.useEffect)(()=>{let a=Gt.current,v=ei.current;if(!a||!v||a.dist!==v.dist||a.yaw!==v.yaw||a.elev!==v.elev)return;let d=Re.current;if(!d)return;Ks(K.current);let D=no(d,ie.current,Js(d,ie.current,ce.current.w,Vr(ce.current.w,ce.current.h)),ce.current.w,Vr(ce.current.w,ce.current.h));Gt.current=D,ei.current={...D},ni()},[gn,Vs]);let ea=(a,v,d)=>{let D=_t?oi===a:Rn===a||a==="lights"&&Rn==="view";return(0,E.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":v,"data-active":D?"1":"0",style:{display:_t||D?"block":"none",marginTop:!_t&&a==="lights"?12:void 0,borderBottom:_t?`1px solid ${b.border.weak}`:void 0,paddingBottom:_t?4:void 0},children:[_t?(0,E.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","aria-expanded":D,onClick:()=>fn(B=>B===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:b.text.primary,fontSize:15.5,fontWeight:700,fontFamily:b.font.family,textAlign:"left"},children:[(0,E.jsx)("span",{children:v}),(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:b.text.secondary},children:D?"\u25BE":"\u25B8"})]}):a==="lights"?(0,E.jsx)("h3",{style:{fontSize:16,fontWeight:700,margin:"0 0 8px",color:b.text.primary},children:v}):null,!_t||D?(0,E.jsx)("div",{style:_t?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},Ip=(0,E.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:_t?2:0},children:[ea("colours","Colours",(0,E.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[Dm.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:v})=>[a==="floor"?(0,E.jsx)(Bm,{finishes:e.finishes,onPick:d=>Ep(a,d)},a):(0,E.jsx)(lg,{surface:a,label:v,finishes:e.finishes,wrap:!0,onPick:d=>Ep(a,d)},a),a==="fronts"||a==="ends"?(0,E.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:a==="fronts"?"Front coating":"End panel coating"}),(0,E.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:Lm(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||or,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:Pm.map(d=>(0,E.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Boards"}),Um.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":Zh(e)===d,onClick:()=>s({wtBoard:d}),style:Ze(Zh(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Thickness"}),Wp.map(d=>(0,E.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Oh(e)===d,onClick:()=>s({wtT:d}),style:Ze(Oh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,E.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,E.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:Ze((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Tp.length?(0,E.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,E.jsx)("div",{style:{fontSize:15,fontWeight:700},children:"Room doors (walk-in doors)"}),Tp.map(({o:a,wi:v,n:d})=>{let D=nm(a);return(0,E.jsxs)("div",{"data-door":a.id,"data-door-col":D.col,"data-grain":D.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,E.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",la(v),": ",(Hh.find(B=>B.v===D.col)||{label:"Your colour"}).label]}),(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[Kl(Hh,B=>B.label).map(B=>(0,E.jsx)("button",{type:"button","data-leaf-pick":B.v,"aria-pressed":D.col===B.v,"aria-label":B.label+" door",title:B.label,onClick:()=>Eh(a.id,{leafCol:B.v}),style:{width:44,height:44,borderRadius:10,background:B.hex,cursor:"pointer",border:D.col===B.v?"3px solid "+b.text.accent:"1px solid "+b.border.strong,padding:0}},B.v)),(0,E.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,E.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:D.hex,onChange:B=>Eh(a.id,{leafCol:B.target.value}),style:{width:44,height:44,padding:2}})]}),(0,E.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":D.grain,onClick:()=>Eh(a.id,{grain:D.grain?void 0:!0}),style:Ze(D.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),ea("view","View",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,E.jsx)(Jh,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:ft,onChange:a=>Yx(a)}),(0,E.jsx)(to,{label:"Reset view",onClick:Rl}),(0,E.jsx)(eo,{label:"Show inside",value:Mt,onChange:Rt}),li?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(to,{label:"Open wardrobe",onClick:Hs}),(0,E.jsx)(to,{label:"Close wardrobe",onClick:Sl}),(0,E.jsx)(eo,{id:"ward-elev-toggle",label:"Inside elevation",value:yi,onChange:ps})]}):null,(0,E.jsx)(eo,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:xt,onChange:Dt,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,E.jsx)(eo,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,E.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,E.jsx)("span",{style:{fontSize:14,fontWeight:600,color:b.text.primary},children:"Base"}),(0,E.jsx)(Jh,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:it?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,E.jsx)("span",{style:{fontSize:13,color:b.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),it?(0,E.jsx)(to,{label:"Look under",onClick:Bx}):null,(0,E.jsxs)("div",{id:"shadow-ctl",role:"group","aria-label":"Shadows",style:{display:"inline-flex",alignItems:"center",gap:6,flexWrap:"wrap"},children:[(0,E.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,E.jsx)("circle",{cx:"12",cy:"9",r:"5",fill:"none",stroke:b.text.primary,strokeWidth:"1.6"}),(0,E.jsx)("ellipse",{cx:"12",cy:"19",rx:"7",ry:"2",fill:b.text.secondary,opacity:".5"})]}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,color:b.text.primary},children:"Shadows"}),(0,E.jsx)("button",{type:"button",id:"shadows-off","aria-pressed":Ot===0,onClick:()=>st(0),style:Ze(Ot===0),children:"Off"}),(0,E.jsx)("button",{type:"button",id:"shadows-soft","aria-pressed":Ot===Zs,onClick:()=>st(Zs),style:Ze(Ot===Zs),children:"Soft"}),(0,E.jsx)("input",{id:"shadow-slider",type:"range",min:0,max:100,step:5,value:Ot,"aria-label":"Shadow strength","aria-valuetext":Ot+"%",onChange:a=>st(+a.target.value),style:{width:110,height:44,accentColor:Ln.copperBtn,touchAction:"pan-y",margin:0}}),(0,E.jsxs)("span",{id:"shadow-pct",style:{fontSize:14,color:b.text.secondary,minWidth:36},children:[Ot,"%"]})]}),x?(0,E.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":ot,title:"Wireframe: show edges only",onClick:()=>Et(!ot),style:Ze(ot),children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:b.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,_]})),ea("people","People",(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,E.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,E.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,E.jsx)(eo,{label:"People for scale",value:zt.on,onChange:a=>Pt(a)})}),(0,E.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:b.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,E.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:Xl.map(a=>{let v=zt.figs.filter(d=>d.type===a.type).length;return(0,E.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":v,"aria-label":"Add a "+a.label.toLowerCase()+" ("+v+" now)",disabled:zt.figs.length>=Wh,style:{...ys,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Re.current,D=d?Yl(d,zt.figs,e.ceiling):{x:0,y:0},B={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(D.x),y:Math.round(D.y),h:a.h};Xt({on:!0,figs:[...zt.figs,B]})},children:["+ ",a.label,v?(0,E.jsxs)("span",{style:{fontWeight:700,color:b.text.accent},children:[" \xB7 ",v]}):null]},a.type)})}),zt.figs.length?(0,E.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:zt.figs.map(a=>(0,E.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,E.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:ql(a,zt.figs)}),(0,E.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":ql(a,zt.figs)+" height in mm",defaultValue:String(a.h),onFocus:v=>v.target.select(),onBlur:v=>{let d=Math.round(Number(v.target.value));isFinite(d)&&d>=sm&&d<=om?Xt({...zt,figs:zt.figs.map(D=>D.id===a.id?{...D,h:d}:D)}):v.target.value=String(a.h)},onKeyDown:v=>{v.key==="Enter"&&v.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,E.jsx)("span",{style:{fontSize:13,color:b.text.secondary},children:"mm"}),(0,E.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+ql(a,zt.figs),style:ys,onClick:()=>{let v=zt.figs.filter(d=>d.id!==a.id);Xt({...zt,figs:v,on:v.length?zt.on:!1})},children:"Delete"})]},a.id))}):null,(0,E.jsxs)("details",{id:"people-src",children:[(0,E.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:b.text.secondary},children:"Where the starting sizes come from"}),(0,E.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:b.text.secondary},children:Xl.map(a=>(0,E.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),ea("lights","Lights",(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[Rh?null:(0,E.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":$,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:Ze($),children:[(0,E.jsx)(Wf,{on:$,color:b.text.primary})," ",$?`Under-cabinet lights: On \xB7 ${Z}%`:"Under-cabinet lights: Off"]}),ry,(0,E.jsxs)("div",{style:{width:"100%"},children:[(0,E.jsx)(Ql,{id:"lp-main",label:"Room lights",on:$,onChange:()=>ee.current("main")}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)(Wm,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:Zp(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,E.jsx)("div",{style:{height:8}}),(0,E.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+b.border.default,background:"transparent",color:b.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),ea("picture","Picture",(0,E.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Rh?(0,E.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,E.jsx)(to,{id:"make-picture-btn",label:wn?"Making picture\u2026":"Make picture",variant:"primary",disabled:wn,onClick:jo}),(0,E.jsxs)("div",{style:{fontSize:14,color:b.text.secondary},children:["Draws this view as a finished picture you can save or share",x?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),ly=(0,E.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":S,"aria-controls":"three-ctl",onClick:()=>q(!S),style:{...Ze(S),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,E.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,E.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:b.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),S?"Hide controls":"Controls"]}),cy=()=>wr.current,Pp=()=>{let a=Gt.current,v=Re.current;if(!a||!v)return;let d=cy(),D=d&&d.clientWidth||800,B=d&&d.clientHeight||600;for(let O=0;O<10;O++){if(!bm(v,sr(a,D,B).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(Hf,Math.max(a.elev,.3))}},uy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){Mn.current=null;return}let v=performance.now();Mn.current={y:a.clientY,h:vl,cur:vl,vy:0,lastY:a.clientY,lastT:v,moved:!1,from:ve}},hy=a=>{let v=Mn.current;if(!v)return;let d=a.clientY-v.y;if(!v.moved){if(Math.abs(d)<8)return;v.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let D=performance.now();v.vy=(a.clientY-v.lastY)/Math.max(1,D-v.lastT),v.lastY=a.clientY,v.lastT=D,v.cur=bn(v.h-d,Vo,lh),oe(v.cur)},Lp=(a,v)=>{let d=Mn.current;if(Mn.current=null,!d||!d.moved)return;Le.current=!0,setTimeout(()=>{Le.current=!1},0);let D;!v&&d.vy>.5?D="peek":!v&&d.vy<-.5?D=d.from==="peek"?"half":"full":D=[["peek",Vo],["half",qf],["full",lh]].reduce((O,F)=>Math.abs(F[1]-d.cur)<Math.abs(O[1]-d.cur)?F:O)[0],pe(D),oe(null)},dy=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Wl=a=>a==="lights"||a==="picture",na=Ye&&(ve!=="peek"||!!g),qs=!_t&&!h?(0,E.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":S||na?"1":"0","data-snap":ve,"data-phone-sheet":na?"1":"0",style:Ye&&(na||!ai)?{position:"fixed",inset:0,display:na?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:b.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:b.font.family,color:b.text.primary}:ai?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Xo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:b.bg.base,borderRadius:16,border:"1px solid "+b.border.default,overscrollBehavior:"contain",fontFamily:b.font.family,color:b.text.primary}:{position:"absolute",left:0,right:0,bottom:Kf,height:Kt!==null?Kt:vl,display:Xo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:b.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:Kt===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:b.font.family,color:b.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",onPointerDown:uy,onPointerMove:hy,onPointerUp:a=>Lp(a),onPointerCancel:a=>Lp(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,E.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":S,"aria-controls":"three-body","aria-label":S?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Le.current||pe(ve==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,E.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:b.border.strong}})}),(0,E.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:jt.w<353||Ye?"wrap":void 0},children:[dy.map(([a,v])=>(0,E.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Wl(a),"aria-hidden":Wl(a)?"true":void 0,tabIndex:Wl(a)?-1:void 0,"aria-pressed":ve!=="peek"&&Rn===a,onClick:()=>{Le.current||(We(a),ve==="peek"&&pe("half"))},style:{...Ze(ve!=="peek"&&Rn===a),...Wl(a)?{display:"none"}:{},flex:jt.w<353||Ye?"1 1 22%":"1 1 0",minWidth:Ye?64:jt.w<353?44:0,minHeight:44,justifyContent:"center",padding:Ye?"0 8px":"0 2px",fontSize:jt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+b.border.default},children:v},a)),(0,E.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Le.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...Ze(!1),flex:jt.w<353||Ye?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:jt.w<420?13:15,border:"1px solid "+b.border.default},children:"+ Add"}),ve!=="peek"||Ye?(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Le.current||pe("peek")},style:{...Ze(!1),flex:Ye?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Ye?56:44,justifyContent:"center",padding:0,fontSize:Ye?18:20,fontWeight:700},children:Ye?"Done":"\xD7"}):null]})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:ve==="half"&&ln&&Kt===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:ve==="peek"&&Kt===null&&!ai?"none":"block"},children:Ip}),ve==="half"&&ln&&Kt===null?(0,E.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+b.border.default,background:b.bg.base},children:(0,E.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Le.current||pe("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontFamily:b.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,ia=Math.max(Os,Math.floor((At.w||1200)*.5)),Zr=bn($n,Os,ia),Ys=a=>{let v=Math.round(bn(a,Os,ia));Zn(v),je("millcut-3d-panel-w",String(v))},fy=a=>{let v=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),Ys(Zr+v)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),Ys(Zr-v)):a.key==="Home"?(a.preventDefault(),Ys(Os)):a.key==="End"?(a.preventDefault(),Ys(ia)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),q(!1))},py=_t&&!h?(0,E.jsxs)(E.Fragment,{children:[Cn?(0,E.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Os,"aria-valuemax":ia,"aria-valuenow":Math.round(Zr),onKeyDown:fy,onPointerDown:a=>{Ne.current={x:a.clientX,w:Zr,cur:Zr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let v=Ne.current;v&&(v.cur=bn(v.w-(a.clientX-v.x),Os,ia),Zn(v.cur))},onPointerUp:()=>{let a=Ne.current;Ne.current=null,a&&Ys(a.cur)},onPointerCancel:()=>{let a=Ne.current;Ne.current=null,a&&Ys(a.cur)},onDoubleClick:()=>q(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,E.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:b.border.strong}})]}):(0,E.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>q(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:16,fontWeight:700,fontFamily:b.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,E.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Cn?"1":"0","data-width":Math.round(Zr),style:{display:Cn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Zr)}px`,width:Math.round(Zr),minWidth:0,boxSizing:"border-box",background:b.bg.base,border:`1px solid ${b.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:b.font.family,color:b.text.primary},children:[(0,E.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${b.border.default}`},children:[(0,E.jsx)("span",{style:{fontSize:16,fontWeight:700,order:1},children:"Controls"}),(0,E.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,v])=>(0,E.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!ne.current.on&&Pt(!0),fn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...ys,minHeight:44,padding:"0 8px",fontSize:14},children:v},a))}),(0,E.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>q(!1),style:{...ys,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,E.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Ip})]})]}):null,Mi=Ci&&n&&Cr?Cr.units.get(n):null,my=a=>{ks(!0),window.setTimeout(()=>{let v=document.getElementById("unit-panel-3d");if(!v)return;let d=[...v.querySelectorAll("label")].find(Q=>a.test((Q.textContent||"").trim())&&Q.querySelector("input, select, button")),D=d?d.querySelector("input, select, button"):null,B=D||[...v.querySelectorAll("div, span")].find(Q=>Q.children.length===0&&a.test((Q.textContent||"").trim()));if(!B)return;if(B.scrollIntoView({block:"center",behavior:"smooth"}),D)try{D.focus({preventScroll:!0}),D.select&&D.select()}catch{}let O=D&&D.closest("label")||B,F=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+b.text.accent,window.setTimeout(()=>{O.style.boxShadow=F},1200)},60)},$s=(a,v,d,D)=>(0,E.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>my(D),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontFamily:b.font.family,cursor:"pointer",textAlign:"left"},children:[(0,E.jsx)("span",{style:{fontSize:12,color:b.text.secondary,lineHeight:"14px"},children:v}),(0,E.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),gy=Ci?(0,E.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":Wr?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+bn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:bn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:b.bg.base,border:"1px solid "+b.border.default,borderRadius:14,overflow:"hidden",fontFamily:b.font.family,color:b.text.primary,animation:"side-in .18s ease-out"},children:[(0,E.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+b.border.default},children:[(0,E.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",fontSize:16,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:Mi?"Unit "+ma(e,Mi.u.id)+" \xB7 "+Jl(Mi.u):"Unit"}),(0,E.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":Wr,onClick:()=>ks(!Wr),style:{...ys,fontSize:14},children:Wr?"Fewer options":"All options"}),(0,E.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>Al(),style:{...ys,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),Mi?(()=>{let a=Ss(Mi.u,e.ceiling),v=(Mi.u.fittings||[]).length+Cm(Mi.u,e.ceiling);return(0,E.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+b.border.default},children:[$s("width","Width",Math.round(Mi.u.width)+" mm",/^Width/),$s("height","Height",Math.round(a.height)+" mm",/^Height/),$s("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),Bh(Mi.u.kind)&&!kh(Mi.u)?null:(0,E.jsxs)(E.Fragment,{children:[$s("style","Door style",Xp(Gp(e,Mi.u)),/Door style|Doors and drawers/),$s("handle","Handle",qp(Vp(e,Mi.u)),/Handle|Doors and drawers/)]}),$s("extras","Extras",v?v+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,E.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,ra=!!(N&&n&&!nt&&ft==="orbit"&&N.ok(n)),sa=_t&&!h&&ft==="orbit",Ph=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,Lh={width:Ph,height:Ph,minWidth:Ph,opacity:.9},Dp=(0,E.jsxs)("div",{id:"zoom-extra-3d","data-cover":Ah,style:$r?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+Ah,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,E.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":$?"Turn lights off":"Turn lights on",title:$?"Turn lights off":"Turn lights on","aria-pressed":$,onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...kn,width:"auto",minWidth:mn,height:mn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:$?b.fill.primary:b.bg.base,color:$?b.text.onPrimary:b.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,E.jsx)("span",{children:$?"Turn lights off":"Turn lights on"})]}),(0,E.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:wn,onClick:jo,style:{...kn,width:"auto",minWidth:mn,height:mn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[wn?"\u2026":"\u{1F4F7}",(0,E.jsx)("span",{children:"Picture"})]})]}),Np=(0,E.jsxs)("div",{id:"zoom-stack-3d","data-slim":Ve?"1":"0","data-edge":sa?"1":void 0,style:$r?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:sa?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Ve?6:10,bottom:(Ve?6:10)+(sn?gi+(at?0:Sr):In&&!Qi&&!Tn?(Kn?Kn+14:66)+Jn:Jn),display:"flex",flexDirection:Ve&&!h?"column":h||Ve||!_t?"row":"column",flexWrap:Ve&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Ve&&!h?Math.max(96,jt.h-58-((Ve?6:10)+(sn?gi+(at?0:Sr):In&&!Qi&&!Tn?(Kn?Kn+14:66)+Jn:Jn))):void 0,gap:Ve||!_t?3:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:sa?{...kn,...Lh,fontSize:19}:Ve?{...kn,width:mn,height:mn,fontSize:mn<44?16:19,opacity:.9}:kn,onClick:()=>{let a=Gt.current;a&&_i({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,E.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:sa?{...kn,...Lh,fontSize:19}:Ve?{...kn,width:mn,height:mn,fontSize:mn<44?16:19,opacity:.9}:kn,onClick:()=>{let a=Gt.current;a&&_i({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,E.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:sa?{...kn,...Lh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Ve?{...kn,width:mn,height:mn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...kn,fontSize:13,fontWeight:700},onClick:Rl,children:"Reset"}),!_t&&!h&&(n||G)?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":$?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":$,onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...kn,width:mn,height:mn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:$?b.fill.primary:b.bg.base,color:$?b.text.onPrimary:b.text.primary},children:"\u{1F4A1}"}),(0,E.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:wn,onClick:jo,style:{...kn,width:mn,height:mn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:wn?"\u2026":"\u{1F4F7}"})]}):null]}),Up=ft==="orbit"&&!h&&!(G&&!_t)?(0,E.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:$r?{display:sn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:gn?{position:"absolute",left:10,bottom:10+(In&&!Tn?Kn?Kn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Ve?{position:"absolute",left:6,bottom:6+(sn?gi+(at?0:Sr):In&&!Qi&&!Tn?(Kn?Kn+14:66)+Jn:Jn),display:sn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(sn?gi+(at?0:Sr):In&&!Qi&&!Tn?(Kn?Kn+14:66)+Jn:Jn)+56,display:sn&&jt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",vi?(0,E.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Pr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Bl(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Pr?b.fill.primary:b.bg.base,color:Pr?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:["Views ",Pr?"\u25B4":"\u25BE"]}):null,Ve&&!h?(0,E.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Pr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Bl(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Pr?b.fill.primary:b.bg.base,color:Pr?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer",order:2},children:["Views ",Pr?"\u25B4":"\u25BE"]}):null,!Ve&&!vi||h||Pr?(0,E.jsxs)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,v])=>(0,E.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":Gr===a,onClick:d=>{Ox(a),Bl(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${v.toLowerCase()}`,style:{minWidth:mn,height:mn,padding:Ve?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ve?.95:1,background:Gr===a?b.fill.primary:b.bg.base,color:Gr===a?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:v},a)),(0,E.jsx)("button",{type:"button",id:"view-showroom","aria-pressed":Gr==="showroom",onClick:a=>{Fx(),Bl(!1);try{a.currentTarget.blur()}catch{}},"aria-label":"Showroom view at eye level from inside the room",style:{minWidth:mn,height:mn,padding:Ve?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ve?.95:1,background:Gr==="showroom"?b.fill.primary:b.bg.base,color:Gr==="showroom"?b.text.onPrimary:b.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:"Showroom"})]}):null]}):null,Fp=li&&!h&&(!gn||at),Dh=at&&!h,oa=Dh&&Tn,Op=(0,E.jsxs)("div",{id:"unit-pop",ref:Qf,"data-docked":Tn?"1":void 0,"data-collapsed":oa&&!kl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,bh+16),bottom:10+Jn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:b.bg.base,border:`1px solid ${b.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:b.font.family,...Tn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:oa?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:Qi?{left:"auto",right:Math.max(56,bh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[oa?(0,E.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,E.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:b.fill.secondary,fontSize:13.5,fontWeight:600,color:b.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:cn||"Selected unit"}),(0,E.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":kl,onClick:()=>bp(a=>!a),style:{...en,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:kl?"Hide \u25BE":"Options \u25B4"}),(0,E.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>Al(),children:"\xD7"})]}):Tn&&(cn||ra)?(0,E.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[cn?(0,E.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:b.fill.secondary,fontSize:14,fontWeight:600,color:b.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:cn}):null,ra?(0,E.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:b.fill.primary,color:b.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,E.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!oa||kl?(0,E.jsxs)(E.Fragment,{children:[!_t||jt.h<500?(0,E.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>up(),style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",li?"room":"kitchen"]}):null,f&&n?(0,E.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&ip(n)&&rp(n),f(n)},style:{...en,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,li&&!Fp?(0,E.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Hs,children:"Open wardrobe"}):null,li&&!Fp?(0,E.jsx)("button",{type:"button",id:"change-inside-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Ml,children:"Change the inside"}):null,Dh?null:(0,E.jsx)("button",{type:"button",id:"open-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:wh,children:"Open all"}),Dh?null:(0,E.jsx)("button",{type:"button",id:"close-all-btn",style:{...en,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,E.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...en,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Ji(!1),m&&m()},children:"Edit"}),oa?null:(0,E.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...en,position:Qi||Tn?Tn?"absolute":"static":"absolute",top:4,right:4,width:Qi?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>Al(),children:"\xD7"}),w?(0,E.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:w}):null]}):null]}),xy=(0,E.jsxs)("div",{ref:qo,id:at?"view3d-wrap-full":"view3d-wrap","data-port-h":ai?Go:void 0,style:ai?{position:"relative",flex:"0 0 auto",height:Go,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:at?"60%":0,width:"100%",overflow:"hidden"},children:[(0,E.jsx)("canvas",{ref:uh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:at?0:12,pointerEvents:"none"}}),(0,E.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:wr,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:at?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:zx,onPointerMove:Hx,onPointerUp:mp,onPointerCancel:mp,onKeyDown:a=>Nl(a,!0),onKeyUp:a=>Nl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,E.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),G?(()=>{let a=e.walls.flatMap(ht=>ht.units||[]).find(ht=>ht.id===G.id);if(!a)return null;let v=Bh(a.kind)&&!kh(a),d=Math.max(160,Math.min(280,jt.w-16)),D=Math.max(8,Math.min(jt.w-d-8,G.x+8)),B=Math.max(120,jt.h-16),O=Math.max(8,Math.min(jt.h-8-Math.min(B,v?220:400),G.y+8)),F=Math.max(100,jt.h-O-8),Q=(ht,mt)=>{let Ht=0,$t=[];z(tt=>{let gt=$p(tt,G.id,ht,mt);return Ht=gt.n,$t=gt.kept,gt.job});let Ft=()=>$t.length?" Kept its own "+(ht==="handle"?"handle":"style")+": "+$t.map(tt=>"unit "+ma(e,tt)).join(", ")+".":"";setTimeout(()=>wt({...G,done:(ht==="handle"?"Handles":ht==="height"?"Handle height":"Door style")+" copied to "+(mt==="all"?"every unit":mt+" units")+" ("+Ht+")."+Ft()+" Undo puts it back."}),0)},J={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:14,cursor:"pointer"},dt=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,E.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:ht=>ht.stopPropagation(),"data-app":v?"1":void 0,style:{position:"absolute",left:D,top:O,width:d,maxHeight:F,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:b.bg.base,border:"1px solid "+b.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,E.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",ma(e,a.id)," \xB7 ",Jl(a)]}),(0,E.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>wt(null),style:{...J,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),R?R(a.id):null,G.done&&G.done!=="remove?"?(0,E.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:b.text.secondary},children:G.done}):null,v?(0,E.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,E.jsx)("div",{style:{fontSize:14,color:b.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{wt(null);let ht=e.walls.findIndex(mt=>(mt.units||[]).some(Ht=>Ht.id===a.id));r(ht,a.id)},style:J,children:"Colour, type or size\u2026"}),(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(G.done!=="remove?"){wt({...G,done:"remove?"});return}let ht=a.id;wt(null),z(mt=>({...mt,walls:mt.walls.map(Ht=>({...Ht,units:(Ht.units||[]).filter($t=>$t.id!==ht)}))}))},style:{...J,color:b.text.danger||b.text.primary},children:G.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(v?[]:["handle","height","door"]).map(ht=>(0,E.jsxs)("div",{children:[(0,E.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:ht==="handle"?"Use this handle on":ht==="height"?"Use this handle height on":"Use this door style on"}),(0,E.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:dt.map(([mt,Ht])=>(0,E.jsx)("button",{type:"button",role:"menuitem","data-what":ht,"data-group":mt,onClick:()=>Q(ht,mt),style:J,children:Ht},mt))})]},ht)),v?null:(0,E.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{wt(null);let ht=e.walls.findIndex(mt=>(mt.units||[]).some(Ht=>Ht.id===a.id));r(ht,a.id)},style:J,children:"Change just this unit\u2026"})]})})():null,!at&&!h?(0,E.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Vt(!0),style:{position:"absolute",top:_t?8:10+Ah,right:Ye?92:10,minWidth:44,height:Ye?36:44,padding:_t?"0 12px":Ye?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,E.jsx)(Gm,{color:b.text.primary}),(0,E.jsx)("span",{style:Ye?{fontSize:12}:void 0,children:"Full view"})]}):null,cn&&!Jf&&!Tn?(0,E.jsx)("div",{id:"focus-label",style:{position:"absolute",left:ds&&Ve&&!h?116:10,top:gn?10+Vs+8:_t&&!h&&ft==="orbit"||Ve&&!h?62:10,right:gn&&ra?"auto":ds&&!(Ve&&!h)?at?122:176:at?10:58,maxWidth:gn&&ra?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:b.font.family,background:X?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:b.text.primary,pointerEvents:"none"},children:cn}):null,ds?(0,E.jsx)("button",{type:"button",id:"back-btn",onClick:up,style:{...kn,position:"absolute",...Ve&&!h?{left:10}:{right:at?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ai?null:qs,wn&&!ye?(0,E.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:b.fill.primary,color:b.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:b.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,ye?(0,E.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:at?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,E.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,E.jsx)("img",{id:"render-img",src:(Ee||ye).url,"data-ai":Ee?"1":void 0,alt:Ee?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":ye.w,"data-h":ye.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),ge?(0,E.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:b.fill.primary,color:b.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,E.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:b.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Fi&&yn.length>1?(0,E.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:yn.map((a,v)=>(0,E.jsx)("button",{type:"button",id:`ai-pick-${v+1}`,role:"radio","aria-checked":!!Ee&&Ee.url===a.url,"aria-label":`Picture ${v+1} of ${yn.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>Pi(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Ee&&Ee.url===a.url?`3px solid ${Ln.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,E.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Fi?(0,E.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Ee&&Ee.label?(0,E.jsxs)("b",{id:"ai-pick-label",children:[Ee.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",yn.length>1?` Pick the best of the ${yn.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,x&&!Fi&&!ge&&Sh?(0,E.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,E.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,E.jsx)("select",{id:"ai-mode-select",value:ze,onChange:a=>{qt(a.target.value),Se("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:jh.map(a=>(0,E.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,E.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[ze==="side"?"about 50p":ze==="compare"?"about 20p":"about 25p",tc()?" \xB7 "+sd()+"/"+rd+" used":""]})]}):null,x&&!Fi&&!ge&&!Sh?(0,E.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,E.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),jh.map(a=>(0,E.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":ze===a.id,onClick:()=>{qt(a.id),Se("")},style:{...en,minHeight:xs?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:ze===a.id?`3px solid ${Ln.copperBtn}`:"1px solid #9a948c",background:ze===a.id?"#fff":"#3a3836",color:ze===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,E.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,x&&!Fi&&!ge&&!Sh?(0,E.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[ze==="closed"||ze==="open"?(0,E.jsxs)(E.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",Xm]}):ze==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",ze==="open"?" "+td("open").note:"",tc()?` Test renders used: ${sd()} of ${rd}.`:""]}):null,Sn?(0,E.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsx)("span",{style:{flex:"1 1 220px"},children:Sn}),(0,E.jsx)("button",{type:"button",id:"ai-cap-go",style:{...en,minHeight:44,border:"none",background:Ln.copperBtn,color:"#fff",fontWeight:700},onClick:()=>gp(!0),children:"Carry on"}),(0,E.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...en,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Se(""),children:"Cancel"})]}):null,ye&&Pe.current&&id(ye.hash,e,Pe.current.extra)&&!ge?(0,E.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,E.jsxs)("span",{style:{flex:"1 1 220px"},children:[Ee?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,E.jsx)("button",{type:"button",id:"ai-rerender",style:{...en,minHeight:44,border:"none",background:Ln.copperBtn,color:"#fff",fontWeight:700},onClick:Jx,children:"Re-render"})]}):null,Wo?(0,E.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:Wo}):null,(0,E.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Fi?null:(0,E.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...en,flex:"1 1 100%",minHeight:xs?56:60,fontSize:20,fontWeight:800,border:"none",background:Ln.copperBtn,color:"#fff"},onClick:()=>yp(Ee||ye),children:["\u2B07 ",Qh(Ee?"Save picture":"Download picture","Save / share picture")]}),Fi?(0,E.jsx)("button",{type:"button",id:"ai-keep",style:{...en,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,border:"none",background:Ln.copperBtn,color:"#fff"},onClick:$x,children:"\u2713 Keep this picture"}):null,Fi?(0,E.jsx)("button",{type:"button",id:"ai-discard",style:{...en,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{ta(),Pn(!1),ti("")},children:yn.length>1?"Discard all":"Discard"}):null,x?(0,E.jsx)("button",{type:"button",id:"ai-render-btn",disabled:ge,style:{...en,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,...Ee?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:Ln.copperBtn,color:"#fff"}},onClick:()=>gp(!1),children:Ee?"Try again":jl()?"Photo render":"Photo render (needs your own key)"}):null,x&&!Ee&&!ge&&!jl()?(0,E.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Ee&&!Fi?(0,E.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{ta(),Pn(!1),ti("")},children:"Plain render"}):null,ey?(0,E.jsx)("button",{type:"button",id:"render-share",style:{...en,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>xp(Ee||ye),children:"Share"}):null,x&&!Fi&&!Ee?(0,E.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":_p,"aria-describedby":"export-supplier-why",style:{...en,flex:"1 1 auto",minHeight:xs?44:52,border:"2px solid "+Ln.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>vp(a=>!a),children:["Export for supplier",(0,E.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,x&&_p&&!Ee?(0,E.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,E.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,E.jsx)(Ql,{id:"sup-brand-switch",label:"Show worktop brand",on:_h,onChange:Qx,hint:_h?ad(e.finishes)[0]:void 0}),(0,E.jsx)(Ql,{id:"sup-coat-switch",label:"Show door coating",on:vh,onChange:jx,hint:vh?$h(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,E.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,E.jsx)("input",{id:"sup-brand",defaultValue:ec(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||or,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,E.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,E.jsx)("input",{id:"sup-range",defaultValue:ec(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||or,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,E.jsxs)("button",{type:"button",id:"sup-export-go",style:{...en,minHeight:52,fontWeight:700,border:"none",background:Ln.copperBtn,color:"#fff"},onClick:ty,children:["\u2B07 ",Qh("Download supplier picture","Save / share supplier picture")]})]}):null,(0,E.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...en,flex:"1 1 auto",minHeight:xs?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:Kx,children:[(0,E.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,ra&&!Tn?(0,E.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:gn?10+Vs+8:_t&&!h&&ft==="orbit"&&cn?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:b.fill.primary,color:b.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:b.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,E.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,E.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,nt?(0,E.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:gn?10+Vs+8+(cn?48:0):_t&&!h&&ft==="orbit"&&cn?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:nt.includes("\u26A0")?"#c0392b":b.fill.primary,color:b.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:b.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:nt}):null,In?Tn?Yf?(0,Gf.createPortal)(Op,Yf):null:Op:null,sn?(0,E.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":jt.h<320?"1":"0","data-size":Ye?"full":Ri?"big":"peek",style:Ye?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:b.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:b.font.family,color:b.text.primary}:{position:"absolute",left:0,right:0,bottom:at?0:Sr,height:gi,display:"flex",flexDirection:"column",zIndex:6,background:b.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:b.font.family,color:b.text.primary},children:[(0,E.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,E.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,E.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Ri?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Bs.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let v=Bs.current;if(Bs.current=null,v===null)return;let d=a.clientY-v;d<-20?Ji(!0):d>20?Ji(!1):Ji(!Ri)},children:(0,E.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:b.border.strong}})}),(0,E.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Ri,onClick:()=>{if(Ye){p&&p();return}Ji(!Ri)},style:{flex:"0 0 auto",minHeight:Ye?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,fontFamily:b.font.family,cursor:"pointer"},children:Ye?"Done":Ri?"Smaller":"Expand"})]}),(0,E.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,E.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:at?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,E.jsx)("div",{id:"unit-panel-3d",children:g})})]}):null,_t&&!h&&ft==="orbit"?(0,E.jsxs)(E.Fragment,{children:[gn?(0,E.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,bi?(0,E.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,vi?(0,E.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,E.jsxs)("div",{id:"pin-top-3d",ref:Th,"data-compact":vi?"1":void 0,style:gn?{position:"absolute",left:10,top:10,...vi?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:bi?Cp?Cp+"px":"calc(100% - 132px)":ds?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-actions-3d",ref:Hl,className:"pin-scroll-3d",style:bi?{display:"flex",flexWrap:"nowrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:gn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Sp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,E.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:gn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,E.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:wn,onClick:jo,style:{...Ze(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:wn?"Making picture\u2026":"Make picture"}),bi&&ml(Xs).includes("pin-lights")?null:(0,E.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":$,onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ze($),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,E.jsx)(Wf,{on:$,color:b.text.primary})," ",$?"Turn lights off":"Turn lights on"]})]}),gn?(()=>{let a=[li?(0,E.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":sp(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:Hs,style:{...Ze(!1),...nr},children:"Open wardrobe"}):null,li?(0,E.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:Ml,style:{...Ze(!1),...nr},children:"Change the inside"}):null,(0,E.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:wh,style:{...Ze(!1),...nr},children:"Open doors"}),li?(0,E.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":yi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ps(!yi),style:{...Ze(yi),...nr},children:"Inside elevation"}):null,(0,E.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...Ze(!1),...nr,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,E.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...Ze(!!i),...nr},children:"Sizes"}):null,(0,E.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":Mt,title:"Show inside",onClick:()=>Rt(!Mt),style:{...Ze(Mt),...nr},children:"Units"}),(0,E.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":zt.on,title:"People for scale",onClick:()=>Pt(!zt.on),style:{...Ze(zt.on),...nr},children:"People"}),(0,E.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Rl,style:{...Ze(!1),...nr},children:"Reset view"})].filter(Boolean),v=bi&&Xs>0,d=J=>v&&ml(Xs).includes(J.props.id),D=a.filter(d).length+(bi&&ml(Xs).includes("pin-lights")?1:0),B=Math.max(160,(jt.h||600)-Vs-90),O=vi?38:44,F=Math.max(1,Math.floor((B-14+4)/(O+4))),Q=D>F?Math.min(3,Math.ceil(D/F)):1;return(0,E.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:"nowrap",flex:"0 0 auto",maxWidth:bi?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter(J=>!d(J)),v?(0,E.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:J=>{let dt=J.relatedTarget;dt&&!J.currentTarget.contains(dt)&&Yr(!1)},children:[(0,E.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":_s,"aria-controls":"pin-more-menu",onClick:()=>Yr(J=>!J),onKeyDown:J=>{J.key==="ArrowDown"&&(J.preventDefault(),Yr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...Ze(_s),...nr},children:"More \u25BE"}),(0,E.jsxs)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!_s,onClick:J=>{let dt=J.target.closest("button");dt&&!dt.disabled&&(Yr(!1),requestAnimationFrame(()=>{let ht=document.activeElement;(!ht||ht===document.body||ht===dt)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:_s?Q>1?"grid":"flex":"none",position:"absolute",right:0,...Q>1?{left:0,right:"auto",gridTemplateColumns:"repeat("+Q+", minmax(0, 1fr))"}:{},top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:Q>1?Math.min(Q*180+14,(jt.w||518)-20):210,maxWidth:Q>1?"none":"100%",maxHeight:B,overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:[bi&&ml(Xs).includes("pin-lights")?(0,E.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":$,onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Ze($),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,E.jsx)(Wf,{on:$,color:b.text.primary})," ",$?"Turn lights off":"Turn lights on"]}):null,a.filter(d)]})]}):null]})})():null]}),gn&&!bi&&Sp?(0,E.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=Hl.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:vi?38:44,width:34,borderRadius:22,border:`1px solid ${b.border.default}`,background:b.bg.base,color:b.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,$r?null:Up,ft==="orbit"?(0,E.jsxs)(E.Fragment,{children:[$r?null:Np,!_t&&!h&&!$r&&W&&!n&&!G&&!(jt.w>0&&jt.w<300)?(0,E.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Ve?84:10,bottom:(Ve?6:10)+(sn?gi+(at?0:Sr):In&&!Qi&&!Tn?(Kn?Kn+14:66)+Jn:Jn),zIndex:5},children:W}):null,!$r&&!_t&&!h&&!n&&!G&&!S?Dp:null]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Gs==="small"?"Map. Tap to enlarge":Gs==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:Nx,style:Gs==="off"?{...kn,position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:Gs==="small"?Math.min(100,jt.w*.28):150,height:Gs==="small"?Math.min(80,jt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Gs==="off"?"\u{1F5FA}":""}),(0,E.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(sn?gi+(at?0:Sr):Jn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",zl("left","\u25C0","Turn left"),zl("fwd","\u25B2","Walk forward"),zl("back","\u25BC","Walk back"),zl("right","\u25B6","Turn right")]})]})]}),Gl=!_t&&!h&&x?(0,E.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,E.jsx)(og,{id:"phone-price-job",compact:!0})}):null,yy=!at&&(!_t||C)?(0,E.jsxs)("div",{id:"three-top","data-phone-price":Gl?"1":void 0,style:{...ny,margin:"0 0 6px",flex:"0 0 auto"},children:[Gl?(0,E.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,C,Gl]}):null,Bp=(0,E.jsxs)("div",{id:"view3d-layout",ref:L,style:h?{display:"flex",width:"100%",height:"100%"}:at?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Ye?"calc(100dvh - 140px)":At.h||520},children:[(0,E.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:yy,xy,$r&&ft==="orbit"&&!(G&&!_t)?(0,E.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,E.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,E.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Up}),W&&!n&&!G?(0,E.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:W}):null,(0,E.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Np}),!n&&!G&&!S?(0,E.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":Yt,onClick:()=>Nt(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${b.border.default}`,background:Yt?b.fill.primary:b.bg.base,color:Yt?b.text.onPrimary:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",Yt?"\u25B4":"\u25BE"]}):null]}),Yt&&!n&&!G&&!S?(0,E.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${b.border.default}`,background:b.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Dp,(0,E.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{Nt(!1),Vt(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${b.border.default}`,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,li&&!h&&!gn&&!at?(0,E.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,E.jsx)("button",{type:"button",id:"ward-open-phone",onClick:Hs,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:Ml,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,E.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Sl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,E.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":yi,onClick:()=>ps(!yi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:yi?b.fill.accentSubtle:b.bg.base,color:b.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ai&&qs?(0,E.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Ye&&na&&typeof document<"u"?(0,Gf.createPortal)(qs,document.body):qs}):null,Ye&&!h&&!at?(0,E.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{We("colours"),pe("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+b.border.default,background:b.bg.base,color:b.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Ye&&!ai&&qs?qs:null,at&&!h?(0,E.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+b.border.weak,background:b.bg.base,boxSizing:"border-box",width:"100%"},children:li?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"full-ward-open",onClick:Hs,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,E.jsx)("button",{type:"button",id:"full-ward-close",onClick:Sl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,E.jsx)("button",{type:"button",id:"full-ward-inside",onClick:Ml,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,E.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":yi,onClick:()=>ps(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:yi?b.fill.primary:b.fill.secondary,color:yi?b.text.onPrimary:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("button",{type:"button",id:"full-open-all",onClick:wh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,E.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,E.jsx)("button",{type:"button",id:"full-lights","aria-pressed":$,onClick:()=>s($?{lights:!1}:{lights:!0,lightLevel:wi({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:$?b.fill.accentSubtle:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:$?"Lights off":"Lights on"}),(0,E.jsx)("button",{type:"button",id:"full-reset",onClick:()=>Rl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+b.border.default,background:b.fill.secondary,color:b.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,bl?(0,E.jsx)("div",{id:"unit-pop-dock",ref:Tx,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:Tn?at?"0 6px 6px":"6px 0 78px":0}}):null,li&&!h&&!at&&yi&&bl?(0,E.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,E.jsx)(ld,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ps(!1)})}):null]}),Ci?gy:py]});return(0,E.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!at&&!_t&&!h&&W&&jt.w>0&&jt.w<300?(0,E.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:W}):null,at?(0,E.jsx)(Vm,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Vt(!1),Ji(!1)},title:(0,E.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[_t?ly:null,C,Gl]}),children:Bp}):Bp,T?(0,E.jsx)("div",{style:{fontSize:15,color:b.text.danger,marginTop:6},children:T}):null,li&&!h&&!at&&yi&&!bl?(0,E.jsx)(ld,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(v=>v.id===n)):-1,selId:n,onClose:()=>ps(!1)}):null]})}var V,Gf,E,Nw,Vf,ml,bn,ah,Os,yx,_x,vx,bx,Mx,Hf,Uw,gl,Bw=Jr(()=>{Cy();Fm();Ny();Dy();V=rr(Nh()),Gf=rr(_y());Om();im();Ly();vy();xa();by();cg();Ry();hg();xa();Py();Sy();wy();My();Ay();Ty();dg();Tm();Iy();xx();E=rr(js()),Nw=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],Vf=["pin-close-all","pin-inside","pin-open-all","pin-open-wardrobe","pin-lights"],ml=i=>i<=0?[]:[...Nw,...Vf.slice(0,i-1)],bn=(i,t,e)=>Math.max(t,Math.min(e,i)),ah=900,Os=240,yx=72,_x=264,vx=.006,bx=.005,Mx=.22,Hf=1.4,Uw=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,gl=(i,t,e)=>i+(t-i)*e});Bw();export{Hf as ELEV_MAX,Mx as ELEV_MIN,bx as ORBIT_ELEV,vx as ORBIT_YAW,Ow as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

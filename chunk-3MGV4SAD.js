import{$ as Mg,G as mg,I as gg,J as hv,K as xg,L as rc,P as hd,Q as dd,R as yg,S as vg,T as fd,U as _g,V as pd,W as md,X as bg,Y as gd,Z as sc,_ as xd,a as hg,aa as Sg,b as co,ba as wg,ca as Tg,d as cv,da as Eg,e as ic,ea as Ag,f as dg,fa as Rg,g as ud,ga as Cg,h as fg,ha as Ig,i as pg,ia as Pg,j as uv,ja as dv,na as Lg,pa as fv}from"./chunk-2ONEGRK2.js?v=vf15f800";import{K as lg,L as av,a as Qy,k as nc,m as ag,pa as cg,ra as ld,sa as ug,ua as cd,va as lv}from"./chunk-IOSGL6W6.js?v=vf15f800";import"./chunk-Q7CAWTNS.js?v=vf15f800";import{$a as ym,$d as Kl,$i as As,A as rm,Aa as $h,Ae as ed,Af as qm,Ai as oo,Bc as Kh,Bd as Rm,Bf as Ym,Bh as eg,Ca as Zh,Cc as Am,Cf as io,Ch as Ma,Df as ro,Ff as $m,Ga as Jh,Gf as Zm,Gg as ec,He as km,Hf as nd,If as tc,Ii as og,Jf as ba,Ji as sd,Ke as sv,Kf as so,La as tv,Lf as Jm,Mg as Km,Og as id,Q as sm,Qc as ga,Ri as wa,Ta as pm,Tg as Qm,Ua as mm,Va as gm,Wa as xm,Wd as Qh,Wg as jm,Xd as Jl,Xg as Es,Xi as jr,Yd as Cm,Zd as Im,Zi as zn,_d as Pm,_g as tg,_i as pi,a as Hh,aa as Vh,ab as vm,ae as Lm,bb as ev,be as jh,ce as Dm,de as Ql,df as zm,ea as jy,ee as iv,fe as Nm,ge as Um,gj as ao,he as Fm,ie as Om,if as ov,je as Bm,jj as od,ka as om,kj as lo,la as Xh,lj as ad,ma as qh,me as rv,na as am,nc as _m,nf as ya,oa as lm,oc as bm,od as xa,of as Hm,pa as cm,pc as Mm,pd as Ii,qa as um,qf as va,qi as ng,ra as hm,rf as Xi,sa as dm,sc as Sm,sf as _a,si as ig,ta as ma,tc as wm,tf as jl,ti as rd,ua as Yh,uf as Wm,ui as rg,va as fm,vf as Gm,vi as Sa,w as Wh,wc as Tm,wf as Vm,x as nm,xc as Em,xe as td,xf as Xm,xi as sg,y as im,yc as nv,yf as ws,yi as fr,z as Gh,zf as Ts}from"./chunk-HKOYR4NP.js?v=vf15f800";import{a as dr,c as Ci,d as Ne}from"./chunk-AZRONB6N.js?v=vf15f800";function Dg({job:i,pick:t,onPick:e,onAll:n,armed:r,onArm:s,onWall:o}){let l=As(),c=m=>({minHeight:40,padding:"4px 10px",borderRadius:9,border:`2px solid ${m?"#1f4f8f":l.border.default}`,background:m?"#e3ecf8":l.bg.base,color:l.text.primary,fontSize:15,fontWeight:m?700:500,cursor:"pointer",fontFamily:l.font.family}),u={fontSize:18,fontWeight:800,color:"#111",margin:"6px 0 2px"},f={display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},g=t.paint?"paint":t.fin?.kind||"tiles",p=i.walls.filter(m=>!m.isl),x=m=>{e(m==="paint"?{zone:t.zone,paint:t.paint||"#dfe4d8",label:"Paint"}:m==="tiles"?{zone:t.zone,fin:{on:!0,kind:"tiles",style:"metro",...t.fin?.height?{height:t.fin.height}:{}},label:"Tiles"}:m==="brick"?{zone:t.zone,fin:{on:!0,kind:"brick",style:"red"},label:"Brick"}:m==="panelling"?{zone:t.zone,fin:{on:!0,kind:"panelling",style:"shiplap"},label:"Panelling"}:{zone:t.zone,fin:{on:!0,kind:"plaster"},label:"Plaster"})},v=(m,y,P,C,b)=>(0,Te.jsxs)("label",{style:{fontSize:15},children:[y," ",(0,Te.jsx)("input",{id:m,type:"number",step:50,value:P??"",placeholder:C,onChange:E=>b(E.target.value===""?void 0:Math.round(Number(E.target.value)||0)),style:{width:90,height:40,fontSize:16}})]}),I=m=>({...t,paint:void 0,fin:{on:!0,kind:"tiles",style:"metro",...t.fin||{},...m}});return(0,Te.jsxs)("div",{id:"wallfin-panel",role:"group","aria-label":"Wall finishes",style:{display:"grid",gap:6,margin:"4px 0 12px",padding:"8px 10px",border:`1px solid ${l.border.default}`,borderRadius:10},children:[(0,Te.jsx)("div",{"data-control-title":"1",style:u,children:"Wall finishes"}),(0,Te.jsx)("div",{id:"wf-hint",style:{fontSize:14,color:l.text.secondary},children:r?"Now click a wall in the 3D to put this finish on that wall only. Click it again to take it off.":"Pick a finish, then click a wall in the 3D, or press its Wall button."}),(0,Te.jsx)("div",{"data-control-title":"1",style:{...u,fontSize:16},children:"Zone"}),(0,Te.jsx)("div",{style:f,role:"group","aria-label":"Zone",children:om.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-zone-"+m,"aria-pressed":t.zone===m,style:c(t.zone===m),onClick:()=>e({...t,zone:m}),children:Xh[m]},m))}),t.zone==="band"?(0,Te.jsx)("div",{style:f,children:v("wf-band-h","Band height (mm)",t.fin?.height??qh,"1200",m=>e(I({height:m??qh})))}):null,t.zone==="feature"?(0,Te.jsxs)("div",{style:f,children:[v("wf-feat-w","Width (mm)",t.fin?.width,"behind hob",m=>e(I({width:m}))),v("wf-feat-from","From left (mm)",t.fin?.from,"auto",m=>e(I({from:m})))]}):null,(0,Te.jsx)("div",{"data-control-title":"1",style:{...u,fontSize:16},children:"Finish"}),(0,Te.jsx)("div",{style:f,role:"group","aria-label":"Finish",children:[["paint","Paint"],["tiles","Tiles"],["brick","Brick"],["panelling","Panelling"],["plaster","Plain plaster"]].map(([m,y])=>(0,Te.jsx)("button",{type:"button",id:"wf-kind-"+m,"aria-pressed":g===m,style:c(g===m),onClick:()=>x(m),children:y},m))}),g==="paint"?(0,Te.jsxs)("div",{style:f,role:"group","aria-label":"Paint colour",children:[hm.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-paint-"+m.c.slice(1),title:m.name,"aria-label":"Paint "+m.name,"aria-pressed":(t.paint||"").toLowerCase()===m.c,onClick:()=>e({zone:t.zone,paint:m.c,label:"Paint "+m.name}),style:{width:40,height:40,borderRadius:8,background:m.c,border:(t.paint||"").toLowerCase()===m.c?"3px solid #1f4f8f":`1px solid ${l.border.default}`,cursor:"pointer"}},m.c)),(0,Te.jsx)("input",{id:"wf-paint-custom",type:"color","aria-label":"Paint: your own colour",value:t.paint||"#dfe4d8",onChange:m=>e({zone:t.zone,paint:m.target.value.toLowerCase(),label:"Paint"}),style:{width:46,height:40}})]}):null,g==="tiles"?(0,Te.jsxs)(Te.Fragment,{children:[(0,Te.jsx)("div",{style:f,role:"group","aria-label":"Tile style",children:am.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-tile-"+m.v,"aria-pressed":(t.fin?.style||"metro")===m.v,style:c((t.fin?.style||"metro")===m.v),onClick:()=>e({...t,paint:void 0,fin:{on:!0,kind:"tiles",...t.fin||{},style:m.v},label:m.label+" tiles"}),children:m.label},m.v))}),(0,Te.jsxs)("div",{style:f,role:"group","aria-label":"Grout colour",children:[(0,Te.jsx)("span",{style:{fontSize:15},children:"Grout"}),um.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-grout-"+m.v.slice(1),title:m.label,"aria-label":"Grout "+m.label,"aria-pressed":(t.fin?.grout||"")===m.v,onClick:()=>e({...t,paint:void 0,fin:{on:!0,kind:"tiles",style:"metro",...t.fin||{},grout:m.v}}),style:{width:36,height:36,borderRadius:8,background:m.v,border:(t.fin?.grout||"")===m.v?"3px solid #1f4f8f":`1px solid ${l.border.default}`,cursor:"pointer"}},m.v))]})]}):null,g==="brick"?(0,Te.jsx)("div",{style:f,role:"group","aria-label":"Brick style",children:lm.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-brick-"+m.v,"aria-pressed":(t.fin?.style||"red")===m.v,style:c((t.fin?.style||"red")===m.v),onClick:()=>e({...t,fin:{on:!0,kind:"brick",style:m.v},label:m.label+" brick"}),children:m.label},m.v))}):null,g==="panelling"?(0,Te.jsx)("div",{style:f,role:"group","aria-label":"Panelling style",children:cm.map(m=>(0,Te.jsx)("button",{type:"button",id:"wf-panel-"+m.v,"aria-pressed":(t.fin?.style||"shiplap")===m.v,style:c((t.fin?.style||"shiplap")===m.v),onClick:()=>e({...t,fin:{on:!0,kind:"panelling",style:m.v},label:m.label}),children:m.label},m.v))}):null,(0,Te.jsxs)("div",{style:f,children:[i.walls.map((m,y)=>m.isl?null:(0,Te.jsxs)("button",{type:"button",id:"wf-wall-"+y,style:c(!1),onClick:()=>o(y),children:["Wall ",y+1]},m.id)),(0,Te.jsx)("button",{type:"button",id:"wf-all",style:{...c(!1),fontWeight:700},onClick:n,children:"All walls"}),(0,Te.jsx)("button",{type:"button",id:"wf-arm","aria-pressed":r,style:c(r),onClick:()=>s(!r),children:r?"Clicking walls: on":"Click walls to apply"})]}),(0,Te.jsx)("div",{id:"wf-summary",style:{fontSize:14,color:l.text.secondary},children:p.map(m=>{let y=ma(i,m),P=Object.entries(y.zones||{}).filter(([,C])=>C&&C.on!==!1).map(([C,b])=>Xh[C]+": "+b.kind);return(0,Te.jsxs)("div",{children:["Wall ",String.fromCharCode(65+i.walls.indexOf(m)),": paint ",y.paint||"default",P.length?" \xB7 "+P.join(" \xB7 "):""]},m.id)})})]})}var Te,Ng=dr(()=>{ad();fm();Te=Ci(jr())});function Ug(i,t,e){if(t==="match"){let r=e&&e.fronts||fr.fronts;return/^(tex|metal|glass|tng):/.test(r)?fr.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Gh(t,im,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Gh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:sg(t))}function pv({surface:i,c:t,finishes:e,style:n}){let r=(0,ts.useRef)(null),[s,o]=(0,ts.useState)(typeof IntersectionObserver>"u");return(0,ts.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(f=>f.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Pn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?Ug(i,t,e):"#d9d5cc"}})}function mv({surface:i,label:t,cur:e,onPick:n}){let r=As(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!Sa[i].some(g=>g.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,ts.useState)(o);(0,ts.useEffect)(()=>{u(o)},[o]);let f=(g,p=s)=>{let x=yd(g);x&&n(i==="walls"&&p?"tng:"+x:x)};return(0,Pn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Pn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Pn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:g=>{u(g.target.value),f(g.target.value)},onChange:g=>{u(g.target.value),f(g.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Pn.jsx)("span",{children:"Pick any colour"})]}),(0,Pn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:g=>{let p=g.target.value;u(p);let x=yd(p);x&&f(x)},onBlur:()=>{let g=yd(c);g?(u(g),f(g)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Pn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>f(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function Fg({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=As(),o=((e||fr)[i]||fr[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,f=nc(Sa[i].filter(p=>!p.dup||p.c.toLowerCase()===o),p=>p.name),g=i==="walls"||i==="fronts";return(0,Pn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Pn.jsx)("div",{"data-control-title":"1",style:{margin:"0 0 4px",...pi},children:t}),(0,Pn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:f.map(p=>{let x=p.c.toLowerCase()===o;return(0,Pn.jsxs)("button",{type:"button","data-swatch":i,"data-value":p.c,"aria-pressed":x,"aria-label":`${t}: ${p.name}`,onClick:()=>r(p.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Pn.jsx)(pv,{surface:i,c:p.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Pn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:Ug(i,p.c,e),border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Pn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:x?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:p.name})]},p.c)})}),g?(0,Pn.jsx)(mv,{surface:i,label:t,cur:o,onPick:r}):null]})}var ts,Pn,yd,Og=dr(()=>{ts=Ci(Hh());ag();ad();wa();rm();Pn=Ci(jr());yd=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function oc(i){let t=(i&&i.worktop||"").toLowerCase(),e=Sa.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:oo(i,"worktop")}}function vd(i){let t=oc(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function gv(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let f=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(f).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let p=Math.round(20*r),x=g+o*2,v=s+o*2,I=Math.round(8*r);i.beginPath(),i.moveTo(p+I,c),i.arcTo(p+x,c,p+x,c+v,I),i.arcTo(p+x,c+v,p,c+v,I),i.arcTo(p,c+v,p,c,I),i.arcTo(p,c,p+x,c,I),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(f,p+o,c+o),c+=v+l}),i.restore()}function Bg(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),gv(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var kg=dr(()=>{wa()});function _d({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,R)=>({w:h,wi:R})).filter(({w:h})=>(h.units||[]).some(R=>td(R))),[s,o]=(0,Ta.useState)(-1);(0,Ta.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,Ta.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],f={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,ve.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,p=Math.max(1,g.length),x=Math.max(i.ceiling,1),v=640,I=40,m=16,y=26,P=Math.min((v-I-12)/p,300/x),C=m+x*P+y,b=h=>I+h*P,E=h=>m+(x-h)*P,T=(g.units||[]).filter(h=>td(h)).slice().sort((h,R)=>h.from-R.from);return(0,ve.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,ve.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,ve.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,ve.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...f,border:h===u.wi?"2px solid #b87333":f.border},children:["Wall ",ga(h)]},h)),(0,ve.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...f,marginLeft:"auto"},children:"Close"})]}),(0,ve.jsxs)("svg",{viewBox:"0 0 "+v+" "+C,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+ga(u.wi),children:[(0,ve.jsx)("line",{x1:b(0),y1:E(0),x2:b(p),y2:E(0),stroke:"#555",strokeWidth:1.5}),(0,ve.jsx)("line",{className:"ward-elev-scale",x1:b(0)-6,y1:E(0),x2:b(0)-6,y2:E(x),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(x/500)+1},(h,R)=>R*500).map(h=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("line",{x1:b(0)-10,y1:E(h),x2:b(0)-6,y2:E(h),stroke:"#1f4f7a"}),(0,ve.jsx)("text",{x:b(0)-12,y:E(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,ve.jsx)("line",{x1:b(0),y1:E(x),x2:b(p),y2:E(x),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),T.map(h=>{let R=Es(h,i.ceiling),W=R.bottom,N=R.bottom+R.height,H=18,X=h.from+H,z=h.from+h.width-H,$=W+H,w=N-H,st=ed(h,i.ceiling),j=z-X;return(0,ve.jsxs)("g",{className:"ward-elev-bay","data-items":st.length,children:[(0,ve.jsx)("rect",{x:b(h.from),y:E(N),width:h.width*P,height:R.height*P,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,ve.jsx)("rect",{x:b(X),y:E(w),width:j*P,height:(w-$)*P,fill:"#fbf8f2"}),st.map(G=>{let J=X+(G.x??0),ut=G.w!==void 0||G.x!==void 0?Math.min(z,J+(G.w??j)):z,wt=$+G.z;if(G.kind==="shelf")return(0,ve.jsx)("rect",{x:b(J),y:E(wt+18),width:(ut-J)*P,height:Math.max(1.5,18*P),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},G.id);if(G.kind==="rail")return(0,ve.jsxs)("g",{className:"ward-elev-rail",children:[(0,ve.jsx)("line",{x1:b(J),y1:E(wt),x2:b(ut),y2:E(wt),stroke:"#5d6770",strokeWidth:2.5}),(0,ve.jsx)("circle",{cx:b(J),cy:E(wt),r:2.5,fill:"#5d6770"}),(0,ve.jsx)("circle",{cx:b(ut),cy:E(wt),r:2.5,fill:"#5d6770"})]},G.id);if(G.kind==="drawer"){let Pt=G.n??3,Kt=(G.h??Pt*192)/Pt;return(0,ve.jsx)("g",{children:Array.from({length:Pt},(dt,At)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:b(J+6),y:E(wt+(At+1)*Kt-8),width:(ut-J-12)*P,height:(Kt-8)*P,fill:G.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,ve.jsx)("rect",{x:b((J+ut)/2-40),y:E(wt+At*Kt+Kt*.6),width:80*P,height:Math.max(1,12*P),fill:"#7e858c"})]},At))},G.id)}if(G.kind==="shoe"){let Pt=G.n??3,Kt=(G.h??Pt*192)/Pt;return(0,ve.jsx)("g",{children:Array.from({length:Pt},(dt,At)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:b(J),y:E(wt+At*Kt+16),width:(ut-J)*P,height:Math.max(1.2,16*P),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-J)/150)))},(qt,bt)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:b(J+16+bt*150),y:E(wt+At*Kt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]}),(0,ve.jsx)("rect",{x:b(J+74+bt*150),y:E(wt+At*Kt+80),width:50*P,height:64*P,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]})]},bt))]},At))},G.id)}if(G.kind==="basket")return(0,ve.jsx)("rect",{x:b(J+10),y:E(wt+(G.h??160)),width:(ut-J-20)*P,height:(G.h??160)*P,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},G.id);if(G.kind==="trouser")return(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:b(J+6),y:E(wt+18),width:(ut-J-12)*P,height:18*P,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-J)/70)))},(Pt,Kt)=>(0,ve.jsx)("rect",{x:b(J+24+Kt*((ut-J-48)/Math.max(3,Math.min(8,Math.floor((ut-J)/70))))),y:E(wt+10),width:24*P,height:Math.min(520,wt-$-30)*P,fill:["#2e3948","#4d5259","#9e8f77"][Kt%3]},Kt))]},G.id);if(G.kind==="divider"){let Pt=X+(G.x??j/2);return(0,ve.jsx)("rect",{x:b(Pt-9),y:E(wt+(G.h??960)),width:18*P,height:(G.h??960)*P,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},G.id)}return null}),st.filter(G=>G.kind!=="divider").map(G=>(0,ve.jsx)("text",{className:"ward-elev-h",x:b(z)-3,y:E($+G.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round($+G.z)},"h"+G.id)),(0,ve.jsx)("text",{x:b(h.from+h.width/2),y:E(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,ve.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:T.map(h=>h.width+" mm: "+ed(h,i.ceiling).map(R=>km(R).toLowerCase()+" "+Math.round(R.z)).join(", ")).join(" \xB7 ")})]})}var Ta,ve,zg=dr(()=>{Ta=Ci(Hh());Rm();wa();sv();ve=Ci(jr())});function xv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){let i=Co("canvas");return i.style.display="block",i}function Af(...i){let t="THREE."+i.shift();Io?Io("log",t,...i):console.log(t,...i)}function Q0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Q0(i);let t="THREE."+i.shift();if(Io)Io("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Q0(i);let t="THREE."+i.shift();if(Io)Io("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in Hg||(Hg[t]=!0,he(...i))}function j0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function xl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function _v(i,t){return(i%t+t)%t}function Md(i,t,e){return(1-e)*i+e*t}function th(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bv(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mv(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Sv(){let i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ze&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(r.r=Eo(r.r),r.g=Eo(r.g),r.b=Eo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?Ua:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:t,whitePoint:n,transfer:Ua,toXYZ:Gg,fromXYZ:Vg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Gg,fromXYZ:Vg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}function Wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Td(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$c.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}function Id(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Bd(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Is.fromArray(i,s);let l=r.x*Math.abs(Is.x)+r.y*Math.abs(Is.y)+r.z*Math.abs(Is.z),c=t.dot(Is),u=e.dot(Is),f=n.dot(Is);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function zv(i,t,e,n,r,s,o,l){let c;if(t.side===Dn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===Mr,l),c===null)return null;Tc.copy(l),Tc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Tc);return u<e.near||u>e.far?null:{distance:u,point:Tc.clone(),object:i}}function Ec(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,yc),i.getVertexAttribute("position",c,vc),i.getVertexAttribute("position",u,_c);let f=zv(i,t,e,n,yc,vc,_c,r0);if(f){let g=new it;Ba.getBarycoord(r0,yc,vc,_c,g),r&&(i.getVertexAttribute("uv",l,bc),i.getVertexAttribute("uv",c,Mc),i.getVertexAttribute("uv",u,Sc),f.uv=new fe().addScaledVector(bc,g.x).addScaledVector(Mc,g.y).addScaledVector(Sc,g.z)),s&&(i.getVertexAttribute("uv1",l,bc),i.getVertexAttribute("uv1",c,Mc),i.getVertexAttribute("uv1",u,Sc),f.uv1=new fe().addScaledVector(bc,g.x).addScaledVector(Mc,g.y).addScaledVector(Sc,g.z)),o&&(i.getVertexAttribute("normal",l,e0),i.getVertexAttribute("normal",c,n0),i.getVertexAttribute("normal",u,i0),f.normal=new it().addScaledVector(e0,g.x).addScaledVector(n0,g.y).addScaledVector(i0,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:l,b:c,c:u,normal:new it,materialIndex:0};Ba.getNormal(yc,vc,_c,p.normal),f.face=p,f.barycoord=g}return f}function Gv(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=nx(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=$v(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let f=l,g=c;for(let p=e;p<r;p+=e){let x=i[p],v=i[p+1];x<l&&(l=x),v<c&&(c=v),x>f&&(f=x),v>g&&(g=v)}u=Math.max(f-l,g-c),u=u!==0?32767/u:0}return Ya(s,o,e,l,c,u,0),o}function nx(i,t,e,n,r){let s;if(r===s_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=l0(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=l0(o/n|0,i[o],i[o+1],s);return s&&Do(s,s.next)&&(Za(s),s=s.next),s}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Do(e,e.next)||ln(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ya(i,t,e,n,r,s,o){if(!i)return;!o&&s&&jv(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?Xv(i,n,r,s):Vv(i)){t.push(c.i,i.i,u.i),Za(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=qv(Ns(i),t),Ya(i,t,e,n,r,s,2)):o===2&&Yv(i,t,e,n,r,s):Ya(Ns(i),t,e,n,r,s,1);break}}}function Vv(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,s,o),g=Math.min(l,c,u),p=Math.max(r,s,o),x=Math.max(l,c,u),v=n.next;for(;v!==t;){if(v.x>=f&&v.x<=p&&v.y>=g&&v.y<=x&&La(r,l,s,c,o,u,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Xv(i,t,e,n){let r=i.prev,s=i,o=i.next;if(ln(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,f=r.y,g=s.y,p=o.y,x=Math.min(l,c,u),v=Math.min(f,g,p),I=Math.max(l,c,u),m=Math.max(f,g,p),y=Zd(x,v,t,e,n),P=Zd(I,m,t,e,n),C=i.prevZ,b=i.nextZ;for(;C&&C.z>=y&&b&&b.z<=P;){if(C.x>=x&&C.x<=I&&C.y>=v&&C.y<=m&&C!==r&&C!==o&&La(l,f,c,g,u,p,C.x,C.y)&&ln(C.prev,C,C.next)>=0||(C=C.prevZ,b.x>=x&&b.x<=I&&b.y>=v&&b.y<=m&&b!==r&&b!==o&&La(l,f,c,g,u,p,b.x,b.y)&&ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;C&&C.z>=y;){if(C.x>=x&&C.x<=I&&C.y>=v&&C.y<=m&&C!==r&&C!==o&&La(l,f,c,g,u,p,C.x,C.y)&&ln(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;b&&b.z<=P;){if(b.x>=x&&b.x<=I&&b.y>=v&&b.y<=m&&b!==r&&b!==o&&La(l,f,c,g,u,p,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qv(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Do(n,r)&&rx(n,e,e.next,r)&&$a(n,r)&&$a(r,n)&&(t.push(n.i,e.i,r.i),Za(e),Za(e.next),e=i=r),e=e.next}while(e!==i);return Ns(e)}function Yv(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&n_(o,l)){let c=sx(o,l);o=Ns(o,o.next),c=Ns(c,c.next),Ya(o,t,e,n,r,s,0),Ya(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function $v(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=nx(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(e_(u))}r.sort(Zv);for(let s=0;s<r.length;s++)e=Jv(r[s],e);return e}function Zv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Jv(i,t){let e=Kv(i,t);if(!e)return t;let n=sx(e,i);return Ns(n,n.next),Ns(e,e.next)}function Kv(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Do(i,e))return e;do{if(Do(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>s&&(s=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ix(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let g=Math.abs(r-e.y)/(n-e.x);$a(e,i)&&(g<f||g===f&&(e.x>o.x||e.x===o.x&&Qv(o,e)))&&(o=e,f=g)}e=e.next}while(e!==l);return o}function Qv(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function jv(i,t,e,n){let r=i;do r.z===0&&(r.z=Zd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,t_(r)}function t_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Zd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ix(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function La(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&ix(i,t,e,n,r,s,o,l)}function n_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i_(i,t)&&($a(i,t)&&$a(t,i)&&r_(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||Do(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Do(i,t){return i.x===t.x&&i.y===t.y}function rx(i,t,e,n){let r=Ic(ln(i,t,e)),s=Ic(ln(i,t,n)),o=Ic(ln(e,n,i)),l=Ic(ln(e,n,t));return!!(r!==s&&o!==l||r===0&&Cc(i,e,t)||s===0&&Cc(i,n,t)||o===0&&Cc(e,i,n)||l===0&&Cc(e,t,n))}function Cc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ic(i){return i>0?1:i<0?-1:0}function i_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rx(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $a(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function r_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sx(i,t){let e=Jd(i.i,i.x,i.y),n=Jd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function l0(i,t,e,n){let r=Jd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function s_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function c0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function u0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(h0(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(h0(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let r in n)t[r]=n[r]}return t}function h0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function Mo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ax(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function c_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function u_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=ax(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=c_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function d0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function f0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function p0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Lf(i,t,e,n){let r=v_(n);switch(e){case bf:return i*t;case _u:return i*t/r.components*r.byteLength;case bu:return i*t/r.components*r.byteLength;case fs:return i*t*2/r.components*r.byteLength;case Mu:return i*t*2/r.components*r.byteLength;case Mf:return i*t*3/r.components*r.byteLength;case tr:return i*t*4/r.components*r.byteLength;case Su:return i*t*4/r.components*r.byteLength;case ul:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tu:case Au:return Math.max(i,16)*Math.max(t,8)/4;case wu:case Eu:return Math.max(i,8)*Math.max(t,8)/2;case Ru:case Cu:case Pu:case Lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Iu:case pl:case Du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $u:case Zu:case Ju:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ku:case Qu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case ju:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function v_(i){switch(i){case li:case xf:return{byteLength:1,components:1};case zo:case yf:case ji:return{byteLength:2,components:1};case yu:case vu:return{byteLength:2,components:4};case Qi:case xu:case vi:return{byteLength:4,components:1};case vf:case _f:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var v0,nf,_0,ol,pu,Bo,Mr,Dn,Nn,Fs,ko,rf,sf,of,b0,Os,M0,S0,w0,T0,E0,A0,R0,C0,af,lf,I0,P0,L0,D0,N0,U0,F0,O0,B0,Bc,kc,zc,Ao,Hc,Wc,Gc,Vc,mu,k0,z0,Sr,cf,uf,hf,al,df,ff,pf,mf,qr,ds,ll,cl,Qn,Ln,Xc,cn,gu,gf,jn,H0,Bs,li,xf,yf,zo,xu,Qi,vi,ji,yu,vu,ks,vf,_f,bf,Mf,tr,gr,wr,_u,bu,fs,Mu,Su,ul,hl,dl,fl,wu,Tu,Eu,Au,Ru,Cu,Iu,Pu,Lu,pl,Du,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Wu,Gu,Vu,Xu,qu,Yu,$u,Zu,Ju,Ku,Qu,ml,ju,Da,qc,Uc,Xd,qd,Yd,$d,W0,gl,G0,er,fn,Na,Ua,ze,Fc,V0,X0,q0,Y0,Sf,$0,Z0,wf,Tf,J0,Ef,Li,Ro,yv,Hg,Io,tx,xr,Hn,bd,Yc,Df,fe,yr,Nf,it,Sd,Wg,Uf,pe,wd,Gg,Vg,Ee,uo,$c,wv,Po,Tv,Ed,Vn,Ff,Ke,Zc,xi,Fa,Jc,fu,qe,ho,qi,Ev,Av,es,ac,mi,Xg,qg,vr,Oa,Rv,Yg,fo,Or,lc,Ea,Cv,Iv,$g,Zg,Jg,Kg,Pv,po,Ad,Rd,Cd,Xn,ai,Lv,Lo,ex,Yi,Rs,ne,Wn,Ds,$i,Br,Pd,kr,mo,go,Qg,Ld,Dd,Nd,Ud,Fd,Od,Ba,_r,zr,Zi,cc,xo,yo,vo,ns,is,Cs,Aa,uc,hc,Is,Dv,vn,dc,Nv,Ki,ka,za,_n,Uv,Ra,kd,ss,Fv,Pi,zd,_o,gi,Ca,pr,fc,pc,Ni,Hd,Ov,Bv,Ji,kv,Gr,Hr,Wd,mc,gc,Kc,os,jg,Ps,xc,t0,yc,vc,_c,e0,n0,i0,bc,Mc,Sc,Gd,wc,r0,Tc,un,Ha,Wa,bo,s0,Ac,o0,Hv,Ia,Pa,Ga,Ls,Wv,Rc,as,a0,Qc,Va,br,Vr,Xa,qa,ls,Kd,Ja,Ka,ox,a_,l_,Ui,jc,Xr,Qa,ja,tu,eu,cs,nu,iu,ru,su,yi,us,ou,au,lu,tl,hs,cu,Oc,uu,lx,No,So,hu,el,Uo,nl,Vd,m0,g0,il,Lc,Dc,mr,rl,rs,x0,y0,Gn,Qd,Us,sl,jd,Fo,wo,To,Oo,du,If,h_,Pf,d_,f_,p_,m_,g_,x_,y_,Nc,tf,tn,V1,Of,ef,Bf=dr(()=>{v0=0,nf=1,_0=2,ol=1,pu=2,Bo=3,Mr=0,Dn=1,Nn=2,Fs=0,ko=1,rf=2,sf=3,of=4,b0=5,Os=100,M0=101,S0=102,w0=103,T0=104,E0=200,A0=201,R0=202,C0=203,af=204,lf=205,I0=206,P0=207,L0=208,D0=209,N0=210,U0=211,F0=212,O0=213,B0=214,Bc=0,kc=1,zc=2,Ao=3,Hc=4,Wc=5,Gc=6,Vc=7,mu=0,k0=1,z0=2,Sr=0,cf=1,uf=2,hf=3,al=4,df=5,ff=6,pf=7,mf=300,qr=301,ds=302,ll=303,cl=304,Qn=1e3,Ln=1001,Xc=1002,cn=1003,gu=1004,gf=1005,jn=1006,H0=1007,Bs=1008,li=1009,xf=1010,yf=1011,zo=1012,xu=1013,Qi=1014,vi=1015,ji=1016,yu=1017,vu=1018,ks=1020,vf=35902,_f=35899,bf=1021,Mf=1022,tr=1023,gr=1026,wr=1027,_u=1028,bu=1029,fs=1030,Mu=1031,Su=1033,ul=33776,hl=33777,dl=33778,fl=33779,wu=35840,Tu=35841,Eu=35842,Au=35843,Ru=36196,Cu=37492,Iu=37496,Pu=37488,Lu=37489,pl=37490,Du=37491,Nu=37808,Uu=37809,Fu=37810,Ou=37811,Bu=37812,ku=37813,zu=37814,Hu=37815,Wu=37816,Gu=37817,Vu=37818,Xu=37819,qu=37820,Yu=37821,$u=36492,Zu=36494,Ju=36495,Ku=36283,Qu=36284,ml=36285,ju=36286,Da=2300,qc=2301,Uc=2302,Xd=2303,qd=2400,Yd=2401,$d=2402,W0=3200,gl=0,G0=1,er="",fn="srgb",Na="srgb-linear",Ua="linear",ze="srgb",Fc=7680,V0=519,X0=512,q0=513,Y0=514,Sf=515,$0=516,Z0=517,wf=518,Tf=519,J0=35044,Ef="300 es",Li=2e3,Ro=2001;yv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yv.Float16Array=Float16Array);Hg={},Io=null;tx={[Bc]:Bc,[zc]:Gc,[Hc]:Hc,[Ao]:Wc,[kc]:kc,[Gc]:zc,[Vc]:Vc,[Wc]:Ao},xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=Math.PI/180,Yc=180/Math.PI;Df=class Df{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Df.prototype.isVector2=!0;fe=Df,yr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],f=n[r+2],g=n[r+3],p=s[o+0],x=s[o+1],v=s[o+2],I=s[o+3];if(g!==I||c!==p||u!==x||f!==v){let m=c*p+u*x+f*v+g*I;m<0&&(p=-p,x=-x,v=-v,I=-I,m=-m);let y=1-l;if(m<.9995){let P=Math.acos(m),C=Math.sin(P);y=Math.sin(y*P)/C,l=Math.sin(l*P)/C,c=c*y+p*l,u=u*y+x*l,f=f*y+v*l,g=g*y+I*l}else{c=c*y+p*l,u=u*y+x*l,f=f*y+v*l,g=g*y+I*l;let P=1/Math.sqrt(c*c+u*u+f*f+g*g);c*=P,u*=P,f*=P,g*=P}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],g=s[o],p=s[o+1],x=s[o+2],v=s[o+3];return t[e]=l*v+f*g+c*x-u*p,t[e+1]=c*v+f*p+u*g-l*x,t[e+2]=u*v+f*x+l*p-c*g,t[e+3]=f*v-l*g-c*p-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),g=l(s/2),p=c(n/2),x=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=p*f*g+u*x*v,this._y=u*x*g-p*f*v,this._z=u*f*v+p*x*g,this._w=u*f*g-p*x*v;break;case"YXZ":this._x=p*f*g+u*x*v,this._y=u*x*g-p*f*v,this._z=u*f*v-p*x*g,this._w=u*f*g+p*x*v;break;case"ZXY":this._x=p*f*g-u*x*v,this._y=u*x*g+p*f*v,this._z=u*f*v+p*x*g,this._w=u*f*g-p*x*v;break;case"ZYX":this._x=p*f*g-u*x*v,this._y=u*x*g+p*f*v,this._z=u*f*v-p*x*g,this._w=u*f*g+p*x*v;break;case"YZX":this._x=p*f*g+u*x*v,this._y=u*x*g+p*f*v,this._z=u*f*v-p*x*g,this._w=u*f*g-p*x*v;break;case"XZY":this._x=p*f*g-u*x*v,this._y=u*x*g-p*f*v,this._z=u*f*v+p*x*g,this._w=u*f*g+p*x*v;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],f=e[6],g=e[10],p=n+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(f-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(f-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+f)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-r*l,this._w=o*f-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nf=class Nf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),f=2*(l*e-s*r),g=2*(s*n-o*e);return this.x=e+c*u+o*g-l*f,this.y=n+c*f+l*u-s*g,this.z=r+c*g+s*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sd.copy(this).projectOnVector(t),this.sub(Sd)}reflect(t){return this.sub(Sd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nf.prototype.isVector3=!0;it=Nf,Sd=new it,Wg=new yr,Uf=class Uf{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],g=n[7],p=n[2],x=n[5],v=n[8],I=r[0],m=r[3],y=r[6],P=r[1],C=r[4],b=r[7],E=r[2],T=r[5],h=r[8];return s[0]=o*I+l*P+c*E,s[3]=o*m+l*C+c*T,s[6]=o*y+l*b+c*h,s[1]=u*I+f*P+g*E,s[4]=u*m+f*C+g*T,s[7]=u*y+f*b+g*h,s[2]=p*I+x*P+v*E,s[5]=p*m+x*C+v*T,s[8]=p*y+x*b+v*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*s*f+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],g=f*o-l*u,p=l*c-f*s,x=u*s-o*c,v=e*g+n*p+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/v;return t[0]=g*I,t[1]=(r*u-f*n)*I,t[2]=(l*n-r*o)*I,t[3]=p*I,t[4]=(f*e-r*c)*I,t[5]=(r*s-l*e)*I,t[6]=x*I,t[7]=(n*c-u*e)*I,t[8]=(o*e-n*s)*I,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uf.prototype.isMatrix3=!0;pe=Uf,wd=new pe,Gg=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vg=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=Sv();$c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{uo===void 0&&(uo=Co("canvas")),uo.width=t.width,uo.height=t.height;let r=uo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=uo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wr(e[n]/255)*255):e[n]=Wr(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wv=0,Po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=xl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Td(r[o].image)):s.push(Td(r[o]))}else s=Td(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Tv=0,Ed=new it,Vn=class i extends xr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,r=Ln,s=jn,o=Bs,l=tr,c=li,u=i.DEFAULT_ANISOTROPY,f=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=xl(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ed).x}get height(){return this.source.getSize(Ed).y}get depth(){return this.source.getSize(Ed).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=mf;Vn.DEFAULT_ANISOTROPY=1;Ff=class Ff{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],f=c[4],g=c[8],p=c[1],x=c[5],v=c[9],I=c[2],m=c[6],y=c[10];if(Math.abs(f-p)<.01&&Math.abs(g-I)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(g+I)<.1&&Math.abs(v+m)<.1&&Math.abs(u+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(u+1)/2,b=(x+1)/2,E=(y+1)/2,T=(f+p)/4,h=(g+I)/4,R=(v+m)/4;return C>b&&C>E?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=T/n,s=h/n):b>E?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=R/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=h/s,r=R/s),this.set(n,r,s,e),this}let P=Math.sqrt((m-v)*(m-v)+(g-I)*(g-I)+(p-f)*(p-f));return Math.abs(P)<.001&&(P=1),this.x=(m-v)/P,this.y=(g-I)/P,this.z=(p-f)/P,this.w=Math.acos((u+x+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ff.prototype.isVector4=!0;Ke=Ff,Zc=class extends xr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Vn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Jc=class extends Vn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},fu=class fu{constructor(t,e,n,r,s,o,l,c,u,f,g,p,x,v,I,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,f,g,p,x,v,I,m)}set(t,e,n,r,s,o,l,c,u,f,g,p,x,v,I,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=f,y[10]=g,y[14]=p,y[3]=x,y[7]=v,y[11]=I,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ho.setFromMatrixColumn(t,0).length(),s=1/ho.setFromMatrixColumn(t,1).length(),o=1/ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let p=o*f,x=o*g,v=l*f,I=l*g;e[0]=c*f,e[4]=-c*g,e[8]=u,e[1]=x+v*u,e[5]=p-I*u,e[9]=-l*c,e[2]=I-p*u,e[6]=v+x*u,e[10]=o*c}else if(t.order==="YXZ"){let p=c*f,x=c*g,v=u*f,I=u*g;e[0]=p+I*l,e[4]=v*l-x,e[8]=o*u,e[1]=o*g,e[5]=o*f,e[9]=-l,e[2]=x*l-v,e[6]=I+p*l,e[10]=o*c}else if(t.order==="ZXY"){let p=c*f,x=c*g,v=u*f,I=u*g;e[0]=p-I*l,e[4]=-o*g,e[8]=v+x*l,e[1]=x+v*l,e[5]=o*f,e[9]=I-p*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let p=o*f,x=o*g,v=l*f,I=l*g;e[0]=c*f,e[4]=v*u-x,e[8]=p*u+I,e[1]=c*g,e[5]=I*u+p,e[9]=x*u-v,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,x=o*u,v=l*c,I=l*u;e[0]=c*f,e[4]=I-p*g,e[8]=v*g+x,e[1]=g,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=x*g+v,e[10]=p-I*g}else if(t.order==="XZY"){let p=o*c,x=o*u,v=l*c,I=l*u;e[0]=c*f,e[4]=-g,e[8]=u*f,e[1]=p*g+I,e[5]=o*f,e[9]=x*g-v,e[2]=v*g-x,e[6]=l*f,e[10]=I*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ev,t,Av)}lookAt(t,e,n){let r=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),es.crossVectors(n,mi),es.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),es.crossVectors(n,mi)),es.normalize(),ac.crossVectors(mi,es),r[0]=es.x,r[4]=ac.x,r[8]=mi.x,r[1]=es.y,r[5]=ac.y,r[9]=mi.y,r[2]=es.z,r[6]=ac.z,r[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],g=n[5],p=n[9],x=n[13],v=n[2],I=n[6],m=n[10],y=n[14],P=n[3],C=n[7],b=n[11],E=n[15],T=r[0],h=r[4],R=r[8],W=r[12],N=r[1],H=r[5],X=r[9],z=r[13],$=r[2],w=r[6],st=r[10],j=r[14],G=r[3],J=r[7],ut=r[11],wt=r[15];return s[0]=o*T+l*N+c*$+u*G,s[4]=o*h+l*H+c*w+u*J,s[8]=o*R+l*X+c*st+u*ut,s[12]=o*W+l*z+c*j+u*wt,s[1]=f*T+g*N+p*$+x*G,s[5]=f*h+g*H+p*w+x*J,s[9]=f*R+g*X+p*st+x*ut,s[13]=f*W+g*z+p*j+x*wt,s[2]=v*T+I*N+m*$+y*G,s[6]=v*h+I*H+m*w+y*J,s[10]=v*R+I*X+m*st+y*ut,s[14]=v*W+I*z+m*j+y*wt,s[3]=P*T+C*N+b*$+E*G,s[7]=P*h+C*H+b*w+E*J,s[11]=P*R+C*X+b*st+E*ut,s[15]=P*W+C*z+b*j+E*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],f=t[2],g=t[6],p=t[10],x=t[14],v=t[3],I=t[7],m=t[11],y=t[15],P=c*x-u*p,C=l*x-u*g,b=l*p-c*g,E=o*x-u*f,T=o*p-c*f,h=o*g-l*f;return e*(I*P-m*C+y*b)-n*(v*P-m*E+y*T)+r*(v*C-I*E+y*h)-s*(v*b-I*T+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(s*f-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],g=t[9],p=t[10],x=t[11],v=t[12],I=t[13],m=t[14],y=t[15],P=e*l-n*o,C=e*c-r*o,b=e*u-s*o,E=n*c-r*l,T=n*u-s*l,h=r*u-s*c,R=f*I-g*v,W=f*m-p*v,N=f*y-x*v,H=g*m-p*I,X=g*y-x*I,z=p*y-x*m,$=P*z-C*X+b*H+E*N-T*W+h*R;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/$;return t[0]=(l*z-c*X+u*H)*w,t[1]=(r*X-n*z-s*H)*w,t[2]=(I*h-m*T+y*E)*w,t[3]=(p*T-g*h-x*E)*w,t[4]=(c*N-o*z-u*W)*w,t[5]=(e*z-r*N+s*W)*w,t[6]=(m*b-v*h-y*C)*w,t[7]=(f*h-p*b+x*C)*w,t[8]=(o*X-l*N+u*R)*w,t[9]=(n*N-e*X-s*R)*w,t[10]=(v*T-I*b+y*P)*w,t[11]=(g*b-f*T-x*P)*w,t[12]=(l*W-o*H-c*R)*w,t[13]=(e*H-n*W+r*R)*w,t[14]=(I*C-v*E-m*P)*w,t[15]=(f*E-g*C+p*P)*w,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,f=o+o,g=l+l,p=s*u,x=s*f,v=s*g,I=o*f,m=o*g,y=l*g,P=c*u,C=c*f,b=c*g,E=n.x,T=n.y,h=n.z;return r[0]=(1-(I+y))*E,r[1]=(x+b)*E,r[2]=(v-C)*E,r[3]=0,r[4]=(x-b)*T,r[5]=(1-(p+y))*T,r[6]=(m+P)*T,r[7]=0,r[8]=(v+C)*h,r[9]=(m-P)*h,r[10]=(1-(p+I))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ho.set(r[0],r[1],r[2]).length(),l=ho.set(r[4],r[5],r[6]).length(),c=ho.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qi.copy(this);let u=1/o,f=1/l,g=1/c;return qi.elements[0]*=u,qi.elements[1]*=u,qi.elements[2]*=u,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=g,qi.elements[9]*=g,qi.elements[10]*=g,e.setFromRotationMatrix(qi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=Li,c=!1){let u=this.elements,f=2*s/(e-t),g=2*s/(n-r),p=(e+t)/(e-t),x=(n+r)/(n-r),v,I;if(c)v=s/(o-s),I=o*s/(o-s);else if(l===Li)v=-(o+s)/(o-s),I=-2*o*s/(o-s);else if(l===Ro)v=-o/(o-s),I=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=I,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=Li,c=!1){let u=this.elements,f=2/(e-t),g=2/(n-r),p=-(e+t)/(e-t),x=-(n+r)/(n-r),v,I;if(c)v=1/(o-s),I=o/(o-s);else if(l===Li)v=-2/(o-s),I=-(o+s)/(o-s);else if(l===Ro)v=-1/(o-s),I=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=v,u[14]=I,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fu.prototype.isMatrix4=!0;qe=fu,ho=new it,qi=new qe,Ev=new it(0,0,0),Av=new it(1,1,1),es=new it,ac=new it,mi=new it,Xg=new qe,qg=new yr,vr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],g=r[2],p=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qg.setFromEuler(this),this.setFromQuaternion(qg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";Oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rv=0,Yg=new it,fo=new yr,Or=new qe,lc=new it,Ea=new it,Cv=new it,Iv=new yr,$g=new it(1,0,0),Zg=new it(0,1,0),Jg=new it(0,0,1),Kg={type:"added"},Pv={type:"removed"},po={type:"childadded",child:null},Ad={type:"childremoved",child:null},Rd=!0,Cd=!0,Xn=class i extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new vr,n=new yr,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new pe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=Rd,this.matrixWorldAutoUpdate=Cd,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis($g,t)}rotateY(t){return this.rotateOnAxis(Zg,t)}rotateZ(t){return this.rotateOnAxis(Jg,t)}translateOnAxis(t,e){return Yg.copy(t).applyQuaternion(this.quaternion),this.position.add(Yg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($g,t)}translateY(t){return this.translateOnAxis(Zg,t)}translateZ(t){return this.translateOnAxis(Jg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lc.copy(t):lc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(Ea,lc,this.up):Or.lookAt(lc,Ea,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),fo.setFromRotationMatrix(Or),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kg),po.child=t,this.dispatchEvent(po),po.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pv),Ad.child=t,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Or.multiply(t.parent.matrixWorld)),t.applyMatrix4(Or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kg),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Cv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Iv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),f=o(t.images),g=o(t.shapes),p=o(t.skeletons),x=o(t.animations),v=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cd=t}};Xn.DEFAULT_UP=new it(0,1,0);ai=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lv={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let I of t.hand.values()){let m=e.getJointPose(I,n),y=this._getHandJoint(u,I);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let f=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],p=f.position.distanceTo(g.position),x=.02,v=.005;u.inputState.pinching&&p>x+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=x-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Lv)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ex={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Rs={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ee.workingColorSpace){if(t=_v(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Id(o,s,t+1/3),this.g=Id(o,s,t),this.b=Id(o,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=fn){function n(s){s!==void 0&&parseFloat(s)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=ex[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Ee.workingToColorSpace(Wn.copy(this),t),Math.round(we(Wn.r*255,0,255))*65536+Math.round(we(Wn.g*255,0,255))*256+Math.round(we(Wn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,r=Wn.g,s=Wn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,f=(l+o)/2;if(l===o)c=0,u=0;else{let g=o-l;switch(u=f<=.5?g/(o+l):g/(2-o-l),o){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=fn){Ee.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,r=Wn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Rs),Yi.s===0&&(Yi.h=Rs.h),Rs.s===0&&(Rs.h=Yi.h);let n=Md(Yi.h,Rs.h,e),r=Md(Yi.s,Rs.s,e),s=Md(Yi.l,Rs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ne;ne.NAMES=ex;Ds=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new it,Br=new it,Pd=new it,kr=new it,mo=new it,go=new it,Qg=new it,Ld=new it,Dd=new it,Nd=new it,Ud=new Ke,Fd=new Ke,Od=new Ke,Ba=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$i.subVectors(t,e),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$i.subVectors(r,e),Br.subVectors(n,e),Pd.subVectors(t,e);let o=$i.dot($i),l=$i.dot(Br),c=$i.dot(Pd),u=Br.dot(Br),f=Br.dot(Pd),g=o*u-l*l;if(g===0)return s.set(0,0,0),null;let p=1/g,x=(u*c-l*f)*p,v=(o*f-l*c)*p;return s.set(1-x-v,v,x)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,kr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,kr.x),c.addScaledVector(o,kr.y),c.addScaledVector(l,kr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(t,e),Fd.fromBufferAttribute(t,n),Od.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ud,s.x),o.addScaledVector(Fd,s.y),o.addScaledVector(Od,s.z),o}static isFrontFacing(t,e,n,r){return $i.subVectors(n,e),Br.subVectors(t,e),$i.cross(Br).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),$i.cross(Br).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;mo.subVectors(r,n),go.subVectors(s,n),Ld.subVectors(t,n);let c=mo.dot(Ld),u=go.dot(Ld);if(c<=0&&u<=0)return e.copy(n);Dd.subVectors(t,r);let f=mo.dot(Dd),g=go.dot(Dd);if(f>=0&&g<=f)return e.copy(r);let p=c*g-f*u;if(p<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(mo,o);Nd.subVectors(t,s);let x=mo.dot(Nd),v=go.dot(Nd);if(v>=0&&x<=v)return e.copy(s);let I=x*u-c*v;if(I<=0&&u>=0&&v<=0)return l=u/(u-v),e.copy(n).addScaledVector(go,l);let m=f*v-x*g;if(m<=0&&g-f>=0&&x-v>=0)return Qg.subVectors(s,r),l=(g-f)/(g-f+(x-v)),e.copy(r).addScaledVector(Qg,l);let y=1/(m+I+p);return o=I*y,l=p*y,e.copy(n).addScaledVector(mo,o).addScaledVector(go,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_r=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cc.copy(n.boundingBox)),cc.applyMatrix4(t.matrixWorld),this.union(cc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),uc.subVectors(this.max,Aa),xo.subVectors(t.a,Aa),yo.subVectors(t.b,Aa),vo.subVectors(t.c,Aa),!Bd(Dv,xo,yo,vo,uc)))return!1;ns.subVectors(yo,xo),is.subVectors(vo,yo),Cs.subVectors(xo,vo);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Cs.z,Cs.y,ns.z,0,-ns.x,is.z,0,-is.x,Cs.z,0,-Cs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Cs.y,Cs.x,0];return Bd(e,xo,yo,vo,uc)?(hc.crossVectors(ns,is),e=[hc.x,hc.y,hc.z],Bd(e,xo,yo,vo,uc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zr=[new it,new it,new it,new it,new it,new it,new it,new it],Zi=new it,cc=new _r,xo=new it,yo=new it,vo=new it,ns=new it,is=new it,Cs=new it,Aa=new it,uc=new it,hc=new it,Is=new it,Dv=[1,0,0,0,1,0,0,0,1];vn=new it,dc=new fe,Nv=0,Ki=class extends xr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=J0,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?Rf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dc.fromBufferAttribute(this,e),dc.applyMatrix3(t),this.setXY(e,dc.x,dc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bv(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mv(t,this.array)}},ka=class extends Ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}},za=class extends Ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}},_n=class extends Ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uv=new _r,Ra=new it,kd=new it,ss=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Uv.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ra,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(kd)),this.expandByPoint(Ra.copy(t.center).sub(kd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fv=0,Pi=new qe,zd=new Xn,_o=new it,gi=new _r,Ca=new _r,pr=new it,fc=new it,pc=new it,Ni=class i extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xv(t)?za:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return zd.lookAt(t),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(fc.addVectors(this.boundingBox.min,gi.min),pc.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(fc),this.boundingBox.expandByPoint(pc)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Ca.setFromBufferAttribute(l),this.morphTargetsRelative?(fc.addVectors(gi.min,Ca.min),pc.addVectors(gi.max,Ca.max),gi.expandByPoint(fc),gi.expandByPoint(pc)):(gi.expandByPoint(Ca.min),gi.expandByPoint(Ca.max))}gi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)pr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(pr));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)pr.fromBufferAttribute(l,u),c&&(_o.fromBufferAttribute(t,u),pr.add(_o)),r=Math.max(r,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let W=0;W<n.count;W++)l[W]=new it,c[W]=new it;let f=new it,g=new it,p=new it,x=new fe,v=new fe,I=new fe,m=new it,y=new it;function P(W,N,H){u[W]=u[N]=u[H]=1,f.fromBufferAttribute(n,W),g.fromBufferAttribute(n,N),p.fromBufferAttribute(n,H),x.fromBufferAttribute(s,W),v.fromBufferAttribute(s,N),I.fromBufferAttribute(s,H),g.sub(f),p.sub(f),v.sub(x),I.sub(x);let X=1/(v.x*I.y-I.x*v.y);isFinite(X)&&(m.copy(g).multiplyScalar(I.y).addScaledVector(p,-v.y).multiplyScalar(X),y.copy(p).multiplyScalar(v.x).addScaledVector(g,-I.x).multiplyScalar(X),l[W].add(m),l[N].add(m),l[H].add(m),c[W].add(y),c[N].add(y),c[H].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let W=0,N=C.length;W<N;++W){let H=C[W],X=H.start,z=H.count;for(let $=X,w=Math.min(t.count,X+z);$<w;$+=3)P(t.getX($+0),t.getX($+1),t.getX($+2))}let b=new it,E=new it,T=new it,h=new it;function R(W){T.fromBufferAttribute(r,W),h.copy(T);let N=l[W];b.copy(N),b.sub(T.multiplyScalar(T.dot(N))).normalize(),b.lengthSq()===0&&(Math.abs(h.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(h,b).normalize()),E.crossVectors(h,N);let X=E.dot(c[W])<0?-1:1;o.setXYZW(W,b.x,b.y,b.z,X)}for(let W=0,N=n.count;W<N;++W)u[W]&&R(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,f=new it,g=new it;if(t)for(let p=0,x=t.count;p<x;p+=3){let v=t.getX(p+0),I=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,I),o.fromBufferAttribute(e,m),f.subVectors(o,s),g.subVectors(r,s),f.cross(g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,m),l.add(f),c.add(f),u.add(f),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(I,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let p=0,x=e.count;p<x;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,s),g.subVectors(r,s),f.cross(g),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pr.fromBufferAttribute(t,e),pr.normalize(),t.setXYZ(e,pr.x,pr.y,pr.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,g=l.normalized,p=new u.constructor(c.length*f),x=0,v=0;for(let I=0,m=c.length;I<m;I++){l.isInterleavedBufferAttribute?x=c[I]*l.data.stride+l.offset:x=c[I]*f;for(let y=0;y<f;y++)p[v++]=u[x++]}return new Ki(p,f,g)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,g=u.length;f<g;f++){let p=u[f],x=t(p,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let g=0,p=u.length;g<p;g++){let x=u[g];f.push(x.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],g=s[u];for(let p=0,x=g.length;p<x;p++)f.push(g[p].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new it,Ov=new it,Bv=new pe,Ji=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Hd.subVectors(n,e).cross(Ov.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Hd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bv.getNormalMatrix(t),r=this.coplanarPoint(Hd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kv=0,Gr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=xl(),this.name="",this.type="Material",this.blending=ko,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=lf,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=V0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fc,this.stencilZFail=Fc,this.stencilZPass=Fc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hr=new it,Wd=new it,mc=new it,gc=new it,Kc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hr.copy(this.origin).addScaledVector(this.direction,e),Hr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Wd.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),gc.copy(this.origin).sub(Wd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(mc),l=gc.dot(this.direction),c=-gc.dot(mc),u=gc.lengthSq(),f=Math.abs(1-o*o),g,p,x,v;if(f>0)if(g=o*c-l,p=o*l-c,v=s*f,g>=0)if(p>=-v)if(p<=v){let I=1/f;g*=I,p*=I,x=g*(g+o*p+2*l)+p*(o*g+p+2*c)+u}else p=s,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*c)+u;else p=-s,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*c)+u;else p<=-v?(g=Math.max(0,-(-o*s+l)),p=g>0?-s:Math.min(Math.max(-s,-c),s),x=-g*g+p*(p+2*c)+u):p<=v?(g=0,p=Math.min(Math.max(-s,-c),s),x=p*(p+2*c)+u):(g=Math.max(0,-(o*s+l)),p=g>0?s:Math.min(Math.max(-s,-c),s),x=-g*g+p*(p+2*c)+u);else p=o>0?-s:s,g=Math.max(0,-(o*p+l)),x=-g*g+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Wd).addScaledVector(mc,p),x}intersectSphere(t,e){if(t.radius<0)return null;Hr.subVectors(t.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,r=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,r=(t.min.x-p.x)*u),f>=0?(s=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(s=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),g>=0?(l=(t.min.z-p.z)*g,c=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,c=(t.min.z-p.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Hr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,g=t.x-o.x,p=t.y-o.y,x=t.z-o.z,v=e.x-o.x,I=e.y-o.y,m=e.z-o.z,y=n.x-o.x,P=n.y-o.y,C=n.z-o.z,b=Math.abs(c),E=Math.abs(u),T=Math.abs(f),h,R,W,N,H,X,z,$,w,st,j,G;if(b>=E&&b>=T?(W=c,X=g,w=v,G=y,c>=0?(h=u,R=f,N=p,H=x,z=I,$=m,st=P,j=C):(h=f,R=u,N=x,H=p,z=m,$=I,st=C,j=P)):E>=T?(W=u,X=p,w=I,G=P,u>=0?(h=f,R=c,N=x,H=g,z=m,$=v,st=C,j=y):(h=c,R=f,N=g,H=x,z=v,$=m,st=y,j=C)):(W=f,X=x,w=m,G=C,f>=0?(h=c,R=u,N=g,H=p,z=v,$=I,st=y,j=P):(h=u,R=c,N=p,H=g,z=I,$=v,st=P,j=y)),W===0)return null;let J=h/W,ut=R/W,wt=1/W,Pt=N-J*X,Kt=H-ut*X,dt=z-J*w,At=$-ut*w,qt=st-J*G,bt=j-ut*G,Ft=qt*At-bt*dt,ae=Pt*bt-Kt*qt,sn=dt*Kt-At*Pt;if(r){if(Ft<0||ae<0||sn<0)return null}else if((Ft<0||ae<0||sn<0)&&(Ft>0||ae>0||sn>0))return null;let te=Ft+ae+sn;if(te===0)return null;let Ue=wt*(Ft*X+ae*w+sn*G);return(te>0?Ue<0:Ue>0)?null:this.at(Ue/te,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=mu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jg=new qe,Ps=new Kc,xc=new ss,t0=new it,yc=new it,vc=new it,_c=new it,e0=new it,n0=new it,i0=new it,bc=new fe,Mc=new fe,Sc=new fe,Gd=new Ke,wc=new Ke,r0=new it,Tc=new it,un=class extends Xn{constructor(t=new Ni,e=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){wc.setScalar(0);for(let u=0,f=o.length;u<f;u++){let g=c[u];g!==0&&(Gd.fromBufferAttribute(o[u],e),l?wc.addScaledVector(Gd,g):wc.addScaledVector(Gd.sub(n),g))}n.add(wc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),Ps.copy(t.ray).recast(t.near),!(xc.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(xc,t0)===null||Ps.origin.distanceToSquared(t0)>(t.far-t.near)**2))&&(jg.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(jg),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,g=s.attributes.normal,p=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,I=p.length;v<I;v++){let m=p[v],y=o[m.materialIndex],P=Math.max(m.start,x.start),C=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let b=P,E=C;b<E;b+=3){let T=l.getX(b),h=l.getX(b+1),R=l.getX(b+2);r=Ec(this,y,t,n,u,f,g,T,h,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),I=Math.min(l.count,x.start+x.count);for(let m=v,y=I;m<y;m+=3){let P=l.getX(m),C=l.getX(m+1),b=l.getX(m+2);r=Ec(this,o,t,n,u,f,g,P,C,b),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,I=p.length;v<I;v++){let m=p[v],y=o[m.materialIndex],P=Math.max(m.start,x.start),C=Math.min(c.count,Math.min(m.start+m.count,x.start+x.count));for(let b=P,E=C;b<E;b+=3){let T=b,h=b+1,R=b+2;r=Ec(this,y,t,n,u,f,g,T,h,R),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),I=Math.min(c.count,x.start+x.count);for(let m=v,y=I;m<y;m+=3){let P=m,C=m+1,b=m+2;r=Ec(this,o,t,n,u,f,g,P,C,b),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};Ha=class extends Vn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=cn,f=cn,g,p){super(null,o,l,c,u,f,r,s,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wa=class extends Ki{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bo=new qe,s0=new qe,Ac=[],o0=new _r,Hv=new qe,Ia=new un,Pa=new ss,Ga=class extends un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _r),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bo),o0.copy(t.boundingBox).applyMatrix4(bo),this.boundingBox.union(o0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bo),Pa.copy(t.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),t.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bo),s0.multiplyMatrices(n,bo),Ia.matrixWorld=s0,Ia.raycast(t,Ac);for(let o=0,l=Ac.length;o<l;o++){let c=Ac[o];c.instanceId=s,c.object=this,e.push(c)}Ac.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(r*this.count),r,this.count,_u,vi));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ss,Wv=new fe(.5,.5),Rc=new it,as=class{constructor(t=new Ji,e=new Ji,n=new Ji,r=new Ji,s=new Ji,o=new Ji){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],g=s[5],p=s[6],x=s[7],v=s[8],I=s[9],m=s[10],y=s[11],P=s[12],C=s[13],b=s[14],E=s[15];if(r[0].setComponents(u-o,x-f,y-v,E-P).normalize(),r[1].setComponents(u+o,x+f,y+v,E+P).normalize(),r[2].setComponents(u+l,x+g,y+I,E+C).normalize(),r[3].setComponents(u-l,x-g,y-I,E-C).normalize(),n)r[4].setComponents(c,p,m,b).normalize(),r[5].setComponents(u-c,x-p,y-m,E-b).normalize();else if(r[4].setComponents(u-c,x-p,y-m,E-b).normalize(),e===Li)r[5].setComponents(u+c,x+p,y+m,E+b).normalize();else if(e===Ro)r[5].setComponents(c,p,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=Wv.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Rc.x=r.normal.x>0?t.max.x:t.min.x,Rc.y=r.normal.y>0?t.max.y:t.min.y,Rc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},a0=new qe,Qc=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];a0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new as),n[r].setFromProjectionMatrix(a0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new as),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Va=class extends Vn{constructor(t=[],e=qr,n,r,s,o,l,c,u,f){super(t,e,n,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends Vn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends Vn{constructor(t,e,n=Qi,r,s,o,l=cn,c=cn,u,f=gr,g=1){if(f!==gr&&f!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,r,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends Vr{constructor(t,e=Qi,n=qr,r,s,o=cn,l=cn,c,u=gr){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,r,s,o,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class i extends Ni{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],g=[],p=0,x=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _n(u,3)),this.setAttribute("normal",new _n(f,3)),this.setAttribute("uv",new _n(g,2));function v(I,m,y,P,C,b,E,T,h,R,W){let N=b/h,H=E/R,X=b/2,z=E/2,$=T/2,w=h+1,st=R+1,j=0,G=0,J=new it;for(let ut=0;ut<st;ut++){let wt=ut*H-z;for(let Pt=0;Pt<w;Pt++){let Kt=Pt*N-X;J[I]=Kt*P,J[m]=wt*C,J[y]=$,u.push(J.x,J.y,J.z),J[I]=0,J[m]=0,J[y]=T>0?1:-1,f.push(J.x,J.y,J.z),g.push(Pt/h),g.push(1-ut/R),j+=1}}for(let ut=0;ut<R;ut++)for(let wt=0;wt<h;wt++){let Pt=p+wt+w*ut,Kt=p+wt+w*(ut+1),dt=p+(wt+1)+w*(ut+1),At=p+(wt+1)+w*ut;c.push(Pt,Kt,At),c.push(Kt,dt,At),G+=6}l.addGroup(x,G,W),x+=G,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Kd=class{static triangulate(t,e,n=2){return Gv(t,e,n)}},Ja=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];c0(t),u0(n,t);let o=t.length;e.forEach(c0);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,u0(n,e[c]);let l=Kd.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Ka=class i extends Ni{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,g=t/l,p=e/c,x=[],v=[],I=[],m=[];for(let y=0;y<f;y++){let P=y*p-o;for(let C=0;C<u;C++){let b=C*g-s;v.push(b,-P,0),I.push(0,0,1),m.push(C/l),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let P=0;P<l;P++){let C=P+u*y,b=P+u*(y+1),E=P+1+u*(y+1),T=P+1+u*y;x.push(C,b,T),x.push(b,E,T)}this.setIndex(x),this.setAttribute("position",new _n(v,3)),this.setAttribute("normal",new _n(I,3)),this.setAttribute("uv",new _n(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};ox={clone:zs,merge:qn},a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=o_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jc=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends Gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qa=class extends Xr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ja=class extends Gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=mu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tu=class extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eu=class extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};cs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nu=class extends cs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qd,endingEnd:qd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case Yd:s=t,l=2*e-n;break;case $d:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yd:o=t,c=2*n-e;break;case $d:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,v=(n-e)/(r-e),I=v*v,m=I*v,y=-p*m+2*p*I-p*v,P=(1+p)*m+(-1.5-2*p)*I+(-.5+p)*v+1,C=(-1-x)*m+(1.5+x)*I+.5*v,b=x*m-x*I;for(let E=0;E!==l;++E)s[E]=y*o[f+E]+P*o[u+E]+C*o[c+E]+b*o[g+E];return s}},iu=class extends cs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),g=1-f;for(let p=0;p!==l;++p)s[p]=o[u+p]*g+o[c+p]*f;return s}},ru=class extends cs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},su=class extends cs{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,g=this.outTangents;if(!f||!g){let v=(n-e)/(r-e),I=1-v;for(let m=0;m!==l;++m)s[m]=o[u+m]*I+o[c+m]*v;return s}let p=l*2,x=t-1;for(let v=0;v!==l;++v){let I=o[u+v],m=o[c+v],y=x*p+v*2,P=g[y],C=g[y+1],b=t*p+v*2,E=f[b],T=f[b+1],h=u_(n,e,P,E,r);s[v]=ax(h,I,C,T,m)}return s}};yi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Pc(t.settings)&&(n.settings={inTangents:Mo(t.settings.inTangents,Array),outTangents:Mo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new su(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Uc:e=this.InterpolantFactoryMethodSmooth;break;case Xd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Uc;case this.InterpolantFactoryMethodBezier:return Xd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Pc(this.settings)&&(d0(this.settings.inTangents,t),d0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Pc(this.settings)&&(f0(this.settings.inTangents,t),f0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&vv(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ce("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Uc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,p=g-n,x=g+n;for(let v=0;v!==n;++v){let I=e[g+v];if(I!==e[p+v]||I!==e[x+v]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let g=l*n,p=o*n;for(let x=0;x!==n;++x)e[p+x]=e[g+x]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Pc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=qc;us=class extends yi{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Da;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;ou=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};ou.prototype.ValueTypeName="color";au=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};au.prototype.ValueTypeName="number";lu=class extends cs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)yr.slerpFlat(s,0,o,u-l,o,u,c);return s}},tl=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new lu(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;hs=class extends yi{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Da;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;cu=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};cu.prototype.ValueTypeName="vector";Oc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(p0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!p0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};uu=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,g){return u.push(f,g),this},this.removeHandler=function(f){let g=u.indexOf(f);return g!==-1&&u.splice(g,2),this},this.getHandler=function(f){for(let g=0,p=u.length;g<p;g+=2){let x=u[g],v=u[g+1];if(x.global&&(x.lastIndex=0),x.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lx=new uu,No=class{constructor(t){this.manager=t!==void 0?t:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};No.DEFAULT_MATERIAL_NAME="__DEFAULT";So=new WeakMap,hu=class extends No{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Oc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let g=So.get(o);g===void 0&&(g=[],So.set(o,g)),g.push({onLoad:e,onError:r})}return o}let l=Co("img");function c(){f(),e&&e(this);let g=So.get(this)||[];for(let p=0;p<g.length;p++){let x=g[p];x.onLoad&&x.onLoad(this)}So.delete(this),s.manager.itemEnd(t)}function u(g){f(),r&&r(g),Oc.remove(`image:${t}`);let p=So.get(this)||[];for(let x=0;x<p.length;x++){let v=p[x];v.onError&&v.onError(g)}So.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Oc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},el=class extends No{constructor(t){super(t)}load(t,e,n,r){let s=new Vn,o=new hu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Uo=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nl=class extends Uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vd=new qe,m0=new it,g0=new it,il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;m0.setFromMatrixPosition(t.matrixWorld),e.position.copy(m0),g0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(g0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===Ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lc=new it,Dc=new yr,mr=new it,rl=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lc,Dc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,mr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lc,Dc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,mr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rs=new it,x0=new fe,y0=new fe,Gn=class extends rl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bd*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yc*2*Math.atan(Math.tan(bd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,x0,y0),e.subVectors(y0,x0)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bd*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qd=class extends il{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Uo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Qd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sl=class extends rl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jd=class extends il{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fo=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},wo=-90,To=1,Oo=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(wo,To,t,e);r.layers=this.layers,this.add(r);let s=new Gn(wo,To,t,e);s.layers=this.layers,this.add(s);let o=new Gn(wo,To,t,e);o.layers=this.layers,this.add(o);let l=new Gn(wo,To,t,e);l.layers=this.layers,this.add(l);let c=new Gn(wo,To,t,e);c.layers=this.layers,this.add(c);let u=new Gn(wo,To,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,f]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let I=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=I,t.setRenderTarget(n,5,r),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,p,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},du=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},If="\\[\\]\\.:\\/",h_=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",d_="[^"+If.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",Pf),p_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),x_=new RegExp("^"+f_+p_+m_+g_+"$"),y_=["material","materials","bones","map"],Nc=["__proto__","constructor","prototype"],tf=class{constructor(t,e,n){let r=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h_,"")}static parseTrackName(t){let e=x_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);y_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nc.includes(n)||Nc.includes(e.objectIndex)||Nc.includes(r)||Nc.includes(s)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=tf;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];V1=new Float32Array(1),Of=class Of{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Of.prototype.isMatrix2=!0;ef=Of;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Ix(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function b_(i){let t=new WeakMap;function e(c,u){let f=c.array,g=c.usage,p=f.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,f,g),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,u,f){let g=u.array,p=u.updateRanges;if(i.bindBuffer(f,c),p.length===0)i.bufferSubData(f,0,g);else{p.sort(r);let x=0;for(let v=1;v<p.length;v++){let I=p[x],m=p[v];m.start<=I.start+I.count+1?I.count=Math.max(I.count,m.start+m.count-I.start):(++x,p[x]=m)}p.length=x+1;for(let v=0,I=p.length;v<I;v++){let m=p[v];i.bufferSubData(f,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}function rh(i,t,e){return new _l(i,{minFilter:Bs,generateMipmaps:t,type:ji,colorSpace:Na,depthBuffer:e})}function Go(i,t,e){return new Ui({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Dn,blending:Fs,depthTest:!1,depthWrite:!1})}function cx(i){return Go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ux(i){return Go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function iS(){return Go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function sS(i,t,e,n,r,s){let o=new ne(0),l=r===!0?0:1,c,u,f=null,g=0,p=null,x=new WeakMap,v=null;function I(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let h=T.mapping;(h===qr||h===ds||h===ll||h===cl)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,h=x.get(E);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(E,h));let R=E.backgroundBlurriness;if(h.texture!==T||h.version!==T.pmremVersion||h.blurriness!==R){let W=T.image;if(!(W&&(T.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;v===null&&(v=new Hf(i)),h.renderTarget=v.fromTexture(T,R,h.renderTarget),h.texture!==T&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),T.addEventListener("dispose",h.onTextureDispose),h.texture=T),h.version=T.pmremVersion,h.blurriness=R}return h.renderTarget.texture}function y(E){let T=!1,h=I(E);h===null?C(o,l):h&&h.isColor&&(C(h,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(E,T){let h=I(T);h&&h.isCubeTexture?(u===void 0&&(u=new un(new ls(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:zs(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,W,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rS.makeRotationFromEuler(T.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Px),u.material.toneMapped=Ee.getTransfer(h.colorSpace)!==ze,(f!==h||g!==h.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=h,g=h.version,p=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new un(new Ka(2,2),new Ui({name:"BackgroundMaterial",uniforms:zs(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(h.colorSpace)!==ze,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||g!==h.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=h,g=h.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function C(E,T){E.getRGB(eh,Cf(i)),e.buffers.color.setClear(eh.r,eh.g,eh.b,T,s)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),l=T,C(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,C(o,l)},render:y,addToRenderList:P,dispose:b}}function oS(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function l(H,X,z,$,w){let st=!1,j=g(H,$,z,X);s!==j&&(s=j,u(s.object)),st=x(H,$,z,w),st&&v(H,$,z,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,b(H,X,z,$),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function c(){return i.createVertexArray()}function u(H){return i.bindVertexArray(H)}function f(H){return i.deleteVertexArray(H)}function g(H,X,z,$){let w=$.wireframe===!0,st=n[X.id];st===void 0&&(st={},n[X.id]=st);let j=H.isInstancedMesh===!0?H.id:0,G=st[j];G===void 0&&(G={},st[j]=G);let J=G[z.id];J===void 0&&(J={},G[z.id]=J);let ut=J[w];return ut===void 0&&(ut=p(c()),J[w]=ut),ut}function p(H){let X=[],z=[],$=[];for(let w=0;w<e;w++)X[w]=0,z[w]=0,$[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:z,attributeDivisors:$,object:H,attributes:{},index:null}}function x(H,X,z,$){let w=s.attributes,st=X.attributes,j=0,G=z.getAttributes();for(let J in G)if(G[J].location>=0){let wt=w[J],Pt=st[J];if(Pt===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(Pt=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(Pt=H.instanceColor)),wt===void 0||wt.attribute!==Pt||Pt&&wt.data!==Pt.data)return!0;j++}return s.attributesNum!==j||s.index!==$}function v(H,X,z,$){let w={},st=X.attributes,j=0,G=z.getAttributes();for(let J in G)if(G[J].location>=0){let wt=st[J];wt===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(wt=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(wt=H.instanceColor));let Pt={};Pt.attribute=wt,wt&&wt.data&&(Pt.data=wt.data),w[J]=Pt,j++}s.attributes=w,s.attributesNum=j,s.index=$}function I(){let H=s.newAttributes;for(let X=0,z=H.length;X<z;X++)H[X]=0}function m(H){y(H,0)}function y(H,X){let z=s.newAttributes,$=s.enabledAttributes,w=s.attributeDivisors;z[H]=1,$[H]===0&&(i.enableVertexAttribArray(H),$[H]=1),w[H]!==X&&(i.vertexAttribDivisor(H,X),w[H]=X)}function P(){let H=s.newAttributes,X=s.enabledAttributes;for(let z=0,$=X.length;z<$;z++)X[z]!==H[z]&&(i.disableVertexAttribArray(z),X[z]=0)}function C(H,X,z,$,w,st,j){j===!0?i.vertexAttribIPointer(H,X,z,w,st):i.vertexAttribPointer(H,X,z,$,w,st)}function b(H,X,z,$){I();let w=$.attributes,st=z.getAttributes(),j=X.defaultAttributeValues;for(let G in st){let J=st[G];if(J.location>=0){let ut=w[G];if(ut===void 0&&(G==="instanceMatrix"&&H.instanceMatrix&&(ut=H.instanceMatrix),G==="instanceColor"&&H.instanceColor&&(ut=H.instanceColor)),ut!==void 0){let wt=ut.normalized,Pt=ut.itemSize,Kt=t.get(ut);if(Kt===void 0)continue;let dt=Kt.buffer,At=Kt.type,qt=Kt.bytesPerElement,bt=At===i.INT||At===i.UNSIGNED_INT||ut.gpuType===xu;if(ut.isInterleavedBufferAttribute){let Ft=ut.data,ae=Ft.isInterleavedBuffer===!0?Ft.stride:Ft.itemSize,sn=ut.offset;if(Ft.isInstancedInterleavedBuffer||Ft.isInstancedBufferAttribute){for(let te=0;te<J.locationSize;te++)y(J.location+te,Ft.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let te=0;te<J.locationSize;te++)m(J.location+te);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let te=0;te<J.locationSize;te++)C(J.location+te,Pt/J.locationSize,At,wt,ae*qt,(sn+Pt/J.locationSize*te)*qt,bt)}else{if(ut.isInstancedBufferAttribute){for(let Ft=0;Ft<J.locationSize;Ft++)y(J.location+Ft,ut.meshPerAttribute);H.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<J.locationSize;Ft++)m(J.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Ft=0;Ft<J.locationSize;Ft++)C(J.location+Ft,Pt/J.locationSize,At,wt,Pt*qt,Pt/J.locationSize*Ft*qt,bt)}}else if(j!==void 0){let wt=j[G];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(J.location,wt);break;case 3:i.vertexAttrib3fv(J.location,wt);break;case 4:i.vertexAttrib4fv(J.location,wt);break;default:i.vertexAttrib1fv(J.location,wt)}}}}P()}function E(){W();for(let H in n){let X=n[H];for(let z in X){let $=X[z];for(let w in $){let st=$[w];for(let j in st)f(st[j].object),delete st[j];delete $[w]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let z in X){let $=X[z];for(let w in $){let st=$[w];for(let j in st)f(st[j].object),delete st[j];delete $[w]}}delete n[H.id]}function h(H){for(let X in n){let z=n[X];for(let $ in z){let w=z[$];if(w[H.id]===void 0)continue;let st=w[H.id];for(let j in st)f(st[j].object),delete st[j];delete w[H.id]}}}function R(H){for(let X in n){let z=n[X],$=H.isInstancedMesh===!0?H.id:0,w=z[$];if(w!==void 0){for(let st in w){let j=w[st];for(let G in j)f(j[G].object),delete j[G];delete w[st]}delete z[$],Object.keys(z).length===0&&delete n[X]}}}function W(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:W,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:h,initAttributes:I,enableAttribute:m,disableUnusedAttributes:P}}function aS(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function lS(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==tr&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let R=h===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==li&&h!==vi&&!R&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(he("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:v,maxTextureSize:I,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:P,maxVaryings:C,maxFragmentUniforms:b,maxSamples:E,samples:T}}function cS(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ji,l=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||n!==0||r;return r=p,n=g.length,x},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,p){e=f(g,p,0)},this.setState=function(g,p,x){let v=g.clippingPlanes,I=g.clipIntersection,m=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!m)s?f(null):u();else{let P=s?0:n,C=P*4,b=y.clippingState||null;c.value=b,b=f(v,p,C,x);for(let E=0;E!==C;++E)b[E]=e[E];y.clippingState=b,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=P}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,p,x,v){let I=g!==null?g.length:0,m=null;if(I!==0){if(m=c.value,v!==!0||m===null){let y=x+I*4,P=p.matrixWorldInverse;l.getNormalMatrix(P),(m===null||m.length<y)&&(m=new Float32Array(y));for(let C=0,b=x;C!==I;++C,b+=4)o.copy(g[C]).applyMatrix4(P,l),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,m}}function mS(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lx}u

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
	`)}function gS(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dx}},`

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
	`)}function xS(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hS}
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
	`)}function yS(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,x=!1){return p==null?null:x?o(p):s(p)}function s(p){if(p&&p.isTexture){let x=p.mapping;if(x===ll||x===cl)if(t.has(p)){let v=t.get(p).texture;return l(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let I=new _l(v.height);return I.fromEquirectangularTexture(i,p),t.set(p,I),p.addEventListener("dispose",u),l(I.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,v=x===ll||x===cl,I=x===qr||x===ds;if(v||I){let m=e.get(p),y=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Wo(i)),m=v?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let P=p.image;return v&&P&&P.height>0||I&&P&&c(P)?(n===null&&(n=new Wo(i)),m=v?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",f),m.texture):null}}}return p}function l(p,x){return x===ll?p.mapping=qr:x===cl&&(p.mapping=ds),p}function c(p){let x=0,v=6;for(let I=0;I<v;I++)p[I]!==void 0&&x++;return x===v}function u(p){let x=p.target;x.removeEventListener("dispose",u);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function f(p){let x=p.target;x.removeEventListener("dispose",f);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function vS(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Di("WebGLRenderer: "+n+" extension not supported."),r}}}function _S(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function l(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",l),delete r[v.id],o.unregister(v);let I=s.get(v);I&&(t.remove(I),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function u(v,I){return r[I.id]!==void 0||(I.addEventListener("dispose",l),r[I.id]=new WeakRef(I),o.register(I,I.id,I),e.memory.geometries++),I}function f(v){let I=v.attributes;for(let m in I)t.update(I[m],i.ARRAY_BUFFER)}function g(v){let I=v.index,m=v.attributes.position,y=0;if(m===void 0)return;let P=I!==null?I.count:m.count-1,C=m.count>=65535?za:ka,b=new C(Math.ceil(P/3)*6,1),E=b.array;if(I!==null){let h=I.array;y=I.version;for(let R=0,W=0;R<P;R+=3){let N=h[R+0],H=h[R+1],X=h[R+2];E[W++]=N,E[W++]=H,E[W++]=H,E[W++]=X,E[W++]=X,E[W++]=N}}else{y=m.version;for(let h=0,R=0;h<P;h+=3){let W=h+0,N=h+1,H=h+2;E[R++]=W,E[R++]=N,E[R++]=N,E[R++]=H,E[R++]=H,E[R++]=W}}b.version=y;let T=s.get(v);T&&t.remove(T),s.set(v,b)}function p(v){let I=s.get(v);if(I){let m=v.index;m!==null&&I.version<m.version&&g(v)}else g(v);return s.get(v)}function x(){for(let v in r){let I=r[v].deref();I!==void 0&&c(I)}}return{get:u,update:f,getWireframeAttribute:p,dispose:x}}function bS(i,t,e){let n;function r(g){n=g}let s,o;function l(g){s=g.type,o=g.bytesPerElement}function c(g,p){i.drawElements(n,p,s,g*o),e.update(p,n,1)}function u(g,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,g*o,x),e.update(p,n,x))}function f(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,g,0,x);let I=0;for(let m=0;m<x;m++)I+=p[m];e.update(I,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function MS(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function SS(i,t,e){let n=new WeakMap,r=new Ke;function s(o,l,c){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=f!==void 0?f.length:0,p=n.get(l);if(p===void 0||p.count!==g){let W=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",W)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,I=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],C=0;x===!0&&(C=1),v===!0&&(C=2),I===!0&&(C=3);let b=l.attributes.position.count*C,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*g),h=new Fa(T,b,E,g);h.type=vi,h.needsUpdate=!0;let R=C*4;for(let N=0;N<g;N++){let H=m[N],X=y[N],z=P[N],$=b*E*4*N;for(let w=0;w<H.count;w++){let st=w*R;x===!0&&(r.fromBufferAttribute(H,w),T[$+st+0]=r.x,T[$+st+1]=r.y,T[$+st+2]=r.z,T[$+st+3]=0),v===!0&&(r.fromBufferAttribute(X,w),T[$+st+4]=r.x,T[$+st+5]=r.y,T[$+st+6]=r.z,T[$+st+7]=0),I===!0&&(r.fromBufferAttribute(z,w),T[$+st+8]=r.x,T[$+st+9]=r.y,T[$+st+10]=r.z,T[$+st+11]=z.itemSize===4?r.w:1)}}p={count:g,texture:h,size:new fe(b,E)},n.set(l,p),l.addEventListener("dispose",W)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let I=0;I<u.length;I++)x+=u[I];let v=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function wS(i,t,e,n,r){let s=new WeakMap;function o(u){let f=r.render.frame,g=u.geometry,p=t.get(u,g);if(s.get(p)!==f&&(t.update(p),s.set(p,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let x=u.skeleton;s.get(x)!==f&&(x.update(),s.set(x,f))}return p}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}function ES(i,t,e,n,r,s){let o=new xi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new Ni;f.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _n([0,2,0,0,2,0],2));let g=new jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new un(f,g),x=new sl(-1,1,1,-1,0,1),v=null,I=null,m=!1,y,P=null,C=[],b=!1,E=performance.now();this.setSize=function(T,h){o.setSize(T,h),l!==null&&l.setSize(T,h),c!==null&&c.setSize(T,h);for(let R=0;R<C.length;R++){let W=C[R];W.setSize&&W.setSize(T,h)}},this.setEffects=function(T){C=T,b=C.length>0&&C[0].isRenderPass===!0;let h=o.width,R=o.height;C.length>0&&l===null&&(l=new xi(h,R,{type:ji,depthBuffer:!1,stencilBuffer:!1}),c=new xi(h,R,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let W=r===!0&&C.some(N=>N.needsDepthTexture===!0);W!==(o.depthTexture!==null)&&(W===!0&&u===null&&(u=new Vr(h,R),s===!0&&(u.format=wr,u.type=ks)),o.dispose(),o.depthTexture=W?u:null,o.resolveDepthBuffer=W,o.storeMultisampledDepthBuffer=W);for(let N=0;N<C.length;N++){let H=C[N];H.setSize&&H.setSize(h,R),W&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(u)}},this.begin=function(T,h){if(m||T.toneMapping===Sr&&C.length===0)return!1;if(P=h,h!==null){let R=h.width,W=h.height;(o.width!==R||o.height!==W)&&this.setSize(R,W)}return b===!1&&T.setRenderTarget(o),y=T.toneMapping,T.toneMapping=Sr,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=y,m=!0;let h=performance.now(),R=(h-E)/1e3;E=h;let W=o,N=l;for(let H=0;H<C.length;H++){let X=C[H];X.enabled!==!1&&(X.render(T,N,W,R),X.needsSwap!==!1&&(W=N,N=N===l?c:l))}if(v!==T.outputColorSpace||I!==T.toneMapping){v=T.outputColorSpace,I=T.toneMapping,g.defines={},Ee.getTransfer(v)===ze&&(g.defines.SRGB_TRANSFER="");let H=TS[I];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=W.texture,T.setRenderTarget(P),T.render(p,x),P=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),g.dispose()}}function Vo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=fx[r];if(s===void 0&&(s=new Float32Array(r),fx[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oh(i,t){let e=px[t];e===void 0&&(e=new Int32Array(t),px[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function AS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function RS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function CS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function IS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function PS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;xx.set(n),i.uniformMatrix2fv(this.addr,!1,xx),Mn(e,n)}}function LS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;gx.set(n),i.uniformMatrix3fv(this.addr,!1,gx),Mn(e,n)}}function DS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;mx.set(n),i.uniformMatrix4fv(this.addr,!1,mx),Mn(e,n)}}function NS(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function US(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function FS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function OS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function BS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function zS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function HS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function ah(i){return i.version===0&&(i.compareFunction=Tf,i.needsUpdate=!0),i}function WS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ah(Ux):s=Nx,e.setTexture2D(t||s,r)}function GS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Bx,r)}function VS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ah(Fx):s=kx,e.setTextureCube(t||s,r)}function XS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ox,r)}function qS(i){switch(i){case 5126:return AS;case 35664:return RS;case 35665:return CS;case 35666:return IS;case 35674:return PS;case 35675:return LS;case 35676:return DS;case 5124:case 35670:return NS;case 35667:case 35671:return US;case 35668:case 35672:return FS;case 35669:case 35673:return OS;case 5125:return BS;case 36294:return kS;case 36295:return zS;case 36296:return HS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return XS}}function YS(i,t){i.uniform1fv(this.addr,t)}function $S(i,t){let e=Vo(t,this.size,2);i.uniform2fv(this.addr,e)}function ZS(i,t){let e=Vo(t,this.size,3);i.uniform3fv(this.addr,e)}function JS(i,t){let e=Vo(t,this.size,4);i.uniform4fv(this.addr,e)}function KS(i,t){let e=Vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function QS(i,t){let e=Vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jS(i,t){let e=Vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tw(i,t){i.uniform1iv(this.addr,t)}function ew(i,t){i.uniform2iv(this.addr,t)}function nw(i,t){i.uniform3iv(this.addr,t)}function iw(i,t){i.uniform4iv(this.addr,t)}function rw(i,t){i.uniform1uiv(this.addr,t)}function sw(i,t){i.uniform2uiv(this.addr,t)}function ow(i,t){i.uniform3uiv(this.addr,t)}function aw(i,t){i.uniform4uiv(this.addr,t)}function lw(i,t,e){let n=this.cache,r=t.length,s=oh(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=ah(Ux):o=Nx;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function cw(i,t,e){let n=this.cache,r=t.length,s=oh(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Bx,s[o])}function uw(i,t,e){let n=this.cache,r=t.length,s=oh(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ah(Fx):o=kx;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function hw(i,t,e){let n=this.cache,r=t.length,s=oh(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ox,s[o])}function dw(i){switch(i){case 5126:return YS;case 35664:return $S;case 35665:return ZS;case 35666:return JS;case 35674:return KS;case 35675:return QS;case 35676:return jS;case 5124:case 35670:return tw;case 35667:case 35671:return ew;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return sw;case 36295:return ow;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return hw}}function yx(i,t){i.seq.push(t),i.map[t.id]=t}function fw(i,t,e){let n=i.name,r=n.length;for(kf.lastIndex=0;;){let s=kf.exec(n),o=kf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){yx(e,u===void 0?new Wf(l,i,t):new Gf(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Vf(l),yx(e,g)),e=g}}}function vx(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function gw(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function xw(i){Ee._getMatrix(_x,Ee.workingColorSpace,i);let t=`mat3( ${_x.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Ua:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+gw(i.getShaderSource(t),l)}else return s}function yw(i,t){let e=xw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function _w(i,t){let e=vw[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function bw(){Ee.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function Sw(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ww(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function vl(i){return i!==""}function Mx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sx(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Xf(i){return i.replace(Tw,Ew)}function Ew(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xf(e)}function wx(i){return i.replace(Aw,Rw)}function Rw(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tx(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Iw(i){return Cw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Lw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Nw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dw[i.combine]||"ENVMAP_BLENDING_NONE"}function Uw(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=Iw(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Lw(e),g=Nw(e),p=Mw(e),x=Sw(s),v=r.createProgram(),I,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vl).join(`
`),I.length>0&&(I+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vl).join(`
`),m.length>0&&(m+=`
`)):(I=[Tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),m=[Tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sr?"#define TONE_MAPPING":"",e.toneMapping!==Sr?_e.tonemapping_pars_fragment:"",e.toneMapping!==Sr?_w("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,yw("linearToOutputTexel",e.outputColorSpace),bw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vl).join(`
`)),o=Xf(o),o=Mx(o,e),o=Sx(o,e),l=Xf(l),l=Mx(l,e),l=Sx(l,e),o=wx(o),l=wx(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,I=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,m=["#define varying in",e.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let P=y+I+o,C=y+m+l,b=vx(r,r.VERTEX_SHADER,P),E=vx(r,r.FRAGMENT_SHADER,C);r.attachShader(v,b),r.attachShader(v,E),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(N){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(v)||"",X=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(E)||"",$=H.trim(),w=X.trim(),st=z.trim(),j=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,E);else{let J=bx(r,b,"vertex"),ut=bx(r,E,"fragment");ce("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+J+`
`+ut)}else $!==""?he("WebGLProgram: Program Info Log:",$):(w===""||st==="")&&(G=!1);G&&(N.diagnostics={runnable:j,programLog:$,vertexShader:{log:w,prefix:I},fragmentShader:{log:st,prefix:m}})}r.deleteShader(b),r.deleteShader(E),h=new Ho(r,v),R=ww(r,v)}let h;this.getUniforms=function(){return h===void 0&&T(this),h};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=r.getProgramParameter(v,pw)),W},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}function Ow(i){return i===fs||i===pl||i===ml}function Bw(i,t,e,n,r,s){let o=new Oa,l=new qf,c=new Set,u=[],f=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return c.add(h),h===0?"uv":`uv${h}`}function v(h,R,W,N,H,X){let z=N.fog,$=H.geometry,w=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,st=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,j=t.get(h.envMap||w,st),G=p[h.type],J=n.precision;h.precision!==null&&(J=n.getMaxPrecision(h.precision),J!==h.precision&&he("WebGLProgram.getParameters:",h.precision,"not supported, using",J,"instead."));let ut=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,wt=ut!==void 0?ut.length:0,Pt=0;$.morphAttributes.position!==void 0&&(Pt=1),$.morphAttributes.normal!==void 0&&(Pt=2),$.morphAttributes.color!==void 0&&(Pt=3);let Kt,dt,At,qt;if(G){let Ct=Er[G];Kt=Ct.vertexShader,dt=Ct.fragmentShader}else{Kt=h.vertexShader,dt=h.fragmentShader;let Ct=l.getVertexShaderStage(h),ye=l.getFragmentShaderStage(h);l.update(h,Ct,ye),At=Ct.id,qt=ye.id}let bt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),ae=H.isInstancedMesh===!0,sn=H.isBatchedMesh===!0,te=!!h.map,Ue=!!h.matcap,Ht=!!j,Me=Ht&&j.isPMREMTexture===!0,Le=!!h.aoMap,Fe=!!h.lightMap,Un=!!h.bumpMap&&h.wireframe===!1,He=!!h.normalMap,Fn=!!h.displacementMap,pn=!!h.emissiveMap,Yn=!!h.metalnessMap,$n=!!h.roughnessMap,ti=h.anisotropy>0,V=h.clearcoat>0,Rn=h.diffuseRoughness>0,Ye=h.dispersion>0,Oe=h.retroreflectivity>0,Et=h.iridescence>0,$e=h.sheen>0,ee=h.transmission>0,le=ti&&!!h.anisotropyMap,D=V&&!!h.clearcoatMap,M=V&&!!h.clearcoatNormalMap,K=V&&!!h.clearcoatRoughnessMap,gt=Rn&&!!h.diffuseRoughnessMap,mt=Et&&!!h.iridescenceMap,yt=Et&&!!h.iridescenceThicknessMap,Rt=$e&&!!h.sheenColorMap,at=$e&&!!h.sheenRoughnessMap,ht=!!h.specularMap,Tt=!!h.specularColorMap,Yt=!!h.specularIntensityMap,U=ee&&!!h.transmissionMap,lt=ee&&!!h.thicknessMap,vt=!!h.gradientMap,Mt=!!h.alphaMap,Lt=h.alphaTest>0,Nt=!!h.alphaHash,ie=!!h.extensions,pt=Sr;h.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let xe=Me?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Gt={shaderID:G,shaderType:h.type,shaderName:h.name,vertexShader:Kt,fragmentShader:dt,defines:h.defines,customVertexShaderID:At,customFragmentShaderID:qt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:J,batching:sn,batchingColor:sn&&H._colorsTexture!==null,instancing:ae,instancingColor:ae&&H.instanceColor!==null,instancingMorph:ae&&H.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:te,matcap:Ue,envMap:Ht,envMapMode:Ht&&j.mapping,envMapPMREM:Me,envMapMaxLod:Me?xe.length-1:null,envMapSize:Me?xe[0].width:null,aoMap:Le,lightMap:Fe,bumpMap:Un,normalMap:He,displacementMap:Fn,emissiveMap:pn,normalMapObjectSpace:He&&h.normalMapType===G0,normalMapTangentSpace:He&&h.normalMapType===gl,packedNormalMap:He&&h.normalMapType===gl&&Ow(h.normalMap.format),metalnessMap:Yn,roughnessMap:$n,anisotropy:ti,anisotropyMap:le,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:Rn,diffuseRoughnessMap:gt,dispersion:Ye,retroreflection:Oe,iridescence:Et,iridescenceMap:mt,iridescenceThicknessMap:yt,sheen:$e,sheenColorMap:Rt,sheenRoughnessMap:at,specularMap:ht,specularColorMap:Tt,specularIntensityMap:Yt,transmission:ee,transmissionMap:U,thicknessMap:lt,gradientMap:vt,opaque:h.transparent===!1&&h.blending===ko&&h.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:Nt,combine:h.combine,mapUv:te&&x(h.map.channel),aoMapUv:Le&&x(h.aoMap.channel),lightMapUv:Fe&&x(h.lightMap.channel),bumpMapUv:Un&&x(h.bumpMap.channel),normalMapUv:He&&x(h.normalMap.channel),displacementMapUv:Fn&&x(h.displacementMap.channel),emissiveMapUv:pn&&x(h.emissiveMap.channel),metalnessMapUv:Yn&&x(h.metalnessMap.channel),roughnessMapUv:$n&&x(h.roughnessMap.channel),anisotropyMapUv:le&&x(h.anisotropyMap.channel),clearcoatMapUv:D&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:M&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:at&&x(h.sheenRoughnessMap.channel),specularMapUv:ht&&x(h.specularMap.channel),specularColorMapUv:Tt&&x(h.specularColorMap.channel),specularIntensityMapUv:Yt&&x(h.specularIntensityMap.channel),transmissionMapUv:U&&x(h.transmissionMap.channel),thicknessMapUv:lt&&x(h.thicknessMap.channel),alphaMapUv:Mt&&x(h.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(He||ti),vertexNormals:!!$.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(te||Mt),fog:!!z,useFog:h.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||$.attributes.normal===void 0&&He===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ft,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:te&&h.map.isVideoTexture===!0&&Ee.getTransfer(h.map.colorSpace)===ze,decodeVideoTextureEmissive:pn&&h.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(h.emissiveMap.colorSpace)===ze,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Nn,flipSided:h.side===Dn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ie&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&h.extensions.multiDraw===!0||sn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function I(h){let R=[];if(h.shaderID?R.push(h.shaderID):(R.push(h.customVertexShaderID),R.push(h.customFragmentShaderID)),h.defines!==void 0)for(let W in h.defines)R.push(W),R.push(h.defines[W]);return h.isRawShaderMaterial===!1&&(m(R,h),y(R,h)),R.push(h.customProgramCacheKey),R.join()}function m(h,R){h.push(R.precision),h.push(R.outputColorSpace),h.push(R.envMapMode),h.push(R.envMapPMREM),h.push(R.envMapMaxLod),h.push(R.envMapSize),h.push(R.mapUv),h.push(R.alphaMapUv),h.push(R.lightMapUv),h.push(R.aoMapUv),h.push(R.bumpMapUv),h.push(R.normalMapUv),h.push(R.displacementMapUv),h.push(R.emissiveMapUv),h.push(R.metalnessMapUv),h.push(R.roughnessMapUv),h.push(R.anisotropyMapUv),h.push(R.clearcoatMapUv),h.push(R.clearcoatNormalMapUv),h.push(R.clearcoatRoughnessMapUv),h.push(R.diffuseRoughnessMapUv),h.push(R.iridescenceMapUv),h.push(R.iridescenceThicknessMapUv),h.push(R.sheenColorMapUv),h.push(R.sheenRoughnessMapUv),h.push(R.specularMapUv),h.push(R.specularColorMapUv),h.push(R.specularIntensityMapUv),h.push(R.transmissionMapUv),h.push(R.thicknessMapUv),h.push(R.combine),h.push(R.fogExp2),h.push(R.sizeAttenuation),h.push(R.morphTargetsCount),h.push(R.numSunLights),h.push(R.numDirLights),h.push(R.numPointLights),h.push(R.numSpotLights),h.push(R.numSpotLightMaps),h.push(R.numHemiLights),h.push(R.numRectAreaLights),h.push(R.numSunLightShadows),h.push(R.numDirLightShadows),h.push(R.numPointLightShadows),h.push(R.numSpotLightShadows),h.push(R.numSpotLightShadowsWithMaps),h.push(R.numLightProbeGrids),h.push(R.shadowMapType),h.push(R.toneMapping),h.push(R.numClippingPlanes),h.push(R.numClipIntersection),h.push(R.depthPacking)}function y(h,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function P(h){let R=p[h.type],W;if(R){let N=Er[R];W=ox.clone(N.uniforms)}else W=h.uniforms;return W}function C(h,R){let W=f.get(R);return W!==void 0?++W.usedTimes:(W=new Uw(i,R,h,r),u.push(W),f.set(R,W)),W}function b(h){if(--h.usedTimes===0){let R=u.indexOf(h);u[R]=u[u.length-1],u.pop(),f.delete(h.cacheKey),h.destroy()}}function E(h){l.remove(h)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:I,getUniforms:P,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:T}}function kw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function zw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ex(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ax(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,v,I,m,y){let P=i[t];return P===void 0?(P={id:p.id,object:p,geometry:x,material:v,materialVariant:o(p),groupOrder:I,renderOrder:p.renderOrder,z:m,group:y},i[t]=P):(P.id=p.id,P.object=p,P.geometry=x,P.material=v,P.materialVariant=o(p),P.groupOrder=I,P.renderOrder=p.renderOrder,P.z=m,P.group=y),t++,P}function c(p,x,v,I,m,y,P){P.reversedDepth===!0&&(m=-m);let C=l(p,x,v,I,m,y);v.transmission>0?n.push(C):v.transparent===!0?r.push(C):e.push(C)}function u(p,x,v,I,m,y){let P=l(p,x,v,I,m,y);v.transmission>0?n.unshift(P):v.transparent===!0?r.unshift(P):e.unshift(P)}function f(p,x){e.length>1&&e.sort(p||zw),n.length>1&&n.sort(x||Ex),r.length>1&&r.sort(x||Ex)}function g(){for(let p=t,x=i.length;p<x;p++){let v=i[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:f}}function Hw(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Ax,i.set(n,[o])):r>=s.length?(o=new Ax,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ww(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new ne};break;case"SpotLight":e={position:new it,direction:new it,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Gw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Xw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qw(i){let t=new Ww,e=Gw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new qe,o=new qe;function l(u){let f=0,g=0,p=0,x=0,v=0,I=0,m=0,y=0,P=0,C=0,b=0,E=0,T=0,h=0,R=0,W=0;u.sort(Xw);for(let H=0,X=u.length;H<X;H++){let z=u[H],$=z.color,w=z.intensity,st=z.distance,j=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===fs?j=z.shadow.map.texture:j=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=$.r*w,g+=$.g*w,p+=$.b*w;else if(z.isSunLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,ut=e.get(z);ut.shadowIntensity=J.intensity,ut.shadowBias=J.bias,ut.shadowNormalBias=J.normalBias,ut.shadowRadius=J.radius,ut.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[v]=ut,n.sunShadowMap[v]=j;let wt=J.getViewportCount();for(let Pt=0;Pt<wt;Pt++)n.sunShadowMatrix[I+Pt]=J.getMatrix(Pt),n.sunShadowCascade[I+Pt]=J._cascadeData[Pt];I+=wt,v++}n.sun[x]=G,x++}else if(z.isDirectionalLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,ut=e.get(z);ut.shadowIntensity=J.intensity,ut.shadowBias=J.bias,ut.shadowNormalBias=J.normalBias,ut.shadowRadius=J.radius,ut.shadowMapSize=J.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=z.shadow.matrix,E++}n.directional[m]=G,m++}else if(z.isSpotLight){let G=t.get(z);G.position.setFromMatrixPosition(z.matrixWorld),G.color.copy($).multiplyScalar(w),G.distance=st,G.coneCos=Math.cos(z.angle),G.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),G.decay=z.decay,n.spot[P]=G;let J=z.shadow;if(z.map&&(n.spotLightMap[R]=z.map,R++,J.updateMatrices(z),z.castShadow&&W++),n.spotLightMatrix[P]=J.matrix,z.castShadow){let ut=e.get(z);ut.shadowIntensity=J.intensity,ut.shadowBias=J.bias,ut.shadowNormalBias=J.normalBias,ut.shadowRadius=J.radius,ut.shadowMapSize=J.mapSize,n.spotShadow[P]=ut,n.spotShadowMap[P]=j,h++}P++}else if(z.isRectAreaLight){let G=t.get(z);G.color.copy($).multiplyScalar(w),G.halfWidth.set(z.width*.5,0,0),G.halfHeight.set(0,z.height*.5,0),n.rectArea[C]=G,C++}else if(z.isPointLight){let G=t.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),G.distance=z.distance,G.decay=z.decay,z.castShadow){let J=z.shadow,ut=e.get(z);ut.shadowIntensity=J.intensity,ut.shadowBias=J.bias,ut.shadowNormalBias=J.normalBias,ut.shadowRadius=J.radius,ut.shadowMapSize=J.mapSize,ut.shadowCameraNear=J.camera.near,ut.shadowCameraFar=J.camera.far,n.pointShadow[y]=ut,n.pointShadowMap[y]=j,n.pointShadowMatrix[y]=z.shadow.matrix,T++}n.point[y]=G,y++}else if(z.isHemisphereLight){let G=t.get(z);G.skyColor.copy(z.color).multiplyScalar(w),G.groundColor.copy(z.groundColor).multiplyScalar(w),n.hemi[b]=G,b++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=p;let N=n.hash;(N.sunLength!==x||N.directionalLength!==m||N.pointLength!==y||N.spotLength!==P||N.rectAreaLength!==C||N.hemiLength!==b||N.numSunShadows!==v||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==h||N.numSpotMaps!==R)&&(n.sun.length=x,n.directional.length=m,n.spot.length=P,n.rectArea.length=C,n.point.length=y,n.hemi.length=b,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=I,n.sunShadowCascade.length=I,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+R-W,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=W,N.sunLength=x,N.directionalLength=m,N.pointLength=y,N.spotLength=P,N.rectAreaLength=C,N.hemiLength=b,N.numSunShadows=v,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=h,N.numSpotMaps=R,n.version=Vw++)}function c(u,f){let g=0,p=0,x=0,v=0,I=0,m=0,y=f.matrixWorldInverse;for(let P=0,C=u.length;P<C;P++){let b=u[P];if(b.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(y),g++}else if(b.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(y),p++}else if(b.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(y),v++}else if(b.isRectAreaLight){let E=n.rectArea[I];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(y),o.identity(),s.copy(b.matrixWorld),s.premultiply(y),o.extractRotation(s),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),I++}else if(b.isPointLight){let E=n.point[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(y),x++}else if(b.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:n}}function Rx(i){let t=new qw(i),e=[],n=[],r=[];function s(g){f.camera=g,e.length=0,n.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function u(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Yw(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new Rx(i),t.set(r,[l])):s>=o.length?(l=new Rx(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function Qw(i,t,e){let n=new as,r=new fe,s=new fe,o=new Ke,l=new tu,c=new eu,u={},f=e.maxTextureSize,g={[Mr]:Dn,[Dn]:Mr,[Nn]:Nn},p=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:$w,fragmentShader:Zw}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Ni;v.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new un(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let y=this.type;this.render=function(T,h,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===pu&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ol);let W=i.getRenderTarget(),N=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Fs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=y!==this.type;z&&h.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(w=>w.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,w=T.length;$<w;$++){let st=T[$],j=st.shadow;if(j===void 0){he("WebGLShadowMap:",st,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let G=j.getFrameExtents();r.multiply(G),s.copy(j.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,j.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,j.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=J,j.map===null||z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Bo){if(st.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new xi(r.x,r.y,{format:fs,type:ji,minFilter:jn,magFilter:jn,generateMipmaps:!1}),j.map.texture.name=st.name+".shadowMap",j.map.depthTexture=new Vr(r.x,r.y,vi),j.map.depthTexture.name=st.name+".shadowMapDepth",j.map.depthTexture.format=gr,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=cn,j.map.depthTexture.magFilter=cn}else st.isPointLight?(j.map=new _l(r.x),j.map.depthTexture=new Xa(r.x,Qi)):(j.map=new xi(r.x,r.y),j.map.depthTexture=new Vr(r.x,r.y,Qi)),j.map.depthTexture.name=st.name+".shadowMap",j.map.depthTexture.format=gr,this.type===ol?(j.map.depthTexture.compareFunction=J?wf:Sf,j.map.depthTexture.minFilter=jn,j.map.depthTexture.magFilter=jn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=cn,j.map.depthTexture.magFilter=cn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);let ut=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();st.isPointLight!==!0&&j.updateMatrices(st,R);let wt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:R.layers;for(let Pt=0;Pt<ut;Pt++){let Kt=j.getCamera(Pt);if(st.isPointLight){let dt=j.camera,At=j.matrix,qt=st.distance||dt.far;qt!==dt.far&&(dt.far=qt,dt.updateProjectionMatrix()),yl.setFromMatrixPosition(st.matrixWorld),dt.position.copy(yl),zf.copy(dt.position),zf.add(Jw[Pt]),dt.up.copy(Kw[Pt]),dt.lookAt(zf),dt.updateMatrixWorld(),At.makeTranslation(-yl.x,-yl.y,-yl.z),Cx.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Cx,dt.coordinateSystem,dt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(j.map),i.clear());let dt=j.getViewport(Pt);o.set(s.x*dt.x,s.y*dt.y,s.x*dt.z,s.y*dt.w),X.viewport(o)}n=j.getFrustum(Pt),b(h,R,Kt,st,wt,this.type)}j.isPointLightShadow!==!0&&this.type===Bo&&P(j,R),j.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(W,N,H)};function P(T,h){let R=t.update(I);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new xi(r.x,r.y,{format:fs,type:ji}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(h,null,R,p,I,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(h,null,R,x,I,null)}function C(T,h,R,W){let N=null,H=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)N=H;else if(N=R.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let X=N.uuid,z=h.uuid,$=u[X];$===void 0&&($={},u[X]=$);let w=$[z];w===void 0&&(w=N.clone(),$[z]=w,h.addEventListener("dispose",E)),N=w}if(N.visible=h.visible,N.wireframe=h.wireframe,W===Bo?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:g[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,R.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let X=i.properties.get(N);X.light=R}return N}function b(T,h,R,W,N,H){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Bo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let $=t.update(T),w=T.material;if(Array.isArray(w)){let st=$.groups;for(let j=0,G=st.length;j<G;j++){let J=st[j],ut=w[J.materialIndex];if(ut&&ut.visible){let wt=C(T,ut,W,H);T.onBeforeShadow(i,T,h,R,$,wt,J),i.renderBufferDirect(R,null,$,wt,T,J),T.onAfterShadow(i,T,h,R,$,wt,J)}}}else if(w.visible){let st=C(T,w,W,H);T.onBeforeShadow(i,T,h,R,$,st,null),i.renderBufferDirect(R,null,$,st,T,null),T.onAfterShadow(i,T,h,R,$,st,null)}}let z=T.children;for(let $=0,w=z.length;$<w;$++)b(z[$],h,R,W,N,H)}function E(T){T.target.removeEventListener("dispose",E);for(let R in u){let W=u[R],N=T.target.uuid;N in W&&(W[N].dispose(),delete W[N])}}}function jw(i,t){function e(){let U=!1,lt=new Ke,vt=null,Mt=new Ke(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!U&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Nt,ie,pt,xe){xe===!0&&(Lt*=pt,Nt*=pt,ie*=pt),lt.set(Lt,Nt,ie,pt),Mt.equals(lt)===!1&&(i.clearColor(Lt,Nt,ie,pt),Mt.copy(lt))},reset:function(){U=!1,vt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,vt=null,Mt=null,Lt=null;return{setReversed:function(Nt){if(lt!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),lt=Nt;let pt=Lt;Lt=null,this.setClear(pt)}},getReversed:function(){return lt},setTest:function(Nt){Nt?Ft(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!U&&(i.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(lt&&(Nt=tx[Nt]),Mt!==Nt){switch(Nt){case Bc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case Ao:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,lt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){U=!1,vt=null,Mt=null,Lt=null,lt=!1}}}function r(){let U=!1,lt=null,vt=null,Mt=null,Lt=null,Nt=null,ie=null,pt=null,xe=null;return{setTest:function(Gt){U||(Gt?Ft(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Gt){lt!==Gt&&!U&&(i.stencilMask(Gt),lt=Gt)},setFunc:function(Gt,Ct,ye){(vt!==Gt||Mt!==Ct||Lt!==ye)&&(i.stencilFunc(Gt,Ct,ye),vt=Gt,Mt=Ct,Lt=ye)},setOp:function(Gt,Ct,ye){(Nt!==Gt||ie!==Ct||pt!==ye)&&(i.stencilOp(Gt,Ct,ye),Nt=Gt,ie=Ct,pt=ye)},setLocked:function(Gt){U=Gt},setClear:function(Gt){xe!==Gt&&(i.clearStencil(Gt),xe=Gt)},reset:function(){U=!1,lt=null,vt=null,Mt=null,Lt=null,Nt=null,ie=null,pt=null,xe=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,f={},g={},p={},x=new WeakMap,v=[],I=null,m=!1,y=null,P=null,C=null,b=null,E=null,T=null,h=null,R=new ne(0,0,0),W=0,N=!1,H=null,X=null,z=null,$=null,w=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,G=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(J)[1]),j=G>=1):J.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),j=G>=2);let ut=null,wt={},Pt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),dt=new Ke().fromArray(Pt),At=new Ke().fromArray(Kt);function qt(U,lt,vt,Mt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(U,Nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<vt;ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(lt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let bt={};bt[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ft(i.DEPTH_TEST),o.setFunc(Ao),He(!1),Fn(nf),Ft(i.CULL_FACE),Fe(Fs);function Ft(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ae(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function sn(U,lt){return U===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===lt&&p[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),p[i.DRAW_FRAMEBUFFER]=lt,p[i.READ_FRAMEBUFFER]=lt,!0):p[U]===lt?!1:(i.bindFramebuffer(U,lt),p[U]=lt,!0)}function te(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),p[U]||null}function Ue(U,lt){let vt=v,Mt=!1;if(U){vt=x.get(lt),vt===void 0&&(vt=[],x.set(lt,vt));let Lt=U.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,ie=Lt.length;Nt<ie;Nt++)vt[Nt]=i.COLOR_ATTACHMENT0+Nt;vt.length=Lt.length,Mt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(vt)}function Ht(U){return I!==U?(i.useProgram(U),I=U,!0):!1}let Me={[Os]:i.FUNC_ADD,[M0]:i.FUNC_SUBTRACT,[S0]:i.FUNC_REVERSE_SUBTRACT};Me[w0]=i.MIN,Me[T0]=i.MAX;let Le={[E0]:i.ZERO,[A0]:i.ONE,[R0]:i.SRC_COLOR,[af]:i.SRC_ALPHA,[N0]:i.SRC_ALPHA_SATURATE,[L0]:i.DST_COLOR,[I0]:i.DST_ALPHA,[C0]:i.ONE_MINUS_SRC_COLOR,[lf]:i.ONE_MINUS_SRC_ALPHA,[D0]:i.ONE_MINUS_DST_COLOR,[P0]:i.ONE_MINUS_DST_ALPHA,[U0]:i.CONSTANT_COLOR,[F0]:i.ONE_MINUS_CONSTANT_COLOR,[O0]:i.CONSTANT_ALPHA,[B0]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(U,lt,vt,Mt,Lt,Nt,ie,pt,xe,Gt){if(U===Fs){m===!0&&(ae(i.BLEND),m=!1);return}if(m===!1&&(Ft(i.BLEND),m=!0),U!==b0){if(U!==y||Gt!==N){if((P!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),P=Os,E=Os),Gt)switch(U){case ko:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFunc(i.ONE,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",U);break}else switch(U){case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sf:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case of:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",U);break}C=null,b=null,T=null,h=null,R.set(0,0,0),W=0,y=U,N=Gt}return}Lt=Lt||lt,Nt=Nt||vt,ie=ie||Mt,(lt!==P||Lt!==E)&&(i.blendEquationSeparate(Me[lt],Me[Lt]),P=lt,E=Lt),(vt!==C||Mt!==b||Nt!==T||ie!==h)&&(i.blendFuncSeparate(Le[vt],Le[Mt],Le[Nt],Le[ie]),C=vt,b=Mt,T=Nt,h=ie),(pt.equals(R)===!1||xe!==W)&&(i.blendColor(pt.r,pt.g,pt.b,xe),R.copy(pt),W=xe),y=U,N=!1}function Un(U,lt){U.side===Nn?ae(i.CULL_FACE):Ft(i.CULL_FACE);let vt=U.side===Dn;lt&&(vt=!vt),He(vt),U.blending===ko&&U.transparent===!1?Fe(Fs):Fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Mt=U.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(U){H!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),H=U)}function Fn(U){U!==v0?(Ft(i.CULL_FACE),U!==X&&(U===nf?i.cullFace(i.BACK):U===_0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),X=U}function pn(U){U!==z&&(j&&i.lineWidth(U),z=U)}function Yn(U,lt,vt){U?(Ft(i.POLYGON_OFFSET_FILL),($!==lt||w!==vt)&&($=lt,w=vt,o.getReversed()&&(lt=-lt,vt=-vt),i.polygonOffset(lt,vt))):ae(i.POLYGON_OFFSET_FILL)}function $n(U){U?Ft(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function ti(U){U===void 0&&(U=i.TEXTURE0+st-1),ut!==U&&(i.activeTexture(U),ut=U)}function V(U,lt,vt){vt===void 0&&(ut===null?vt=i.TEXTURE0+st-1:vt=ut);let Mt=wt[vt];Mt===void 0&&(Mt={type:void 0,texture:void 0},wt[vt]=Mt),(Mt.type!==U||Mt.texture!==lt)&&(ut!==vt&&(i.activeTexture(vt),ut=vt),i.bindTexture(U,lt||bt[U]),Mt.type=U,Mt.texture=lt)}function Rn(){let U=wt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Oe(){try{i.compressedTexImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Et(){try{i.texSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function $e(){try{i.texSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function D(){try{i.texStorage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function K(){try{i.texImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function gt(){try{i.texImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function mt(U){return g[U]!==void 0?g[U]:i.getParameter(U)}function yt(U,lt){g[U]!==lt&&(i.pixelStorei(U,lt),g[U]=lt)}function Rt(U){dt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),dt.copy(U))}function at(U){At.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function ht(U,lt){let vt=u.get(lt);vt===void 0&&(vt=new WeakMap,u.set(lt,vt));let Mt=vt.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(lt,U.name),i.uniformBlockBinding(lt,Mt,Mt),vt.set(U,Mt))}function Tt(U,lt,vt){let Lt=u.get(lt).get(U);c[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),c[Lt]=vt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},ut=null,wt={},p={},c={},x=new WeakMap,v=[],I=null,m=!1,y=null,P=null,C=null,b=null,E=null,T=null,h=null,R=new ne(0,0,0),W=0,N=!1,H=null,X=null,z=null,$=null,w=null,dt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Ft,disable:ae,bindFramebuffer:sn,getBoundFramebuffer:te,drawBuffers:Ue,useProgram:Ht,setBlending:Fe,setMaterial:Un,setFlipSided:He,setCullFace:Fn,setLineWidth:pn,setPolygonOffset:Yn,setScissorTest:$n,activeTexture:ti,bindTexture:V,unbindTexture:Rn,compressedTexImage2D:Ye,compressedTexImage3D:Oe,texImage2D:K,texImage3D:gt,pixelStorei:yt,getParameter:mt,updateUBOMapping:ht,uniformBlockBinding:Tt,texStorage2D:D,texStorage3D:M,texSubImage2D:Et,texSubImage3D:$e,compressedTexSubImage2D:ee,compressedTexSubImage3D:le,scissor:Rt,viewport:at,reset:Yt}}function t1(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,f=new WeakMap,g=new Set,p,x=new WeakMap,v=new Set,I=new FinalizationRegistry(D=>v.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,M){return m?new OffscreenCanvas(D,M):Co("canvas")}function P(D,M,K){let gt=1,mt=le(D);if((mt.width>K||mt.height>K)&&(gt=K/Math.max(mt.width,mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(gt*mt.width),Rt=Math.floor(gt*mt.height);p===void 0&&(p=y(yt,Rt));let at=M?y(yt,Rt):p;return at.width=yt,at.height=Rt,at.getContext("2d").drawImage(D,0,0,yt,Rt),he("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+yt+"x"+Rt+")."),at}else return"data"in D&&he("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),D;return D}function C(D){return D.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,M,K,gt,mt,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=M;if(M===i.RED&&(K===i.FLOAT&&(at=i.R32F),K===i.HALF_FLOAT&&(at=i.R16F),K===i.UNSIGNED_BYTE&&(at=i.R8),K===i.UNSIGNED_SHORT&&Rt&&(at=Rt.R16_EXT),K===i.SHORT&&Rt&&(at=Rt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.R8UI),K===i.UNSIGNED_SHORT&&(at=i.R16UI),K===i.UNSIGNED_INT&&(at=i.R32UI),K===i.BYTE&&(at=i.R8I),K===i.SHORT&&(at=i.R16I),K===i.INT&&(at=i.R32I)),M===i.RG&&(K===i.FLOAT&&(at=i.RG32F),K===i.HALF_FLOAT&&(at=i.RG16F),K===i.UNSIGNED_BYTE&&(at=i.RG8),K===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RG16_EXT),K===i.SHORT&&Rt&&(at=Rt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RG8UI),K===i.UNSIGNED_SHORT&&(at=i.RG16UI),K===i.UNSIGNED_INT&&(at=i.RG32UI),K===i.BYTE&&(at=i.RG8I),K===i.SHORT&&(at=i.RG16I),K===i.INT&&(at=i.RG32I)),M===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGB8UI),K===i.UNSIGNED_SHORT&&(at=i.RGB16UI),K===i.UNSIGNED_INT&&(at=i.RGB32UI),K===i.BYTE&&(at=i.RGB8I),K===i.SHORT&&(at=i.RGB16I),K===i.INT&&(at=i.RGB32I)),M===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),K===i.UNSIGNED_INT&&(at=i.RGBA32UI),K===i.BYTE&&(at=i.RGBA8I),K===i.SHORT&&(at=i.RGBA16I),K===i.INT&&(at=i.RGBA32I)),M===i.RGB&&(K===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RGB16_EXT),K===i.SHORT&&Rt&&(at=Rt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),M===i.RGBA){let ht=yt?Ua:Ee.getTransfer(mt);K===i.FLOAT&&(at=i.RGBA32F),K===i.HALF_FLOAT&&(at=i.RGBA16F),K===i.UNSIGNED_BYTE&&(at=ht===ze?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RGBA16_EXT),K===i.SHORT&&Rt&&(at=Rt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function h(D,M){let K;return D?M===null||M===Qi||M===ks?K=i.DEPTH24_STENCIL8:M===vi?K=i.DEPTH32F_STENCIL8:M===zo&&(K=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===ks?K=i.DEPTH_COMPONENT24:M===vi?K=i.DEPTH_COMPONENT32F:M===zo&&(K=i.DEPTH_COMPONENT16),K}function R(D,M){return C(D)===!0||D.isFramebufferTexture&&D.minFilter!==cn&&D.minFilter!==jn?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function W(D){let M=new WeakRef(D);n.get(D).__ref=M,v.add(M),I.register(D,M,M)}function N(D){let M=n.get(D).__ref;M!==void 0&&(v.delete(M),I.unregister(M))}function H(D){z(D.target)}function X(D){$(D.target)}function z(D){D.removeEventListener("dispose",H),N(D),st(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&g.delete(D)}function $(D){D.removeEventListener("dispose",X),N(D),G(D)}function w(){for(let D of v){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?$(M):z(M))}v.clear(),g.clear()}function st(D){let M=n.get(D);if(M.__webglInit===void 0)return;let K=D.source,gt=x.get(K);if(gt){let mt=gt[M.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&j(D),Object.keys(gt).length===0&&x.delete(K)}n.remove(D)}function j(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let K=D.source,gt=x.get(K);delete gt[M.__cacheKey],o.memory.textures--}function G(D){let M=n.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&z(K),D.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(M.__webglFramebuffer[mt]))for(let yt=0;yt<M.__webglFramebuffer[mt].length;yt++)i.deleteFramebuffer(M.__webglFramebuffer[mt][yt]);else i.deleteFramebuffer(M.__webglFramebuffer[mt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[mt])}else{if(Array.isArray(M.__webglFramebuffer))for(let mt=0;mt<M.__webglFramebuffer.length;mt++)i.deleteFramebuffer(M.__webglFramebuffer[mt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let mt=0;mt<M.__webglColorRenderbuffer.length;mt++)M.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[mt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let gt=D.textures;for(let mt=0,yt=gt.length;mt<yt;mt++){let Rt=n.get(gt[mt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(gt[mt])}n.remove(D)}let J=0;function ut(){J=0}function wt(){return J}function Pt(D){J=D}function Kt(){let D=J;return D>=r.maxTextures&&he("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,D}function dt(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function At(D,M){let K=n.get(D);if(D.isVideoTexture&&$e(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let gt=D.image;if(gt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(K,D,M);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+M)}function qt(D,M){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Fe(K,D,M);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+M)}function bt(D,M){let K=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Fe(K,D,M);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+M)}function Ft(D,M){let K=n.get(D);if(D.version>0&&K.__version!==D.version){Un(K,D,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+M)}let ae={[Qn]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Xc]:i.MIRRORED_REPEAT},sn={[cn]:i.NEAREST,[gu]:i.NEAREST_MIPMAP_NEAREST,[gf]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[H0]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},te={[X0]:i.NEVER,[Tf]:i.ALWAYS,[q0]:i.LESS,[Sf]:i.LEQUAL,[Y0]:i.EQUAL,[wf]:i.GEQUAL,[$0]:i.GREATER,[Z0]:i.NOTEQUAL};function Ue(D,M){let K=M.magFilter,gt=M.minFilter;if(M.type===vi&&M.format!==gr&&M.format!==wr&&t.has("OES_texture_float_linear")===!1&&((K!==cn||gt!==cn&&gt!==gu)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=cn,gt=gt!==cn&&gt!==jn&&M.mipmaps.length>0?gu:cn),i.texParameteri(D,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ae[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,sn[K]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,sn[gt]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,te[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==gf&&M.minFilter!==Bs||M.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ht(D,M){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",H),W(M));let gt=M.source,mt=x.get(gt);mt===void 0&&(mt={},x.set(gt,mt));let yt=dt(M);if(yt!==D.__cacheKey){mt[yt]===void 0&&(mt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),mt[yt].usedTimes++;let Rt=mt[D.__cacheKey];Rt!==void 0&&(mt[D.__cacheKey].usedTimes--,Rt.usedTimes===0&&j(M)),D.__cacheKey=yt,D.__webglTexture=mt[yt].texture}return K}function Me(D,M,K){return Math.floor(Math.floor(D/K)/M)}function Le(D,M,K,gt){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,K,gt,M.data);else{yt.sort((Yt,U)=>Yt.start-U.start);let Rt=0;for(let Yt=1;Yt<yt.length;Yt++){let U=yt[Rt],lt=yt[Yt],vt=U.start+U.count,Mt=Me(lt.start,M.width,4),Lt=Me(U.start,M.width,4);lt.start<=vt+1&&Mt===Lt&&Me(lt.start+lt.count-1,M.width,4)===Mt?U.count=Math.max(U.count,lt.start+lt.count-U.start):(++Rt,yt[Rt]=lt)}yt.length=Rt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Yt=0,U=yt.length;Yt<U;Yt++){let lt=yt[Yt],vt=Math.floor(lt.start/4),Mt=Math.ceil(lt.count/4),Lt=vt%M.width,Nt=Math.floor(vt/M.width),ie=Mt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,ie,pt,K,gt,M.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Fe(D,M,K){let gt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(gt=i.TEXTURE_3D);let mt=Ht(D,M),yt=M.source;e.bindTexture(gt,D.__webglTexture,i.TEXTURE0+K);let Rt=n.get(yt);if(yt.version!==Rt.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pt=Ee.getPrimaries(Ee.workingColorSpace),xe=M.colorSpace===er?null:Ee.getPrimaries(M.colorSpace),Gt=M.colorSpace===er||pt===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ht=P(M.image,!1,r.maxTextureSize);ht=ee(M,ht);let Tt=s.convert(M.format,M.colorSpace),Yt=s.convert(M.type),U=T(M.internalFormat,Tt,Yt,M.normalized,M.colorSpace,M.isVideoTexture);Ue(gt,M);let lt,vt=M.mipmaps,Mt=M.isVideoTexture!==!0,Lt=Rt.__version===void 0||mt===!0,Nt=yt.dataReady,ie=R(M,ht);if(M.isDepthTexture)U=h(M.format===wr,M.type),Lt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,U,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,Tt,Yt,null));else if(M.isDataTexture)if(vt.length>0){Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,vt[0].width,vt[0].height);for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Tt,Yt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,Tt,Yt,lt.data);M.generateMipmaps=!1}else Mt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,ht.width,ht.height),Nt&&Le(M,ht,Tt,Yt)):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,Tt,Yt,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Mt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,vt[0].width,vt[0].height,ht.depth);for(let pt=0,xe=vt.length;pt<xe;pt++)if(lt=vt[pt],M.format!==tr)if(Tt!==null)if(Mt){if(Nt)if(M.layerUpdates.size>0){let Gt=Lf(lt.width,lt.height,M.format,M.type);for(let Ct of M.layerUpdates){let ye=lt.data.subarray(Ct*Gt/lt.data.BYTES_PER_ELEMENT,(Ct+1)*Gt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ct,lt.width,lt.height,1,Tt,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ht.depth,Tt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,U,lt.width,lt.height,ht.depth,0,lt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ht.depth,Tt,Yt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,U,lt.width,lt.height,ht.depth,0,Tt,Yt,lt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,vt[0].width,vt[0].height);for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],M.format!==tr?Tt!==null?Mt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Tt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,lt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Tt,Yt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,Tt,Yt,lt.data)}else if(M.isDataArrayTexture)if(Mt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,ht.width,ht.height,ht.depth),Nt)if(M.layerUpdates.size>0){let pt=Lf(ht.width,ht.height,M.format,M.type);for(let xe of M.layerUpdates){let Gt=ht.data.subarray(xe*pt/ht.data.BYTES_PER_ELEMENT,(xe+1)*pt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ht.width,ht.height,1,Tt,Yt,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Yt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ht.width,ht.height,ht.depth,0,Tt,Yt,ht.data);else if(M.isData3DTexture)Mt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ie,U,ht.width,ht.height,ht.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Yt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,U,ht.width,ht.height,ht.depth,0,Tt,Yt,ht.data);else if(M.isFramebufferTexture){if(Lt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,U,ht.width,ht.height);else{let pt=ht.width,xe=ht.height;for(let Gt=0;Gt<ie;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,U,pt,xe,0,Tt,Yt,null),pt>>=1,xe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==pt){pt.appendChild(ht),g.add(M),pt.onpaint=ye=>{let We=ye.changedElements;for(let mn of g)We.includes(mn.image)&&(mn.needsUpdate=!0)},pt.requestPaint();return}let xe;try{xe=pt.getElementImageDefaultSize(ht)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;pt.requestPaint();return}let Gt=Math.ceil(xe.width),Ct=Math.ceil(xe.height);if(Gt===0||Ct===0)return;(Lt||D.__width!==Gt||D.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Gt,D.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:Gt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Mt&&Lt){let pt=le(vt[0]);e.texStorage2D(i.TEXTURE_2D,ie,U,pt.width,pt.height)}for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt,Yt,lt):e.texImage2D(i.TEXTURE_2D,pt,U,Tt,Yt,lt);M.generateMipmaps=!1}else if(Mt){if(Lt){let pt=le(ht);e.texStorage2D(i.TEXTURE_2D,ie,U,pt.width,pt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Yt,ht)}else e.texImage2D(i.TEXTURE_2D,0,U,Tt,Yt,ht);C(M)&&M.mipmapsAutoUpdate===!0&&b(gt),Rt.__version=yt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Un(D,M,K){if(M.image.length!==6)return;let gt=Ht(D,M),mt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);let yt=n.get(mt);if(mt.version!==yt.__version||gt===!0){e.activeTexture(i.TEXTURE0+K);let Rt=Ee.getPrimaries(Ee.workingColorSpace),at=M.colorSpace===er?null:Ee.getPrimaries(M.colorSpace),ht=M.colorSpace===er||Rt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,Yt=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!Tt&&!Yt?U[Ct]=P(M.image[Ct],!0,r.maxCubemapSize):U[Ct]=Yt?M.image[Ct].image:M.image[Ct],U[Ct]=ee(M,U[Ct]);let lt=U[0],vt=s.convert(M.format,M.colorSpace),Mt=s.convert(M.type),Lt=T(M.internalFormat,vt,Mt,M.normalized,M.colorSpace),Nt=M.isVideoTexture!==!0,ie=yt.__version===void 0||gt===!0,pt=mt.dataReady,xe=R(M,lt);Ue(i.TEXTURE_CUBE_MAP,M);let Gt;if(M.isDepthTexture){if(Lt=h(M.format===wr,M.type),ie)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,lt.width,lt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,lt.width,lt.height,0,vt,Mt,null)}else if(Tt){Nt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,lt.width,lt.height);for(let Ct=0;Ct<6;Ct++){Gt=U[Ct].mipmaps;for(let ye=0;ye<Gt.length;ye++){let We=Gt[ye];M.format!==tr?vt!==null?Nt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,We.width,We.height,vt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,We.width,We.height,0,We.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,We.width,We.height,vt,Mt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,We.width,We.height,0,vt,Mt,We.data)}}}else{if(Gt=M.mipmaps,Nt&&ie){Gt.length>0&&xe++;let Ct=le(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Yt){Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,vt,Mt,U[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,U[Ct].width,U[Ct].height,0,vt,Mt,U[Ct].data);for(let ye=0;ye<Gt.length;ye++){let mn=Gt[ye].image[Ct].image;Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,mn.width,mn.height,vt,Mt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,mn.width,mn.height,0,vt,Mt,mn.data)}}else{Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,vt,Mt,U[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,vt,Mt,U[Ct]);for(let ye=0;ye<Gt.length;ye++){let We=Gt[ye];Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,vt,Mt,We.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,vt,Mt,We.image[Ct])}}}C(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),yt.__version=mt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function He(D,M,K,gt,mt,yt){let Rt=s.convert(K.format,K.colorSpace),at=s.convert(K.type),ht=T(K.internalFormat,Rt,at,K.normalized,K.colorSpace),Tt=n.get(M),Yt=n.get(K);if(Yt.__renderTarget=M,!Tt.__hasExternalTextures){let U=Math.max(1,M.width>>yt),lt=Math.max(1,M.height>>yt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,yt,ht,U,lt,M.depth,0,Rt,at,null):e.texImage2D(mt,yt,ht,U,lt,0,Rt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,mt,Yt.__webglTexture,0,Oe(M)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,mt,Yt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(D,M,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let gt=M.depthTexture,mt=gt&&gt.isDepthTexture?gt.type:null,yt=h(M.stencilBuffer,mt),Rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(M),yt,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(M),yt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,yt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,D)}else{let gt=M.textures;for(let mt=0;mt<gt.length;mt++){let yt=gt[mt],Rt=s.convert(yt.format,yt.colorSpace),at=s.convert(yt.type),ht=T(yt.internalFormat,Rt,at,yt.normalized,yt.colorSpace);Et(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe(M),ht,M.width,M.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe(M),ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pn(D,M,K){let gt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(M.depthTexture);mt.__renderTarget=M;let yt=gt?M.depthTexture.image[0]:M.depthTexture.image;(!mt.__webglTexture||yt.width!==M.width||yt.height!==M.height)&&(yt.width=M.width,yt.height=M.height,M.depthTexture.needsUpdate=!0),gt?Ft(M.depthTexture,0):At(M.depthTexture,0);let Rt=mt.__webglTexture,at=Oe(M),ht=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Tt=M.depthTexture.format===wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===gr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,Rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,Rt,0);else if(M.depthTexture.format===wr)Et(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ht,Rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ht,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yn(D){let M=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let gt=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),gt){let mt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,gt.removeEventListener("dispose",mt)};gt.addEventListener("dispose",mt),M.__depthDisposeCallback=mt}M.__boundDepthTexture=gt}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let gt=0;gt<6;gt++)pn(M.__webglFramebuffer[gt],D,gt);else D.texture.mipmaps.length>0?pn(M.__webglFramebuffer[0],D,0):pn(M.__webglFramebuffer,D,0);else if(K){M.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[gt]),M.__webglDepthbuffer[gt]===void 0)M.__webglDepthbuffer[gt]=i.createRenderbuffer(),Fn(M.__webglDepthbuffer[gt],D,!1);else{let mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=M.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Fn(M.__webglDepthbuffer,D,!1);else{let mt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $n(D,M,K){let gt=n.get(D);M!==void 0&&He(gt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Yn(D)}function ti(D){let M=D.texture,K=n.get(D),gt=n.get(M);D.addEventListener("dispose",X),W(D);let mt=D.textures,yt=D.isWebGLCubeRenderTarget===!0,Rt=mt.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=M.version,o.memory.textures++),yt){K.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps.length>0){K.__webglFramebuffer[at]=[];for(let ht=0;ht<M.mipmaps.length;ht++)K.__webglFramebuffer[at][ht]=i.createFramebuffer()}else K.__webglFramebuffer[at]=i.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)K.__webglFramebuffer[at]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let at=0,ht=mt.length;at<ht;at++){let Tt=n.get(mt[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Et(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let at=0;at<mt.length;at++){let ht=mt[at];K.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[at]);let Tt=s.convert(ht.format,ht.colorSpace),Yt=s.convert(ht.type),U=T(ht.internalFormat,Tt,Yt,ht.normalized,ht.colorSpace,D.isXRRenderTarget===!0),lt=Oe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,K.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)He(K.__webglFramebuffer[at][ht],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else He(K.__webglFramebuffer[at],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);C(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let at=0,ht=mt.length;at<ht;at++){let Tt=mt[at],Yt=n.get(Tt),U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Yt.__webglTexture),Ue(U,Tt),He(K.__webglFramebuffer,D,Tt,i.COLOR_ATTACHMENT0+at,U,0),C(Tt)&&b(U)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(at=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,gt.__webglTexture),Ue(at,M),M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)He(K.__webglFramebuffer[ht],D,M,i.COLOR_ATTACHMENT0,at,ht);else He(K.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,at,0);C(M)?b(at):M.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Yn(D)}function V(D){let M=D.textures;for(let K=0,gt=M.length;K<gt;K++){let mt=M[K];if(C(mt)&&mt.mipmapsAutoUpdate===!0){let yt=E(D),Rt=n.get(mt).__webglTexture;e.bindTexture(yt,Rt),b(yt),e.unbindTexture()}}}let Rn=[];function Ye(D){if(D.samples>0){if(Et(D)===!1){let M=D.textures,K=D.width,gt=D.height,mt=i.COLOR_BUFFER_BIT,yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(D),at=M.length>1;if(at)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Yt=n.get(M[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,K,gt,0,0,K,gt,mt,i.NEAREST),c===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Rn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Yt=n.get(M[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Oe(D){return Math.min(r.maxSamples,D.samples)}function Et(D){let M=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $e(D){let M=o.render.frame;f.get(D)!==M&&(f.set(D,M),D.update())}function ee(D,M){let K=D.colorSpace,gt=D.format,mt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Na&&K!==er&&(Ee.getTransfer(K)===ze?(gt!==tr||mt!==li)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",K)),M}function le(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=Kt,this.resetTextureUnits=ut,this.getTextureUnits=wt,this.setTextureUnits=Pt,this.setTexture2D=At,this.setTexture2DArray=qt,this.setTexture3D=bt,this.setTextureCube=Ft,this.rebindTextures=$n,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Yn,this.setupFrameBufferTexture=He,this.useMultisampledRTT=Et,this.dispose=w}function e1(i,t){function e(n,r=er){let s,o=Ee.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===yf)return i.SHORT;if(n===zo)return i.UNSIGNED_SHORT;if(n===xu)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===tr)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===bu)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Mu)return i.RG_INTEGER;if(n===Su)return i.RGBA_INTEGER;if(n===ul||n===hl||n===dl||n===fl)if(o===ze)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ul)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ul)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wu||n===Tu||n===Eu||n===Au)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===pl||n===Du)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ru||n===Cu)return o===ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Iu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pu)return s.COMPRESSED_R11_EAC;if(n===Lu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return s.COMPRESSED_RG11_EAC;if(n===Du)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nu||n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Wu||n===Gu||n===Vu||n===Xu||n===qu||n===Yu)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Nu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ou)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ku)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yu)return o===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$u||n===Zu||n===Ju)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===$u)return o===ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ju)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ku||n===Qu||n===ml||n===ju)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ku)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Qu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function s1(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Cf(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,P,C,b){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(m,y):y.isMeshLambertMaterial?(s(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(m,y),g(m,y)):y.isMeshPhongMaterial?(s(m,y),f(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(m,y),p(m,y),y.isMeshPhysicalMaterial&&x(m,y,b)):y.isMeshMatcapMaterial?(s(m,y),v(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),I(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&l(m,y)):y.isPointsMaterial?c(m,y,P,C):y.isSpriteMaterial?u(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Dn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Dn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let P=t.get(y),C=P.envMap,b=P.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zx),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function l(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,P,C){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*P,m.scale.value=C*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function f(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function g(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function p(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function x(m,y,P){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Dn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=P.texture,m.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,y){y.matcap&&(m.matcap.value=y.matcap)}function I(m,y){let P=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(P.matrixWorld),m.nearDistance.value=P.shadow.camera.near,m.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function o1(i,t,e,n){let r={},s={};function o(P,C){let b=C.program;n.uniformBlockBinding(P,b,r[P.id])}function l(P,C){let b=r[P.id];b===void 0&&(v(P),b=c(P),r[P.id]=b,P.addEventListener("dispose",m));let E=C.program;n.updateUBOMapping(P,E);let T=t.render.frame;s[P.id]!==T&&(u(P),s[P.id]=T)}function c(P){let C=i.createBuffer(),b=P.__size,E=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function u(P){let C=r[P.id],b=P.uniforms,E=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,h=b.length;T<h;T++){let R=b[T];if(Array.isArray(R))for(let W=0,N=R.length;W<N;W++)f(R[W],T,W,E);else f(R,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(P,C,b,E){if(p(P,C,b,E)===!0){let T=P.__offset,h=P.value;if(Array.isArray(h)){let R=0;for(let W=0;W<h.length;W++){let N=h[W],H=I(N,!0);g(N,P.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,P.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,P.__data)}}function g(P,C,b){typeof P=="number"||typeof P=="boolean"?C[b]=P:P.isMatrix3?(C[b]=P.elements[0],C[b+1]=P.elements[1],C[b+2]=P.elements[2],C[b+3]=0,C[b+4]=P.elements[3],C[b+5]=P.elements[4],C[b+6]=P.elements[5],C[b+7]=0,C[b+8]=P.elements[6],C[b+9]=P.elements[7],C[b+10]=P.elements[8],C[b+11]=0):ArrayBuffer.isView(P)?C.set(P.subarray(0,C.length-b),b):P.toArray(C,b)}function p(P,C,b,E){let T=P.value,h=C+"_"+b;if(Array.isArray(T)){E[h]===void 0&&(E[h]=[]);let R=E[h],W=!1;for(let N=0;N<T.length;N++)x(T[N],R,N)===!0&&(W=!0);return W}return x(T,E,h)}function x(P,C,b){if(C[b]===void 0)return typeof P=="number"||typeof P=="boolean"?C[b]=P:ArrayBuffer.isView(P)?C[b]=P.slice():C[b]=P.clone(),!0;{let E=C[b];if(typeof P=="number"||typeof P=="boolean"){if(E!==P)return C[b]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(E.equals(P)===!1)return E.copy(P),!0}}return!1}function v(P){let C=P.uniforms,b=0,E=16;for(let h=0,R=C.length;h<R;h++){let W=Array.isArray(C[h])?C[h]:[C[h]];for(let N=0,H=W.length;N<H;N++){let X=W[N],z=Array.isArray(X.value)?X.value:[X.value],$=Array.isArray(C[h])||Array.isArray(X.value),w=b;for(let j=0,G=z.length;j<G;j++){let J=z[j],ut=I(J,$),wt=b%E,Pt=wt%ut.boundary,Kt=wt+Pt;b+=Pt,Kt!==0&&E-Kt<ut.storage&&(b+=E-Kt),j===0&&(w=b),b+=ut.storage}let st=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new st((b-w)/Float32Array.BYTES_PER_ELEMENT),X.__offset=w}}let T=b%E;return T>0&&(b+=E-T),P.__size=b,P.__cache={},this}function I(P,C){let b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=16,b.storage=48):P.isMatrix4?(b.boundary=16,b.storage=64):P.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(b.boundary=16,b.storage=P.byteLength):he("WebGLRenderer: Unsupported uniform value type.",P),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(P){let C=P.target;C.removeEventListener("dispose",m),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function y(){for(let P in r)i.deleteBuffer(r[P]);r={},s={}}return{bind:o,update:l,dispose:y}}function l1(){return Tr===null&&(Tr=new Ha(a1,16,16,fs,ji),Tr.name="DFG_LUT",Tr.minFilter=jn,Tr.magFilter=jn,Tr.wrapS=Ln,Tr.wrapT=Ln,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var M_,S_,w_,T_,E_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,W_,G_,V_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,vb,_b,bb,Mb,Sb,wb,Tb,Eb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Wb,Gb,Vb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,yM,vM,_M,bM,MM,SM,wM,TM,EM,AM,RM,CM,IM,PM,LM,DM,NM,UM,FM,OM,BM,kM,zM,HM,WM,GM,VM,XM,qM,YM,$M,ZM,JM,KM,QM,jM,tS,_e,_l,ih,eS,hx,nS,Hf,zt,Er,eh,rS,Px,dx,uS,hS,Lx,Dx,dS,fS,pS,Wo,TS,Nx,Ux,Fx,Ox,Bx,kx,fx,px,mx,gx,xx,Wf,Gf,Vf,kf,Ho,pw,mw,_x,vw,nh,Tw,Aw,Cw,Pw,Dw,Fw,qf,Yf,Vw,$w,Zw,Jw,Kw,Cx,yl,zf,n1,i1,$f,Zf,r1,zx,a1,Tr,sh,lh=dr(()=>{Bf();Bf();M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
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
#endif`,C_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
#endif`,P_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X_=`#define PI 3.141592653589793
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
} // validated`,q_=`vec3 transformedNormal = objectNormal;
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
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j_=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,nb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ib=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ab=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lb=`#ifdef USE_GRADIENTMAP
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
}`,cb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ub=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,db=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fb=`#ifdef USE_ANISOTROPY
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
#endif`,pb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yb=`PhysicalMaterial material;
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
#endif`,vb=`uniform sampler2D dfgLUT;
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
}`,_b=`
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
#endif`,bb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pb=`#if defined( USE_POINTS_UV )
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
#endif`,Lb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ub=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ob=`#ifdef USE_MORPHTARGETS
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
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vb=`#ifdef USE_NORMALMAP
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
#endif`,Xb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$b=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,hM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform float backgroundBlurriness;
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`#include <common>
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
}`,RM=`#if DEPTH_PACKING == 3200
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
}`,CM=`#define DISTANCE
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
}`,IM=`#define DISTANCE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,OM=`#define LAMBERT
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
}`,BM=`#define LAMBERT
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
}`,kM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,HM=`#define NORMAL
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
}`,WM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,XM=`#define STANDARD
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
}`,qM=`#define STANDARD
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
}`,YM=`#define TOON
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
}`,$M=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,JM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,QM=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,tS=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:M_,alphahash_pars_fragment:S_,alphamap_fragment:w_,alphamap_pars_fragment:T_,alphatest_fragment:E_,alphatest_pars_fragment:A_,aomap_fragment:R_,aomap_pars_fragment:C_,batching_pars_vertex:I_,batching_vertex:P_,begin_vertex:L_,beginnormal_vertex:D_,bsdfs:N_,iridescence_fragment:U_,bumpmap_pars_fragment:F_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:z_,color_fragment:H_,color_pars_fragment:W_,color_pars_vertex:G_,color_vertex:V_,common:X_,defaultnormal_vertex:q_,displacementmap_pars_vertex:Y_,displacementmap_vertex:$_,emissivemap_fragment:Z_,emissivemap_pars_fragment:J_,colorspace_fragment:K_,colorspace_pars_fragment:Q_,envmap_fragment:j_,envmap_common_pars_fragment:tb,envmap_pars_fragment:eb,envmap_pars_vertex:nb,envmap_physical_pars_fragment:fb,envmap_vertex:ib,fog_vertex:rb,fog_pars_vertex:sb,fog_fragment:ob,fog_pars_fragment:ab,gradientmap_pars_fragment:lb,lightmap_pars_fragment:cb,lights_lambert_fragment:ub,lights_lambert_pars_fragment:hb,lights_pars_begin:db,lights_toon_fragment:pb,lights_toon_pars_fragment:mb,lights_phong_fragment:gb,lights_phong_pars_fragment:xb,lights_physical_fragment:yb,lights_physical_pars_fragment:vb,lights_fragment_begin:_b,lights_fragment_maps:bb,lights_fragment_end:Mb,lightprobes_pars_fragment:Sb,logdepthbuf_fragment:wb,logdepthbuf_pars_fragment:Tb,logdepthbuf_pars_vertex:Eb,logdepthbuf_vertex:Ab,map_fragment:Rb,map_pars_fragment:Cb,map_particle_fragment:Ib,map_particle_pars_fragment:Pb,metalnessmap_fragment:Lb,metalnessmap_pars_fragment:Db,morphinstance_vertex:Nb,morphcolor_vertex:Ub,morphnormal_vertex:Fb,morphtarget_pars_vertex:Ob,morphtarget_vertex:Bb,normal_fragment_begin:kb,normal_fragment_maps:zb,normal_pars_fragment:Hb,normal_pars_vertex:Wb,normal_vertex:Gb,normalmap_pars_fragment:Vb,clearcoat_normal_fragment_begin:Xb,clearcoat_normal_fragment_maps:qb,clearcoat_pars_fragment:Yb,iridescence_pars_fragment:$b,opaque_fragment:Zb,packing:Jb,premultiplied_alpha_fragment:Kb,project_vertex:Qb,dithering_fragment:jb,dithering_pars_fragment:tM,roughnessmap_fragment:eM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:rM,shadowmap_vertex:sM,shadowmask_pars_fragment:oM,skinbase_vertex:aM,skinning_pars_vertex:lM,skinning_vertex:cM,skinnormal_vertex:uM,specularmap_fragment:hM,specularmap_pars_fragment:dM,tonemapping_fragment:fM,tonemapping_pars_fragment:pM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:xM,uv_pars_vertex:yM,uv_vertex:vM,worldpos_vertex:_M,background_vert:bM,background_frag:MM,backgroundCube_vert:SM,backgroundCube_frag:wM,cube_vert:TM,cube_frag:EM,depth_vert:AM,depth_frag:RM,distance_vert:CM,distance_frag:IM,equirect_vert:PM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:NM,meshbasic_vert:UM,meshbasic_frag:FM,meshlambert_vert:OM,meshlambert_frag:BM,meshmatcap_vert:kM,meshmatcap_frag:zM,meshnormal_vert:HM,meshnormal_frag:WM,meshphong_vert:GM,meshphong_frag:VM,meshphysical_vert:XM,meshphysical_frag:qM,meshtoon_vert:YM,meshtoon_frag:$M,points_vert:ZM,points_frag:JM,shadow_vert:KM,shadow_frag:QM,sprite_vert:jM,sprite_frag:tS},_l=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Va(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Fs});s.uniforms.tEquirect.value=e;let o=new un(r,s),l=e.minFilter;return e.minFilter===Bs&&(e.minFilter=jn),new Oo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new un(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qr||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};eS=256,hx=256,nS=512,Hf=class{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(th(6/s),16),eS),l=Math.min(2*o,hx),c=2/l,u=2/o,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rh(o,!1,!1),n.texture.minFilter=jn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=iS());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(f*f),p.level.value=Math.log2(g.width/l),p.sourceSize.value=l,p.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===qr||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(th(r),hx),nS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};zt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Er={basic:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:qn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:qn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:qn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ne(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:qn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:qn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:qn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:qn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:qn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:qn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:qn([zt.common,zt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:qn([zt.lights,zt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Er.physical={uniforms:qn([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};eh={r:0,b:0,g:0},rS=new qe,Px=new pe;Px.set(-1,0,0,0,1,0,0,0,1);dx=256,uS=3,hS=20,Lx=256,Dx=16,dS=3,fS=new it,pS=new ne,Wo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=fS}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,p=c.autoClearColor,x=c.autoClearDepth,v=c.autoClearStencil,I=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,I===null&&(t.background=c.getClearColor(pS));let m=new Oo(n,r,f);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=p,c.autoClearDepth=x,c.autoClearStencil=v,t.background=I,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dx,th(t))}_fromTexture(t,e){t.mapping===qr||t.mapping===ds?this._setSize(t.image.length===0?dx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rh(t,!1,!1),n=Math.log2(t)-uS;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mS(),this._integrationMaterial=gS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Dx);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-dS)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Lx*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};TS={[cf]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[al]:"ACES_FILMIC_TONE_MAPPING",[ff]:"AGX_TONE_MAPPING",[pf]:"NEUTRAL_TONE_MAPPING",[df]:"CUSTOM_TONE_MAPPING"};Nx=new Vn,Ux=new Vr(1,1),Fx=new Xa(1),Ox=new Fa,Bx=new Jc,kx=new Va,fx=[],px=[],mx=new Float32Array(16),gx=new Float32Array(9),xx=new Float32Array(4);Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qS(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dw(e.type)}},Vf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},kf=/(\w+)(\])?(\[|\.)?/g;Ho=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);fw(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};pw=37297,mw=0;_x=new pe;vw={[cf]:"Linear",[uf]:"Reinhard",[hf]:"Cineon",[al]:"ACESFilmic",[ff]:"AgX",[pf]:"Neutral",[df]:"Custom"};nh=new it;Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;Aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Cw={[ol]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};Pw={[ds]:"ENVMAP_MODE_REFRACTION"};Dw={[mu]:"ENVMAP_BLENDING_MULTIPLY",[k0]:"ENVMAP_BLENDING_MIX",[z0]:"ENVMAP_BLENDING_ADD"};Fw=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yf(t),e.set(t,n)),n}},Yf=class{constructor(t){this.id=Fw++,this.code=t,this.usedTimes=0}};Vw=0;$w=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zw=`uniform sampler2D shadow_pass;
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
}`,Jw=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Kw=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Cx=new qe,yl=new it,zf=new it;n1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i1=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ui({vertexShader:n1,fragmentShader:i1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends xr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,g=null,p=null,x=null,v=null,I=typeof XRWebGLBinding<"u",m=new $f,y={},P=e.getContextAttributes(),C=null,b=null,E=[],T=[],h=new fe,R=null,W=null,N=new Gn;N.viewport=new Ke;let H=new Gn;H.viewport=new Ke;let X=[N,H],z=new du,$=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let At=E[dt];return At===void 0&&(At=new Lo,E[dt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(dt){let At=E[dt];return At===void 0&&(At=new Lo,E[dt]=At),At.getGripSpace()},this.getHand=function(dt){let At=E[dt];return At===void 0&&(At=new Lo,E[dt]=At),At.getHandSpace()};function st(dt){let At=T.indexOf(dt.inputSource);if(At===-1)return;let qt=E[At];qt!==void 0&&(qt.update(dt.inputSource,dt.frame,u||o),qt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function j(){r.removeEventListener("select",st),r.removeEventListener("selectstart",st),r.removeEventListener("selectend",st),r.removeEventListener("squeeze",st),r.removeEventListener("squeezestart",st),r.removeEventListener("squeezeend",st),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",G);for(let dt=0;dt<E.length;dt++){let At=T[dt];At!==null&&(T[dt]=null,E[dt].disconnect(At))}$=null,w=null,m.reset();for(let dt in y)delete y[dt];if(t.setRenderTarget(C),x=null,p=null,g=null,r=null,b=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(h.width,h.height,!1),W!==null){let dt=W.camera;dt.fov=W.fov,dt.zoom=W.zoom,dt.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){s=dt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){l=dt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(dt){u=dt},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&I&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(dt){if(r=dt,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",st),r.addEventListener("selectstart",st),r.addEventListener("selectend",st),r.addEventListener("squeeze",st),r.addEventListener("squeezestart",st),r.addEventListener("squeezeend",st),r.addEventListener("end",j),r.addEventListener("inputsourceschange",G),P.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(h),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,bt=null,Ft=null;P.depth&&(Ft=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=P.stencil?wr:gr,bt=P.stencil?ks:Qi);let ae={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};g=this.getBinding(),p=g.createProjectionLayer(ae),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new xi(p.textureWidth,p.textureHeight,{format:tr,type:li,depthTexture:new Vr(p.textureWidth,p.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let qt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,e,qt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),b=new xi(x.framebufferWidth,x.framebufferHeight,{format:tr,type:li,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Kt.setContext(r),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(dt){for(let At=0;At<dt.removed.length;At++){let qt=dt.removed[At],bt=T.indexOf(qt);bt>=0&&(T[bt]=null,E[bt].disconnect(qt))}for(let At=0;At<dt.added.length;At++){let qt=dt.added[At],bt=T.indexOf(qt);if(bt===-1){for(let ae=0;ae<E.length;ae++)if(ae>=T.length){T.push(qt),bt=ae;break}else if(T[ae]===null){T[ae]=qt,bt=ae;break}if(bt===-1)break}let Ft=E[bt];Ft&&Ft.connect(qt)}}function J(dt,At){At===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(At.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(r===null)return;let At=dt.near,qt=dt.far;m.texture!==null&&(m.depthNear>0&&(At=m.depthNear),m.depthFar>0&&(qt=m.depthFar)),z.near=H.near=N.near=At,z.far=H.far=N.far=qt,($!==z.near||w!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,w=z.far),z.layers.mask=dt.layers.mask|6,N.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let bt=dt.parent,Ft=z.cameras;J(z,bt);for(let ae=0;ae<Ft.length;ae++)J(Ft[ae],bt);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),W===null&&dt.isPerspectiveCamera&&(W={camera:dt,fov:dt.fov,zoom:dt.zoom}),ut(dt,z,bt)};function ut(dt,At,qt){qt===null?dt.matrix.copy(At.matrixWorld):(dt.matrix.copy(qt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(At.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(At.projectionMatrix),dt.projectionMatrixInverse.copy(At.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=Yc*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&x===null))return c},this.setFoveation=function(dt){c=dt,p!==null&&(p.fixedFoveation=dt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=dt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(dt){return y[dt]};let wt=null;function Pt(dt,At){if(f=At.getViewerPose(u||o),v=At,f!==null){let qt=f.views;x!==null&&(t.setRenderTargetFramebuffer(b,x.framebuffer),t.setRenderTarget(b));let bt=!1;qt.length!==z.cameras.length&&(z.cameras.length=0,bt=!0);for(let te=0;te<qt.length;te++){let Ue=qt[te],Ht=null;if(x!==null)Ht=x.getViewport(Ue);else{let Le=g.getViewSubImage(p,Ue);Ht=Le.viewport,te===0&&(t.setRenderTargetTextures(b,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(b))}let Me=X[te];Me===void 0&&(Me=new Gn,Me.layers.enable(te),Me.viewport=new Ke,X[te]=Me),Me.matrix.fromArray(Ue.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ue.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),te===0&&(z.matrix.copy(Me.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),bt===!0&&z.cameras.push(Me)}let Ft=r.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&I){g=n.getBinding();let te=g.getDepthInformation(qt[0]);te&&te.isValid&&te.texture&&m.init(te,r.renderState)}if(Ft&&Ft.includes("camera-access")&&I){t.state.unbindTexture(),g=n.getBinding();for(let te=0;te<qt.length;te++){let Ue=qt[te].camera;if(Ue){let Ht=y[Ue];Ht||(Ht=new qa,y[Ue]=Ht);let Me=g.getCameraImage(Ue);Ht.sourceTexture=Me}}}}for(let qt=0;qt<E.length;qt++){let bt=T[qt],Ft=E[qt];bt!==null&&Ft!==void 0&&Ft.update(bt,At,u||o)}wt&&wt(dt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),v=null}let Kt=new Ix;Kt.setAnimationLoop(Pt),this.setAnimationLoop=function(dt){wt=dt},this.dispose=function(){}}},r1=new qe,zx=new pe;zx.set(-1,0,0,0,1,0,0,0,1);a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;sh=class{constructor(t={}){let{canvas:e=K0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=li}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let I=x,m=new Set([Su,Mu,bu]),y=new Set([li,Qi,zo,ks,yu,vu]),P=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,h=[],R=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,X=null,z=null,$=null,w=null;this._outputColorSpace=fn;let st=0,j=0,G=null,J=-1,ut=null,wt=new Ke,Pt=new Ke,Kt=null,dt=new ne(0),At=0,qt=e.width,bt=e.height,Ft=1,ae=null,sn=null,te=new Ke(0,0,qt,bt),Ue=new Ke(0,0,qt,bt),Ht=!1,Me=new as,Le=new Qc,Fe=!1,Un=!1,He=new qe,Fn=new it,pn=new Ke,Yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function ti(){return G===null?Ft:1}let V=n;function Rn(S,k){return e.getContext(S,k)}let Ye,Oe,Et,$e,ee,le,D,M,K,gt,mt,yt,Rt,at,ht,Tt,Yt,U,lt,vt,Mt,Lt,Nt;try{let S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){let k="webgl2";if(V=Rn(k,S),V===null)throw Rn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(S){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ce("WebGLRenderer: "+S.message),S}function ie(){Ye=new vS(V),Ye.init(),Mt=new e1(V,Ye),Oe=new lS(V,Ye,t,Mt),Et=new jw(V,Ye),Oe.reversedDepthBuffer&&p&&Et.buffers.depth.setReversed(!0),z=V.createFramebuffer(),$=V.createFramebuffer(),w=V.createFramebuffer(),$e=new MS(V),ee=new kw,le=new t1(V,Ye,Et,ee,Oe,Mt,$e),D=new yS(N),M=new b_(V),Lt=new oS(V,M),K=new _S(V,M,$e,Lt),gt=new wS(V,K,M,Lt,$e),U=new SS(V,Oe,le),ht=new cS(ee),mt=new Bw(N,D,Ye,Oe,Lt,ht),yt=new s1(N,ee),Rt=new Hw,at=new Yw(Ye),Yt=new sS(N,D,Et,gt,v,c),Tt=new Qw(N,gt,Oe),Nt=new o1(V,$e,Oe,Et),lt=new aS(V,Ye,$e),vt=new bS(V,Ye,$e),$e.programs=mt.programs,N.capabilities=Oe,N.extensions=Ye,N.properties=ee,N.renderLists=Rt,N.shadowMap=Tt,N.state=Et,N.info=$e}I!==li&&(W=new ES(I,e.width,e.height,l,r,s));let pt=new Zf(N,V);this.xr=pt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=Ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(S){S===void 0||S===Ft||(Ft=S,this.setSize(qt,bt,!1))},this.getSize=function(S){return S.set(qt,bt)},this.setSize=function(S,k,nt=!0){if(pt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=S,bt=k,e.width=Math.floor(S*Ft),e.height=Math.floor(k*Ft),nt===!0&&(e.style.width=S+"px",e.style.height=k+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(qt*Ft,bt*Ft).floor()},this.setDrawingBufferSize=function(S,k,nt){qt=S,bt=k,Ft=nt,e.width=Math.floor(S*nt),e.height=Math.floor(k*nt),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(I===li){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(wt)},this.getViewport=function(S){return S.copy(te)},this.setViewport=function(S,k,nt,Q){S.isVector4?te.set(S.x,S.y,S.z,S.w):te.set(S,k,nt,Q),Et.viewport(wt.copy(te).multiplyScalar(ti()).round())},this.getScissor=function(S){return S.copy(Ue)},this.setScissor=function(S,k,nt,Q){S.isVector4?Ue.set(S.x,S.y,S.z,S.w):Ue.set(S,k,nt,Q),Et.scissor(Pt.copy(Ue).multiplyScalar(ti()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(S){Et.setScissorTest(Ht=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){sn=S},this.getClearColor=function(S){return S.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,nt=!0){let Q=0;if(S){let tt=!1;if(G!==null){let _t=G.texture.format;tt=m.has(_t)}if(tt){let _t=G.texture.type,Vt=y.has(_t),St=Yt.getClearColor(),Ot=Yt.getClearAlpha(),Qt=St.r,se=St.g,me=St.b;Vt?(P[0]=Qt,P[1]=se,P[2]=me,P[3]=Ot,V.clearBufferuiv(V.COLOR,0,P)):(C[0]=Qt,C[1]=se,C[2]=me,C[3]=Ot,V.clearBufferiv(V.COLOR,0,C))}else Q|=V.COLOR_BUFFER_BIT}k&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),W!==null&&W.dispose(),Yt.dispose(),Rt.dispose(),at.dispose(),le.dispose(),ee.dispose(),D.dispose(),gt.dispose(),K.dispose(),Lt.dispose(),Nt.dispose(),mt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Oi),pt.removeEventListener("sessionend",Ws),nr.stop()};function xe(S){S.preventDefault(),Af("WebGLRenderer: Context Lost."),H=!0}function Gt(){Af("WebGLRenderer: Context Restored."),H=!1;let S=$e.autoReset,k=Tt.enabled,nt=Tt.autoUpdate,Q=Tt.needsUpdate,tt=Tt.type;ie(),$e.autoReset=S,Tt.enabled=k,Tt.autoUpdate=nt,Tt.needsUpdate=Q,Tt.type=tt}function Ct(S){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ye(S){let k=S.target;k.removeEventListener("dispose",ye),We(k)}function We(S){mn(S),ee.remove(S)}function mn(S){let k=ee.get(S).programs;k!==void 0&&(k.forEach(function(nt){mt.releaseProgram(nt)}),(S.isShaderMaterial||S.isNodeMaterial)&&mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,nt,Q,tt,_t){k===null&&(k=Yn);let Vt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=Xs(S,k,nt,Q,tt);Et.setMaterial(Q,Vt);let Ot=nt.index,Qt=1;if(Q.wireframe===!0){if(Ot=K.getWireframeAttribute(nt),Ot===void 0)return;Qt=2}let se=nt.drawRange,me=nt.attributes.position,Zt=se.start*Qt,be=(se.start+se.count)*Qt;_t!==null&&(Zt=Math.max(Zt,_t.start*Qt),be=Math.min(be,(_t.start+_t.count)*Qt)),Ot!==null?(Zt=Math.max(Zt,0),be=Math.min(be,Ot.count)):me!=null&&(Zt=Math.max(Zt,0),be=Math.min(be,me.count));let Ze=be-Zt;if(Ze<0||Ze===1/0)return;Lt.setup(tt,Q,St,nt,Ot);let ge,Be=lt;if(Ot!==null&&(ge=M.get(Ot),Be=vt,Be.setIndex(ge)),tt.isMesh)Q.wireframe===!0?(Et.setLineWidth(Q.wireframeLinewidth*ti()),Be.setMode(V.LINES)):Be.setMode(V.TRIANGLES);else if(tt.isLine){let hn=Q.linewidth;hn===void 0&&(hn=1),Et.setLineWidth(hn*ti()),tt.isLineSegments?Be.setMode(V.LINES):tt.isLineLoop?Be.setMode(V.LINE_LOOP):Be.setMode(V.LINE_STRIP)}else tt.isPoints?Be.setMode(V.POINTS):tt.isSprite&&Be.setMode(V.TRIANGLES);if(tt.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Be.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let hn=tt._multiDrawStarts,kt=tt._multiDrawCounts,wn=tt._multiDrawCount,Ie=Ot?M.get(Ot).bytesPerElement:1,ii=ee.get(Q).currentProgram.getUniforms();for(let Ge=0;Ge<wn;Ge++)ii.setValue(V,"_gl_DrawID",Ge),Be.render(hn[Ge]/Ie,kt[Ge])}else if(tt.isInstancedMesh)Be.renderInstances(Zt,Ze,tt.count);else if(nt.isInstancedBufferGeometry){let hn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,kt=Math.min(nt.instanceCount,hn);Be.renderInstances(Zt,Ze,kt)}else Be.render(Zt,Ze)};function _i(S,k,nt,Q){X!==null&&S.isNodeMaterial&&X.setObject(Q,S),Fe===!0&&ht.setState(S,nt,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=Dn,S.needsUpdate=!0,dn(S,k,Q),S.side=Mr,S.needsUpdate=!0,dn(S,k,Q),S.side=Nn):dn(S,k,Q)}this.compile=function(S,k,nt=null){nt===null&&(nt=S),X!==null&&X.renderStart(S,k,nt),T=at.get(nt),T.init(k),R.push(T),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),S!==nt&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(k.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Un=this.localClippingEnabled,Fe=ht.init(this.clippingPlanes,Un),Fe===!0&&ht.setGlobalState(this.clippingPlanes,k),X!==null&&Tt.render(T.state.shadowsArray,nt,k);let Q=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let _t=tt.material;if(_t)if(Array.isArray(_t))for(let Vt=0;Vt<_t.length;Vt++){let St=_t[Vt];_i(St,nt,k,tt),Q.add(St)}else _i(_t,nt,k,tt),Q.add(_t)}),T=R.pop(),X!==null&&X.renderEnd(),Q},this.compileAsync=function(S,k,nt=null){let Q=this.compile(S,k,nt);return new Promise(tt=>{function _t(){if(Q.forEach(function(Vt){let Ot=ee.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&Q.delete(Vt)}),Q.size===0){tt(S);return}setTimeout(_t,10)}Ye.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Fi=null;function Ar(S){Fi&&Fi(S)}function Oi(){nr.stop()}function Ws(){nr.start()}let nr=new Ix;nr.setAnimationLoop(Ar),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(S){Fi=S,pt.setAnimationLoop(S),S===null?nr.stop():nr.start()},pt.addEventListener("sessionstart",Oi),pt.addEventListener("sessionend",Ws),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(S,k);let nt=pt.enabled===!0&&pt.isPresenting===!0,Q=W!==null&&(G===null||nt)&&W.begin(N,G);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,k,G),T=at.get(S,R.length),T.init(k),T.state.textureUnits=le.getTextureUnits(),R.push(T),He.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Le.setFromArrayCamera(k):Me.setFromProjectionMatrix(He,Li,k.reversedDepth),Un=this.localClippingEnabled,Fe=ht.init(this.clippingPlanes,Un),E=Rt.get(S,h.length),E.init(),h.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Vt=N.xr.getDepthSensingMesh();Vt!==null&&ps(Vt,k,-1/0,N.sortObjects)}ps(S,k,0,N.sortObjects),E.finish(),X!==null&&X.updateLights(T.state.lightsArray),N.sortObjects===!0&&E.sort(ae,sn),$n=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,$n&&Yt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&ht.beginShadows();let tt=T.state.shadowsArray;if(Tt.render(tt,S,k),Fe===!0&&ht.endShadows(),(Q&&W.hasRenderPass())===!1){let Vt=E.opaque,St=E.transmissive;if(T.setupLights(),k.isArrayCamera){let Ot=k.cameras;if(St.length>0)for(let Qt=0,se=Ot.length;Qt<se;Qt++){let me=Ot[Qt];Gs(Vt,St,S,me)}$n&&Yt.render(S);for(let Qt=0,se=Ot.length;Qt<se;Qt++){let me=Ot[Qt];ms(E,S,me,me.viewport)}}else St.length>0&&Gs(Vt,St,S,k),$n&&Yt.render(S),ms(E,S,k)}G!==null&&j===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),Q&&W.end(N),S.isScene===!0&&S.onAfterRender(N,S,k),Lt.resetDefaultState(),J=-1,ut=null,R.pop(),R.length>0?(T=R[R.length-1],le.setTextureUnits(T.state.textureUnits),Fe===!0&&ht.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,h.pop(),h.length>0?E=h[h.length-1]:E=null,X!==null&&X.renderEnd()};function ps(S,k,nt,Q){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)nt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Vt=k.isArrayCamera?Le:Me;if(!S.frustumCulled||S.intersectsFrustum(Vt)){Q&&pn.setFromMatrixPosition(S.matrixWorld).applyMatrix4(He);let St=gt.update(S),Ot=S.material;Ot.visible&&E.push(S,St,Ot,nt,pn.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Vt=k.isArrayCamera?Le:Me;if(!S.frustumCulled||S.intersectsFrustum(Vt)){let St=gt.update(S),Ot=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),pn.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),pn.copy(St.boundingSphere.center)),pn.applyMatrix4(S.matrixWorld).applyMatrix4(He)),Array.isArray(Ot)){let Qt=St.groups;for(let se=0,me=Qt.length;se<me;se++){let Zt=Qt[se],be=Ot[Zt.materialIndex];be&&be.visible&&E.push(S,St,be,nt,pn.z,Zt,k)}}else Ot.visible&&E.push(S,St,Ot,nt,pn.z,null,k)}}}let _t=S.children;for(let Vt=0,St=_t.length;Vt<St;Vt++)ps(_t[Vt],k,nt,Q)}function ms(S,k,nt,Q){let{opaque:tt,transmissive:_t,transparent:Vt}=S;T.setupLightsView(nt),Fe===!0&&ht.setGlobalState(N.clippingPlanes,nt),Q&&Et.viewport(wt.copy(Q)),tt.length>0&&nn(tt,k,nt),_t.length>0&&nn(_t,k,nt),Vt.length>0&&nn(Vt,k,nt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Gs(S,k,nt,Q){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let Zt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new xi(1,1,{generateMipmaps:!0,type:Zt?ji:li,minFilter:Bs,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let _t=T.state.transmissionRenderTarget[Q.id],Vt=Q.viewport||wt;_t.setSize(Vt.z*N.transmissionResolutionScale,Vt.w*N.transmissionResolutionScale);let St=N.getRenderTarget(),Ot=N.getActiveCubeFace(),Qt=N.getActiveMipmapLevel();N.setRenderTarget(_t),N.getClearColor(dt),At=N.getClearAlpha(),At<1&&N.setClearColor(16777215,.5),N.clear(),$n&&Yt.render(nt);let se=N.toneMapping;N.toneMapping=Sr;let me=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),Fe===!0&&ht.setGlobalState(N.clippingPlanes,Q),nn(S,nt,Q),le.updateMultisampleRenderTarget(_t),le.updateRenderTargetMipmap(_t),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let be=0,Ze=k.length;be<Ze;be++){let ge=k[be],{object:Be,geometry:hn,material:kt,group:wn}=ge;if(kt.side===Nn&&Be.layers.test(Q.layers)){let Ie=kt.side;kt.side=Dn,kt.needsUpdate=!0,$o(Be,nt,Q,hn,kt,wn),kt.side=Ie,kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(le.updateMultisampleRenderTarget(_t),le.updateRenderTargetMipmap(_t))}N.setRenderTarget(St,Ot,Qt),N.setClearColor(dt,At),me!==void 0&&(Q.viewport=me),N.toneMapping=se}function nn(S,k,nt){let Q=k.isScene===!0?k.overrideMaterial:null;for(let tt=0,_t=S.length;tt<_t;tt++){let Vt=S[tt],{object:St,geometry:Ot,group:Qt}=Vt,se=Vt.material;se.allowOverride===!0&&Q!==null&&(se=Q),St.layers.test(nt.layers)&&$o(St,k,nt,Ot,se,Qt)}}function $o(S,k,nt,Q,tt,_t){X!==null&&tt.isNodeMaterial&&X.setObject(S,tt),S.onBeforeRender(N,k,nt,Q,tt,_t),S.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(N,k,nt,Q,S,_t),tt.transparent===!0&&tt.side===Nn&&tt.forceSinglePass===!1?(tt.side=Dn,tt.needsUpdate=!0,N.renderBufferDirect(nt,k,Q,tt,S,_t),tt.side=Mr,tt.needsUpdate=!0,N.renderBufferDirect(nt,k,Q,tt,S,_t),tt.side=Nn):N.renderBufferDirect(nt,k,Q,tt,S,_t),S.onAfterRender(N,k,nt,Q,tt,_t)}function Sl(S){let k=0;for(let nt of S)nt.texture!==null&&k++;return k}function dn(S,k,nt){k.isScene!==!0&&(k=Yn);let Q=ee.get(S),tt=T.state.lights,_t=T.state.shadowsArray,Vt=tt.state.version,St=mt.getParameters(S,tt.state,_t,k,nt,T.state.lightProbeGridArray),Ot=mt.getProgramCacheKey(St),Qt=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let se=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=D.get(S.envMap||Q.environment,se),Q.envMapRotation=Q.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Qt===void 0&&(S.addEventListener("dispose",ye),Qt=new Map,Q.programs=Qt,Q.programVariants=new Map);let me=Qt.get(Ot);if(me!==void 0){if(Q.currentProgram===me&&Q.lightsStateVersion===Vt)return Vs(S,St),me}else St.uniforms=mt.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,nt,St),S.onBeforeCompile(St,N),me=mt.acquireProgram(St,Ot),Qt.set(Ot,me),Q.uniforms=St.uniforms;let Zt=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Zt.clippingPlanes=ht.uniform),Vs(S,St),Q.needsLights=ir(S),Q.lightsStateVersion=Vt,Q.needsLights&&(Zt.ambientLightColor.value=tt.state.ambient,Zt.sunLights.value=tt.state.sun,Zt.sunLightShadows.value=tt.state.sunShadow,Zt.directionalLights.value=tt.state.directional,Zt.directionalLightShadows.value=tt.state.directionalShadow,Zt.spotLights.value=tt.state.spot,Zt.spotLightShadows.value=tt.state.spotShadow,Zt.rectAreaLights.value=tt.state.rectArea,Zt.ltc_1.value=tt.state.rectAreaLTC1,Zt.ltc_2.value=tt.state.rectAreaLTC2,Zt.pointLights.value=tt.state.point,Zt.pointLightShadows.value=tt.state.pointShadow,Zt.hemisphereLights.value=tt.state.hemi,Zt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Zt.sunShadowCascade.value=tt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=tt.state.spotLightMatrix,Zt.spotLightMap.value=tt.state.spotLightMap,Zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=Sl(T.state.lightProbeGridArray),Q.currentProgram=me,Q.uniformsList=null,me}function ei(S,k,nt,Q,tt){let _t=ee.get(S),Vt=_t.currentProgram.id+","+Q+","+tt,St=_t.programVariants.get(Vt);return St===void 0?(St=dn(S,k,nt),_t.programVariants.set(Vt,St)):(_t.currentProgram=St,_t.uniformsList=null,_t.outputColorSpace=Q,_t.toneMapping=tt),St}function ni(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ho.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Vs(S,k){let nt=ee.get(S);nt.outputColorSpace=k.outputColorSpace,nt.batching=k.batching,nt.batchingColor=k.batchingColor,nt.instancing=k.instancing,nt.instancingColor=k.instancingColor,nt.instancingMorph=k.instancingMorph,nt.skinning=k.skinning,nt.morphTargets=k.morphTargets,nt.morphNormals=k.morphNormals,nt.morphColors=k.morphColors,nt.morphTargetsCount=k.morphTargetsCount,nt.numClippingPlanes=k.numClippingPlanes,nt.numIntersection=k.numClipIntersection,nt.vertexAlphas=k.vertexAlphas,nt.vertexTangents=k.vertexTangents,nt.toneMapping=k.toneMapping}function Xs(S,k,nt,Q,tt){k.isScene!==!0&&(k=Yn),le.resetTextureUnits();let _t=k.fog,Vt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,St=G===null?N.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ee.workingColorSpace,Ot=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Qt=D.get(Q.envMap||Vt,Ot),se=Q.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,me=!!nt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Zt=!!nt.morphAttributes.position,be=!!nt.morphAttributes.normal,Ze=!!nt.morphAttributes.color,ge=Sr;Q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ge=N.toneMapping);let Be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,hn=Be!==void 0?Be.length:0,kt=ee.get(Q),wn=T.state.lights;if(Fe===!0&&(Un===!0||S!==ut)){let De=S===ut&&Q.id===J;ht.setState(Q,S,De)}let Ie=!1,ii=!1;Q.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==wn.state.version||tt.isBatchedMesh&&kt.batching===!1||!tt.isBatchedMesh&&kt.batching===!0||tt.isBatchedMesh&&kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&kt.instancing===!1||!tt.isInstancedMesh&&kt.instancing===!0||tt.isSkinnedMesh&&kt.skinning===!1||!tt.isSkinnedMesh&&kt.skinning===!0||tt.isInstancedMesh&&kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&kt.instancingMorph===!1&&tt.morphTexture!==null||kt.envMap!==Qt||Q.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==me||kt.morphTargets!==Zt||kt.morphNormals!==be||kt.morphColors!==Ze||kt.morphTargetsCount!==hn||kt.numLightProbeGrids!==Sl(T.state.lightProbeGridArray)?Ie=!0:(kt.outputColorSpace!==St||kt.toneMapping!==ge)&&(ii=!0):(Ie=!0,kt.__version=Q.version);let Ge=kt.currentProgram;(Ie===!0||ii===!0)&&(Ge=ii===!0?ei(Q,k,tt,St,ge):dn(Q,k,tt),X&&Q.isNodeMaterial&&X.onUpdateProgram(Q,Ge,kt));let Rr=!1,On=!1,Pe=!1,Se=Ge.getUniforms(),Ve=kt.uniforms;if(Et.useProgram(Ge.program)&&(Rr=!0,On=!0,Pe=!0),Q.id!==J&&(J=Q.id,On=!0),Rr||ut!==S){Et.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(V,"projectionMatrix",S.projectionMatrix),Se.setValue(V,"viewMatrix",S.matrixWorldInverse);let on=Se.map.cameraPosition;on!==void 0&&on.setValue(V,Fn.setFromMatrixPosition(S.matrixWorld)),Oe.logarithmicDepthBuffer&&Se.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Se.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),ut!==S&&(ut=S,On=!0,Pe=!0)}if(kt.needsLights&&(wn.state.sunShadowMap.length>0&&Se.setValue(V,"sunShadowMap",wn.state.sunShadowMap,le),wn.state.directionalShadowMap.length>0&&Se.setValue(V,"directionalShadowMap",wn.state.directionalShadowMap,le),wn.state.spotShadowMap.length>0&&Se.setValue(V,"spotShadowMap",wn.state.spotShadowMap,le),wn.state.pointShadowMap.length>0&&Se.setValue(V,"pointShadowMap",wn.state.pointShadowMap,le)),tt.isSkinnedMesh){Se.setOptional(V,tt,"bindMatrix"),Se.setOptional(V,tt,"bindMatrixInverse");let De=tt.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Se.setValue(V,"boneTexture",De.boneTexture,le))}tt.isBatchedMesh&&(Se.setOptional(V,tt,"batchingTexture"),Se.setValue(V,"batchingTexture",tt._matricesTexture,le),Se.setOptional(V,tt,"batchingIdTexture"),Se.setValue(V,"batchingIdTexture",tt._indirectTexture,le),Se.setOptional(V,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Se.setValue(V,"batchingColorTexture",tt._colorsTexture,le));let Zn=nt.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&U.update(tt,nt,Ge),(On||kt.receiveShadow!==tt.receiveShadow)&&(kt.receiveShadow=tt.receiveShadow,Se.setValue(V,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(Ve.envMapIntensity.value=k.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=l1()),On){if(Se.setValue(V,"toneMappingExposure",N.toneMappingExposure),kt.needsLights&&gs(Ve,Pe),_t&&Q.fog===!0&&yt.refreshFogUniforms(Ve,_t),yt.refreshMaterialUniforms(Ve,Q,Ft,bt,T.state.transmissionRenderTarget[S.id]),kt.needsLights&&kt.numLightProbeGrids>0){let De=b,on=0;for(let bi of T.state.lightProbeGridArray)bi.texture!==null&&(De.textures[on]=bi.texture,De.min[on]=bi.boundingBox.min,De.max[on]=bi.boundingBox.max,De.resolution[on]=bi.resolution,De.intensity[on]=bi.intensity,on++);for(let bi in De)De[bi].length=on;Ve.probesSH.value=De.textures,Ve.probesMin.value=De.min,Ve.probesMax.value=De.max,Ve.probesResolution.value=De.resolution,Ve.probesIntensity.value=De.intensity}Ho.upload(V,ni(kt),Ve,le)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ho.upload(V,ni(kt),Ve,le),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Se.setValue(V,"center",tt.center),Se.setValue(V,"modelViewMatrix",tt.modelViewMatrix),Se.setValue(V,"normalMatrix",tt.normalMatrix),Se.setValue(V,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let De=Q.uniformsGroups;for(let on=0,bi=De.length;on<bi;on++){let Cr=De[on];Nt.update(Cr,Ge),Nt.bind(Cr,Ge)}}return Ge}function gs(S,k){S.ambientLightColor.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function ir(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,k,nt){let Q=ee.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ee.get(S.texture).__webglTexture=k,ee.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:nt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let nt=ee.get(S);nt.__webglFramebuffer=k,nt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,nt=0){G=S,st=k,j=nt;let Q=null,tt=!1,_t=!1;if(S){let St=ee.get(S);if(St.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(V.FRAMEBUFFER,St.__webglFramebuffer),wt.copy(S.viewport),Pt.copy(S.scissor),Kt=S.scissorTest,Et.viewport(wt),Et.scissor(Pt),Et.setScissorTest(Kt),J=-1;return}else if(St.__webglFramebuffer===void 0)le.setupRenderTarget(S);else if(St.__hasExternalTextures)le.rebindTextures(S,ee.get(S.texture).__webglTexture,ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let se=S.depthTexture;if(St.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(S.width!==se.image.width||S.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(S)}}let Ot=S.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(_t=!0);let Qt=ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?Q=Qt[k][nt]:Q=Qt[k],tt=!0):S.samples>0&&le.useMultisampledRTT(S)===!1?Q=ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Qt)?Q=Qt[nt]:Q=Qt,wt.copy(S.viewport),Pt.copy(S.scissor),Kt=S.scissorTest}else wt.copy(te).multiplyScalar(Ft).round(),Pt.copy(Ue).multiplyScalar(Ft).round(),Kt=Ht;if(nt!==0&&(Q=z),Et.bindFramebuffer(V.FRAMEBUFFER,Q)&&Et.drawBuffers(S,Q),Et.viewport(wt),Et.scissor(Pt),Et.setScissorTest(Kt),tt){let St=ee.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,St.__webglTexture,nt)}else if(_t){let St=k;for(let Ot=0;Ot<S.textures.length;Ot++){let Qt=ee.get(S.textures[Ot]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ot,Qt.__webglTexture,nt,St)}}else if(S!==null&&nt!==0){let St=ee.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,nt)}J=-1};function rr(S){let k=ee.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=Oe.textureFormatReadable(S.format),k.__typeReadable=Oe.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,nt,Q,tt,_t,Vt,St=0){if(!(S&&S.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Qt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ot);try{let se=S.textures[St],me=se.format,Zt=se.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let be=rr(se);if(be.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-Q&&nt>=0&&nt<=S.height-tt&&V.readPixels(k,nt,Q,tt,Mt.convert(me),Mt.convert(Zt),_t)}finally{Et.bindFramebuffer(V.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(S,k,nt,Q,tt,_t,Vt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(k>=0&&k<=S.width-Q&&nt>=0&&nt<=S.height-tt){let Qt=Et.getBoundFramebuffer(V.READ_FRAMEBUFFER);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Ot);let se=S.textures[St],me=se.format,Zt=se.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let be=rr(se);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.bufferData(V.PIXEL_PACK_BUFFER,_t.byteLength,V.STREAM_READ),V.readPixels(k,nt,Q,tt,Mt.convert(me),Mt.convert(Zt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(V.READ_FRAMEBUFFER,Qt);let ge=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await j0(V,ge,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_t),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ze),V.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,nt=0){let Q=Math.pow(2,-nt),tt=Math.floor(S.image.width*Q),_t=Math.floor(S.image.height*Q),Vt=k!==null?k.x:0,St=k!==null?k.y:0;le.setTexture2D(S,0),Et.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,nt,0,0,Vt,St,tt,_t),Et.unbindTexture()},this.copyTextureToTexture=function(S,k,nt=null,Q=null,tt=0,_t=0){let Vt,St,Ot,Qt,se,me,Zt,be,Ze,ge=S.isCompressedTexture?S.mipmaps[_t]:S.image;if(nt!==null)Vt=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,se=nt.min.y,me=nt.isBox3?nt.min.z:0;else{let Se=Math.pow(2,-tt);Vt=Math.floor(S.width*Se),St=Math.floor(S.height*Se),S.isDataArrayTexture?Ot=ge.depth:S.isData3DTexture?Ot=Math.floor(ge.depth*Se):Ot=1,Qt=0,se=0,me=0}Q!==null?(Zt=Q.x,be=Q.y,Ze=Q.z):(Zt=0,be=0,Ze=0);let Be=Mt.convert(k.format),hn=Mt.convert(k.type),kt;k.isData3DTexture?(le.setTexture3D(k,0),kt=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(le.setTexture2DArray(k,0),kt=V.TEXTURE_2D_ARRAY):(le.setTexture2D(k,0),kt=V.TEXTURE_2D),Et.activeTexture(V.TEXTURE0),Et.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),Et.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Et.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=Et.getParameter(V.UNPACK_ROW_LENGTH),Ie=Et.getParameter(V.UNPACK_IMAGE_HEIGHT),ii=Et.getParameter(V.UNPACK_SKIP_PIXELS),Ge=Et.getParameter(V.UNPACK_SKIP_ROWS),Rr=Et.getParameter(V.UNPACK_SKIP_IMAGES);Et.pixelStorei(V.UNPACK_ROW_LENGTH,ge.width),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ge.height),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,Qt),Et.pixelStorei(V.UNPACK_SKIP_ROWS,se),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,me);let On=S.isDataArrayTexture||S.isData3DTexture,Pe=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let Se=ee.get(S),Ve=ee.get(k),Zn=ee.get(Se.__renderTarget),De=ee.get(Ve.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let on=0;on<Ot;on++)On&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.get(S).__webglTexture,tt,me+on),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,_t,Ze+on)),V.blitFramebuffer(Qt,se,Qt+Vt,se+St,Zt,be,Zt+Vt,be+St,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||ee.has(S)){let Se=ee.get(S),Ve=ee.get(k);Et.bindFramebuffer(V.READ_FRAMEBUFFER,$),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,w);for(let Zn=0;Zn<Ot;Zn++)On?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.__webglTexture,tt,me+Zn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Se.__webglTexture,tt),Pe?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ve.__webglTexture,_t,Ze+Zn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ve.__webglTexture,_t),tt!==0?V.blitFramebuffer(Qt,se,Qt+Vt,se+St,Zt,be,Zt+Vt,be+St,V.COLOR_BUFFER_BIT,V.NEAREST):Pe?V.copyTexSubImage3D(kt,_t,Zt,be,Ze+Zn,Qt,se,Vt,St):V.copyTexSubImage2D(kt,_t,Zt,be,Qt,se,Vt,St);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Pe?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(kt,_t,Zt,be,Ze,Vt,St,Ot,Be,hn,ge.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(kt,_t,Zt,be,Ze,ge.width,ge.height,Ot,Be,ge.data):V.texSubImage3D(kt,_t,Zt,be,Ze,Vt,St,Ot,Be,hn,ge):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_t,Zt,be,Vt,St,Be,hn,ge.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_t,Zt,be,ge.width,ge.height,Be,ge.data):V.texSubImage2D(V.TEXTURE_2D,_t,Zt,be,Vt,St,Be,hn,ge);Et.pixelStorei(V.UNPACK_ROW_LENGTH,wn),Et.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie),Et.pixelStorei(V.UNPACK_SKIP_PIXELS,ii),Et.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),Et.pixelStorei(V.UNPACK_SKIP_IMAGES,Rr),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(kt),Et.unbindTexture()},this.initRenderTarget=function(S){ee.get(S).__webglFramebuffer===void 0&&le.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?le.setTextureCube(S,0):S.isData3DTexture?le.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?le.setTexture2DArray(S,0):le.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){st=0,j=0,G=null,Et.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}});function Xo(i){return new ja({color:0,emissive:16777215,emissiveIntensity:i})}var ch,Wx=dr(()=>{lh();ch=class extends Ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ls;t.deleteAttribute("uv");let e=new Xr({side:Dn}),n=new Xr,r=new Us(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new un(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ga(t,n,6),l=new Xn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new un(t,Xo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new un(t,Xo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new un(t,Xo(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let g=new un(t,Xo(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let p=new un(t,Xo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let x=new un(t,Xo(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Gx(i){let t=[],e=[],n=new Set,r=i.floor||[],s=(c,u)=>{if(r.length<3)return!0;let f=!1;for(let g=0,p=r.length-1;g<r.length;p=g++){let x=r[g],v=r[p];x[1]>u!=v[1]>u&&c<(v[0]-x[0])*(u-x[1])/(v[1]-x[1]||1e-9)+x[0]&&(f=!f)}return f},o=(c,u,f)=>{t.push(c/1e3,u/1e3,.003),e.push(f)};for(let c of i.objs)if(!(!c.unitId&&!c.shadow||c.dress||c.ceiling))for(let u of c.faces){if(!u.p||u.p.length<2||u.hitOnly||u.ao||u.shadow||u.flat||u.glow||!u.n||Math.abs(u.n[2])>.3)continue;let f=/^rgba\([^)]*,\s*([\d.]+)\s*\)/.exec(String(u.c));if(f&&Number(f[1])<.5)continue;let g=u.p.filter(X=>X[2]<=8&&X[2]>=-8);if(g.length<2)continue;let p=g[0],x=g[1],v=0;for(let X=0;X<g.length;X++)for(let z=X+1;z<g.length;z++){let $=Math.hypot(g[X][0]-g[z][0],g[X][1]-g[z][1]);$>v&&(v=$,p=g[X],x=g[z])}if(v<8)continue;let I=Math.hypot(u.n[0],u.n[1])||1,m=u.n[0]/I,y=u.n[1]/I,P=Math.round(p[0])+","+Math.round(p[1]),C=Math.round(x[0])+","+Math.round(x[1]),b=P<C?P+"|"+C:C+"|"+P;if(n.has(b))continue;n.add(b);let E=(p[0]+x[0])/2,T=(p[1]+x[1])/2,h=v<120?45:110;if(i.closed){for(;h>8&&(!s(E+m*h,T+y*h)||!s(p[0]+m*h,p[1]+y*h)||!s(x[0]+m*h,x[1]+y*h));)h*=.5;if(h<=8)continue}let R=[0,.25,.55,1],W=(x[0]-p[0])/v,N=(x[1]-p[1])/v,H=(X,z)=>{let $=X?x:p,w=Math.min(18,v*.12)*z*(X?1:-1),st=$[0]+m*h*z+W*w,j=$[1]+y*h*z+N*w;return i.closed&&!s(st,j)?[$[0],$[1]]:[st,j]};for(let X=0;X<R.length-1;X++){let z=R[X],$=R[X+1],w=H(0,z),st=H(1,z),j=H(0,$),G=H(1,$),J=.25*Math.pow(1-z,2),ut=.25*Math.pow(1-$,2);o(w[0],w[1],J),o(st[0],st[1],J),o(G[0],G[1],ut),o(w[0],w[1],J),o(G[0],G[1],ut),o(j[0],j[1],ut)}}if(!t.length)return null;let l=new Ni;return l.setAttribute("position",new _n(t,3)),l.setAttribute("contactAlpha",new _n(e,1)),l}var Vx=dr(()=>{lh()});function Yx(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function Jf(i){let t=Yx(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return uh[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function c1(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function Xx(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":"",i.quartz?"Q":"",i.darkStone?"K":"",i.view?"V":"",i.softGlow?"G":"",i.aoShadow?"A":"",i.floorMat?"FL":"",i.shadeKind||""].join("|")}function u1(i,t){let e=i.ao,n=e?{hex:"#1b140d",alpha:Math.min(.44,Math.max(.08,e.a*1.65))}:c1(i.c),s=(n.hex.toLowerCase()==="#9db3c0"||n.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:n.hex,alpha:.38}:n,o=Yx(i.tex),l=!1,c=!1;if(!o&&i.tag?.part==="worktop"&&typeof s.hex=="string"&&s.hex.startsWith("#")&&s.hex.length>=7){let C=parseInt(s.hex.slice(1,3),16),b=parseInt(s.hex.slice(3,5),16),E=parseInt(s.hex.slice(5,7),16),T=.299*C+.587*b+.114*E;C>b+18&&b>E+8&&T>90&&T<210?o="oak":T>150?l=!0:c=!0}let u=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),f=!!e,g=!f&&i.tag?.part==="softglow",p=!!i.glow&&(n.hex.toLowerCase()==="#edf6fd"||n.hex.toLowerCase()==="#dfeef8"),x=!!(i.glow||t)&&!p&&!g&&s.alpha>=.99,v=!!(i.wtJoint||i.flat&&!u&&!x),I=!o&&!v&&!u&&!x&&i.tag?.part==="wall"&&i.tag.label!=="Boiler"&&s.alpha>.98,m=!f&&!g&&!!i.flat&&!!i.n&&i.n[2]>.9&&i.p.length>=3&&i.p.every(C=>Math.abs(C[2])<1.5),y=!o&&!l&&!c&&!x&&!p&&s.alpha>=.99,P={color:o||y?"#ffffff":s.hex,vertexColors:y,alpha:s.alpha,texKey:o,metal:u,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:x,doubleSide:!!(i.two||v||!i.n||i.carcSide),decal:v,wallPlaster:I,floorMat:m,view:p};if(e){let C=i.p.length>0&&i.p.every(b=>Math.abs(b[2])<=10);P.shadeKind=C?"contact":"wall",C&&(P.alpha=Math.min(.24,P.alpha*.55))}else i.shadow&&(P.shadeKind="wall");return{spec:P,vColor:s.hex}}function qx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function Yo(i,t,e,n,r,s,o,l,c,u,f){let g=e[0]-t[0],p=e[1]-t[1],x=e[2]-t[2],v=n[0]-t[0],I=n[1]-t[1],m=n[2]-t[2],y=p*m-x*I,P=x*v-g*m,C=g*I-p*v;if(y*r+P*s+C*o<0){let h=e;e=n,n=h}let b=l(t),E=l(e),T=l(n);i.pos.push(t[0]*en,t[1]*en,t[2]*en,e[0]*en,e[1]*en,e[2]*en,n[0]*en,n[1]*en,n[2]*en),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(b[0],b[1],E[0],E[1],T[0],T[1]),i.matSpec.vertexColors&&i.col.push(c,u,f,c,u,f,c,u,f)}function h1(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let C=r[1][0]-r[0][0],b=r[1][1]-r[0][1],E=r[1][2]-r[0][2],T=r[2][0]-r[0][0],h=r[2][1]-r[0][1],R=r[2][2]-r[0][2],W=b*R-E*h,N=E*T-C*R,H=C*h-b*T,X=Math.hypot(W,N,H);X>1e-6&&(s=W/X,o=N/X,l=H/X)}let c=Math.abs(s),u=Math.abs(o),f=Math.abs(l),g=1/Math.max(.05,e),p=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,x=C=>{if(p){let h=(C[0]-p.o[0])*en,R=(C[1]-p.o[1])*en,W=(C[2]-p.o[2])*en,N=(h*p.ux[0]+R*p.ux[1]+W*p.ux[2])*g,H=(h*p.uy[0]+R*p.uy[1]+W*p.uy[2])*g;return[N,H]}let b=C[0]*en,E=C[1]*en,T=C[2]*en;if(i.matSpec.aoShadow&&t.ao){let h=t.ao,R=h.to[0]-h.from[0],W=h.to[1]-h.from[1],N=h.to[2]-h.from[2],H=R*R+W*W+N*N||1;return[.5,Math.max(0,Math.min(1,((C[0]-h.from[0])*R+(C[1]-h.from[1])*W+(C[2]-h.from[2])*N)/H))]}return(i.matSpec.softGlow||i.matSpec.view)&&r.length===4?C===r[0]?[0,0]:C===r[1]?[1,0]:C===r[2]?[1,1]:[0,1]:f>=c&&f>=u?[b*g,E*g]:c>=u?[E*g,T*g]:[b*g,T*g]},v=1,I=1,m=1;if(i.matSpec.vertexColors&&(qo.set(n),t.tag?.part==="front"&&!qx(r)&&!t.hole&&(t.stroke?qo.multiplyScalar(.92):t.fine&&t.noEdge&&qo.multiplyScalar(.82)),v=qo.r,I=qo.g,m=qo.b),qx(r)){let C=[r[0],r[1],r[2],r[3]],b=[r[5],r[8],r[7],r[6]];for(let E=0;E<4;E++){let T=(E+1)%4;Yo(i,C[E],C[T],b[T],s,o,l,x,v,I,m),Yo(i,C[E],b[T],b[E],s,o,l,x,v,I,m)}return}let y=t.hole;if(y&&y.length===4&&r.length===4){let C=r.map(b=>{let E=y[0],T=1/0;for(let h of y){let R=(h[0]-b[0])**2+(h[1]-b[1])**2+(h[2]-b[2])**2;R<T&&(T=R,E=h)}return E});for(let b=0;b<4;b++){let E=(b+1)%4;Yo(i,r[b],r[E],C[E],s,o,l,x,v,I,m),Yo(i,r[b],C[E],C[b],s,o,l,x,v,I,m)}return}if(r.length>=4){let C=[];for(let b of r)(!C.length||Math.hypot(b[0]-C[C.length-1][0],b[1]-C[C.length-1][1],b[2]-C[C.length-1][2])>.1)&&C.push(b);if(C.length>=2&&Math.hypot(C[0][0]-C[C.length-1][0],C[0][1]-C[C.length-1][1],C[0][2]-C[C.length-1][2])<.1&&C.pop(),C.length>=3){let b=C.map(T=>f>=c&&f>=u?new fe(T[0],T[1]):c>=u?new fe(T[1],T[2]):new fe(T[0],T[2])),E=Ja.triangulateShape(b,[]);if(E.length>0){for(let[T,h,R]of E)Yo(i,C[T],C[h],C[R],s,o,l,x,v,I,m);return}}}let P=r[0];for(let C=1;C<r.length-1;C++)Yo(i,P,r[C],r[C+1],s,o,l,x,v,I,m)}var en,uh,qo,hh,$x=dr(()=>{lh();Wx();Jm();Vx();rm();en=.001,uh={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};qo=new ne;hh=class{constructor(t,e){Ne(this,"renderer");Ne(this,"threeScene");Ne(this,"camera");Ne(this,"pmrem");Ne(this,"envRT");Ne(this,"keyLight");Ne(this,"hemiLight");Ne(this,"fillLight");Ne(this,"roomLight");Ne(this,"loader");Ne(this,"texCache",new Map);Ne(this,"roughCache",new Map);Ne(this,"matCache",new Map);Ne(this,"rootGroup",new ai);Ne(this,"ceilingGroup",new ai);Ne(this,"backdropTex",null);Ne(this,"wallGroups",new Map);Ne(this,"virtWallMeta",new Map);Ne(this,"stubGroups",new Map);Ne(this,"hungGroups",new Map);Ne(this,"builtFor",null);Ne(this,"surroundFloor",null);Ne(this,"lastDark",null);Ne(this,"darkHemiAdded",0);Ne(this,"lastLights",null);Ne(this,"lastLevel",-1);Ne(this,"lastShadow",-1);Ne(this,"contactMat",null);Ne(this,"shadeList",[]);Ne(this,"onTexReady");Ne(this,"drawCalls",0);Ne(this,"showroomTex",new Map);this.onTexReady=e;let n=new sh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=fn,n.toneMapping=al,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=pu,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Ds;r.background=new ne("#f3efe8"),this.threeScene=r,this.pmrem=new Wo(n),this.envRT=this.pmrem.fromScene(new ch,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new Gn(46,1,.08,45),this.hemiLight=new nl("#fcf7ee","#bca992",.34),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new Fo("#fff1d6",1.92),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new Fo("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Us("#ffe2b3",.65,8,1.5),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new el}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let n=Jf(t);if(n){let s=uh[n],o=this.loader.load(s.file,()=>{o.needsUpdate=!0,this.onTexReady()});o.colorSpace=fn,o.wrapS=Qn,o.wrapT=Qn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}if(Wh(t)&&typeof document<"u"){let s=nm(t);if(s){let o=new br(s);o.colorSpace=fn,o.wrapS=Qn,o.wrapT=Qn;let l=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return o.anisotropy=Math.min(l,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,o),o}}return null}getRoughTex(t){let e=uh[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=er,r.wrapS=Qn,r.wrapT=Qn;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getShowroomTex(t){let e=this.showroomTex.get(t);if(e)return e;if(typeof document>"u")return null;if(t==="plaster"){let c=this.loader.load("tex/plaster.jpg",u=>{let f=u.image,g=document.createElement("canvas");g.width=f.width||512,g.height=f.height||512;let p=g.getContext("2d");if(p){p.drawImage(f,0,0);let x=p.getImageData(0,0,g.width,g.height),v=x.data;for(let I=0;I<v.length;I+=4)for(let m=0;m<3;m++)v[I+m]=Math.round(255*(.82+.18*(v[I+m]/255)));p.putImageData(x,0,0),u.image=g}u.needsUpdate=!0,this.onTexReady()});return c.colorSpace=fn,c.wrapS=Qn,c.wrapT=Qn,this.showroomTex.set(t,c),c}let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d");if(!r)return null;let s=t==="quartz"?7:31,o=()=>(s=s*16807%2147483647,s/2147483647);if(t==="quartz"){r.fillStyle="#faf8f3",r.fillRect(0,0,512,512);for(let c=0;c<11;c++){r.strokeStyle=c%3===0?"rgba(142,136,126,0.36)":"rgba(170,164,154,0.22)",r.lineWidth=c%3===0?2.4:1.2,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.45)*68,f+=28+o()*38,r.lineTo(u,f);r.stroke()}for(let c=0;c<1100;c++)r.fillStyle="rgba(120,115,106,"+(.05+o()*.12).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.5,1.5)}else if(t==="ao"){let c=r.createImageData(16,256),u=c.data;for(let g=0;g<256;g++){let p=g/255,x=Math.round(255*Math.pow(Math.max(0,1-p),2.1));for(let v=0;v<16;v++){let I=(g*16+v)*4;u[I]=255,u[I+1]=255,u[I+2]=255,u[I+3]=x}}r.putImageData(c,0,0);let f=new br(n.width===16?n:(()=>{let g=document.createElement("canvas");return g.width=16,g.height=256,g.getContext("2d").putImageData(c,0,0),g})());return f.wrapS=Ln,f.wrapT=Ln,this.showroomTex.set(t,f),f}else if(t==="softglow"){let c=r.createImageData(512,512),u=c.data;for(let g=0;g<512;g++){let p=g/511,x=Math.pow(Math.max(0,1-p),1.75)*Math.min(1,p*12);for(let v=0;v<512;v++){let I=v/511,m=Math.min(I,1-I),y=Math.min(1,m/.14),P=Math.round(255*x*(y*y*(3-2*y))),C=(g*512+v)*4;u[C]=255,u[C+1]=255,u[C+2]=255,u[C+3]=P}}r.putImageData(c,0,0);let f=new br(n);return f.wrapS=Ln,f.wrapT=Ln,this.showroomTex.set(t,f),f}else if(t==="view"){let c=r.createLinearGradient(0,0,0,512);c.addColorStop(0,"#f5f9fc"),c.addColorStop(.46,"#e5f0f6"),c.addColorStop(.64,"#d6e4d2"),c.addColorStop(1,"#bacaa8"),r.fillStyle=c,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.58)",r.beginPath(),r.ellipse(150,115,130,48,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(380,185,105,38,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(116,144,100,0.36)",r.beginPath(),r.ellipse(90,425,160,92,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(425,445,175,100,0,0,Math.PI*2),r.fill();let u=new br(n);return u.colorSpace=fn,u.wrapS=Ln,u.wrapT=Ln,this.showroomTex.set(t,u),u}else{r.fillStyle="#d8d4ce",r.fillRect(0,0,512,512);for(let c=0;c<2400;c++){let u=o()>.5?245:155;r.fillStyle="rgba("+u+","+(u-4)+","+(u-8)+","+(.1+o()*.16).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.8,1.8)}for(let c=0;c<7;c++){r.strokeStyle="rgba(248,244,236,0.24)",r.lineWidth=1.4,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.46)*72,f+=30+o()*40,r.lineTo(u,f);r.stroke()}}let l=new br(n);return l.colorSpace=fn,l.wrapS=Qn,l.wrapT=Qn,this.showroomTex.set(t,l),l}getMaterial(t){let e=Xx(t),n=this.matCache.get(e);if(n)return n;let r=t.view?this.getShowroomTex("view"):t.quartz?this.getShowroomTex("quartz"):t.darkStone?this.getShowroomTex("darkstone"):t.texKey?this.getColorTex(t.texKey):t.wallPlaster?this.getShowroomTex("plaster"):null,s=t.texKey?Jf(t.texKey):t.wallPlaster?"plaster":null,o=s?this.getRoughTex(s):null;if(t.emissive){let x=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",v=new Xr({color:new ne(t.color),emissive:new ne(t.color),emissiveIntensity:x?.92:1.35,roughness:.4,metalness:0,side:Nn});return this.matCache.set(e,v),v}let l=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,c=s==="oaklight"||s==="oakwarm"||s==="oak"||s==="walnut",u=t.mirror?.06:t.metal?.22:l?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):s==="marble"||t.quartz||t.darkStone?.24:t.floorMat?.92:t.wallPlaster?.86:c?.46:t.texKey?.48:t.frontSatin?.44:.6,f=t.mirror?1:t.metal?0:l?.9:t.gloss>.3?t.gloss*.9:s==="marble"?.48:t.floorMat?0:c?.14:t.frontSatin?.1:.04,g=t.mirror?.04:l?.06:s==="marble"?.12:t.frontSatin?.3:.18;if(t.aoShadow){let x=this.getShowroomTex("ao"),v=new os({color:new ne(t.color),...x?{map:x}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Nn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return this.matCache.set(e,v),v}if(t.softGlow){let x=this.getShowroomTex("softglow"),v=new os({color:new ne(t.color),...x?{map:x}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Nn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,v),v}if(t.view&&r){let x=new os({map:r,side:Nn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,x),x}let p=new Qa({color:new ne(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...o&&!t.floorMat?{roughnessMap:o}:{},roughness:u,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:f,clearcoatRoughness:g,...t.floorMat?{envMapIntensity:.15,specularIntensity:.1}:{},transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?Nn:Mr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,p),p}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};this.contactMat&&(this.contactMat.dispose(),this.contactMat=null),this.shadeList=[],t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(b,E)=>{let T=b.get(E);return T||(T=new Map,b.set(E,T)),T},u=(b,E,T)=>{if(E.hitOnly)return;let{spec:h,vColor:R}=u1(E,T);if(h.alpha<=.01)return;let W=Xx(h),N=b.get(W);N||(N={pos:[],norm:[],uv:[],col:[],matSpec:h},b.set(W,N));let H=h.texKey?Jf(h.texKey):null,X=H?uh[H].tileM:h.texKey?(Wh(h.texKey)?.def?.tileW||600)*en:1;h1(N,E,X,R)};for(let b of t.objs){let E=!!(b.dress&&b.dress.startsWith("led:"));if(b.ceiling){for(let N of b.faces)u(r,N,E);continue}let T=b.wi!==void 0?b.wi:b.faces.find(N=>N.tag&&N.tag.wi!==void 0)?.tag?.wi;b.virtWall&&T!==void 0&&this.virtWallMeta.set(T,b.virtWall);let h=(b.layer===1||b.layer===1.5||b.layer===2)&&!b.unitId&&T!==void 0,R;if(b.unitId&&t.units.has(b.unitId)){let N=t.units.get(b.unitId),H=N.u,X=Math.min(...b.faces.flatMap($=>($.p||[]).map(w=>w[2])));(H.kind==="wall"||H.kind==="wfiller"||H.kind==="hood"||/hood|shelf|shelves/i.test(String(H.kind)))&&X>900&&!H.ward&&(R=N.wi)}let W=b.surround?n:h?c(s,T):R!==void 0?c(l,R):e;for(let N of b.faces)u(W,N,E)}for(let b of t.trim){let E=c(s,b.wi);for(let T of b.faces)u(E,T,!1)}for(let b of t.segs){if(b.isl)continue;let E=(h,R,W)=>[b.a[0]+b.dir[0]*h+b.n[0]*R,b.a[1]+b.dir[1]*h+b.n[1]*R,W],T=c(o,b.wi);for(let h of Vm(b,E))u(T,h,!1)}let f=(b,E,T)=>{for(let h of b.values()){if(h.pos.length===0)continue;let R=new Ni;R.setAttribute("position",new _n(h.pos,3)),R.setAttribute("normal",new _n(h.norm,3)),R.setAttribute("uv",new _n(h.uv,2)),h.matSpec.vertexColors&&h.col.length===h.pos.length&&R.setAttribute("color",new _n(h.col,3));let W=this.getMaterial(h.matSpec),N=new un(R,W);h.matSpec.shadeKind&&(N.userData.shadeKind=h.matSpec.shadeKind,N.userData.shadeAlpha=h.matSpec.alpha,this.shadeList.push(N)),N.castShadow=T&&!h.matSpec.decal&&h.matSpec.alpha>=.95&&!h.matSpec.emissive,N.receiveShadow=!h.matSpec.emissive&&!h.matSpec.shadeKind,E.add(N)}};f(e,this.rootGroup,!0);{let b=new ai;f(n,b,!0),this.surroundFloor=b,this.rootGroup.add(b)}f(r,this.ceilingGroup,!1);for(let[b,E]of s){let T=new ai;f(E,T,!1),this.wallGroups.set(b,T),this.rootGroup.add(T)}for(let[b,E]of l){let T=new ai;f(E,T,!0),this.hungGroups.set(b,T),this.rootGroup.add(T)}for(let[b,E]of o){let T=new ai;T.visible=!1,f(E,T,!1),this.stubGroups.set(b,T),this.rootGroup.add(T)}let g=Gx(t);if(g){this.contactMat=new Ui({transparent:!0,depthWrite:!1,side:Nn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float contactAlpha; varying float vContactAlpha; void main(){ vContactAlpha = contactAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vContactAlpha; void main(){ gl_FragColor = vec4(0.025, 0.018, 0.012, vContactAlpha); }"});let b=new un(g,this.contactMat);b.name="unit-contact-shadows",b.castShadow=!1,b.receiveShadow=!1,b.renderOrder=2,this.rootGroup.add(b)}this.renderer.domElement.dataset.contactShadows=g?"1":"0";let[p,x,v,I]=t.bbox,m=(p+v)*.5*en,y=(x+I)*.5*en,P=Math.max(2.5,Math.hypot(v-p,I-x)*en*.72);this.keyLight.position.set(m-P*.85,y-P*.65,3.1),this.keyLight.target.position.set(m,y,.9),this.roomLight.position.set(m,y,2.2),this.keyLight.target.updateMatrixWorld();let C=this.keyLight.shadow.camera;C.left=-P,C.right=P,C.top=P,C.bottom=-P,C.near=.5,C.far=16,C.updateProjectionMatrix(),this.fillLight.position.set(m+P*.8,y+P*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);if((Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new ne(t.wallColour)),!n.dark){if(!this.backdropTex&&typeof document<"u"){let E=document.createElement("canvas");E.width=4,E.height=256;let T=E.getContext("2d");if(T){let h=T.createLinearGradient(0,0,0,256);h.addColorStop(0,"#f3f0ea"),h.addColorStop(.55,"#e4ded4"),h.addColorStop(1,"#c9c1b4"),T.fillStyle=h,T.fillRect(0,0,4,256);let R=new br(E);R.colorSpace=fn,this.backdropTex=R}}this.backdropTex&&(this.threeScene.background=this.backdropTex)}let f=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-f)>.02){this.darkHemiAdded=0,this.threeScene.background=new ne(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let E=g?1+.14*f:1;this.keyLight.intensity=1.75*E,this.hemiLight.intensity=(n.dark?.28:.38)*E,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(g?1+.08*f:1),this.roomLight.intensity=g?.65*Math.max(.25,f):0,this.lastShadow=-1,this.fillLight.intensity=.18,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=f}let p=typeof n.shadows=="number"?Math.max(0,Math.min(1,n.shadows)):n.shadows?1:0,x=p<=.02?0:p<.7?1:2;if(this.lastShadow!==x){let E=x===2,T=n.lights?1+.14*(n.level===void 0?1:Math.max(0,Math.min(1,n.level))):1;this.keyLight.shadow.intensity=x===0?0:E?.9:.3,this.keyLight.castShadow=x!==0,this.renderer.shadowMap.enabled=!0,this.keyLight.shadow.radius=E?3.2:window.innerWidth<=640?4:8,this.keyLight.intensity=(E?1.75:1.45)*T,this.hemiLight.intensity=((n.dark?.28:.38)+(E?0:.16))*T+this.darkHemiAdded,this.fillLight.intensity=E?.18:.3*T,this.lastShadow=x,this.renderer.shadowMap.needsUpdate=!0}for(let E of this.shadeList){let T=E.material,R=E.userData.shadeKind==="contact"?1:x===0?0:x===1?.35:.85;T.opacity=E.userData.shadeAlpha*R,E.visible=R>0}let v=e.pos[2]<=1900&&e.f[2]>-.35,I=new Set;if(n.cutaway){for(let E of t.segs)if(!E.isl){let T=e.pos[0]-E.a[0],h=e.pos[1]-E.a[1],R=e.pos[2]-E.a[2];if(T*E.n[0]+h*E.n[1]+R*E.n[2]<=0)I.add(E.wi);else if(v){let N=E.a[0]+E.dir[0]*E.len/2,H=E.a[1]+E.dir[1]*E.len/2,X=(N-e.pos[0])*e.f[0]+(H-e.pos[1])*e.f[1]<0,z=E.n[0]*e.f[0]+E.n[1]*e.f[1]>.55;X&&z&&I.add(E.wi)}}}for(let[E,T]of this.wallGroups){let h=this.virtWallMeta.get(E);if(h){let R=(e.pos[0]-h.mx)*h.nx+(e.pos[1]-h.my)*h.ny,W=(h.mx-e.pos[0])*e.f[0]+(h.my-e.pos[1])*e.f[1]<0,N=h.nx*e.f[0]+h.ny*e.f[1]>.55;T.visible=R>120&&!(v&&W&&N)}else T.visible=!I.has(E)}for(let[E,T]of this.stubGroups)T.visible=I.has(E)&&!v;for(let[E,T]of this.hungGroups)T.visible=!I.has(E);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let m=this.camera;m.position.set(e.pos[0]*en,e.pos[1]*en,e.pos[2]*en),m.up.set(e.u[0],e.u[1],e.u[2]),m.lookAt((e.pos[0]+e.f[0]*1e3)*en,(e.pos[1]+e.f[1]*1e3)*en,(e.pos[2]+e.f[2]*1e3)*en);let y=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;m.fov=y,m.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?m.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):m.clearViewOffset(),m.updateProjectionMatrix();let P=/^#([0-9a-f]{6})$/i.exec(t.frontColour||""),C=0;if(P){let E=parseInt(P[1],16),T=(E>>16&255)*.299+(E>>8&255)*.587+(E&255)*.114;C=Math.max(0,Math.min(1,(105-T)/25))}this.renderer.toneMappingExposure=1.06+C*1.14;let b=C*.994;this.hemiLight.intensity+=b-this.darkHemiAdded,this.darkHemiAdded=b,this.renderer.render(this.threeScene,m),this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let f=u.getContext("2d");return f&&f.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function p1(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function ty(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Jh(e)==="freezer"?"Freezer":Jh(e)==="fridge"?"Fridge":"Fridge freezer":ec(e);return`Unit ${Ma(i,e.id)} \xB7 ${r} ${e.width}${n}`}function jf({on:i,color:t}){return(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function m1({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:f,onEdit:g,onCloseUnit:p,panel:x,tools:v,total:I,trade:m=!0,fill:y,finishes:P,grab:C,interior:b,faces:E,seamLabel:T,preview:h,onBlank:R,onJob:W,moveIsland:N,autoBtn:H,moveControls:X,moveEditControls:z}){let $=(0,q.useRef)(0),w=As(),st=w.kind==="dark",j=e.legs===!0,G=e.lights===!0,J=Ii(e),[ut,wt]=(0,q.useState)([]),Pt=(0,q.useRef)(e.dress&&e.dress.led===!0?1:0),Kt=(0,q.useRef)(e.lights===!0?1:0),dt=(0,q.useRef)(Ii(e)||100);e.lights===!0&&(dt.current=Ii(e)||dt.current);let At=(0,q.useRef)(()=>{}),qt=(0,q.useRef)({hob:[],open:[]});qt.current={hob:ut,open:l||[]};let[bt,Ft]=(0,q.useState)(!1),[ae,sn]=(0,q.useState)(!1);(0,q.useEffect)(()=>{let a=()=>{if(!h){Ft(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let te=(a,_)=>{try{let d=localStorage.getItem(a);return d===null?_:d}catch{return _}},Ue=(a,_)=>{try{localStorage.setItem(a,_)}catch{}},[Ht,Me]=(0,q.useState)(()=>typeof window<"u"&&window.innerWidth>=fh),[Le,Fe]=(0,q.useState)("peek"),[Un,He]=(0,q.useState)(!1),[Fn,pn]=(0,q.useState)("colours"),[Yn,$n]=(0,q.useState)(null),[ti,V]=(0,q.useState)(()=>Sn(Number(te("millcut-3d-panel-w",String(Jx)))||Jx,Hs,4e3)),[Rn,Ye]=(0,q.useState)(()=>te("millcut-3d-panel","1")!=="0"),Oe=(0,q.useRef)(null),Et=(0,q.useRef)(!1),$e=(0,q.useRef)(null),[ee,le]=(0,q.useState)({w:0,h:0}),[D,M]=(0,q.useState)(null),K=(0,q.useRef)(null),gt=Ht?Rn:Le!=="peek",mt=a=>{let _=typeof a=="function"?a(gt):a;Ht?(Ye(_),Ue("millcut-3d-panel",_?"1":"0")):Fe(_?"half":"peek")},[yt,Rt]=(0,q.useState)("orbit"),[at,ht]=(0,q.useState)(!1),[Tt,Yt]=(0,q.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),U=a=>{Yt(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},lt=ud(e),vt=fg[lt],[Mt,Lt]=(0,q.useState)(()=>Tm()),Nt=(0,q.useRef)(Mt);Nt.current=Mt;let ie=a=>{Nt.current=a,Lt(a),Em(a)},[pt,xe]=(0,q.useState)(()=>Lm()),Gt=(0,q.useRef)(pt);Gt.current=pt,(0,q.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let L=Re.current,B=Gt.current;d.forEach(O=>{let F=Jl.find(Y=>Y.type===O);if(!F||B.figs.length>=Qh)return;let Z=L?Ql(L,B.figs,e.ceiling):{x:0,y:0};B={on:!0,figs:[...B.figs,{id:Math.random().toString(36).slice(2,8),type:F.type,x:Math.round(Z.x),y:Math.round(Z.y),h:F.h}]}}),Ct(B)},_=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(_),window.removeEventListener("millcut-people-drain",a)}},[]);let Ct=a=>{Gt.current=a,xe(a),jh(a)},ye=a=>{let _=Gt.current;if(a&&!_.figs.length){let d=Re.current,L=d?Ql(d,[],e.ceiling):{x:0,y:0};Ct({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(L.x),y:Math.round(L.y),h:Cm("man").h}]})}else Ct({..._,on:a})},We=(0,q.useRef)(vt);We.current=vt;let mn=(0,q.useRef)(Tt);mn.current=Tt&&m;let[_i,Fi]=(0,q.useState)(""),[Ar,Oi]=(0,q.useState)(!1),Ws=(0,q.useRef)(null),nr=Ht&&!bt&&!h,ps=!!x&&nr,[ms,Gs]=(0,q.useState)(!0),nn=!!x&&!nr,$o=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),Sl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max($o(a),Math.min(a*.7,a-260))),dn=!!n&&!x&&yt!=="walk"&&(Ht||!gt)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(_=>_.id===n))),ei=(0,q.useRef)(0),ni=(0,q.useRef)(1),Vs=0,[Xs,gs]=(0,q.useState)(!1),[ir,rr]=(0,q.useState)(null),S=(0,q.useRef)(!1),[k,nt]=(0,q.useState)(""),[Q,tt]=(0,q.useState)(""),[_t,Vt]=(0,q.useState)(null),St=(0,q.useRef)(0),Ot=(0,q.useRef)(!1),Qt=(a,_)=>{if(!W||h)return!1;let d=Ts(ui.current,a,_);if(!d||!d.unitId)return!1;let L=e.walls.flatMap(B=>B.units||[]).find(B=>B.id===d.unitId);return!L||!ym(L)?!1:(Vt({x:a,y:_,id:L.id}),!0)};(0,q.useLayoutEffect)(()=>{if(!_t)return;let a=document.getElementById("unit-menu"),_=Qo.current;if(!a||!_)return;let d=_.clientWidth,L=_.clientHeight,B=_.getBoundingClientRect(),O=8,F=d-8,Z=8,Y=L-8;_.querySelectorAll("button, [role=button], select").forEach(ft=>{if(a.contains(ft))return;let Ut=ft.getBoundingClientRect();if(Ut.width<2||Ut.height<2)return;let Xt=Ut.left-B.left,Bt=Ut.right-B.left,et=Ut.top-B.top,ct=Ut.bottom-B.top,xt=(Xt+Bt)/2,Dt=(et+ct)/2;xt>d*.62?F=Math.min(F,Xt-6):Dt<L*.4?Z=Math.max(Z,ct+6):Dt>L*.6?Y=Math.min(Y,et-6):xt<d*.3&&(O=Math.max(O,Bt+6))}),F-O<170&&(O=8,F=d-8),Y-Z<110&&(Z=8,Y=L-8);let ot=Math.max(150,Math.min(280,F-O));a.style.width=ot+"px",a.style.maxHeight=Math.max(100,Y-Z)+"px";let rt=Math.min(a.scrollHeight,Y-Z);a.style.left=Math.round(Math.max(O,Math.min(F-ot,_t.x+8)))+"px",a.style.top=Math.round(Math.max(Z,Math.min(Y-rt,_t.y+8)))+"px"});let se=(a,_)=>T?T(a):`Line at ${Math.round(_)} mm`,[me,Zt]=(0,q.useState)(null),[be,Ze]=(0,q.useState)(!1),[ge,Be]=(0,q.useState)(null),hn=(0,q.useRef)(null),[kt,wn]=(0,q.useState)("closed"),[Ie,ii]=(0,q.useState)(""),[Ge,Rr]=(0,q.useState)(!1),On=(0,q.useRef)(0),[Pe,Se]=(0,q.useState)(null),[Ve,Zn]=(0,q.useState)(!1),[De,on]=(0,q.useState)([]),[bi,Cr]=(0,q.useState)(!1),[np,ri]=(0,q.useState)(""),[jt,ey]=(0,q.useState)({w:360,h:300}),[Zo,ip]=(0,q.useState)(0),wl=(0,q.useRef)(0),Tl=(0,q.useRef)(0),Qe=typeof window<"u"&&window.innerWidth<600,ci=!Ht&&!bt&&!h&&Zo>0,Yr=(a,_)=>ci&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(_,Math.ceil(a*1.2)):_,re=(0,q.useRef)(jt);re.current=jt;let Jo=jt.w<353?Zx+50:Zx,rp=Math.max(Jo+100,Math.round(jt.h*(jt.h<400?.55:.3))),ph=Math.round(jt.h*(jt.h<400?.78:.6)),El=Le==="peek"?Jo:Le==="half"?rp:ph,Al=!Ht&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,Tn=Al&&dn,[sp,ny]=(0,q.useState)(null),Ko=!Ht&&(!!x||Tn||dn&&jt.w>jt.h&&jt.h<360),op=Ht||Ko||ci?0:Jo,ap=Ht||Ko||ci?0:D!==null?D:El,Mi=nn?Ar?Sl(jt.h):$o(jt.h):0,lp=jt.h?Mi/jt.h:0,[Ir,mh]=(0,q.useState)(0);(0,q.useEffect)(()=>{let a=()=>{if(bt){mh(0);return}let _=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!_||!d||getComputedStyle(d).display==="none"||xa()){mh(0);return}let L=Math.round(_.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);mh(B=>B===Math.max(0,L)?B:Math.max(0,L))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[bt,nn,Mi,jt.h,ap]);let cp=!Ht&&!Ko&&!nn&&!bt?Ir:0,Jn=ap+cp;(0,q.useEffect)(()=>{if(!x){Oi(!1);return}if(bt)return;let a=window.setTimeout(()=>{let _=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!_)return;let L=d&&getComputedStyle(d).display!=="none"&&!xa()?d.getBoundingClientRect().top:window.innerHeight,B=_.getBoundingClientRect();B.bottom>L-8&&window.scrollBy({top:B.bottom-L+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!x,bt,Mi]);let up=(0,q.useRef)(null),[Kn,hp]=(0,q.useState)(0),[iy,ry]=(0,q.useState)(0),sr=!!dn&&!b&&!Ht&&!h&&jt.w>=340&&jt.w>jt.h&&!nn,dp=nn?Mi+Ir:dn&&!sr&&!Tn?(Kn?Math.max(0,Kn-iy)+14:b?100:66)+Jn:Jn;ei.current=ci?-Math.round(re.current.h*.0245):(Vs-Math.max(dp,op))/2,ni.current=ci?1.12*(Tl.current>0&&Zo>Tl.current?Zo/Tl.current:1):Math.max(.3,Math.min(1,(re.current.h-Vs-Math.max(dp,op))/Math.max(1,re.current.h))),(0,q.useEffect)(()=>{let a=ta.current;if(!a||!Si.current||Ae.current!=="orbit")return;let _=window.setTimeout(()=>{ta.current===a&&Si.current&&Ti(wp(a.f0,a.id),400)},80);return()=>window.clearTimeout(_)},[nn,Mi,sr]);let Qo=(0,q.useRef)(null),or=(0,q.useRef)(null),gh=(0,q.useRef)(null),Bi=(0,q.useRef)(null),jo=(0,q.useRef)("");(0,q.useEffect)(()=>{let a=gh.current;if(!a){jo.current="no-glCv";return}let _=null;try{_=new hh(a,()=>{requestAnimationFrame(()=>Pr.current&&Pr.current())}),Bi.current=_,jo.current="",requestAnimationFrame(()=>Pr.current&&Pr.current())}catch(d){jo.current="init:"+(d?.message||String(d)),Bi.current=null}return()=>{_&&_.dispose(),Bi.current===_&&(Bi.current=null)}},[bt]);let Pr=(0,q.useRef)(null),Wt=(0,q.useRef)(null),si=(0,q.useRef)(null),Si=(0,q.useRef)(null),ta=(0,q.useRef)(null),ke=(0,q.useRef)(null),$r=(0,q.useRef)(_a),xh=(0,q.useRef)(()=>{}),ui=(0,q.useRef)([]),ea=(0,q.useRef)(0),ki=(0,q.useRef)(0),Lr=(0,q.useRef)(new Set),Ae=(0,q.useRef)("orbit");Ae.current=yt;let Dr=e.walls.some(a=>a.length>0),fp=C?n:null,[sy,oy]=(0,q.useState)(0),pp=(0,q.useRef)(null),Nr=(0,q.useRef)({}),gn=(0,q.useRef)({}),[wi,xs]=(0,q.useState)(!1),hi=e.side==="wardrobe",yh=()=>{let a=[],_=Jt.current.walls,d=_.length;return _.forEach((L,B)=>{let O=(L.units||[]).filter(Y=>Y.ward?.doorMode==="sliding"&&(Y.ward.role==="wardrobe"||Y.ward.role==="corner")).slice().sort((Y,ot)=>Y.from-ot.from),F=[];for(let Y of O){let ot=F[F.length-1];ot&&Math.abs(Y.from-ot.a1)<=10?(ot.a1=Math.max(ot.a1,Y.from+Y.width),ot.bays.push({id:Y.id,a0:Y.from,a1:Y.from+Y.width})):F.push({a0:Y.from,a1:Y.from+Y.width,firstId:Y.id,nP:Math.max(2,Math.min(5,Y.ward?.slidePanels||2)),bays:[{id:Y.id,a0:Y.from,a1:Y.from+Y.width}]})}let Z=O.find(Y=>Y.ward?.cornerKind==="sliding"&&Y.ward?.leg==="A"&&Y.ward?.cornerId);if(Z&&Z.ward?.cornerId){let Y=Z.ward.cornerId,ot=B+1<d?_[B+1]:d>=3?_[0]:void 0,rt=B>0?_[B-1]:d>=3?_[d-1]:void 0,ft=!!(ot&&(ot.units||[]).some(Bt=>Bt.ward?.cornerId===Y&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from<800)),Ut=!!(rt&&(rt.units||[]).some(Bt=>Bt.ward?.cornerId===Y&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from+Bt.width>rt.length-800)),Xt=Z.depth??650;for(let Bt of F)ft&&Bt.a1>=L.length-20&&(Bt.a1=Math.max(Bt.a0+400,L.length-Xt)),Ut&&Bt.a0<=20&&(Bt.a0=Math.min(Bt.a1-400,Xt))}a.push(...F)}),a},mp=a=>a?yh().find(_=>_.bays.some(d=>d.id===a)):void 0,gp=a=>{let _=ys(),d=yh(),L=a?d.find(B=>B.bays.some(O=>O.id===a)):void 0;for(let B of d){let O=Bm(B.a0,B.a1,B.nP,B.bays,L&&B===L?a:null);for(let F=0;F<B.nP;F++){let Z=B.firstId+"#s"+F;gn.current[Z]={from:ar(gn.current[Z],0),to:O[F]||0,t0:_,ms:900}}}na()},ay=()=>{let a=[];for(let _ of Jt.current.walls){let d=(_.units||[]).filter(O=>O.ward?.doorMode==="sliding"&&(O.ward.role==="wardrobe"||O.ward.role==="corner")).slice().sort((O,F)=>O.from-F.from),L=null,B=-1e9;for(let O of d){if(!L||O.from>B+2){L=O;let F=Math.max(2,Math.min(5,O.ward?.slidePanels||2));for(let Z=0;Z<F;Z++)a.push(L.id+"#s"+Z)}B=Math.max(B,O.from+O.width)}}return a},xp=()=>ay().some(a=>gn.current[a]&&gn.current[a].to!==0)||!!(l&&l.length),qs=()=>{if(xp()){Cl();return}let a=n&&mp(n)?n:null;gp(a),c&&c()},Rl=()=>{qs();let a=[];Jt.current.walls.forEach((d,L)=>(d.units||[]).forEach(B=>{B.ward&&(B.ward.role==="wardrobe"||B.ward.role==="corner")&&!B.ward.cornerPost&&!B.ward.cornerBay&&a.push({wi:L,u:B})}));let _=a.find(d=>d.u.id===n)||a[0];_&&(r(_.wi,_.u.id),Gs(!0),Oi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:_.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Cl=()=>{let a=ys();for(let _ of Object.keys(gn.current))gn.current[_]={from:ar(gn.current[_],0),to:0,t0:a,ms:900};na(),xs(!1),u&&u()},Il=(0,q.useRef)(0),vh=(0,q.useRef)(null),ys=()=>typeof performance<"u"?performance.now():Date.now(),ar=(a,_)=>{if(!a)return _;let d=(ys()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*Nm(d)},na=()=>{if(Il.current)return;let a=()=>{Il.current=0,oy(d=>d+1),[...Object.values(Nr.current),...Object.values(gn.current)].some(d=>ys()-d.t0<d.ms)&&(Il.current=requestAnimationFrame(a))};Il.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let _=vh.current;if(_===null)vh.current=a;else if(_.join("|")!==a.join("|")){let d=ys(),L=Y=>{let ot=[];for(let rt of e.walls){let ft=(rt.units||[]).find(Ut=>Ut.id===Y);if(ft)try{zm(e,ft,ft.width,Es(ft,e.ceiling).height).forEach((Ut,Xt)=>ot.push(Y+"#"+Xt))}catch{}}return ot},B=Y=>{let ot=new Set;for(let rt of Y)rt.startsWith("@")?L(rt.slice(1)).forEach(ft=>ot.add(ft)):ot.add(rt);return ot},O=B(_),F=B(a),Z=!1;for(let Y of F)O.has(Y)||(Nr.current[Y]={from:ar(Nr.current[Y],0),to:1,t0:d,ms:900},Z=!0);for(let Y of O)F.has(Y)||(Nr.current[Y]={from:ar(Nr.current[Y],1),to:0,t0:d,ms:900},Z=!0);vh.current=a,Z&&na()}}let yp=Object.keys(Nr.current).filter(a=>ar(Nr.current[a],0)>.001||Nr.current[a].to===1),Pl={};for(let a of yp)Pl[a]=ar(Nr.current[a],1);let vp={};for(let a of Object.keys(gn.current))vp[a]=ar(gn.current[a],0);let ly=[...new Set([...l||[],...yp])],zi=(0,q.useMemo)(()=>Dr?va(e,{legs:j,lights:G,inside:at,finishes:e.finishes,dark:st,openId:o||null,openFronts:ly,openFrac:Pl,slideFrac:vp,seamsFor:fp,people:pt.on&&pt.figs.length?pt.figs:void 0,ledAlways:!1,hobOn:ut,fillCupboards:Mt}):null,[e,j,G,at,st,Dr,o,l,fp,pt,ut,Mt,sy]),Re=(0,q.useRef)(null),[_h,cy]=(0,q.useState)({zone:"splash",fin:{on:!0,kind:"tiles",style:"metro"},label:"Tiles"}),[uy,_p]=(0,q.useState)(!1),[x1,bp]=(0,q.useState)(null),Ys=(0,q.useRef)(null),$s=(0,q.useRef)(!1),Mp=(0,q.useRef)(_h);Mp.current=_h,Re.current=zi;try{window.__wallPatches=zi?zi.wallPatches||[]:[]}catch{}let Ur=(0,q.useRef)(!1),hy=zi?`${zi.bbox.map(Math.round).join(",")}|${e.ceiling}|${jt.w}x${jt.h}`:"",Jt=(0,q.useRef)(e);Jt.current=e;let lr=(0,q.useRef)(n);lr.current=n;let di=(0,q.useRef)(!1),bh=(0,q.useRef)(!1);bh.current=ir==="showroom",(0,q.useEffect)(()=>{Ks.current()},[ir]);let Sp=(0,q.useRef)(!1);Sp.current=!!i,(0,q.useEffect)(()=>{Ks.current()},[i]);let Zs=(0,q.useRef)("small"),[Js,dy]=(0,q.useState)("small"),fy=()=>{let a=Zs.current==="small"?"big":Zs.current==="big"?"off":"small";Zs.current=a,dy(a),Ks.current()},Zr=()=>{let a=or.current,_=Re.current;if(!a||!_)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let et=document.getElementById("view3d-fallback");et&&(et.hidden=!1,et.style.display="flex");return}let L=re.current.w,B=re.current.h,O=Hm(L,B,window.devicePixelRatio||1,di.current);(a.width!==Math.round(L*O)||a.height!==Math.round(B*O))&&(a.width=Math.round(L*O),a.height=Math.round(B*O)),d.setTransform(O,0,0,O,0,0),a.dataset.dpr=String(O),a.dataset.renderer=ya.engine,a.dataset.toneMapping=ya.toneMapping,a.dataset.colorSpace=ya.outputColorSpace,a.dataset.lighting=ya.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Wt.current||(ro($.current),Wt.current=co(_,Jt.current,io(_,Jt.current,L,B),L,B),si.current={...Wt.current}),Wt.current&&(a.dataset.camDist=String(Math.round(Wt.current.dist)),a.dataset.camHome=si.current?String(Math.round(si.current.dist)):""),window.__unitBoxOf=et=>Wt.current?cr(et,Wt.current):null,window.__aim=(et,ct,xt,Dt,$t,ue)=>{let It=_.segs.find(de=>de.wi===et);return It?(Wt.current={target:[It.a[0]+It.dir[0]*ct,It.a[1]+It.dir[1]*ct,xt],yaw:Math.atan2(It.n[1],It.n[0])+$t,elev:ue,dist:Dt},setTimeout(()=>Cn(),0),!0):!1},window.__windowDressProbe=()=>Jt.current.walls.flatMap((et,ct)=>(et.openings||[]).filter(xt=>xt.kind==="window").map(xt=>{let Dt=_.segs.find(oe=>oe.wi===ct),$t=Xi(Wt.current,re.current.w,re.current.h),ue=ei.current||ni.current!==1?{...$t,oy:ei.current,focal:$t.focal*ni.current}:$t,It=Dt?[[xt.from-200,xt.sill+xt.height+150],[xt.from+xt.width+200,xt.sill+xt.height+150],[xt.from-200,xt.sill-90],[xt.from+xt.width+200,xt.sill-90]].map(([oe,Xe])=>so(ue,[Dt.a[0]+Dt.dir[0]*oe,Dt.a[1]+Dt.dir[1]*oe,Xe])):[],de=_.objs.flatMap(oe=>oe.faces).filter(oe=>oe.tag&&oe.tag.wi===ct&&/^Window dressing:/.test(oe.tag.label));return{wi:ct,pts:It,w:re.current.w,h:re.current.h,count:de.length,labels:[...new Set(de.map(oe=>oe.tag.label))],colours:[...new Set(de.map(oe=>oe.c))]}})),a.dataset.fov=String(Ae.current==="walk"?$r.current:40),ke.current&&(a.dataset.walk=`${Math.round(ke.current.pos[0])},${Math.round(ke.current.pos[1])},${ke.current.yaw.toFixed(3)}`),ke.current||(ke.current=tc(_,Jt.current));let F=Ae.current==="orbit"?Xi(Wt.current,L,B):jl(ke.current,L,B,$r.current),Z=ei.current||ni.current!==1?{...F,oy:ei.current,focal:F.focal*ni.current}:F;{let et=Jt.current.walls.flatMap(xt=>xt.units||[])[0],ct=et&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.firstUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round((ct[1]+ct[3])/2):""}{let et=Jt.current.walls.filter(xt=>!!xt.isl).flatMap(xt=>xt.units||[])[0],ct=et&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.islUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round(ct[1]+(ct[3]-ct[1])*.12):""}{let et=lr.current,ct=et&&Ae.current==="orbit"&&Wt.current?cr(et,Wt.current):null;a.dataset.unitBox=ct?ct.map(xt=>Math.round(xt)).join(","):""}a.dataset.cam=Z.pos.map(et=>Math.round(et)).join(","),a.dataset.fast=di.current?"1":"0";{let et=Jt.current.island;if(et&&et.kind==="island"&&Ae.current==="orbit"){let ct=et.rot*Math.PI/180,xt=Math.cos(ct),Dt=Math.sin(ct),$t=et.length/2,ue=so(Z,[et.x+xt*$t-Dt*560,-(et.y+Dt*$t+xt*560),420]);a.dataset.islPx=ue?ue.map(It=>Math.round(It)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=mn.current?"1":"0";{let et=window.__probeUnit,ct=et&&Ae.current==="orbit"&&Wt.current?cr(et,Wt.current):null;et&&(a.dataset.probePx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round((ct[1]+ct[3])/2):"")}{let et=Jt.current;a.dataset.dressProps=String(wm(et).length),a.dataset.dressPend=String(Sm(et).length),a.dataset.cupboardDress=String(_.objs.reduce((ct,xt)=>ct+xt.faces.filter(Dt=>Dt.cupboardDress).length,0)),a.dataset.fillCupboards=Nt.current?"1":"0"}a.dataset.ledAlpha=Pt.current.toFixed(3),a.dataset.mainFade=Kt.current.toFixed(3),a.dataset.hobOn=qt.current.hob.join(","),a.dataset.openFronts=qt.current.open.join(",");{let et=window.__probeTag;if(et){let ct=Dt=>et.startsWith("sw:")?Dt.part==="switch"&&Dt.label===et:et.startsWith("hob:")?Dt.unitId===et.slice(4):et.startsWith("front:")?(()=>{let $t=et.split(":");return Dt.part==="front"&&Dt.unitId===$t[1]&&Dt.front===Number($t[2])})():!1,xt="";for(let Dt of ui.current){if(!ct(Dt.tag)||Dt.pts.length<3)continue;let $t=Dt.pts.reduce((de,oe)=>de+oe[0],0)/Dt.pts.length,ue=Dt.pts.reduce((de,oe)=>de+oe[1],0)/Dt.pts.length,It=Ts(ui.current,$t,ue);if(It&&ct(It)){xt=Math.round($t)+","+Math.round(ue);break}}a.dataset.probeTagPx=xt}}{let et=Jt.current.walls.filter(xt=>xt.isl).flatMap(xt=>xt.units||[])[0],ct=et&&Jt.current.island&&Jt.current.island.kind!=="island"&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.islUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round(ct[1]+(ct[3]-ct[1])*.12):""}Ae.current==="orbit"&&Wt.current&&(a.dataset.target=Wt.current.target.map(et=>Math.round(et)).join(",")+","+Math.round(Wt.current.dist)),a.dataset.shadows=String(We.current),a.dataset.shadowMode=ud(Jt.current);{let et=new Set(Jt.current.walls.filter(xt=>xt.isl).flatMap(xt=>(xt.units||[]).map(Dt=>Dt.id))),ct=_.objs.find(xt=>xt.unitId&&et.has(xt.unitId)&&xt.fwd&&(Jt.current.walls.find(Dt=>Dt.isl==="front"),!0));a.dataset.islFwd=ct&&ct.fwd?Math.round((Math.atan2(ct.fwd[1],ct.fwd[0])*180/Math.PI+360)%360)+"":""}let Y=Wt.current&&si.current?Wt.current.yaw-si.current.yaw:0,ot=Ae.current==="orbit"&&!lr.current&&!!Wt.current&&!!si.current&&Wt.current.dist>si.current.dist*.7&&Wt.current.elev<1&&Math.abs(Math.sin(Y))>.8,rt=typeof window<"u"&&window.innerWidth<600?.45:1,ft={contactAlways:!0,clipFloor:!0,fadeNear:ot,shadows:We.current/100*rt,cutaway:Ae.current==="orbit",nice:!1,selected:lr.current,accent:zn.draftCopper,dark:st,lights:Jt.current.lights===!0||Kt.current>.001,level:(Jt.current.lights===!0?Ii(Jt.current):dt.current)/100*Kt.current,ledAlpha:Pt.current,fast:di.current,walk:Ae.current==="walk",wire:mn.current};if(!!Bi.current&&!mn.current)try{Bi.current.render(_,Z,ft,L,B,O),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Bi.current.drawCalls)}catch(et){a.dataset.glActive="0",a.dataset.glErr="render:"+(et?.message||String(et))}else a.dataset.glActive="0",jo.current&&(a.dataset.glErr=jo.current);let Xt=a.dataset.glActive==="1";Xt&&di.current?d.clearRect(0,0,L,B):ui.current=ws(d,_,Z,Xt?{...ft,glOverlay:!0}:ft);{let et=Xm;a.dataset.selOutline=et?et.length+":"+Math.round(Math.min(...et.map(ct=>ct[0])))+","+Math.round(Math.min(...et.map(ct=>ct[1])))+","+Math.round(Math.max(...et.map(ct=>ct[0])))+","+Math.round(Math.max(...et.map(ct=>ct[1]))):""}if($s.current&&Ys.current!==null&&d){let et=a.width/Math.max(1,a.clientWidth||a.width);d.save(),d.fillStyle="rgba(31,79,143,0.22)",d.strokeStyle="rgba(31,79,143,0.9)",d.lineWidth=3*et;for(let ct of ui.current)!ct.tag||ct.tag.part!=="wall"&&ct.tag.part!=="splash"||ct.tag.wi!==Ys.current||!ct.tag.wfZone||ct.pts.length<3||(d.beginPath(),ct.pts.forEach((xt,Dt)=>Dt?d.lineTo(xt[0],xt[1]):d.moveTo(xt[0],xt[1])),d.closePath(),d.fill(),d.stroke());d.restore()}a.__hits=ui.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(gn.current).map(et=>et+"="+ar(gn.current[et],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(Pl).map(et=>et+"="+Pl[et].toFixed(2)).join(",");{let et=Qo.current;if(et&&et.id==="view3d-wrap"&&!Ht&&!bt&&!h&&Ae.current==="orbit"&&et.clientWidth>0&&et.parentElement&&(K.current?K.current.clientHeight:0)>et.clientWidth*1.15){let xt=a.width/Math.max(1,a.clientWidth||et.clientWidth),Dt=1e9,$t=-1e9,ue=1e9,It=-1e9;for(let oe of ui.current)if(!(!oe.tag||!oe.tag.unitId))for(let Xe of oe.pts)Dt=Math.min(Dt,Xe[0]),$t=Math.max($t,Xe[0]),ue=Math.min(ue,Xe[1]),It=Math.max(It,Xe[1]);let de=K.current?K.current.clientHeight:et.clientHeight;if($t>Dt&&It>ue&&de>0){let oe=et.clientWidth,Xe=Math.round(Math.max(de*.45,Math.min(de*.6,oe*((It-ue)/($t-Dt))*1.12)));Tl.current=Xe;let En=typeof window<"u"&&window.innerWidth<600?Math.max(Xe,Math.min(361,Math.round(de-120))):Xe;Math.abs(En-wl.current)>3&&(wl.current=En,ip(En))}}else wl.current&&(wl.current=0,ip(0))}if(a.__sizeLabs=[],Sp.current&&!mn.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ct=Wm(_,Z,Jt.current.ceiling,lr.current);{d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif";let xt=Ae.current==="walk",Dt=Zs.current==="big",$t=[],ue=[];if(ct.slice().sort((It,de)=>(de.unitId===lr.current?1:0)-(It.unitId===lr.current?1:0)||de.pxW-It.pxW).forEach(It=>{let de=d.measureText(It.text).width+12*et,oe=20*et,Xe=It.x,En=It.y;if(!(Xe<0||Xe>Z.w||En<0||En>Z.h)){{let Ri=ui.current||[],oi=null;for(let kn=Ri.length-1;kn>=0;kn--){let An=Ri[kn].pts,Ss=!1;for(let Gi=0,hr=An.length-1;Gi<An.length;hr=Gi++)An[Gi][1]>En!=An[hr][1]>En&&Xe<(An[hr][0]-An[Gi][0])*(En-An[Gi][1])/(An[hr][1]-An[Gi][1]||1e-9)+An[Gi][0]&&(Ss=!Ss);if(Ss){oi=Ri[kn].tag;break}}if(oi&&oi.unitId&&oi.unitId!==It.unitId||oi&&!oi.unitId&&oi.part==="wall")return}xt&&(Xe-de/2<200*et&&En+oe/2>Z.h-120*et||Zs.current!=="off"&&Xe-de/2<(Dt?165:115)*et&&En-oe/2<(Dt?135:95)*et)||$t.some(Ri=>Math.abs(Ri[0]-Xe)<Ri[2]+de/2+2&&Math.abs(Ri[1]-En)<Ri[3]+oe/2+1)||($t.push([Xe,En,de/2,oe/2]),ue.push(It))}}),d.restore(),ct=ue,ct.length&&!ct.some(It=>/ x /.test(It.text))){let It=ct.reduce((de,oe)=>oe.pxW>de.pxW?oe:de);It.full&&(It.text=It.full)}}ct.sort((xt,Dt)=>xt.text.length-Dt.text.length),d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=ct.map(xt=>({x:xt.x/et,y:xt.y/et,unitId:xt.unitId,text:xt.text})),window.__unitBoxOf=xt=>Wt.current?cr(xt,Wt.current):null,ct.forEach((xt,Dt)=>{let $t=d.measureText(xt.text).width+12*et,ue=20*et,It=xt.x-$t/2,de=xt.y-ue/2;if(d.fillStyle=st?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=st?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(It,de,$t,ue,6*et):d.rect(It,de,$t,ue),d.fill(),d.stroke(),d.fillStyle=st?"#fff":"#222",d.fillText(xt.text,xt.x,xt.y+1*et),Dt===0){let oe=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((It+4*et)*oe)+","+Math.round(xt.y*oe)}}),d.restore(),a.dataset.sizeLabels=String(ct.length),a.dataset.sizeText=ct.slice(0,12).map(xt=>xt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Bt=()=>{let et=gh.current;if(!(!et||et===a)){for(let ct of Object.keys(a.dataset)){let xt=a.dataset[ct];et.dataset[ct]!==xt&&(et.dataset[ct]=xt)}for(let ct of Object.keys(et.dataset))ct in a.dataset||delete et.dataset[ct]}};{let et=bh.current?[]:Gm(_,Z),ct=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*ct)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",et.forEach(xt=>{let Dt=d.measureText("Boiler").width+12*ct,$t=20*ct;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(xt.x-Dt/2,xt.y-$t/2,Dt,$t),d.strokeRect(xt.x-Dt/2,xt.y-$t/2,Dt,$t),d.fillStyle="#1d1d1f",d.fillText("Boiler",xt.x,xt.y)}),d.restore(),a.__boilerLabs=et.map(xt=>({x:xt.x/ct,y:xt.y/ct,unitId:xt.unitId})),a.dataset.boilerLabels=String(et.length)}if(Ae.current==="walk"&&ke.current&&!mn.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ct=Zs.current;if(ct==="off"){d.restore?.(),Bt();return}let xt=ct==="small",Dt=a.clientWidth||360,$t=ke.current,ue=(xt?Math.min(100,Dt*.28):150)*et,It=(xt?Math.min(80,Dt*.22):120)*et,de=Dt>(a.clientHeight||0)?(Dt-64)*et-ue:10*et,oe=10*et,Xe=_.bbox,En=(ue-16*et)/Math.max(1,Xe[2]-Xe[0]),Ri=(It-30*et)/Math.max(1,Xe[3]-Xe[1]),oi=Math.min(En,Ri),kn=Ce=>de+8*et+(Ce-Xe[0])*oi,An=Ce=>oe+20*et+(Ce-Xe[1])*oi;d.save(),d.fillStyle=st?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=st?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(de,oe,ue,It,8):d.rect(de,oe,ue,It),d.fill(),d.stroke(),d.fillStyle=st?"#eee":"#333",d.font=`bold ${Math.round(12*et)}px sans-serif`,d.textBaseline="top",xt||d.fillText("You are here",de+8*et,oe+4*et),d.strokeStyle=st?"#ddd":"#444",d.lineWidth=2,d.beginPath(),_.segs.forEach(Ce=>{Ce.isl||(d.moveTo(kn(Ce.a[0]),An(Ce.a[1])),d.lineTo(kn(Ce.a[0]+Ce.dir[0]*Ce.len),An(Ce.a[1]+Ce.dir[1]*Ce.len)))}),d.stroke(),d.fillStyle=st?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",_.segs.forEach(Ce=>{if(!Ce.isl)return;let Zl=600;d.beginPath(),d.moveTo(kn(Ce.a[0]),An(Ce.a[1])),d.lineTo(kn(Ce.a[0]+Ce.dir[0]*Ce.len),An(Ce.a[1]+Ce.dir[1]*Ce.len)),d.lineTo(kn(Ce.a[0]+Ce.dir[0]*Ce.len+Ce.n[0]*Zl),An(Ce.a[1]+Ce.dir[1]*Ce.len+Ce.n[1]*Zl)),d.lineTo(kn(Ce.a[0]+Ce.n[0]*Zl),An(Ce.a[1]+Ce.n[1]*Zl)),d.closePath(),d.fill()});let Ss=kn($t.pos[0]),Gi=An($t.pos[1]),hr=Math.cos($t.yaw),pa=Math.sin($t.yaw),Vi=et;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Vi,d.beginPath(),d.moveTo(Ss+hr*15*Vi,Gi+pa*15*Vi),d.lineTo(Ss-hr*8*Vi-pa*9*Vi,Gi-pa*8*Vi+hr*9*Vi),d.lineTo(Ss-hr*8*Vi+pa*9*Vi,Gi-pa*8*Vi-hr*9*Vi),d.closePath(),d.stroke(),d.fill(),d.restore()}Bt()},Ll=(0,q.useRef)(0);(0,q.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,_=e.lights===!0?1:0;if(Math.abs(Pt.current-a)<.001&&Math.abs(Kt.current-_)<.001)return;let d=performance.now(),L=Pt.current,B=Kt.current;cancelAnimationFrame(Ll.current);let O=F=>{let Z=Math.min(1,(F-d)/300);Pt.current=L+(a-L)*Z,Kt.current=B+(_-B)*Z,Zr(),Z<1&&(Ll.current=requestAnimationFrame(O))};return Ll.current=requestAnimationFrame(O),()=>cancelAnimationFrame(Ll.current)},[e.dress&&e.dress.led,e.lights]);let Cn=()=>{ea.current||(ea.current=requestAnimationFrame(()=>{ea.current=0,Zr()}))};Pr.current=Cn;let Ks=(0,q.useRef)(Cn);Ks.current=Cn,(0,q.useEffect)(()=>{let a=()=>Ks.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,q.useEffect)(()=>{let a=up.current;if(!dn||!a){hp(0);return}let _=()=>{hp(Math.round(a.getBoundingClientRect().height));let L=document.getElementById("unit-back-btn"),B=document.getElementById("open-unit-btn");ry((L?L.getBoundingClientRect().height+4:0)+(B?B.getBoundingClientRect().height+4:0))};if(_(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(_);return d.observe(a),()=>d.disconnect()},[dn,!!b,n]),(0,q.useEffect)(()=>{let a=Re.current;!a||Ur.current||!Wt.current||ki.current||(ro($.current),Wt.current=co(a,Jt.current,io(a,Jt.current,re.current.w,Yr(re.current.w,re.current.h)),re.current.w,Yr(re.current.w,re.current.h)),si.current={...Wt.current},Cn())},[hy]),(0,q.useEffect)(()=>{Cn()},[zi,jt,yt,n,st,J,bt,Tt,vt,m,lp,Vs,dn,Kn,Jn,Ht]),(0,q.useEffect)(()=>{let a=Qo.current;if(!a)return;let _=()=>{let B=Math.max(h?60:200,Math.round(a.clientWidth)),O=Math.max(h?60:200,Math.round(a.clientHeight));ey(F=>F.w===B&&F.h===O?F:{w:B,h:O})};_();let d=requestAnimationFrame(_),L=null;return typeof ResizeObserver<"u"?(L=new ResizeObserver(_),L.observe(a)):window.addEventListener("resize",_),()=>{cancelAnimationFrame(d),L?L.disconnect():window.removeEventListener("resize",_)}},[Dr,bt]),(0,q.useEffect)(()=>{let a=K.current;if(!a)return;let _=()=>{let L=window.innerWidth>=fh;if(Me(ot=>ot===L?ot:L),bt){le(ot=>ot.w===a.clientWidth&&ot.h===a.clientHeight?ot:{w:a.clientWidth,h:a.clientHeight});return}if(h){le(ot=>ot.w===a.clientWidth&&ot.h===a.clientHeight?ot:{w:a.clientWidth,h:a.clientHeight});return}let B=a.getBoundingClientRect().top+window.scrollY,O=document.getElementById("tab-bar"),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,Z=O&&getComputedStyle(O).display!=="none"&&!xa()?O.getBoundingClientRect().top:F,Y=Math.round(Sn(Math.min(Z,F)-(B-window.scrollY)-(xa()?30:10),L?420:300,4e3));le(ot=>ot.w===a.clientWidth&&ot.h===Y?ot:{w:a.clientWidth,h:Y})};_(),window.addEventListener("resize",_);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(_),d.observe(a),a.parentElement&&d.observe(a.parentElement),!bt&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",_),d&&d.disconnect()}},[bt,Dr,h]),(0,q.useEffect)(()=>()=>{ea.current&&cancelAnimationFrame(ea.current),ki.current&&cancelAnimationFrame(ki.current)},[]),(0,q.useEffect)(()=>{if(!h)return;Cn();let a=setTimeout(()=>{let _=Qo.current;!Dr||!_||_.clientWidth<80||_.clientHeight<80?R&&R():Cn()},700);return()=>clearTimeout(a)},[h,Dr]),(0,q.useEffect)(()=>()=>{me&&URL.revokeObjectURL(me.url)},[me]);let Ti=(a,_=700)=>{ki.current&&cancelAnimationFrame(ki.current);let d=Wt.current?{...Wt.current,target:[...Wt.current.target]}:a,L=performance.now(),B=O=>{let F=f1(Sn((O-L)/_,0,1));Wt.current={target:[Ml(d.target[0],a.target[0],F),Ml(d.target[1],a.target[1],F),Ml(d.target[2],a.target[2],F)],yaw:p1(d.yaw,a.yaw,F),elev:Ml(d.elev,a.elev,F),dist:Ml(d.dist,a.dist,F)},di.current=F<1,Zr(),ki.current=F<1?requestAnimationFrame(B):0};ki.current=requestAnimationFrame(B)},py=()=>{let a=ke.current;if(a){let _=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Wt.current={target:[a.pos[0]+_[0]*1500,a.pos[1]+_[1]*1500,a.pos[2]+_[2]*1500],yaw:Math.atan2(-_[1],-_[0]),elev:Math.asin(Sn(-_[2],-1,1)),dist:1500}}Rt("orbit"),Ae.current="orbit"},cr=(a,_)=>{let d=Re.current;if(!d)return null;let L=d.units.get(a);if(!L)return null;let B=Es(L.u,Jt.current.ceiling),O=Jt.current.walls[L.wi],F=d.segs.find(ct=>ct.wi===L.wi);if(!F)return null;let Z=O&&jm(O.units||[],L.u)?{...B,height:Qm(Jt.current.ceiling)-B.bottom}:B,{w:Y,h:ot}=re.current,rt=Xi(_,Y,ot),ft={...rt,oy:ei.current,focal:rt.focal*ni.current},Ut=1e9,Xt=1e9,Bt=-1e9,et=-1e9;for(let ct of[L.u.from,L.u.from+L.u.width])for(let xt of[0,Z.depth])for(let Dt of[Z.bottom,Z.bottom+Z.height]){let $t=so(ft,[F.a[0]+F.dir[0]*ct+F.n[0]*xt,F.a[1]+F.dir[1]*ct+F.n[1]*xt,Dt]);if(!$t)return null;Ut=Math.min(Ut,$t[0]),Bt=Math.max(Bt,$t[0]),Xt=Math.min(Xt,$t[1]),et=Math.max(et,$t[1])}return[Ut,Xt,Bt,et]},wp=(a,_)=>{let{w:d,h:L}=re.current,B=Re.current&&Re.current.units.get(_);if(!B)return a;let O=id(B.u.kind),F={...a,elev:O?Math.min(a.elev,.14):a.elev},Z=L/2+ei.current,Y=36,ot=L-Math.max(8,L-Z-(Z-Y));for(let rt=0;rt<6;rt++){let ft=cr(_,F);if(!ft)break;let Ut=Math.max((ft[2]-ft[0])/((nn?.6:.9)*d),(ft[3]-ft[1])/Math.max(60,2*Math.min(Z-Y,ot-Z)*(nn?2*Math.min(Z-Y,ot-Z)<240?.97:.86:.98)));if(!isFinite(Ut)||Ut<=0||(F={...F,dist:Math.max(600,Math.min(a.dist*(nn?3:1.05),F.dist*Ut))},Math.abs(Ut-1)<.03))break}return F},y1=a=>{for(let _ of Jt.current.walls){let d=(_.units||[]).find(L=>L.id===a);if(d)return id(d.kind)}return!1},Tp=(0,q.useRef)(!1);(0,q.useEffect)(()=>{!n&&!Si.current&&Fi("")},[n]);let Mh=a=>{let _=Re.current;if(!_)return;let d=Zm(_,a,Jt.current);if(!d)return;let{w:L,h:B}=re.current,O=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(L,B)<500,F=O?wp(d,a.unitId):d;ta.current=O?{id:a.unitId,f0:d}:null,rr(null),S.current=!1,Ae.current==="walk"&&py(),!Si.current&&Wt.current&&(Si.current={...Wt.current}),gs(!0),Fi(ty(Jt.current,a)),Ur.current=!0,Ti(F)};(0,q.useEffect)(()=>{if(!o||Si.current&&ta.current&&ta.current.id===o)return;let a=Jt.current.walls.findIndex(d=>(d.units||[]).some(L=>L.id===o));if(a<0)return;let _=setTimeout(()=>Mh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(_)},[o]);let Ep=()=>{rr(null),S.current=!1;let a=Si.current||si.current;Si.current=null,gs(!1),Fi(""),a&&Ti(a),p&&p()},ia=()=>{Si.current=null,gs(!1),Fi(""),p&&p()},v1=()=>{let a=Re.current;a&&Ae.current!=="walk"&&(Si.current||(Ur.current=!0,rr(null),S.current=!1,ro($.current),Ti(co(a,Jt.current,io(a,Jt.current,re.current.w,Yr(re.current.w,re.current.h)),re.current.w,Yr(re.current.w,re.current.h)),600)))};At.current=a=>{let _=Jt.current;if(a==="main")s(_.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:_.lightLevel})||100});else if(a==="led"){let d=!Mm(_);s({dress:{..._.dress||{},led:d},lighting:{..._.lighting||{},underCab:d}})}else if(a==="pend"){let d=!bm(_);s({dress:{..._.dress||{},pendants:d},lighting:{..._.lighting||{},pendants:d}})}};let my=()=>{let a=Re.current;if(!a)return;let _=null;try{_=hg(Jt.current,re.current.w,re.current.h,a)?.orbit||null}catch{_=null}_&&(Ur.current=!0,bh.current=!0,rr("showroom"),S.current=!0,Ti(_,600))},gy=a=>{let _=Re.current;_&&(Ur.current=!0,rr(a),S.current=!0,Ti(Ym(_,Jt.current,a,re.current.w,re.current.h),600))},Dl=()=>{rr(null),S.current=!1,Si.current=null,gs(!1),Fi("");let a=Re.current;if(a){if(Ae.current==="walk"){ke.current=tc(a,Jt.current),$r.current=_a,Zr();return}ro($.current),si.current=co(a,Jt.current,io(a,Jt.current,re.current.w,Yr(re.current.w,re.current.h)),re.current.w,Yr(re.current.w,re.current.h)),Ur.current=!1,Ti(si.current)}},xy=()=>{let a=Jt.current,_=eg(a).filter(L=>Km(L.unit.kind)&&L.unit.kind!=="filler"),d=_.find(L=>L.unit.id===lr.current)||_[0];if(!d){nt("Add a base unit first, then Look under shows its legs.");return}nt(""),Mh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},In=(0,q.useRef)(new Map),je=(0,q.useRef)(null),Sh=(0,q.useRef)(null),Hi=(0,q.useRef)(0),wh=(0,q.useRef)({vx:0,vy:0,t:0,x:0,y:0}),vs=(0,q.useRef)(0),ra=a=>{let _=or.current.getBoundingClientRect();return{x:a.clientX-_.left,y:a.clientY-_.top}},Ap=a=>{let _=Re.current;if(!_)return a;let d=1500,L=_.bbox;return[Sn(a[0],L[0]-d,L[2]+d),Sn(a[1],L[1]-d,L[3]+d),Sn(a[2],0,Jt.current.ceiling)]},Nl=(a,_,d,L)=>{let B=Xi({...a,target:_},re.current.w,re.current.h),O=a.dist/(B.focal*ni.current);return Ap([_[0]-B.r[0]*d*O+B.u[0]*L*O,_[1]-B.r[1]*d*O+B.u[1]*L*O,_[2]-B.r[2]*d*O+B.u[2]*L*O])},Rp=(a,_,d,L,B,O)=>{let F=re.current.w,Z=re.current.h,Y=Xi({...a,target:_,dist:d},F,Z),ot=B-F/2,rt=O-Z/2-ei.current,ft=(d-L)/(Y.focal*ni.current);return Ap([_[0]+(Y.r[0]*ot-Y.u[0]*rt)*ft,_[1]+(Y.r[1]*ot-Y.u[1]*rt)*ft,_[2]+(Y.r[2]*ot-Y.u[2]*rt)*ft])},Ul=()=>{let a=Wt.current;if(!a)return null;let _=Xi(a,re.current.w,re.current.h);return ei.current||ni.current<1?{..._,oy:ei.current,focal:_.focal*ni.current}:_},Cp=(a,_)=>{wh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},je.current={x:a.x,y:a.y,t:performance.now(),moved:_,o:Wt.current?{...Wt.current}:void 0,k:ke.current?{...ke.current,pos:[...ke.current.pos]}:void 0}},yy=()=>{let a=[...In.current.values()];if(a.length<2)return;let _=Wt.current;je.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:_?_.dist:3e3,fov:$r.current,target:_?[..._.target]:[0,0,0]}}},vy=a=>{ki.current&&(cancelAnimationFrame(ki.current),ki.current=0),Hi.current&&(cancelAnimationFrame(Hi.current),Hi.current=0,di.current=!1),Ur.current=!0,rr(null),S.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let _=ra(a);if(In.current.set(a.pointerId,_),di.current=!0,St.current&&(clearTimeout(St.current),St.current=0),Ot.current=!1,In.current.size===1&&a.pointerType!=="mouse"&&(St.current=window.setTimeout(()=>{St.current=0;let d=je.current;d&&!d.moved&&!d.grab&&In.current.size===1&&Qt(_.x,_.y)&&(Ot.current=!0,je.current=null)},550)),In.current.size===1){Cp(_,!1);let d=C&&Ae.current==="orbit"&&Wt.current?Ts(ui.current,_.x,_.y):null;if(d&&je.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let L=Re.current,B=Xi(Wt.current,re.current.w,re.current.h),O=Wt.current.dist/(B.focal*ni.current),F=0;if(d.part==="shelf"||d.part==="seam")F=-O/Math.max(.35,B.u[2]);else{let Y=L.units.get(d.unitId),ot=Y?Y.seg:null,rt=ot&&Math.hypot(ot.dx,ot.dy)||1,ft=ot?(B.r[0]*ot.dx+B.r[1]*ot.dy)/rt:0;F=Math.abs(ft)<.25?0:O/ft}let Z=C("start",d);Z!=null&&(je.current.grab={tag:d,v0:Z,k:F,axis:d.part==="divider"?"x":"z"},F||tt("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(je.current&&!je.current.grab&&N&&n&&Ae.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=Ts(ui.current,_.x,_.y),B=cr(n,Wt.current),O=!!L&&!L.unitId&&(L.label==="Island"||L.label==="Peninsula")&&Jt.current.walls.some(F=>!!F.isl&&(F.units||[]).some(Z=>Z.id===n));if(L&&(L.unitId===n||O)&&N.ok(n)){let F=Jt.current.walls.flatMap(ft=>ft.units||[]).find(ft=>ft.id===n),Z=F&&(F.kind==="wall"||F.kind==="wfiller")?1800:450,Y=Ul(),ot=null,rt=Z;if(Y)for(let ft of[450,Z,900,1400,1800,2e3]){let Ut=ba(Y,_.x,_.y,ft);if(Ut){ot=Ut,rt=ft;break}}je.current.mv={p0:ot||[0,0],sx:_.x,sy:_.y,on:!1,z:rt,screen:!ot}}}if(je.current&&!je.current.grab&&!je.current.mv&&Gt.current.on&&Ae.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let L=Ts(ui.current,_.x,_.y),B=L&&L.part==="person"&&L.unitId?Gt.current.figs.find(O=>"person:"+O.id===L.unitId):null;if(B){let O=Ul(),F=B.h*.5,Z=O?ba(O,_.x,_.y,F):null;Z&&(je.current.fig={id:B.id,p0:Z,x0:B.x,y0:B.y,z:F,sx:_.x,sy:_.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&je.current&&(je.current.pan=!0)}else yy()},Ip=(0,q.useRef)(0),_y=a=>{if(!In.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let O=performance.now();if(O-Ip.current<16)return;Ip.current=O}let _=ra(a);St.current&&je.current&&je.current.moved&&(clearTimeout(St.current),St.current=0),In.current.set(a.pointerId,_);let d=je.current;if(!d)return;if(In.current.size>=2&&d.pinch){let O=[...In.current.values()],F=Math.hypot(O[0].x-O[1].x,O[0].y-O[1].y)||1,Z=F/d.pinch.d;if(Ae.current==="orbit"&&Wt.current){let Y=Re.current,ot=Wt.current,rt=Sn(d.pinch.dist/Z,350,Y.radius*6+4e3),ft=Rp(ot,d.pinch.target,d.pinch.dist,rt,d.pinch.mx,d.pinch.my);ot.dist=rt;let Ut=(O[0].x+O[1].x)/2-d.pinch.mx,Xt=(O[0].y+O[1].y)/2-d.pinch.my;ot.target=Nl(ot,ft,Ut,Xt)}else if(ke.current&&Re.current){let Y=d.pinch.last??d.pinch.d;xh.current(ke.current,Re.current,(F-Y)*6),d.pinch.last=F,$r.current=_a}Cn();return}let L=_.x-d.x,B=_.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(_.x-d.fig.sx,_.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ul(),F=O?ba(O,_.x,_.y,d.fig.z):null,Z=Re.current;if(F&&Z){let Y=Math.round(d.fig.x0+(F[0]-d.fig.p0[0])),ot=Math.round(d.fig.y0-(F[1]-d.fig.p0[1]));if(Dm(Z,Y,ot,e.ceiling,150)){let rt=Gt.current;Gt.current={...rt,figs:rt.figs.map(ft=>ft.id===d.fig.id?{...ft,x:Y,y:ot}:ft)},xe(Gt.current)}}return}if(d.mv&&N){if(!d.mv.on&&Math.hypot(_.x-d.mv.sx,_.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let O=Ul(),F=null;if(d.mv.screen||!O){let Z=lr.current,Y=Re.current,ot=Z&&Y?Y.units.get(Z):void 0,rt=ot&&Y?Y.segs.find(ft=>ft.wi===ot.wi):void 0;if(O&&rt&&ot){let ft=ot.u.from+ot.u.width/2,Ut=Es(ot.u,Jt.current.ceiling),Xt=Ut.bottom+Ut.height/2,Bt=so(O,[rt.a[0]+rt.dir[0]*ft,rt.a[1]+rt.dir[1]*ft,Xt]),et=so(O,[rt.a[0]+rt.dir[0]*(ft+100),rt.a[1]+rt.dir[1]*(ft+100),Xt]);if(Bt&&et){let ct=et[0]-Bt[0],xt=et[1]-Bt[1],Dt=Math.hypot(ct,xt)||1,$t=((_.x-d.mv.sx)*ct+(_.y-d.mv.sy)*xt)/Dt*(100/Dt);F=N.move(rt.dir[0]*$t,-rt.dir[1]*$t)}}}else{let Z=ba(O,_.x,_.y,d.mv.z||450);Z&&(F=N.move(Z[0]-d.mv.p0[0],-(Z[1]-d.mv.p0[1])))}F!==null&&tt(F),Cn();return}if(d.grab){if(!d.moved&&Math.hypot(L,B)>4&&(d.moved=!0),!d.moved||!d.grab.k||!C)return;let O=d.grab.v0+(d.grab.axis==="z"?B:L)*d.grab.k,F=C("move",d.grab.tag,O);F!=null&&tt(d.grab.tag.part==="seam"?se(d.grab.tag,F):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(F)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(L,B)>8&&(d.moved=!0),!!d.moved){if(di.current=!0,d.pan&&Ae.current==="orbit"&&Wt.current&&d.o)Wt.current.target=Nl(Wt.current,d.o.target,L,B);else if(Ae.current==="orbit"&&Wt.current&&d.o){Wt.current.yaw=d.o.yaw-L*Kx,Wt.current.elev=Sn(d.o.elev+B*Qx,jx,Qf),$p();let O=performance.now(),F=wh.current;if(F.t&&O-F.t>0){let Z=O-F.t;F.vx=F.vx*.5+(_.x-F.x)/Z*.5,F.vy=F.vy*.5+(_.y-F.y)/Z*.5}F.t=O,F.x=_.x,F.y=_.y}else ke.current&&d.k&&(ke.current.yaw=d.k.yaw+L*.005,ke.current.pitch=Sn(d.k.pitch+B*.004,-1.1,1.1));Cn()}},Fl=(0,q.useRef)(()=>{});Fl.current=(a,_=!1)=>{let d=Jt.current,L=Mp.current,B=dm(d.finishes),O=Y=>{let ot=ma(d,Y);if(L.paint)return(ot.paint||"").toLowerCase()===L.paint.toLowerCase();let rt=ot.zones?.[L.zone];return!!rt&&rt.on!==!1&&!!L.fin&&rt.kind===L.fin.kind&&(rt.style||"")===(L.fin.style||"")&&(rt.grout||"")===(L.fin.grout||"")},F=_&&a.every(Y=>O(d.walls[Y])),Z=d.walls.map((Y,ot)=>{if(!a.includes(ot))return Y.wallFin?Y:{...Y,wallFin:{...ma(d,Y)}};let rt=Yh(d,Y,L.zone,{paint:L.paint,fin:L.fin});_&&(F&&!rt.removed||!F&&rt.removed)&&(rt=Yh(d,{...Y,wallFin:rt.fin},L.zone,{paint:L.paint,fin:L.fin}));let ft={...rt.fin,src:B};if(!L.paint&&L.fin&&ft.zones&&ft.zones[L.zone]){let Ut={...ft.zones[L.zone]};["height","width","from"].forEach(Xt=>{L.fin[Xt]!==void 0&&(Ut[Xt]=L.fin[Xt])}),ft.zones={...ft.zones,[L.zone]:Ut}}return{...Y,wallFin:ft}});s({walls:Z})};let Pp=(a,_)=>{let d=or.current,L=d?d.width/Math.max(1,d.getBoundingClientRect().width):1,B=(F,Z,Y)=>{let ot=!1;for(let rt=0,ft=F.length-1;rt<F.length;ft=rt++){let[Ut,Xt]=F[rt],[Bt,et]=F[ft];Xt>Y!=et>Y&&Z<(Bt-Ut)*(Y-Xt)/(et-Xt)+Ut&&(ot=!ot)}return ot},O=ui.current;for(let F=O.length-1;F>=0;F--){let Z=O[F].tag;if(Z&&(Z.part==="wall"||Z.part==="splash")&&Z.wfZone&&Z.wi!==void 0&&Z.wi>=0&&O[F].pts.length>=3&&!Jt.current.walls[Z.wi]?.isl&&B(O[F].pts,a*L,_*L))return Z.wi}return null},by=(a,_)=>{pp.current=[a,_];let d=Ts(ui.current,a,_);if($s.current){let O=Pp(a,_);O!==null&&(d={part:"wall",wi:O,label:""})}if($s.current&&d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&!Jt.current.walls[d.wi]?.isl){Fl.current([d.wi]);return}if(d&&d.part==="person")return;if(d&&d.part==="switch"){At.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let O=Jt.current.walls.flatMap(F=>F.units||[]).find(F=>F.id===d.unitId);if(O&&O.ward&&O.ward.doorMode==="sliding"){for(let rt of Object.keys(gn.current)){if(gn.current[rt].to===0||rt===O.id+"#s"+d.front)continue;let ft=pp.current;if(!ft)break;let Ut=(or.current?.__hits||[]).filter(Bt=>Bt.tag&&Bt.tag.unitId===rt.slice(0,rt.lastIndexOf("#s"))&&Bt.tag.part==="front"&&"#s"+Bt.tag.front===rt.slice(rt.lastIndexOf("#s"))&&Bt.pts.length>=3),Xt=Bt=>{let et=!1;for(let ct=0,xt=Bt.length-1;ct<Bt.length;xt=ct++){let[Dt,$t]=Bt[ct],[ue,It]=Bt[xt];$t>ft[1]!=It>ft[1]&&ft[0]<(ue-Dt)*(ft[1]-$t)/(It-$t)+Dt&&(et=!et)}return et};if(Ut.some(Bt=>Xt(Bt.pts))){gn.current[rt]={from:ar(gn.current[rt],1),to:0,t0:ys(),ms:900},na(),r(d.wi,d.unitId);return}}let F=O.id+"#s"+d.front,Z=ar(gn.current[F],0),Y=gn.current[F]?gn.current[F].to:0,ot=0;if(Y===0)ot=1;else if(Y>0){let rt=yh().find(ft=>ft.firstId===O.id);if(rt){let ft=Um(rt.a0,rt.a1,rt.nP),Ut=Number(d.front),Xt=-Fm(ft,Ut);Om(ft,Ut,Xt,rt.a0,rt.a1)!==0&&(ot=-1)}}gn.current[F]={from:Z,to:ot,t0:ys(),ms:900},na(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let O=Re.current&&Re.current.units.get(d.unitId);O&&O.u.kind==="hob"&&wt(F=>F.includes(d.unitId)?F.filter(Z=>Z!==d.unitId):[...F,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&Jt.current.walls[d.wi]?.isl){let O=Jt.current.walls.map((F,Z)=>[F,Z]).filter(([F])=>!!F.isl&&(F.units||[]).length);if(O.length){let[F,Z]=O.find(([,Y])=>Y===d.wi)||O[0];Tp.current=!0,r(Z,F.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(lr.current&&!x&&Ae.current==="orbit"){ia();return}Ht||Fe("peek");return}let L=d.wi!==void 0&&d.wi>=0&&!!(Jt.current.walls[d.wi]&&Jt.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Tp.current=L,L)return;if(!d.unitId){Mh(d);return}if(Ur.current=!0,Fi(ty(Jt.current,d)),!(typeof window<"u"&&window.innerWidth<fh)){let O=d.unitId;setTimeout(()=>My(O),420)}},My=a=>{let _=Wt.current;if(!_||Ae.current!=="orbit"||ki.current)return;let d=cr(a,_);if(!d)return;let{w:L}=re.current,B=re.current.h/2+ei.current,O=40,F=2*B-12;try{let Ut=document.getElementById("unit-pop"),Xt=or.current;if(Ut&&Xt){let Bt=Ut.getBoundingClientRect().top-Xt.getBoundingClientRect().top-8;Bt>O+40&&(F=Math.min(F,Bt))}}catch{}let Z=(d[0]+d[2])/2,Y=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>L-12||d[3]<O||d[1]>F||Z<.1*L||Z>.9*L||d[3]>F+4||d[1]<O-4&&d[3]-d[1]<F-O))return;if(d[3]>F&&d[1]-(d[3]-F)>=O&&d[2]>=12&&d[0]<=L-12&&Z>=.1*L&&Z<=.9*L){Ti({..._,target:Nl(_,_.target,0,F-d[3])},450);return}let rt=L/2-Z,ft=Math.min(Math.max(B-Y,-.5*(F-O)),.5*(F-O));Ti({..._,target:Nl(_,_.target,rt,ft)},450)},Sy=()=>{if(Ae.current==="walk"&&ke.current&&Re.current){let d=ke.current,L=d.pos[0]+Math.cos(d.yaw)*900,B=d.pos[1]+Math.sin(d.yaw)*900;nd(Re.current,Jt.current,L,B)&&(ke.current={...d,pos:[L,B,d.pos[2]]},Zr());return}let a=Wt.current,_=si.current;!a||!_||Ti({...a,dist:a.dist<_.dist*.3?_.dist:a.dist*.5},350)},wy=(a,_)=>{Hi.current&&cancelAnimationFrame(Hi.current);let d=Math.max(-2.5,Math.min(2.5,a)),L=Math.max(-2.5,Math.min(2.5,_)),B=performance.now();di.current=!0;let O=F=>{let Z=Wt.current,Y=Math.min(40,F-B);if(B=F,!Z||Ae.current!=="orbit"){Hi.current=0,di.current=!1;return}Z.yaw-=d*Y*Kx,Z.elev=Sn(Z.elev+L*Y*Qx,jx,Qf),$p();let ot=Math.exp(-Y/260);if(d*=ot,L*=ot,Zr(),Math.hypot(d,L)<.02){Hi.current=0,di.current=!1,Cn();return}Hi.current=requestAnimationFrame(O)};Hi.current=requestAnimationFrame(O)},Lp=a=>{if(St.current&&(clearTimeout(St.current),St.current=0),Ot.current){Ot.current=!1,In.current.delete(a.pointerId),je.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&je.current&&!je.current.moved&&In.current.size===1){let F=ra(a);In.current.delete(a.pointerId),je.current=null,Qt(F.x,F.y);return}let _=In.current.size;In.current.delete(a.pointerId),In.current.size===0&&di.current&&(di.current=!1,Cn());let d=je.current;if(_>=2){let F=[...In.current.values()];F.length===1?Cp(F[0],!0):je.current=null;return}if(je.current=null,d&&d.fig&&d.fig.on){jh(Gt.current);return}if(d&&d.mv&&d.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>tt(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&_===1&&Ae.current==="orbit"&&Wt.current&&a.type!=="pointercancel"){let F=wh.current;performance.now()-F.t<90&&Math.hypot(F.vx,F.vy)>.25&&wy(F.vx,F.vy)}if(d&&d.grab&&C){C("end",d.grab.tag),setTimeout(()=>tt(""),1200),!d.moved&&a.type!=="pointercancel"&&C("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let L=ra(a),B=performance.now(),O=Sh.current;if(O&&B-O.t<320&&Math.hypot(L.x-O.x,L.y-O.y)<30){Sh.current=null,vs.current&&(clearTimeout(vs.current),vs.current=0),Sy();return}Sh.current={x:L.x,y:L.y,t:B},vs.current&&clearTimeout(vs.current),vs.current=window.setTimeout(()=>{vs.current=0,by(L.x,L.y)},260)};(0,q.useEffect)(()=>{let a=or.current;if(!a)return;let _=d=>{if(d.preventDefault(),Ae.current==="orbit"&&Wt.current){let L=Wt.current,B=a.getBoundingClientRect(),O=Sn(L.dist*Math.exp(d.deltaY*.0012),350,4e4);L.target=Rp(L,L.target,L.dist,O,d.clientX-B.left,d.clientY-B.top),L.dist=O}else ke.current&&Re.current&&(xh.current(ke.current,Re.current,-d.deltaY*2.5),$r.current=_a);Ks.current()};return a.addEventListener("wheel",_,{passive:!1}),()=>a.removeEventListener("wheel",_)},[Dr]),(0,q.useEffect)(()=>{let a=or.current;if(!a)return;let _=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",_,{passive:!1}),a.addEventListener("gesturestart",_,{passive:!1}),a.addEventListener("gesturechange",_,{passive:!1}),()=>{a.removeEventListener("touchmove",_),a.removeEventListener("gesturestart",_),a.removeEventListener("gesturechange",_)}},[Dr]),(0,q.useEffect)(()=>()=>{Hi.current&&cancelAnimationFrame(Hi.current)},[]);let Ol=(0,q.useRef)(0);xh.current=(a,_,d)=>Bl(a,_,d);let Bl=(a,_,d)=>{let L=(O,F)=>nd(_,Jt.current,O,F),B=!L(a.pos[0],a.pos[1]);for(let O of[1,.5,.25]){let F=d*O,Z=[[Math.cos(a.yaw)*F,Math.sin(a.yaw)*F],[Math.cos(a.yaw)*F,0],[0,Math.sin(a.yaw)*F],...[.5,-.5,1,-1].map(Y=>[Math.cos(a.yaw+Y)*F*.8,Math.sin(a.yaw+Y)*F*.8])];for(let Y=0;Y<Z.length;Y++){let[ot,rt]=Z[Y];if(Math.abs(ot)+Math.abs(rt)<.01)continue;let ft=a.pos[0]+ot,Ut=a.pos[1]+rt;if(L(ft,Ut)||B&&!L(a.pos[0],a.pos[1])&&Math.hypot(ot,rt)>0){if(Y>0&&Y<=2&&d>0){let Bt=Math.atan2(rt,ot)-a.yaw;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),a.yaw+=Bt*.5}return a.pos=[ft,Ut,a.pos[2]],!0}}}for(let O of[1.5,-1.5,2.2,-2.2,Math.PI]){let F=d*.6,Z=Math.cos(a.yaw+O)*F,Y=Math.sin(a.yaw+O)*F;if(L(a.pos[0]+Z,a.pos[1]+Y))return a.pos=[a.pos[0]+Z,a.pos[1]+Y,a.pos[2]],a.yaw+=O*.5,!0}return!1},Ty=()=>{if(Ol.current)return;let a=performance.now(),_=d=>{let L=Math.min(.05,(d-a)/1e3);a=d;let B=ke.current,O=Re.current;if(!B||!O||Lr.current.size===0){Ol.current=0;return}Lr.current.has("left")&&(B.yaw+=1.5*L),Lr.current.has("right")&&(B.yaw-=1.5*L);let F=(Lr.current.has("fwd")?1:0)-(Lr.current.has("back")?1:0);F&&Bl(B,O,1e3*L*F),Zr(),Ol.current=requestAnimationFrame(_)};Ol.current=requestAnimationFrame(_)},sa=(a,_)=>{if(_){let d=ke.current;d&&Re.current&&Ae.current==="walk"&&!Lr.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?Bl(d,Re.current,250):a==="back"&&Bl(d,Re.current,-380),Zr()),Lr.current.add(a),Ty()}else Lr.current.delete(a)},kl=(a,_)=>{let L={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!L||Ae.current!=="walk"||(a.preventDefault(),sa(L,_))},Th=(0,q.useRef)(kl);Th.current=kl,(0,q.useEffect)(()=>{if(yt!=="walk")return;let a=L=>{let B=L.target;return!!B&&(B.tagName==="INPUT"||B.tagName==="TEXTAREA"||B.tagName==="SELECT"||B.isContentEditable||B.tagName==="CANVAS")},_=L=>{a(L)||Th.current(L,!0)},d=L=>{a(L)||Th.current(L,!1)};return window.addEventListener("keydown",_),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",d),Lr.current.clear()}},[yt]);let Ey=a=>{a!==yt&&(Fi(""),gs(!1),Si.current=null,a==="walk"&&Re.current&&!ke.current&&(ke.current=tc(Re.current,Jt.current)),Rt(a))},_1=()=>{!zi||!Wt.current||(Ze(!0),setTimeout(()=>{try{let B=document.createElement("canvas");B.width=2400,B.height=1630;let O=B.getContext("2d"),F=va(e,{legs:j,lights:G,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:Mt}),Z=yt==="orbit"?Xi(Wt.current,2400,1500):jl(ke.current,2400,1500,$r.current),Y={contactAlways:!0,shadows:We.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:zn.copperBtn,dark:!1,lights:G,level:J/100,scale:2},ot=!1;if(Bi.current&&!mn.current)try{let ft=Bi.current.capture(F,Z,Y,2400,1500);O.drawImage(ft,0,0,2400,1500),ws(O,F,Z,{...Y,glOverlay:!0,glKeep:!0}),ot=!0,requestAnimationFrame(()=>Pr.current&&Pr.current())}catch{ot=!1}ot||ws(O,F,Z,Y),window.__millcutPicGl=ot,O.fillStyle="#ffffff",O.fillRect(0,1500,2400,130),O.fillStyle="#151515",O.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let rt=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";O.fillText(rt,40,1552),O.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#555",O.fillText(`Fronts: ${oo(e.finishes,"fronts")} \xB7 Worktop: ${oo(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${oo(e.finishes,"splashback")}`:""} \xB7 ${j?"Legs":"Plinth"}${G?` \xB7 Lights ${J}%`:""}`,40,1596),O.textAlign="right",O.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle=zn.copperBtn,O.fillText("Millcut",2360,1552),O.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",O.fillStyle="#777",O.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),B.toBlob(ft=>{if(Ze(!1),!ft){nt("Sorry, this phone couldn't make the picture.");return}let Ut=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Zt({url:URL.createObjectURL(ft),blob:ft,name:`millcut-${Ut}.png`}),window.__millcutPic={blob:ft,name:`millcut-${Ut}.png`},nt("")},"image/png")}catch{Ze(!1),nt("Sorry, this phone couldn't make the picture.")}},30))},oa=()=>{let a=or.current;if(!a||!zi||!Wt.current||Ge)return;let d=Math.max(200,a.clientWidth||jt.w),L=Math.max(150,a.clientHeight||jt.h),O=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,F=Math.min(2,O/Math.max(d,L)),Z=Math.round(d*F),Y=Math.round(L*F),ot=yt==="orbit"?Xi({...Wt.current},Z,Y):jl({...ke.current},Z,Y,$r.current),rt={legs:j,lights:G,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:Mt},ft=++On.current,Ut=_g(e,pd(j,G,Mt));hn.current={cam:ot,W:Z,H:Y,opts:rt,dopts:{contactAlways:!0,shadows:We.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:zn.copperBtn,dark:!1,lights:G,level:J/100,scale:F},extra:pd(j,G,Mt)},Rr(!0),nt("");let Xt=()=>{On.current===ft&&(Rr(!1),nt("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(On.current!==ft)return;let Bt;try{Bt=va(e,rt)}catch{Xt();return}setTimeout(()=>{if(On.current===ft)try{let et=document.createElement("canvas");et.width=Z,et.height=Y;let ct=et.getContext("2d");if(!ct){Xt();return}let xt={contactAlways:!0,shadows:We.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:zn.copperBtn,dark:!1,lights:G,level:J/100,scale:F},Dt=!1;if(Bi.current&&!mn.current)try{let $t=Bi.current.capture(Bt,ot,xt,Z,Y);ct.drawImage($t,0,0,Z,Y),ws(ct,Bt,ot,{...xt,glOverlay:!0,glKeep:!0}),Dt=!0,requestAnimationFrame(()=>Pr.current&&Pr.current())}catch{Dt=!1}Dt||ws(ct,Bt,ot,xt),window.__millcutPicGl=Dt,setTimeout(()=>{On.current===ft&&et.toBlob($t=>{if(On.current!==ft)return;if(!$t){Xt();return}let ue=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Be(It=>(It&&URL.revokeObjectURL(It.url),{url:URL.createObjectURL($t),blob:$t,name:`millcut-render-${ue}.png`,w:Z,h:Y,hash:Ut})),Rr(!1)},"image/png")},0)}catch{Xt()}},20)},20))},zl=(0,q.useRef)([]);zl.current=De;let aa=()=>{zl.current.forEach(a=>URL.revokeObjectURL(a.url)),zl.current=[],on([]),Se(null)},Ay=()=>{Pe&&(zl.current.forEach(a=>{a.url!==Pe.url&&URL.revokeObjectURL(a.url)}),on([Pe]),Cr(!0))},Ry=a=>new Promise((_,d)=>{let L=hn.current;if(!L){d(new Error("no render"));return}try{let B=a==="open"?yg(e):e,O=va(B,{...L.opts,openId:null,openFronts:[]}),F=document.createElement("canvas");F.width=L.W,F.height=L.H;let Z=F.getContext("2d");if(!Z){d(new Error("no canvas"));return}let Y=ws(Z,O,L.cam,L.dopts)||[],ot=new Set;Y.forEach(ft=>{let Ut=ft.tag&&ft.tag.unitId;Ut&&!ot.has(Ut)&&ft.pts.some(([Xt,Bt])=>Xt>=0&&Xt<=L.W&&Bt>=0&&Bt<=L.H)&&ot.add(Ut)});let rt={};(O.appFaces||[]).forEach(ft=>{ot.has(ft.unitId)&&(rt[ft.kind]=(rt[ft.kind]||0)+1)}),F.toBlob(ft=>ft?_({blob:ft,inFrame:[...ot],drawn:rt}):d(new Error("blob")),"image/png")}catch(B){d(B)}}),Hl=async a=>{let _=[];for(let d of a.images)try{_.push(d.dataUri?Rg(d.dataUri):await(await fetch(d.url)).blob())}catch{}return _},Dp=async a=>{if(!ge||Ve)return;ri(""),ii("");let _=rc();if(!_){ri(wg);return}if(typeof navigator<"u"&&navigator.onLine===!1){ri(Tg);return}let d=hn.current;if(!d||md(ge.hash,e,d.extra)){ri(bg);return}let L=kt,B=dd(L).calls;if(a!==!0){let Z=Sg(B);if(Z){ii(Z);return}}Zn(!0);let O=!!d.opts.lights,F=async(Z,Y,ot)=>{let rt=await Ag(Z),ft=await Eg({job:e,image:rt,key:_,prompt:Y,n:ot});return ft.ok&&sc()&&Mg(1),ft};try{let Z=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",Y=Xt=>/png/.test(Xt.type)?"png":"jpg",ot=[],rt={mode:L,prompts:[],drawn:[],named:[]},ft=async(Xt,Bt)=>{let et=await Ry(Xt),ct=fd(e,{mode:Xt,lights:O,inFrame:et.inFrame});return rt.prompts.push(ct),rt.drawn.push(et.drawn),rt.named.push(vg(e,Xt,et.inFrame).byKind),{cap:et,prompt:ct,r:await F(et.blob,ct,Bt)}};if(L==="closed"||L==="open"){let{r:Xt}=await ft(L);if(!Xt.ok){ri(Xt.msg);return}ot=(await Hl(Xt)).map(Bt=>({blob:Bt}))}else{let Xt=L==="compare"?1:void 0,[Bt,et]=await Promise.all([ft("closed",Xt),ft("open",Xt)]),ct=[Bt.r,et.r].find(Dt=>!Dt.ok),xt=null;if(L==="compare"){let Dt=await Ig(Bt.cap.blob,et.cap.blob),$t=fd(e,{mode:"side",lights:O,inFrame:Bt.cap.inFrame,inFrameOpen:et.cap.inFrame});rt.prompts.push($t);let ue=await F(Dt,$t,1);if(ue.ok){let It=await Hl(ue);It[0]&&(xt=await Pg(It[0]))}else if(!ct){ri(ue.msg);return}}if(ct&&!xt){ri(ct.msg);return}if(!ct){let Dt=await Hl(Bt.r),$t=await Hl(et.r);for(let ue=0;ue<Math.min(Dt.length,$t.length);ue++)ot.push({blob:await Cg(Dt[ue],$t[ue]),label:L==="compare"?"Two renders joined":void 0})}xt&&ot.unshift({blob:xt,label:"One render, both halves"}),ct&&ri("Only the one-render picture came back: "+ct.msg)}window.__millcutAiLast=rt;let Ut=ot.map((Xt,Bt)=>({url:URL.createObjectURL(Xt.blob),blob:Xt.blob,label:Xt.label,name:`millcut-ai-render-${Z}${L==="closed"?"":"-"+L}${ot.length>1?"-"+(Bt+1):""}.${Y(Xt.blob)}`}));if(!Ut.length){ri("Couldn't make the AI picture. Try again.");return}aa(),Cr(!1),on(Ut),Se(Ut[0])}catch{ri("Couldn't make the AI picture. Try again.")}finally{Zn(!1)}},Cy=()=>{aa(),Cr(!1),ri(""),ii(""),oa()},Iy=()=>{Cr(!1),aa(),Zn(!1),ri(""),On.current++,Rr(!1),Be(a=>(a&&URL.revokeObjectURL(a.url),null))},Wl=typeof navigator<"u"?navigator:{},b1=(()=>{if(!me||!Wl.canShare||typeof File>"u")return!1;try{return Wl.canShare({files:[new File([me.blob],me.name,{type:"image/png"})]})}catch{return!1}})(),Np=a=>{a&&ug(a.blob,a.name,"Kitchen design")},Up=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],ld(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[Fp,Op]=(0,q.useState)(!1),[Eh,Py]=(0,q.useState)(!0),[Ah,Ly]=(0,q.useState)(!1),Dy=async()=>{if(!ge)return;let a=[...Eh?vd(e.finishes):[],...Ah?["Coating: "+rd(e.finishes,e.walls.flatMap(_=>_.units||[]))]:[]];try{let _=a.length?await Bg(ge.blob,a):ge.blob,d=ge.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:_}],ld(d,_,_.type||"image/png"),Op(!1)}catch{nt("Sorry, this phone couldn't make the supplier picture.")}},M1=()=>Np(me),S1=()=>Up(me),Wi=!!Pe&&!bi,Ny=(()=>{let a=Pe||ge;if(Wi)return!1;if(a&&cg())return!0;if(!a||!Wl.canShare||typeof File>"u")return!1;try{return Wl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,q.useEffect)(()=>{if(Ht||Le!=="half"){Un&&He(!1);return}let a=document.getElementById("three-body"),_=()=>{let L=document.getElementById("three-body"),B=!!L&&L.scrollHeight-L.clientHeight-L.scrollTop>24;He(O=>O===B?O:B)};_();let d=setTimeout(_,300);return a&&a.addEventListener("scroll",_,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",_)}}),(0,q.useEffect)(()=>{if(!ge)return;let a=()=>{let d=document.getElementById("render-overlay"),L=document.getElementById("view3d-wrap");if(!d||!L)return;let B=L.getBoundingClientRect(),O=window.visualViewport&&window.visualViewport.height||window.innerHeight,F=document.getElementById("tab-bar"),Z=F&&getComputedStyle(F).display!=="none"?F.getBoundingClientRect():null,Y=Z&&Z.top>O/2?Math.min(O,Z.top):O,ot=Math.max(0,-B.top),rt=Math.round(Math.min(B.bottom,Y)-Math.max(0,B.top));rt>=200&&Math.round(B.height)-rt>1?(d.style.bottom="auto",d.style.top=ot+"px",d.style.height=rt+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let _=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(_),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[ge,Pe]),!Dr||!zi)return(0,A.jsx)("div",{style:{color:w.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let Uy={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},xn=44,[Fr,Gl]=(0,q.useState)(!1),[Vl,Bp]=(0,q.useState)(!1);(0,q.useEffect)(()=>{Bp(!1)},[n,bt]);let[Rh,Fy]=(0,q.useState)(70);(0,q.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),_=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,L=_&&d>_*.5?0:d;Math.abs(L-Rh)>1&&Fy(L)});let Je=!Ht&&!h&&jt.w>=280,Bn={width:52,height:52,borderRadius:26,border:"none",background:st?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:w.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},Xl=(a,_,d)=>(0,A.jsx)("button",{type:"button","aria-label":d,style:{...Bn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:L=>{L.preventDefault(),sa(a,!0)},onPointerUp:()=>sa(a,!1),onPointerLeave:()=>sa(a,!1),onPointerCancel:()=>sa(a,!1),children:_}),w1=e.walls.some(a=>(a.units||[]).length>0),kp={width:44,height:44,borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Ch=a=>s({lights:!0,lightLevel:Sn(Math.round(a),0,100)}),Oy=(0,A.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,A.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:kp,onClick:()=>Ch(J%10===0?J-10:Math.floor(J/10)*10),children:"\u2212"}),(0,A.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:J,"aria-label":"Light brightness","aria-valuetext":`${J}%`,onChange:a=>Ch(+a.target.value),style:{width:110,height:44,accentColor:zn.copperBtn,touchAction:"pan-y",margin:0}}),(0,A.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:kp,onClick:()=>Ch(Math.floor(J/10)*10+10),children:"+"})]}),Ih=typeof window<"u"&&window.innerHeight<700,_s=typeof window<"u"&&window.innerHeight<500,Ph=()=>{c&&c(),Ur.current=!0},Lh=(0,q.useRef)(null),[Qs,By]=(0,q.useState)(44),ql=(0,q.useRef)(null),[zp,Hp]=(0,q.useState)(!1);(0,q.useEffect)(()=>{let a=ql.current;if(!a){Hp(!1);return}let _=0,d=()=>{let O=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Hp(F=>F===O?F:O)};d();let L=()=>{cancelAnimationFrame(_),_=requestAnimationFrame(d)};a.addEventListener("scroll",L,{passive:!0});let B=typeof ResizeObserver<"u"?new ResizeObserver(L):null;if(B){B.observe(a);for(let O of Array.from(a.children))B.observe(O)}return window.addEventListener("resize",L),()=>{cancelAnimationFrame(_),a.removeEventListener("scroll",L),B&&B.disconnect(),window.removeEventListener("resize",L)}}),(0,q.useEffect)(()=>{if(!yn)return;let a=Lh.current;if(!a)return;let _=0,d=()=>{let B=Math.round(a.getBoundingClientRect().height);B>0&&By(O=>Math.abs(O-B)>1?B:O)};d();let L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(_),_=requestAnimationFrame(d)}):null;return L&&L.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(_),L&&L.disconnect(),window.removeEventListener("resize",d)}});let rn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:w.font.family},Wp=e.walls.flatMap((a,_)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:_}))).map((a,_)=>({...a,n:_+1})),Dh=(a,_)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(L=>L.id===a?{...L,..._}:L)}))}),Gp=(a,_)=>s({finishes:{...e.finishes||fr,[a]:_}}),[Nh,Vp]=(0,q.useState)(0);(0,q.useEffect)(()=>{if(Ht){Vp(0);return}let a=()=>{let O=document.getElementById("zoom-extra-3d"),F=O&&O.parentElement;if(!F)return;let Z=F.getBoundingClientRect().top,Y=0;for(let rt of["tab-tip","top-bar"]){let ft=document.getElementById(rt);if(!ft)continue;let Ut=ft.getBoundingClientRect();Ut.height>0&&Ut.bottom>Z&&Ut.top<Z+120&&(Y=Math.max(Y,Ut.bottom))}let ot=Math.max(0,Math.round(Y-Z));Vp(rt=>Math.abs(rt-ot)>1?ot:rt)};a();let _=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,L=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,B=document.getElementById("tab-tip");return L&&B&&L.observe(B),()=>{cancelAnimationFrame(d),clearTimeout(_),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),L&&L.disconnect()}});let bs={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:w.fill.secondary,color:w.text.primary,fontSize:16,fontWeight:600,fontFamily:w.font.family,cursor:"pointer"},an=a=>({...bs,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${w.text.accent}`:"2px solid transparent",background:a?w.fill.accentSubtle:w.fill.secondary}),ur={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Uh=Ht&&!h&&yt==="orbit",ky=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),yn=Uh&&(jt.h>=480||ky),Ei=yn&&jt.w>0&&jt.w<760&&jt.h<480,Ai=yn&&(typeof window>"u"||window.innerWidth>=fh),[js,Xp]=(0,q.useState)(0),[Ms,Jr]=(0,q.useState)(!1),[qp,zy]=(0,q.useState)(0),Fh=(0,q.useRef)({}),Oh=(0,q.useRef)(null);(0,q.useEffect)(()=>{if(!Ai)return;let a=[],_=()=>Oh.current?.(),d=()=>{a.forEach(B=>window.clearTimeout(B)),a=[0,100,300,700,1500].map(B=>window.setTimeout(_,B))};d(),window.addEventListener("resize",d),window.addEventListener("load",d),document.addEventListener("transitionend",_),document.fonts?.addEventListener?.("loadingdone",_);let L=window.setInterval(()=>{document.hidden||_()},500);return()=>{a.forEach(B=>window.clearTimeout(B)),window.clearInterval(L),window.removeEventListener("resize",d),window.removeEventListener("load",d),document.removeEventListener("transitionend",_),document.fonts?.removeEventListener?.("loadingdone",_)}},[Ai]),(0,q.useLayoutEffect)(()=>{let a=Lh.current,_=ql.current;if(Oh.current=null,!Ai||!a||!_){js!==0&&Xp(0),Ms&&Jr(!1);return}let d=()=>{let F=a.offsetParent;if(!F)return;let Z=F.getBoundingClientRect(),Y=a.getBoundingClientRect();if(!Z.width)return;let ot=Z.left+F.clientLeft+F.clientWidth-10;for(let It of["view3d-full-btn","back-btn"]){let de=F.querySelector("#"+It);if(!de)continue;let oe=de.getBoundingClientRect();oe.width>0&&oe.height>0&&oe.left>Y.left+100&&oe.top<Y.top+44&&oe.bottom>Y.top&&(ot=Math.min(ot,oe.left-8))}let rt=Math.max(1,Math.floor(ot-Y.left)),ft=Array.from(_.querySelectorAll("button"));for(let It of ft){let de=It.getBoundingClientRect().width;It.id&&de>0&&(!It.closest("#pin-more-menu")||!Fh.current[It.id])&&(Fh.current[It.id]=de)}let Ut=It=>Fh.current[It]||0,Xt=ft.filter(It=>It.id!=="pin-more-btn"),Bt=It=>It.id==="make-picture-btn"||It.id==="pin-lights",et=Xt.filter(Bt),ct=Xt.filter(It=>!Bt(It)),xt=Ei?6:8,Dt=(It,de,oe=et)=>{let Xe=oe.reduce((oi,kn)=>oi+Ut(kn.id),0)+Math.max(0,oe.length-1)*xt,En=It.length+(de?1:0),Ri=Ei?6:4;return Xe+(En?6:0)+It.reduce((oi,kn)=>oi+Ut(kn.id),0)+(de?Ut("pin-more-btn")||88:0)+Math.max(0,En-1)*Ri},$t=Dt(ct,!1),ue=0;if($t>rt+.5)for(ue=1;ue<=1+ep.length;ue++){let It=bl(ue);if(Dt(ct.filter(de=>!It.includes(de.id)),!0,et.filter(de=>!It.includes(de.id)))<=rt+.5||ue===1+ep.length)break}_.scrollLeft=0,zy(It=>It===rt?It:rt),Xp(It=>It===ue?It:ue),ue===0&&Jr(It=>It&&!1)};d(),Oh.current=d;let L=0,B=()=>{cancelAnimationFrame(L),L=requestAnimationFrame(d)},O=typeof ResizeObserver<"u"?new ResizeObserver(B):null;if(O){a.offsetParent&&O.observe(a.offsetParent),O.observe(_);for(let Z of Array.from(_.querySelectorAll("button")))O.observe(Z);let F=a.parentElement?.querySelector("#view3d-full-btn");F&&O.observe(F)}return window.addEventListener("resize",B),()=>{cancelAnimationFrame(L),O&&O.disconnect(),window.removeEventListener("resize",B)}}),(0,q.useEffect)(()=>{if(!Ms)return;let a=d=>{let L=document.getElementById("pin-more-wrap");L&&!L.contains(d.target)&&Jr(!1)},_=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),Jr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",_,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",_,!0)}},[Ms]);let Kr=!Ht&&!h&&!bt&&Je&&typeof window<"u"&&window.innerHeight>=window.innerWidth;$.current=yn&&!Ei?10+Qs+12:0,$m(yn?Ei?56:62:0),Ei&&!hi&&(ei.current=14),(0,q.useEffect)(()=>{let a=Wt.current,_=si.current;if(!a||!_||a.dist!==_.dist||a.yaw!==_.yaw||a.elev!==_.elev)return;let d=Re.current;if(!d)return;ro($.current);let L=co(d,Jt.current,io(d,Jt.current,re.current.w,Yr(re.current.w,re.current.h)),re.current.w,Yr(re.current.w,re.current.h));Wt.current=L,si.current={...L},Cn()},[yn,Qs]);let la=(a,_,d)=>{let L=Ht?Yn===a:Fn===a||a==="lights"&&Fn==="view";return(0,A.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":_,"data-active":L?"1":"0",style:{display:Ht||L?"block":"none",marginTop:!Ht&&a==="lights"?12:void 0,borderBottom:Ht?`1px solid ${w.border.weak}`:void 0,paddingBottom:Ht?4:void 0},children:[Ht?(0,A.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","data-control-title":"1","aria-expanded":L,onClick:()=>$n(B=>B===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:w.text.primary,...pi,fontFamily:w.font.family,textAlign:"left"},children:[(0,A.jsx)("span",{children:_}),(0,A.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:w.text.secondary},children:L?"\u25BE":"\u25B8"})]}):a==="lights"?(0,A.jsx)("h3",{"data-control-title":"1",style:{margin:"0 0 8px",...pi},children:_}):null,!Ht||L?(0,A.jsx)("div",{style:Ht?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},Yp=(0,A.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:Ht?2:0},children:[la("colours","Colours",(0,A.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[e.side!=="wardrobe"&&!h?(0,A.jsx)(Dg,{job:e,pick:_h,armed:uy,onArm:a=>{$s.current=a,_p(a),Cn()},onPick:a=>{cy(a),$s.current=!0,_p(!0)},onWall:a=>Fl.current([a]),onAll:()=>Fl.current(e.walls.map((a,_)=>a.isl?-1:_).filter(a=>a>=0),!0)}):null,rg.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:_})=>[a==="floor"?(0,A.jsx)(lg,{finishes:e.finishes,onPick:d=>Gp(a,d)},a):(0,A.jsx)(Fg,{surface:a,label:_,finishes:e.finishes,wrap:!0,onPick:d=>Gp(a,d)},a),a==="fronts"||a==="ends"?(0,A.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...pi},children:a==="fronts"?"Front coating":"End panel coating"}),(0,A.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:ig(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||fr,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:ng.map(d=>(0,A.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Boards"}),og.map(d=>(0,A.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":sd(e)===d,onClick:()=>s({wtBoard:d}),style:an(sd(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Thickness"}),sm.map(d=>(0,A.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Vh(e)===d,onClick:()=>s({wtT:d}),style:an(Vh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,A.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,A.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:an((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Wp.length?(0,A.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,A.jsx)("div",{"data-control-title":"1",style:{...pi},children:"Room doors (walk-in doors)"}),Wp.map(({o:a,wi:_,n:d})=>{let L=Am(a);return(0,A.jsxs)("div",{"data-door":a.id,"data-door-col":L.col,"data-grain":L.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,A.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",ga(_),": ",(Kh.find(B=>B.v===L.col)||{label:"Your colour"}).label]}),(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[nc(Kh,B=>B.label).map(B=>(0,A.jsx)("button",{type:"button","data-leaf-pick":B.v,"aria-pressed":L.col===B.v,"aria-label":B.label+" door",title:B.label,onClick:()=>Dh(a.id,{leafCol:B.v}),style:{width:44,height:44,borderRadius:10,background:B.hex,cursor:"pointer",border:L.col===B.v?"3px solid "+w.text.accent:"1px solid "+w.border.strong,padding:0}},B.v)),(0,A.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,A.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:L.hex,onChange:B=>Dh(a.id,{leafCol:B.target.value}),style:{width:44,height:44,padding:2}})]}),(0,A.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":L.grain,onClick:()=>Dh(a.id,{grain:L.grain?void 0:!0}),style:an(L.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),la("view","View",(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,A.jsx)(od,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:yt,onChange:a=>Ey(a)}),(0,A.jsx)(ao,{label:"Reset view",onClick:Dl}),(0,A.jsx)(lo,{label:"Show inside",value:at,onChange:ht}),hi?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ao,{label:"Open wardrobe",onClick:qs}),(0,A.jsx)(ao,{label:"Close wardrobe",onClick:Cl}),(0,A.jsx)(lo,{id:"ward-elev-toggle",label:"Inside elevation",value:wi,onChange:xs})]}):null,(0,A.jsx)(lo,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:Mt,onChange:ie,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,A.jsx)(lo,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,A.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,A.jsx)("span",{"data-control-title":"1",style:pi,children:"Base"}),(0,A.jsx)(od,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:j?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,A.jsx)("span",{style:{fontSize:13,color:w.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),j?(0,A.jsx)(ao,{label:"Look under",onClick:xy}):null,m?(0,A.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":Tt,title:"Wireframe: show edges only",onClick:()=>U(!Tt),style:an(Tt),children:[(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:w.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,v]})),la("people","People",(0,A.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,A.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,A.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,A.jsx)(lo,{label:"People for scale",value:pt.on,onChange:a=>ye(a)})}),(0,A.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsx)("div",{style:{fontSize:14,color:w.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,A.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:Jl.map(a=>{let _=pt.figs.filter(d=>d.type===a.type).length;return(0,A.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":_,"aria-label":"Add a "+a.label.toLowerCase()+" ("+_+" now)",disabled:pt.figs.length>=Qh,style:{...bs,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Re.current,L=d?Ql(d,pt.figs,e.ceiling):{x:0,y:0},B={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(L.x),y:Math.round(L.y),h:a.h};Ct({on:!0,figs:[...pt.figs,B]})},children:["+ ",a.label,_?(0,A.jsxs)("span",{style:{fontWeight:700,color:w.text.accent},children:[" \xB7 ",_]}):null]},a.type)})}),pt.figs.length?(0,A.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:pt.figs.map(a=>(0,A.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,A.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Kl(a,pt.figs)}),(0,A.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Kl(a,pt.figs)+" height in mm",defaultValue:String(a.h),onFocus:_=>_.target.select(),onBlur:_=>{let d=Math.round(Number(_.target.value));isFinite(d)&&d>=Im&&d<=Pm?Ct({...pt,figs:pt.figs.map(L=>L.id===a.id?{...L,h:d}:L)}):_.target.value=String(a.h)},onKeyDown:_=>{_.key==="Enter"&&_.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,A.jsx)("span",{style:{fontSize:13,color:w.text.secondary},children:"mm"}),(0,A.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Kl(a,pt.figs),style:bs,onClick:()=>{let _=pt.figs.filter(d=>d.id!==a.id);Ct({...pt,figs:_,on:_.length?pt.on:!1})},children:"Delete"})]},a.id))}):null,(0,A.jsxs)("details",{id:"people-src",children:[(0,A.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:w.text.secondary},children:"Where the starting sizes come from"}),(0,A.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:w.text.secondary},children:Jl.map(a=>(0,A.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),la("lights","Lights",(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,A.jsx)(pg,{value:lt,onChange:a=>{s&&s({shadowMode:a})}}),Uh?null:(0,A.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":G,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:an(G),children:[(0,A.jsx)(jf,{on:G,color:w.text.primary})," ",G?`Under-cabinet lights: On \xB7 ${J}%`:"Under-cabinet lights: Off"]}),Oy,(0,A.jsxs)("div",{style:{width:"100%"},children:[(0,A.jsx)(ic,{id:"lp-main",label:"Room lights",on:G,onChange:()=>At.current("main")}),(0,A.jsx)("div",{style:{height:8}}),(0,A.jsx)(dg,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:_m(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,A.jsx)("div",{style:{height:8}}),(0,A.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+w.border.default,background:"transparent",color:w.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),la("picture","Picture",(0,A.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Uh?(0,A.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,A.jsx)(ao,{id:"make-picture-btn",label:Ge?"Making picture\u2026":"Make picture",variant:"primary",disabled:Ge,onClick:oa}),(0,A.jsxs)("div",{style:{fontSize:14,color:w.text.secondary},children:["Draws this view as a finished picture you can save or share",m?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),Hy=(0,A.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-ctl",onClick:()=>mt(!gt),style:{...an(gt),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,A.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,A.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:w.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),gt?"Hide controls":"Controls"]}),Wy=()=>or.current,$p=()=>{let a=Wt.current,_=Re.current;if(!a||!_)return;let d=Wy(),L=d&&d.clientWidth||800,B=d&&d.clientHeight||600;for(let O=0;O<10;O++){if(!qm(_,Xi(a,L,B).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(Qf,Math.max(a.elev,.3))}},Gy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){Oe.current=null;return}let _=performance.now();Oe.current={y:a.clientY,h:El,cur:El,vy:0,lastY:a.clientY,lastT:_,moved:!1,from:Le}},Vy=a=>{let _=Oe.current;if(!_)return;let d=a.clientY-_.y;if(!_.moved){if(Math.abs(d)<8)return;_.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let L=performance.now();_.vy=(a.clientY-_.lastY)/Math.max(1,L-_.lastT),_.lastY=a.clientY,_.lastT=L,_.cur=Sn(_.h-d,Jo,ph),M(_.cur)},Zp=(a,_)=>{let d=Oe.current;if(Oe.current=null,!d||!d.moved)return;Et.current=!0,setTimeout(()=>{Et.current=!1},0);let L;!_&&d.vy>.5?L="peek":!_&&d.vy<-.5?L=d.from==="peek"?"half":"full":L=[["peek",Jo],["half",rp],["full",ph]].reduce((O,F)=>Math.abs(F[1]-d.cur)<Math.abs(O[1]-d.cur)?F:O)[0],Fe(L),M(null)},Xy=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],Yl=a=>a==="lights"||a==="picture",ca=Qe&&(Le!=="peek"||!!x),to=!Ht&&!h?(0,A.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":gt||ca?"1":"0","data-snap":Le,"data-phone-sheet":ca?"1":"0",style:Qe&&(ca||!ci)?{position:"fixed",inset:0,display:ca?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:w.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:w.font.family,color:w.text.primary}:ci?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Ko?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:w.bg.base,borderRadius:16,border:"1px solid "+w.border.default,overscrollBehavior:"contain",fontFamily:w.font.family,color:w.text.primary}:{position:"absolute",left:0,right:0,bottom:cp,height:D!==null?D:El,display:Ko?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:w.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:D===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsxs)("div",{id:"ctl-head",onPointerDown:Gy,onPointerMove:Vy,onPointerUp:a=>Zp(a),onPointerCancel:a=>Zp(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,A.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-body","aria-label":gt?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Et.current||Fe(Le==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,A.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:w.border.strong}})}),(0,A.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:jt.w<353||Qe?"wrap":void 0},children:[Xy.map(([a,_])=>(0,A.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:Yl(a),"aria-hidden":Yl(a)?"true":void 0,tabIndex:Yl(a)?-1:void 0,"aria-pressed":Le!=="peek"&&Fn===a,onClick:()=>{Et.current||(pn(a),Le==="peek"&&Fe("half"))},style:{...an(Le!=="peek"&&Fn===a),...Yl(a)?{display:"none"}:{},flex:jt.w<353||Qe?"1 1 22%":"1 1 0",minWidth:Qe?64:jt.w<353?44:0,minHeight:44,justifyContent:"center",padding:Qe?"0 8px":"0 2px",fontSize:jt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+w.border.default},children:_},a)),(0,A.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Et.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...an(!1),flex:jt.w<353||Qe?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:jt.w<420?13:15,border:"1px solid "+w.border.default},children:"+ Add"}),Le!=="peek"||Qe?(0,A.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Et.current||Fe("peek")},style:{...an(!1),flex:Qe?"1 1 100%":"0 0 44px",minWidth:44,minHeight:Qe?56:44,justifyContent:"center",padding:0,fontSize:Qe?18:20,fontWeight:700},children:Qe?"Done":"\xD7"}):null]})]}),(0,A.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:Le==="half"&&Un&&D===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:Le==="peek"&&D===null&&!ci?"none":"block"},children:Yp}),Le==="half"&&Un&&D===null?(0,A.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+w.border.default,background:w.bg.base},children:(0,A.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Et.current||Fe("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontFamily:w.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,ua=Math.max(Hs,Math.floor((ee.w||1200)*.5)),Qr=Sn(ti,Hs,ua),eo=a=>{let _=Math.round(Sn(a,Hs,ua));V(_),Ue("millcut-3d-panel-w",String(_))},qy=a=>{let _=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),eo(Qr+_)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),eo(Qr-_)):a.key==="Home"?(a.preventDefault(),eo(Hs)):a.key==="End"?(a.preventDefault(),eo(ua)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),mt(!1))},Yy=Ht&&!h?(0,A.jsxs)(A.Fragment,{children:[Rn?(0,A.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Hs,"aria-valuemax":ua,"aria-valuenow":Math.round(Qr),onKeyDown:qy,onPointerDown:a=>{$e.current={x:a.clientX,w:Qr,cur:Qr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let _=$e.current;_&&(_.cur=Sn(_.w-(a.clientX-_.x),Hs,ua),V(_.cur))},onPointerUp:()=>{let a=$e.current;$e.current=null,a&&eo(a.cur)},onPointerCancel:()=>{let a=$e.current;$e.current=null,a&&eo(a.cur)},onDoubleClick:()=>mt(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,A.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,A.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:w.border.strong}})]}):(0,A.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>mt(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:16,fontWeight:700,fontFamily:w.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,A.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Rn?"1":"0","data-width":Math.round(Qr),style:{display:Rn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(Qr)}px`,width:Math.round(Qr),minWidth:0,boxSizing:"border-box",background:w.bg.base,border:`1px solid ${w.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${w.border.default}`},children:[(0,A.jsx)("span",{"data-control-title":"1",style:{order:1,...pi},children:"Controls"}),(0,A.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,_])=>(0,A.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!Gt.current.on&&ye(!0),$n(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...bs,minHeight:44,padding:"0 8px",fontSize:14},children:_},a))}),(0,A.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>mt(!1),style:{...bs,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,A.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:Yp})]})]}):null,fi=ps&&n&&zi?zi.units.get(n):null,$y=a=>{Gs(!0),window.setTimeout(()=>{let _=document.getElementById("unit-panel-3d");if(!_)return;let d=[..._.querySelectorAll("label")].find(Z=>a.test((Z.textContent||"").trim())&&Z.querySelector("input, select, button")),L=d?d.querySelector("input, select, button"):null,B=L||[..._.querySelectorAll("div, span")].find(Z=>Z.children.length===0&&a.test((Z.textContent||"").trim()));if(!B)return;if(B.scrollIntoView({block:"center",behavior:"smooth"}),L)try{L.focus({preventScroll:!0}),L.select&&L.select()}catch{}let O=L&&L.closest("label")||B,F=O.style.boxShadow;O.style.boxShadow="0 0 0 3px "+w.text.accent,window.setTimeout(()=>{O.style.boxShadow=F},1200)},60)},no=(a,_,d,L)=>(0,A.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>$y(L),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontFamily:w.font.family,cursor:"pointer",textAlign:"left"},children:[(0,A.jsx)("span",{style:{fontSize:12,color:w.text.secondary,lineHeight:"14px"},children:_}),(0,A.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),Zy=ps?(0,A.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":ms?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+Sn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:Sn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:w.bg.base,border:"1px solid "+w.border.default,borderRadius:14,overflow:"hidden",fontFamily:w.font.family,color:w.text.primary,animation:"side-in .18s ease-out"},children:[(0,A.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,A.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+w.border.default},children:[(0,A.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",...pi,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:fi?"Unit "+Ma(e,fi.u.id)+" \xB7 "+ec(fi.u):"Unit"}),(0,A.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":ms,onClick:()=>Gs(!ms),style:{...bs,fontSize:14},children:ms?"Fewer options":"All options"}),(0,A.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>ia(),style:{...bs,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),fi&&!h&&z?(0,A.jsx)("div",{id:"unit-side-move",style:{flex:"0 0 auto",display:"flex",borderBottom:"1px solid "+w.border.default},children:z}):null,fi?(()=>{let a=Es(fi.u,e.ceiling),_=(fi.u.fittings||[]).length+tg(fi.u,e.ceiling);return(0,A.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+w.border.default},children:[no("width","Width",Math.round(fi.u.width)+" mm",/^Width/),no("height","Height",Math.round(a.height)+" mm",/^Height/),no("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),$h(fi.u.kind)&&!Zh(fi.u)?null:(0,A.jsxs)(A.Fragment,{children:[no("style","Door style",gm(pm(e,fi.u)),/Door style|Doors and drawers/),no("handle","Handle",xm(mm(e,fi.u)),/Handle|Doors and drawers/)]}),no("extras","Extras",_?_+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,A.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,A.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,A.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,ha=!!(N&&n&&!Q&&yt==="orbit"&&N.ok(n)),da=Ht&&!h&&yt==="orbit",Bh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,kh={width:Bh,height:Bh,minWidth:Bh,opacity:.9},Jp=(0,A.jsxs)("div",{id:"zoom-extra-3d","data-cover":Nh,style:Kr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+Nh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,A.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Turn lights off":"Turn lights on",title:G?"Turn lights off":"Turn lights on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Bn,width:"auto",minWidth:xn,height:xn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?w.fill.primary:w.bg.base,color:G?w.text.onPrimary:w.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,A.jsx)("span",{children:G?"Turn lights off":"Turn lights on"})]}),(0,A.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:Ge,onClick:oa,style:{...Bn,width:"auto",minWidth:xn,height:xn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[Ge?"\u2026":"\u{1F4F7}",(0,A.jsx)("span",{children:"Picture"})]})]}),Kp=(0,A.jsxs)("div",{id:"zoom-stack-3d","data-slim":Je?"1":"0","data-edge":da?"1":void 0,style:Kr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:da?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Je?6:10,bottom:(Je?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!Tn?(Kn?Kn+14:66)+Jn:Jn),display:"flex",flexDirection:Je&&!h?"column":h||Je||!Ht?"row":"column",flexWrap:Je&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Je&&!h?Math.max(96,jt.h-58-((Je?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!Tn?(Kn?Kn+14:66)+Jn:Jn))):void 0,gap:Je||!Ht?3:8,zIndex:5},children:[(0,A.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:da?{...Bn,...kh,fontSize:19}:Je?{...Bn,width:xn,height:xn,fontSize:xn<44?16:19,opacity:.9}:Bn,onClick:()=>{let a=Wt.current;a&&Ti({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,A.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:da?{...Bn,...kh,fontSize:19}:Je?{...Bn,width:xn,height:xn,fontSize:xn<44?16:19,opacity:.9}:Bn,onClick:()=>{let a=Wt.current;a&&Ti({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,A.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:da?{...Bn,...kh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Je?{...Bn,width:xn,height:xn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...Bn,fontSize:13,fontWeight:700},onClick:Dl,children:"Reset"}),!Ht&&!h&&(n||_t)?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...Bn,width:xn,height:xn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?w.fill.primary:w.bg.base,color:G?w.text.onPrimary:w.text.primary},children:"\u{1F4A1}"}),(0,A.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:Ge,onClick:oa,style:{...Bn,width:xn,height:xn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:Ge?"\u2026":"\u{1F4F7}"})]}):null]}),Qp=yt==="orbit"&&!h&&!(_t&&!Ht)?(0,A.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Kr?{display:nn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:yn?{position:"absolute",left:10,bottom:10+(dn&&!Tn?Kn?Kn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Je?{position:"absolute",left:6,bottom:6+(nn?Mi+(bt?0:Ir):dn&&!sr&&!Tn?(Kn?Kn+14:66)+Jn:Jn),display:nn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(nn?Mi+(bt?0:Ir):dn&&!sr&&!Tn?(Kn?Kn+14:66)+Jn:Jn)+56,display:nn&&jt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Ei?(0,A.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Fr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Gl(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Fr?w.fill.primary:w.bg.base,color:Fr?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:["Views ",Fr?"\u25B4":"\u25BE"]}):null,Je&&!h?(0,A.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Fr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Gl(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Fr?w.fill.primary:w.bg.base,color:Fr?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer",order:2},children:["Views ",Fr?"\u25B4":"\u25BE"]}):null,!Je&&!Ei||h||Fr?(0,A.jsxs)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,_])=>(0,A.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":ir===a,onClick:d=>{gy(a),Gl(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${_.toLowerCase()}`,style:{minWidth:xn,height:xn,padding:Je?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Je?.95:1,background:ir===a?w.fill.primary:w.bg.base,color:ir===a?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:_},a)),(0,A.jsx)("button",{type:"button",id:"view-showroom","aria-pressed":ir==="showroom",onClick:a=>{my(),Gl(!1);try{a.currentTarget.blur()}catch{}},"aria-label":"Showroom view at eye level from inside the room",style:{minWidth:xn,height:xn,padding:Je?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Je?.95:1,background:ir==="showroom"?w.fill.primary:w.bg.base,color:ir==="showroom"?w.text.onPrimary:w.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:"Showroom"})]}):null]}):null,jp=hi&&!h&&(!yn||bt),zh=bt&&!h,fa=zh&&Tn,tm=(0,A.jsxs)("div",{id:"unit-pop",ref:up,"data-docked":Tn?"1":void 0,"data-collapsed":fa&&!Vl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Rh+16),bottom:10+Jn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:w.bg.base,border:`1px solid ${w.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:w.font.family,...Tn?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:fa?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:sr?{left:"auto",right:Math.max(56,Rh+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[fa?(0,A.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,A.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:w.fill.secondary,fontSize:13.5,fontWeight:600,color:w.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:_i||"Selected unit"}),(0,A.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":Vl,onClick:()=>Bp(a=>!a),style:{...rn,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:Vl?"Hide \u25BE":"Options \u25B4"}),(0,A.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...rn,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>ia(),children:"\xD7"})]}):Tn&&(_i||ha)?(0,A.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[_i?(0,A.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:w.fill.secondary,fontSize:14,fontWeight:600,color:w.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:_i}):null,ha?(0,A.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:w.fill.primary,color:w.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,A.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,A.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!h&&X?(0,A.jsx)("div",{id:"unit-pop-move",style:{order:-1,flex:"1 1 100%",minWidth:0},children:X}):null,!fa||Vl?(0,A.jsxs)(A.Fragment,{children:[!Ht||jt.h<500?(0,A.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>Ep(),style:{...rn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",hi?"room":"kitchen"]}):null,f&&n?(0,A.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&mp(n)&&gp(n),f(n)},style:{...rn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,hi&&!jp?(0,A.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:qs,children:"Open wardrobe"}):null,hi&&!jp?(0,A.jsx)("button",{type:"button",id:"change-inside-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Rl,children:"Change the inside"}):null,zh?null:(0,A.jsx)("button",{type:"button",id:"open-all-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:Ph,children:"Open all"}),zh?null:(0,A.jsx)("button",{type:"button",id:"close-all-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,A.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...rn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Oi(!1),g&&g()},children:"Edit"}),fa?null:(0,A.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...rn,position:sr||Tn?Tn?"absolute":"static":"absolute",top:4,right:4,width:sr?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>ia(),children:"\xD7"}),b?(0,A.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:b}):null]}):null]}),Jy=(0,A.jsxs)("div",{ref:Qo,id:bt?"view3d-wrap-full":"view3d-wrap","data-port-h":ci?Zo:void 0,style:ci?{position:"relative",flex:"0 0 auto",height:Zo,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:bt?"60%":0,width:"100%",overflow:"hidden"},children:[(0,A.jsx)("canvas",{ref:gh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,pointerEvents:"none"}}),(0,A.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:or,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:vy,onPointerMove:a=>{if(_y(a),$s.current&&!In.current.has(a.pointerId)){let _=ra(a),d=Pp(_.x,_.y);Ys.current!==d&&(Ys.current=d,bp(d),Cn())}},onPointerLeave:()=>{Ys.current!==null&&(Ys.current=null,bp(null),Cn())},onPointerUp:Lp,onPointerCancel:Lp,onKeyDown:a=>kl(a,!0),onKeyUp:a=>kl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,A.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),_t?(()=>{let a=e.walls.flatMap(rt=>rt.units||[]).find(rt=>rt.id===_t.id);if(!a)return null;let _=$h(a.kind)&&!Zh(a),d=Math.max(160,Math.min(280,jt.w-16)),L=Math.max(8,Math.min(jt.w-d-8,_t.x+8)),B=Math.max(120,jt.h-16),O=Math.max(8,Math.min(jt.h-8-Math.min(B,_?220:400),_t.y+8)),F=Math.max(100,jt.h-O-8),Z=(rt,ft)=>{let Ut=0,Xt=[];W(et=>{let ct=vm(et,_t.id,rt,ft);return Ut=ct.n,Xt=ct.kept,ct.job});let Bt=()=>Xt.length?" Kept its own "+(rt==="handle"?"handle":"style")+": "+Xt.map(et=>"unit "+Ma(e,et)).join(", ")+".":"";setTimeout(()=>Vt({..._t,done:(rt==="handle"?"Handles":rt==="height"?"Handle height":"Door style")+" copied to "+(ft==="all"?"every unit":ft+" units")+" ("+Ut+")."+Bt()+" Undo puts it back."}),0)},Y={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:14,cursor:"pointer"},ot=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,A.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:rt=>rt.stopPropagation(),"data-app":_?"1":void 0,style:{position:"absolute",left:L,top:O,width:d,maxHeight:F,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:w.bg.base,border:"1px solid "+w.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,A.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",Ma(e,a.id)," \xB7 ",ec(a)]}),(0,A.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>Vt(null),style:{...Y,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),E?E(a.id):null,_t.done&&_t.done!=="remove?"?(0,A.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:w.text.secondary},children:_t.done}):null,_?(0,A.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,A.jsx)("div",{style:{fontSize:14,color:w.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{Vt(null);let rt=e.walls.findIndex(ft=>(ft.units||[]).some(Ut=>Ut.id===a.id));r(rt,a.id)},style:Y,children:"Colour, type or size\u2026"}),(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(_t.done!=="remove?"){Vt({..._t,done:"remove?"});return}let rt=a.id;Vt(null),W(ft=>({...ft,walls:ft.walls.map(Ut=>({...Ut,units:(Ut.units||[]).filter(Xt=>Xt.id!==rt)}))}))},style:{...Y,color:w.text.danger||w.text.primary},children:_t.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(_?[]:["handle","height","door"]).map(rt=>(0,A.jsxs)("div",{children:[(0,A.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:rt==="handle"?"Use this handle on":rt==="height"?"Use this handle height on":"Use this door style on"}),(0,A.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:ot.map(([ft,Ut])=>(0,A.jsx)("button",{type:"button",role:"menuitem","data-what":rt,"data-group":ft,onClick:()=>Z(rt,ft),style:Y,children:Ut},ft))})]},rt)),_?null:(0,A.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{Vt(null);let rt=e.walls.findIndex(ft=>(ft.units||[]).some(Ut=>Ut.id===a.id));r(rt,a.id)},style:Y,children:"Change just this unit\u2026"})]})})():null,!bt&&!h?(0,A.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Ft(!0),style:{position:"absolute",top:Ht?8:10+Nh,right:Qe?92:10,minWidth:44,height:Qe?36:44,padding:Ht?"0 12px":Qe?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,A.jsx)(mg,{color:w.text.primary}),(0,A.jsx)("span",{style:Qe?{fontSize:12}:void 0,children:"Full view"})]}):null,_i&&!lp&&!Tn?(0,A.jsx)("div",{id:"focus-label",style:{position:"absolute",left:Xs&&Je&&!h?116:10,top:yn?10+Qs+8:Ht&&!h&&yt==="orbit"||Je&&!h?62:10,right:yn&&ha?"auto":Xs&&!(Je&&!h)?bt?122:176:bt?10:58,maxWidth:yn&&ha?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:w.font.family,background:st?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:w.text.primary,pointerEvents:"none"},children:_i}):null,Xs?(0,A.jsx)("button",{type:"button",id:"back-btn",onClick:Ep,style:{...Bn,position:"absolute",...Je&&!h?{left:10}:{right:bt?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ci?null:to,Ge&&!ge?(0,A.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:w.fill.primary,color:w.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:w.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,ge?(0,A.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:bt?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,A.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,A.jsx)("img",{id:"render-img",src:(Pe||ge).url,"data-ai":Pe?"1":void 0,alt:Pe?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":ge.w,"data-h":ge.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Ve?(0,A.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:w.fill.primary,color:w.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,A.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:w.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Wi&&De.length>1?(0,A.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:De.map((a,_)=>(0,A.jsx)("button",{type:"button",id:`ai-pick-${_+1}`,role:"radio","aria-checked":!!Pe&&Pe.url===a.url,"aria-label":`Picture ${_+1} of ${De.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>Se(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Pe&&Pe.url===a.url?`3px solid ${zn.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,A.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Wi?(0,A.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Pe&&Pe.label?(0,A.jsxs)("b",{id:"ai-pick-label",children:[Pe.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",De.length>1?` Pick the best of the ${De.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,m&&!Wi&&!Ve&&Ih?(0,A.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,A.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,A.jsx)("select",{id:"ai-mode-select",value:kt,onChange:a=>{wn(a.target.value),ii("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:hd.map(a=>(0,A.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,A.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[kt==="side"?"about 50p":kt==="compare"?"about 20p":"about 25p",sc()?" \xB7 "+xd()+"/"+gd+" used":""]})]}):null,m&&!Wi&&!Ve&&!Ih?(0,A.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,A.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),hd.map(a=>(0,A.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":kt===a.id,onClick:()=>{wn(a.id),ii("")},style:{...rn,minHeight:_s?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:kt===a.id?`3px solid ${zn.copperBtn}`:"1px solid #9a948c",background:kt===a.id?"#fff":"#3a3836",color:kt===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,A.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,m&&!Wi&&!Ve&&!Ih?(0,A.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[kt==="closed"||kt==="open"?(0,A.jsxs)(A.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",xg]}):kt==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",kt==="open"?" "+dd("open").note:"",sc()?` Test renders used: ${xd()} of ${gd}.`:""]}):null,Ie?(0,A.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,A.jsx)("span",{style:{flex:"1 1 220px"},children:Ie}),(0,A.jsx)("button",{type:"button",id:"ai-cap-go",style:{...rn,minHeight:44,border:"none",background:zn.copperBtn,color:"#fff",fontWeight:700},onClick:()=>Dp(!0),children:"Carry on"}),(0,A.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...rn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>ii(""),children:"Cancel"})]}):null,ge&&hn.current&&md(ge.hash,e,hn.current.extra)&&!Ve?(0,A.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,A.jsxs)("span",{style:{flex:"1 1 220px"},children:[Pe?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,A.jsx)("button",{type:"button",id:"ai-rerender",style:{...rn,minHeight:44,border:"none",background:zn.copperBtn,color:"#fff",fontWeight:700},onClick:Cy,children:"Re-render"})]}):null,np?(0,A.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:np}):null,(0,A.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Wi?null:(0,A.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...rn,flex:"1 1 100%",minHeight:_s?56:60,fontSize:20,fontWeight:800,border:"none",background:zn.copperBtn,color:"#fff"},onClick:()=>Up(Pe||ge),children:["\u2B07 ",cd(Pe?"Save picture":"Download picture","Save / share picture")]}),Wi?(0,A.jsx)("button",{type:"button",id:"ai-keep",style:{...rn,flex:"1 1 auto",minHeight:_s?44:52,fontSize:17,fontWeight:700,border:"none",background:zn.copperBtn,color:"#fff"},onClick:Ay,children:"\u2713 Keep this picture"}):null,Wi?(0,A.jsx)("button",{type:"button",id:"ai-discard",style:{...rn,flex:"1 1 auto",minHeight:_s?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{aa(),Cr(!1),ri("")},children:De.length>1?"Discard all":"Discard"}):null,m?(0,A.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Ve,style:{...rn,flex:"1 1 auto",minHeight:_s?44:52,fontSize:17,fontWeight:700,...Pe?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:zn.copperBtn,color:"#fff"}},onClick:()=>Dp(!1),children:Pe?"Try again":rc()?"Photo render":"Photo render (needs your own key)"}):null,m&&!Pe&&!Ve&&!rc()?(0,A.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Pe&&!Wi?(0,A.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...rn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{aa(),Cr(!1),ri("")},children:"Plain render"}):null,Ny?(0,A.jsx)("button",{type:"button",id:"render-share",style:{...rn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Np(Pe||ge),children:"Share"}):null,m&&!Wi&&!Pe?(0,A.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Fp,"aria-describedby":"export-supplier-why",style:{...rn,flex:"1 1 auto",minHeight:_s?44:52,border:"2px solid "+zn.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Op(a=>!a),children:["Export for supplier",(0,A.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,m&&Fp&&!Pe?(0,A.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,A.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,A.jsx)(ic,{id:"sup-brand-switch",label:"Show worktop brand",on:Eh,onChange:Py,hint:Eh?vd(e.finishes)[0]:void 0}),(0,A.jsx)(ic,{id:"sup-coat-switch",label:"Show door coating",on:Ah,onChange:Ly,hint:Ah?rd(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,A.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,A.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,A.jsx)("input",{id:"sup-brand",defaultValue:oc(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||fr,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,A.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,A.jsx)("input",{id:"sup-range",defaultValue:oc(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||fr,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,A.jsxs)("button",{type:"button",id:"sup-export-go",style:{...rn,minHeight:52,fontWeight:700,border:"none",background:zn.copperBtn,color:"#fff"},onClick:Dy,children:["\u2B07 ",cd("Download supplier picture","Save / share supplier picture")]})]}):null,(0,A.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...rn,flex:"1 1 auto",minHeight:_s?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:Iy,children:[(0,A.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,ha&&!Tn?(0,A.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:yn?10+Qs+8:Ht&&!h&&yt==="orbit"&&_i?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:w.fill.primary,color:w.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:w.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,A.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,A.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,Q?(0,A.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:yn?10+Qs+8+(_i?48:0):Ht&&!h&&yt==="orbit"&&_i?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:Q.includes("\u26A0")?"#c0392b":w.fill.primary,color:w.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:w.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:Q}):null,dn?Tn?sp?(0,tp.createPortal)(tm,sp):null:tm:null,!dn&&!h&&n&&!x&&yt==="orbit"&&X?(0,A.jsxs)("div",{id:"unit-island-move",role:"group","aria-label":"Unit actions",onPointerDown:a=>a.stopPropagation(),style:{position:"absolute",left:10,bottom:10,zIndex:6,display:"flex",alignItems:"center",gap:4,maxWidth:"calc(100% - 100px)",padding:6,boxSizing:"border-box",borderRadius:14,background:w.bg.base,border:"1px solid "+w.border.default,boxShadow:"0 4px 16px rgba(0,0,0,.25)"},children:[X,(0,A.jsx)("button",{type:"button","aria-label":"Close",onClick:()=>ia(),style:{...rn,width:40,minWidth:40,padding:0},children:"\xD7"})]}):null,nn?(0,A.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":jt.h<320?"1":"0","data-size":Qe?"full":Ar?"big":"peek",style:Qe?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:w.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:w.font.family,color:w.text.primary}:{position:"absolute",left:0,right:0,bottom:bt?0:Ir,height:Mi,display:"flex",flexDirection:"column",zIndex:6,background:w.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:w.font.family,color:w.text.primary},children:[(0,A.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,A.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,A.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Ar?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Ws.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let _=Ws.current;if(Ws.current=null,_===null)return;let d=a.clientY-_;d<-20?Oi(!0):d>20?Oi(!1):Oi(!Ar)},children:(0,A.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:w.border.strong}})}),(0,A.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Ar,onClick:()=>{if(Qe){p&&p();return}Oi(!Ar)},style:{flex:"0 0 auto",minHeight:Qe?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,fontFamily:w.font.family,cursor:"pointer"},children:Qe?"Done":Ar?"Smaller":"Expand"})]}),(0,A.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,A.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:bt?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,A.jsxs)("div",{id:"unit-panel-3d",children:[!h&&z?(0,A.jsx)("div",{style:{display:"flex"},children:z}):null,x]})})]}):null,Ht&&!h&&yt==="orbit"?(0,A.jsxs)(A.Fragment,{children:[yn?(0,A.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Ai?(0,A.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,Ei?(0,A.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,A.jsxs)("div",{id:"pin-top-3d",ref:Lh,"data-compact":Ei?"1":void 0,style:yn?{position:"absolute",left:10,top:10,...Ei?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:Ai?qp?qp+"px":"calc(100% - 132px)":Xs?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,A.jsxs)("div",{id:"pin-actions-3d",ref:ql,className:"pin-scroll-3d",style:Ai?{display:"flex",flexWrap:"nowrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:yn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...zp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,A.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:yn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,A.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:Ge,onClick:oa,style:{...an(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:Ge?"Making picture\u2026":"Make picture"}),Ai&&bl(js).includes("pin-lights")?null:(0,A.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...an(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,A.jsx)(jf,{on:G,color:w.text.primary})," ",G?"Turn lights off":"Turn lights on"]})]}),yn?(()=>{let a=[hi?(0,A.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":xp(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:qs,style:{...an(!1),...ur},children:"Open wardrobe"}):null,hi?(0,A.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:Rl,style:{...an(!1),...ur},children:"Change the inside"}):null,(0,A.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:Ph,style:{...an(!1),...ur},children:"Open doors"}),hi?(0,A.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":wi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>xs(!wi),style:{...an(wi),...ur},children:"Inside elevation"}):null,(0,A.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...an(!1),...ur,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,A.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...an(!!i),...ur},children:"Sizes"}):null,(0,A.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":at,title:"Show inside",onClick:()=>ht(!at),style:{...an(at),...ur},children:"Units"}),(0,A.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":pt.on,title:"People for scale",onClick:()=>ye(!pt.on),style:{...an(pt.on),...ur},children:"People"}),(0,A.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Dl,style:{...an(!1),...ur},children:"Reset view"})].filter(Boolean),_=Ai&&js>0,d=Y=>_&&bl(js).includes(Y.props.id),L=a.filter(d).length+(Ai&&bl(js).includes("pin-lights")?1:0),B=Math.max(160,(jt.h||600)-Qs-90),O=Ei?38:44,F=Math.max(1,Math.floor((B-14+4)/(O+4))),Z=L>F?Math.min(3,Math.ceil(L/F)):1;return(0,A.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:"nowrap",flex:"0 0 auto",maxWidth:Ai?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter(Y=>!d(Y)),_?(0,A.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:Y=>{let ot=Y.relatedTarget;ot&&!Y.currentTarget.contains(ot)&&Jr(!1)},children:[(0,A.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":Ms,"aria-controls":"pin-more-menu",onClick:()=>Jr(Y=>!Y),onKeyDown:Y=>{Y.key==="ArrowDown"&&(Y.preventDefault(),Jr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...an(Ms),...ur},children:"More \u25BE"}),(0,A.jsxs)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!Ms,onClick:Y=>{let ot=Y.target.closest("button");ot&&!ot.disabled&&(Jr(!1),requestAnimationFrame(()=>{let rt=document.activeElement;(!rt||rt===document.body||rt===ot)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:Ms?Z>1?"grid":"flex":"none",position:"absolute",right:0,...Z>1?{left:0,right:"auto",gridTemplateColumns:"repeat("+Z+", minmax(0, 1fr))"}:{},top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:Z>1?Math.min(Z*180+14,(jt.w||518)-20):210,maxWidth:Z>1?"none":"100%",maxHeight:B,overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:[Ai&&bl(js).includes("pin-lights")?(0,A.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...an(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,A.jsx)(jf,{on:G,color:w.text.primary})," ",G?"Turn lights off":"Turn lights on"]}):null,a.filter(d)]})]}):null]})})():null]}),yn&&!Ai&&zp?(0,A.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=ql.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Ei?38:44,width:34,borderRadius:22,border:`1px solid ${w.border.default}`,background:w.bg.base,color:w.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Kr?null:Qp,yt==="orbit"?(0,A.jsxs)(A.Fragment,{children:[Kr?null:Kp,!Ht&&!h&&!Kr&&H&&!n&&!_t&&!(jt.w>0&&jt.w<300)?(0,A.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Je?84:10,bottom:(Je?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!Tn?(Kn?Kn+14:66)+Jn:Jn),zIndex:5},children:H}):null,!Kr&&!Ht&&!h&&!n&&!_t&&!gt?Jp:null]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Js==="small"?"Map. Tap to enlarge":Js==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:fy,style:Js==="off"?{...Bn,position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:Js==="small"?Math.min(100,jt.w*.28):150,height:Js==="small"?Math.min(80,jt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Js==="off"?"\u{1F5FA}":""}),(0,A.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(nn?Mi+(bt?0:Ir):Jn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",Xl("left","\u25C0","Turn left"),Xl("fwd","\u25B2","Walk forward"),Xl("back","\u25BC","Walk back"),Xl("right","\u25B6","Turn right")]})]})]}),$l=!Ht&&!h&&m?(0,A.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,A.jsx)(Lg,{id:"phone-price-job",compact:!0})}):null,Ky=!bt&&(!Ht||I)?(0,A.jsxs)("div",{id:"three-top","data-phone-price":$l?"1":void 0,style:{...Uy,margin:"0 0 6px",flex:"0 0 auto"},children:[$l?(0,A.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,I,$l]}):null,em=(0,A.jsxs)("div",{id:"view3d-layout",ref:K,style:h?{display:"flex",width:"100%",height:"100%"}:bt?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:Qe?"calc(100dvh - 140px)":ee.h||520},children:[(0,A.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:Ky,Jy,Kr&&yt==="orbit"&&!(_t&&!Ht)?(0,A.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,A.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,A.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:Qp}),H&&!n&&!_t?(0,A.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:H}):null,(0,A.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Kp}),!n&&!_t&&!gt?(0,A.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":ae,onClick:()=>sn(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${w.border.default}`,background:ae?w.fill.primary:w.bg.base,color:ae?w.text.onPrimary:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",ae?"\u25B4":"\u25BE"]}):null]}),ae&&!n&&!_t&&!gt?(0,A.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${w.border.default}`,background:w.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Jp,(0,A.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{sn(!1),Ft(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${w.border.default}`,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,hi&&!h&&!yn&&!bt?(0,A.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,A.jsx)("button",{type:"button",id:"ward-open-phone",onClick:qs,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,A.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:Rl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,A.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Cl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,A.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":wi,onClick:()=>xs(!wi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:wi?w.fill.accentSubtle:w.bg.base,color:w.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ci&&to?(0,A.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:Qe&&ca&&typeof document<"u"?(0,tp.createPortal)(to,document.body):to}):null,Qe&&!h&&!bt?(0,A.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{pn("colours"),Fe("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+w.border.default,background:w.bg.base,color:w.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,Qe&&!ci&&to?to:null,bt&&!h?(0,A.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+w.border.weak,background:w.bg.base,boxSizing:"border-box",width:"100%"},children:hi?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"full-ward-open",onClick:qs,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,A.jsx)("button",{type:"button",id:"full-ward-close",onClick:Cl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,A.jsx)("button",{type:"button",id:"full-ward-inside",onClick:Rl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,A.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":wi,onClick:()=>xs(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:wi?w.fill.primary:w.fill.secondary,color:wi?w.text.onPrimary:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)("button",{type:"button",id:"full-open-all",onClick:Ph,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,A.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,A.jsx)("button",{type:"button",id:"full-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:G?w.fill.accentSubtle:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:G?"Lights off":"Lights on"}),(0,A.jsx)("button",{type:"button",id:"full-reset",onClick:()=>Dl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+w.border.default,background:w.fill.secondary,color:w.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,Al?(0,A.jsx)("div",{id:"unit-pop-dock",ref:ny,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:Tn?bt?"0 6px 6px":"6px 0 78px":0}}):null,hi&&!h&&!bt&&wi&&Al?(0,A.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,A.jsx)(_d,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(_=>_.id===n)):-1,selId:n,onClose:()=>xs(!1)})}):null]}),ps?Zy:Yy]});return(0,A.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!bt&&!Ht&&!h&&H&&jt.w>0&&jt.w<300?(0,A.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:H}):null,bt?(0,A.jsx)(gg,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Ft(!1),Oi(!1)},title:(0,A.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[Ht?Hy:null,I,$l]}),children:em}):em,k?(0,A.jsx)("div",{style:{fontSize:15,color:w.text.danger,marginTop:6},children:k}):null,hi&&!h&&!bt&&wi&&!Al?(0,A.jsx)(_d,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(_=>_.id===n)):-1,selId:n,onClose:()=>xs(!1)}):null]})}var q,tp,A,d1,ep,bl,Sn,fh,Hs,Zx,Jx,Kx,Qx,jx,Qf,f1,Ml,g1=dr(()=>{Ng();fm();lv();ag();fv();dv();q=Ci(Hh()),tp=Ci(Qy());ad();Rm();hv();jy();wa();tv();Og();av();kg();wa();uv();nv();iv();ev();ov();rv();zg();Jm();cv();$x();A=Ci(jr()),d1=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],ep=["pin-close-all","pin-inside","pin-open-all","pin-open-wardrobe","pin-lights"],bl=i=>i<=0?[]:[...d1,...ep.slice(0,i-1)],Sn=(i,t,e)=>Math.max(t,Math.min(e,i)),fh=900,Hs=240,Zx=72,Jx=264,Kx=.006,Qx=.005,jx=.22,Qf=1.4,f1=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ml=(i,t,e)=>i+(t-i)*e});g1();export{Qf as ELEV_MAX,jx as ELEV_MIN,Qx as ORBIT_ELEV,Kx as ORBIT_YAW,m1 as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

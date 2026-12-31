import{$ as Sg,G as gg,I as xg,J as dv,K as yg,L as sc,P as dd,Q as fd,R as vg,S as _g,T as pd,U as bg,V as md,W as gd,X as Mg,Y as xd,Z as oc,_ as yd,a as dg,aa as wg,b as uo,ba as Eg,ca as Tg,d as uv,da as Ag,e as rc,ea as Rg,f as fg,fa as Cg,g as hd,ga as Ig,h as pg,ha as Pg,i as mg,ia as Lg,j as hv,ja as fv,na as Dg,pa as pv}from"./chunk-WUW2QSUD.js?v=v91173da";import{K as cg,L as lv,a as jy,k as ic,m as lg,pa as ug,ra as cd,sa as hg,ua as ud,va as cv}from"./chunk-RSW2KJTY.js?v=v91173da";import"./chunk-AXAP26ZZ.js?v=v91173da";import{$d as Lm,$g as eg,$i as pi,A as Gh,Af as Ts,B as sm,Ba as Zh,Be as nd,Bf as Ym,Bi as ao,Cc as Qh,Cd as Cm,Cf as $m,Ch as ng,Da as Jh,Dc as Rm,Df as ro,Dh as Sa,Ef as so,Gf as Zm,Ha as Kh,Hf as Jm,Hg as nc,Ie as zm,If as id,Jf as ec,Ji as ag,Kf as Ma,Ki as od,Le as ov,Lf as oo,Ma as ev,Mf as Km,Ng as Qm,Pg as rd,R as om,Rc as xa,Si as Ea,Ua as mm,Ug as jm,Va as gm,Wa as xm,Xa as ym,Xd as jh,Xg as tg,Yd as Kl,Yg as As,Yi as ts,Zd as Im,_d as Pm,_i as Hn,a as Wh,ab as vm,ae as Ql,aj as Rs,ba as Xh,bb as _m,be as Dm,cb as nv,ce as td,de as Nm,ee as jl,ef as Hm,fa as tv,fe as rv,ge as Um,he as Fm,hj as lo,ie as Om,je as Bm,jf as av,ke as km,kj as ad,la as am,lj as co,ma as qh,mj as ld,na as Yh,ne as sv,oa as lm,oc as bm,of as va,pa as cm,pc as Mm,pd as ya,pf as Wm,qa as um,qc as Sm,qd as Ii,ra as hm,rf as _a,ri as ig,sa as dm,sf as Xi,ta as fm,tc as wm,tf as ba,ti as rg,ua as ga,uc as Em,uf as tc,ui as sd,va as $h,vf as Vm,vi as sg,w as io,wa as pm,wf as Gm,wi as wa,x as Vh,xc as Tm,xf as Xm,y as im,yc as Am,ye as ed,yf as qm,yi as og,z as rm,zc as iv,zf as Es,zi as fr}from"./chunk-IGP3WCVW.js?v=v91173da";import{a as dr,c as Ci,d as Ne}from"./chunk-AZRONB6N.js?v=v91173da";function Ng({job:i,pick:t,onPick:e,onAll:n,armed:r,onArm:s,onWall:o}){let l=Rs(),c=p=>({minHeight:40,padding:"4px 10px",borderRadius:9,border:`2px solid ${p?"#1f4f8f":l.border.default}`,background:p?"#e3ecf8":l.bg.base,color:l.text.primary,fontSize:15,fontWeight:p?700:500,cursor:"pointer",fontFamily:l.font.family}),u={fontSize:18,fontWeight:800,color:"#111",margin:"6px 0 2px"},f={display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},g=t.paint?"paint":t.fin?.kind||"tiles",m=i.walls.filter(p=>!p.isl),x=p=>{e(p==="paint"?{zone:t.zone,paint:t.paint||"#dfe4d8",label:"Paint"}:p==="tiles"?{zone:t.zone,fin:{on:!0,kind:"tiles",style:"metro",...t.fin?.height?{height:t.fin.height}:{}},label:"Tiles"}:p==="brick"?{zone:t.zone,fin:{on:!0,kind:"brick",style:"red"},label:"Brick"}:p==="panelling"?{zone:t.zone,fin:{on:!0,kind:"panelling",style:"shiplap"},label:"Panelling"}:{zone:t.zone,fin:{on:!0,kind:"plaster"},label:"Plaster"})},v=(p,y,I,D,_)=>(0,Ee.jsxs)("label",{style:{fontSize:15},children:[y," ",(0,Ee.jsx)("input",{id:p,type:"number",step:50,value:I??"",placeholder:D,onChange:w=>_(w.target.value===""?void 0:Math.round(Number(w.target.value)||0)),style:{width:90,height:40,fontSize:16}})]}),C=p=>({...t,paint:void 0,fin:{on:!0,kind:"tiles",style:"metro",...t.fin||{},...p}});return(0,Ee.jsxs)("div",{id:"wallfin-panel",role:"group","aria-label":"Wall finishes",style:{display:"grid",gap:6,margin:"4px 0 12px",padding:"8px 10px",border:`1px solid ${l.border.default}`,borderRadius:10},children:[(0,Ee.jsx)("div",{"data-control-title":"1",style:u,children:"Wall finishes"}),(0,Ee.jsx)("div",{id:"wf-hint",style:{fontSize:14,color:l.text.secondary},children:r?"Now click a wall in the 3D to put this finish on that wall only. Click it again to take it off.":"Pick a finish, then click a wall in the 3D, or press its Wall button."}),(0,Ee.jsx)("div",{"data-control-title":"1",style:{...u,fontSize:16},children:"Zone"}),(0,Ee.jsx)("div",{style:f,role:"group","aria-label":"Zone",children:am.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-zone-"+p,"aria-pressed":t.zone===p,style:c(t.zone===p),onClick:()=>e({...t,zone:p}),children:qh[p]},p))}),t.zone==="band"?(0,Ee.jsx)("div",{style:f,children:v("wf-band-h","Band height (mm)",t.fin?.height??Yh,"1200",p=>e(C({height:p??Yh})))}):null,t.zone==="feature"?(0,Ee.jsxs)("div",{style:f,children:[v("wf-feat-w","Width (mm)",t.fin?.width,"behind hob",p=>e(C({width:p}))),v("wf-feat-from","From left (mm)",t.fin?.from,"auto",p=>e(C({from:p})))]}):null,(0,Ee.jsx)("div",{"data-control-title":"1",style:{...u,fontSize:16},children:"Finish"}),(0,Ee.jsx)("div",{style:f,role:"group","aria-label":"Finish",children:[["paint","Paint"],["tiles","Tiles"],["brick","Brick"],["panelling","Panelling"],["plaster","Plain plaster"]].map(([p,y])=>(0,Ee.jsx)("button",{type:"button",id:"wf-kind-"+p,"aria-pressed":g===p,style:c(g===p),onClick:()=>x(p),children:y},p))}),g==="paint"?(0,Ee.jsxs)("div",{style:f,role:"group","aria-label":"Paint colour",children:[dm.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-paint-"+p.c.slice(1),title:p.name,"aria-label":"Paint "+p.name,"aria-pressed":(t.paint||"").toLowerCase()===p.c,onClick:()=>e({zone:t.zone,paint:p.c,label:"Paint "+p.name}),style:{width:40,height:40,borderRadius:8,background:p.c,border:(t.paint||"").toLowerCase()===p.c?"3px solid #1f4f8f":`1px solid ${l.border.default}`,cursor:"pointer"}},p.c)),(0,Ee.jsx)("input",{id:"wf-paint-custom",type:"color","aria-label":"Paint: your own colour",value:t.paint||"#dfe4d8",onChange:p=>e({zone:t.zone,paint:p.target.value.toLowerCase(),label:"Paint"}),style:{width:46,height:40}})]}):null,g==="tiles"?(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsx)("div",{style:f,role:"group","aria-label":"Tile style",children:lm.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-tile-"+p.v,"aria-pressed":(t.fin?.style||"metro")===p.v,style:c((t.fin?.style||"metro")===p.v),onClick:()=>e({...t,paint:void 0,fin:{on:!0,kind:"tiles",...t.fin||{},style:p.v},label:p.label+" tiles"}),children:p.label},p.v))}),(0,Ee.jsxs)("div",{style:f,role:"group","aria-label":"Grout colour",children:[(0,Ee.jsx)("span",{style:{fontSize:15},children:"Grout"}),hm.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-grout-"+p.v.slice(1),title:p.label,"aria-label":"Grout "+p.label,"aria-pressed":(t.fin?.grout||"")===p.v,onClick:()=>e({...t,paint:void 0,fin:{on:!0,kind:"tiles",style:"metro",...t.fin||{},grout:p.v}}),style:{width:36,height:36,borderRadius:8,background:p.v,border:(t.fin?.grout||"")===p.v?"3px solid #1f4f8f":`1px solid ${l.border.default}`,cursor:"pointer"}},p.v))]})]}):null,g==="brick"?(0,Ee.jsx)("div",{style:f,role:"group","aria-label":"Brick style",children:cm.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-brick-"+p.v,"aria-pressed":(t.fin?.style||"red")===p.v,style:c((t.fin?.style||"red")===p.v),onClick:()=>e({...t,fin:{on:!0,kind:"brick",style:p.v},label:p.label+" brick"}),children:p.label},p.v))}):null,g==="panelling"?(0,Ee.jsx)("div",{style:f,role:"group","aria-label":"Panelling style",children:um.map(p=>(0,Ee.jsx)("button",{type:"button",id:"wf-panel-"+p.v,"aria-pressed":(t.fin?.style||"shiplap")===p.v,style:c((t.fin?.style||"shiplap")===p.v),onClick:()=>e({...t,fin:{on:!0,kind:"panelling",style:p.v},label:p.label}),children:p.label},p.v))}):null,(0,Ee.jsxs)("div",{style:f,children:[i.walls.map((p,y)=>p.isl?null:(0,Ee.jsxs)("button",{type:"button",id:"wf-wall-"+y,style:c(!1),onClick:()=>o(y),children:["Wall ",y+1]},p.id)),(0,Ee.jsx)("button",{type:"button",id:"wf-all",style:{...c(!1),fontWeight:700},onClick:n,children:"All walls"}),(0,Ee.jsx)("button",{type:"button",id:"wf-arm","aria-pressed":r,style:c(r),onClick:()=>s(!r),children:r?"Clicking walls: on":"Click walls to apply"})]}),(0,Ee.jsx)("div",{id:"wf-summary",style:{fontSize:14,color:l.text.secondary},children:m.map(p=>{let y=ga(i,p),I=Object.entries(y.zones||{}).filter(([,D])=>D&&D.on!==!1).map(([D,_])=>qh[D]+": "+_.kind);return(0,Ee.jsxs)("div",{children:["Wall ",String.fromCharCode(65+i.walls.indexOf(p)),": paint ",y.paint||"default",I.length?" \xB7 "+I.join(" \xB7 "):""]},p.id)})})]})}var Ee,Ug=dr(()=>{ld();pm();Ee=Ci(ts())});function Fg(i,t,e){if(t==="match"){let r=e&&e.fronts||fr.fronts;return/^(tex|metal|glass|tng):/.test(r)?fr.fronts:r}if(t==="none")return"repeating-linear-gradient(135deg, #ffffff 0 9px, #c9c6bf 9px 11px)";let n=i==="floor"?Gh(t,rm,typeof window<"u"&&(window.devicePixelRatio||1)>1.2?144:72):Gh(t);return n||(/^glass:#/.test(t)?t.slice(6):/^tng:#/.test(t)?`repeating-linear-gradient(90deg, ${t.slice(4)} 0 8px, rgba(0,0,0,.18) 8px 9px)`:og(t))}function mv({surface:i,c:t,finishes:e,style:n}){let r=(0,es.useRef)(null),[s,o]=(0,es.useState)(typeof IntersectionObserver>"u");return(0,es.useEffect)(()=>{if(s)return;let l=r.current;if(!l)return;let c=new IntersectionObserver(u=>{u.some(f=>f.isIntersecting)&&(o(!0),c.disconnect())},{rootMargin:"150px"});return c.observe(l),()=>c.disconnect()},[s]),(0,Pn.jsx)("span",{ref:r,"aria-hidden":"true","data-thumb":i,"data-lazy":s?void 0:"1",style:{...n,background:s?Fg(i,t,e):"#d9d5cc"}})}function gv({surface:i,label:t,cur:e,onPick:n}){let r=Rs(),s=i==="walls"&&/^tng:#[0-9a-f]{6}$/i.test(e),o=s?e.slice(4).toLowerCase():/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():i==="walls"?"#efebe3":"#f4f3ef",l=!wa[i].some(g=>g.c.toLowerCase()===e.toLowerCase())&&(/^#[0-9a-f]{6}$/i.test(e)||s),[c,u]=(0,es.useState)(o);(0,es.useEffect)(()=>{u(o)},[o]);let f=(g,m=s)=>{let x=vd(g);x&&n(i==="walls"&&m?"tng:"+x:x)};return(0,Pn.jsxs)("div",{id:`${i}-custom-color`,style:{display:"flex",flexWrap:"wrap",alignItems:"center",gap:8,marginTop:6,padding:"6px 8px",borderRadius:10,border:l?`2px solid ${r.text.accent}`:`1px solid ${r.border.default}`,background:l?r.fill.accentSubtle:r.bg.base},children:[(0,Pn.jsxs)("label",{style:{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:13.5,fontWeight:l?700:600,color:r.text.primary},children:[(0,Pn.jsx)("input",{id:`${i}-color-picker`,type:"color","aria-label":`${t}: Pick any colour`,value:o,onInput:g=>{u(g.target.value),f(g.target.value)},onChange:g=>{u(g.target.value),f(g.target.value)},style:{width:44,height:44,padding:0,borderRadius:10,border:l?`3px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:"none",cursor:"pointer",flex:"0 0 auto"}}),(0,Pn.jsx)("span",{children:"Pick any colour"})]}),(0,Pn.jsx)("input",{id:`${i}-color-hex`,type:"text",inputMode:"text",spellCheck:!1,"aria-label":`${t}: hex colour`,placeholder:"#efebe3",value:c,onChange:g=>{let m=g.target.value;u(m);let x=vd(m);x&&f(x)},onBlur:()=>{let g=vd(c);g?(u(g),f(g)):u(o)},style:{width:98,height:44,padding:"0 8px",borderRadius:10,border:`1px solid ${r.border.default}`,background:r.bg.base,color:r.text.primary,fontSize:14,fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",boxSizing:"border-box"}}),i==="walls"?(0,Pn.jsx)("button",{type:"button",id:"walls-tng-toggle","aria-pressed":s,onClick:()=>f(o,!s),style:{minHeight:44,padding:"0 10px",borderRadius:10,border:s?`2px solid ${r.text.accent}`:`1px solid ${r.border.strong}`,background:s?r.fill.accentSubtle:"transparent",color:r.text.primary,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:r.font.family},children:s?"Tongue & groove: On":"Tongue & groove"}):null]})}function Og({surface:i,label:t,finishes:e,wrap:n,onPick:r}){let s=Rs(),o=((e||fr)[i]||fr[i]).toLowerCase(),l=i==="floor",c=l?72:44,u=l?96:68,f=ic(wa[i].filter(m=>!m.dup||m.c.toLowerCase()===o),m=>m.name),g=i==="walls"||i==="fronts";return(0,Pn.jsxs)("div",{"data-surface":i,style:{minWidth:0},children:[(0,Pn.jsx)("div",{"data-control-title":"1",style:{margin:"0 0 4px",...pi},children:t}),(0,Pn.jsx)("div",{role:"group","aria-label":t,className:"swatch-row",style:n?{display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(${l?96:70}px, 1fr))`,gap:6,paddingBottom:4}:{display:"flex",gap:6,flexWrap:"nowrap",overflowX:"auto",overflowY:"hidden",overscrollBehaviorX:"contain",touchAction:"pan-x",WebkitOverflowScrolling:"touch",paddingBottom:4},children:f.map(m=>{let x=m.c.toLowerCase()===o;return(0,Pn.jsxs)("button",{type:"button","data-swatch":i,"data-value":m.c,"aria-pressed":x,"aria-label":`${t}: ${m.name}`,onClick:()=>r(m.c),style:{flex:"0 0 auto",width:n?"auto":u,minWidth:0,minHeight:44,padding:"3px 2px 2px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",color:s.text.primary,fontFamily:s.font.family},children:[l?(0,Pn.jsx)(mv,{surface:i,c:m.c,finishes:e,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}):(0,Pn.jsx)("span",{"aria-hidden":"true","data-thumb":i,style:{width:c,height:c,borderRadius:10,boxSizing:"border-box",background:Fg(i,m.c,e),border:x?`3px solid ${s.text.accent}`:`1px solid ${s.border.strong}`,boxShadow:x?"0 0 0 2px "+s.bg.base+" inset":"none"}}),(0,Pn.jsx)("span",{style:{fontSize:13,lineHeight:"15px",textAlign:"center",fontWeight:x?700:500,display:"block",overflowWrap:"anywhere",hyphens:"auto",maxWidth:"100%"},children:m.name})]},m.c)})}),g?(0,Pn.jsx)(gv,{surface:i,label:t,cur:o,onPick:r}):null]})}var es,Pn,vd,Bg=dr(()=>{es=Ci(Wh());lg();ld();Ea();sm();Pn=Ci(ts());vd=i=>{let t=/^#?([0-9a-f]{6})$/i.exec(i.trim());return t?"#"+t[1].toLowerCase():null}});function ac(i){let t=(i&&i.worktop||"").toLowerCase(),e=wa.worktop.find(n=>n.c.toLowerCase()===t);return{brand:(i&&i.worktopBrand||e&&e.brand||"").trim(),range:(i&&i.worktopRange||e&&e.range||"").trim(),colour:ao(i,"worktop")}}function _d(i){let t=ac(i);return[[t.brand||"Unbranded",t.range,t.colour].filter(Boolean).join(" \xB7 ")]}function xv(i,t,e,n){let r=Math.max(.6,Math.min(2,Math.max(t,e)/1600)),s=Math.round(26*r),o=Math.round(12*r),l=Math.round(6*r);i.save(),i.font="600 "+s+"px -apple-system, Segoe UI, Roboto, Arial, sans-serif",i.textBaseline="top";let c=Math.round(20*r);n.forEach(u=>{let f=(n.length>1,"Worktop: "+u),g=Math.ceil(i.measureText(f).width);i.fillStyle="rgba(255,255,255,0.92)",i.strokeStyle="rgba(0,0,0,0.25)",i.lineWidth=1;let m=Math.round(20*r),x=g+o*2,v=s+o*2,C=Math.round(8*r);i.beginPath(),i.moveTo(m+C,c),i.arcTo(m+x,c,m+x,c+v,C),i.arcTo(m+x,c+v,m,c+v,C),i.arcTo(m,c+v,m,c,C),i.arcTo(m,c,m+x,c,C),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#151515",i.fillText(f,m+o,c+o),c+=v+l}),i.restore()}function kg(i,t){return new Promise((e,n)=>{let r=URL.createObjectURL(i),s=new Image;s.onload=()=>{try{let o=document.createElement("canvas");o.width=s.naturalWidth,o.height=s.naturalHeight;let l=o.getContext("2d");l.drawImage(s,0,0),xv(l,o.width,o.height,t),URL.revokeObjectURL(r),o.toBlob(c=>c?e(c):n(new Error("no blob")),"image/png")}catch(o){n(o)}},s.onerror=()=>{URL.revokeObjectURL(r),n(new Error("bad image"))},s.src=r})}var zg=dr(()=>{Ea()});function bd({job:i,onClose:t,selWall:e=-1,selId:n=null}){let r=i.walls.map((h,A)=>({w:h,wi:A})).filter(({w:h})=>(h.units||[]).some(A=>ed(A))),[s,o]=(0,Ta.useState)(-1);(0,Ta.useEffect)(()=>{e>=0&&r.some(h=>h.wi===e)&&o(e)},[e,n]);let l=e>=0&&r.some(h=>h.wi===e)?e:r.length?r[0].wi:0,[c]=(0,Ta.useState)(l),u=r.find(h=>h.wi===s)||r.find(h=>h.wi===c)||r[0],f={minHeight:40,padding:"0 10px",borderRadius:8,border:"1px solid #c9c2b6",background:"#fff",fontSize:13,fontWeight:600,cursor:"pointer"};if(!u)return(0,ve.jsx)("div",{id:"ward-inside-elev",style:{padding:8,fontSize:13},children:"No wardrobes yet. Add wardrobes with Auto design first."});let g=u.w,m=Math.max(1,g.length),x=Math.max(i.ceiling,1),v=640,C=40,p=16,y=26,I=Math.min((v-C-12)/m,300/x),D=p+x*I+y,_=h=>C+h*I,w=h=>p+(x-h)*I,T=(g.units||[]).filter(h=>ed(h)).slice().sort((h,A)=>h.from-A.from);return(0,ve.jsxs)("div",{id:"ward-inside-elev",style:{margin:"6px 0",padding:8,borderRadius:12,border:"1px solid #d9d3c8",background:"#fbfaf7"},children:[(0,ve.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:6},children:[(0,ve.jsx)("span",{style:{fontSize:14,fontWeight:700},children:"Inside elevation: flat front view, doors off, heights in mm from the floor"}),r.map(({wi:h})=>(0,ve.jsxs)("button",{type:"button",className:"ward-elev-wall","aria-pressed":h===u.wi,onClick:()=>o(h),style:{...f,border:h===u.wi?"2px solid #b87333":f.border},children:["Wall ",xa(h)]},h)),(0,ve.jsx)("button",{type:"button",id:"ward-elev-close",onClick:t,style:{...f,marginLeft:"auto"},children:"Close"})]}),(0,ve.jsxs)("svg",{viewBox:"0 0 "+v+" "+D,style:{width:"100%",height:"auto",display:"block"},role:"img","aria-label":"Inside elevation of wall "+xa(u.wi),children:[(0,ve.jsx)("line",{x1:_(0),y1:w(0),x2:_(m),y2:w(0),stroke:"#555",strokeWidth:1.5}),(0,ve.jsx)("line",{className:"ward-elev-scale",x1:_(0)-6,y1:w(0),x2:_(0)-6,y2:w(x),stroke:"#1f4f7a",strokeWidth:1}),Array.from({length:Math.floor(x/500)+1},(h,A)=>A*500).map(h=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("line",{x1:_(0)-10,y1:w(h),x2:_(0)-6,y2:w(h),stroke:"#1f4f7a"}),(0,ve.jsx)("text",{x:_(0)-12,y:w(h)+3,textAnchor:"end",fontSize:9,fill:"#1f4f7a",children:h})]},"s"+h)),(0,ve.jsx)("line",{x1:_(0),y1:w(x),x2:_(m),y2:w(x),stroke:"#999",strokeWidth:.8,strokeDasharray:"4 3"}),T.map(h=>{let A=As(h,i.ceiling),V=A.bottom,N=A.bottom+A.height,k=18,H=h.from+k,O=h.from+h.width-k,q=V+k,M=N-k,rt=nd(h,i.ceiling),K=O-H;return(0,ve.jsxs)("g",{className:"ward-elev-bay","data-items":rt.length,children:[(0,ve.jsx)("rect",{x:_(h.from),y:w(N),width:h.width*I,height:A.height*I,fill:"#f3eee5",stroke:"#6b6258",strokeWidth:1.2}),(0,ve.jsx)("rect",{x:_(H),y:w(M),width:K*I,height:(M-q)*I,fill:"#fbf8f2"}),rt.map(G=>{let Z=H+(G.x??0),ut=G.w!==void 0||G.x!==void 0?Math.min(O,Z+(G.w??K)):O,wt=q+G.z;if(G.kind==="shelf")return(0,ve.jsx)("rect",{x:_(Z),y:w(wt+18),width:(ut-Z)*I,height:Math.max(1.5,18*I),fill:"#d9cdb8",stroke:"#8a7d6a",strokeWidth:.6},G.id);if(G.kind==="rail")return(0,ve.jsxs)("g",{className:"ward-elev-rail",children:[(0,ve.jsx)("line",{x1:_(Z),y1:w(wt),x2:_(ut),y2:w(wt),stroke:"#5d6770",strokeWidth:2.5}),(0,ve.jsx)("circle",{cx:_(Z),cy:w(wt),r:2.5,fill:"#5d6770"}),(0,ve.jsx)("circle",{cx:_(ut),cy:w(wt),r:2.5,fill:"#5d6770"})]},G.id);if(G.kind==="drawer"){let Pt=G.n??3,Kt=(G.h??Pt*192)/Pt;return(0,ve.jsx)("g",{children:Array.from({length:Pt},(dt,At)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:_(Z+6),y:w(wt+(At+1)*Kt-8),width:(ut-Z-12)*I,height:(Kt-8)*I,fill:G.glass?"#cfe0e8":"#e9e2d5",stroke:"#8a7d6a",strokeWidth:.6}),(0,ve.jsx)("rect",{x:_((Z+ut)/2-40),y:w(wt+At*Kt+Kt*.6),width:80*I,height:Math.max(1,12*I),fill:"#7e858c"})]},At))},G.id)}if(G.kind==="shoe"){let Pt=G.n??3,Kt=(G.h??Pt*192)/Pt;return(0,ve.jsx)("g",{children:Array.from({length:Pt},(dt,At)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:_(Z),y:w(wt+At*Kt+16),width:(ut-Z)*I,height:Math.max(1.2,16*I),fill:"#d9cdb8"}),Array.from({length:Math.max(1,Math.min(4,Math.floor((ut-Z)/150)))},(qt,bt)=>(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:_(Z+16+bt*150),y:w(wt+At*Kt+80),width:50*I,height:64*I,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]}),(0,ve.jsx)("rect",{x:_(Z+74+bt*150),y:w(wt+At*Kt+80),width:50*I,height:64*I,rx:3,fill:["#3b3530","#7c5a3c","#2c3440"][bt%3]})]},bt))]},At))},G.id)}if(G.kind==="basket")return(0,ve.jsx)("rect",{x:_(Z+10),y:w(wt+(G.h??160)),width:(ut-Z-20)*I,height:(G.h??160)*I,fill:"none",stroke:"#8d959c",strokeWidth:1.2,strokeDasharray:"3 2"},G.id);if(G.kind==="trouser")return(0,ve.jsxs)("g",{children:[(0,ve.jsx)("rect",{x:_(Z+6),y:w(wt+18),width:(ut-Z-12)*I,height:18*I,fill:"#aeb6be"}),Array.from({length:Math.max(3,Math.min(8,Math.floor((ut-Z)/70)))},(Pt,Kt)=>(0,ve.jsx)("rect",{x:_(Z+24+Kt*((ut-Z-48)/Math.max(3,Math.min(8,Math.floor((ut-Z)/70))))),y:w(wt+10),width:24*I,height:Math.min(520,wt-q-30)*I,fill:["#2e3948","#4d5259","#9e8f77"][Kt%3]},Kt))]},G.id);if(G.kind==="divider"){let Pt=H+(G.x??K/2);return(0,ve.jsx)("rect",{x:_(Pt-9),y:w(wt+(G.h??960)),width:18*I,height:(G.h??960)*I,fill:"#e3dccd",stroke:"#8a7d6a",strokeWidth:.6},G.id)}return null}),rt.filter(G=>G.kind!=="divider").map(G=>(0,ve.jsx)("text",{className:"ward-elev-h",x:_(O)-3,y:w(q+G.z)-3,textAnchor:"end",fontSize:10,fontWeight:700,fill:"#1f4f7a",children:Math.round(q+G.z)},"h"+G.id)),(0,ve.jsx)("text",{x:_(h.from+h.width/2),y:w(0)+16,textAnchor:"middle",fontSize:11,fill:"#444",children:h.width})]},h.id)})]}),(0,ve.jsx)("div",{style:{fontSize:12.5,color:"#555",marginTop:4},children:T.map(h=>h.width+" mm: "+nd(h,i.ceiling).map(A=>zm(A).toLowerCase()+" "+Math.round(A.z)).join(", ")).join(" \xB7 ")})]})}var Ta,ve,Hg=dr(()=>{Ta=Ci(Wh());Cm();Ea();ov();ve=Ci(ts())});function yv(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _v(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Q0(){let i=Io("canvas");return i.style.display="block",i}function Rf(...i){let t="THREE."+i.shift();Po?Po("log",t,...i):console.log(t,...i)}function j0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=j0(i);let t="THREE."+i.shift();if(Po)Po("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=j0(i);let t="THREE."+i.shift();if(Po)Po("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in Wg||(Wg[t]=!0,he(...i))}function tx(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function yl(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[t&255]+Wn[t>>8&255]+"-"+Wn[t>>16&15|64]+Wn[t>>24&255]+"-"+Wn[e&63|128]+Wn[e>>8&255]+"-"+Wn[e>>16&255]+Wn[e>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function bv(i,t){return(i%t+t)%t}function Sd(i,t,e){return(1-e)*i+e*t}function eh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mv(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sv(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function wv(){let i={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===He&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?Fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ua]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Gg,fromXYZ:Xg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Gg,fromXYZ:Xg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}function Wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Td(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}function Pd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function kd(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ps.fromArray(i,s);let l=r.x*Math.abs(Ps.x)+r.y*Math.abs(Ps.y)+r.z*Math.abs(Ps.z),c=t.dot(Ps),u=e.dot(Ps),f=n.dot(Ps);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}function Hv(i,t,e,n,r,s,o,l){let c;if(t.side===Nn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,t.side===Mr,l),c===null)return null;Tc.copy(l),Tc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Tc);return u<e.near||u>e.far?null:{distance:u,point:Tc.clone(),object:i}}function Ac(i,t,e,n,r,s,o,l,c,u){i.getVertexAttribute("position",l,vc),i.getVertexAttribute("position",c,_c),i.getVertexAttribute("position",u,bc);let f=Hv(i,t,e,n,vc,_c,bc,s0);if(f){let g=new it;ka.getBarycoord(s0,vc,_c,bc,g),r&&(i.getVertexAttribute("uv",l,Mc),i.getVertexAttribute("uv",c,Sc),i.getVertexAttribute("uv",u,wc),f.uv=new fe().addScaledVector(Mc,g.x).addScaledVector(Sc,g.y).addScaledVector(wc,g.z)),s&&(i.getVertexAttribute("uv1",l,Mc),i.getVertexAttribute("uv1",c,Sc),i.getVertexAttribute("uv1",u,wc),f.uv1=new fe().addScaledVector(Mc,g.x).addScaledVector(Sc,g.y).addScaledVector(wc,g.z)),o&&(i.getVertexAttribute("normal",l,n0),i.getVertexAttribute("normal",c,i0),i.getVertexAttribute("normal",u,r0),f.normal=new it().addScaledVector(n0,g.x).addScaledVector(i0,g.y).addScaledVector(r0,g.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:c,c:u,normal:new it,materialIndex:0};ka.getNormal(vc,_c,bc,m.normal),f.face=m,f.barycoord=g}return f}function Gv(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=ix(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=Zv(i,t,s,e)),i.length>80*e){l=i[0],c=i[1];let f=l,g=c;for(let m=e;m<r;m+=e){let x=i[m],v=i[m+1];x<l&&(l=x),v<c&&(c=v),x>f&&(f=x),v>g&&(g=v)}u=Math.max(f-l,g-c),u=u!==0?32767/u:0}return $a(s,o,e,l,c,u,0),o}function ix(i,t,e,n,r){let s;if(r===o_(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=c0(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=c0(o/n|0,i[o],i[o+1],s);return s&&No(s,s.next)&&(Ja(s),s=s.next),s}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(No(e,e.next)||ln(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,r,s,o){if(!i)return;!o&&s&&t_(i,n,r,s);let l=i;for(;i.prev!==i.next;){let c=i.prev,u=i.next;if(s?qv(i,n,r,s):Xv(i)){t.push(c.i,i.i,u.i),Ja(i),i=u.next,l=u.next;continue}if(i=u,i===l){o?o===1?(i=Yv(Us(i),t),$a(i,t,e,n,r,s,2)):o===2&&$v(i,t,e,n,r,s):$a(Us(i),t,e,n,r,s,1);break}}}function Xv(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,l=t.y,c=e.y,u=n.y,f=Math.min(r,s,o),g=Math.min(l,c,u),m=Math.max(r,s,o),x=Math.max(l,c,u),v=n.next;for(;v!==t;){if(v.x>=f&&v.x<=m&&v.y>=g&&v.y<=x&&Da(r,l,s,c,o,u,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qv(i,t,e,n){let r=i.prev,s=i,o=i.next;if(ln(r,s,o)>=0)return!1;let l=r.x,c=s.x,u=o.x,f=r.y,g=s.y,m=o.y,x=Math.min(l,c,u),v=Math.min(f,g,m),C=Math.max(l,c,u),p=Math.max(f,g,m),y=Jd(x,v,t,e,n),I=Jd(C,p,t,e,n),D=i.prevZ,_=i.nextZ;for(;D&&D.z>=y&&_&&_.z<=I;){if(D.x>=x&&D.x<=C&&D.y>=v&&D.y<=p&&D!==r&&D!==o&&Da(l,f,c,g,u,m,D.x,D.y)&&ln(D.prev,D,D.next)>=0||(D=D.prevZ,_.x>=x&&_.x<=C&&_.y>=v&&_.y<=p&&_!==r&&_!==o&&Da(l,f,c,g,u,m,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;D&&D.z>=y;){if(D.x>=x&&D.x<=C&&D.y>=v&&D.y<=p&&D!==r&&D!==o&&Da(l,f,c,g,u,m,D.x,D.y)&&ln(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;_&&_.z<=I;){if(_.x>=x&&_.x<=C&&_.y>=v&&_.y<=p&&_!==r&&_!==o&&Da(l,f,c,g,u,m,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Yv(i,t){let e=i;do{let n=e.prev,r=e.next.next;!No(n,r)&&sx(n,e,e.next,r)&&Za(n,r)&&Za(r,n)&&(t.push(n.i,e.i,r.i),Ja(e),Ja(e.next),e=i=r),e=e.next}while(e!==i);return Us(e)}function $v(i,t,e,n,r,s){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&i_(o,l)){let c=ox(o,l);o=Us(o,o.next),c=Us(c,c.next),$a(o,t,e,n,r,s,0),$a(c,t,e,n,r,s,0);return}l=l.next}o=o.next}while(o!==i)}function Zv(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let l=t[s]*n,c=s<o-1?t[s+1]*n:i.length,u=ix(i,l,c,n,!1);u===u.next&&(u.steiner=!0),r.push(n_(u))}r.sort(Jv);for(let s=0;s<r.length;s++)e=Kv(r[s],e);return e}function Jv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Kv(i,t){let e=Qv(i,t);if(!e)return t;let n=ox(e,i);return Us(n,n.next),Us(e,e.next)}function Qv(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(No(i,e))return e;do{if(No(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>s&&(s=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,c=o.x,u=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&rx(r<u?n:s,r,c,u,r<u?s:n,r,e.x,e.y)){let g=Math.abs(r-e.y)/(n-e.x);Za(e,i)&&(g<f||g===f&&(e.x>o.x||e.x===o.x&&jv(o,e)))&&(o=e,f=g)}e=e.next}while(e!==l);return o}function jv(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function t_(i,t,e,n){let r=i;do r.z===0&&(r.z=Jd(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,e_(r)}function e_(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,l=0;for(let u=0;u<e&&(l++,o=o.nextZ,!!o);u++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,l--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Jd(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function n_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rx(i,t,e,n,r,s,o,l){return(r-o)*(t-l)>=(i-o)*(s-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(s-l)>=(r-o)*(n-l)}function Da(i,t,e,n,r,s,o,l){return!(i===o&&t===l)&&rx(i,t,e,n,r,s,o,l)}function i_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r_(i,t)&&(Za(i,t)&&Za(t,i)&&s_(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||No(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function No(i,t){return i.x===t.x&&i.y===t.y}function sx(i,t,e,n){let r=Pc(ln(i,t,e)),s=Pc(ln(i,t,n)),o=Pc(ln(e,n,i)),l=Pc(ln(e,n,t));return!!(r!==s&&o!==l||r===0&&Ic(i,e,t)||s===0&&Ic(i,n,t)||o===0&&Ic(e,i,n)||l===0&&Ic(e,t,n))}function Ic(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pc(i){return i>0?1:i<0?-1:0}function r_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sx(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Za(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function s_(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ox(i,t){let e=Kd(i.i,i.x,i.y),n=Kd(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function c0(i,t,e,n){let r=Kd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o_(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function u0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function h0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(d0(r))r.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(d0(r[0])){let s=[];for(let o=0,l=r.length;o<l;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Yn(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let r in n)t[r]=n[r]}return t}function d0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function If(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}function So(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function lx(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function u_(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function h_(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let l=lx(s,t,e,n,r)-i;if(Math.abs(l)<1e-10)break;let c=u_(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}function f0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function p0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function m0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Df(i,t,e,n){let r=__(n);switch(e){case Mf:return i*t;case bu:return i*t/r.components*r.byteLength;case Mu:return i*t/r.components*r.byteLength;case ps:return i*t*2/r.components*r.byteLength;case Su:return i*t*2/r.components*r.byteLength;case Sf:return i*t*3/r.components*r.byteLength;case tr:return i*t*4/r.components*r.byteLength;case wu:return i*t*4/r.components*r.byteLength;case hl:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tu:case Ru:return Math.max(i,16)*Math.max(t,8)/4;case Eu:case Au:return Math.max(i,8)*Math.max(t,8)/2;case Cu:case Iu:case Lu:case Du:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pu:case ml:case Nu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ou:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $u:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zu:case Ju:case Ku:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qu:case ju:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function __(i){switch(i){case li:case yf:return{byteLength:1,components:1};case Ho:case vf:case ji:return{byteLength:2,components:1};case vu:case _u:return{byteLength:2,components:4};case Qi:case yu:case vi:return{byteLength:4,components:1};case _f:case bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var _0,rf,b0,al,mu,ko,Mr,Nn,Un,Os,zo,sf,of,af,M0,Bs,S0,w0,E0,T0,A0,R0,C0,I0,lf,cf,P0,L0,D0,N0,U0,F0,O0,B0,k0,kc,zc,Hc,Ro,Wc,Vc,Gc,Xc,gu,z0,H0,Sr,uf,hf,df,ll,ff,pf,mf,gf,qr,fs,cl,ul,jn,Ln,qc,cn,xu,xf,Dn,W0,Yr,li,yf,vf,Ho,yu,Qi,vi,ji,vu,_u,ks,_f,bf,Mf,Sf,tr,gr,wr,bu,Mu,ps,Su,wu,hl,dl,fl,pl,Eu,Tu,Au,Ru,Cu,Iu,Pu,Lu,Du,ml,Nu,Uu,Fu,Ou,Bu,ku,zu,Hu,Wu,Vu,Gu,Xu,qu,Yu,$u,Zu,Ju,Ku,Qu,ju,gl,th,Na,Yc,Fc,qd,Yd,$d,Zd,V0,xl,G0,er,fn,Ua,Fa,He,Oc,X0,q0,Y0,$0,wf,Z0,J0,Ef,Tf,K0,Af,Li,Co,vv,Wg,Po,ex,xr,Wn,Md,$c,Nf,fe,yr,Uf,it,wd,Vg,Ff,pe,Ed,Gg,Xg,Te,ho,Zc,Ev,Lo,Tv,Ad,Xn,Of,Qe,Jc,xi,Oa,Kc,pu,Ye,fo,qi,Av,Rv,ns,lc,mi,qg,Yg,vr,Ba,Cv,$g,po,Or,cc,Aa,Iv,Pv,Zg,Jg,Kg,Qg,Lv,mo,Rd,Cd,Id,qn,ai,Dv,Do,nx,Yi,Cs,ne,Vn,Ns,$i,Br,Ld,kr,go,xo,jg,Dd,Nd,Ud,Fd,Od,Bd,ka,_r,zr,Zi,uc,yo,vo,_o,is,rs,Is,Ra,hc,dc,Ps,Nv,vn,fc,Uv,Ki,za,Ha,_n,Fv,Ca,zd,os,Ov,Pi,Hd,bo,gi,Ia,pr,pc,mc,Ni,Wd,Bv,kv,Ji,zv,Vr,Hr,Vd,gc,xc,Qc,as,t0,Ls,yc,e0,vc,_c,bc,n0,i0,r0,Mc,Sc,wc,Gd,Ec,s0,Tc,un,Wa,Va,Mo,o0,Rc,a0,Wv,Pa,La,Ga,Ds,Vv,Cc,ls,l0,jc,Xa,br,Gr,qa,Ya,cs,Qd,Ka,Qa,ax,l_,c_,Ui,tu,Xr,ja,tl,eu,nu,us,iu,ru,su,ou,yi,hs,au,lu,cu,el,ds,uu,Bc,hu,cx,Uo,wo,du,nl,Fo,il,Xd,g0,x0,rl,Dc,Nc,mr,sl,ss,y0,v0,Gn,jd,Fs,ol,tf,Oo,Eo,To,Bo,fu,Pf,d_,Lf,f_,p_,m_,g_,x_,y_,v_,Uc,ef,en,q1,Bf,nf,kf=dr(()=>{_0=0,rf=1,b0=2,al=1,mu=2,ko=3,Mr=0,Nn=1,Un=2,Os=0,zo=1,sf=2,of=3,af=4,M0=5,Bs=100,S0=101,w0=102,E0=103,T0=104,A0=200,R0=201,C0=202,I0=203,lf=204,cf=205,P0=206,L0=207,D0=208,N0=209,U0=210,F0=211,O0=212,B0=213,k0=214,kc=0,zc=1,Hc=2,Ro=3,Wc=4,Vc=5,Gc=6,Xc=7,gu=0,z0=1,H0=2,Sr=0,uf=1,hf=2,df=3,ll=4,ff=5,pf=6,mf=7,gf=300,qr=301,fs=302,cl=303,ul=304,jn=1e3,Ln=1001,qc=1002,cn=1003,xu=1004,xf=1005,Dn=1006,W0=1007,Yr=1008,li=1009,yf=1010,vf=1011,Ho=1012,yu=1013,Qi=1014,vi=1015,ji=1016,vu=1017,_u=1018,ks=1020,_f=35902,bf=35899,Mf=1021,Sf=1022,tr=1023,gr=1026,wr=1027,bu=1028,Mu=1029,ps=1030,Su=1031,wu=1033,hl=33776,dl=33777,fl=33778,pl=33779,Eu=35840,Tu=35841,Au=35842,Ru=35843,Cu=36196,Iu=37492,Pu=37496,Lu=37488,Du=37489,ml=37490,Nu=37491,Uu=37808,Fu=37809,Ou=37810,Bu=37811,ku=37812,zu=37813,Hu=37814,Wu=37815,Vu=37816,Gu=37817,Xu=37818,qu=37819,Yu=37820,$u=37821,Zu=36492,Ju=36494,Ku=36495,Qu=36283,ju=36284,gl=36285,th=36286,Na=2300,Yc=2301,Fc=2302,qd=2303,Yd=2400,$d=2401,Zd=2402,V0=3200,xl=0,G0=1,er="",fn="srgb",Ua="srgb-linear",Fa="linear",He="srgb",Oc=7680,X0=519,q0=512,Y0=513,$0=514,wf=515,Z0=516,J0=517,Ef=518,Tf=519,K0=35044,Af="300 es",Li=2e3,Co=2001;vv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vv.Float16Array=Float16Array);Wg={},Po=null;ex={[kc]:kc,[Hc]:Gc,[Wc]:Wc,[Ro]:Vc,[zc]:zc,[Gc]:Hc,[Xc]:Xc,[Vc]:Ro},xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=Math.PI/180,$c=180/Math.PI;Nf=class Nf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nf.prototype.isVector2=!0;fe=Nf,yr=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,l){let c=n[r+0],u=n[r+1],f=n[r+2],g=n[r+3],m=s[o+0],x=s[o+1],v=s[o+2],C=s[o+3];if(g!==C||c!==m||u!==x||f!==v){let p=c*m+u*x+f*v+g*C;p<0&&(m=-m,x=-x,v=-v,C=-C,p=-p);let y=1-l;if(p<.9995){let I=Math.acos(p),D=Math.sin(I);y=Math.sin(y*I)/D,l=Math.sin(l*I)/D,c=c*y+m*l,u=u*y+x*l,f=f*y+v*l,g=g*y+C*l}else{c=c*y+m*l,u=u*y+x*l,f=f*y+v*l,g=g*y+C*l;let I=1/Math.sqrt(c*c+u*u+f*f+g*g);c*=I,u*=I,f*=I,g*=I}}t[e]=c,t[e+1]=u,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,s,o){let l=n[r],c=n[r+1],u=n[r+2],f=n[r+3],g=s[o],m=s[o+1],x=s[o+2],v=s[o+3];return t[e]=l*v+f*g+c*x-u*m,t[e+1]=c*v+f*m+u*g-l*x,t[e+2]=u*v+f*x+l*m-c*g,t[e+3]=f*v-l*g-c*m-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(r/2),g=l(s/2),m=c(n/2),x=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=m*f*g+u*x*v,this._y=u*x*g-m*f*v,this._z=u*f*v+m*x*g,this._w=u*f*g-m*x*v;break;case"YXZ":this._x=m*f*g+u*x*v,this._y=u*x*g-m*f*v,this._z=u*f*v-m*x*g,this._w=u*f*g+m*x*v;break;case"ZXY":this._x=m*f*g-u*x*v,this._y=u*x*g+m*f*v,this._z=u*f*v+m*x*g,this._w=u*f*g-m*x*v;break;case"ZYX":this._x=m*f*g-u*x*v,this._y=u*x*g+m*f*v,this._z=u*f*v-m*x*g,this._w=u*f*g+m*x*v;break;case"YZX":this._x=m*f*g+u*x*v,this._y=u*x*g+m*f*v,this._z=u*f*v-m*x*g,this._w=u*f*g-m*x*v;break;case"XZY":this._x=m*f*g-u*x*v,this._y=u*x*g-m*f*v,this._z=u*f*v+m*x*g,this._w=u*f*g+m*x*v;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],l=e[5],c=e[9],u=e[2],f=e[6],g=e[10],m=n+l+g;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(f-c)*x,this._y=(s-u)*x,this._z=(o-r)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(f-c)/x,this._x=.25*x,this._y=(r+o)/x,this._z=(s+u)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(s-u)/x,this._x=(r+o)/x,this._y=.25*x,this._z=(c+f)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(o-r)/x,this._x=(s+u)/x,this._y=(c+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=e._x,c=e._y,u=e._z,f=e._w;return this._x=n*f+o*l+r*u-s*c,this._y=r*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-r*l,this._w=o*f-n*l-r*c-s*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,r=-r,s=-s,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,e=Math.sin(e*u)/f,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uf=class Uf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*r-l*n),f=2*(l*e-s*r),g=2*(s*n-o*e);return this.x=e+c*u+o*g-l*f,this.y=n+c*f+l*u-s*g,this.z=r+c*g+s*f-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wd.copy(this).projectOnVector(t),this.sub(wd)}reflect(t){return this.sub(wd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uf.prototype.isVector3=!0;it=Uf,wd=new it,Vg=new yr,Ff=class Ff{constructor(t,e,n,r,s,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u)}set(t,e,n,r,s,o,l,c,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=l,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],g=n[7],m=n[2],x=n[5],v=n[8],C=r[0],p=r[3],y=r[6],I=r[1],D=r[4],_=r[7],w=r[2],T=r[5],h=r[8];return s[0]=o*C+l*I+c*w,s[3]=o*p+l*D+c*T,s[6]=o*y+l*_+c*h,s[1]=u*C+f*I+g*w,s[4]=u*p+f*D+g*T,s[7]=u*y+f*_+g*h,s[2]=m*C+x*I+v*w,s[5]=m*p+x*D+v*T,s[8]=m*y+x*_+v*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8];return e*o*f-e*l*u-n*s*f+n*l*c+r*s*u-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],g=f*o-l*u,m=l*c-f*s,x=u*s-o*c,v=e*g+n*m+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/v;return t[0]=g*C,t[1]=(r*u-f*n)*C,t[2]=(l*n-r*o)*C,t[3]=m*C,t[4]=(f*e-r*c)*C,t[5]=(r*s-l*e)*C,t[6]=x*C,t[7]=(n*c-u*e)*C,t[8]=(o*e-n*s)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,l){let c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-r*u,r*c,-r*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ed.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ed.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ed.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ff.prototype.isMatrix3=!0;pe=Ff,Ed=new pe,Gg=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xg=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te=wv();Zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ho===void 0&&(ho=Io("canvas")),ho.width=t.width,ho.height=t.height;let r=ho.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ho}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wr(e[n]/255)*255):e[n]=Wr(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ev=0,Lo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=yl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Td(r[o].image)):s.push(Td(r[o]))}else s=Td(r);n.url=s}return e||(t.images[this.uuid]=n),n}};Tv=0,Ad=new it,Xn=class i extends xr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,r=Ln,s=Dn,o=Yr,l=tr,c=li,u=i.DEFAULT_ANISOTROPY,f=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=yl(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=gf;Xn.DEFAULT_ANISOTROPY=1;Of=class Of{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,u=c[0],f=c[4],g=c[8],m=c[1],x=c[5],v=c[9],C=c[2],p=c[6],y=c[10];if(Math.abs(f-m)<.01&&Math.abs(g-C)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+C)<.1&&Math.abs(v+p)<.1&&Math.abs(u+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(u+1)/2,_=(x+1)/2,w=(y+1)/2,T=(f+m)/4,h=(g+C)/4,A=(v+p)/4;return D>_&&D>w?D<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(D),r=T/n,s=h/n):_>w?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=A/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=h/s,r=A/s),this.set(n,r,s,e),this}let I=Math.sqrt((p-v)*(p-v)+(g-C)*(g-C)+(m-f)*(m-f));return Math.abs(I)<.001&&(I=1),this.x=(p-v)/I,this.y=(g-C)/I,this.z=(m-f)/I,this.w=Math.acos((u+x+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Of.prototype.isVector4=!0;Qe=Of,Jc=class extends xr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Xn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends Xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Kc=class extends Xn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},pu=class pu{constructor(t,e,n,r,s,o,l,c,u,f,g,m,x,v,C,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,l,c,u,f,g,m,x,v,C,p)}set(t,e,n,r,s,o,l,c,u,f,g,m,x,v,C,p){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=l,y[13]=c,y[2]=u,y[6]=f,y[10]=g,y[14]=m,y[3]=x,y[7]=v,y[11]=C,y[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pu().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/fo.setFromMatrixColumn(t,0).length(),s=1/fo.setFromMatrixColumn(t,1).length(),o=1/fo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r),f=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let m=o*f,x=o*g,v=l*f,C=l*g;e[0]=c*f,e[4]=-c*g,e[8]=u,e[1]=x+v*u,e[5]=m-C*u,e[9]=-l*c,e[2]=C-m*u,e[6]=v+x*u,e[10]=o*c}else if(t.order==="YXZ"){let m=c*f,x=c*g,v=u*f,C=u*g;e[0]=m+C*l,e[4]=v*l-x,e[8]=o*u,e[1]=o*g,e[5]=o*f,e[9]=-l,e[2]=x*l-v,e[6]=C+m*l,e[10]=o*c}else if(t.order==="ZXY"){let m=c*f,x=c*g,v=u*f,C=u*g;e[0]=m-C*l,e[4]=-o*g,e[8]=v+x*l,e[1]=x+v*l,e[5]=o*f,e[9]=C-m*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let m=o*f,x=o*g,v=l*f,C=l*g;e[0]=c*f,e[4]=v*u-x,e[8]=m*u+C,e[1]=c*g,e[5]=C*u+m,e[9]=x*u-v,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,x=o*u,v=l*c,C=l*u;e[0]=c*f,e[4]=C-m*g,e[8]=v*g+x,e[1]=g,e[5]=o*f,e[9]=-l*f,e[2]=-u*f,e[6]=x*g+v,e[10]=m-C*g}else if(t.order==="XZY"){let m=o*c,x=o*u,v=l*c,C=l*u;e[0]=c*f,e[4]=-g,e[8]=u*f,e[1]=m*g+C,e[5]=o*f,e[9]=x*g-v,e[2]=v*g-x,e[6]=l*f,e[10]=C*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Av,t,Rv)}lookAt(t,e,n){let r=this.elements;return mi.subVectors(t,e),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ns.crossVectors(n,mi),ns.lengthSq()===0&&(Math.abs(n.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ns.crossVectors(n,mi)),ns.normalize(),lc.crossVectors(mi,ns),r[0]=ns.x,r[4]=lc.x,r[8]=mi.x,r[1]=ns.y,r[5]=lc.y,r[9]=mi.y,r[2]=ns.z,r[6]=lc.z,r[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],g=n[5],m=n[9],x=n[13],v=n[2],C=n[6],p=n[10],y=n[14],I=n[3],D=n[7],_=n[11],w=n[15],T=r[0],h=r[4],A=r[8],V=r[12],N=r[1],k=r[5],H=r[9],O=r[13],q=r[2],M=r[6],rt=r[10],K=r[14],G=r[3],Z=r[7],ut=r[11],wt=r[15];return s[0]=o*T+l*N+c*q+u*G,s[4]=o*h+l*k+c*M+u*Z,s[8]=o*A+l*H+c*rt+u*ut,s[12]=o*V+l*O+c*K+u*wt,s[1]=f*T+g*N+m*q+x*G,s[5]=f*h+g*k+m*M+x*Z,s[9]=f*A+g*H+m*rt+x*ut,s[13]=f*V+g*O+m*K+x*wt,s[2]=v*T+C*N+p*q+y*G,s[6]=v*h+C*k+p*M+y*Z,s[10]=v*A+C*H+p*rt+y*ut,s[14]=v*V+C*O+p*K+y*wt,s[3]=I*T+D*N+_*q+w*G,s[7]=I*h+D*k+_*M+w*Z,s[11]=I*A+D*H+_*rt+w*ut,s[15]=I*V+D*O+_*K+w*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],l=t[5],c=t[9],u=t[13],f=t[2],g=t[6],m=t[10],x=t[14],v=t[3],C=t[7],p=t[11],y=t[15],I=c*x-u*m,D=l*x-u*g,_=l*m-c*g,w=o*x-u*f,T=o*m-c*f,h=o*g-l*f;return e*(C*I-p*D+y*_)-n*(v*I-p*w+y*T)+r*(v*D-C*w+y*h)-s*(v*_-C*T+p*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10];return e*(o*f-l*u)-n*(s*f-l*c)+r*(s*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],l=t[5],c=t[6],u=t[7],f=t[8],g=t[9],m=t[10],x=t[11],v=t[12],C=t[13],p=t[14],y=t[15],I=e*l-n*o,D=e*c-r*o,_=e*u-s*o,w=n*c-r*l,T=n*u-s*l,h=r*u-s*c,A=f*C-g*v,V=f*p-m*v,N=f*y-x*v,k=g*p-m*C,H=g*y-x*C,O=m*y-x*p,q=I*O-D*H+_*k+w*N-T*V+h*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/q;return t[0]=(l*O-c*H+u*k)*M,t[1]=(r*H-n*O-s*k)*M,t[2]=(C*h-p*T+y*w)*M,t[3]=(m*T-g*h-x*w)*M,t[4]=(c*N-o*O-u*V)*M,t[5]=(e*O-r*N+s*V)*M,t[6]=(p*_-v*h-y*D)*M,t[7]=(f*h-m*_+x*D)*M,t[8]=(o*H-l*N+u*A)*M,t[9]=(n*N-e*H-s*A)*M,t[10]=(v*T-C*_+y*I)*M,t[11]=(g*_-f*T-x*I)*M,t[12]=(l*V-o*k-c*A)*M,t[13]=(e*k-n*V+r*A)*M,t[14]=(C*D-v*w-p*I)*M,t[15]=(f*w-g*D+m*I)*M,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,l=t.y,c=t.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-r*c,u*c+r*l,0,u*l+r*c,f*l+n,f*c-r*o,0,u*c-r*l,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,l=e._z,c=e._w,u=s+s,f=o+o,g=l+l,m=s*u,x=s*f,v=s*g,C=o*f,p=o*g,y=l*g,I=c*u,D=c*f,_=c*g,w=n.x,T=n.y,h=n.z;return r[0]=(1-(C+y))*w,r[1]=(x+_)*w,r[2]=(v-D)*w,r[3]=0,r[4]=(x-_)*T,r[5]=(1-(m+y))*T,r[6]=(p+I)*T,r[7]=0,r[8]=(v+D)*h,r[9]=(p-I)*h,r[10]=(1-(m+C))*h,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=fo.set(r[0],r[1],r[2]).length(),l=fo.set(r[4],r[5],r[6]).length(),c=fo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qi.copy(this);let u=1/o,f=1/l,g=1/c;return qi.elements[0]*=u,qi.elements[1]*=u,qi.elements[2]*=u,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=g,qi.elements[9]*=g,qi.elements[10]*=g,e.setFromRotationMatrix(qi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,o,l=Li,c=!1){let u=this.elements,f=2*s/(e-t),g=2*s/(n-r),m=(e+t)/(e-t),x=(n+r)/(n-r),v,C;if(c)v=s/(o-s),C=o*s/(o-s);else if(l===Li)v=-(o+s)/(o-s),C=-2*o*s/(o-s);else if(l===Co)v=-o/(o-s),C=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=C,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,r,s,o,l=Li,c=!1){let u=this.elements,f=2/(e-t),g=2/(n-r),m=-(e+t)/(e-t),x=-(n+r)/(n-r),v,C;if(c)v=1/(o-s),C=o/(o-s);else if(l===Li)v=-2/(o-s),C=-(o+s)/(o-s);else if(l===Co)v=-1/(o-s),C=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=v,u[14]=C,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pu.prototype.isMatrix4=!0;Ye=pu,fo=new it,qi=new Ye,Av=new it(0,0,0),Rv=new it(1,1,1),ns=new it,lc=new it,mi=new it,qg=new Ye,Yg=new yr,vr=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],l=r[8],c=r[1],u=r[5],f=r[9],g=r[2],m=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(we(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qg,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yg.setFromEuler(this),this.setFromQuaternion(Yg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";Ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cv=0,$g=new it,po=new yr,Or=new Ye,cc=new it,Aa=new it,Iv=new it,Pv=new yr,Zg=new it(1,0,0),Jg=new it(0,1,0),Kg=new it(0,0,1),Qg={type:"added"},Lv={type:"removed"},mo={type:"childadded",child:null},Rd={type:"childremoved",child:null},Cd=!0,Id=!0,qn=class i extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=yl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new vr,n=new yr,r=new it(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ye},normalMatrix:{value:new pe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Cd,this.matrixWorldAutoUpdate=Id,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(Zg,t)}rotateY(t){return this.rotateOnAxis(Jg,t)}rotateZ(t){return this.rotateOnAxis(Kg,t)}translateOnAxis(t,e){return $g.copy(t).applyQuaternion(this.quaternion),this.position.add($g.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zg,t)}translateY(t){return this.translateOnAxis(Jg,t)}translateZ(t){return this.translateOnAxis(Kg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cc.copy(t):cc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(Aa,cc,this.up):Or.lookAt(cc,Aa,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),po.setFromRotationMatrix(Or),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qg),mo.child=t,this.dispatchEvent(mo),mo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lv),Rd.child=t,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Or.multiply(t.parent.matrixWorld)),t.applyMatrix4(Or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qg),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,Iv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,Pv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){let g=c[u];s(t.shapes,g)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),f=o(t.images),g=o(t.shapes),m=o(t.skeletons),x=o(t.animations),v=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(l){let c=[];for(let u in l){let f=l[u];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Id=t}};qn.DEFAULT_UP=new it(0,1,0);ai=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dv={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let C of t.hand.values()){let p=e.getJointPose(C,n),y=this._getHandJoint(u,C);p!==null&&(y.matrix.fromArray(p.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=p.radius),y.visible=p!==null}let f=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],m=f.position.distanceTo(g.position),x=.02,v=.005;u.inputState.pinching&&m>x+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=x-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Te.workingColorSpace){if(t=bv(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Pd(o,s,t+1/3),this.g=Pd(o,s,t),this.b=Pd(o,s,t-1/3)}return Te.colorSpaceToWorking(this,r),this}setStyle(t,e=fn){function n(s){s!==void 0&&parseFloat(s)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=nx[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Te.workingToColorSpace(Vn.copy(this),t),Math.round(we(Vn.r*255,0,255))*65536+Math.round(we(Vn.g*255,0,255))*256+Math.round(we(Vn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,r=Vn.g,s=Vn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),c,u,f=(l+o)/2;if(l===o)c=0,u=0;else{let g=o-l;switch(u=f<=.5?g/(o+l):g/(2-o-l),o){case n:c=(r-s)/g+(r<s?6:0);break;case r:c=(s-n)/g+2;break;case s:c=(n-r)/g+4;break}c/=6}return t.h=c,t.s=u,t.l=f,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=fn){Te.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,r=Vn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Cs),Yi.s===0&&(Yi.h=Cs.h),Cs.s===0&&(Cs.h=Yi.h);let n=Sd(Yi.h,Cs.h,e),r=Sd(Yi.s,Cs.s,e),s=Sd(Yi.l,Cs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new ne;ne.NAMES=nx;Ns=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new it,Br=new it,Ld=new it,kr=new it,go=new it,xo=new it,jg=new it,Dd=new it,Nd=new it,Ud=new it,Fd=new Qe,Od=new Qe,Bd=new Qe,ka=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),$i.subVectors(t,e),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){$i.subVectors(r,e),Br.subVectors(n,e),Ld.subVectors(t,e);let o=$i.dot($i),l=$i.dot(Br),c=$i.dot(Ld),u=Br.dot(Br),f=Br.dot(Ld),g=o*u-l*l;if(g===0)return s.set(0,0,0),null;let m=1/g,x=(u*c-l*f)*m,v=(o*f-l*c)*m;return s.set(1-x-v,v,x)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(t,e,n,r,s,o,l,c){return this.getBarycoord(t,e,n,r,kr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,kr.x),c.addScaledVector(o,kr.y),c.addScaledVector(l,kr.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Fd.setScalar(0),Od.setScalar(0),Bd.setScalar(0),Fd.fromBufferAttribute(t,e),Od.fromBufferAttribute(t,n),Bd.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Fd,s.x),o.addScaledVector(Od,s.y),o.addScaledVector(Bd,s.z),o}static isFrontFacing(t,e,n,r){return $i.subVectors(n,e),Br.subVectors(t,e),$i.cross(Br).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),$i.cross(Br).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,l;go.subVectors(r,n),xo.subVectors(s,n),Dd.subVectors(t,n);let c=go.dot(Dd),u=xo.dot(Dd);if(c<=0&&u<=0)return e.copy(n);Nd.subVectors(t,r);let f=go.dot(Nd),g=xo.dot(Nd);if(f>=0&&g<=f)return e.copy(r);let m=c*g-f*u;if(m<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),e.copy(n).addScaledVector(go,o);Ud.subVectors(t,s);let x=go.dot(Ud),v=xo.dot(Ud);if(v>=0&&x<=v)return e.copy(s);let C=x*u-c*v;if(C<=0&&u>=0&&v<=0)return l=u/(u-v),e.copy(n).addScaledVector(xo,l);let p=f*v-x*g;if(p<=0&&g-f>=0&&x-v>=0)return jg.subVectors(s,r),l=(g-f)/(g-f+(x-v)),e.copy(r).addScaledVector(jg,l);let y=1/(p+C+m);return o=C*y,l=m*y,e.copy(n).addScaledVector(go,o).addScaledVector(xo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_r=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),hc.subVectors(this.max,Ra),yo.subVectors(t.a,Ra),vo.subVectors(t.b,Ra),_o.subVectors(t.c,Ra),!kd(Nv,yo,vo,_o,hc)))return!1;is.subVectors(vo,yo),rs.subVectors(_o,vo),Is.subVectors(yo,_o);let e=[0,-is.z,is.y,0,-rs.z,rs.y,0,-Is.z,Is.y,is.z,0,-is.x,rs.z,0,-rs.x,Is.z,0,-Is.x,-is.y,is.x,0,-rs.y,rs.x,0,-Is.y,Is.x,0];return kd(e,yo,vo,_o,hc)?(dc.crossVectors(is,rs),e=[dc.x,dc.y,dc.z],kd(e,yo,vo,_o,hc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zr=[new it,new it,new it,new it,new it,new it,new it,new it],Zi=new it,uc=new _r,yo=new it,vo=new it,_o=new it,is=new it,rs=new it,Is=new it,Ra=new it,hc=new it,dc=new it,Ps=new it,Nv=[1,0,0,0,1,0,0,0,1];vn=new it,fc=new fe,Uv=0,Ki=class extends xr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=K0,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?Cf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fc.fromBufferAttribute(this,e),fc.applyMatrix3(t),this.setXY(e,fc.x,fc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mv(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sv(t,this.array)}},za=class extends Ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ha=class extends Ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}},_n=class extends Ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fv=new _r,Ca=new it,zd=new it,os=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fv.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ca,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(zd)),this.expandByPoint(Ca.copy(t.center).sub(zd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ov=0,Pi=new Ye,Hd=new qn,bo=new it,gi=new _r,Ia=new _r,pr=new it,pc=new it,mc=new it,Ni=class i extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ov++}),this.uuid=yl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yv(t)?Ha:za)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new pe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return Hd.lookAt(t),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(pc.addVectors(this.boundingBox.min,gi.min),mc.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(pc),this.boundingBox.expandByPoint(mc)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];Ia.setFromBufferAttribute(l),this.morphTargetsRelative?(pc.addVectors(gi.min,Ia.min),mc.addVectors(gi.max,Ia.max),gi.expandByPoint(pc),gi.expandByPoint(mc)):(gi.expandByPoint(Ia.min),gi.expandByPoint(Ia.max))}gi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)pr.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(pr));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)pr.fromBufferAttribute(l,u),c&&(bo.fromBufferAttribute(t,u),pr.add(bo)),r=Math.max(r,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let V=0;V<n.count;V++)l[V]=new it,c[V]=new it;let f=new it,g=new it,m=new it,x=new fe,v=new fe,C=new fe,p=new it,y=new it;function I(V,N,k){u[V]=u[N]=u[k]=1,f.fromBufferAttribute(n,V),g.fromBufferAttribute(n,N),m.fromBufferAttribute(n,k),x.fromBufferAttribute(s,V),v.fromBufferAttribute(s,N),C.fromBufferAttribute(s,k),g.sub(f),m.sub(f),v.sub(x),C.sub(x);let H=1/(v.x*C.y-C.x*v.y);isFinite(H)&&(p.copy(g).multiplyScalar(C.y).addScaledVector(m,-v.y).multiplyScalar(H),y.copy(m).multiplyScalar(v.x).addScaledVector(g,-C.x).multiplyScalar(H),l[V].add(p),l[N].add(p),l[k].add(p),c[V].add(y),c[N].add(y),c[k].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let V=0,N=D.length;V<N;++V){let k=D[V],H=k.start,O=k.count;for(let q=H,M=Math.min(t.count,H+O);q<M;q+=3)I(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let _=new it,w=new it,T=new it,h=new it;function A(V){T.fromBufferAttribute(r,V),h.copy(T);let N=l[V];_.copy(N),_.sub(T.multiplyScalar(T.dot(N))).normalize(),_.lengthSq()===0&&(Math.abs(h.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(h,_).normalize()),w.crossVectors(h,N);let H=w.dot(c[V])<0?-1:1;o.setXYZW(V,_.x,_.y,_.z,H)}for(let V=0,N=n.count;V<N;++V)u[V]&&A(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let r=new it,s=new it,o=new it,l=new it,c=new it,u=new it,f=new it,g=new it;if(t)for(let m=0,x=t.count;m<x;m+=3){let v=t.getX(m+0),C=t.getX(m+1),p=t.getX(m+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,C),o.fromBufferAttribute(e,p),f.subVectors(o,s),g.subVectors(r,s),f.cross(g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,p),l.add(f),c.add(f),u.add(f),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let m=0,x=e.count;m<x;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),f.subVectors(o,s),g.subVectors(r,s),f.cross(g),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pr.fromBufferAttribute(t,e),pr.normalize(),t.setXYZ(e,pr.x,pr.y,pr.z)}toNonIndexed(){function t(l,c){let u=l.array,f=l.itemSize,g=l.normalized,m=new u.constructor(c.length*f),x=0,v=0;for(let C=0,p=c.length;C<p;C++){l.isInterleavedBufferAttribute?x=c[C]*l.data.stride+l.offset:x=c[C]*f;for(let y=0;y<f;y++)m[v++]=u[x++]}return new Ki(m,f,g)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let l in r){let c=r[l],u=t(c,n);e.setAttribute(l,u)}let s=this.morphAttributes;for(let l in s){let c=[],u=s[l];for(let f=0,g=u.length;f<g;f++){let m=u[f],x=t(m,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],f=[];for(let g=0,m=u.length;g<m;g++){let x=u[g];f.push(x.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],g=s[u];for(let m=0,x=g.length;m<x;m++)f.push(g[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,f=o.length;u<f;u++){let g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wd=new it,Bv=new it,kv=new pe,Ji=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Wd.subVectors(n,e).cross(Bv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Wd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kv.getNormalMatrix(t),r=this.coplanarPoint(Wd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zv=0,Vr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=yl(),this.name="",this.type="Material",this.blending=zo,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=cf,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oc,this.stencilZFail=Oc,this.stencilZPass=Oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let c=s[l];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ji().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hr=new it,Vd=new it,gc=new it,xc=new it,Qc=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hr.copy(this.origin).addScaledVector(this.direction,e),Hr.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Vd.copy(t).add(e).multiplyScalar(.5),gc.copy(e).sub(t).normalize(),xc.copy(this.origin).sub(Vd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(gc),l=xc.dot(this.direction),c=-xc.dot(gc),u=xc.lengthSq(),f=Math.abs(1-o*o),g,m,x,v;if(f>0)if(g=o*c-l,m=o*l-c,v=s*f,g>=0)if(m>=-v)if(m<=v){let C=1/f;g*=C,m*=C,x=g*(g+o*m+2*l)+m*(o*g+m+2*c)+u}else m=s,g=Math.max(0,-(o*m+l)),x=-g*g+m*(m+2*c)+u;else m=-s,g=Math.max(0,-(o*m+l)),x=-g*g+m*(m+2*c)+u;else m<=-v?(g=Math.max(0,-(-o*s+l)),m=g>0?-s:Math.min(Math.max(-s,-c),s),x=-g*g+m*(m+2*c)+u):m<=v?(g=0,m=Math.min(Math.max(-s,-c),s),x=m*(m+2*c)+u):(g=Math.max(0,-(o*s+l)),m=g>0?s:Math.min(Math.max(-s,-c),s),x=-g*g+m*(m+2*c)+u);else m=o>0?-s:s,g=Math.max(0,-(o*m+l)),x=-g*g+m*(m+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Vd).addScaledVector(gc,m),x}intersectSphere(t,e){if(t.radius<0)return null;Hr.subVectors(t.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,l,c,u=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return u>=0?(n=(t.min.x-m.x)*u,r=(t.max.x-m.x)*u):(n=(t.max.x-m.x)*u,r=(t.min.x-m.x)*u),f>=0?(s=(t.min.y-m.y)*f,o=(t.max.y-m.y)*f):(s=(t.max.y-m.y)*f,o=(t.min.y-m.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),g>=0?(l=(t.min.z-m.z)*g,c=(t.max.z-m.z)*g):(l=(t.max.z-m.z)*g,c=(t.min.z-m.z)*g),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Hr)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,l=this.direction,c=l.x,u=l.y,f=l.z,g=t.x-o.x,m=t.y-o.y,x=t.z-o.z,v=e.x-o.x,C=e.y-o.y,p=e.z-o.z,y=n.x-o.x,I=n.y-o.y,D=n.z-o.z,_=Math.abs(c),w=Math.abs(u),T=Math.abs(f),h,A,V,N,k,H,O,q,M,rt,K,G;if(_>=w&&_>=T?(V=c,H=g,M=v,G=y,c>=0?(h=u,A=f,N=m,k=x,O=C,q=p,rt=I,K=D):(h=f,A=u,N=x,k=m,O=p,q=C,rt=D,K=I)):w>=T?(V=u,H=m,M=C,G=I,u>=0?(h=f,A=c,N=x,k=g,O=p,q=v,rt=D,K=y):(h=c,A=f,N=g,k=x,O=v,q=p,rt=y,K=D)):(V=f,H=x,M=p,G=D,f>=0?(h=c,A=u,N=g,k=m,O=v,q=C,rt=y,K=I):(h=u,A=c,N=m,k=g,O=C,q=v,rt=I,K=y)),V===0)return null;let Z=h/V,ut=A/V,wt=1/V,Pt=N-Z*H,Kt=k-ut*H,dt=O-Z*M,At=q-ut*M,qt=rt-Z*G,bt=K-ut*G,Ft=qt*At-bt*dt,ae=Pt*bt-Kt*qt,sn=dt*Kt-At*Pt;if(r){if(Ft<0||ae<0||sn<0)return null}else if((Ft<0||ae<0||sn<0)&&(Ft>0||ae>0||sn>0))return null;let te=Ft+ae+sn;if(te===0)return null;let Ue=wt*(Ft*H+ae*M+sn*G);return(te>0?Ue<0:Ue>0)?null:this.at(Ue/te,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Vr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},t0=new Ye,Ls=new Qc,yc=new os,e0=new it,vc=new it,_c=new it,bc=new it,n0=new it,i0=new it,r0=new it,Mc=new fe,Sc=new fe,wc=new fe,Gd=new Qe,Ec=new Qe,s0=new it,Tc=new it,un=class extends qn{constructor(t=new Ni,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,s=r.attributes[t],o=r.morphAttributes[t],l=r.morphTargetsRelative;n.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(o&&c){Ec.setScalar(0);for(let u=0,f=o.length;u<f;u++){let g=c[u];g!==0&&(Gd.fromBufferAttribute(o[u],e),l?Ec.addScaledVector(Gd,g):Ec.addScaledVector(Gd.sub(n),g))}n.add(Ec)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),Ls.copy(t.ray).recast(t.near),!(yc.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(yc,e0)===null||Ls.origin.distanceToSquared(e0)>(t.far-t.near)**2))&&(t0.copy(s).invert(),Ls.copy(t.ray).applyMatrix4(t0),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,g=s.attributes.normal,m=s.groups,x=s.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,C=m.length;v<C;v++){let p=m[v],y=o[p.materialIndex],I=Math.max(p.start,x.start),D=Math.min(l.count,Math.min(p.start+p.count,x.start+x.count));for(let _=I,w=D;_<w;_+=3){let T=l.getX(_),h=l.getX(_+1),A=l.getX(_+2);r=Ac(this,y,t,n,u,f,g,T,h,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),C=Math.min(l.count,x.start+x.count);for(let p=v,y=C;p<y;p+=3){let I=l.getX(p),D=l.getX(p+1),_=l.getX(p+2);r=Ac(this,o,t,n,u,f,g,I,D,_),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,C=m.length;v<C;v++){let p=m[v],y=o[p.materialIndex],I=Math.max(p.start,x.start),D=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let _=I,w=D;_<w;_+=3){let T=_,h=_+1,A=_+2;r=Ac(this,y,t,n,u,f,g,T,h,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),C=Math.min(c.count,x.start+x.count);for(let p=v,y=C;p<y;p+=3){let I=p,D=p+1,_=p+2;r=Ac(this,o,t,n,u,f,g,I,D,_),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};Wa=class extends Xn{constructor(t=null,e=1,n=1,r,s,o,l,c,u=cn,f=cn,g,m){super(null,o,l,c,u,f,r,s,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Va=class extends Ki{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mo=new Ye,o0=new Ye,Rc=[],a0=new _r,Wv=new Ye,Pa=new un,La=new os,Ga=class extends un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _r),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),a0.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union(a0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),La.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),t.ray.intersectsSphere(La)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mo),o0.multiplyMatrices(n,Mo),Pa.matrixWorld=o0,Pa.raycast(t,Rc);for(let o=0,l=Rc.length;o<l;o++){let c=Rc[o];c.instanceId=s,c.object=this,e.push(c)}Rc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(r*this.count),r,this.count,bu,vi));let s=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=l,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ds=new os,Vv=new fe(.5,.5),Cc=new it,ls=class{constructor(t=new Ji,e=new Ji,n=new Ji,r=new Ji,s=new Ji,o=new Ji){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li,n=!1){let r=this.planes,s=t.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],g=s[5],m=s[6],x=s[7],v=s[8],C=s[9],p=s[10],y=s[11],I=s[12],D=s[13],_=s[14],w=s[15];if(r[0].setComponents(u-o,x-f,y-v,w-I).normalize(),r[1].setComponents(u+o,x+f,y+v,w+I).normalize(),r[2].setComponents(u+l,x+g,y+C,w+D).normalize(),r[3].setComponents(u-l,x-g,y-C,w-D).normalize(),n)r[4].setComponents(c,m,p,_).normalize(),r[5].setComponents(u-c,x-m,y-p,w-_).normalize();else if(r[4].setComponents(u-c,x-m,y-p,w-_).normalize(),e===Li)r[5].setComponents(u+c,x+m,y+p,w+_).normalize();else if(e===Co)r[5].setComponents(c,m,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=Vv.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Cc.x=r.normal.x>0?t.max.x:t.min.x,Cc.y=r.normal.y>0?t.max.y:t.min.y,Cc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l0=new Ye,jc=class i{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];l0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ls),n[r].setFromProjectionMatrix(l0,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ls),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}},Xa=class extends Xn{constructor(t=[],e=qr,n,r,s,o,l,c,u,f){super(t,e,n,r,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends Xn{constructor(t,e,n,r,s,o,l,c,u){super(t,e,n,r,s,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gr=class extends Xn{constructor(t,e,n=Qi,r,s,o,l=cn,c=cn,u,f=gr,g=1){if(f!==gr&&f!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,r,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends Gr{constructor(t,e=Qi,n=qr,r,s,o=cn,l=cn,c,u=gr){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,n,r,s,o,l,c,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cs=class i extends Ni{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],u=[],f=[],g=[],m=0,x=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new _n(u,3)),this.setAttribute("normal",new _n(f,3)),this.setAttribute("uv",new _n(g,2));function v(C,p,y,I,D,_,w,T,h,A,V){let N=_/h,k=w/A,H=_/2,O=w/2,q=T/2,M=h+1,rt=A+1,K=0,G=0,Z=new it;for(let ut=0;ut<rt;ut++){let wt=ut*k-O;for(let Pt=0;Pt<M;Pt++){let Kt=Pt*N-H;Z[C]=Kt*I,Z[p]=wt*D,Z[y]=q,u.push(Z.x,Z.y,Z.z),Z[C]=0,Z[p]=0,Z[y]=T>0?1:-1,f.push(Z.x,Z.y,Z.z),g.push(Pt/h),g.push(1-ut/A),K+=1}}for(let ut=0;ut<A;ut++)for(let wt=0;wt<h;wt++){let Pt=m+wt+M*ut,Kt=m+wt+M*(ut+1),dt=m+(wt+1)+M*(ut+1),At=m+(wt+1)+M*ut;c.push(Pt,Kt,At),c.push(Kt,dt,At),G+=6}l.addGroup(x,G,V),x+=G,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Qd=class{static triangulate(t,e,n=2){return Gv(t,e,n)}},Ka=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];u0(t),h0(n,t);let o=t.length;e.forEach(u0);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,h0(n,e[c]);let l=Qd.triangulate(n,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}};Qa=class i extends Ni{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,l=Math.floor(n),c=Math.floor(r),u=l+1,f=c+1,g=t/l,m=e/c,x=[],v=[],C=[],p=[];for(let y=0;y<f;y++){let I=y*m-o;for(let D=0;D<u;D++){let _=D*g-s;v.push(_,-I,0),C.push(0,0,1),p.push(D/l),p.push(1-y/c)}}for(let y=0;y<c;y++)for(let I=0;I<l;I++){let D=I+u*y,_=I+u*(y+1),w=I+1+u*(y+1),T=I+1+u*y;x.push(D,_,T),x.push(_,w,T)}this.setIndex(x),this.setAttribute("position",new _n(v,3)),this.setAttribute("normal",new _n(C,3)),this.setAttribute("uv",new _n(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};ax={clone:zs,merge:Yn},l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Vr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=c_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=a_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new it().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tu=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xr=class extends Vr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends Xr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},tl=class extends Vr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=gu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eu=class extends Vr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nu=class extends Vr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};us=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let l=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},iu=class extends us{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yd,endingEnd:Yd}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case $d:s=t,l=2*e-n;break;case Zd:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $d:o=t,c=2*n-e;break;case Zd:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,x=this._weightNext,v=(n-e)/(r-e),C=v*v,p=C*v,y=-m*p+2*m*C-m*v,I=(1+m)*p+(-1.5-2*m)*C+(-.5+m)*v+1,D=(-1-x)*p+(1.5+x)*C+.5*v,_=x*p-x*C;for(let w=0;w!==l;++w)s[w]=y*o[f+w]+I*o[u+w]+D*o[c+w]+_*o[g+w];return s}},ru=class extends us{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=(n-e)/(r-e),g=1-f;for(let m=0;m!==l;++m)s[m]=o[u+m]*g+o[c+m]*f;return s}},su=class extends us{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ou=class extends us{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,f=this.inTangents,g=this.outTangents;if(!f||!g){let v=(n-e)/(r-e),C=1-v;for(let p=0;p!==l;++p)s[p]=o[u+p]*C+o[c+p]*v;return s}let m=l*2,x=t-1;for(let v=0;v!==l;++v){let C=o[u+v],p=o[c+v],y=x*m+v*2,I=g[y],D=g[y+1],_=t*m+v*2,w=f[_],T=f[_+1],h=h_(n,e,I,w,r);s[v]=lx(h,C,D,T,p)}return s}};yi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Lc(t.settings)&&(n.settings={inTangents:So(t.settings.inTangents,Array),outTangents:So(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ou(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break;case qd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return qd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Lc(this.settings)&&(f0(this.settings.inTangents,t),f0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Lc(this.settings)&&(p0(this.settings.inTangents,t),p0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){ce("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(r!==void 0&&_v(r))for(let l=0,c=r.length;l!==c;++l){let u=r[l];if(isNaN(u)){ce("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fc,s=t.length-1,o=1;for(let l=1;l<s;++l){let c=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(r)c=!0;else{let g=l*n,m=g-n,x=g+n;for(let v=0;v!==n;++v){let C=e[g+v];if(C!==e[m+v]||C!==e[x+v]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let g=l*n,m=o*n;for(let x=0;x!==n;++x)e[m+x]=e[g+x]}++o}}if(s>0){t[o]=t[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Lc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Yc;hs=class extends yi{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Na;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;au=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};au.prototype.ValueTypeName="color";lu=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};lu.prototype.ValueTypeName="number";cu=class extends us{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(r-e),u=t*l;for(let f=u+l;u!==f;u+=4)yr.slerpFlat(s,0,o,u-l,o,u,c);return s}},el=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new cu(this.times,this.values,this.getValueSize(),t)}};el.prototype.ValueTypeName="quaternion";el.prototype.InterpolantFactoryMethodSmooth=void 0;ds=class extends yi{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Na;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;uu=class extends yi{constructor(t,e,n,r){super(t,e,n,r)}};uu.prototype.ValueTypeName="vector";Bc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(m0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!m0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};hu=class{constructor(t,e,n){let r=this,s=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,g){return u.push(f,g),this},this.removeHandler=function(f){let g=u.indexOf(f);return g!==-1&&u.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=u.length;g<m;g+=2){let x=u[g],v=u[g+1];if(x.global&&(x.lastIndex=0),x.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cx=new hu,Uo=class{constructor(t){this.manager=t!==void 0?t:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";wo=new WeakMap,du=class extends Uo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Bc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let g=wo.get(o);g===void 0&&(g=[],wo.set(o,g)),g.push({onLoad:e,onError:r})}return o}let l=Io("img");function c(){f(),e&&e(this);let g=wo.get(this)||[];for(let m=0;m<g.length;m++){let x=g[m];x.onLoad&&x.onLoad(this)}wo.delete(this),s.manager.itemEnd(t)}function u(g){f(),r&&r(g),Bc.remove(`image:${t}`);let m=wo.get(this)||[];for(let x=0;x<m.length;x++){let v=m[x];v.onError&&v.onError(g)}wo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Bc.add(`image:${t}`,l),s.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},nl=class extends Uo{constructor(t){super(t)}load(t,e,n,r){let s=new Xn,o=new du(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){s.image=l,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Fo=class extends qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},il=class extends Fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xd=new Ye,g0=new it,x0=new it,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;g0.setFromMatrixPosition(t.matrixWorld),e.position.copy(g0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Xd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xd,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,u=r?r.y/s.y:0;t.coordinateSystem===Co||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Xd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Dc=new it,Nc=new yr,mr=new it,sl=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Dc,Nc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,mr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Dc,Nc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Nc,mr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ss=new it,y0=new fe,v0=new fe,Gn=class extends sl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Md*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $c*2*Math.atan(Math.tan(Md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,y0,v0),e.subVectors(v0,y0)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Md*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/u,r*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jd=class extends rl{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends Fo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ol=class extends sl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tf=class extends rl{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Eo=-90,To=1,Bo=class extends qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Eo,To,t,e);r.layers=this.layers,this.add(r);let s=new Gn(Eo,To,t,e);s.layers=this.layers,this.add(s);let o=new Gn(Eo,To,t,e);o.layers=this.layers,this.add(o);let l=new Gn(Eo,To,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Eo,To,t,e);c.layers=this.layers,this.add(c);let u=new Gn(Eo,To,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,l,c]=e;for(let u of e)this.remove(u);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,c,u,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},fu=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Pf="\\[\\]\\.:\\/",d_=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",f_="[^"+Pf.replace("\\.","")+"]",p_=/((?:WC+[\/:])*)/.source.replace("WC",Lf),m_=/(WCOD+)?/.source.replace("WCOD",f_),g_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),x_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),y_=new RegExp("^"+p_+m_+g_+x_+"$"),v_=["material","materials","bones","map"],Uc=["__proto__","constructor","prototype"],ef=class{constructor(t,e,n){let r=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d_,"")}static parseTrackName(t){let e=y_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);v_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uc.includes(n)||Uc.includes(e.objectIndex)||Uc.includes(r)||Uc.includes(s)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[r];if(o===void 0){let u=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=ef;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];q1=new Float32Array(1),Bf=class Bf{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Bf.prototype.isMatrix2=!0;nf=Bf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Px(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function M_(i){let t=new WeakMap;function e(c,u){let f=c.array,g=c.usage,m=f.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,f,g),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,u,f){let g=u.array,m=u.updateRanges;if(i.bindBuffer(f,c),m.length===0)i.bufferSubData(f,0,g);else{m.sort(r);let x=0;for(let v=1;v<m.length;v++){let C=m[x],p=m[v];p.start<=C.start+C.count+1?C.count=Math.max(C.count,p.start+p.count-C.start):(++x,m[x]=p)}m.length=x+1;for(let v=0,C=m.length;v<C;v++){let p=m[v];i.bufferSubData(f,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(c,u){return c.start-u.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,u),f.version=c.version}}return{get:s,remove:o,update:l}}function sh(i,t,e){return new bl(i,{minFilter:Yr,generateMipmaps:t,type:ji,colorSpace:Ua,depthBuffer:e})}function Go(i,t,e){return new Ui({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Nn,blending:Os,depthTest:!1,depthWrite:!1})}function ux(i){return Go(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hx(i){return Go(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function rS(){return Go("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function oS(i,t,e,n,r,s){let o=new ne(0),l=r===!0?0:1,c,u,f=null,g=0,m=null,x=new WeakMap,v=null;function C(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let h=T.mapping;(h===qr||h===fs||h===cl||h===ul)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(w):T=t.get(T)}return T}function p(w){let T=w.background,h=x.get(w);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(w,h));let A=w.backgroundBlurriness;if(h.texture!==T||h.version!==T.pmremVersion||h.blurriness!==A){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;v===null&&(v=new Wf(i)),h.renderTarget=v.fromTexture(T,A,h.renderTarget),h.texture!==T&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),T.addEventListener("dispose",h.onTextureDispose),h.texture=T),h.version=T.pmremVersion,h.blurriness=A}return h.renderTarget.texture}function y(w){let T=!1,h=C(w);h===null?D(o,l):h&&h.isColor&&(D(h,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(w,T){let h=C(T);h&&h.isCubeTexture?(u===void 0&&(u=new un(new cs(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:zs(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,V,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=h,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(T.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Lx),u.material.toneMapped=Te.getTransfer(h.colorSpace)!==He,(f!==h||g!==h.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=h,g=h.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):h&&h.isTexture&&(c===void 0&&(c=new un(new Qa(2,2),new Ui({name:"BackgroundMaterial",uniforms:zs(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=h,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Te.getTransfer(h.colorSpace)!==He,h.matrixAutoUpdate===!0&&h.updateMatrix(),c.material.uniforms.uvTransform.value.copy(h.matrix),(f!==h||g!==h.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=h,g=h.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function D(w,T){w.getRGB(nh,If(i)),e.buffers.color.setClear(nh.r,nh.g,nh.b,T,s)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),l=T,D(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,D(o,l)},render:y,addToRenderList:I,dispose:_}}function aS(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function l(k,H,O,q,M){let rt=!1,K=g(k,q,O,H);s!==K&&(s=K,u(s.object)),rt=x(k,q,O,M),rt&&v(k,q,O,M),M!==null&&t.update(M,i.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,_(k,H,O,q),M!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))}function c(){return i.createVertexArray()}function u(k){return i.bindVertexArray(k)}function f(k){return i.deleteVertexArray(k)}function g(k,H,O,q){let M=q.wireframe===!0,rt=n[H.id];rt===void 0&&(rt={},n[H.id]=rt);let K=k.isInstancedMesh===!0?k.id:0,G=rt[K];G===void 0&&(G={},rt[K]=G);let Z=G[O.id];Z===void 0&&(Z={},G[O.id]=Z);let ut=Z[M];return ut===void 0&&(ut=m(c()),Z[M]=ut),ut}function m(k){let H=[],O=[],q=[];for(let M=0;M<e;M++)H[M]=0,O[M]=0,q[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:q,object:k,attributes:{},index:null}}function x(k,H,O,q){let M=s.attributes,rt=H.attributes,K=0,G=O.getAttributes();for(let Z in G)if(G[Z].location>=0){let wt=M[Z],Pt=rt[Z];if(Pt===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(Pt=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(Pt=k.instanceColor)),wt===void 0||wt.attribute!==Pt||Pt&&wt.data!==Pt.data)return!0;K++}return s.attributesNum!==K||s.index!==q}function v(k,H,O,q){let M={},rt=H.attributes,K=0,G=O.getAttributes();for(let Z in G)if(G[Z].location>=0){let wt=rt[Z];wt===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(wt=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(wt=k.instanceColor));let Pt={};Pt.attribute=wt,wt&&wt.data&&(Pt.data=wt.data),M[Z]=Pt,K++}s.attributes=M,s.attributesNum=K,s.index=q}function C(){let k=s.newAttributes;for(let H=0,O=k.length;H<O;H++)k[H]=0}function p(k){y(k,0)}function y(k,H){let O=s.newAttributes,q=s.enabledAttributes,M=s.attributeDivisors;O[k]=1,q[k]===0&&(i.enableVertexAttribArray(k),q[k]=1),M[k]!==H&&(i.vertexAttribDivisor(k,H),M[k]=H)}function I(){let k=s.newAttributes,H=s.enabledAttributes;for(let O=0,q=H.length;O<q;O++)H[O]!==k[O]&&(i.disableVertexAttribArray(O),H[O]=0)}function D(k,H,O,q,M,rt,K){K===!0?i.vertexAttribIPointer(k,H,O,M,rt):i.vertexAttribPointer(k,H,O,q,M,rt)}function _(k,H,O,q){C();let M=q.attributes,rt=O.getAttributes(),K=H.defaultAttributeValues;for(let G in rt){let Z=rt[G];if(Z.location>=0){let ut=M[G];if(ut===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(ut=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(ut=k.instanceColor)),ut!==void 0){let wt=ut.normalized,Pt=ut.itemSize,Kt=t.get(ut);if(Kt===void 0)continue;let dt=Kt.buffer,At=Kt.type,qt=Kt.bytesPerElement,bt=At===i.INT||At===i.UNSIGNED_INT||ut.gpuType===yu;if(ut.isInterleavedBufferAttribute){let Ft=ut.data,ae=Ft.isInterleavedBuffer===!0?Ft.stride:Ft.itemSize,sn=ut.offset;if(Ft.isInstancedInterleavedBuffer||Ft.isInstancedBufferAttribute){for(let te=0;te<Z.locationSize;te++)y(Z.location+te,Ft.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let te=0;te<Z.locationSize;te++)p(Z.location+te);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let te=0;te<Z.locationSize;te++)D(Z.location+te,Pt/Z.locationSize,At,wt,ae*qt,(sn+Pt/Z.locationSize*te)*qt,bt)}else{if(ut.isInstancedBufferAttribute){for(let Ft=0;Ft<Z.locationSize;Ft++)y(Z.location+Ft,ut.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ft=0;Ft<Z.locationSize;Ft++)p(Z.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Ft=0;Ft<Z.locationSize;Ft++)D(Z.location+Ft,Pt/Z.locationSize,At,wt,Pt*qt,Pt/Z.locationSize*Ft*qt,bt)}}else if(K!==void 0){let wt=K[G];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(Z.location,wt);break;case 3:i.vertexAttrib3fv(Z.location,wt);break;case 4:i.vertexAttrib4fv(Z.location,wt);break;default:i.vertexAttrib1fv(Z.location,wt)}}}}I()}function w(){V();for(let k in n){let H=n[k];for(let O in H){let q=H[O];for(let M in q){let rt=q[M];for(let K in rt)f(rt[K].object),delete rt[K];delete q[M]}}delete n[k]}}function T(k){if(n[k.id]===void 0)return;let H=n[k.id];for(let O in H){let q=H[O];for(let M in q){let rt=q[M];for(let K in rt)f(rt[K].object),delete rt[K];delete q[M]}}delete n[k.id]}function h(k){for(let H in n){let O=n[H];for(let q in O){let M=O[q];if(M[k.id]===void 0)continue;let rt=M[k.id];for(let K in rt)f(rt[K].object),delete rt[K];delete M[k.id]}}}function A(k){for(let H in n){let O=n[H],q=k.isInstancedMesh===!0?k.id:0,M=O[q];if(M!==void 0){for(let rt in M){let K=M[rt];for(let G in K)f(K[G].object),delete K[G];delete M[rt]}delete O[q],Object.keys(O).length===0&&delete n[H]}}}function V(){N(),o=!0,s!==r&&(s=r,u(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:V,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:h,initAttributes:C,enableAttribute:p,disableUnusedAttributes:I}}function lS(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function l(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l}function cS(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==tr&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(h){let A=h===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==li&&h!==vi&&!A&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=c(u);f!==u&&(he("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:v,maxTextureSize:C,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:I,maxVaryings:D,maxFragmentUniforms:_,maxSamples:w,samples:T}}function uS(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ji,l=new pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let x=g.length!==0||m||n!==0||r;return r=m,n=g.length,x},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,x){let v=g.clippingPlanes,C=g.clipIntersection,p=g.clipShadows,y=i.get(g);if(!r||v===null||v.length===0||s&&!p)s?f(null):u();else{let I=s?0:n,D=I*4,_=y.clippingState||null;c.value=_,_=f(v,m,D,x);for(let w=0;w!==D;++w)_[w]=e[w];y.clippingState=_,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=I}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(g,m,x,v){let C=g!==null?g.length:0,p=null;if(C!==0){if(p=c.value,v!==!0||p===null){let y=x+C*4,I=m.matrixWorldInverse;l.getNormalMatrix(I),(p===null||p.length<y)&&(p=new Float32Array(y));for(let D=0,_=x;D!==C;++D,_+=4)o.copy(g[D]).applyMatrix4(I,l),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,p}}function gS(){return Go("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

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
	`)}function xS(){return Go("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nx}},`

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
	`)}function yS(){return Go("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dS}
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
	`)}function vS(i){let t=new WeakMap,e=new WeakMap,n=null;function r(m,x=!1){return m==null?null:x?o(m):s(m)}function s(m){if(m&&m.isTexture){let x=m.mapping;if(x===cl||x===ul)if(t.has(m)){let v=t.get(m).texture;return l(v,m.mapping)}else{let v=m.image;if(v&&v.height>0){let C=new bl(v.height);return C.fromEquirectangularTexture(i,m),t.set(m,C),m.addEventListener("dispose",u),l(C.texture,m.mapping)}else return null}}return m}function o(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,v=x===cl||x===ul,C=x===qr||x===fs;if(v||C){let p=e.get(m),y=p!==void 0?p.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return n===null&&(n=new Vo(i)),p=v?n.fromEquirectangular(m,p):n.fromCubemap(m,p),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),p.texture;if(p!==void 0)return p.texture;{let I=m.image;return v&&I&&I.height>0||C&&I&&c(I)?(n===null&&(n=new Vo(i)),p=v?n.fromEquirectangular(m):n.fromCubemap(m),p.texture.pmremVersion=m.pmremVersion,e.set(m,p),m.addEventListener("dispose",f),p.texture):null}}}return m}function l(m,x){return x===cl?m.mapping=qr:x===ul&&(m.mapping=fs),m}function c(m){let x=0,v=6;for(let C=0;C<v;C++)m[C]!==void 0&&x++;return x===v}function u(m){let x=m.target;x.removeEventListener("dispose",u);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function f(m){let x=m.target;x.removeEventListener("dispose",f);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function _S(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Di("WebGLRenderer: "+n+" extension not supported."),r}}}function bS(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function l(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",l),delete r[v.id],o.unregister(v);let C=s.get(v);C&&(t.remove(C),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function u(v,C){return r[C.id]!==void 0||(C.addEventListener("dispose",l),r[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function f(v){let C=v.attributes;for(let p in C)t.update(C[p],i.ARRAY_BUFFER)}function g(v){let C=v.index,p=v.attributes.position,y=0;if(p===void 0)return;let I=C!==null?C.count:p.count-1,D=p.count>=65535?Ha:za,_=new D(Math.ceil(I/3)*6,1),w=_.array;if(C!==null){let h=C.array;y=C.version;for(let A=0,V=0;A<I;A+=3){let N=h[A+0],k=h[A+1],H=h[A+2];w[V++]=N,w[V++]=k,w[V++]=k,w[V++]=H,w[V++]=H,w[V++]=N}}else{y=p.version;for(let h=0,A=0;h<I;h+=3){let V=h+0,N=h+1,k=h+2;w[A++]=V,w[A++]=N,w[A++]=N,w[A++]=k,w[A++]=k,w[A++]=V}}_.version=y;let T=s.get(v);T&&t.remove(T),s.set(v,_)}function m(v){let C=s.get(v);if(C){let p=v.index;p!==null&&C.version<p.version&&g(v)}else g(v);return s.get(v)}function x(){for(let v in r){let C=r[v].deref();C!==void 0&&c(C)}}return{get:u,update:f,getWireframeAttribute:m,dispose:x}}function MS(i,t,e){let n;function r(g){n=g}let s,o;function l(g){s=g.type,o=g.bytesPerElement}function c(g,m){i.drawElements(n,m,s,g*o),e.update(m,n,1)}function u(g,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,g*o,x),e.update(m,n,x))}function f(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,g,0,x);let C=0;for(let p=0;p<x;p++)C+=m[p];e.update(C,n,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function SS(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(s/3);break;case i.LINES:e.lines+=l*(s/2);break;case i.LINE_STRIP:e.lines+=l*(s-1);break;case i.LINE_LOOP:e.lines+=l*s;break;case i.POINTS:e.points+=l*s;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function wS(i,t,e){let n=new WeakMap,r=new Qe;function s(o,l,c){let u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=f!==void 0?f.length:0,m=n.get(l);if(m===void 0||m.count!==g){let V=function(){h.dispose(),n.delete(l),l.removeEventListener("dispose",V)};m!==void 0&&m.texture.dispose();let x=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],I=l.morphAttributes.color||[],D=0;x===!0&&(D=1),v===!0&&(D=2),C===!0&&(D=3);let _=l.attributes.position.count*D,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*w*4*g),h=new Oa(T,_,w,g);h.type=vi,h.needsUpdate=!0;let A=D*4;for(let N=0;N<g;N++){let k=p[N],H=y[N],O=I[N],q=_*w*4*N;for(let M=0;M<k.count;M++){let rt=M*A;x===!0&&(r.fromBufferAttribute(k,M),T[q+rt+0]=r.x,T[q+rt+1]=r.y,T[q+rt+2]=r.z,T[q+rt+3]=0),v===!0&&(r.fromBufferAttribute(H,M),T[q+rt+4]=r.x,T[q+rt+5]=r.y,T[q+rt+6]=r.z,T[q+rt+7]=0),C===!0&&(r.fromBufferAttribute(O,M),T[q+rt+8]=r.x,T[q+rt+9]=r.y,T[q+rt+10]=r.z,T[q+rt+11]=O.itemSize===4?r.w:1)}}m={count:g,texture:h,size:new fe(_,w)},n.set(l,m),l.addEventListener("dispose",V)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let C=0;C<u.length;C++)x+=u[C];let v=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function ES(i,t,e,n,r){let s=new WeakMap;function o(u){let f=r.render.frame,g=u.geometry,m=t.get(u,g);if(s.get(m)!==f&&(t.update(m),s.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),s.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),s.set(u,f))),u.isSkinnedMesh){let x=u.skeleton;s.get(x)!==f&&(x.update(),s.set(x,f))}return m}function l(){s=new WeakMap}function c(u){let f=u.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:l}}function AS(i,t,e,n,r,s){let o=new xi(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,f=new Ni;f.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new _n([0,2,0,0,2,0],2));let g=new tu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new un(f,g),x=new ol(-1,1,1,-1,0,1),v=null,C=null,p=!1,y,I=null,D=[],_=!1,w=performance.now();this.setSize=function(T,h){o.setSize(T,h),l!==null&&l.setSize(T,h),c!==null&&c.setSize(T,h);for(let A=0;A<D.length;A++){let V=D[A];V.setSize&&V.setSize(T,h)}},this.setEffects=function(T){D=T,_=D.length>0&&D[0].isRenderPass===!0;let h=o.width,A=o.height;D.length>0&&l===null&&(l=new xi(h,A,{type:ji,depthBuffer:!1,stencilBuffer:!1}),c=new xi(h,A,{type:ji,depthBuffer:!1,stencilBuffer:!1}));let V=r===!0&&D.some(N=>N.needsDepthTexture===!0);V!==(o.depthTexture!==null)&&(V===!0&&u===null&&(u=new Gr(h,A),s===!0&&(u.format=wr,u.type=ks)),o.dispose(),o.depthTexture=V?u:null,o.resolveDepthBuffer=V,o.storeMultisampledDepthBuffer=V);for(let N=0;N<D.length;N++){let k=D[N];k.setSize&&k.setSize(h,A),V&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(u)}},this.begin=function(T,h){if(p||T.toneMapping===Sr&&D.length===0)return!1;if(I=h,h!==null){let A=h.width,V=h.height;(o.width!==A||o.height!==V)&&this.setSize(A,V)}return _===!1&&T.setRenderTarget(o),y=T.toneMapping,T.toneMapping=Sr,!0},this.hasRenderPass=function(){return _},this.end=function(T){T.toneMapping=y,p=!0;let h=performance.now(),A=(h-w)/1e3;w=h;let V=o,N=l;for(let k=0;k<D.length;k++){let H=D[k];H.enabled!==!1&&(H.render(T,N,V,A),H.needsSwap!==!1&&(V=N,N=N===l?c:l))}if(v!==T.outputColorSpace||C!==T.toneMapping){v=T.outputColorSpace,C=T.toneMapping,g.defines={},Te.getTransfer(v)===He&&(g.defines.SRGB_TRANSFER="");let k=TS[C];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(I),T.render(m,x),I=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),f.dispose(),g.dispose()}}function Xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=px[r];if(s===void 0&&(s=new Float32Array(r),px[r]=s),t!==0){n.toArray(s,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(s,l)}return s}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ah(i,t){let e=mx[t];e===void 0&&(e=new Int32Array(t),mx[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function RS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function CS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function IS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function PS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function LS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;yx.set(n),i.uniformMatrix2fv(this.addr,!1,yx),Mn(e,n)}}function DS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;xx.set(n),i.uniformMatrix3fv(this.addr,!1,xx),Mn(e,n)}}function NS(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(bn(e,n))return;gx.set(n),i.uniformMatrix4fv(this.addr,!1,gx),Mn(e,n)}}function US(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function FS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function OS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function BS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function kS(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function HS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function WS(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function lh(i){return i.version===0&&(i.compareFunction=Tf,i.needsUpdate=!0),i}function VS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=lh(Fx):s=Ux,e.setTexture2D(t||s,r)}function GS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||kx,r)}function XS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=lh(Ox):s=zx,e.setTextureCube(t||s,r)}function qS(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Bx,r)}function YS(i){switch(i){case 5126:return RS;case 35664:return CS;case 35665:return IS;case 35666:return PS;case 35674:return LS;case 35675:return DS;case 35676:return NS;case 5124:case 35670:return US;case 35667:case 35671:return FS;case 35668:case 35672:return OS;case 35669:case 35673:return BS;case 5125:return kS;case 36294:return zS;case 36295:return HS;case 36296:return WS;case 35678:case 36198:case 36298:case 36306:case 35682:return VS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return XS;case 36289:case 36303:case 36311:case 36292:return qS}}function $S(i,t){i.uniform1fv(this.addr,t)}function ZS(i,t){let e=Xo(t,this.size,2);i.uniform2fv(this.addr,e)}function JS(i,t){let e=Xo(t,this.size,3);i.uniform3fv(this.addr,e)}function KS(i,t){let e=Xo(t,this.size,4);i.uniform4fv(this.addr,e)}function QS(i,t){let e=Xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jS(i,t){let e=Xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tw(i,t){let e=Xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ew(i,t){i.uniform1iv(this.addr,t)}function nw(i,t){i.uniform2iv(this.addr,t)}function iw(i,t){i.uniform3iv(this.addr,t)}function rw(i,t){i.uniform4iv(this.addr,t)}function sw(i,t){i.uniform1uiv(this.addr,t)}function ow(i,t){i.uniform2uiv(this.addr,t)}function aw(i,t){i.uniform3uiv(this.addr,t)}function lw(i,t){i.uniform4uiv(this.addr,t)}function cw(i,t,e){let n=this.cache,r=t.length,s=ah(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=lh(Fx):o=Ux;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||o,s[l])}function uw(i,t,e){let n=this.cache,r=t.length,s=ah(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||kx,s[o])}function hw(i,t,e){let n=this.cache,r=t.length,s=ah(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lh(Ox):o=zx;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||o,s[l])}function dw(i,t,e){let n=this.cache,r=t.length,s=ah(e,r);bn(n,s)||(i.uniform1iv(this.addr,s),Mn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Bx,s[o])}function fw(i){switch(i){case 5126:return $S;case 35664:return ZS;case 35665:return JS;case 35666:return KS;case 35674:return QS;case 35675:return jS;case 35676:return tw;case 5124:case 35670:return ew;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return rw;case 5125:return sw;case 36294:return ow;case 36295:return aw;case 36296:return lw;case 35678:case 36198:case 36298:case 36306:case 35682:return cw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return dw}}function vx(i,t){i.seq.push(t),i.map[t.id]=t}function pw(i,t,e){let n=i.name,r=n.length;for(zf.lastIndex=0;;){let s=zf.exec(n),o=zf.lastIndex,l=s[1],c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===r){vx(e,u===void 0?new Vf(l,i,t):new Gf(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new Xf(l),vx(e,g)),e=g}}}function _x(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function xw(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function yw(i){Te._getMatrix(bx,Te.workingColorSpace,i);let t=`mat3( ${bx.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+xw(i.getShaderSource(t),l)}else return s}function vw(i,t){let e=yw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function bw(i,t){let e=_w[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Mw(){Te.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function ww(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ew(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function _l(i){return i!==""}function Sx(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wx(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function qf(i){return i.replace(Tw,Aw)}function Aw(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qf(e)}function Ex(i){return i.replace(Rw,Cw)}function Cw(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tx(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pw(i){return Iw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Dw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Uw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nw[i.combine]||"ENVMAP_BLENDING_NONE"}function Fw(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,l=e.fragmentShader,c=Pw(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Dw(e),g=Uw(e),m=Sw(e),x=ww(s),v=r.createProgram(),C,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_l).join(`
`),C.length>0&&(C+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(_l).join(`
`),p.length>0&&(p+=`
`)):(C=[Tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),p=[Tx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sr?"#define TONE_MAPPING":"",e.toneMapping!==Sr?_e.tonemapping_pars_fragment:"",e.toneMapping!==Sr?bw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,vw("linearToOutputTexel",e.outputColorSpace),Mw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_l).join(`
`)),o=qf(o),o=Sx(o,e),o=wx(o,e),l=qf(l),l=Sx(l,e),l=wx(l,e),o=Ex(o),l=Ex(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,p=["#define varying in",e.glslVersion===Af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=y+C+o,D=y+p+l,_=_x(r,r.VERTEX_SHADER,I),w=_x(r,r.FRAGMENT_SHADER,D);r.attachShader(v,_),r.attachShader(v,w),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(N){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(v)||"",H=r.getShaderInfoLog(_)||"",O=r.getShaderInfoLog(w)||"",q=k.trim(),M=H.trim(),rt=O.trim(),K=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,_,w);else{let Z=Mx(r,_,"vertex"),ut=Mx(r,w,"fragment");ce("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+Z+`
`+ut)}else q!==""?he("WebGLProgram: Program Info Log:",q):(M===""||rt==="")&&(G=!1);G&&(N.diagnostics={runnable:K,programLog:q,vertexShader:{log:M,prefix:C},fragmentShader:{log:rt,prefix:p}})}r.deleteShader(_),r.deleteShader(w),h=new Wo(r,v),A=Ew(r,v)}let h;this.getUniforms=function(){return h===void 0&&T(this),h};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=r.getProgramParameter(v,mw)),V},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=w,this}function Bw(i){return i===ps||i===ml||i===gl}function kw(i,t,e,n,r,s){let o=new Ba,l=new Yf,c=new Set,u=[],f=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return c.add(h),h===0?"uv":`uv${h}`}function v(h,A,V,N,k,H){let O=N.fog,q=k.geometry,M=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?N.environment:null,rt=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,K=t.get(h.envMap||M,rt),G=m[h.type],Z=n.precision;h.precision!==null&&(Z=n.getMaxPrecision(h.precision),Z!==h.precision&&he("WebGLProgram.getParameters:",h.precision,"not supported, using",Z,"instead."));let ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=ut!==void 0?ut.length:0,Pt=0;q.morphAttributes.position!==void 0&&(Pt=1),q.morphAttributes.normal!==void 0&&(Pt=2),q.morphAttributes.color!==void 0&&(Pt=3);let Kt,dt,At,qt;if(G){let Ct=Tr[G];Kt=Ct.vertexShader,dt=Ct.fragmentShader}else{Kt=h.vertexShader,dt=h.fragmentShader;let Ct=l.getVertexShaderStage(h),ye=l.getFragmentShaderStage(h);l.update(h,Ct,ye),At=Ct.id,qt=ye.id}let bt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),ae=k.isInstancedMesh===!0,sn=k.isBatchedMesh===!0,te=!!h.map,Ue=!!h.matcap,Ht=!!K,Me=Ht&&K.isPMREMTexture===!0,Le=!!h.aoMap,Oe=!!h.lightMap,Fn=!!h.bumpMap&&h.wireframe===!1,We=!!h.normalMap,On=!!h.displacementMap,pn=!!h.emissiveMap,$n=!!h.metalnessMap,Zn=!!h.roughnessMap,ti=h.anisotropy>0,X=h.clearcoat>0,Rn=h.diffuseRoughness>0,$e=h.dispersion>0,Be=h.retroreflectivity>0,Tt=h.iridescence>0,Ze=h.sheen>0,ee=h.transmission>0,le=ti&&!!h.anisotropyMap,L=X&&!!h.clearcoatMap,S=X&&!!h.clearcoatNormalMap,Q=X&&!!h.clearcoatRoughnessMap,gt=Rn&&!!h.diffuseRoughnessMap,mt=Tt&&!!h.iridescenceMap,yt=Tt&&!!h.iridescenceThicknessMap,Rt=Ze&&!!h.sheenColorMap,at=Ze&&!!h.sheenRoughnessMap,ht=!!h.specularMap,Et=!!h.specularColorMap,Yt=!!h.specularIntensityMap,U=ee&&!!h.transmissionMap,lt=ee&&!!h.thicknessMap,vt=!!h.gradientMap,Mt=!!h.alphaMap,Lt=h.alphaTest>0,Nt=!!h.alphaHash,ie=!!h.extensions,pt=Sr;h.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let xe=Me?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Vt={shaderID:G,shaderType:h.type,shaderName:h.name,vertexShader:Kt,fragmentShader:dt,defines:h.defines,customVertexShaderID:At,customFragmentShaderID:qt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:Z,batching:sn,batchingColor:sn&&k._colorsTexture!==null,instancing:ae,instancingColor:ae&&k.instanceColor!==null,instancingMorph:ae&&k.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:te,matcap:Ue,envMap:Ht,envMapMode:Ht&&K.mapping,envMapPMREM:Me,envMapMaxLod:Me?xe.length-1:null,envMapSize:Me?xe[0].width:null,aoMap:Le,lightMap:Oe,bumpMap:Fn,normalMap:We,displacementMap:On,emissiveMap:pn,normalMapObjectSpace:We&&h.normalMapType===G0,normalMapTangentSpace:We&&h.normalMapType===xl,packedNormalMap:We&&h.normalMapType===xl&&Bw(h.normalMap.format),metalnessMap:$n,roughnessMap:Zn,anisotropy:ti,anisotropyMap:le,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:Q,diffuseRoughness:Rn,diffuseRoughnessMap:gt,dispersion:$e,retroreflection:Be,iridescence:Tt,iridescenceMap:mt,iridescenceThicknessMap:yt,sheen:Ze,sheenColorMap:Rt,sheenRoughnessMap:at,specularMap:ht,specularColorMap:Et,specularIntensityMap:Yt,transmission:ee,transmissionMap:U,thicknessMap:lt,gradientMap:vt,opaque:h.transparent===!1&&h.blending===zo&&h.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Lt,alphaHash:Nt,combine:h.combine,mapUv:te&&x(h.map.channel),aoMapUv:Le&&x(h.aoMap.channel),lightMapUv:Oe&&x(h.lightMap.channel),bumpMapUv:Fn&&x(h.bumpMap.channel),normalMapUv:We&&x(h.normalMap.channel),displacementMapUv:On&&x(h.displacementMap.channel),emissiveMapUv:pn&&x(h.emissiveMap.channel),metalnessMapUv:$n&&x(h.metalnessMap.channel),roughnessMapUv:Zn&&x(h.roughnessMap.channel),anisotropyMapUv:le&&x(h.anisotropyMap.channel),clearcoatMapUv:L&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:S&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:at&&x(h.sheenRoughnessMap.channel),specularMapUv:ht&&x(h.specularMap.channel),specularColorMapUv:Et&&x(h.specularColorMap.channel),specularIntensityMapUv:Yt&&x(h.specularIntensityMap.channel),transmissionMapUv:U&&x(h.transmissionMap.channel),thicknessMapUv:lt&&x(h.thicknessMap.channel),alphaMapUv:Mt&&x(h.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(We||ti),vertexNormals:!!q.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(te||Mt),fog:!!O,useFog:h.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||q.attributes.normal===void 0&&We===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ft,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Pt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:te&&h.map.isVideoTexture===!0&&Te.getTransfer(h.map.colorSpace)===He,decodeVideoTextureEmissive:pn&&h.emissiveMap.isVideoTexture===!0&&Te.getTransfer(h.emissiveMap.colorSpace)===He,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Un,flipSided:h.side===Nn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ie&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&h.extensions.multiDraw===!0||sn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function C(h){let A=[];if(h.shaderID?A.push(h.shaderID):(A.push(h.customVertexShaderID),A.push(h.customFragmentShaderID)),h.defines!==void 0)for(let V in h.defines)A.push(V),A.push(h.defines[V]);return h.isRawShaderMaterial===!1&&(p(A,h),y(A,h)),A.push(h.customProgramCacheKey),A.join()}function p(h,A){h.push(A.precision),h.push(A.outputColorSpace),h.push(A.envMapMode),h.push(A.envMapPMREM),h.push(A.envMapMaxLod),h.push(A.envMapSize),h.push(A.mapUv),h.push(A.alphaMapUv),h.push(A.lightMapUv),h.push(A.aoMapUv),h.push(A.bumpMapUv),h.push(A.normalMapUv),h.push(A.displacementMapUv),h.push(A.emissiveMapUv),h.push(A.metalnessMapUv),h.push(A.roughnessMapUv),h.push(A.anisotropyMapUv),h.push(A.clearcoatMapUv),h.push(A.clearcoatNormalMapUv),h.push(A.clearcoatRoughnessMapUv),h.push(A.diffuseRoughnessMapUv),h.push(A.iridescenceMapUv),h.push(A.iridescenceThicknessMapUv),h.push(A.sheenColorMapUv),h.push(A.sheenRoughnessMapUv),h.push(A.specularMapUv),h.push(A.specularColorMapUv),h.push(A.specularIntensityMapUv),h.push(A.transmissionMapUv),h.push(A.thicknessMapUv),h.push(A.combine),h.push(A.fogExp2),h.push(A.sizeAttenuation),h.push(A.morphTargetsCount),h.push(A.numSunLights),h.push(A.numDirLights),h.push(A.numPointLights),h.push(A.numSpotLights),h.push(A.numSpotLightMaps),h.push(A.numHemiLights),h.push(A.numRectAreaLights),h.push(A.numSunLightShadows),h.push(A.numDirLightShadows),h.push(A.numPointLightShadows),h.push(A.numSpotLightShadows),h.push(A.numSpotLightShadowsWithMaps),h.push(A.numLightProbeGrids),h.push(A.shadowMapType),h.push(A.toneMapping),h.push(A.numClippingPlanes),h.push(A.numClipIntersection),h.push(A.depthPacking)}function y(h,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function I(h){let A=m[h.type],V;if(A){let N=Tr[A];V=ax.clone(N.uniforms)}else V=h.uniforms;return V}function D(h,A){let V=f.get(A);return V!==void 0?++V.usedTimes:(V=new Fw(i,A,h,r),u.push(V),f.set(A,V)),V}function _(h){if(--h.usedTimes===0){let A=u.indexOf(h);u[A]=u[u.length-1],u.pop(),f.delete(h.cacheKey),h.destroy()}}function w(h){l.remove(h)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:C,getUniforms:I,acquireProgram:D,releaseProgram:_,releaseShaderCache:w,programs:u,dispose:T}}function zw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Hw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rx(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function l(m,x,v,C,p,y){let I=i[t];return I===void 0?(I={id:m.id,object:m,geometry:x,material:v,materialVariant:o(m),groupOrder:C,renderOrder:m.renderOrder,z:p,group:y},i[t]=I):(I.id=m.id,I.object=m,I.geometry=x,I.material=v,I.materialVariant=o(m),I.groupOrder=C,I.renderOrder=m.renderOrder,I.z=p,I.group=y),t++,I}function c(m,x,v,C,p,y,I){I.reversedDepth===!0&&(p=-p);let D=l(m,x,v,C,p,y);v.transmission>0?n.push(D):v.transparent===!0?r.push(D):e.push(D)}function u(m,x,v,C,p,y){let I=l(m,x,v,C,p,y);v.transmission>0?n.unshift(I):v.transparent===!0?r.unshift(I):e.unshift(I)}function f(m,x){e.length>1&&e.sort(m||Hw),n.length>1&&n.sort(x||Ax),r.length>1&&r.sort(x||Ax)}function g(){for(let m=t,x=i.length;m<x;m++){let v=i[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:u,finish:g,sort:f}}function Ww(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Rx,i.set(n,[o])):r>=s.length?(o=new Rx,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new ne};break;case"SpotLight":e={position:new it,direction:new it,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Gw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function qw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yw(i){let t=new Vw,e=Gw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new it,s=new Ye,o=new Ye;function l(u){let f=0,g=0,m=0,x=0,v=0,C=0,p=0,y=0,I=0,D=0,_=0,w=0,T=0,h=0,A=0,V=0;u.sort(qw);for(let k=0,H=u.length;k<H;k++){let O=u[k],q=O.color,M=O.intensity,rt=O.distance,K=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ps?K=O.shadow.map.texture:K=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=q.r*M,g+=q.g*M,m+=q.b*M;else if(O.isSunLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,ut=e.get(O);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[v]=ut,n.sunShadowMap[v]=K;let wt=Z.getViewportCount();for(let Pt=0;Pt<wt;Pt++)n.sunShadowMatrix[C+Pt]=Z.getMatrix(Pt),n.sunShadowCascade[C+Pt]=Z._cascadeData[Pt];C+=wt,v++}n.sun[x]=G,x++}else if(O.isDirectionalLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Z=O.shadow,ut=e.get(O);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=O.shadow.matrix,w++}n.directional[p]=G,p++}else if(O.isSpotLight){let G=t.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(q).multiplyScalar(M),G.distance=rt,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,n.spot[I]=G;let Z=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,Z.updateMatrices(O),O.castShadow&&V++),n.spotLightMatrix[I]=Z.matrix,O.castShadow){let ut=e.get(O);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.spotShadow[I]=ut,n.spotShadowMap[I]=K,h++}I++}else if(O.isRectAreaLight){let G=t.get(O);G.color.copy(q).multiplyScalar(M),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),n.rectArea[D]=G,D++}else if(O.isPointLight){let G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){let Z=O.shadow,ut=e.get(O);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,ut.shadowCameraNear=Z.camera.near,ut.shadowCameraFar=Z.camera.far,n.pointShadow[y]=ut,n.pointShadowMap[y]=K,n.pointShadowMatrix[y]=O.shadow.matrix,T++}n.point[y]=G,y++}else if(O.isHemisphereLight){let G=t.get(O);G.skyColor.copy(O.color).multiplyScalar(M),G.groundColor.copy(O.groundColor).multiplyScalar(M),n.hemi[_]=G,_++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=g,n.ambient[2]=m;let N=n.hash;(N.sunLength!==x||N.directionalLength!==p||N.pointLength!==y||N.spotLength!==I||N.rectAreaLength!==D||N.hemiLength!==_||N.numSunShadows!==v||N.numDirectionalShadows!==w||N.numPointShadows!==T||N.numSpotShadows!==h||N.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=p,n.spot.length=I,n.rectArea.length=D,n.point.length=y,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+A-V,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=V,N.sunLength=x,N.directionalLength=p,N.pointLength=y,N.spotLength=I,N.rectAreaLength=D,N.hemiLength=_,N.numSunShadows=v,N.numDirectionalShadows=w,N.numPointShadows=T,N.numSpotShadows=h,N.numSpotMaps=A,n.version=Xw++)}function c(u,f){let g=0,m=0,x=0,v=0,C=0,p=0,y=f.matrixWorldInverse;for(let I=0,D=u.length;I<D;I++){let _=u[I];if(_.isSunLight){let w=n.sun[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(y),g++}else if(_.isDirectionalLight){let w=n.directional[m];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),m++}else if(_.isSpotLight){let w=n.spot[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),v++}else if(_.isRectAreaLight){let w=n.rectArea[C];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),o.identity(),s.copy(_.matrixWorld),s.premultiply(y),o.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),C++}else if(_.isPointLight){let w=n.point[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(y),x++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(y),p++}}}return{setup:l,setupView:c,state:n}}function Cx(i){let t=new Yw(i),e=[],n=[],r=[];function s(g){f.camera=g,e.length=0,n.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function u(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function $w(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),l;return o===void 0?(l=new Cx(i),t.set(r,[l])):s>=o.length?(l=new Cx(i),o.push(l)):l=o[s],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function jw(i,t,e){let n=new ls,r=new fe,s=new fe,o=new Qe,l=new eu,c=new nu,u={},f=e.maxTextureSize,g={[Mr]:Nn,[Nn]:Mr,[Un]:Un},m=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:Zw,fragmentShader:Jw}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let v=new Ni;v.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new un(v,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let y=this.type;this.render=function(T,h,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===mu&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=al);let V=i.getRenderTarget(),N=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Os),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=y!==this.type;O&&h.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(M=>M.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,M=T.length;q<M;q++){let rt=T[q],K=rt.shadow;if(K===void 0){he("WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let G=K.getFrameExtents();r.multiply(G),s.copy(K.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,K.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,K.mapSize.y=s.y));let Z=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Z,K.map===null||O===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ko){if(rt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xi(r.x,r.y,{format:ps,type:ji,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),K.map.texture.name=rt.name+".shadowMap",K.map.depthTexture=new Gr(r.x,r.y,vi),K.map.depthTexture.name=rt.name+".shadowMapDepth",K.map.depthTexture.format=gr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn}else rt.isPointLight?(K.map=new bl(r.x),K.map.depthTexture=new qa(r.x,Qi)):(K.map=new xi(r.x,r.y),K.map.depthTexture=new Gr(r.x,r.y,Qi)),K.map.depthTexture.name=rt.name+".shadowMap",K.map.depthTexture.format=gr,this.type===al?(K.map.depthTexture.compareFunction=Z?Ef:wf,K.map.depthTexture.minFilter=Dn,K.map.depthTexture.magFilter=Dn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ut=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();rt.isPointLight!==!0&&K.updateMatrices(rt,A);let wt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Pt=0;Pt<ut;Pt++){let Kt=K.getCamera(Pt);if(rt.isPointLight){let dt=K.camera,At=K.matrix,qt=rt.distance||dt.far;qt!==dt.far&&(dt.far=qt,dt.updateProjectionMatrix()),vl.setFromMatrixPosition(rt.matrixWorld),dt.position.copy(vl),Hf.copy(dt.position),Hf.add(Kw[Pt]),dt.up.copy(Qw[Pt]),dt.lookAt(Hf),dt.updateMatrixWorld(),At.makeTranslation(-vl.x,-vl.y,-vl.z),Ix.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ix,dt.coordinateSystem,dt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(K.map),i.clear());let dt=K.getViewport(Pt);o.set(s.x*dt.x,s.y*dt.y,s.x*dt.z,s.y*dt.w),H.viewport(o)}n=K.getFrustum(Pt),_(h,A,Kt,rt,wt,this.type)}K.isPointLightShadow!==!0&&this.type===ko&&I(K,A),K.needsUpdate=!1}y=this.type,p.needsUpdate=!1,i.setRenderTarget(V,N,k)};function I(T,h){let A=t.update(C);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new xi(r.x,r.y,{format:ps,type:ji}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(h,null,A,m,C,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(h,null,A,x,C,null)}function D(T,h,A,V){let N=null,k=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)N=k;else if(N=A.isPointLight===!0?c:l,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let H=N.uuid,O=h.uuid,q=u[H];q===void 0&&(q={},u[H]=q);let M=q[O];M===void 0&&(M=N.clone(),q[O]=M,h.addEventListener("dispose",w)),N=M}if(N.visible=h.visible,N.wireframe=h.wireframe,V===ko?N.side=h.shadowSide!==null?h.shadowSide:h.side:N.side=h.shadowSide!==null?h.shadowSide:g[h.side],N.alphaMap=h.alphaMap,N.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,N.map=h.map,N.clipShadows=h.clipShadows,N.clippingPlanes=h.clippingPlanes,N.clipIntersection=h.clipIntersection,N.displacementMap=h.displacementMap,N.displacementScale=h.displacementScale,N.displacementBias=h.displacementBias,N.wireframeLinewidth=h.wireframeLinewidth,N.linewidth=h.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let H=i.properties.get(N);H.light=A}return N}function _(T,h,A,V,N,k){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===ko)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let q=t.update(T),M=T.material;if(Array.isArray(M)){let rt=q.groups;for(let K=0,G=rt.length;K<G;K++){let Z=rt[K],ut=M[Z.materialIndex];if(ut&&ut.visible){let wt=D(T,ut,V,k);T.onBeforeShadow(i,T,h,A,q,wt,Z),i.renderBufferDirect(A,null,q,wt,T,Z),T.onAfterShadow(i,T,h,A,q,wt,Z)}}}else if(M.visible){let rt=D(T,M,V,k);T.onBeforeShadow(i,T,h,A,q,rt,null),i.renderBufferDirect(A,null,q,rt,T,null),T.onAfterShadow(i,T,h,A,q,rt,null)}}let O=T.children;for(let q=0,M=O.length;q<M;q++)_(O[q],h,A,V,N,k)}function w(T){T.target.removeEventListener("dispose",w);for(let A in u){let V=u[A],N=T.target.uuid;N in V&&(V[N].dispose(),delete V[N])}}}function t1(i,t){function e(){let U=!1,lt=new Qe,vt=null,Mt=new Qe(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!U&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Nt,ie,pt,xe){xe===!0&&(Lt*=pt,Nt*=pt,ie*=pt),lt.set(Lt,Nt,ie,pt),Mt.equals(lt)===!1&&(i.clearColor(Lt,Nt,ie,pt),Mt.copy(lt))},reset:function(){U=!1,vt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,vt=null,Mt=null,Lt=null;return{setReversed:function(Nt){if(lt!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),lt=Nt;let pt=Lt;Lt=null,this.setClear(pt)}},getReversed:function(){return lt},setTest:function(Nt){Nt?Ft(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Nt){vt!==Nt&&!U&&(i.depthMask(Nt),vt=Nt)},setFunc:function(Nt){if(lt&&(Nt=ex[Nt]),Mt!==Nt){switch(Nt){case kc:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Ro:i.depthFunc(i.LEQUAL);break;case Wc:i.depthFunc(i.EQUAL);break;case Vc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,lt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){U=!1,vt=null,Mt=null,Lt=null,lt=!1}}}function r(){let U=!1,lt=null,vt=null,Mt=null,Lt=null,Nt=null,ie=null,pt=null,xe=null;return{setTest:function(Vt){U||(Vt?Ft(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Vt){lt!==Vt&&!U&&(i.stencilMask(Vt),lt=Vt)},setFunc:function(Vt,Ct,ye){(vt!==Vt||Mt!==Ct||Lt!==ye)&&(i.stencilFunc(Vt,Ct,ye),vt=Vt,Mt=Ct,Lt=ye)},setOp:function(Vt,Ct,ye){(Nt!==Vt||ie!==Ct||pt!==ye)&&(i.stencilOp(Vt,Ct,ye),Nt=Vt,ie=Ct,pt=ye)},setLocked:function(Vt){U=Vt},setClear:function(Vt){xe!==Vt&&(i.clearStencil(Vt),xe=Vt)},reset:function(){U=!1,lt=null,vt=null,Mt=null,Lt=null,Nt=null,ie=null,pt=null,xe=null}}}let s=new e,o=new n,l=new r,c={},u=new WeakMap,f={},g={},m={},x=new WeakMap,v=[],C=null,p=!1,y=null,I=null,D=null,_=null,w=null,T=null,h=null,A=new ne(0,0,0),V=0,N=!1,k=null,H=null,O=null,q=null,M=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,G=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=G>=1):Z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=G>=2);let ut=null,wt={},Pt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),dt=new Qe().fromArray(Pt),At=new Qe().fromArray(Kt);function qt(U,lt,vt,Mt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(U,Nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<vt;ie++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(lt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let bt={};bt[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ft(i.DEPTH_TEST),o.setFunc(Ro),We(!1),On(rf),Ft(i.CULL_FACE),Oe(Os);function Ft(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function ae(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function sn(U,lt){return U===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===lt&&m[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),m[i.DRAW_FRAMEBUFFER]=lt,m[i.READ_FRAMEBUFFER]=lt,!0):m[U]===lt?!1:(i.bindFramebuffer(U,lt),m[U]=lt,!0)}function te(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),m[U]||null}function Ue(U,lt){let vt=v,Mt=!1;if(U){vt=x.get(lt),vt===void 0&&(vt=[],x.set(lt,vt));let Lt=U.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,ie=Lt.length;Nt<ie;Nt++)vt[Nt]=i.COLOR_ATTACHMENT0+Nt;vt.length=Lt.length,Mt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(vt)}function Ht(U){return C!==U?(i.useProgram(U),C=U,!0):!1}let Me={[Bs]:i.FUNC_ADD,[S0]:i.FUNC_SUBTRACT,[w0]:i.FUNC_REVERSE_SUBTRACT};Me[E0]=i.MIN,Me[T0]=i.MAX;let Le={[A0]:i.ZERO,[R0]:i.ONE,[C0]:i.SRC_COLOR,[lf]:i.SRC_ALPHA,[U0]:i.SRC_ALPHA_SATURATE,[D0]:i.DST_COLOR,[P0]:i.DST_ALPHA,[I0]:i.ONE_MINUS_SRC_COLOR,[cf]:i.ONE_MINUS_SRC_ALPHA,[N0]:i.ONE_MINUS_DST_COLOR,[L0]:i.ONE_MINUS_DST_ALPHA,[F0]:i.CONSTANT_COLOR,[O0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,lt,vt,Mt,Lt,Nt,ie,pt,xe,Vt){if(U===Os){p===!0&&(ae(i.BLEND),p=!1);return}if(p===!1&&(Ft(i.BLEND),p=!0),U!==M0){if(U!==y||Vt!==N){if((I!==Bs||w!==Bs)&&(i.blendEquation(i.FUNC_ADD),I=Bs,w=Bs),Vt)switch(U){case zo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",U);break}else switch(U){case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case of:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",U);break}D=null,_=null,T=null,h=null,A.set(0,0,0),V=0,y=U,N=Vt}return}Lt=Lt||lt,Nt=Nt||vt,ie=ie||Mt,(lt!==I||Lt!==w)&&(i.blendEquationSeparate(Me[lt],Me[Lt]),I=lt,w=Lt),(vt!==D||Mt!==_||Nt!==T||ie!==h)&&(i.blendFuncSeparate(Le[vt],Le[Mt],Le[Nt],Le[ie]),D=vt,_=Mt,T=Nt,h=ie),(pt.equals(A)===!1||xe!==V)&&(i.blendColor(pt.r,pt.g,pt.b,xe),A.copy(pt),V=xe),y=U,N=!1}function Fn(U,lt){U.side===Un?ae(i.CULL_FACE):Ft(i.CULL_FACE);let vt=U.side===Nn;lt&&(vt=!vt),We(vt),U.blending===zo&&U.transparent===!1?Oe(Os):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Mt=U.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$n(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(U){k!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),k=U)}function On(U){U!==_0?(Ft(i.CULL_FACE),U!==H&&(U===rf?i.cullFace(i.BACK):U===b0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),H=U}function pn(U){U!==O&&(K&&i.lineWidth(U),O=U)}function $n(U,lt,vt){U?(Ft(i.POLYGON_OFFSET_FILL),(q!==lt||M!==vt)&&(q=lt,M=vt,o.getReversed()&&(lt=-lt,vt=-vt),i.polygonOffset(lt,vt))):ae(i.POLYGON_OFFSET_FILL)}function Zn(U){U?Ft(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function ti(U){U===void 0&&(U=i.TEXTURE0+rt-1),ut!==U&&(i.activeTexture(U),ut=U)}function X(U,lt,vt){vt===void 0&&(ut===null?vt=i.TEXTURE0+rt-1:vt=ut);let Mt=wt[vt];Mt===void 0&&(Mt={type:void 0,texture:void 0},wt[vt]=Mt),(Mt.type!==U||Mt.texture!==lt)&&(ut!==vt&&(i.activeTexture(vt),ut=vt),i.bindTexture(U,lt||bt[U]),Mt.type=U,Mt.texture=lt)}function Rn(){let U=wt[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function L(){try{i.texStorage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function Q(){try{i.texImage2D(...arguments)}catch(U){ce("WebGLState:",U)}}function gt(){try{i.texImage3D(...arguments)}catch(U){ce("WebGLState:",U)}}function mt(U){return g[U]!==void 0?g[U]:i.getParameter(U)}function yt(U,lt){g[U]!==lt&&(i.pixelStorei(U,lt),g[U]=lt)}function Rt(U){dt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),dt.copy(U))}function at(U){At.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function ht(U,lt){let vt=u.get(lt);vt===void 0&&(vt=new WeakMap,u.set(lt,vt));let Mt=vt.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(lt,U.name),i.uniformBlockBinding(lt,Mt,Mt),vt.set(U,Mt))}function Et(U,lt,vt){let Lt=u.get(lt).get(U);c[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),c[Lt]=vt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},g={},ut=null,wt={},m={},c={},x=new WeakMap,v=[],C=null,p=!1,y=null,I=null,D=null,_=null,w=null,T=null,h=null,A=new ne(0,0,0),V=0,N=!1,k=null,H=null,O=null,q=null,M=null,dt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Ft,disable:ae,bindFramebuffer:sn,getBoundFramebuffer:te,drawBuffers:Ue,useProgram:Ht,setBlending:Oe,setMaterial:Fn,setFlipSided:We,setCullFace:On,setLineWidth:pn,setPolygonOffset:$n,setScissorTest:Zn,activeTexture:ti,bindTexture:X,unbindTexture:Rn,compressedTexImage2D:$e,compressedTexImage3D:Be,texImage2D:Q,texImage3D:gt,pixelStorei:yt,getParameter:mt,updateUBOMapping:ht,uniformBlockBinding:Et,texStorage2D:L,texStorage3D:S,texSubImage2D:Tt,texSubImage3D:Ze,compressedTexSubImage2D:ee,compressedTexSubImage3D:le,scissor:Rt,viewport:at,reset:Yt}}function e1(i,t,e,n,r,s,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new fe,f=new WeakMap,g=new Set,m,x=new WeakMap,v=new Set,C=new FinalizationRegistry(L=>v.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,S){return p?new OffscreenCanvas(L,S):Io("canvas")}function I(L,S,Q){let gt=1,mt=le(L);if((mt.width>Q||mt.height>Q)&&(gt=Q/Math.max(mt.width,mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let yt=Math.floor(gt*mt.width),Rt=Math.floor(gt*mt.height);m===void 0&&(m=y(yt,Rt));let at=S?y(yt,Rt):m;return at.width=yt,at.height=Rt,at.getContext("2d").drawImage(L,0,0,yt,Rt),he("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+yt+"x"+Rt+")."),at}else return"data"in L&&he("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function D(L){return L.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,S,Q,gt,mt,yt=!1){if(L!==null){if(i[L]!==void 0)return i[L];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(Q===i.FLOAT&&(at=i.R32F),Q===i.HALF_FLOAT&&(at=i.R16F),Q===i.UNSIGNED_BYTE&&(at=i.R8),Q===i.UNSIGNED_SHORT&&Rt&&(at=Rt.R16_EXT),Q===i.SHORT&&Rt&&(at=Rt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.R8UI),Q===i.UNSIGNED_SHORT&&(at=i.R16UI),Q===i.UNSIGNED_INT&&(at=i.R32UI),Q===i.BYTE&&(at=i.R8I),Q===i.SHORT&&(at=i.R16I),Q===i.INT&&(at=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(at=i.RG32F),Q===i.HALF_FLOAT&&(at=i.RG16F),Q===i.UNSIGNED_BYTE&&(at=i.RG8),Q===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RG16_EXT),Q===i.SHORT&&Rt&&(at=Rt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RG8UI),Q===i.UNSIGNED_SHORT&&(at=i.RG16UI),Q===i.UNSIGNED_INT&&(at=i.RG32UI),Q===i.BYTE&&(at=i.RG8I),Q===i.SHORT&&(at=i.RG16I),Q===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Q===i.UNSIGNED_INT&&(at=i.RGB32UI),Q===i.BYTE&&(at=i.RGB8I),Q===i.SHORT&&(at=i.RGB16I),Q===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Q===i.UNSIGNED_INT&&(at=i.RGBA32UI),Q===i.BYTE&&(at=i.RGBA8I),Q===i.SHORT&&(at=i.RGBA16I),Q===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(Q===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RGB16_EXT),Q===i.SHORT&&Rt&&(at=Rt.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let ht=yt?Fa:Te.getTransfer(mt);Q===i.FLOAT&&(at=i.RGBA32F),Q===i.HALF_FLOAT&&(at=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(at=ht===He?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Rt&&(at=Rt.RGBA16_EXT),Q===i.SHORT&&Rt&&(at=Rt.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function h(L,S){let Q;return L?S===null||S===Qi||S===ks?Q=i.DEPTH24_STENCIL8:S===vi?Q=i.DEPTH32F_STENCIL8:S===Ho&&(Q=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===ks?Q=i.DEPTH_COMPONENT24:S===vi?Q=i.DEPTH_COMPONENT32F:S===Ho&&(Q=i.DEPTH_COMPONENT16),Q}function A(L,S){return D(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function V(L){let S=new WeakRef(L);n.get(L).__ref=S,v.add(S),C.register(L,S,S)}function N(L){let S=n.get(L).__ref;S!==void 0&&(v.delete(S),C.unregister(S))}function k(L){O(L.target)}function H(L){q(L.target)}function O(L){L.removeEventListener("dispose",k),N(L),rt(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&g.delete(L)}function q(L){L.removeEventListener("dispose",H),N(L),G(L)}function M(){for(let L of v){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):O(S))}v.clear(),g.clear()}function rt(L){let S=n.get(L);if(S.__webglInit===void 0)return;let Q=L.source,gt=x.get(Q);if(gt){let mt=gt[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&K(L),Object.keys(gt).length===0&&x.delete(Q)}n.remove(L)}function K(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let Q=L.source,gt=x.get(Q);delete gt[S.__cacheKey],o.memory.textures--}function G(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&O(Q),L.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(S.__webglFramebuffer[mt]))for(let yt=0;yt<S.__webglFramebuffer[mt].length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[mt][yt]);else i.deleteFramebuffer(S.__webglFramebuffer[mt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[mt])}else{if(Array.isArray(S.__webglFramebuffer))for(let mt=0;mt<S.__webglFramebuffer.length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[mt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let mt=0;mt<S.__webglColorRenderbuffer.length;mt++)S.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[mt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let gt=L.textures;for(let mt=0,yt=gt.length;mt<yt;mt++){let Rt=n.get(gt[mt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(gt[mt])}n.remove(L)}let Z=0;function ut(){Z=0}function wt(){return Z}function Pt(L){Z=L}function Kt(){let L=Z;return L>=r.maxTextures&&he("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,L}function dt(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function At(L,S){let Q=n.get(L);if(L.isVideoTexture&&Ze(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let gt=L.image;if(gt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(Q,L,S);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function qt(L,S){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Oe(Q,L,S);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function bt(L,S){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Oe(Q,L,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function Ft(L,S){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Fn(Q,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}let ae={[jn]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},sn={[cn]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[xf]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[W0]:i.LINEAR_MIPMAP_NEAREST,[Yr]:i.LINEAR_MIPMAP_LINEAR},te={[q0]:i.NEVER,[Tf]:i.ALWAYS,[Y0]:i.LESS,[wf]:i.LEQUAL,[$0]:i.EQUAL,[Ef]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function Ue(L,S){let Q=S.magFilter,gt=S.minFilter;if(S.type===vi&&S.format!==gr&&S.format!==wr&&t.has("OES_texture_float_linear")===!1&&((Q!==cn||gt!==cn&&gt!==xu)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=cn,gt=gt!==cn&&gt!==Dn&&S.mipmaps.length>0?xu:cn),i.texParameteri(L,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ae[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,sn[Q]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,sn[gt]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==xf&&S.minFilter!==Yr||S.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ht(L,S){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",k),V(S));let gt=S.source,mt=x.get(gt);mt===void 0&&(mt={},x.set(gt,mt));let yt=dt(S);if(yt!==L.__cacheKey){mt[yt]===void 0&&(mt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),mt[yt].usedTimes++;let Rt=mt[L.__cacheKey];Rt!==void 0&&(mt[L.__cacheKey].usedTimes--,Rt.usedTimes===0&&K(S)),L.__cacheKey=yt,L.__webglTexture=mt[yt].texture}return Q}function Me(L,S,Q){return Math.floor(Math.floor(L/Q)/S)}function Le(L,S,Q,gt){let yt=L.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Q,gt,S.data);else{yt.sort((Yt,U)=>Yt.start-U.start);let Rt=0;for(let Yt=1;Yt<yt.length;Yt++){let U=yt[Rt],lt=yt[Yt],vt=U.start+U.count,Mt=Me(lt.start,S.width,4),Lt=Me(U.start,S.width,4);lt.start<=vt+1&&Mt===Lt&&Me(lt.start+lt.count-1,S.width,4)===Mt?U.count=Math.max(U.count,lt.start+lt.count-U.start):(++Rt,yt[Rt]=lt)}yt.length=Rt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Yt=0,U=yt.length;Yt<U;Yt++){let lt=yt[Yt],vt=Math.floor(lt.start/4),Mt=Math.ceil(lt.count/4),Lt=vt%S.width,Nt=Math.floor(vt/S.width),ie=Mt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,ie,pt,Q,gt,S.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Oe(L,S,Q){let gt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=i.TEXTURE_3D);let mt=Ht(L,S),yt=S.source;e.bindTexture(gt,L.__webglTexture,i.TEXTURE0+Q);let Rt=n.get(yt);if(yt.version!==Rt.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pt=Te.getPrimaries(Te.workingColorSpace),xe=S.colorSpace===er?null:Te.getPrimaries(S.colorSpace),Vt=S.colorSpace===er||pt===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ht=I(S.image,!1,r.maxTextureSize);ht=ee(S,ht);let Et=s.convert(S.format,S.colorSpace),Yt=s.convert(S.type),U=T(S.internalFormat,Et,Yt,S.normalized,S.colorSpace,S.isVideoTexture);Ue(gt,S);let lt,vt=S.mipmaps,Mt=S.isVideoTexture!==!0,Lt=Rt.__version===void 0||mt===!0,Nt=yt.dataReady,ie=A(S,ht);if(S.isDepthTexture)U=h(S.format===wr,S.type),Lt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,U,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,Et,Yt,null));else if(S.isDataTexture)if(vt.length>0){Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,vt[0].width,vt[0].height);for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Et,Yt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,Et,Yt,lt.data);S.generateMipmaps=!1}else Mt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,ht.width,ht.height),Nt&&Le(S,ht,Et,Yt)):e.texImage2D(i.TEXTURE_2D,0,U,ht.width,ht.height,0,Et,Yt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,vt[0].width,vt[0].height,ht.depth);for(let pt=0,xe=vt.length;pt<xe;pt++)if(lt=vt[pt],S.format!==tr)if(Et!==null)if(Mt){if(Nt)if(S.layerUpdates.size>0){let Vt=Df(lt.width,lt.height,S.format,S.type);for(let Ct of S.layerUpdates){let ye=lt.data.subarray(Ct*Vt/lt.data.BYTES_PER_ELEMENT,(Ct+1)*Vt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ct,lt.width,lt.height,1,Et,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ht.depth,Et,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,U,lt.width,lt.height,ht.depth,0,lt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,lt.width,lt.height,ht.depth,Et,Yt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,U,lt.width,lt.height,ht.depth,0,Et,Yt,lt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ie,U,vt[0].width,vt[0].height);for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],S.format!==tr?Et!==null?Mt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Et,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,lt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,lt.width,lt.height,Et,Yt,lt.data):e.texImage2D(i.TEXTURE_2D,pt,U,lt.width,lt.height,0,Et,Yt,lt.data)}else if(S.isDataArrayTexture)if(Mt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,U,ht.width,ht.height,ht.depth),Nt)if(S.layerUpdates.size>0){let pt=Df(ht.width,ht.height,S.format,S.type);for(let xe of S.layerUpdates){let Vt=ht.data.subarray(xe*pt/ht.data.BYTES_PER_ELEMENT,(xe+1)*pt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ht.width,ht.height,1,Et,Yt,Vt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Yt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ht.width,ht.height,ht.depth,0,Et,Yt,ht.data);else if(S.isData3DTexture)Mt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ie,U,ht.width,ht.height,ht.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Yt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,U,ht.width,ht.height,ht.depth,0,Et,Yt,ht.data);else if(S.isFramebufferTexture){if(Lt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,U,ht.width,ht.height);else{let pt=ht.width,xe=ht.height;for(let Vt=0;Vt<ie;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,U,pt,xe,0,Et,Yt,null),pt>>=1,xe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==pt){pt.appendChild(ht),g.add(S),pt.onpaint=ye=>{let Ve=ye.changedElements;for(let mn of g)Ve.includes(mn.image)&&(mn.needsUpdate=!0)},pt.requestPaint();return}let xe;try{xe=pt.getElementImageDefaultSize(ht)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;pt.requestPaint();return}let Vt=Math.ceil(xe.width),Ct=Math.ceil(xe.height);if(Vt===0||Ct===0)return;(Lt||L.__width!==Vt||L.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Vt,L.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:Vt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Mt&&Lt){let pt=le(vt[0]);e.texStorage2D(i.TEXTURE_2D,ie,U,pt.width,pt.height)}for(let pt=0,xe=vt.length;pt<xe;pt++)lt=vt[pt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et,Yt,lt):e.texImage2D(i.TEXTURE_2D,pt,U,Et,Yt,lt);S.generateMipmaps=!1}else if(Mt){if(Lt){let pt=le(ht);e.texStorage2D(i.TEXTURE_2D,ie,U,pt.width,pt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Yt,ht)}else e.texImage2D(i.TEXTURE_2D,0,U,Et,Yt,ht);D(S)&&S.mipmapsAutoUpdate===!0&&_(gt),Rt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Fn(L,S,Q){if(S.image.length!==6)return;let gt=Ht(L,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);let yt=n.get(mt);if(mt.version!==yt.__version||gt===!0){e.activeTexture(i.TEXTURE0+Q);let Rt=Te.getPrimaries(Te.workingColorSpace),at=S.colorSpace===er?null:Te.getPrimaries(S.colorSpace),ht=S.colorSpace===er||Rt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,Yt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Ct=0;Ct<6;Ct++)!Et&&!Yt?U[Ct]=I(S.image[Ct],!0,r.maxCubemapSize):U[Ct]=Yt?S.image[Ct].image:S.image[Ct],U[Ct]=ee(S,U[Ct]);let lt=U[0],vt=s.convert(S.format,S.colorSpace),Mt=s.convert(S.type),Lt=T(S.internalFormat,vt,Mt,S.normalized,S.colorSpace),Nt=S.isVideoTexture!==!0,ie=yt.__version===void 0||gt===!0,pt=mt.dataReady,xe=A(S,lt);Ue(i.TEXTURE_CUBE_MAP,S);let Vt;if(S.isDepthTexture){if(Lt=h(S.format===wr,S.type),ie)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,lt.width,lt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,lt.width,lt.height,0,vt,Mt,null)}else if(Et){Nt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,lt.width,lt.height);for(let Ct=0;Ct<6;Ct++){Vt=U[Ct].mipmaps;for(let ye=0;ye<Vt.length;ye++){let Ve=Vt[ye];S.format!==tr?vt!==null?Nt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,Ve.width,Ve.height,vt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,Ve.width,Ve.height,0,Ve.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,0,0,Ve.width,Ve.height,vt,Mt,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye,Lt,Ve.width,Ve.height,0,vt,Mt,Ve.data)}}}else{if(Vt=S.mipmaps,Nt&&ie){Vt.length>0&&xe++;let Ct=le(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,Lt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Yt){Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,U[Ct].width,U[Ct].height,vt,Mt,U[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,U[Ct].width,U[Ct].height,0,vt,Mt,U[Ct].data);for(let ye=0;ye<Vt.length;ye++){let mn=Vt[ye].image[Ct].image;Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,mn.width,mn.height,vt,Mt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,mn.width,mn.height,0,vt,Mt,mn.data)}}else{Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,vt,Mt,U[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Lt,vt,Mt,U[Ct]);for(let ye=0;ye<Vt.length;ye++){let Ve=Vt[ye];Nt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,0,0,vt,Mt,Ve.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ye+1,Lt,vt,Mt,Ve.image[Ct])}}}D(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),yt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function We(L,S,Q,gt,mt,yt){let Rt=s.convert(Q.format,Q.colorSpace),at=s.convert(Q.type),ht=T(Q.internalFormat,Rt,at,Q.normalized,Q.colorSpace),Et=n.get(S),Yt=n.get(Q);if(Yt.__renderTarget=S,!Et.__hasExternalTextures){let U=Math.max(1,S.width>>yt),lt=Math.max(1,S.height>>yt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,yt,ht,U,lt,S.depth,0,Rt,at,null):e.texImage2D(mt,yt,ht,U,lt,0,Rt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,mt,Yt.__webglTexture,0,Be(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,mt,Yt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function On(L,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let gt=S.depthTexture,mt=gt&&gt.isDepthTexture?gt.type:null,yt=h(S.stencilBuffer,mt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(S),yt,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(S),yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,L)}else{let gt=S.textures;for(let mt=0;mt<gt.length;mt++){let yt=gt[mt],Rt=s.convert(yt.format,yt.colorSpace),at=s.convert(yt.type),ht=T(yt.internalFormat,Rt,at,yt.normalized,yt.colorSpace);Tt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(S),ht,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pn(L,S,Q){let gt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(S.depthTexture);mt.__renderTarget=S;let yt=gt?S.depthTexture.image[0]:S.depthTexture.image;(!mt.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),gt?Ft(S.depthTexture,0):At(S.depthTexture,0);let Rt=mt.__webglTexture,at=Be(S),ht=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Et=S.depthTexture.format===wr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===gr)Tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ht,Rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ht,Rt,0);else if(S.depthTexture.format===wr)Tt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,ht,Rt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Et,ht,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $n(L){let S=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let gt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",mt)};gt.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=gt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(Q)for(let gt=0;gt<6;gt++)pn(S.__webglFramebuffer[gt],L,gt);else L.texture.mipmaps.length>0?pn(S.__webglFramebuffer[0],L,0):pn(S.__webglFramebuffer,L,0);else if(Q){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=i.createRenderbuffer(),On(S.__webglDepthbuffer[gt],L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,yt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),On(S.__webglDepthbuffer,L,!1);else{let mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(L,S,Q){let gt=n.get(L);S!==void 0&&We(gt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&$n(L)}function ti(L){let S=L.texture,Q=n.get(L),gt=n.get(S);L.addEventListener("dispose",H),V(L);let mt=L.textures,yt=L.isWebGLCubeRenderTarget===!0,Rt=mt.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=S.version,o.memory.textures++),yt){Q.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){Q.__webglFramebuffer[at]=[];for(let ht=0;ht<S.mipmaps.length;ht++)Q.__webglFramebuffer[at][ht]=i.createFramebuffer()}else Q.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)Q.__webglFramebuffer[at]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let at=0,ht=mt.length;at<ht;at++){let Et=n.get(mt[at]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Tt(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let at=0;at<mt.length;at++){let ht=mt[at];Q.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let Et=s.convert(ht.format,ht.colorSpace),Yt=s.convert(ht.type),U=T(ht.internalFormat,Et,Yt,ht.normalized,ht.colorSpace,L.isXRRenderTarget===!0),lt=Be(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,U,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Q.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),On(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)We(Q.__webglFramebuffer[at][ht],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else We(Q.__webglFramebuffer[at],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);D(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let at=0,ht=mt.length;at<ht;at++){let Et=mt[at],Yt=n.get(Et),U=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Yt.__webglTexture),Ue(U,Et),We(Q.__webglFramebuffer,L,Et,i.COLOR_ATTACHMENT0+at,U,0),D(Et)&&_(U)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,gt.__webglTexture),Ue(at,S),S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)We(Q.__webglFramebuffer[ht],L,S,i.COLOR_ATTACHMENT0,at,ht);else We(Q.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,at,0);D(S)?_(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&$n(L)}function X(L){let S=L.textures;for(let Q=0,gt=S.length;Q<gt;Q++){let mt=S[Q];if(D(mt)&&mt.mipmapsAutoUpdate===!0){let yt=w(L),Rt=n.get(mt).__webglTexture;e.bindTexture(yt,Rt),_(yt),e.unbindTexture()}}}let Rn=[];function $e(L){if(L.samples>0){if(Tt(L)===!1){let S=L.textures,Q=L.width,gt=L.height,mt=i.COLOR_BUFFER_BIT,yt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(L),at=S.length>1;if(at)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Yt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,Q,gt,0,0,Q,gt,mt,i.NEAREST),c===!0&&(Rn.length=0,Rn.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Rn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let Yt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Be(L){return Math.min(r.maxSamples,L.samples)}function Tt(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ze(L){let S=o.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function ee(L,S){let Q=L.colorSpace,gt=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Ua&&Q!==er&&(Te.getTransfer(Q)===He?(gt!==tr||mt!==li)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Q)),S}function le(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Kt,this.resetTextureUnits=ut,this.getTextureUnits=wt,this.setTextureUnits=Pt,this.setTexture2D=At,this.setTexture2DArray=qt,this.setTexture3D=bt,this.setTextureCube=Ft,this.rebindTextures=Zn,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=$n,this.setupFrameBufferTexture=We,this.useMultisampledRTT=Tt,this.dispose=M}function n1(i,t){function e(n,r=er){let s,o=Te.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===vu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===vf)return i.SHORT;if(n===Ho)return i.UNSIGNED_SHORT;if(n===yu)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===tr)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===bu)return i.RED;if(n===Mu)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===Su)return i.RG_INTEGER;if(n===wu)return i.RGBA_INTEGER;if(n===hl||n===dl||n===fl||n===pl)if(o===He)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eu||n===Tu||n===Au||n===Ru)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===ml||n===Nu)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cu||n===Iu)return o===He?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lu)return s.COMPRESSED_R11_EAC;if(n===Du)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ml)return s.COMPRESSED_RG11_EAC;if(n===Nu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uu||n===Fu||n===Ou||n===Bu||n===ku||n===zu||n===Hu||n===Wu||n===Vu||n===Gu||n===Xu||n===qu||n===Yu||n===$u)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ou)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ku)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yu)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$u)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zu||n===Ju||n===Ku)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Zu)return o===He?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ku)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qu||n===ju||n===gl||n===th)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ju)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function o1(i,t){function e(p,y){p.matrixAutoUpdate===!0&&p.updateMatrix(),y.value.copy(p.matrix)}function n(p,y){y.color.getRGB(p.fogColor.value,If(i)),y.isFog?(p.fogNear.value=y.near,p.fogFar.value=y.far):y.isFogExp2&&(p.fogDensity.value=y.density)}function r(p,y,I,D,_){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(p,y):y.isMeshLambertMaterial?(s(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(p,y),g(p,y)):y.isMeshPhongMaterial?(s(p,y),f(p,y),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(p,y),m(p,y),y.isMeshPhysicalMaterial&&x(p,y,_)):y.isMeshMatcapMaterial?(s(p,y),v(p,y)):y.isMeshDepthMaterial?s(p,y):y.isMeshDistanceMaterial?(s(p,y),C(p,y)):y.isMeshNormalMaterial?s(p,y):y.isLineBasicMaterial?(o(p,y),y.isLineDashedMaterial&&l(p,y)):y.isPointsMaterial?c(p,y,I,D):y.isSpriteMaterial?u(p,y):y.isShadowMaterial?(p.color.value.copy(y.color),p.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(p,y){p.opacity.value=y.opacity,y.color&&p.diffuse.value.copy(y.color),y.emissive&&p.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(p.map.value=y.map,e(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.bumpMap&&(p.bumpMap.value=y.bumpMap,e(y.bumpMap,p.bumpMapTransform),p.bumpScale.value=y.bumpScale,y.side===Nn&&(p.bumpScale.value*=-1)),y.normalMap&&(p.normalMap.value=y.normalMap,e(y.normalMap,p.normalMapTransform),p.normalScale.value.copy(y.normalScale),y.side===Nn&&p.normalScale.value.negate()),y.displacementMap&&(p.displacementMap.value=y.displacementMap,e(y.displacementMap,p.displacementMapTransform),p.displacementScale.value=y.displacementScale,p.displacementBias.value=y.displacementBias),y.emissiveMap&&(p.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,p.emissiveMapTransform)),y.specularMap&&(p.specularMap.value=y.specularMap,e(y.specularMap,p.specularMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest);let I=t.get(y),D=I.envMap,_=I.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(_)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Hx),p.reflectivity.value=y.reflectivity,p.ior.value=y.ior,p.refractionRatio.value=y.refractionRatio),y.lightMap&&(p.lightMap.value=y.lightMap,p.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,p.lightMapTransform)),y.aoMap&&(p.aoMap.value=y.aoMap,p.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,p.aoMapTransform))}function o(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,y.map&&(p.map.value=y.map,e(y.map,p.mapTransform))}function l(p,y){p.dashSize.value=y.dashSize,p.totalSize.value=y.dashSize+y.gapSize,p.scale.value=y.scale}function c(p,y,I,D){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.size.value=y.size*I,p.scale.value=D*.5,y.map&&(p.map.value=y.map,e(y.map,p.uvTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function u(p,y){p.diffuse.value.copy(y.color),p.opacity.value=y.opacity,p.rotation.value=y.rotation,y.map&&(p.map.value=y.map,e(y.map,p.mapTransform)),y.alphaMap&&(p.alphaMap.value=y.alphaMap,e(y.alphaMap,p.alphaMapTransform)),y.alphaTest>0&&(p.alphaTest.value=y.alphaTest)}function f(p,y){p.specular.value.copy(y.specular),p.shininess.value=Math.max(y.shininess,1e-4)}function g(p,y){y.gradientMap&&(p.gradientMap.value=y.gradientMap)}function m(p,y){p.metalness.value=y.metalness,y.metalnessMap&&(p.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,p.metalnessMapTransform)),p.roughness.value=y.roughness,y.roughnessMap&&(p.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,p.roughnessMapTransform)),y.envMap&&(p.envMapIntensity.value=y.envMapIntensity)}function x(p,y,I){p.ior.value=y.ior,y.diffuseRoughness>0&&(p.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),y.sheen>0&&(p.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),p.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(p.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,p.sheenColorMapTransform)),y.sheenRoughnessMap&&(p.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,p.sheenRoughnessMapTransform))),y.clearcoat>0&&(p.clearcoat.value=y.clearcoat,p.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(p.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,p.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(p.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Nn&&p.clearcoatNormalScale.value.negate())),y.dispersion>0&&(p.dispersion.value=y.dispersion),y.retroreflectivity>0&&(p.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(p.iridescence.value=y.iridescence,p.iridescenceIOR.value=y.iridescenceIOR,p.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(p.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,p.iridescenceMapTransform)),y.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),y.transmission>0&&(p.transmission.value=y.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(p.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,p.transmissionMapTransform)),p.thickness.value=y.thickness,y.thicknessMap&&(p.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=y.attenuationDistance,p.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(p.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(p.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=y.specularIntensity,p.specularColor.value.copy(y.specularColor),y.specularColorMap&&(p.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,p.specularColorMapTransform)),y.specularIntensityMap&&(p.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,y){y.matcap&&(p.matcap.value=y.matcap)}function C(p,y){let I=t.get(y).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function a1(i,t,e,n){let r={},s={};function o(I,D){let _=D.program;n.uniformBlockBinding(I,_,r[I.id])}function l(I,D){let _=r[I.id];_===void 0&&(v(I),_=c(I),r[I.id]=_,I.addEventListener("dispose",p));let w=D.program;n.updateUBOMapping(I,w);let T=t.render.frame;s[I.id]!==T&&(u(I),s[I.id]=T)}function c(I){let D=i.createBuffer(),_=I.__size,w=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function u(I){let D=r[I.id],_=I.uniforms,w=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let T=0,h=_.length;T<h;T++){let A=_[T];if(Array.isArray(A))for(let V=0,N=A.length;V<N;V++)f(A[V],T,V,w);else f(A,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(I,D,_,w){if(m(I,D,_,w)===!0){let T=I.__offset,h=I.value;if(Array.isArray(h)){let A=0;for(let V=0;V<h.length;V++){let N=h[V],k=C(N,!0);g(N,I.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(h,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,I.__data)}}function g(I,D,_){typeof I=="number"||typeof I=="boolean"?D[_]=I:I.isMatrix3?(D[_]=I.elements[0],D[_+1]=I.elements[1],D[_+2]=I.elements[2],D[_+3]=0,D[_+4]=I.elements[3],D[_+5]=I.elements[4],D[_+6]=I.elements[5],D[_+7]=0,D[_+8]=I.elements[6],D[_+9]=I.elements[7],D[_+10]=I.elements[8],D[_+11]=0):ArrayBuffer.isView(I)?D.set(I.subarray(0,D.length-_),_):I.toArray(D,_)}function m(I,D,_,w){let T=I.value,h=D+"_"+_;if(Array.isArray(T)){w[h]===void 0&&(w[h]=[]);let A=w[h],V=!1;for(let N=0;N<T.length;N++)x(T[N],A,N)===!0&&(V=!0);return V}return x(T,w,h)}function x(I,D,_){if(D[_]===void 0)return typeof I=="number"||typeof I=="boolean"?D[_]=I:ArrayBuffer.isView(I)?D[_]=I.slice():D[_]=I.clone(),!0;{let w=D[_];if(typeof I=="number"||typeof I=="boolean"){if(w!==I)return D[_]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(w.equals(I)===!1)return w.copy(I),!0}}return!1}function v(I){let D=I.uniforms,_=0,w=16;for(let h=0,A=D.length;h<A;h++){let V=Array.isArray(D[h])?D[h]:[D[h]];for(let N=0,k=V.length;N<k;N++){let H=V[N],O=Array.isArray(H.value)?H.value:[H.value],q=Array.isArray(D[h])||Array.isArray(H.value),M=_;for(let K=0,G=O.length;K<G;K++){let Z=O[K],ut=C(Z,q),wt=_%w,Pt=wt%ut.boundary,Kt=wt+Pt;_+=Pt,Kt!==0&&w-Kt<ut.storage&&(_+=w-Kt),K===0&&(M=_),_+=ut.storage}let rt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new rt((_-M)/Float32Array.BYTES_PER_ELEMENT),H.__offset=M}}let T=_%w;return T>0&&(_+=w-T),I.__size=_,I.__cache={},this}function C(I,D){let _={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(_.boundary=4,_.storage=4):I.isVector2?(_.boundary=8,_.storage=8):I.isVector3||I.isColor?(_.boundary=16,_.storage=12):I.isVector4?(_.boundary=16,_.storage=16):I.isMatrix3?(_.boundary=16,_.storage=48):I.isMatrix4?(_.boundary=16,_.storage=64):I.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(_.boundary=16,_.storage=I.byteLength):he("WebGLRenderer: Unsupported uniform value type.",I),D===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(I){let D=I.target;D.removeEventListener("dispose",p),i.deleteBuffer(r[D.id]),delete r[D.id],delete s[D.id]}function y(){for(let I in r)i.deleteBuffer(r[I]);r={},s={}}return{bind:o,update:l,dispose:y}}function c1(){return Er===null&&(Er=new Wa(l1,16,16,ps,ji),Er.name="DFG_LUT",Er.minFilter=Dn,Er.magFilter=Dn,Er.wrapS=Ln,Er.wrapT=Ln,Er.generateMipmaps=!1,Er.needsUpdate=!0),Er}var S_,w_,E_,T_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,k_,z_,H_,W_,V_,G_,X_,q_,Y_,$_,Z_,J_,K_,Q_,j_,tb,eb,nb,ib,rb,sb,ob,ab,lb,cb,ub,hb,db,fb,pb,mb,gb,xb,yb,vb,_b,bb,Mb,Sb,wb,Eb,Tb,Ab,Rb,Cb,Ib,Pb,Lb,Db,Nb,Ub,Fb,Ob,Bb,kb,zb,Hb,Wb,Vb,Gb,Xb,qb,Yb,$b,Zb,Jb,Kb,Qb,jb,tM,eM,nM,iM,rM,sM,oM,aM,lM,cM,uM,hM,dM,fM,pM,mM,gM,xM,yM,vM,_M,bM,MM,SM,wM,EM,TM,AM,RM,CM,IM,PM,LM,DM,NM,UM,FM,OM,BM,kM,zM,HM,WM,VM,GM,XM,qM,YM,$M,ZM,JM,KM,QM,jM,tS,eS,_e,bl,rh,nS,dx,iS,Wf,zt,Tr,nh,sS,Lx,fx,hS,dS,Dx,Nx,fS,pS,mS,Vo,TS,Ux,Fx,Ox,Bx,kx,zx,px,mx,gx,xx,yx,Vf,Gf,Xf,zf,Wo,mw,gw,bx,_w,ih,Tw,Rw,Iw,Lw,Nw,Ow,Yf,$f,Xw,Zw,Jw,Kw,Qw,Ix,vl,Hf,i1,r1,Zf,Jf,s1,Hx,l1,Er,oh,ch=dr(()=>{kf();kf();S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w_=`#ifdef USE_ALPHAHASH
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
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P_=`#ifdef USE_BATCHING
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
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F_=`#ifdef USE_IRIDESCENCE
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
#endif`,O_=`#ifdef USE_BUMPMAP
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q_=`#define PI 3.141592653589793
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
} // validated`,Y_=`vec3 transformedNormal = objectNormal;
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
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",j_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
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
#endif`,sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ob=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ab=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cb=`#ifdef USE_GRADIENTMAP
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
}`,ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pb=`#ifdef USE_ANISOTROPY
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
#endif`,mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vb=`PhysicalMaterial material;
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
#endif`,_b=`uniform sampler2D dfgLUT;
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
}`,bb=`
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
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ab=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lb=`#if defined( USE_POINTS_UV )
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
#endif`,Db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ob=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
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
#endif`,kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vb=`#ifndef FLAT_SHADED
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
#endif`,Xb=`#ifdef USE_NORMALMAP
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
#endif`,qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$b=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aM=`float getShadowMask() {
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
}`,lM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,dM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform float backgroundBlurriness;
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
}`,AM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`#include <common>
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
}`,CM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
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
}`,UM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,OM=`uniform vec3 diffuse;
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
}`,BM=`#define LAMBERT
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
}`,kM=`#define LAMBERT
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
}`,zM=`#define MATCAP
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
}`,HM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,VM=`#define NORMAL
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
}`,XM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,YM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,ZM=`#define TOON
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
}`,JM=`uniform float size;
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
}`,KM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,tS=`uniform float rotation;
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
}`,eS=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:S_,alphahash_pars_fragment:w_,alphamap_fragment:E_,alphamap_pars_fragment:T_,alphatest_fragment:A_,alphatest_pars_fragment:R_,aomap_fragment:C_,aomap_pars_fragment:I_,batching_pars_vertex:P_,batching_vertex:L_,begin_vertex:D_,beginnormal_vertex:N_,bsdfs:U_,iridescence_fragment:F_,bumpmap_pars_fragment:O_,clipping_planes_fragment:B_,clipping_planes_pars_fragment:k_,clipping_planes_pars_vertex:z_,clipping_planes_vertex:H_,color_fragment:W_,color_pars_fragment:V_,color_pars_vertex:G_,color_vertex:X_,common:q_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:$_,displacementmap_vertex:Z_,emissivemap_fragment:J_,emissivemap_pars_fragment:K_,colorspace_fragment:Q_,colorspace_pars_fragment:j_,envmap_fragment:tb,envmap_common_pars_fragment:eb,envmap_pars_fragment:nb,envmap_pars_vertex:ib,envmap_physical_pars_fragment:pb,envmap_vertex:rb,fog_vertex:sb,fog_pars_vertex:ob,fog_fragment:ab,fog_pars_fragment:lb,gradientmap_pars_fragment:cb,lightmap_pars_fragment:ub,lights_lambert_fragment:hb,lights_lambert_pars_fragment:db,lights_pars_begin:fb,lights_toon_fragment:mb,lights_toon_pars_fragment:gb,lights_phong_fragment:xb,lights_phong_pars_fragment:yb,lights_physical_fragment:vb,lights_physical_pars_fragment:_b,lights_fragment_begin:bb,lights_fragment_maps:Mb,lights_fragment_end:Sb,lightprobes_pars_fragment:wb,logdepthbuf_fragment:Eb,logdepthbuf_pars_fragment:Tb,logdepthbuf_pars_vertex:Ab,logdepthbuf_vertex:Rb,map_fragment:Cb,map_pars_fragment:Ib,map_particle_fragment:Pb,map_particle_pars_fragment:Lb,metalnessmap_fragment:Db,metalnessmap_pars_fragment:Nb,morphinstance_vertex:Ub,morphcolor_vertex:Fb,morphnormal_vertex:Ob,morphtarget_pars_vertex:Bb,morphtarget_vertex:kb,normal_fragment_begin:zb,normal_fragment_maps:Hb,normal_pars_fragment:Wb,normal_pars_vertex:Vb,normal_vertex:Gb,normalmap_pars_fragment:Xb,clearcoat_normal_fragment_begin:qb,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:$b,iridescence_pars_fragment:Zb,opaque_fragment:Jb,packing:Kb,premultiplied_alpha_fragment:Qb,project_vertex:jb,dithering_fragment:tM,dithering_pars_fragment:eM,roughnessmap_fragment:nM,roughnessmap_pars_fragment:iM,shadowmap_pars_fragment:rM,shadowmap_pars_vertex:sM,shadowmap_vertex:oM,shadowmask_pars_fragment:aM,skinbase_vertex:lM,skinning_pars_vertex:cM,skinning_vertex:uM,skinnormal_vertex:hM,specularmap_fragment:dM,specularmap_pars_fragment:fM,tonemapping_fragment:pM,tonemapping_pars_fragment:mM,transmission_fragment:gM,transmission_pars_fragment:xM,uv_pars_fragment:yM,uv_pars_vertex:vM,uv_vertex:_M,worldpos_vertex:bM,background_vert:MM,background_frag:SM,backgroundCube_vert:wM,backgroundCube_frag:EM,cube_vert:TM,cube_frag:AM,depth_vert:RM,depth_frag:CM,distance_vert:IM,distance_frag:PM,equirect_vert:LM,equirect_frag:DM,linedashed_vert:NM,linedashed_frag:UM,meshbasic_vert:FM,meshbasic_frag:OM,meshlambert_vert:BM,meshlambert_frag:kM,meshmatcap_vert:zM,meshmatcap_frag:HM,meshnormal_vert:WM,meshnormal_frag:VM,meshphong_vert:GM,meshphong_frag:XM,meshphysical_vert:qM,meshphysical_frag:YM,meshtoon_vert:$M,meshtoon_frag:ZM,points_vert:JM,points_frag:KM,shadow_vert:QM,shadow_frag:jM,sprite_vert:tS,sprite_frag:eS},bl=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Xa(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cs(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:Os});s.uniforms.tEquirect.value=e;let o=new un(r,s),l=e.minFilter;return e.minFilter===Yr&&(e.minFilter=Dn),new Bo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},rh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bo(1,10,null),this._boxMesh=new un(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qr||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ux(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ux(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};nS=256,dx=256,iS=512,Wf=class{constructor(t){this._cubeMapGenerator=new rh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(eh(6/s),16),nS),l=Math.min(2*o,dx),c=2/l,u=2/o,f=Math.max(Math.sqrt(Math.max(s*s-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=sh(o,!1,!1),n.texture.minFilter=Dn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=rS());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/l),m.sourceSize.value=l,m.radius.value=o>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===qr||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(eh(r),dx),iS);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};zt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Tr={basic:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Yn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Yn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Yn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ne(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Yn([zt.points,zt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Yn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Yn([zt.common,zt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Yn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Yn([zt.sprite,zt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Yn([zt.common,zt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Yn([zt.lights,zt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Tr.physical={uniforms:Yn([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};nh={r:0,b:0,g:0},sS=new Ye,Lx=new pe;Lx.set(-1,0,0,0,1,0,0,0,1);fx=256,hS=3,dS=20,Dx=256,Nx=16,fS=3,pS=new it,mS=new ne,Vo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:l=pS}=s,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,m=c.autoClearColor,x=c.autoClearDepth,v=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(mS));let p=new Bo(n,r,f);return p.position.copy(l),p.update(c,t),c.autoClear=g,c.autoClearColor=m,c.autoClearDepth=x,c.autoClearStencil=v,t.background=C,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fx,eh(t))}_fromTexture(t,e){t.mapping===qr||t.mapping===fs?this._setSize(t.image.length===0?fx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sh(t,!1,!1),n=Math.log2(t)-hS;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gS(),this._integrationMaterial=xS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Nx);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-fS)s.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Dx*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yS());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};TS={[uf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[df]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[mf]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};Ux=new Xn,Fx=new Gr(1,1),Ox=new qa(1),Bx=new Oa,kx=new Kc,zx=new Xa,px=[],mx=[],gx=new Float32Array(16),xx=new Float32Array(9),yx=new Float32Array(4);Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=YS(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fw(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(t,e[l.id],n)}}},zf=/(\w+)(\])?(\[|\.)?/g;Wo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);pw(l,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let l=e[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};mw=37297,gw=0;bx=new pe;_w={[uf]:"Linear",[hf]:"Reinhard",[df]:"Cineon",[ll]:"ACESFilmic",[pf]:"AgX",[mf]:"Neutral",[ff]:"Custom"};ih=new it;Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;Rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Iw={[al]:"SHADOWMAP_TYPE_PCF",[ko]:"SHADOWMAP_TYPE_VSM"};Lw={[fs]:"ENVMAP_MODE_REFRACTION"};Nw={[gu]:"ENVMAP_BLENDING_MULTIPLY",[z0]:"ENVMAP_BLENDING_MIX",[H0]:"ENVMAP_BLENDING_ADD"};Ow=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $f(t),e.set(t,n)),n}},$f=class{constructor(t){this.id=Ow++,this.code=t,this.usedTimes=0}};Xw=0;Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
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
}`,Kw=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Qw=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Ix=new Ye,vl=new it,Hf=new it;i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r1=`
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

}`,Zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ui({vertexShader:i1,fragmentShader:r1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new Qa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends xr{constructor(t,e){super();let n=this,r=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,g=null,m=null,x=null,v=null,C=typeof XRWebGLBinding<"u",p=new Zf,y={},I=e.getContextAttributes(),D=null,_=null,w=[],T=[],h=new fe,A=null,V=null,N=new Gn;N.viewport=new Qe;let k=new Gn;k.viewport=new Qe;let H=[N,k],O=new fu,q=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let At=w[dt];return At===void 0&&(At=new Do,w[dt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(dt){let At=w[dt];return At===void 0&&(At=new Do,w[dt]=At),At.getGripSpace()},this.getHand=function(dt){let At=w[dt];return At===void 0&&(At=new Do,w[dt]=At),At.getHandSpace()};function rt(dt){let At=T.indexOf(dt.inputSource);if(At===-1)return;let qt=w[At];qt!==void 0&&(qt.update(dt.inputSource,dt.frame,u||o),qt.dispatchEvent({type:dt.type,data:dt.inputSource}))}function K(){r.removeEventListener("select",rt),r.removeEventListener("selectstart",rt),r.removeEventListener("selectend",rt),r.removeEventListener("squeeze",rt),r.removeEventListener("squeezestart",rt),r.removeEventListener("squeezeend",rt),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",G);for(let dt=0;dt<w.length;dt++){let At=T[dt];At!==null&&(T[dt]=null,w[dt].disconnect(At))}q=null,M=null,p.reset();for(let dt in y)delete y[dt];if(t.setRenderTarget(D),x=null,m=null,g=null,r=null,_=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(h.width,h.height,!1),V!==null){let dt=V.camera;dt.fov=V.fov,dt.zoom=V.zoom,dt.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){s=dt,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){l=dt,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(dt){u=dt},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(dt){if(r=dt,r!==null){if(D=t.getRenderTarget(),r.addEventListener("select",rt),r.addEventListener("selectstart",rt),r.addEventListener("selectend",rt),r.addEventListener("squeeze",rt),r.addEventListener("squeezestart",rt),r.addEventListener("squeezeend",rt),r.addEventListener("end",K),r.addEventListener("inputsourceschange",G),I.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(h),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,bt=null,Ft=null;I.depth&&(Ft=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=I.stencil?wr:gr,bt=I.stencil?ks:Qi);let ae={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};g=this.getBinding(),m=g.createProjectionLayer(ae),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new xi(m.textureWidth,m.textureHeight,{format:tr,type:li,depthTexture:new Gr(m.textureWidth,m.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let qt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,e,qt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),_=new xi(x.framebufferWidth,x.framebufferHeight,{format:tr,type:li,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await r.requestReferenceSpace(l),Kt.setContext(r),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(dt){for(let At=0;At<dt.removed.length;At++){let qt=dt.removed[At],bt=T.indexOf(qt);bt>=0&&(T[bt]=null,w[bt].disconnect(qt))}for(let At=0;At<dt.added.length;At++){let qt=dt.added[At],bt=T.indexOf(qt);if(bt===-1){for(let ae=0;ae<w.length;ae++)if(ae>=T.length){T.push(qt),bt=ae;break}else if(T[ae]===null){T[ae]=qt,bt=ae;break}if(bt===-1)break}let Ft=w[bt];Ft&&Ft.connect(qt)}}function Z(dt,At){At===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(At.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(r===null)return;let At=dt.near,qt=dt.far;p.texture!==null&&(p.depthNear>0&&(At=p.depthNear),p.depthFar>0&&(qt=p.depthFar)),O.near=k.near=N.near=At,O.far=k.far=N.far=qt,(q!==O.near||M!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),q=O.near,M=O.far),O.layers.mask=dt.layers.mask|6,N.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let bt=dt.parent,Ft=O.cameras;Z(O,bt);for(let ae=0;ae<Ft.length;ae++)Z(Ft[ae],bt);O.projectionMatrix.copy(N.projectionMatrix),O.projectionMatrixInverse.copy(N.projectionMatrixInverse),V===null&&dt.isPerspectiveCamera&&(V={camera:dt,fov:dt.fov,zoom:dt.zoom}),ut(dt,O,bt)};function ut(dt,At,qt){qt===null?dt.matrix.copy(At.matrixWorld):(dt.matrix.copy(qt.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(At.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(At.projectionMatrix),dt.projectionMatrixInverse.copy(At.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=$c*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(m===null&&x===null))return c},this.setFoveation=function(dt){c=dt,m!==null&&(m.fixedFoveation=dt),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=dt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(dt){return y[dt]};let wt=null;function Pt(dt,At){if(f=At.getViewerPose(u||o),v=At,f!==null){let qt=f.views;x!==null&&(t.setRenderTargetFramebuffer(_,x.framebuffer),t.setRenderTarget(_));let bt=!1;qt.length!==O.cameras.length&&(O.cameras.length=0,bt=!0);for(let te=0;te<qt.length;te++){let Ue=qt[te],Ht=null;if(x!==null)Ht=x.getViewport(Ue);else{let Le=g.getViewSubImage(m,Ue);Ht=Le.viewport,te===0&&(t.setRenderTargetTextures(_,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(_))}let Me=H[te];Me===void 0&&(Me=new Gn,Me.layers.enable(te),Me.viewport=new Qe,H[te]=Me),Me.matrix.fromArray(Ue.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ue.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),te===0&&(O.matrix.copy(Me.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),bt===!0&&O.cameras.push(Me)}let Ft=r.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&C){g=n.getBinding();let te=g.getDepthInformation(qt[0]);te&&te.isValid&&te.texture&&p.init(te,r.renderState)}if(Ft&&Ft.includes("camera-access")&&C){t.state.unbindTexture(),g=n.getBinding();for(let te=0;te<qt.length;te++){let Ue=qt[te].camera;if(Ue){let Ht=y[Ue];Ht||(Ht=new Ya,y[Ue]=Ht);let Me=g.getCameraImage(Ue);Ht.sourceTexture=Me}}}}for(let qt=0;qt<w.length;qt++){let bt=T[qt],Ft=w[qt];bt!==null&&Ft!==void 0&&Ft.update(bt,At,u||o)}wt&&wt(dt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),v=null}let Kt=new Px;Kt.setAnimationLoop(Pt),this.setAnimationLoop=function(dt){wt=dt},this.dispose=function(){}}},s1=new Ye,Hx=new pe;Hx.set(-1,0,0,0,1,0,0,0,1);l1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Er=null;oh=class{constructor(t={}){let{canvas:e=Q0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:x=li}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let C=x,p=new Set([wu,Su,Mu]),y=new Set([li,Qi,Ho,ks,vu,_u]),I=new Uint32Array(4),D=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,h=[],A=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,H=null,O=null,q=null,M=null;this._outputColorSpace=fn;let rt=0,K=0,G=null,Z=-1,ut=null,wt=new Qe,Pt=new Qe,Kt=null,dt=new ne(0),At=0,qt=e.width,bt=e.height,Ft=1,ae=null,sn=null,te=new Qe(0,0,qt,bt),Ue=new Qe(0,0,qt,bt),Ht=!1,Me=new ls,Le=new jc,Oe=!1,Fn=!1,We=new Ye,On=new it,pn=new Qe,$n={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zn=!1;function ti(){return G===null?Ft:1}let X=n;function Rn(E,W){return e.getContext(E,W)}let $e,Be,Tt,Ze,ee,le,L,S,Q,gt,mt,yt,Rt,at,ht,Et,Yt,U,lt,vt,Mt,Lt,Nt;try{let E={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),X===null){let W="webgl2";if(X=Rn(W,E),X===null)throw Rn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ce("WebGLRenderer: "+E.message),E}function ie(){$e=new _S(X),$e.init(),Mt=new n1(X,$e),Be=new cS(X,$e,t,Mt),Tt=new t1(X,$e),Be.reversedDepthBuffer&&m&&Tt.buffers.depth.setReversed(!0),O=X.createFramebuffer(),q=X.createFramebuffer(),M=X.createFramebuffer(),Ze=new SS(X),ee=new zw,le=new e1(X,$e,Tt,ee,Be,Mt,Ze),L=new vS(N),S=new M_(X),Lt=new aS(X,S),Q=new bS(X,S,Ze,Lt),gt=new ES(X,Q,S,Lt,Ze),U=new wS(X,Be,le),ht=new uS(ee),mt=new kw(N,L,$e,Be,Lt,ht),yt=new o1(N,ee),Rt=new Ww,at=new $w($e),Yt=new oS(N,L,Tt,gt,v,c),Et=new jw(N,gt,Be),Nt=new a1(X,Ze,Be,Tt),lt=new lS(X,$e,Ze),vt=new MS(X,$e,Ze),Ze.programs=mt.programs,N.capabilities=Be,N.extensions=$e,N.properties=ee,N.renderLists=Rt,N.shadowMap=Et,N.state=Tt,N.info=Ze}C!==li&&(V=new AS(C,e.width,e.height,l,r,s));let pt=new Jf(N,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let E=$e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=$e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(E){E===void 0||E===Ft||(Ft=E,this.setSize(qt,bt,!1))},this.getSize=function(E){return E.set(qt,bt)},this.setSize=function(E,W,nt=!0){if(pt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=E,bt=W,e.width=Math.floor(E*Ft),e.height=Math.floor(W*Ft),nt===!0&&(e.style.width=E+"px",e.style.height=W+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(qt*Ft,bt*Ft).floor()},this.setDrawingBufferSize=function(E,W,nt){qt=E,bt=W,Ft=nt,e.width=Math.floor(E*nt),e.height=Math.floor(W*nt),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(C===li){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(wt)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,W,nt,j){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,W,nt,j),Tt.viewport(wt.copy(te).multiplyScalar(ti()).round())},this.getScissor=function(E){return E.copy(Ue)},this.setScissor=function(E,W,nt,j){E.isVector4?Ue.set(E.x,E.y,E.z,E.w):Ue.set(E,W,nt,j),Tt.scissor(Pt.copy(Ue).multiplyScalar(ti()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(E){Tt.setScissorTest(Ht=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){sn=E},this.getClearColor=function(E){return E.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,nt=!0){let j=0;if(E){let tt=!1;if(G!==null){let _t=G.texture.format;tt=p.has(_t)}if(tt){let _t=G.texture.type,Gt=y.has(_t),St=Yt.getClearColor(),Ot=Yt.getClearAlpha(),Qt=St.r,se=St.g,me=St.b;Gt?(I[0]=Qt,I[1]=se,I[2]=me,I[3]=Ot,X.clearBufferuiv(X.COLOR,0,I)):(D[0]=Qt,D[1]=se,D[2]=me,D[3]=Ot,X.clearBufferiv(X.COLOR,0,D))}else j|=X.COLOR_BUFFER_BIT}W&&(j|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(j|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&X.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),V!==null&&V.dispose(),Yt.dispose(),Rt.dispose(),at.dispose(),le.dispose(),ee.dispose(),L.dispose(),gt.dispose(),Q.dispose(),Lt.dispose(),Nt.dispose(),mt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Oi),pt.removeEventListener("sessionend",Ws),nr.stop()};function xe(E){E.preventDefault(),Rf("WebGLRenderer: Context Lost."),k=!0}function Vt(){Rf("WebGLRenderer: Context Restored."),k=!1;let E=Ze.autoReset,W=Et.enabled,nt=Et.autoUpdate,j=Et.needsUpdate,tt=Et.type;ie(),Ze.autoReset=E,Et.enabled=W,Et.autoUpdate=nt,Et.needsUpdate=j,Et.type=tt}function Ct(E){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let W=E.target;W.removeEventListener("dispose",ye),Ve(W)}function Ve(E){mn(E),ee.remove(E)}function mn(E){let W=ee.get(E).programs;W!==void 0&&(W.forEach(function(nt){mt.releaseProgram(nt)}),(E.isShaderMaterial||E.isNodeMaterial)&&mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,nt,j,tt,_t){W===null&&(W=$n);let Gt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,St=Xs(E,W,nt,j,tt);Tt.setMaterial(j,Gt);let Ot=nt.index,Qt=1;if(j.wireframe===!0){if(Ot=Q.getWireframeAttribute(nt),Ot===void 0)return;Qt=2}let se=nt.drawRange,me=nt.attributes.position,Zt=se.start*Qt,be=(se.start+se.count)*Qt;_t!==null&&(Zt=Math.max(Zt,_t.start*Qt),be=Math.min(be,(_t.start+_t.count)*Qt)),Ot!==null?(Zt=Math.max(Zt,0),be=Math.min(be,Ot.count)):me!=null&&(Zt=Math.max(Zt,0),be=Math.min(be,me.count));let Je=be-Zt;if(Je<0||Je===1/0)return;Lt.setup(tt,j,St,nt,Ot);let ge,ke=lt;if(Ot!==null&&(ge=S.get(Ot),ke=vt,ke.setIndex(ge)),tt.isMesh)j.wireframe===!0?(Tt.setLineWidth(j.wireframeLinewidth*ti()),ke.setMode(X.LINES)):ke.setMode(X.TRIANGLES);else if(tt.isLine){let hn=j.linewidth;hn===void 0&&(hn=1),Tt.setLineWidth(hn*ti()),tt.isLineSegments?ke.setMode(X.LINES):tt.isLineLoop?ke.setMode(X.LINE_LOOP):ke.setMode(X.LINE_STRIP)}else tt.isPoints?ke.setMode(X.POINTS):tt.isSprite&&ke.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if($e.get("WEBGL_multi_draw"))ke.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let hn=tt._multiDrawStarts,kt=tt._multiDrawCounts,wn=tt._multiDrawCount,Ie=Ot?S.get(Ot).bytesPerElement:1,ii=ee.get(j).currentProgram.getUniforms();for(let Ge=0;Ge<wn;Ge++)ii.setValue(X,"_gl_DrawID",Ge),ke.render(hn[Ge]/Ie,kt[Ge])}else if(tt.isInstancedMesh)ke.renderInstances(Zt,Je,tt.count);else if(nt.isInstancedBufferGeometry){let hn=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,kt=Math.min(nt.instanceCount,hn);ke.renderInstances(Zt,Je,kt)}else ke.render(Zt,Je)};function _i(E,W,nt,j){H!==null&&E.isNodeMaterial&&H.setObject(j,E),Oe===!0&&ht.setState(E,nt,!1),E.transparent===!0&&E.side===Un&&E.forceSinglePass===!1?(E.side=Nn,E.needsUpdate=!0,dn(E,W,j),E.side=Mr,E.needsUpdate=!0,dn(E,W,j),E.side=Un):dn(E,W,j)}this.compile=function(E,W,nt=null){nt===null&&(nt=E),H!==null&&H.renderStart(E,W,nt),T=at.get(nt),T.init(W),A.push(T),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),E!==nt&&E.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Fn=this.localClippingEnabled,Oe=ht.init(this.clippingPlanes,Fn),Oe===!0&&ht.setGlobalState(this.clippingPlanes,W),H!==null&&Et.render(T.state.shadowsArray,nt,W);let j=new Set;return E.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let _t=tt.material;if(_t)if(Array.isArray(_t))for(let Gt=0;Gt<_t.length;Gt++){let St=_t[Gt];_i(St,nt,W,tt),j.add(St)}else _i(_t,nt,W,tt),j.add(_t)}),T=A.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(E,W,nt=null){let j=this.compile(E,W,nt);return new Promise(tt=>{function _t(){if(j.forEach(function(Gt){let Ot=ee.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Gt)}),j.size===0){tt(E);return}setTimeout(_t,10)}$e.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Fi=null;function Ar(E){Fi&&Fi(E)}function Oi(){nr.stop()}function Ws(){nr.start()}let nr=new Px;nr.setAnimationLoop(Ar),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(E){Fi=E,pt.setAnimationLoop(E),E===null?nr.stop():nr.start()},pt.addEventListener("sessionstart",Oi),pt.addEventListener("sessionend",Ws),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(E,W);let nt=pt.enabled===!0&&pt.isPresenting===!0,j=V!==null&&(G===null||nt)&&V.begin(N,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(W),W=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(N,E,W,G),T=at.get(E,A.length),T.init(W),T.state.textureUnits=le.getTextureUnits(),A.push(T),We.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Le.setFromArrayCamera(W):Me.setFromProjectionMatrix(We,Li,W.reversedDepth),Fn=this.localClippingEnabled,Oe=ht.init(this.clippingPlanes,Fn),w=Rt.get(E,h.length),w.init(),h.push(w),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Gt=N.xr.getDepthSensingMesh();Gt!==null&&ms(Gt,W,-1/0,N.sortObjects)}ms(E,W,0,N.sortObjects),w.finish(),H!==null&&H.updateLights(T.state.lightsArray),N.sortObjects===!0&&w.sort(ae,sn),Zn=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Zn&&Yt.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&ht.beginShadows();let tt=T.state.shadowsArray;if(Et.render(tt,E,W),Oe===!0&&ht.endShadows(),(j&&V.hasRenderPass())===!1){let Gt=w.opaque,St=w.transmissive;if(T.setupLights(),W.isArrayCamera){let Ot=W.cameras;if(St.length>0)for(let Qt=0,se=Ot.length;Qt<se;Qt++){let me=Ot[Qt];Vs(Gt,St,E,me)}Zn&&Yt.render(E);for(let Qt=0,se=Ot.length;Qt<se;Qt++){let me=Ot[Qt];gs(w,E,me,me.viewport)}}else St.length>0&&Vs(Gt,St,E,W),Zn&&Yt.render(E),gs(w,E,W)}G!==null&&K===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),j&&V.end(N),E.isScene===!0&&E.onAfterRender(N,E,W),Lt.resetDefaultState(),Z=-1,ut=null,A.pop(),A.length>0?(T=A[A.length-1],le.setTextureUnits(T.state.textureUnits),Oe===!0&&ht.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,h.pop(),h.length>0?w=h[h.length-1]:w=null,H!==null&&H.renderEnd()};function ms(E,W,nt,j){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)nt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Gt=W.isArrayCamera?Le:Me;if(!E.frustumCulled||E.intersectsFrustum(Gt)){j&&pn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(We);let St=gt.update(E),Ot=E.material;Ot.visible&&w.push(E,St,Ot,nt,pn.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=W.isArrayCamera?Le:Me;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let St=gt.update(E),Ot=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pn.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),pn.copy(St.boundingSphere.center)),pn.applyMatrix4(E.matrixWorld).applyMatrix4(We)),Array.isArray(Ot)){let Qt=St.groups;for(let se=0,me=Qt.length;se<me;se++){let Zt=Qt[se],be=Ot[Zt.materialIndex];be&&be.visible&&w.push(E,St,be,nt,pn.z,Zt,W)}}else Ot.visible&&w.push(E,St,Ot,nt,pn.z,null,W)}}}let _t=E.children;for(let Gt=0,St=_t.length;Gt<St;Gt++)ms(_t[Gt],W,nt,j)}function gs(E,W,nt,j){let{opaque:tt,transmissive:_t,transparent:Gt}=E;T.setupLightsView(nt),Oe===!0&&ht.setGlobalState(N.clippingPlanes,nt),j&&Tt.viewport(wt.copy(j)),tt.length>0&&nn(tt,W,nt),_t.length>0&&nn(_t,W,nt),Gt.length>0&&nn(Gt,W,nt),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Vs(E,W,nt,j){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Zt=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new xi(1,1,{generateMipmaps:!0,type:Zt?ji:li,minFilter:Yr,samples:Math.max(4,Be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let _t=T.state.transmissionRenderTarget[j.id],Gt=j.viewport||wt;_t.setSize(Gt.z*N.transmissionResolutionScale,Gt.w*N.transmissionResolutionScale);let St=N.getRenderTarget(),Ot=N.getActiveCubeFace(),Qt=N.getActiveMipmapLevel();N.setRenderTarget(_t),N.getClearColor(dt),At=N.getClearAlpha(),At<1&&N.setClearColor(16777215,.5),N.clear(),Zn&&Yt.render(nt);let se=N.toneMapping;N.toneMapping=Sr;let me=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),Oe===!0&&ht.setGlobalState(N.clippingPlanes,j),nn(E,nt,j),le.updateMultisampleRenderTarget(_t),le.updateRenderTargetMipmap(_t),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let be=0,Je=W.length;be<Je;be++){let ge=W[be],{object:ke,geometry:hn,material:kt,group:wn}=ge;if(kt.side===Un&&ke.layers.test(j.layers)){let Ie=kt.side;kt.side=Nn,kt.needsUpdate=!0,Zo(ke,nt,j,hn,kt,wn),kt.side=Ie,kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(le.updateMultisampleRenderTarget(_t),le.updateRenderTargetMipmap(_t))}N.setRenderTarget(St,Ot,Qt),N.setClearColor(dt,At),me!==void 0&&(j.viewport=me),N.toneMapping=se}function nn(E,W,nt){let j=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,_t=E.length;tt<_t;tt++){let Gt=E[tt],{object:St,geometry:Ot,group:Qt}=Gt,se=Gt.material;se.allowOverride===!0&&j!==null&&(se=j),St.layers.test(nt.layers)&&Zo(St,W,nt,Ot,se,Qt)}}function Zo(E,W,nt,j,tt,_t){H!==null&&tt.isNodeMaterial&&H.setObject(E,tt),E.onBeforeRender(N,W,nt,j,tt,_t),E.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),tt.onBeforeRender(N,W,nt,j,E,_t),tt.transparent===!0&&tt.side===Un&&tt.forceSinglePass===!1?(tt.side=Nn,tt.needsUpdate=!0,N.renderBufferDirect(nt,W,j,tt,E,_t),tt.side=Mr,tt.needsUpdate=!0,N.renderBufferDirect(nt,W,j,tt,E,_t),tt.side=Un):N.renderBufferDirect(nt,W,j,tt,E,_t),E.onAfterRender(N,W,nt,j,tt,_t)}function wl(E){let W=0;for(let nt of E)nt.texture!==null&&W++;return W}function dn(E,W,nt){W.isScene!==!0&&(W=$n);let j=ee.get(E),tt=T.state.lights,_t=T.state.shadowsArray,Gt=tt.state.version,St=mt.getParameters(E,tt.state,_t,W,nt,T.state.lightProbeGridArray),Ot=mt.getProgramCacheKey(St),Qt=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let se=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=L.get(E.envMap||j.environment,se),j.envMapRotation=j.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Qt===void 0&&(E.addEventListener("dispose",ye),Qt=new Map,j.programs=Qt,j.programVariants=new Map);let me=Qt.get(Ot);if(me!==void 0){if(j.currentProgram===me&&j.lightsStateVersion===Gt)return Gs(E,St),me}else St.uniforms=mt.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,nt,St),E.onBeforeCompile(St,N),me=mt.acquireProgram(St,Ot),Qt.set(Ot,me),j.uniforms=St.uniforms;let Zt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=ht.uniform),Gs(E,St),j.needsLights=ir(E),j.lightsStateVersion=Gt,j.needsLights&&(Zt.ambientLightColor.value=tt.state.ambient,Zt.sunLights.value=tt.state.sun,Zt.sunLightShadows.value=tt.state.sunShadow,Zt.directionalLights.value=tt.state.directional,Zt.directionalLightShadows.value=tt.state.directionalShadow,Zt.spotLights.value=tt.state.spot,Zt.spotLightShadows.value=tt.state.spotShadow,Zt.rectAreaLights.value=tt.state.rectArea,Zt.ltc_1.value=tt.state.rectAreaLTC1,Zt.ltc_2.value=tt.state.rectAreaLTC2,Zt.pointLights.value=tt.state.point,Zt.pointLightShadows.value=tt.state.pointShadow,Zt.hemisphereLights.value=tt.state.hemi,Zt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Zt.sunShadowCascade.value=tt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=tt.state.spotLightMatrix,Zt.spotLightMap.value=tt.state.spotLightMap,Zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),j.numLightProbeGrids=wl(T.state.lightProbeGridArray),j.currentProgram=me,j.uniformsList=null,me}function ei(E,W,nt,j,tt){let _t=ee.get(E),Gt=_t.currentProgram.id+","+j+","+tt,St=_t.programVariants.get(Gt);return St===void 0?(St=dn(E,W,nt),_t.programVariants.set(Gt,St)):(_t.currentProgram=St,_t.uniformsList=null,_t.outputColorSpace=j,_t.toneMapping=tt),St}function ni(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Wo.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Gs(E,W){let nt=ee.get(E);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function Xs(E,W,nt,j,tt){W.isScene!==!0&&(W=$n),le.resetTextureUnits();let _t=W.fog,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,St=G===null?N.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Te.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Qt=L.get(j.envMap||Gt,Ot),se=j.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,me=!!nt.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Zt=!!nt.morphAttributes.position,be=!!nt.morphAttributes.normal,Je=!!nt.morphAttributes.color,ge=Sr;j.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ge=N.toneMapping);let ke=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,hn=ke!==void 0?ke.length:0,kt=ee.get(j),wn=T.state.lights;if(Oe===!0&&(Fn===!0||E!==ut)){let De=E===ut&&j.id===Z;ht.setState(j,E,De)}let Ie=!1,ii=!1;j.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==wn.state.version||tt.isBatchedMesh&&kt.batching===!1||!tt.isBatchedMesh&&kt.batching===!0||tt.isBatchedMesh&&kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&kt.instancing===!1||!tt.isInstancedMesh&&kt.instancing===!0||tt.isSkinnedMesh&&kt.skinning===!1||!tt.isSkinnedMesh&&kt.skinning===!0||tt.isInstancedMesh&&kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&kt.instancingMorph===!1&&tt.morphTexture!==null||kt.envMap!==Qt||j.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==me||kt.morphTargets!==Zt||kt.morphNormals!==be||kt.morphColors!==Je||kt.morphTargetsCount!==hn||kt.numLightProbeGrids!==wl(T.state.lightProbeGridArray)?Ie=!0:(kt.outputColorSpace!==St||kt.toneMapping!==ge)&&(ii=!0):(Ie=!0,kt.__version=j.version);let Ge=kt.currentProgram;(Ie===!0||ii===!0)&&(Ge=ii===!0?ei(j,W,tt,St,ge):dn(j,W,tt),H&&j.isNodeMaterial&&H.onUpdateProgram(j,Ge,kt));let Rr=!1,Bn=!1,Pe=!1,Se=Ge.getUniforms(),Xe=kt.uniforms;if(Tt.useProgram(Ge.program)&&(Rr=!0,Bn=!0,Pe=!0),j.id!==Z&&(Z=j.id,Bn=!0),Rr||ut!==E){Tt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(X,"projectionMatrix",E.projectionMatrix),Se.setValue(X,"viewMatrix",E.matrixWorldInverse);let on=Se.map.cameraPosition;on!==void 0&&on.setValue(X,On.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&Se.setValue(X,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Se.setValue(X,"isOrthographic",E.isOrthographicCamera===!0),ut!==E&&(ut=E,Bn=!0,Pe=!0)}if(kt.needsLights&&(wn.state.sunShadowMap.length>0&&Se.setValue(X,"sunShadowMap",wn.state.sunShadowMap,le),wn.state.directionalShadowMap.length>0&&Se.setValue(X,"directionalShadowMap",wn.state.directionalShadowMap,le),wn.state.spotShadowMap.length>0&&Se.setValue(X,"spotShadowMap",wn.state.spotShadowMap,le),wn.state.pointShadowMap.length>0&&Se.setValue(X,"pointShadowMap",wn.state.pointShadowMap,le)),tt.isSkinnedMesh){Se.setOptional(X,tt,"bindMatrix"),Se.setOptional(X,tt,"bindMatrixInverse");let De=tt.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Se.setValue(X,"boneTexture",De.boneTexture,le))}tt.isBatchedMesh&&(Se.setOptional(X,tt,"batchingTexture"),Se.setValue(X,"batchingTexture",tt._matricesTexture,le),Se.setOptional(X,tt,"batchingIdTexture"),Se.setValue(X,"batchingIdTexture",tt._indirectTexture,le),Se.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Se.setValue(X,"batchingColorTexture",tt._colorsTexture,le));let Jn=nt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&U.update(tt,nt,Ge),(Bn||kt.receiveShadow!==tt.receiveShadow)&&(kt.receiveShadow=tt.receiveShadow,Se.setValue(X,"receiveShadow",tt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(Xe.envMapIntensity.value=W.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=c1()),Bn){if(Se.setValue(X,"toneMappingExposure",N.toneMappingExposure),kt.needsLights&&xs(Xe,Pe),_t&&j.fog===!0&&yt.refreshFogUniforms(Xe,_t),yt.refreshMaterialUniforms(Xe,j,Ft,bt,T.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let De=_,on=0;for(let bi of T.state.lightProbeGridArray)bi.texture!==null&&(De.textures[on]=bi.texture,De.min[on]=bi.boundingBox.min,De.max[on]=bi.boundingBox.max,De.resolution[on]=bi.resolution,De.intensity[on]=bi.intensity,on++);for(let bi in De)De[bi].length=on;Xe.probesSH.value=De.textures,Xe.probesMin.value=De.min,Xe.probesMax.value=De.max,Xe.probesResolution.value=De.resolution,Xe.probesIntensity.value=De.intensity}Wo.upload(X,ni(kt),Xe,le)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Wo.upload(X,ni(kt),Xe,le),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Se.setValue(X,"center",tt.center),Se.setValue(X,"modelViewMatrix",tt.modelViewMatrix),Se.setValue(X,"normalMatrix",tt.normalMatrix),Se.setValue(X,"modelMatrix",tt.matrixWorld),j.uniformsGroups!==void 0){let De=j.uniformsGroups;for(let on=0,bi=De.length;on<bi;on++){let Cr=De[on];Nt.update(Cr,Ge),Nt.bind(Cr,Ge)}}return Ge}function xs(E,W){E.ambientLightColor.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function ir(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,W,nt){let j=ee.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ee.get(E.texture).__webglTexture=W,ee.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:nt,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let nt=ee.get(E);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,nt=0){G=E,rt=W,K=nt;let j=null,tt=!1,_t=!1;if(E){let St=ee.get(E);if(St.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(X.FRAMEBUFFER,St.__webglFramebuffer),wt.copy(E.viewport),Pt.copy(E.scissor),Kt=E.scissorTest,Tt.viewport(wt),Tt.scissor(Pt),Tt.setScissorTest(Kt),Z=-1;return}else if(St.__webglFramebuffer===void 0)le.setupRenderTarget(E);else if(St.__hasExternalTextures)le.rebindTextures(E,ee.get(E.texture).__webglTexture,ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let se=E.depthTexture;if(St.__boundDepthTexture!==se){if(se!==null&&ee.has(se)&&(E.width!==se.image.width||E.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(_t=!0);let Qt=ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[W])?j=Qt[W][nt]:j=Qt[W],tt=!0):E.samples>0&&le.useMultisampledRTT(E)===!1?j=ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?j=Qt[nt]:j=Qt,wt.copy(E.viewport),Pt.copy(E.scissor),Kt=E.scissorTest}else wt.copy(te).multiplyScalar(Ft).round(),Pt.copy(Ue).multiplyScalar(Ft).round(),Kt=Ht;if(nt!==0&&(j=O),Tt.bindFramebuffer(X.FRAMEBUFFER,j)&&Tt.drawBuffers(E,j),Tt.viewport(wt),Tt.scissor(Pt),Tt.setScissorTest(Kt),tt){let St=ee.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,St.__webglTexture,nt)}else if(_t){let St=W;for(let Ot=0;Ot<E.textures.length;Ot++){let Qt=ee.get(E.textures[Ot]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ot,Qt.__webglTexture,nt,St)}}else if(E!==null&&nt!==0){let St=ee.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,nt)}Z=-1};function rr(E){let W=ee.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=Be.textureFormatReadable(E.format),W.__typeReadable=Be.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,nt,j,tt,_t,Gt,St=0){if(!(E&&E.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let Qt=Tt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);try{let se=E.textures[St],me=se.format,Zt=se.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let be=rr(se);if(be.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-j&&nt>=0&&nt<=E.height-tt&&X.readPixels(W,nt,j,tt,Mt.convert(me),Mt.convert(Zt),_t)}finally{Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(E,W,nt,j,tt,_t,Gt,St=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(W>=0&&W<=E.width-j&&nt>=0&&nt<=E.height-tt){let Qt=Tt.getBoundFramebuffer(X.READ_FRAMEBUFFER);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Ot);let se=E.textures[St],me=se.format,Zt=se.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+St);let be=rr(se);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Je),X.bufferData(X.PIXEL_PACK_BUFFER,_t.byteLength,X.STREAM_READ),X.readPixels(W,nt,j,tt,Mt.convert(me),Mt.convert(Zt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Qt);let ge=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await tx(X,ge,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Je),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,_t),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Je),X.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,nt=0){let j=Math.pow(2,-nt),tt=Math.floor(E.image.width*j),_t=Math.floor(E.image.height*j),Gt=W!==null?W.x:0,St=W!==null?W.y:0;le.setTexture2D(E,0),Tt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,nt,0,0,Gt,St,tt,_t),Tt.unbindTexture()},this.copyTextureToTexture=function(E,W,nt=null,j=null,tt=0,_t=0){let Gt,St,Ot,Qt,se,me,Zt,be,Je,ge=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(nt!==null)Gt=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,se=nt.min.y,me=nt.isBox3?nt.min.z:0;else{let Se=Math.pow(2,-tt);Gt=Math.floor(E.width*Se),St=Math.floor(E.height*Se),E.isDataArrayTexture?Ot=ge.depth:E.isData3DTexture?Ot=Math.floor(ge.depth*Se):Ot=1,Qt=0,se=0,me=0}j!==null?(Zt=j.x,be=j.y,Je=j.z):(Zt=0,be=0,Je=0);let ke=Mt.convert(W.format),hn=Mt.convert(W.type),kt;W.isData3DTexture?(le.setTexture3D(W,0),kt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(le.setTexture2DArray(W,0),kt=X.TEXTURE_2D_ARRAY):(le.setTexture2D(W,0),kt=X.TEXTURE_2D),Tt.activeTexture(X.TEXTURE0),Tt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Tt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Tt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let wn=Tt.getParameter(X.UNPACK_ROW_LENGTH),Ie=Tt.getParameter(X.UNPACK_IMAGE_HEIGHT),ii=Tt.getParameter(X.UNPACK_SKIP_PIXELS),Ge=Tt.getParameter(X.UNPACK_SKIP_ROWS),Rr=Tt.getParameter(X.UNPACK_SKIP_IMAGES);Tt.pixelStorei(X.UNPACK_ROW_LENGTH,ge.width),Tt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ge.height),Tt.pixelStorei(X.UNPACK_SKIP_PIXELS,Qt),Tt.pixelStorei(X.UNPACK_SKIP_ROWS,se),Tt.pixelStorei(X.UNPACK_SKIP_IMAGES,me);let Bn=E.isDataArrayTexture||E.isData3DTexture,Pe=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let Se=ee.get(E),Xe=ee.get(W),Jn=ee.get(Se.__renderTarget),De=ee.get(Xe.__renderTarget);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let on=0;on<Ot;on++)Bn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(E).__webglTexture,tt,me+on),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ee.get(W).__webglTexture,_t,Je+on)),X.blitFramebuffer(Qt,se,Qt+Gt,se+St,Zt,be,Zt+Gt,be+St,X.DEPTH_BUFFER_BIT,X.NEAREST);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||E.isRenderTargetTexture||ee.has(E)){let Se=ee.get(E),Xe=ee.get(W);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,q),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,M);for(let Jn=0;Jn<Ot;Jn++)Bn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.__webglTexture,tt,me+Jn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Se.__webglTexture,tt),Pe?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.__webglTexture,_t,Je+Jn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Xe.__webglTexture,_t),tt!==0?X.blitFramebuffer(Qt,se,Qt+Gt,se+St,Zt,be,Zt+Gt,be+St,X.COLOR_BUFFER_BIT,X.NEAREST):Pe?X.copyTexSubImage3D(kt,_t,Zt,be,Je+Jn,Qt,se,Gt,St):X.copyTexSubImage2D(kt,_t,Zt,be,Qt,se,Gt,St);Tt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Pe?E.isDataTexture||E.isData3DTexture?X.texSubImage3D(kt,_t,Zt,be,Je,Gt,St,Ot,ke,hn,ge.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(kt,_t,Zt,be,Je,ge.width,ge.height,Ot,ke,ge.data):X.texSubImage3D(kt,_t,Zt,be,Je,Gt,St,Ot,ke,hn,ge):E.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,_t,Zt,be,Gt,St,ke,hn,ge.data):E.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,_t,Zt,be,ge.width,ge.height,ke,ge.data):X.texSubImage2D(X.TEXTURE_2D,_t,Zt,be,Gt,St,ke,hn,ge);Tt.pixelStorei(X.UNPACK_ROW_LENGTH,wn),Tt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ie),Tt.pixelStorei(X.UNPACK_SKIP_PIXELS,ii),Tt.pixelStorei(X.UNPACK_SKIP_ROWS,Ge),Tt.pixelStorei(X.UNPACK_SKIP_IMAGES,Rr),_t===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(kt),Tt.unbindTexture()},this.initRenderTarget=function(E){ee.get(E).__webglFramebuffer===void 0&&le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?le.setTextureCube(E,0):E.isData3DTexture?le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?le.setTexture2DArray(E,0):le.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){rt=0,K=0,G=null,Tt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}});function qo(i){return new tl({color:0,emissive:16777215,emissiveIntensity:i})}var uh,Vx=dr(()=>{ch();uh=class extends Ns{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new cs;t.deleteAttribute("uv");let e=new Xr({side:Nn}),n=new Xr,r=new Fs(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new un(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ga(t,n,6),l=new qn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),o.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),o.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),o.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),o.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),o.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),o.setMatrixAt(5,l.matrix),this.add(o);let c=new un(t,qo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let u=new un(t,qo(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let f=new un(t,qo(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let g=new un(t,qo(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new un(t,qo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let x=new un(t,qo(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Gx(i){let t=[],e=[],n=new Set,r=i.floor||[],s=(c,u)=>{if(r.length<3)return!0;let f=!1;for(let g=0,m=r.length-1;g<r.length;m=g++){let x=r[g],v=r[m];x[1]>u!=v[1]>u&&c<(v[0]-x[0])*(u-x[1])/(v[1]-x[1]||1e-9)+x[0]&&(f=!f)}return f},o=(c,u,f)=>{t.push(c/1e3,u/1e3,.003),e.push(f)};for(let c of i.objs)if(!(!c.unitId&&!c.shadow||c.dress||c.ceiling))for(let u of c.faces){if(!u.p||u.p.length<2||u.hitOnly||u.ao||u.shadow||u.flat||u.glow||!u.n||Math.abs(u.n[2])>.3)continue;let f=/^rgba\([^)]*,\s*([\d.]+)\s*\)/.exec(String(u.c));if(f&&Number(f[1])<.5)continue;let g=u.p.filter(H=>H[2]<=8&&H[2]>=-8);if(g.length<2)continue;let m=g[0],x=g[1],v=0;for(let H=0;H<g.length;H++)for(let O=H+1;O<g.length;O++){let q=Math.hypot(g[H][0]-g[O][0],g[H][1]-g[O][1]);q>v&&(v=q,m=g[H],x=g[O])}if(v<8)continue;let C=Math.hypot(u.n[0],u.n[1])||1,p=u.n[0]/C,y=u.n[1]/C,I=Math.round(m[0])+","+Math.round(m[1]),D=Math.round(x[0])+","+Math.round(x[1]),_=I<D?I+"|"+D:D+"|"+I;if(n.has(_))continue;n.add(_);let w=(m[0]+x[0])/2,T=(m[1]+x[1])/2,h=v<120?45:110;if(i.closed){for(;h>8&&(!s(w+p*h,T+y*h)||!s(m[0]+p*h,m[1]+y*h)||!s(x[0]+p*h,x[1]+y*h));)h*=.5;if(h<=8)continue}let A=[0,.25,.55,1],V=(x[0]-m[0])/v,N=(x[1]-m[1])/v,k=(H,O)=>{let q=H?x:m,M=Math.min(18,v*.12)*O*(H?1:-1),rt=q[0]+p*h*O+V*M,K=q[1]+y*h*O+N*M;return i.closed&&!s(rt,K)?[q[0],q[1]]:[rt,K]};for(let H=0;H<A.length-1;H++){let O=A[H],q=A[H+1],M=k(0,O),rt=k(1,O),K=k(0,q),G=k(1,q),Z=.25*Math.pow(1-O,2),ut=.25*Math.pow(1-q,2);o(M[0],M[1],Z),o(rt[0],rt[1],Z),o(G[0],G[1],ut),o(M[0],M[1],Z),o(G[0],G[1],ut),o(K[0],K[1],ut)}}if(!t.length)return null;let l=new Ni;return l.setAttribute("position",new _n(t,3)),l.setAttribute("contactAlpha",new _n(e,1)),l}var Xx=dr(()=>{ch()});function $x(i){return typeof i=="string"?i:i&&typeof i.v=="string"?i.v:""}function Kf(i){let t=$x(i);if(!t)return null;let n=(t.startsWith("tex:")?t.slice(4):t).split(":")[0].toLowerCase();return hh[n]?n:/^(oakpale|oakwhite|ash|pine|laminate|oaklight|paleoak)/.test(n)?"oaklight":/^(oakmid|oakdark|oakrustic|hboak|chevron|wood)/.test(n)?"oakwarm":/^(walnut|hbwalnut|darkwood)/.test(n)?"walnut":/^(marble|calacatta)/.test(n)?"marble":/^terrazzo/.test(n)?"terrazzo":null}function u1(i){if(typeof i!="string"||!i)return{hex:"#cccccc",alpha:1};let t=i.trim();if(t.startsWith("#"))return t.length===4?{hex:"#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3],alpha:1}:{hex:t.slice(0,7),alpha:1};if(t.startsWith("metal:")){let n=t.slice(6).toLowerCase();return n.includes("brass")||n.includes("gold")?{hex:"#c8a962",alpha:1}:n.includes("copper")||n.includes("bronze")?{hex:"#b87a52",alpha:1}:n.includes("black")?{hex:"#282a2d",alpha:1}:n.includes("nickel")||n.includes("pewter")?{hex:"#a9a6a0",alpha:1}:{hex:"#c8cdd2",alpha:1}}let e=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i);if(e){let n=Math.max(0,Math.min(255,Math.round(+e[1]))),r=Math.max(0,Math.min(255,Math.round(+e[2]))),s=Math.max(0,Math.min(255,Math.round(+e[3]))),o=e[4]!==void 0?Math.max(0,Math.min(1,+e[4])):1,l=c=>c.toString(16).padStart(2,"0");return{hex:"#"+l(n)+l(r)+l(s),alpha:o}}return{hex:"#cccccc",alpha:1}}function h1(i){let e=(io(i)?.color||"#cccccc").slice(0,7);if(e.length<7)return 128;let n=parseInt(e.slice(1,3),16),r=parseInt(e.slice(3,5),16),s=parseInt(e.slice(5,7),16);return .299*n+.587*r+.114*s}function qx(i){return[i.vertexColors?"VC":i.color,i.alpha<.99?i.alpha.toFixed(2):"1",i.texKey,i.metal?"M":"",i.gloss>0?i.gloss.toFixed(1):"",i.flatCoat?"F":"",i.emissive?"E":"",i.doubleSide?"D":"",i.decal?"P":"",i.wallPlaster?"W":"",i.mirror?"R":"",i.frontSatin?"S":"",i.quartz?"Q":"",i.darkStone?"K":"",i.view?"V":"",i.softGlow?"G":"",i.aoShadow?"A":"",i.floorMat?"FL":"",i.floorLight?"LL":"",i.shadeKind||""].join("|")}function d1(i,t){let e=i.ao,n=e?{hex:"#1b140d",alpha:Math.min(.44,Math.max(.08,e.a*1.65))}:u1(i.c),s=(n.hex.toLowerCase()==="#9db3c0"||n.hex.toLowerCase()==="#c3d2d9")&&i.tag?.part==="front"?{hex:n.hex,alpha:.38}:n,o=$x(i.tex),l=!1,c=!1;if(!o&&i.tag?.part==="worktop"&&typeof s.hex=="string"&&s.hex.startsWith("#")&&s.hex.length>=7){let D=parseInt(s.hex.slice(1,3),16),_=parseInt(s.hex.slice(3,5),16),w=parseInt(s.hex.slice(5,7),16),T=.299*D+.587*_+.114*w;D>_+18&&_>w+8&&T>90&&T<210?o="oak":T>150?l=!0:c=!0}let u=!!i.metal||typeof i.c=="string"&&i.c.startsWith("metal:"),f=!!e,g=!f&&i.tag?.part==="softglow",m=!!i.glow&&(n.hex.toLowerCase()==="#edf6fd"||n.hex.toLowerCase()==="#dfeef8"),x=!!(i.glow||t)&&!m&&!g&&s.alpha>=.99,v=!!(i.wtJoint||i.flat&&!u&&!x),C=!o&&!v&&!u&&!x&&i.tag?.part==="wall"&&i.tag.label!=="Boiler"&&s.alpha>.98,p=!f&&!g&&!!i.flat&&!!i.n&&i.n[2]>.9&&i.p.length>=3&&i.p.every(D=>Math.abs(D[2])<1.5),y=!o&&!l&&!c&&!x&&!m&&s.alpha>=.99,I={color:o||y?"#ffffff":s.hex,vertexColors:y,alpha:s.alpha,texKey:o,metal:u,gloss:i.coat?Math.round(i.coat.gloss*5)/5:0,flatCoat:!!(i.coat&&i.coat.flat>.5),emissive:x,doubleSide:!!(i.two||v||!i.n||i.carcSide),decal:v,wallPlaster:C,floorMat:p,floorLight:p&&!!o&&h1(o)>148,view:m};if(e){let D=i.p.length>0&&i.p.every(_=>Math.abs(_[2])<=10);I.shadeKind=D?"contact":"wall",D&&(I.alpha=Math.min(.24,I.alpha*.55))}else i.shadow&&(I.shadeKind="wall");return{spec:I,vColor:s.hex}}function Yx(i){if(!i||i.length!==10)return!1;let t=Math.hypot(i[0][0]-i[4][0],i[0][1]-i[4][1],i[0][2]-i[4][2]),e=Math.hypot(i[5][0]-i[9][0],i[5][1]-i[9][1],i[5][2]-i[9][2]);return t<.05&&e<.05}function $o(i,t,e,n,r,s,o,l,c,u,f){let g=e[0]-t[0],m=e[1]-t[1],x=e[2]-t[2],v=n[0]-t[0],C=n[1]-t[1],p=n[2]-t[2],y=m*p-x*C,I=x*v-g*p,D=g*C-m*v;if(y*r+I*s+D*o<0){let h=e;e=n,n=h}let _=l(t),w=l(e),T=l(n);i.pos.push(t[0]*Fe,t[1]*Fe,t[2]*Fe,e[0]*Fe,e[1]*Fe,e[2]*Fe,n[0]*Fe,n[1]*Fe,n[2]*Fe),i.norm.push(r,s,o,r,s,o,r,s,o),i.uv.push(_[0],_[1],w[0],w[1],T[0],T[1]),i.matSpec.vertexColors&&i.col.push(c,u,f,c,u,f,c,u,f)}function f1(i,t,e,n){let r=t.p;if(!r||r.length<3)return;let s=0,o=0,l=1;if(t.n)s=t.n[0],o=t.n[1],l=t.n[2];else if(r.length>=3){let _=r[1][0]-r[0][0],w=r[1][1]-r[0][1],T=r[1][2]-r[0][2],h=r[2][0]-r[0][0],A=r[2][1]-r[0][1],V=r[2][2]-r[0][2],N=w*V-T*A,k=T*h-_*V,H=_*A-w*h,O=Math.hypot(N,k,H);O>1e-6&&(s=N/O,o=k/O,l=H/O)}let c=Math.abs(s),u=Math.abs(o),f=Math.abs(l),g=e.invU,m=e.invV,x=t.tex&&typeof t.tex=="object"&&t.tex.o?t.tex:null,v=_=>{if(x){let A=(_[0]-x.o[0])*Fe,V=(_[1]-x.o[1])*Fe,N=(_[2]-x.o[2])*Fe,k=(A*x.ux[0]+V*x.ux[1]+N*x.ux[2])*g,H=(A*x.uy[0]+V*x.uy[1]+N*x.uy[2])*m;return[k,H]}let w=_[0]*Fe,T=_[1]*Fe,h=_[2]*Fe;if(i.matSpec.aoShadow&&t.ao){let A=t.ao,V=A.to[0]-A.from[0],N=A.to[1]-A.from[1],k=A.to[2]-A.from[2],H=V*V+N*N+k*k||1;return[.5,Math.max(0,Math.min(1,((_[0]-A.from[0])*V+(_[1]-A.from[1])*N+(_[2]-A.from[2])*k)/H))]}return(i.matSpec.softGlow||i.matSpec.view)&&r.length===4?_===r[0]?[0,0]:_===r[1]?[1,0]:_===r[2]?[1,1]:[0,1]:f>=c&&f>=u?[w*g,T*m]:c>=u?[T*g,h*m]:[w*g,h*m]},C=1,p=1,y=1;if(i.matSpec.vertexColors&&(Yo.set(n),t.tag?.part==="front"&&!Yx(r)&&!t.hole&&(t.stroke?Yo.multiplyScalar(.92):t.fine&&t.noEdge&&Yo.multiplyScalar(.82)),C=Yo.r,p=Yo.g,y=Yo.b),Yx(r)){let _=[r[0],r[1],r[2],r[3]],w=[r[5],r[8],r[7],r[6]];for(let T=0;T<4;T++){let h=(T+1)%4;$o(i,_[T],_[h],w[h],s,o,l,v,C,p,y),$o(i,_[T],w[h],w[T],s,o,l,v,C,p,y)}return}let I=t.hole;if(I&&I.length===4&&r.length===4){let _=r.map(w=>{let T=I[0],h=1/0;for(let A of I){let V=(A[0]-w[0])**2+(A[1]-w[1])**2+(A[2]-w[2])**2;V<h&&(h=V,T=A)}return T});for(let w=0;w<4;w++){let T=(w+1)%4;$o(i,r[w],r[T],_[T],s,o,l,v,C,p,y),$o(i,r[w],_[T],_[w],s,o,l,v,C,p,y)}return}if(r.length>=4){let _=[];for(let w of r)(!_.length||Math.hypot(w[0]-_[_.length-1][0],w[1]-_[_.length-1][1],w[2]-_[_.length-1][2])>.1)&&_.push(w);if(_.length>=2&&Math.hypot(_[0][0]-_[_.length-1][0],_[0][1]-_[_.length-1][1],_[0][2]-_[_.length-1][2])<.1&&_.pop(),_.length>=3){let w=_.map(h=>f>=c&&f>=u?new fe(h[0],h[1]):c>=u?new fe(h[1],h[2]):new fe(h[0],h[2])),T=Ka.triangulateShape(w,[]);if(T.length>0){for(let[h,A,V]of T)$o(i,_[h],_[A],_[V],s,o,l,v,C,p,y);return}}}let D=r[0];for(let _=1;_<r.length-1;_++)$o(i,D,r[_],r[_+1],s,o,l,v,C,p,y)}var Fe,hh,Yo,dh,Zx=dr(()=>{ch();Vx();Km();Xx();sm();Fe=.001,hh={oaklight:{file:"tex/oaklight.jpg",roughFile:"tex/oaklight_rough.jpg",tileM:1.4},oakwarm:{file:"tex/oakwarm.jpg",tileM:1.4},oak:{file:"tex/oak.jpg",roughFile:"tex/oak_rough.jpg",tileM:1.1},walnut:{file:"tex/walnut.jpg",tileM:1.1},marble:{file:"tex/marble.jpg",roughFile:"tex/marble_rough.jpg",tileM:1.2},terrazzo:{file:"tex/terrazzo.jpg",tileM:.9},plaster:{file:"tex/plaster.jpg",roughFile:"tex/plaster_rough.jpg",tileM:1.8}};Yo=new ne;dh=class{constructor(t,e){Ne(this,"renderer");Ne(this,"threeScene");Ne(this,"camera");Ne(this,"pmrem");Ne(this,"envRT");Ne(this,"keyLight");Ne(this,"hemiLight");Ne(this,"fillLight");Ne(this,"roomLight");Ne(this,"loader");Ne(this,"texCache",new Map);Ne(this,"roughCache",new Map);Ne(this,"matCache",new Map);Ne(this,"rootGroup",new ai);Ne(this,"ceilingGroup",new ai);Ne(this,"backdropTex",null);Ne(this,"wallGroups",new Map);Ne(this,"virtWallMeta",new Map);Ne(this,"stubGroups",new Map);Ne(this,"hungGroups",new Map);Ne(this,"builtFor",null);Ne(this,"surroundFloor",null);Ne(this,"lastDark",null);Ne(this,"darkHemiAdded",0);Ne(this,"lastLights",null);Ne(this,"lastLevel",-1);Ne(this,"lastShadow",-1);Ne(this,"contactMat",null);Ne(this,"shadeList",[]);Ne(this,"onTexReady");Ne(this,"drawCalls",0);Ne(this,"showroomTex",new Map);this.onTexReady=e;let n=new oh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.outputColorSpace=fn,n.toneMapping=ll,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=mu,n.shadowMap.autoUpdate=!1,this.renderer=n;let r=new Ns;r.background=new ne("#f3efe8"),this.threeScene=r,this.pmrem=new Vo(n),this.envRT=this.pmrem.fromScene(new uh,.04),r.environment=this.envRT.texture,r.environmentIntensity=.36,this.camera=new Gn(46,1,.08,45),this.hemiLight=new il("#fcf7ee","#bca992",.34),r.add(this.hemiLight);let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640,o=s?1024:2048;this.keyLight=new Oo("#fff1d6",1.92),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(o,o),this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.011,this.keyLight.shadow.radius=s?2.4:3.2,r.add(this.keyLight),r.add(this.keyLight.target),this.fillLight=new Oo("#e4edf8",.18),this.fillLight.castShadow=!1,r.add(this.fillLight),this.roomLight=new Fs("#ffe2b3",.65,8,1.5),r.add(this.roomLight),r.add(this.rootGroup),r.add(this.ceilingGroup),this.loader=new nl}getColorTex(t){if(!t)return null;let e=this.texCache.get(t);if(e)return e;let r=!!io(t)?.floor?null:Kf(t);if(r){let o=hh[r],l=this.loader.load(o.file,()=>{l.needsUpdate=!0,this.onTexReady()});l.colorSpace=fn,l.wrapS=jn,l.wrapT=jn;let c=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return l.anisotropy=Math.min(c,this.renderer.capabilities.getMaxAnisotropy()),this.texCache.set(t,l),l}if(io(t)&&typeof document<"u"){let o=im(t);if(o){let l=new br(o);l.colorSpace=fn,l.wrapS=jn,l.wrapT=jn;let c=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return l.anisotropy=Math.min(c,this.renderer.capabilities.getMaxAnisotropy()),Vh(t)&&(l.generateMipmaps=!0,l.minFilter=Yr,l.magFilter=Dn,l.anisotropy=Math.max(1,this.renderer.capabilities.getMaxAnisotropy())),this.texCache.set(t,l),l}}return null}getRoughTex(t){let e=hh[t];if(!e||!e.roughFile)return null;let n=this.roughCache.get(t);if(n)return n;let r=this.loader.load(e.roughFile,()=>{r.needsUpdate=!0,this.onTexReady()});r.colorSpace=er,r.wrapS=jn,r.wrapT=jn;let s=typeof window<"u"&&Math.min(window.innerWidth,window.innerHeight)<=640?2:8;return r.anisotropy=Math.min(s,this.renderer.capabilities.getMaxAnisotropy()),this.roughCache.set(t,r),r}getShowroomTex(t){let e=this.showroomTex.get(t);if(e)return e;if(typeof document>"u")return null;if(t==="plaster"){let c=this.loader.load("tex/plaster.jpg",u=>{let f=u.image,g=document.createElement("canvas");g.width=f.width||512,g.height=f.height||512;let m=g.getContext("2d");if(m){m.drawImage(f,0,0);let x=m.getImageData(0,0,g.width,g.height),v=x.data;for(let C=0;C<v.length;C+=4)for(let p=0;p<3;p++)v[C+p]=Math.round(255*(.82+.18*(v[C+p]/255)));m.putImageData(x,0,0),u.image=g}u.needsUpdate=!0,this.onTexReady()});return c.colorSpace=fn,c.wrapS=jn,c.wrapT=jn,this.showroomTex.set(t,c),c}let n=document.createElement("canvas");n.width=512,n.height=512;let r=n.getContext("2d");if(!r)return null;let s=t==="quartz"?7:31,o=()=>(s=s*16807%2147483647,s/2147483647);if(t==="quartz"){r.fillStyle="#faf8f3",r.fillRect(0,0,512,512);for(let c=0;c<11;c++){r.strokeStyle=c%3===0?"rgba(142,136,126,0.36)":"rgba(170,164,154,0.22)",r.lineWidth=c%3===0?2.4:1.2,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.45)*68,f+=28+o()*38,r.lineTo(u,f);r.stroke()}for(let c=0;c<1100;c++)r.fillStyle="rgba(120,115,106,"+(.05+o()*.12).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.5,1.5)}else if(t==="ao"){let c=r.createImageData(16,256),u=c.data;for(let g=0;g<256;g++){let m=g/255,x=Math.round(255*Math.pow(Math.max(0,1-m),2.1));for(let v=0;v<16;v++){let C=(g*16+v)*4;u[C]=255,u[C+1]=255,u[C+2]=255,u[C+3]=x}}r.putImageData(c,0,0);let f=new br(n.width===16?n:(()=>{let g=document.createElement("canvas");return g.width=16,g.height=256,g.getContext("2d").putImageData(c,0,0),g})());return f.wrapS=Ln,f.wrapT=Ln,this.showroomTex.set(t,f),f}else if(t==="softglow"){let c=r.createImageData(512,512),u=c.data;for(let g=0;g<512;g++){let m=g/511,x=Math.pow(Math.max(0,1-m),1.75)*Math.min(1,m*12);for(let v=0;v<512;v++){let C=v/511,p=Math.min(C,1-C),y=Math.min(1,p/.14),I=Math.round(255*x*(y*y*(3-2*y))),D=(g*512+v)*4;u[D]=255,u[D+1]=255,u[D+2]=255,u[D+3]=I}}r.putImageData(c,0,0);let f=new br(n);return f.wrapS=Ln,f.wrapT=Ln,this.showroomTex.set(t,f),f}else if(t==="view"){let c=r.createLinearGradient(0,0,0,512);c.addColorStop(0,"#f5f9fc"),c.addColorStop(.46,"#e5f0f6"),c.addColorStop(.64,"#d6e4d2"),c.addColorStop(1,"#bacaa8"),r.fillStyle=c,r.fillRect(0,0,512,512),r.fillStyle="rgba(255,255,255,0.58)",r.beginPath(),r.ellipse(150,115,130,48,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(380,185,105,38,0,0,Math.PI*2),r.fill(),r.fillStyle="rgba(116,144,100,0.36)",r.beginPath(),r.ellipse(90,425,160,92,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(425,445,175,100,0,0,Math.PI*2),r.fill();let u=new br(n);return u.colorSpace=fn,u.wrapS=Ln,u.wrapT=Ln,this.showroomTex.set(t,u),u}else{r.fillStyle="#d8d4ce",r.fillRect(0,0,512,512);for(let c=0;c<2400;c++){let u=o()>.5?245:155;r.fillStyle="rgba("+u+","+(u-4)+","+(u-8)+","+(.1+o()*.16).toFixed(3)+")",r.fillRect(o()*512,o()*512,1.8,1.8)}for(let c=0;c<7;c++){r.strokeStyle="rgba(248,244,236,0.24)",r.lineWidth=1.4,r.beginPath();let u=o()*512,f=-10;for(r.moveTo(u,f);f<522;)u+=(o()-.46)*72,f+=30+o()*40,r.lineTo(u,f);r.stroke()}}let l=new br(n);return l.colorSpace=fn,l.wrapS=jn,l.wrapT=jn,this.showroomTex.set(t,l),l}getMaterial(t){let e=qx(t),n=this.matCache.get(e);if(n)return n;let r=t.view?this.getShowroomTex("view"):t.quartz?this.getShowroomTex("quartz"):t.darkStone?this.getShowroomTex("darkstone"):t.texKey?this.getColorTex(t.texKey):t.wallPlaster?this.getShowroomTex("plaster"):null,s=t.texKey&&io(t.texKey)?.floor,o=t.wallPlaster?"plaster":t.texKey&&!s?Kf(t.texKey):null,l=o?this.getRoughTex(o):null;if(t.emissive){let v=t.color.toLowerCase()==="#edf6fd"||t.color.toLowerCase()==="#dfeef8",C=new Xr({color:new ne(t.color),emissive:new ne(t.color),emissiveIntensity:v?.92:1.35,roughness:.4,metalness:0,side:Un});return this.matCache.set(e,C),C}let c=t.alpha<.99&&!t.texKey&&!t.metal&&!t.flatCoat,u=o==="oaklight"||o==="oakwarm"||o==="oak"||o==="walnut",f=t.mirror?.06:t.metal?.22:c?.05:t.flatCoat?.88:t.gloss>.3?Math.max(.08,.42-t.gloss*.34):o==="marble"||t.quartz||t.darkStone?.24:t.floorMat&&t.floorLight?.98:t.floorMat?.92:t.wallPlaster?.86:u?.46:t.texKey?.48:t.frontSatin?.44:.6,g=t.mirror?1:t.metal?0:c?.9:t.gloss>.3?t.gloss*.9:o==="marble"?.48:t.floorMat?0:u?.14:t.frontSatin?.1:.04,m=t.mirror?.04:c?.06:o==="marble"?.12:t.frontSatin?.3:.18;if(t.aoShadow){let v=this.getShowroomTex("ao"),C=new as({color:new ne(t.color),...v?{map:v}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Un,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return this.matCache.set(e,C),C}if(t.softGlow){let v=this.getShowroomTex("softglow"),C=new as({color:new ne(t.color),...v?{map:v}:{},transparent:!0,opacity:t.alpha,depthWrite:!1,side:Un,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,C),C}if(t.view&&r){let v=new as({map:r,side:Un,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return this.matCache.set(e,v),v}let x=new ja({color:new ne(t.color),vertexColors:t.vertexColors,...r?{map:r}:{},...l&&!t.floorMat?{roughnessMap:l}:{},roughness:f,metalness:t.mirror?.78:t.metal?.9:0,clearcoat:g,clearcoatRoughness:m,...t.floorMat?t.floorLight?{envMapIntensity:0,specularIntensity:0}:{envMapIntensity:.15,specularIntensity:.1}:{},transparent:t.alpha<.99,opacity:t.alpha,depthWrite:t.alpha>=.99,side:t.doubleSide?Un:Mr,polygonOffset:t.decal,polygonOffsetFactor:t.decal?-2:0,polygonOffsetUnits:t.decal?-2:0});return this.matCache.set(e,x),x}clearSceneMeshes(){let t=e=>{e.traverse(n=>{n.isMesh&&n.geometry.dispose()}),e.clear()};this.contactMat&&(this.contactMat.dispose(),this.contactMat=null),this.shadeList=[],t(this.rootGroup),t(this.ceilingGroup),this.wallGroups.clear(),this.virtWallMeta.clear(),this.stubGroups.clear(),this.hungGroups.clear()}buildFromScene(t){this.clearSceneMeshes();let e=new Map,n=new Map,r=new Map,s=new Map,o=new Map,l=new Map,c=(_,w)=>{let T=_.get(w);return T||(T=new Map,_.set(w,T)),T},u=(_,w,T)=>{if(w.hitOnly)return;let{spec:h,vColor:A}=d1(w,T);if(h.alpha<=.01)return;let V=qx(h),N=_.get(V);N||(N={pos:[],norm:[],uv:[],col:[],matSpec:h},_.set(V,N));let k=h.texKey&&!h.floorMat?Kf(h.texKey):null,H=1,O=1;if(k)H=O=1/Math.max(.05,hh[k].tileM);else if(h.texKey){let M=io(h.texKey)?.def;H=1/Math.max(.05,(M?.tileW||600)*Fe),O=1/Math.max(.05,(M?.tileH||M?.tileW||600)*Fe)}let q=N.pos.length;if(f1(N,w,{invU:H,invV:O},A),N.pos.length>q&&w.tag&&w.tag.opening!==void 0){let M=w.p.map(K=>K[2]),rt=w.n||[0,0,1];(N.openings||(N.openings=[])).push({key:w.tag.wi+":"+w.tag.opening,n:[rt[0],rt[1],rt[2]],h:Math.max(...M),cut:!!w.stub,part:w.tag.openingPart,c:[0,1,2].map(K=>w.p.reduce((G,Z)=>G+Z[K],0)/w.p.length),transparent:h.alpha<.99})}};for(let _ of t.objs){let w=!!(_.dress&&_.dress.startsWith("led:"));if(_.ceiling){for(let N of _.faces)u(r,N,w);continue}let T=_.wi!==void 0?_.wi:_.faces.find(N=>N.tag&&N.tag.wi!==void 0)?.tag?.wi;_.virtWall&&T!==void 0&&this.virtWallMeta.set(T,_.virtWall);let h=(_.layer===1||_.layer===1.5||_.layer===2)&&!_.unitId&&T!==void 0,A;if(_.unitId&&t.units.has(_.unitId)){let N=t.units.get(_.unitId),k=N.u,H=Math.min(..._.faces.flatMap(q=>(q.p||[]).map(M=>M[2])));(k.kind==="wall"||k.kind==="wfiller"||k.kind==="hood"||/hood|shelf|shelves/i.test(String(k.kind)))&&H>900&&!k.ward&&(A=N.wi)}let V=_.surround?n:h?c(s,T):A!==void 0?c(l,A):e;for(let N of _.faces)u(V,N,w)}for(let _ of t.trim){let w=c(s,_.wi);for(let T of _.faces)u(w,T,!1)}for(let _ of t.segs){if(_.isl)continue;let w=(h,A,V)=>[_.a[0]+_.dir[0]*h+_.n[0]*A,_.a[1]+_.dir[1]*h+_.n[1]*A,V],T=c(o,_.wi);for(let h of Xm(_,w))u(T,h,!1)}let f=(_,w,T)=>{for(let h of _.values()){if(h.pos.length===0)continue;let A=new Ni;A.setAttribute("position",new _n(h.pos,3)),A.setAttribute("normal",new _n(h.norm,3)),A.setAttribute("uv",new _n(h.uv,2)),h.matSpec.vertexColors&&h.col.length===h.pos.length&&A.setAttribute("color",new _n(h.col,3));let V=this.getMaterial(h.matSpec),N=new un(A,V);h.openings&&(N.userData.openings=h.openings),h.matSpec.texKey&&Vh(h.matSpec.texKey)&&(N.userData.wallTile=h.matSpec.texKey),h.matSpec.shadeKind&&(N.userData.shadeKind=h.matSpec.shadeKind,N.userData.shadeAlpha=h.matSpec.alpha,this.shadeList.push(N)),N.castShadow=T&&!h.matSpec.decal&&h.matSpec.alpha>=.95&&!h.matSpec.emissive,N.receiveShadow=!h.matSpec.emissive&&!h.matSpec.shadeKind,w.add(N)}};f(e,this.rootGroup,!0);{let _=new ai;f(n,_,!0),this.surroundFloor=_,this.rootGroup.add(_)}f(r,this.ceilingGroup,!1);for(let[_,w]of s){let T=new ai;f(w,T,!1),this.wallGroups.set(_,T),this.rootGroup.add(T)}for(let[_,w]of l){let T=new ai;f(w,T,!0),this.hungGroups.set(_,T),this.rootGroup.add(T)}for(let[_,w]of o){let T=new ai;T.visible=!1,f(w,T,!1),this.stubGroups.set(_,T),this.rootGroup.add(T)}let g=Gx(t);if(g){this.contactMat=new Ui({transparent:!0,depthWrite:!1,side:Un,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute float contactAlpha; varying float vContactAlpha; void main(){ vContactAlpha = contactAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying float vContactAlpha; void main(){ gl_FragColor = vec4(0.025, 0.018, 0.012, vContactAlpha); }"});let _=new un(g,this.contactMat);_.name="unit-contact-shadows",_.castShadow=!1,_.receiveShadow=!1,_.renderOrder=2,this.rootGroup.add(_)}this.renderer.domElement.dataset.contactShadows=g?"1":"0";let[m,x,v,C]=t.bbox,p=(m+v)*.5*Fe,y=(x+C)*.5*Fe,I=Math.max(2.5,Math.hypot(v-m,C-x)*Fe*.72);this.keyLight.position.set(p-I*.85,y-I*.65,3.1),this.keyLight.target.position.set(p,y,.9),this.roomLight.position.set(p,y,2.2),this.keyLight.target.updateMatrixWorld();let D=this.keyLight.shadow.camera;D.left=-I,D.right=I,D.top=I,D.bottom=-I,D.near=.5,D.far=16,D.updateProjectionMatrix(),this.fillLight.position.set(p+I*.8,y+I*.6,3.2),this.builtFor=t,this.renderer.shadowMap.needsUpdate=!0}render(t,e,n,r,s,o){this.builtFor!==t&&this.buildFromScene(t);let l=Math.min(r,s)<=640,c=n.fast&&l?1:Math.min(l?1.5:2,o);this.renderer.getPixelRatio()!==c&&this.renderer.setPixelRatio(c);let u=this.renderer.getSize(new fe);if((Math.round(u.x)!==Math.round(r)||Math.round(u.y)!==Math.round(s))&&this.renderer.setSize(r,s,!1),!n.dark&&t.wallColour&&(this.threeScene.background=new ne(t.wallColour)),!n.dark){if(!this.backdropTex&&typeof document<"u"){let w=document.createElement("canvas");w.width=4,w.height=256;let T=w.getContext("2d");if(T){let h=T.createLinearGradient(0,0,0,256);h.addColorStop(0,"#f3f0ea"),h.addColorStop(.55,"#e4ded4"),h.addColorStop(1,"#c9c1b4"),T.fillStyle=h,T.fillRect(0,0,4,256);let A=new br(w);A.colorSpace=fn,this.backdropTex=A}}this.backdropTex&&(this.threeScene.background=this.backdropTex)}let f=n.level===void 0?1:Math.max(0,Math.min(1,n.level)),g=!!n.lights;if(this.lastDark!==n.dark||this.lastLights!==g||Math.abs(this.lastLevel-f)>.02){this.darkHemiAdded=0,this.threeScene.background=new ne(n.dark?"#1e1d1b":t.wallColour||"#f3efe8");let w=g?1+.14*f:1;this.keyLight.intensity=1.75*w,this.hemiLight.intensity=(n.dark?.28:.38)*w,this.threeScene.environmentIntensity=(n.dark?.26:.36)*(g?1+.08*f:1),this.roomLight.intensity=g?.65*Math.max(.25,f):0,this.lastShadow=-1,this.fillLight.intensity=.18,this.lastDark=n.dark,this.lastLights=g,this.lastLevel=f}let m=typeof n.shadows=="number"?Math.max(0,Math.min(1,n.shadows)):n.shadows?1:0,x=m<=.02?0:m<.7?1:2;if(this.lastShadow!==x){let w=x===2,T=n.lights?1+.14*(n.level===void 0?1:Math.max(0,Math.min(1,n.level))):1;this.keyLight.shadow.intensity=x===0?0:w?.9:.3,this.keyLight.castShadow=x!==0,this.renderer.shadowMap.enabled=!0,this.keyLight.shadow.radius=w?3.2:window.innerWidth<=640?4:8,this.keyLight.intensity=(w?1.75:1.45)*T,this.hemiLight.intensity=((n.dark?.28:.38)+(w?0:.16))*T+this.darkHemiAdded,this.fillLight.intensity=w?.18:.3*T,this.lastShadow=x,this.renderer.shadowMap.needsUpdate=!0}for(let w of this.shadeList){let T=w.material,A=w.userData.shadeKind==="contact"?1:x===0?0:x===1?.35:.85;T.opacity=w.userData.shadeAlpha*A,w.visible=A>0}let v=e.pos[2]<=1900&&e.f[2]>-.35,C=new Set;if(n.cutaway){for(let w of t.segs)if(!w.isl){let T=e.pos[0]-w.a[0],h=e.pos[1]-w.a[1],A=e.pos[2]-w.a[2];if(T*w.n[0]+h*w.n[1]+A*w.n[2]<=0)C.add(w.wi);else if(v){let N=w.a[0]+w.dir[0]*w.len/2,k=w.a[1]+w.dir[1]*w.len/2,H=(N-e.pos[0])*e.f[0]+(k-e.pos[1])*e.f[1]<0,O=w.n[0]*e.f[0]+w.n[1]*e.f[1]>.55;H&&O&&C.add(w.wi)}}}for(let[w,T]of this.wallGroups){let h=this.virtWallMeta.get(w);if(h){let A=(e.pos[0]-h.mx)*h.nx+(e.pos[1]-h.my)*h.ny,V=(h.mx-e.pos[0])*e.f[0]+(h.my-e.pos[1])*e.f[1]<0,N=h.nx*e.f[0]+h.ny*e.f[1]>.55;T.visible=A>120&&!(v&&V&&N)}else T.visible=!C.has(w)}for(let[w,T]of this.stubGroups)T.visible=C.has(w)&&!v;for(let[w,T]of this.hungGroups)T.visible=!C.has(w);this.surroundFloor&&(this.surroundFloor.visible=!n.clipFloor),this.ceilingGroup.visible=e.pos[2]<2150&&e.f[2]>-.42;let p=this.camera;p.position.set(e.pos[0]*Fe,e.pos[1]*Fe,e.pos[2]*Fe),p.up.set(e.u[0],e.u[1],e.u[2]),p.lookAt((e.pos[0]+e.f[0]*1e3)*Fe,(e.pos[1]+e.f[1]*1e3)*Fe,(e.pos[2]+e.f[2]*1e3)*Fe);let y=2*Math.atan(e.h/(2*Math.max(1,e.focal)))*180/Math.PI;p.fov=y,p.aspect=Math.max(.1,e.w/Math.max(1,e.h)),e.oy&&Math.abs(e.oy)>.5?p.setViewOffset(e.w,e.h,0,-e.oy,e.w,e.h):p.clearViewOffset(),p.updateProjectionMatrix();let I=/^#([0-9a-f]{6})$/i.exec(t.frontColour||""),D=0;if(I){let w=parseInt(I[1],16),T=(w>>16&255)*.299+(w>>8&255)*.587+(w&255)*.114;D=Math.max(0,Math.min(1,(105-T)/25))}this.renderer.toneMappingExposure=1.06+D*1.14;let _=D*.994;if(this.hemiLight.intensity+=_-this.darkHemiAdded,this.darkHemiAdded=_,this.renderer.render(this.threeScene,p),typeof window<"u"){let w={},T={},h=(k,H)=>{let O=k[H.key]||(k[H.key]={count:0,cut:H.cut,h:0,parts:[],transparent:0});O.count++,O.h=Math.max(O.h,H.h),H.part&&!O.parts.includes(H.part)&&O.parts.push(H.part),H.transparent&&O.transparent++},A=[];this.rootGroup.traverseVisible(k=>{if(k.isMesh){for(let H of k.userData.openings||[]){if(h(T,H),H.n[0]*(e.pos[0]-H.c[0])+H.n[1]*(e.pos[1]-H.c[1])+H.n[2]*(e.pos[2]-H.c[2])<=0)continue;let q=new it(H.c[0]*Fe,H.c[1]*Fe,H.c[2]*Fe).project(p);Math.abs(q.x)>1||Math.abs(q.y)>1||q.z<-1||q.z>1||h(w,H)}if(k.userData.wallTile&&k.material&&k.material.map){let H=k.material.map;A.some(O=>O.key===k.userData.wallTile)||A.push({key:k.userData.wallTile,w:H.image?.width,h:H.image?.height,generateMipmaps:H.generateMipmaps,minFilter:H.minFilter,anisotropy:H.anisotropy,maxAnisotropy:this.renderer.capabilities.getMaxAnisotropy()})}}});let V=[];t.segs.forEach(k=>{C.has(k.wi)&&k.cutOps&&k.cutOps.forEach(H=>V.push({key:k.wi+":"+H.id,kind:H.kind}))});let N={};t.segs.forEach(k=>(k.cutOps||[]).forEach(H=>{let O=(H.a0+H.a1)/2,q=[k.a[0]+k.dir[0]*O,k.a[1]+k.dir[1]*O,1e3],M=[q[0]-e.pos[0],q[1]-e.pos[1],q[2]-e.pos[2]],rt=M[0]*e.f[0]+M[1]*e.f[1]+M[2]*e.f[2],K=new it(q[0]*Fe,q[1]*Fe,q[2]*Fe).project(p);N[k.wi+":"+H.id]={depth:Math.round(rt),x:+K.x.toFixed(2),y:+K.y.toFixed(2),inside:(e.pos[0]-k.a[0])*k.n[0]+(e.pos[1]-k.a[1])*k.n[1]>0}})),window.__openings3d={openings:w,tiles:A,cut:[...C],gaps:V,eyeLevel:v,view:N,rendered:T}}this.drawCalls=this.renderer.info.render.calls}capture(t,e,n,r,s){let o=this.renderer.getSize(new fe),l=this.renderer.getPixelRatio(),c=this.builtFor;this.renderer.setPixelRatio(1),this.renderer.setSize(r,s,!1),this.render(t,e,{...n,fast:!1},r,s,1);let u=document.createElement("canvas");u.width=r,u.height=s;let f=u.getContext("2d");return f&&f.drawImage(this.renderer.domElement,0,0,r,s),this.renderer.setPixelRatio(l),o.x>0&&o.y>0&&this.renderer.setSize(o.x,o.y,!1),c&&c!==t&&this.buildFromScene(c),u}dispose(){this.clearSceneMeshes();for(let t of this.texCache.values())t.dispose();for(let t of this.roughCache.values())t.dispose();for(let t of this.matCache.values())t.dispose();this.texCache.clear(),this.roughCache.clear(),this.matCache.clear(),this.envRT.dispose(),this.pmrem.dispose(),this.renderer.dispose()}}});function g1(i,t,e){let n=((t-i+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return i+n*e}function ey(i,t){if(t.part==="wall")return t.label;let e=(i.walls[t.wi]?.units||[]).find(s=>s.id===t.unitId);if(!e)return"";let n=t.part==="legs"?" \xB7 legs":t.part==="plinth"?" \xB7 plinth":t.part==="light"?" \xB7 light":t.part==="worktop"?" \xB7 worktop":t.part==="front"?" \xB7 front":"",r=e.kind==="fridge"?Kh(e)==="freezer"?"Freezer":Kh(e)==="fridge"?"Fridge":"Fridge freezer":nc(e);return`Unit ${Sa(i,e.id)} \xB7 ${r} ${e.width}${n}`}function tp({on:i,color:t}){return(0,R.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,R.jsx)("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",fill:i?"#ffd54a":"none",stroke:t,strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})})}function x1({sizes3d:i,onSizes3d:t,job:e,selected:n,onPick:r,onPatch:s,openId:o,openFronts:l,onOpenAll:c,onCloseAll:u,onOpenUnit:f,onEdit:g,onCloseUnit:m,panel:x,tools:v,total:C,trade:p=!0,fill:y,finishes:I,grab:D,interior:_,faces:w,seamLabel:T,preview:h,onBlank:A,onJob:V,moveIsland:N,autoBtn:k,moveControls:H,moveEditControls:O}){let q=(0,Y.useRef)(0),M=Rs(),rt=M.kind==="dark",K=e.legs===!0,G=e.lights===!0,Z=Ii(e),[ut,wt]=(0,Y.useState)([]),Pt=(0,Y.useRef)(e.dress&&e.dress.led===!0?1:0),Kt=(0,Y.useRef)(e.lights===!0?1:0),dt=(0,Y.useRef)(Ii(e)||100);e.lights===!0&&(dt.current=Ii(e)||dt.current);let At=(0,Y.useRef)(()=>{}),qt=(0,Y.useRef)({hob:[],open:[]});qt.current={hob:ut,open:l||[]};let[bt,Ft]=(0,Y.useState)(!1),[ae,sn]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=()=>{if(!h){Ft(!0);try{delete window.__mcWantFull3d}catch{}}};return typeof window<"u"&&window.__mcWantFull3d&&a(),window.addEventListener("millcut-open-full-3d",a),()=>window.removeEventListener("millcut-open-full-3d",a)},[h]);let te=(a,b)=>{try{let d=localStorage.getItem(a);return d===null?b:d}catch{return b}},Ue=(a,b)=>{try{localStorage.setItem(a,b)}catch{}},[Ht,Me]=(0,Y.useState)(()=>typeof window<"u"&&window.innerWidth>=ph),[Le,Oe]=(0,Y.useState)("peek"),[Fn,We]=(0,Y.useState)(!1),[On,pn]=(0,Y.useState)("colours"),[$n,Zn]=(0,Y.useState)(null),[ti,X]=(0,Y.useState)(()=>Sn(Number(te("millcut-3d-panel-w",String(Kx)))||Kx,Hs,4e3)),[Rn,$e]=(0,Y.useState)(()=>te("millcut-3d-panel","1")!=="0"),Be=(0,Y.useRef)(null),Tt=(0,Y.useRef)(!1),Ze=(0,Y.useRef)(null),[ee,le]=(0,Y.useState)({w:0,h:0}),[L,S]=(0,Y.useState)(null),Q=(0,Y.useRef)(null),gt=Ht?Rn:Le!=="peek",mt=a=>{let b=typeof a=="function"?a(gt):a;Ht?($e(b),Ue("millcut-3d-panel",b?"1":"0")):Oe(b?"half":"peek")},[yt,Rt]=(0,Y.useState)("orbit"),[at,ht]=(0,Y.useState)(!1),[Et,Yt]=(0,Y.useState)(()=>{try{return sessionStorage.getItem("millcut-wire")==="1"}catch{return!1}}),U=a=>{Yt(a);try{sessionStorage.setItem("millcut-wire",a?"1":"0")}catch{}},lt=hd(e),vt=pg[lt],[Mt,Lt]=(0,Y.useState)(()=>Tm()),Nt=(0,Y.useRef)(Mt);Nt.current=Mt;let ie=a=>{Nt.current=a,Lt(a),Am(a)},[pt,xe]=(0,Y.useState)(()=>Dm()),Vt=(0,Y.useRef)(pt);Vt.current=pt,(0,Y.useEffect)(()=>{let a=()=>{let d=[];try{d=JSON.parse(localStorage.getItem("millcut-people-pending")||"[]"),localStorage.removeItem("millcut-people-pending")}catch{d=[]}if(!d.length)return;let P=Re.current,z=Vt.current;d.forEach(B=>{let F=Kl.find($=>$.type===B);if(!F||z.figs.length>=jh)return;let J=P?jl(P,z.figs,e.ceiling):{x:0,y:0};z={on:!0,figs:[...z.figs,{id:Math.random().toString(36).slice(2,8),type:F.type,x:Math.round(J.x),y:Math.round(J.y),h:F.h}]}}),Ct(z)},b=setTimeout(a,700);return window.addEventListener("millcut-people-drain",a),()=>{clearTimeout(b),window.removeEventListener("millcut-people-drain",a)}},[]);let Ct=a=>{Vt.current=a,xe(a),td(a)},ye=a=>{let b=Vt.current;if(a&&!b.figs.length){let d=Re.current,P=d?jl(d,[],e.ceiling):{x:0,y:0};Ct({on:!0,figs:[{id:Math.random().toString(36).slice(2,8),type:"man",x:Math.round(P.x),y:Math.round(P.y),h:Im("man").h}]})}else Ct({...b,on:a})},Ve=(0,Y.useRef)(vt);Ve.current=vt;let mn=(0,Y.useRef)(Et);mn.current=Et&&p;let[_i,Fi]=(0,Y.useState)(""),[Ar,Oi]=(0,Y.useState)(!1),Ws=(0,Y.useRef)(null),nr=Ht&&!bt&&!h,ms=!!x&&nr,[gs,Vs]=(0,Y.useState)(!0),nn=!!x&&!nr,Zo=a=>a<320?Math.max(120,a-90):Math.round(Math.min(Math.max(a*.34,Math.min(262,a-185,a*.519)),a*.7)),wl=a=>a<320?Math.round(Math.min(a*.7,Math.max(a-110,a*.55))):Math.round(Math.max(Zo(a),Math.min(a*.7,a-260))),dn=!!n&&!x&&yt!=="walk"&&(Ht||!gt)&&!(n&&e.walls.some(a=>!!a.isl&&(a.units||[]).some(b=>b.id===n))),ei=(0,Y.useRef)(0),ni=(0,Y.useRef)(1),Gs=0,[Xs,xs]=(0,Y.useState)(!1),[ir,rr]=(0,Y.useState)(null),E=(0,Y.useRef)(!1),[W,nt]=(0,Y.useState)(""),[j,tt]=(0,Y.useState)(""),[_t,Gt]=(0,Y.useState)(null),St=(0,Y.useRef)(0),Ot=(0,Y.useRef)(!1),Qt=(a,b)=>{if(!V||h)return!1;let d=Ts(ui.current,a,b);if(!d||!d.unitId)return!1;let P=e.walls.flatMap(z=>z.units||[]).find(z=>z.id===d.unitId);return!P||!vm(P)?!1:(Gt({x:a,y:b,id:P.id}),!0)};(0,Y.useLayoutEffect)(()=>{if(!_t)return;let a=document.getElementById("unit-menu"),b=jo.current;if(!a||!b)return;let d=b.clientWidth,P=b.clientHeight,z=b.getBoundingClientRect(),B=8,F=d-8,J=8,$=P-8;b.querySelectorAll("button, [role=button], select").forEach(ft=>{if(a.contains(ft))return;let Ut=ft.getBoundingClientRect();if(Ut.width<2||Ut.height<2)return;let Xt=Ut.left-z.left,Bt=Ut.right-z.left,et=Ut.top-z.top,ct=Ut.bottom-z.top,xt=(Xt+Bt)/2,Dt=(et+ct)/2;xt>d*.62?F=Math.min(F,Xt-6):Dt<P*.4?J=Math.max(J,ct+6):Dt>P*.6?$=Math.min($,et-6):xt<d*.3&&(B=Math.max(B,Bt+6))}),F-B<170&&(B=8,F=d-8),$-J<110&&(J=8,$=P-8);let ot=Math.max(150,Math.min(280,F-B));a.style.width=ot+"px",a.style.maxHeight=Math.max(100,$-J)+"px";let st=Math.min(a.scrollHeight,$-J);a.style.left=Math.round(Math.max(B,Math.min(F-ot,_t.x+8)))+"px",a.style.top=Math.round(Math.max(J,Math.min($-st,_t.y+8)))+"px"});let se=(a,b)=>T?T(a):`Line at ${Math.round(b)} mm`,[me,Zt]=(0,Y.useState)(null),[be,Je]=(0,Y.useState)(!1),[ge,ke]=(0,Y.useState)(null),hn=(0,Y.useRef)(null),[kt,wn]=(0,Y.useState)("closed"),[Ie,ii]=(0,Y.useState)(""),[Ge,Rr]=(0,Y.useState)(!1),Bn=(0,Y.useRef)(0),[Pe,Se]=(0,Y.useState)(null),[Xe,Jn]=(0,Y.useState)(!1),[De,on]=(0,Y.useState)([]),[bi,Cr]=(0,Y.useState)(!1),[ip,ri]=(0,Y.useState)(""),[jt,ny]=(0,Y.useState)({w:360,h:300}),[Jo,rp]=(0,Y.useState)(0),El=(0,Y.useRef)(0),Tl=(0,Y.useRef)(0),je=typeof window<"u"&&window.innerWidth<600,ci=!Ht&&!bt&&!h&&Jo>0,$r=(a,b)=>ci&&typeof window<"u"&&window.innerHeight>window.innerWidth?Math.max(b,Math.ceil(a*1.2)):b,re=(0,Y.useRef)(jt);re.current=jt;let Ko=jt.w<353?Jx+50:Jx,sp=Math.max(Ko+100,Math.round(jt.h*(jt.h<400?.55:.3))),mh=Math.round(jt.h*(jt.h<400?.78:.6)),Al=Le==="peek"?Ko:Le==="half"?sp:mh,Rl=!Ht&&!h&&typeof window<"u"&&window.innerWidth<=640&&window.innerHeight>=window.innerWidth,En=Rl&&dn,[op,iy]=(0,Y.useState)(null),Qo=!Ht&&(!!x||En||dn&&jt.w>jt.h&&jt.h<360),ap=Ht||Qo||ci?0:Ko,lp=Ht||Qo||ci?0:L!==null?L:Al,Mi=nn?Ar?wl(jt.h):Zo(jt.h):0,cp=jt.h?Mi/jt.h:0,[Ir,gh]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let a=()=>{if(bt){gh(0);return}let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b||!d||getComputedStyle(d).display==="none"||ya()){gh(0);return}let P=Math.round(b.getBoundingClientRect().bottom-d.getBoundingClientRect().top+8);gh(z=>z===Math.max(0,P)?z:Math.max(0,P))};return a(),window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a),()=>{window.removeEventListener("scroll",a),window.removeEventListener("resize",a)}},[bt,nn,Mi,jt.h,lp]);let up=!Ht&&!Qo&&!nn&&!bt?Ir:0,Kn=lp+up;(0,Y.useEffect)(()=>{if(!x){Oi(!1);return}if(bt)return;let a=window.setTimeout(()=>{let b=document.getElementById("view3d-wrap"),d=document.getElementById("tab-bar");if(!b)return;let P=d&&getComputedStyle(d).display!=="none"&&!ya()?d.getBoundingClientRect().top:window.innerHeight,z=b.getBoundingClientRect();z.bottom>P-8&&window.scrollBy({top:z.bottom-P+8,behavior:"smooth"})},80);return()=>window.clearTimeout(a)},[!!x,bt,Mi]);let hp=(0,Y.useRef)(null),[Qn,dp]=(0,Y.useState)(0),[ry,sy]=(0,Y.useState)(0),sr=!!dn&&!_&&!Ht&&!h&&jt.w>=340&&jt.w>jt.h&&!nn,fp=nn?Mi+Ir:dn&&!sr&&!En?(Qn?Math.max(0,Qn-ry)+14:_?100:66)+Kn:Kn;ei.current=ci?-Math.round(re.current.h*.0245):(Gs-Math.max(fp,ap))/2,ni.current=ci?1.12*(Tl.current>0&&Jo>Tl.current?Jo/Tl.current:1):Math.max(.3,Math.min(1,(re.current.h-Gs-Math.max(fp,ap))/Math.max(1,re.current.h))),(0,Y.useEffect)(()=>{let a=ea.current;if(!a||!Si.current||Ae.current!=="orbit")return;let b=window.setTimeout(()=>{ea.current===a&&Si.current&&Ei(Ep(a.f0,a.id),400)},80);return()=>window.clearTimeout(b)},[nn,Mi,sr]);let jo=(0,Y.useRef)(null),or=(0,Y.useRef)(null),xh=(0,Y.useRef)(null),Bi=(0,Y.useRef)(null),ta=(0,Y.useRef)("");(0,Y.useEffect)(()=>{let a=xh.current;if(!a){ta.current="no-glCv";return}let b=null;try{b=new dh(a,()=>{requestAnimationFrame(()=>Pr.current&&Pr.current())}),Bi.current=b,ta.current="",requestAnimationFrame(()=>Pr.current&&Pr.current())}catch(d){ta.current="init:"+(d?.message||String(d)),Bi.current=null}return()=>{b&&b.dispose(),Bi.current===b&&(Bi.current=null)}},[bt]);let Pr=(0,Y.useRef)(null),Wt=(0,Y.useRef)(null),si=(0,Y.useRef)(null),Si=(0,Y.useRef)(null),ea=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),Zr=(0,Y.useRef)(ba),yh=(0,Y.useRef)(()=>{}),ui=(0,Y.useRef)([]),na=(0,Y.useRef)(0),ki=(0,Y.useRef)(0),Lr=(0,Y.useRef)(new Set),Ae=(0,Y.useRef)("orbit");Ae.current=yt;let Dr=e.walls.some(a=>a.length>0),pp=D?n:null,[oy,ay]=(0,Y.useState)(0),mp=(0,Y.useRef)(null),Nr=(0,Y.useRef)({}),gn=(0,Y.useRef)({}),[wi,ys]=(0,Y.useState)(!1),hi=e.side==="wardrobe",vh=()=>{let a=[],b=Jt.current.walls,d=b.length;return b.forEach((P,z)=>{let B=(P.units||[]).filter($=>$.ward?.doorMode==="sliding"&&($.ward.role==="wardrobe"||$.ward.role==="corner")).slice().sort(($,ot)=>$.from-ot.from),F=[];for(let $ of B){let ot=F[F.length-1];ot&&Math.abs($.from-ot.a1)<=10?(ot.a1=Math.max(ot.a1,$.from+$.width),ot.bays.push({id:$.id,a0:$.from,a1:$.from+$.width})):F.push({a0:$.from,a1:$.from+$.width,firstId:$.id,nP:Math.max(2,Math.min(5,$.ward?.slidePanels||2)),bays:[{id:$.id,a0:$.from,a1:$.from+$.width}]})}let J=B.find($=>$.ward?.cornerKind==="sliding"&&$.ward?.leg==="A"&&$.ward?.cornerId);if(J&&J.ward?.cornerId){let $=J.ward.cornerId,ot=z+1<d?b[z+1]:d>=3?b[0]:void 0,st=z>0?b[z-1]:d>=3?b[d-1]:void 0,ft=!!(ot&&(ot.units||[]).some(Bt=>Bt.ward?.cornerId===$&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from<800)),Ut=!!(st&&(st.units||[]).some(Bt=>Bt.ward?.cornerId===$&&(Bt.ward?.leg==="B"||Bt.ward?.cornerPost)&&Bt.from+Bt.width>st.length-800)),Xt=J.depth??650;for(let Bt of F)ft&&Bt.a1>=P.length-20&&(Bt.a1=Math.max(Bt.a0+400,P.length-Xt)),Ut&&Bt.a0<=20&&(Bt.a0=Math.min(Bt.a1-400,Xt))}a.push(...F)}),a},gp=a=>a?vh().find(b=>b.bays.some(d=>d.id===a)):void 0,xp=a=>{let b=vs(),d=vh(),P=a?d.find(z=>z.bays.some(B=>B.id===a)):void 0;for(let z of d){let B=km(z.a0,z.a1,z.nP,z.bays,P&&z===P?a:null);for(let F=0;F<z.nP;F++){let J=z.firstId+"#s"+F;gn.current[J]={from:ar(gn.current[J],0),to:B[F]||0,t0:b,ms:900}}}ia()},ly=()=>{let a=[];for(let b of Jt.current.walls){let d=(b.units||[]).filter(B=>B.ward?.doorMode==="sliding"&&(B.ward.role==="wardrobe"||B.ward.role==="corner")).slice().sort((B,F)=>B.from-F.from),P=null,z=-1e9;for(let B of d){if(!P||B.from>z+2){P=B;let F=Math.max(2,Math.min(5,B.ward?.slidePanels||2));for(let J=0;J<F;J++)a.push(P.id+"#s"+J)}z=Math.max(z,B.from+B.width)}}return a},yp=()=>ly().some(a=>gn.current[a]&&gn.current[a].to!==0)||!!(l&&l.length),qs=()=>{if(yp()){Il();return}let a=n&&gp(n)?n:null;xp(a),c&&c()},Cl=()=>{qs();let a=[];Jt.current.walls.forEach((d,P)=>(d.units||[]).forEach(z=>{z.ward&&(z.ward.role==="wardrobe"||z.ward.role==="corner")&&!z.ward.cornerPost&&!z.ward.cornerBay&&a.push({wi:P,u:z})}));let b=a.find(d=>d.u.id===n)||a[0];b&&(r(b.wi,b.u.id),Vs(!0),Oi(!0),setTimeout(()=>{window.dispatchEvent(new CustomEvent("millcut-ward-edit",{detail:b.u.id})),setTimeout(()=>window.dispatchEvent(new CustomEvent("millcut-ward-inside",{detail:"visible"})),700)},80))},Il=()=>{let a=vs();for(let b of Object.keys(gn.current))gn.current[b]={from:ar(gn.current[b],0),to:0,t0:a,ms:900};ia(),ys(!1),u&&u()},Pl=(0,Y.useRef)(0),_h=(0,Y.useRef)(null),vs=()=>typeof performance<"u"?performance.now():Date.now(),ar=(a,b)=>{if(!a)return b;let d=(vs()-a.t0)/a.ms;return d>=1?a.to:a.from+(a.to-a.from)*Um(d)},ia=()=>{if(Pl.current)return;let a=()=>{Pl.current=0,ay(d=>d+1),[...Object.values(Nr.current),...Object.values(gn.current)].some(d=>vs()-d.t0<d.ms)&&(Pl.current=requestAnimationFrame(a))};Pl.current=requestAnimationFrame(a)};{let a=[...l||[]];o&&a.push("@"+o);let b=_h.current;if(b===null)_h.current=a;else if(b.join("|")!==a.join("|")){let d=vs(),P=$=>{let ot=[];for(let st of e.walls){let ft=(st.units||[]).find(Ut=>Ut.id===$);if(ft)try{Hm(e,ft,ft.width,As(ft,e.ceiling).height).forEach((Ut,Xt)=>ot.push($+"#"+Xt))}catch{}}return ot},z=$=>{let ot=new Set;for(let st of $)st.startsWith("@")?P(st.slice(1)).forEach(ft=>ot.add(ft)):ot.add(st);return ot},B=z(b),F=z(a),J=!1;for(let $ of F)B.has($)||(Nr.current[$]={from:ar(Nr.current[$],0),to:1,t0:d,ms:900},J=!0);for(let $ of B)F.has($)||(Nr.current[$]={from:ar(Nr.current[$],1),to:0,t0:d,ms:900},J=!0);_h.current=a,J&&ia()}}let vp=Object.keys(Nr.current).filter(a=>ar(Nr.current[a],0)>.001||Nr.current[a].to===1),Ll={};for(let a of vp)Ll[a]=ar(Nr.current[a],1);let _p={};for(let a of Object.keys(gn.current))_p[a]=ar(gn.current[a],0);let cy=[...new Set([...l||[],...vp])],zi=(0,Y.useMemo)(()=>Dr?_a(e,{legs:K,lights:G,inside:at,finishes:e.finishes,dark:rt,openId:o||null,openFronts:cy,openFrac:Ll,slideFrac:_p,seamsFor:pp,people:pt.on&&pt.figs.length?pt.figs:void 0,ledAlways:!1,hobOn:ut,fillCupboards:Mt}):null,[e,K,G,at,rt,Dr,o,l,pp,pt,ut,Mt,oy]),Re=(0,Y.useRef)(null),[bh,uy]=(0,Y.useState)({zone:"splash",fin:{on:!0,kind:"tiles",style:"metro"},label:"Tiles"}),[hy,bp]=(0,Y.useState)(!1),[v1,Mp]=(0,Y.useState)(null),Ys=(0,Y.useRef)(null),$s=(0,Y.useRef)(!1),Sp=(0,Y.useRef)(bh);Sp.current=bh,Re.current=zi;try{window.__wallPatches=zi?zi.wallPatches||[]:[]}catch{}let Ur=(0,Y.useRef)(!1),dy=zi?`${zi.bbox.map(Math.round).join(",")}|${e.ceiling}|${jt.w}x${jt.h}`:"",Jt=(0,Y.useRef)(e);Jt.current=e;let lr=(0,Y.useRef)(n);lr.current=n;let di=(0,Y.useRef)(!1),Mh=(0,Y.useRef)(!1);Mh.current=ir==="showroom",(0,Y.useEffect)(()=>{Ks.current()},[ir]);let wp=(0,Y.useRef)(!1);wp.current=!!i,(0,Y.useEffect)(()=>{Ks.current()},[i]);let Zs=(0,Y.useRef)("small"),[Js,fy]=(0,Y.useState)("small"),py=()=>{let a=Zs.current==="small"?"big":Zs.current==="big"?"off":"small";Zs.current=a,fy(a),Ks.current()},Jr=()=>{let a=or.current,b=Re.current;if(!a||!b)return;let d=a.getContext("2d");if(!d){a.dataset.fallback="1";let et=document.getElementById("view3d-fallback");et&&(et.hidden=!1,et.style.display="flex");return}let P=re.current.w,z=re.current.h,B=Wm(P,z,window.devicePixelRatio||1,di.current);(a.width!==Math.round(P*B)||a.height!==Math.round(z*B))&&(a.width=Math.round(P*B),a.height=Math.round(z*B)),d.setTransform(B,0,0,B,0,0),a.dataset.dpr=String(B),a.dataset.renderer=va.engine,a.dataset.toneMapping=va.toneMapping,a.dataset.colorSpace=va.outputColorSpace,a.dataset.lighting=va.lighting,a.dataset.draws=String((Number(a.dataset.draws)||0)+1),Wt.current||(so(q.current),Wt.current=uo(b,Jt.current,ro(b,Jt.current,P,z),P,z),si.current={...Wt.current}),Wt.current&&(a.dataset.camDist=String(Math.round(Wt.current.dist)),a.dataset.camHome=si.current?String(Math.round(si.current.dist)):""),window.__unitBoxOf=et=>Wt.current?cr(et,Wt.current):null,window.__aim=(et,ct,xt,Dt,$t,ue)=>{let It=b.segs.find(de=>de.wi===et);return It?(Wt.current={target:[It.a[0]+It.dir[0]*ct,It.a[1]+It.dir[1]*ct,xt],yaw:Math.atan2(It.n[1],It.n[0])+$t,elev:ue,dist:Dt},setTimeout(()=>Cn(),0),!0):!1},window.__windowDressProbe=()=>Jt.current.walls.flatMap((et,ct)=>(et.openings||[]).filter(xt=>xt.kind==="window").map(xt=>{let Dt=b.segs.find(oe=>oe.wi===ct),$t=Xi(Wt.current,re.current.w,re.current.h),ue=ei.current||ni.current!==1?{...$t,oy:ei.current,focal:$t.focal*ni.current}:$t,It=Dt?[[xt.from-200,xt.sill+xt.height+150],[xt.from+xt.width+200,xt.sill+xt.height+150],[xt.from-200,xt.sill-90],[xt.from+xt.width+200,xt.sill-90]].map(([oe,qe])=>oo(ue,[Dt.a[0]+Dt.dir[0]*oe,Dt.a[1]+Dt.dir[1]*oe,qe])):[],de=b.objs.flatMap(oe=>oe.faces).filter(oe=>oe.tag&&oe.tag.wi===ct&&/^Window dressing:/.test(oe.tag.label));return{wi:ct,pts:It,w:re.current.w,h:re.current.h,count:de.length,labels:[...new Set(de.map(oe=>oe.tag.label))],colours:[...new Set(de.map(oe=>oe.c))]}})),a.dataset.fov=String(Ae.current==="walk"?Zr.current:40),ze.current&&(a.dataset.walk=`${Math.round(ze.current.pos[0])},${Math.round(ze.current.pos[1])},${ze.current.yaw.toFixed(3)}`),ze.current||(ze.current=ec(b,Jt.current));let F=Ae.current==="orbit"?Xi(Wt.current,P,z):tc(ze.current,P,z,Zr.current),J=ei.current||ni.current!==1?{...F,oy:ei.current,focal:F.focal*ni.current}:F;{let et=Jt.current.walls.flatMap(xt=>xt.units||[])[0],ct=et&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.firstUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round((ct[1]+ct[3])/2):""}{let et=Jt.current.walls.filter(xt=>!!xt.isl).flatMap(xt=>xt.units||[])[0],ct=et&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.islUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round(ct[1]+(ct[3]-ct[1])*.12):""}{let et=lr.current,ct=et&&Ae.current==="orbit"&&Wt.current?cr(et,Wt.current):null;a.dataset.unitBox=ct?ct.map(xt=>Math.round(xt)).join(","):""}a.dataset.cam=J.pos.map(et=>Math.round(et)).join(","),a.dataset.fast=di.current?"1":"0";{let et=Jt.current.island;if(et&&et.kind==="island"&&Ae.current==="orbit"){let ct=et.rot*Math.PI/180,xt=Math.cos(ct),Dt=Math.sin(ct),$t=et.length/2,ue=oo(J,[et.x+xt*$t-Dt*560,-(et.y+Dt*$t+xt*560),420]);a.dataset.islPx=ue?ue.map(It=>Math.round(It)).join(","):""}else a.dataset.islPx=""}a.dataset.wire=mn.current?"1":"0";{let et=window.__probeUnit,ct=et&&Ae.current==="orbit"&&Wt.current?cr(et,Wt.current):null;et&&(a.dataset.probePx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round((ct[1]+ct[3])/2):"")}{let et=Jt.current;a.dataset.dressProps=String(Em(et).length),a.dataset.dressPend=String(wm(et).length),a.dataset.cupboardDress=String(b.objs.reduce((ct,xt)=>ct+xt.faces.filter(Dt=>Dt.cupboardDress).length,0)),a.dataset.fillCupboards=Nt.current?"1":"0"}a.dataset.ledAlpha=Pt.current.toFixed(3),a.dataset.mainFade=Kt.current.toFixed(3),a.dataset.hobOn=qt.current.hob.join(","),a.dataset.openFronts=qt.current.open.join(",");{let et=window.__probeTag;if(et){let ct=Dt=>et.startsWith("sw:")?Dt.part==="switch"&&Dt.label===et:et.startsWith("hob:")?Dt.unitId===et.slice(4):et.startsWith("front:")?(()=>{let $t=et.split(":");return Dt.part==="front"&&Dt.unitId===$t[1]&&Dt.front===Number($t[2])})():!1,xt="";for(let Dt of ui.current){if(!ct(Dt.tag)||Dt.pts.length<3)continue;let $t=Dt.pts.reduce((de,oe)=>de+oe[0],0)/Dt.pts.length,ue=Dt.pts.reduce((de,oe)=>de+oe[1],0)/Dt.pts.length,It=Ts(ui.current,$t,ue);if(It&&ct(It)){xt=Math.round($t)+","+Math.round(ue);break}}a.dataset.probeTagPx=xt}}{let et=Jt.current.walls.filter(xt=>xt.isl).flatMap(xt=>xt.units||[])[0],ct=et&&Jt.current.island&&Jt.current.island.kind!=="island"&&Ae.current==="orbit"&&Wt.current?cr(et.id,Wt.current):null;a.dataset.islUnitPx=ct?Math.round((ct[0]+ct[2])/2)+","+Math.round(ct[1]+(ct[3]-ct[1])*.12):""}Ae.current==="orbit"&&Wt.current&&(a.dataset.target=Wt.current.target.map(et=>Math.round(et)).join(",")+","+Math.round(Wt.current.dist)),a.dataset.shadows=String(Ve.current),a.dataset.shadowMode=hd(Jt.current);{let et=new Set(Jt.current.walls.filter(xt=>xt.isl).flatMap(xt=>(xt.units||[]).map(Dt=>Dt.id))),ct=b.objs.find(xt=>xt.unitId&&et.has(xt.unitId)&&xt.fwd&&(Jt.current.walls.find(Dt=>Dt.isl==="front"),!0));a.dataset.islFwd=ct&&ct.fwd?Math.round((Math.atan2(ct.fwd[1],ct.fwd[0])*180/Math.PI+360)%360)+"":""}let $=Wt.current&&si.current?Wt.current.yaw-si.current.yaw:0,ot=Ae.current==="orbit"&&!lr.current&&!!Wt.current&&!!si.current&&Wt.current.dist>si.current.dist*.7&&Wt.current.elev<1&&Math.abs(Math.sin($))>.8,st=typeof window<"u"&&window.innerWidth<600?.45:1,ft={contactAlways:!0,clipFloor:!0,fadeNear:ot,shadows:Ve.current/100*st,cutaway:Ae.current==="orbit",nice:!1,selected:lr.current,accent:Hn.draftCopper,dark:rt,lights:Jt.current.lights===!0||Kt.current>.001,level:(Jt.current.lights===!0?Ii(Jt.current):dt.current)/100*Kt.current,ledAlpha:Pt.current,fast:di.current,walk:Ae.current==="walk",wire:mn.current};if(!!Bi.current&&!mn.current)try{Bi.current.render(b,J,ft,P,z,B),a.dataset.glActive="1",a.dataset.glDrawCalls=String(Bi.current.drawCalls)}catch(et){a.dataset.glActive="0",a.dataset.glErr="render:"+(et?.message||String(et))}else a.dataset.glActive="0",ta.current&&(a.dataset.glErr=ta.current);let Xt=a.dataset.glActive==="1";Xt&&di.current?d.clearRect(0,0,P,z):ui.current=Es(d,b,J,Xt?{...ft,glOverlay:!0}:ft);{let et=qm;a.dataset.selOutline=et?et.length+":"+Math.round(Math.min(...et.map(ct=>ct[0])))+","+Math.round(Math.min(...et.map(ct=>ct[1])))+","+Math.round(Math.max(...et.map(ct=>ct[0])))+","+Math.round(Math.max(...et.map(ct=>ct[1]))):""}if($s.current&&Ys.current!==null&&d){let et=a.width/Math.max(1,a.clientWidth||a.width);d.save(),d.fillStyle="rgba(31,79,143,0.22)",d.strokeStyle="rgba(31,79,143,0.9)",d.lineWidth=3*et;for(let ct of ui.current)!ct.tag||ct.tag.part!=="wall"&&ct.tag.part!=="splash"||ct.tag.wi!==Ys.current||!ct.tag.wfZone||ct.pts.length<3||(d.beginPath(),ct.pts.forEach((xt,Dt)=>Dt?d.lineTo(xt[0],xt[1]):d.moveTo(xt[0],xt[1])),d.closePath(),d.fill(),d.stroke());d.restore()}a.__hits=ui.current,a.dataset.doorAnimMs=String(900),a.dataset.slideState=Object.keys(gn.current).map(et=>et+"="+ar(gn.current[et],0).toFixed(2)).join(","),a.dataset.openFrac=Object.keys(Ll).map(et=>et+"="+Ll[et].toFixed(2)).join(",");{let et=jo.current;if(et&&et.id==="view3d-wrap"&&!Ht&&!bt&&!h&&Ae.current==="orbit"&&et.clientWidth>0&&et.parentElement&&(Q.current?Q.current.clientHeight:0)>et.clientWidth*1.15){let xt=a.width/Math.max(1,a.clientWidth||et.clientWidth),Dt=1e9,$t=-1e9,ue=1e9,It=-1e9;for(let oe of ui.current)if(!(!oe.tag||!oe.tag.unitId))for(let qe of oe.pts)Dt=Math.min(Dt,qe[0]),$t=Math.max($t,qe[0]),ue=Math.min(ue,qe[1]),It=Math.max(It,qe[1]);let de=Q.current?Q.current.clientHeight:et.clientHeight;if($t>Dt&&It>ue&&de>0){let oe=et.clientWidth,qe=Math.round(Math.max(de*.45,Math.min(de*.6,oe*((It-ue)/($t-Dt))*1.12)));Tl.current=qe;let Tn=typeof window<"u"&&window.innerWidth<600?Math.max(qe,Math.min(361,Math.round(de-120))):qe;Math.abs(Tn-El.current)>3&&(El.current=Tn,rp(Tn))}}else El.current&&(El.current=0,rp(0))}if(a.__sizeLabs=[],wp.current&&!mn.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ct=Vm(b,J,Jt.current.ceiling,lr.current);{d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif";let xt=Ae.current==="walk",Dt=Zs.current==="big",$t=[],ue=[];if(ct.slice().sort((It,de)=>(de.unitId===lr.current?1:0)-(It.unitId===lr.current?1:0)||de.pxW-It.pxW).forEach(It=>{let de=d.measureText(It.text).width+12*et,oe=20*et,qe=It.x,Tn=It.y;if(!(qe<0||qe>J.w||Tn<0||Tn>J.h)){{let Ri=ui.current||[],oi=null;for(let zn=Ri.length-1;zn>=0;zn--){let An=Ri[zn].pts,ws=!1;for(let Vi=0,hr=An.length-1;Vi<An.length;hr=Vi++)An[Vi][1]>Tn!=An[hr][1]>Tn&&qe<(An[hr][0]-An[Vi][0])*(Tn-An[Vi][1])/(An[hr][1]-An[Vi][1]||1e-9)+An[Vi][0]&&(ws=!ws);if(ws){oi=Ri[zn].tag;break}}if(oi&&oi.unitId&&oi.unitId!==It.unitId||oi&&!oi.unitId&&oi.part==="wall")return}xt&&(qe-de/2<200*et&&Tn+oe/2>J.h-120*et||Zs.current!=="off"&&qe-de/2<(Dt?165:115)*et&&Tn-oe/2<(Dt?135:95)*et)||$t.some(Ri=>Math.abs(Ri[0]-qe)<Ri[2]+de/2+2&&Math.abs(Ri[1]-Tn)<Ri[3]+oe/2+1)||($t.push([qe,Tn,de/2,oe/2]),ue.push(It))}}),d.restore(),ct=ue,ct.length&&!ct.some(It=>/ x /.test(It.text))){let It=ct.reduce((de,oe)=>oe.pxW>de.pxW?oe:de);It.full&&(It.text=It.full)}}ct.sort((xt,Dt)=>xt.text.length-Dt.text.length),d.save(),d.font="bold "+Math.round(12*et)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",a.__sizeLabs=ct.map(xt=>({x:xt.x/et,y:xt.y/et,unitId:xt.unitId,text:xt.text})),window.__unitBoxOf=xt=>Wt.current?cr(xt,Wt.current):null,ct.forEach((xt,Dt)=>{let $t=d.measureText(xt.text).width+12*et,ue=20*et,It=xt.x-$t/2,de=xt.y-ue/2;if(d.fillStyle=rt?"rgba(20,20,20,.88)":"rgba(255,253,248,.94)",d.strokeStyle=rt?"rgba(255,255,255,.6)":"rgba(0,0,0,.45)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(It,de,$t,ue,6*et):d.rect(It,de,$t,ue),d.fill(),d.stroke(),d.fillStyle=rt?"#fff":"#222",d.fillText(xt.text,xt.x,xt.y+1*et),Dt===0){let oe=d.getTransform?d.getTransform().a:1;a.dataset.sizeProbe=Math.round((It+4*et)*oe)+","+Math.round(xt.y*oe)}}),d.restore(),a.dataset.sizeLabels=String(ct.length),a.dataset.sizeText=ct.slice(0,12).map(xt=>xt.text).join("|")}else try{delete a.dataset.sizeLabels,delete a.dataset.sizeText,delete a.dataset.sizeProbe}catch{}let Bt=()=>{let et=xh.current;if(!(!et||et===a)){for(let ct of Object.keys(a.dataset)){let xt=a.dataset[ct];et.dataset[ct]!==xt&&(et.dataset[ct]=xt)}for(let ct of Object.keys(et.dataset))ct in a.dataset||delete et.dataset[ct]}};{let et=Mh.current?[]:Gm(b,J),ct=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1;d.save(),d.font="bold "+Math.round(12*ct)+"px sans-serif",d.textAlign="center",d.textBaseline="middle",et.forEach(xt=>{let Dt=d.measureText("Boiler").width+12*ct,$t=20*ct;d.fillStyle="rgba(255,253,248,.94)",d.strokeStyle="rgba(0,0,0,.45)",d.lineWidth=1,d.fillRect(xt.x-Dt/2,xt.y-$t/2,Dt,$t),d.strokeRect(xt.x-Dt/2,xt.y-$t/2,Dt,$t),d.fillStyle="#1d1d1f",d.fillText("Boiler",xt.x,xt.y)}),d.restore(),a.__boilerLabs=et.map(xt=>({x:xt.x/ct,y:xt.y/ct,unitId:xt.unitId})),a.dataset.boilerLabels=String(et.length)}if(Ae.current==="walk"&&ze.current&&!mn.current){let et=a.clientWidth?a.width/a.clientWidth/Math.max(.01,d.getTransform?d.getTransform().a:1):1,ct=Zs.current;if(ct==="off"){d.restore?.(),Bt();return}let xt=ct==="small",Dt=a.clientWidth||360,$t=ze.current,ue=(xt?Math.min(100,Dt*.28):150)*et,It=(xt?Math.min(80,Dt*.22):120)*et,de=Dt>(a.clientHeight||0)?(Dt-64)*et-ue:10*et,oe=10*et,qe=b.bbox,Tn=(ue-16*et)/Math.max(1,qe[2]-qe[0]),Ri=(It-30*et)/Math.max(1,qe[3]-qe[1]),oi=Math.min(Tn,Ri),zn=Ce=>de+8*et+(Ce-qe[0])*oi,An=Ce=>oe+20*et+(Ce-qe[1])*oi;d.save(),d.fillStyle=rt?"rgba(20,20,20,.78)":"rgba(255,253,248,.88)",d.strokeStyle=rt?"rgba(255,255,255,.3)":"rgba(0,0,0,.25)",d.lineWidth=1,d.beginPath(),d.roundRect?d.roundRect(de,oe,ue,It,8):d.rect(de,oe,ue,It),d.fill(),d.stroke(),d.fillStyle=rt?"#eee":"#333",d.font=`bold ${Math.round(12*et)}px sans-serif`,d.textBaseline="top",xt||d.fillText("You are here",de+8*et,oe+4*et),d.strokeStyle=rt?"#ddd":"#444",d.lineWidth=2,d.beginPath(),b.segs.forEach(Ce=>{Ce.isl||(d.moveTo(zn(Ce.a[0]),An(Ce.a[1])),d.lineTo(zn(Ce.a[0]+Ce.dir[0]*Ce.len),An(Ce.a[1]+Ce.dir[1]*Ce.len)))}),d.stroke(),d.fillStyle=rt?"rgba(255,255,255,.35)":"rgba(0,0,0,.22)",b.segs.forEach(Ce=>{if(!Ce.isl)return;let Jl=600;d.beginPath(),d.moveTo(zn(Ce.a[0]),An(Ce.a[1])),d.lineTo(zn(Ce.a[0]+Ce.dir[0]*Ce.len),An(Ce.a[1]+Ce.dir[1]*Ce.len)),d.lineTo(zn(Ce.a[0]+Ce.dir[0]*Ce.len+Ce.n[0]*Jl),An(Ce.a[1]+Ce.dir[1]*Ce.len+Ce.n[1]*Jl)),d.lineTo(zn(Ce.a[0]+Ce.n[0]*Jl),An(Ce.a[1]+Ce.n[1]*Jl)),d.closePath(),d.fill()});let ws=zn($t.pos[0]),Vi=An($t.pos[1]),hr=Math.cos($t.yaw),ma=Math.sin($t.yaw),Gi=et;d.fillStyle="#d9480f",d.strokeStyle="#fff",d.lineWidth=2*Gi,d.beginPath(),d.moveTo(ws+hr*15*Gi,Vi+ma*15*Gi),d.lineTo(ws-hr*8*Gi-ma*9*Gi,Vi-ma*8*Gi+hr*9*Gi),d.lineTo(ws-hr*8*Gi+ma*9*Gi,Vi-ma*8*Gi-hr*9*Gi),d.closePath(),d.stroke(),d.fill(),d.restore()}Bt()},Dl=(0,Y.useRef)(0);(0,Y.useEffect)(()=>{let a=e.dress&&e.dress.led===!0?1:0,b=e.lights===!0?1:0;if(Math.abs(Pt.current-a)<.001&&Math.abs(Kt.current-b)<.001)return;let d=performance.now(),P=Pt.current,z=Kt.current;cancelAnimationFrame(Dl.current);let B=F=>{let J=Math.min(1,(F-d)/300);Pt.current=P+(a-P)*J,Kt.current=z+(b-z)*J,Jr(),J<1&&(Dl.current=requestAnimationFrame(B))};return Dl.current=requestAnimationFrame(B),()=>cancelAnimationFrame(Dl.current)},[e.dress&&e.dress.led,e.lights]);let Cn=()=>{na.current||(na.current=requestAnimationFrame(()=>{na.current=0,Jr()}))};Pr.current=Cn;let Ks=(0,Y.useRef)(Cn);Ks.current=Cn,(0,Y.useEffect)(()=>{let a=()=>Ks.current();return window.addEventListener("millcut-repaint",a),()=>window.removeEventListener("millcut-repaint",a)},[]),(0,Y.useEffect)(()=>{let a=hp.current;if(!dn||!a){dp(0);return}let b=()=>{dp(Math.round(a.getBoundingClientRect().height));let P=document.getElementById("unit-back-btn"),z=document.getElementById("open-unit-btn");sy((P?P.getBoundingClientRect().height+4:0)+(z?z.getBoundingClientRect().height+4:0))};if(b(),typeof ResizeObserver>"u")return;let d=new ResizeObserver(b);return d.observe(a),()=>d.disconnect()},[dn,!!_,n]),(0,Y.useEffect)(()=>{let a=Re.current;!a||Ur.current||!Wt.current||ki.current||(so(q.current),Wt.current=uo(a,Jt.current,ro(a,Jt.current,re.current.w,$r(re.current.w,re.current.h)),re.current.w,$r(re.current.w,re.current.h)),si.current={...Wt.current},Cn())},[dy]),(0,Y.useEffect)(()=>{Cn()},[zi,jt,yt,n,rt,Z,bt,Et,vt,p,cp,Gs,dn,Qn,Kn,Ht]),(0,Y.useEffect)(()=>{let a=jo.current;if(!a)return;let b=()=>{let z=Math.max(h?60:200,Math.round(a.clientWidth)),B=Math.max(h?60:200,Math.round(a.clientHeight));ny(F=>F.w===z&&F.h===B?F:{w:z,h:B})};b();let d=requestAnimationFrame(b),P=null;return typeof ResizeObserver<"u"?(P=new ResizeObserver(b),P.observe(a)):window.addEventListener("resize",b),()=>{cancelAnimationFrame(d),P?P.disconnect():window.removeEventListener("resize",b)}},[Dr,bt]),(0,Y.useEffect)(()=>{let a=Q.current;if(!a)return;let b=()=>{let P=window.innerWidth>=ph;if(Me(ot=>ot===P?ot:P),bt){le(ot=>ot.w===a.clientWidth&&ot.h===a.clientHeight?ot:{w:a.clientWidth,h:a.clientHeight});return}if(h){le(ot=>ot.w===a.clientWidth&&ot.h===a.clientHeight?ot:{w:a.clientWidth,h:a.clientHeight});return}let z=a.getBoundingClientRect().top+window.scrollY,B=document.getElementById("tab-bar"),F=window.visualViewport&&window.visualViewport.height||window.innerHeight,J=B&&getComputedStyle(B).display!=="none"&&!ya()?B.getBoundingClientRect().top:F,$=Math.round(Sn(Math.min(J,F)-(z-window.scrollY)-(ya()?30:10),P?420:300,4e3));le(ot=>ot.w===a.clientWidth&&ot.h===$?ot:{w:a.clientWidth,h:$})};b(),window.addEventListener("resize",b);let d=null;return typeof ResizeObserver<"u"&&(d=new ResizeObserver(b),d.observe(a),a.parentElement&&d.observe(a.parentElement),!bt&&!h&&document.body&&d.observe(document.body)),()=>{window.removeEventListener("resize",b),d&&d.disconnect()}},[bt,Dr,h]),(0,Y.useEffect)(()=>()=>{na.current&&cancelAnimationFrame(na.current),ki.current&&cancelAnimationFrame(ki.current)},[]),(0,Y.useEffect)(()=>{if(!h)return;Cn();let a=setTimeout(()=>{let b=jo.current;!Dr||!b||b.clientWidth<80||b.clientHeight<80?A&&A():Cn()},700);return()=>clearTimeout(a)},[h,Dr]),(0,Y.useEffect)(()=>()=>{me&&URL.revokeObjectURL(me.url)},[me]);let Ei=(a,b=700)=>{ki.current&&cancelAnimationFrame(ki.current);let d=Wt.current?{...Wt.current,target:[...Wt.current.target]}:a,P=performance.now(),z=B=>{let F=m1(Sn((B-P)/b,0,1));Wt.current={target:[Sl(d.target[0],a.target[0],F),Sl(d.target[1],a.target[1],F),Sl(d.target[2],a.target[2],F)],yaw:g1(d.yaw,a.yaw,F),elev:Sl(d.elev,a.elev,F),dist:Sl(d.dist,a.dist,F)},di.current=F<1,Jr(),ki.current=F<1?requestAnimationFrame(z):0};ki.current=requestAnimationFrame(z)},my=()=>{let a=ze.current;if(a){let b=[Math.cos(a.pitch)*Math.cos(a.yaw),Math.cos(a.pitch)*Math.sin(a.yaw),Math.sin(a.pitch)];Wt.current={target:[a.pos[0]+b[0]*1500,a.pos[1]+b[1]*1500,a.pos[2]+b[2]*1500],yaw:Math.atan2(-b[1],-b[0]),elev:Math.asin(Sn(-b[2],-1,1)),dist:1500}}Rt("orbit"),Ae.current="orbit"},cr=(a,b)=>{let d=Re.current;if(!d)return null;let P=d.units.get(a);if(!P)return null;let z=As(P.u,Jt.current.ceiling),B=Jt.current.walls[P.wi],F=d.segs.find(ct=>ct.wi===P.wi);if(!F)return null;let J=B&&tg(B.units||[],P.u)?{...z,height:jm(Jt.current.ceiling)-z.bottom}:z,{w:$,h:ot}=re.current,st=Xi(b,$,ot),ft={...st,oy:ei.current,focal:st.focal*ni.current},Ut=1e9,Xt=1e9,Bt=-1e9,et=-1e9;for(let ct of[P.u.from,P.u.from+P.u.width])for(let xt of[0,J.depth])for(let Dt of[J.bottom,J.bottom+J.height]){let $t=oo(ft,[F.a[0]+F.dir[0]*ct+F.n[0]*xt,F.a[1]+F.dir[1]*ct+F.n[1]*xt,Dt]);if(!$t)return null;Ut=Math.min(Ut,$t[0]),Bt=Math.max(Bt,$t[0]),Xt=Math.min(Xt,$t[1]),et=Math.max(et,$t[1])}return[Ut,Xt,Bt,et]},Ep=(a,b)=>{let{w:d,h:P}=re.current,z=Re.current&&Re.current.units.get(b);if(!z)return a;let B=rd(z.u.kind),F={...a,elev:B?Math.min(a.elev,.14):a.elev},J=P/2+ei.current,$=36,ot=P-Math.max(8,P-J-(J-$));for(let st=0;st<6;st++){let ft=cr(b,F);if(!ft)break;let Ut=Math.max((ft[2]-ft[0])/((nn?.6:.9)*d),(ft[3]-ft[1])/Math.max(60,2*Math.min(J-$,ot-J)*(nn?2*Math.min(J-$,ot-J)<240?.97:.86:.98)));if(!isFinite(Ut)||Ut<=0||(F={...F,dist:Math.max(600,Math.min(a.dist*(nn?3:1.05),F.dist*Ut))},Math.abs(Ut-1)<.03))break}return F},_1=a=>{for(let b of Jt.current.walls){let d=(b.units||[]).find(P=>P.id===a);if(d)return rd(d.kind)}return!1},Tp=(0,Y.useRef)(!1);(0,Y.useEffect)(()=>{!n&&!Si.current&&Fi("")},[n]);let Sh=a=>{let b=Re.current;if(!b)return;let d=Jm(b,a,Jt.current);if(!d)return;let{w:P,h:z}=re.current,B=!!a.unitId&&a.part!=="legs"&&a.part!=="plinth"&&Math.min(P,z)<500,F=B?Ep(d,a.unitId):d;ea.current=B?{id:a.unitId,f0:d}:null,rr(null),E.current=!1,Ae.current==="walk"&&my(),!Si.current&&Wt.current&&(Si.current={...Wt.current}),xs(!0),Fi(ey(Jt.current,a)),Ur.current=!0,Ei(F)};(0,Y.useEffect)(()=>{if(!o||Si.current&&ea.current&&ea.current.id===o)return;let a=Jt.current.walls.findIndex(d=>(d.units||[]).some(P=>P.id===o));if(a<0)return;let b=setTimeout(()=>Sh({part:"unit",unitId:o,wi:a,label:"",wide:!0}),30);return()=>clearTimeout(b)},[o]);let Ap=()=>{rr(null),E.current=!1;let a=Si.current||si.current;Si.current=null,xs(!1),Fi(""),a&&Ei(a),m&&m()},ra=()=>{Si.current=null,xs(!1),Fi(""),m&&m()},b1=()=>{let a=Re.current;a&&Ae.current!=="walk"&&(Si.current||(Ur.current=!0,rr(null),E.current=!1,so(q.current),Ei(uo(a,Jt.current,ro(a,Jt.current,re.current.w,$r(re.current.w,re.current.h)),re.current.w,$r(re.current.w,re.current.h)),600)))};At.current=a=>{let b=Jt.current;if(a==="main")s(b.lights===!0?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:b.lightLevel})||100});else if(a==="led"){let d=!Sm(b);s({dress:{...b.dress||{},led:d},lighting:{...b.lighting||{},underCab:d}})}else if(a==="pend"){let d=!Mm(b);s({dress:{...b.dress||{},pendants:d},lighting:{...b.lighting||{},pendants:d}})}};let gy=()=>{let a=Re.current;if(!a)return;let b=null;try{b=dg(Jt.current,re.current.w,re.current.h,a)?.orbit||null}catch{b=null}b&&(Ur.current=!0,Mh.current=!0,rr("showroom"),E.current=!0,Ei(b,600))},xy=a=>{let b=Re.current;b&&(Ur.current=!0,rr(a),E.current=!0,Ei($m(b,Jt.current,a,re.current.w,re.current.h),600))},Nl=()=>{rr(null),E.current=!1,Si.current=null,xs(!1),Fi("");let a=Re.current;if(a){if(Ae.current==="walk"){ze.current=ec(a,Jt.current),Zr.current=ba,Jr();return}so(q.current),si.current=uo(a,Jt.current,ro(a,Jt.current,re.current.w,$r(re.current.w,re.current.h)),re.current.w,$r(re.current.w,re.current.h)),Ur.current=!1,Ei(si.current)}},yy=()=>{let a=Jt.current,b=ng(a).filter(P=>Qm(P.unit.kind)&&P.unit.kind!=="filler"),d=b.find(P=>P.unit.id===lr.current)||b[0];if(!d){nt("Add a base unit first, then Look under shows its legs.");return}nt(""),Sh({part:"legs",unitId:d.unit.id,wi:d.wi,label:""})},In=(0,Y.useRef)(new Map),tn=(0,Y.useRef)(null),wh=(0,Y.useRef)(null),Hi=(0,Y.useRef)(0),Eh=(0,Y.useRef)({vx:0,vy:0,t:0,x:0,y:0}),_s=(0,Y.useRef)(0),sa=a=>{let b=or.current.getBoundingClientRect();return{x:a.clientX-b.left,y:a.clientY-b.top}},Rp=a=>{let b=Re.current;if(!b)return a;let d=1500,P=b.bbox;return[Sn(a[0],P[0]-d,P[2]+d),Sn(a[1],P[1]-d,P[3]+d),Sn(a[2],0,Jt.current.ceiling)]},Ul=(a,b,d,P)=>{let z=Xi({...a,target:b},re.current.w,re.current.h),B=a.dist/(z.focal*ni.current);return Rp([b[0]-z.r[0]*d*B+z.u[0]*P*B,b[1]-z.r[1]*d*B+z.u[1]*P*B,b[2]-z.r[2]*d*B+z.u[2]*P*B])},Cp=(a,b,d,P,z,B)=>{let F=re.current.w,J=re.current.h,$=Xi({...a,target:b,dist:d},F,J),ot=z-F/2,st=B-J/2-ei.current,ft=(d-P)/($.focal*ni.current);return Rp([b[0]+($.r[0]*ot-$.u[0]*st)*ft,b[1]+($.r[1]*ot-$.u[1]*st)*ft,b[2]+($.r[2]*ot-$.u[2]*st)*ft])},Fl=()=>{let a=Wt.current;if(!a)return null;let b=Xi(a,re.current.w,re.current.h);return ei.current||ni.current<1?{...b,oy:ei.current,focal:b.focal*ni.current}:b},Ip=(a,b)=>{Eh.current={vx:0,vy:0,t:0,x:a.x,y:a.y},tn.current={x:a.x,y:a.y,t:performance.now(),moved:b,o:Wt.current?{...Wt.current}:void 0,k:ze.current?{...ze.current,pos:[...ze.current.pos]}:void 0}},vy=()=>{let a=[...In.current.values()];if(a.length<2)return;let b=Wt.current;tn.current={x:0,y:0,t:performance.now(),moved:!0,pinch:{d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,dist:b?b.dist:3e3,fov:Zr.current,target:b?[...b.target]:[0,0,0]}}},_y=a=>{ki.current&&(cancelAnimationFrame(ki.current),ki.current=0),Hi.current&&(cancelAnimationFrame(Hi.current),Hi.current=0,di.current=!1),Ur.current=!0,rr(null),E.current=!1;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}let b=sa(a);if(In.current.set(a.pointerId,b),di.current=!0,St.current&&(clearTimeout(St.current),St.current=0),Ot.current=!1,In.current.size===1&&a.pointerType!=="mouse"&&(St.current=window.setTimeout(()=>{St.current=0;let d=tn.current;d&&!d.moved&&!d.grab&&In.current.size===1&&Qt(b.x,b.y)&&(Ot.current=!0,tn.current=null)},550)),In.current.size===1){Ip(b,!1);let d=D&&Ae.current==="orbit"&&Wt.current?Ts(ui.current,b.x,b.y):null;if(d&&tn.current&&(d.part==="shelf"||d.part==="divider"||d.part==="seam")&&d.unitId===n){let P=Re.current,z=Xi(Wt.current,re.current.w,re.current.h),B=Wt.current.dist/(z.focal*ni.current),F=0;if(d.part==="shelf"||d.part==="seam")F=-B/Math.max(.35,z.u[2]);else{let $=P.units.get(d.unitId),ot=$?$.seg:null,st=ot&&Math.hypot(ot.dx,ot.dy)||1,ft=ot?(z.r[0]*ot.dx+z.r[1]*ot.dy)/st:0;F=Math.abs(ft)<.25?0:B/ft}let J=D("start",d);J!=null&&(tn.current.grab={tag:d,v0:J,k:F,axis:d.part==="divider"?"x":"z"},F||tt("Turn the view to face the unit to move this divider"),a.preventDefault&&a.preventDefault())}if(tn.current&&!tn.current.grab&&N&&n&&Ae.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let P=Ts(ui.current,b.x,b.y),z=cr(n,Wt.current),B=!!P&&!P.unitId&&(P.label==="Island"||P.label==="Peninsula")&&Jt.current.walls.some(F=>!!F.isl&&(F.units||[]).some(J=>J.id===n));if(P&&(P.unitId===n||B)&&N.ok(n)){let F=Jt.current.walls.flatMap(ft=>ft.units||[]).find(ft=>ft.id===n),J=F&&(F.kind==="wall"||F.kind==="wfiller")?1800:450,$=Fl(),ot=null,st=J;if($)for(let ft of[450,J,900,1400,1800,2e3]){let Ut=Ma($,b.x,b.y,ft);if(Ut){ot=Ut,st=ft;break}}tn.current.mv={p0:ot||[0,0],sx:b.x,sy:b.y,on:!1,z:st,screen:!ot}}}if(tn.current&&!tn.current.grab&&!tn.current.mv&&Vt.current.on&&Ae.current==="orbit"&&Wt.current&&!(a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey))){let P=Ts(ui.current,b.x,b.y),z=P&&P.part==="person"&&P.unitId?Vt.current.figs.find(B=>"person:"+B.id===P.unitId):null;if(z){let B=Fl(),F=z.h*.5,J=B?Ma(B,b.x,b.y,F):null;J&&(tn.current.fig={id:z.id,p0:J,x0:z.x,y0:z.y,z:F,sx:b.x,sy:b.y,on:!1})}}a.pointerType==="mouse"&&(a.button===2||a.button===1||a.shiftKey)&&tn.current&&(tn.current.pan=!0)}else vy()},Pp=(0,Y.useRef)(0),by=a=>{if(!In.current.has(a.pointerId))return;if(typeof window<"u"&&window.innerWidth<600){let B=performance.now();if(B-Pp.current<16)return;Pp.current=B}let b=sa(a);St.current&&tn.current&&tn.current.moved&&(clearTimeout(St.current),St.current=0),In.current.set(a.pointerId,b);let d=tn.current;if(!d)return;if(In.current.size>=2&&d.pinch){let B=[...In.current.values()],F=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y)||1,J=F/d.pinch.d;if(Ae.current==="orbit"&&Wt.current){let $=Re.current,ot=Wt.current,st=Sn(d.pinch.dist/J,350,$.radius*6+4e3),ft=Cp(ot,d.pinch.target,d.pinch.dist,st,d.pinch.mx,d.pinch.my);ot.dist=st;let Ut=(B[0].x+B[1].x)/2-d.pinch.mx,Xt=(B[0].y+B[1].y)/2-d.pinch.my;ot.target=Ul(ot,ft,Ut,Xt)}else if(ze.current&&Re.current){let $=d.pinch.last??d.pinch.d;yh.current(ze.current,Re.current,(F-$)*6),d.pinch.last=F,Zr.current=ba}Cn();return}let P=b.x-d.x,z=b.y-d.y;if(d.fig){if(!d.fig.on&&Math.hypot(b.x-d.fig.sx,b.y-d.fig.sy)<6)return;d.fig.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let B=Fl(),F=B?Ma(B,b.x,b.y,d.fig.z):null,J=Re.current;if(F&&J){let $=Math.round(d.fig.x0+(F[0]-d.fig.p0[0])),ot=Math.round(d.fig.y0-(F[1]-d.fig.p0[1]));if(Nm(J,$,ot,e.ceiling,150)){let st=Vt.current;Vt.current={...st,figs:st.figs.map(ft=>ft.id===d.fig.id?{...ft,x:$,y:ot}:ft)},xe(Vt.current)}}return}if(d.mv&&N){if(!d.mv.on&&Math.hypot(b.x-d.mv.sx,b.y-d.mv.sy)<6)return;d.mv.on=!0,d.moved=!0,a.preventDefault&&a.preventDefault();let B=Fl(),F=null;if(d.mv.screen||!B){let J=lr.current,$=Re.current,ot=J&&$?$.units.get(J):void 0,st=ot&&$?$.segs.find(ft=>ft.wi===ot.wi):void 0;if(B&&st&&ot){let ft=ot.u.from+ot.u.width/2,Ut=As(ot.u,Jt.current.ceiling),Xt=Ut.bottom+Ut.height/2,Bt=oo(B,[st.a[0]+st.dir[0]*ft,st.a[1]+st.dir[1]*ft,Xt]),et=oo(B,[st.a[0]+st.dir[0]*(ft+100),st.a[1]+st.dir[1]*(ft+100),Xt]);if(Bt&&et){let ct=et[0]-Bt[0],xt=et[1]-Bt[1],Dt=Math.hypot(ct,xt)||1,$t=((b.x-d.mv.sx)*ct+(b.y-d.mv.sy)*xt)/Dt*(100/Dt);F=N.move(st.dir[0]*$t,-st.dir[1]*$t)}}}else{let J=Ma(B,b.x,b.y,d.mv.z||450);J&&(F=N.move(J[0]-d.mv.p0[0],-(J[1]-d.mv.p0[1])))}F!==null&&tt(F),Cn();return}if(d.grab){if(!d.moved&&Math.hypot(P,z)>4&&(d.moved=!0),!d.moved||!d.grab.k||!D)return;let B=d.grab.v0+(d.grab.axis==="z"?z:P)*d.grab.k,F=D("move",d.grab.tag,B);F!=null&&tt(d.grab.tag.part==="seam"?se(d.grab.tag,F):`${d.grab.axis==="z"?"Shelf":"Divider"} at ${Math.round(F)} mm${d.grab.axis==="z"?" from the bottom":" from the left"}`);return}if(!d.moved&&Math.hypot(P,z)>8&&(d.moved=!0),!!d.moved){if(di.current=!0,d.pan&&Ae.current==="orbit"&&Wt.current&&d.o)Wt.current.target=Ul(Wt.current,d.o.target,P,z);else if(Ae.current==="orbit"&&Wt.current&&d.o){Wt.current.yaw=d.o.yaw-P*Qx,Wt.current.elev=Sn(d.o.elev+z*jx,ty,jf),Zp();let B=performance.now(),F=Eh.current;if(F.t&&B-F.t>0){let J=B-F.t;F.vx=F.vx*.5+(b.x-F.x)/J*.5,F.vy=F.vy*.5+(b.y-F.y)/J*.5}F.t=B,F.x=b.x,F.y=b.y}else ze.current&&d.k&&(ze.current.yaw=d.k.yaw+P*.005,ze.current.pitch=Sn(d.k.pitch+z*.004,-1.1,1.1));Cn()}},Ol=(0,Y.useRef)(()=>{});Ol.current=(a,b=!1)=>{let d=Jt.current,P=Sp.current,z=fm(d.finishes),B=$=>{let ot=ga(d,$);if(P.paint)return(ot.paint||"").toLowerCase()===P.paint.toLowerCase();let st=ot.zones?.[P.zone];return!!st&&st.on!==!1&&!!P.fin&&st.kind===P.fin.kind&&(st.style||"")===(P.fin.style||"")&&(st.grout||"")===(P.fin.grout||"")},F=b&&a.every($=>B(d.walls[$])),J=d.walls.map(($,ot)=>{if(!a.includes(ot))return $.wallFin?$:{...$,wallFin:{...ga(d,$)}};let st=$h(d,$,P.zone,{paint:P.paint,fin:P.fin});b&&(F&&!st.removed||!F&&st.removed)&&(st=$h(d,{...$,wallFin:st.fin},P.zone,{paint:P.paint,fin:P.fin}));let ft={...st.fin,src:z};if(!P.paint&&P.fin&&ft.zones&&ft.zones[P.zone]){let Ut={...ft.zones[P.zone]};["height","width","from"].forEach(Xt=>{P.fin[Xt]!==void 0&&(Ut[Xt]=P.fin[Xt])}),ft.zones={...ft.zones,[P.zone]:Ut}}return{...$,wallFin:ft}});s({walls:J})};let Lp=(a,b)=>{let d=or.current,P=d?d.width/Math.max(1,d.getBoundingClientRect().width):1,z=(F,J,$)=>{let ot=!1;for(let st=0,ft=F.length-1;st<F.length;ft=st++){let[Ut,Xt]=F[st],[Bt,et]=F[ft];Xt>$!=et>$&&J<(Bt-Ut)*($-Xt)/(et-Xt)+Ut&&(ot=!ot)}return ot},B=ui.current;for(let F=B.length-1;F>=0;F--){let J=B[F].tag;if(J&&(J.part==="wall"||J.part==="splash")&&J.wfZone&&J.wi!==void 0&&J.wi>=0&&B[F].pts.length>=3&&!Jt.current.walls[J.wi]?.isl&&z(B[F].pts,a*P,b*P))return J.wi}return null},My=(a,b)=>{mp.current=[a,b];let d=Ts(ui.current,a,b);if($s.current){let B=Lp(a,b);B!==null&&(d={part:"wall",wi:B,label:""})}if($s.current&&d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&!Jt.current.walls[d.wi]?.isl){Ol.current([d.wi]);return}if(d&&d.part==="person")return;if(d&&d.part==="switch"){At.current(d.label.replace("sw:",""));return}if(d&&d.unitId&&d.part==="front"&&d.front!==void 0){let B=Jt.current.walls.flatMap(F=>F.units||[]).find(F=>F.id===d.unitId);if(B&&B.ward&&B.ward.doorMode==="sliding"){for(let st of Object.keys(gn.current)){if(gn.current[st].to===0||st===B.id+"#s"+d.front)continue;let ft=mp.current;if(!ft)break;let Ut=(or.current?.__hits||[]).filter(Bt=>Bt.tag&&Bt.tag.unitId===st.slice(0,st.lastIndexOf("#s"))&&Bt.tag.part==="front"&&"#s"+Bt.tag.front===st.slice(st.lastIndexOf("#s"))&&Bt.pts.length>=3),Xt=Bt=>{let et=!1;for(let ct=0,xt=Bt.length-1;ct<Bt.length;xt=ct++){let[Dt,$t]=Bt[ct],[ue,It]=Bt[xt];$t>ft[1]!=It>ft[1]&&ft[0]<(ue-Dt)*(ft[1]-$t)/(It-$t)+Dt&&(et=!et)}return et};if(Ut.some(Bt=>Xt(Bt.pts))){gn.current[st]={from:ar(gn.current[st],1),to:0,t0:vs(),ms:900},ia(),r(d.wi,d.unitId);return}}let F=B.id+"#s"+d.front,J=ar(gn.current[F],0),$=gn.current[F]?gn.current[F].to:0,ot=0;if($===0)ot=1;else if($>0){let st=vh().find(ft=>ft.firstId===B.id);if(st){let ft=Fm(st.a0,st.a1,st.nP),Ut=Number(d.front),Xt=-Om(ft,Ut);Bm(ft,Ut,Xt,st.a0,st.a1)!==0&&(ot=-1)}}gn.current[F]={from:J,to:ot,t0:vs(),ms:900},ia(),r(d.wi,d.unitId);return}}if(d&&d.unitId){let B=Re.current&&Re.current.units.get(d.unitId);B&&B.u.kind==="hob"&&wt(F=>F.includes(d.unitId)?F.filter(J=>J!==d.unitId):[...F,d.unitId])}if(d&&d.part==="wall"&&d.wi!==void 0&&d.wi>=0&&Jt.current.walls[d.wi]?.isl){let B=Jt.current.walls.map((F,J)=>[F,J]).filter(([F])=>!!F.isl&&(F.units||[]).length);if(B.length){let[F,J]=B.find(([,$])=>$===d.wi)||B[0];Tp.current=!0,r(J,F.units[0].id,void 0);return}}if(!d||d.part==="wall"){if(lr.current&&!x&&Ae.current==="orbit"){ra();return}Ht||Oe("peek");return}let P=d.wi!==void 0&&d.wi>=0&&!!(Jt.current.walls[d.wi]&&Jt.current.walls[d.wi].isl);if(d.unitId&&r(d.wi,d.unitId,d.part==="front"?d.front:void 0),Tp.current=P,P)return;if(!d.unitId){Sh(d);return}if(Ur.current=!0,Fi(ey(Jt.current,d)),!(typeof window<"u"&&window.innerWidth<ph)){let B=d.unitId;setTimeout(()=>Sy(B),420)}},Sy=a=>{let b=Wt.current;if(!b||Ae.current!=="orbit"||ki.current)return;let d=cr(a,b);if(!d)return;let{w:P}=re.current,z=re.current.h/2+ei.current,B=40,F=2*z-12;try{let Ut=document.getElementById("unit-pop"),Xt=or.current;if(Ut&&Xt){let Bt=Ut.getBoundingClientRect().top-Xt.getBoundingClientRect().top-8;Bt>B+40&&(F=Math.min(F,Bt))}}catch{}let J=(d[0]+d[2])/2,$=(d[1]+d[3])/2;if(!(d[2]<12||d[0]>P-12||d[3]<B||d[1]>F||J<.1*P||J>.9*P||d[3]>F+4||d[1]<B-4&&d[3]-d[1]<F-B))return;if(d[3]>F&&d[1]-(d[3]-F)>=B&&d[2]>=12&&d[0]<=P-12&&J>=.1*P&&J<=.9*P){Ei({...b,target:Ul(b,b.target,0,F-d[3])},450);return}let st=P/2-J,ft=Math.min(Math.max(z-$,-.5*(F-B)),.5*(F-B));Ei({...b,target:Ul(b,b.target,st,ft)},450)},wy=()=>{if(Ae.current==="walk"&&ze.current&&Re.current){let d=ze.current,P=d.pos[0]+Math.cos(d.yaw)*900,z=d.pos[1]+Math.sin(d.yaw)*900;id(Re.current,Jt.current,P,z)&&(ze.current={...d,pos:[P,z,d.pos[2]]},Jr());return}let a=Wt.current,b=si.current;!a||!b||Ei({...a,dist:a.dist<b.dist*.3?b.dist:a.dist*.5},350)},Ey=(a,b)=>{Hi.current&&cancelAnimationFrame(Hi.current);let d=Math.max(-2.5,Math.min(2.5,a)),P=Math.max(-2.5,Math.min(2.5,b)),z=performance.now();di.current=!0;let B=F=>{let J=Wt.current,$=Math.min(40,F-z);if(z=F,!J||Ae.current!=="orbit"){Hi.current=0,di.current=!1;return}J.yaw-=d*$*Qx,J.elev=Sn(J.elev+P*$*jx,ty,jf),Zp();let ot=Math.exp(-$/260);if(d*=ot,P*=ot,Jr(),Math.hypot(d,P)<.02){Hi.current=0,di.current=!1,Cn();return}Hi.current=requestAnimationFrame(B)};Hi.current=requestAnimationFrame(B)},Dp=a=>{if(St.current&&(clearTimeout(St.current),St.current=0),Ot.current){Ot.current=!1,In.current.delete(a.pointerId),tn.current=null;return}if(a.pointerType==="mouse"&&a.button===2&&tn.current&&!tn.current.moved&&In.current.size===1){let F=sa(a);In.current.delete(a.pointerId),tn.current=null,Qt(F.x,F.y);return}let b=In.current.size;In.current.delete(a.pointerId),In.current.size===0&&di.current&&(di.current=!1,Cn());let d=tn.current;if(b>=2){let F=[...In.current.values()];F.length===1?Ip(F[0],!0):tn.current=null;return}if(tn.current=null,d&&d.fig&&d.fig.on){td(Vt.current);return}if(d&&d.mv&&d.mv.on&&N){N.end(a.type!=="pointercancel"),setTimeout(()=>tt(""),1500);return}if(d&&!d.grab&&d.moved&&!d.pan&&!d.pinch&&b===1&&Ae.current==="orbit"&&Wt.current&&a.type!=="pointercancel"){let F=Eh.current;performance.now()-F.t<90&&Math.hypot(F.vx,F.vy)>.25&&Ey(F.vx,F.vy)}if(d&&d.grab&&D){D("end",d.grab.tag),setTimeout(()=>tt(""),1200),!d.moved&&a.type!=="pointercancel"&&D("pick",d.grab.tag);return}if(!d||d.pan||d.moved||performance.now()-d.t>450||a.type==="pointercancel")return;let P=sa(a),z=performance.now(),B=wh.current;if(B&&z-B.t<320&&Math.hypot(P.x-B.x,P.y-B.y)<30){wh.current=null,_s.current&&(clearTimeout(_s.current),_s.current=0),wy();return}wh.current={x:P.x,y:P.y,t:z},_s.current&&clearTimeout(_s.current),_s.current=window.setTimeout(()=>{_s.current=0,My(P.x,P.y)},260)};(0,Y.useEffect)(()=>{let a=or.current;if(!a)return;let b=d=>{if(d.preventDefault(),Ae.current==="orbit"&&Wt.current){let P=Wt.current,z=a.getBoundingClientRect(),B=Sn(P.dist*Math.exp(d.deltaY*.0012),350,4e4);P.target=Cp(P,P.target,P.dist,B,d.clientX-z.left,d.clientY-z.top),P.dist=B}else ze.current&&Re.current&&(yh.current(ze.current,Re.current,-d.deltaY*2.5),Zr.current=ba);Ks.current()};return a.addEventListener("wheel",b,{passive:!1}),()=>a.removeEventListener("wheel",b)},[Dr]),(0,Y.useEffect)(()=>{let a=or.current;if(!a)return;let b=d=>{d.cancelable&&d.preventDefault()};return a.addEventListener("touchmove",b,{passive:!1}),a.addEventListener("gesturestart",b,{passive:!1}),a.addEventListener("gesturechange",b,{passive:!1}),()=>{a.removeEventListener("touchmove",b),a.removeEventListener("gesturestart",b),a.removeEventListener("gesturechange",b)}},[Dr]),(0,Y.useEffect)(()=>()=>{Hi.current&&cancelAnimationFrame(Hi.current)},[]);let Bl=(0,Y.useRef)(0);yh.current=(a,b,d)=>kl(a,b,d);let kl=(a,b,d)=>{let P=(B,F)=>id(b,Jt.current,B,F),z=!P(a.pos[0],a.pos[1]);for(let B of[1,.5,.25]){let F=d*B,J=[[Math.cos(a.yaw)*F,Math.sin(a.yaw)*F],[Math.cos(a.yaw)*F,0],[0,Math.sin(a.yaw)*F],...[.5,-.5,1,-1].map($=>[Math.cos(a.yaw+$)*F*.8,Math.sin(a.yaw+$)*F*.8])];for(let $=0;$<J.length;$++){let[ot,st]=J[$];if(Math.abs(ot)+Math.abs(st)<.01)continue;let ft=a.pos[0]+ot,Ut=a.pos[1]+st;if(P(ft,Ut)||z&&!P(a.pos[0],a.pos[1])&&Math.hypot(ot,st)>0){if($>0&&$<=2&&d>0){let Bt=Math.atan2(st,ot)-a.yaw;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),a.yaw+=Bt*.5}return a.pos=[ft,Ut,a.pos[2]],!0}}}for(let B of[1.5,-1.5,2.2,-2.2,Math.PI]){let F=d*.6,J=Math.cos(a.yaw+B)*F,$=Math.sin(a.yaw+B)*F;if(P(a.pos[0]+J,a.pos[1]+$))return a.pos=[a.pos[0]+J,a.pos[1]+$,a.pos[2]],a.yaw+=B*.5,!0}return!1},Ty=()=>{if(Bl.current)return;let a=performance.now(),b=d=>{let P=Math.min(.05,(d-a)/1e3);a=d;let z=ze.current,B=Re.current;if(!z||!B||Lr.current.size===0){Bl.current=0;return}Lr.current.has("left")&&(z.yaw+=1.5*P),Lr.current.has("right")&&(z.yaw-=1.5*P);let F=(Lr.current.has("fwd")?1:0)-(Lr.current.has("back")?1:0);F&&kl(z,B,1e3*P*F),Jr(),Bl.current=requestAnimationFrame(b)};Bl.current=requestAnimationFrame(b)},oa=(a,b)=>{if(b){let d=ze.current;d&&Re.current&&Ae.current==="walk"&&!Lr.current.has(a)&&(a==="left"?d.yaw+=.2:a==="right"?d.yaw-=.2:a==="fwd"?kl(d,Re.current,250):a==="back"&&kl(d,Re.current,-380),Jr()),Lr.current.add(a),Ty()}else Lr.current.delete(a)},zl=(a,b)=>{let P={ArrowUp:"fwd",w:"fwd",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"}[a.key];!P||Ae.current!=="walk"||(a.preventDefault(),oa(P,b))},Th=(0,Y.useRef)(zl);Th.current=zl,(0,Y.useEffect)(()=>{if(yt!=="walk")return;let a=P=>{let z=P.target;return!!z&&(z.tagName==="INPUT"||z.tagName==="TEXTAREA"||z.tagName==="SELECT"||z.isContentEditable||z.tagName==="CANVAS")},b=P=>{a(P)||Th.current(P,!0)},d=P=>{a(P)||Th.current(P,!1)};return window.addEventListener("keydown",b),window.addEventListener("keyup",d),()=>{window.removeEventListener("keydown",b),window.removeEventListener("keyup",d),Lr.current.clear()}},[yt]);let Ay=a=>{a!==yt&&(Fi(""),xs(!1),Si.current=null,a==="walk"&&Re.current&&!ze.current&&(ze.current=ec(Re.current,Jt.current)),Rt(a))},M1=()=>{!zi||!Wt.current||(Je(!0),setTimeout(()=>{try{let z=document.createElement("canvas");z.width=2400,z.height=1630;let B=z.getContext("2d"),F=_a(e,{legs:K,lights:G,inside:!1,finishes:e.finishes,dark:!1,fillCupboards:Mt}),J=yt==="orbit"?Xi(Wt.current,2400,1500):tc(ze.current,2400,1500,Zr.current),$={contactAlways:!0,shadows:Ve.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:Hn.copperBtn,dark:!1,lights:G,level:Z/100,scale:2},ot=!1;if(Bi.current&&!mn.current)try{let ft=Bi.current.capture(F,J,$,2400,1500);B.drawImage(ft,0,0,2400,1500),Es(B,F,J,{...$,glOverlay:!0,glKeep:!0}),ot=!0,requestAnimationFrame(()=>Pr.current&&Pr.current())}catch{ot=!1}ot||Es(B,F,J,$),window.__millcutPicGl=ot,B.fillStyle="#ffffff",B.fillRect(0,1500,2400,130),B.fillStyle="#151515",B.font="700 40px -apple-system, Segoe UI, Roboto, Arial, sans-serif";let st=[e.customer.trim(),e.room.trim()].filter(Boolean).join(" \xB7 ")||"Kitchen design";B.fillText(st,40,1552),B.font="400 28px -apple-system, Segoe UI, Roboto, Arial, sans-serif",B.fillStyle="#555",B.fillText(`Fronts: ${ao(e.finishes,"fronts")} \xB7 Worktop: ${ao(e.finishes,"worktop")}${e.finishes&&e.finishes.splashback&&e.finishes.splashback!=="none"?` \xB7 Splashback: ${ao(e.finishes,"splashback")}`:""} \xB7 ${K?"Legs":"Plinth"}${G?` \xB7 Lights ${Z}%`:""}`,40,1596),B.textAlign="right",B.font="700 30px -apple-system, Segoe UI, Roboto, Arial, sans-serif",B.fillStyle=Hn.copperBtn,B.fillText("Millcut",2360,1552),B.font="400 24px -apple-system, Segoe UI, Roboto, Arial, sans-serif",B.fillStyle="#777",B.fillText(new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),2360,1594),z.toBlob(ft=>{if(Je(!1),!ft){nt("Sorry, this phone couldn't make the picture.");return}let Ut=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";Zt({url:URL.createObjectURL(ft),blob:ft,name:`millcut-${Ut}.png`}),window.__millcutPic={blob:ft,name:`millcut-${Ut}.png`},nt("")},"image/png")}catch{Je(!1),nt("Sorry, this phone couldn't make the picture.")}},30))},aa=()=>{let a=or.current;if(!a||!zi||!Wt.current||Ge)return;let d=Math.max(200,a.clientWidth||jt.w),P=Math.max(150,a.clientHeight||jt.h),B=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches?1500:2400,F=Math.min(2,B/Math.max(d,P)),J=Math.round(d*F),$=Math.round(P*F),ot=yt==="orbit"?Xi({...Wt.current},J,$):tc({...ze.current},J,$,Zr.current),st={legs:K,lights:G,inside:!1,finishes:e.finishes,dark:!1,openId:o||null,openFronts:l,fillCupboards:Mt},ft=++Bn.current,Ut=bg(e,md(K,G,Mt));hn.current={cam:ot,W:J,H:$,opts:st,dopts:{contactAlways:!0,shadows:Ve.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:Hn.copperBtn,dark:!1,lights:G,level:Z/100,scale:F},extra:md(K,G,Mt)},Rr(!0),nt("");let Xt=()=>{Bn.current===ft&&(Rr(!1),nt("Sorry, this phone couldn't make the render. Try a smaller window."))};requestAnimationFrame(()=>setTimeout(()=>{if(Bn.current!==ft)return;let Bt;try{Bt=_a(e,st)}catch{Xt();return}setTimeout(()=>{if(Bn.current===ft)try{let et=document.createElement("canvas");et.width=J,et.height=$;let ct=et.getContext("2d");if(!ct){Xt();return}let xt={contactAlways:!0,shadows:Ve.current/100,cutaway:yt==="orbit",nice:!0,render:!0,selected:null,accent:Hn.copperBtn,dark:!1,lights:G,level:Z/100,scale:F},Dt=!1;if(Bi.current&&!mn.current)try{let $t=Bi.current.capture(Bt,ot,xt,J,$);ct.drawImage($t,0,0,J,$),Es(ct,Bt,ot,{...xt,glOverlay:!0,glKeep:!0}),Dt=!0,requestAnimationFrame(()=>Pr.current&&Pr.current())}catch{Dt=!1}Dt||Es(ct,Bt,ot,xt),window.__millcutPicGl=Dt,setTimeout(()=>{Bn.current===ft&&et.toBlob($t=>{if(Bn.current!==ft)return;if(!$t){Xt();return}let ue=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen";ke(It=>(It&&URL.revokeObjectURL(It.url),{url:URL.createObjectURL($t),blob:$t,name:`millcut-render-${ue}.png`,w:J,h:$,hash:Ut})),Rr(!1)},"image/png")},0)}catch{Xt()}},20)},20))},Hl=(0,Y.useRef)([]);Hl.current=De;let la=()=>{Hl.current.forEach(a=>URL.revokeObjectURL(a.url)),Hl.current=[],on([]),Se(null)},Ry=()=>{Pe&&(Hl.current.forEach(a=>{a.url!==Pe.url&&URL.revokeObjectURL(a.url)}),on([Pe]),Cr(!0))},Cy=a=>new Promise((b,d)=>{let P=hn.current;if(!P){d(new Error("no render"));return}try{let z=a==="open"?vg(e):e,B=_a(z,{...P.opts,openId:null,openFronts:[]}),F=document.createElement("canvas");F.width=P.W,F.height=P.H;let J=F.getContext("2d");if(!J){d(new Error("no canvas"));return}let $=Es(J,B,P.cam,P.dopts)||[],ot=new Set;$.forEach(ft=>{let Ut=ft.tag&&ft.tag.unitId;Ut&&!ot.has(Ut)&&ft.pts.some(([Xt,Bt])=>Xt>=0&&Xt<=P.W&&Bt>=0&&Bt<=P.H)&&ot.add(Ut)});let st={};(B.appFaces||[]).forEach(ft=>{ot.has(ft.unitId)&&(st[ft.kind]=(st[ft.kind]||0)+1)}),F.toBlob(ft=>ft?b({blob:ft,inFrame:[...ot],drawn:st}):d(new Error("blob")),"image/png")}catch(z){d(z)}}),Wl=async a=>{let b=[];for(let d of a.images)try{b.push(d.dataUri?Cg(d.dataUri):await(await fetch(d.url)).blob())}catch{}return b},Np=async a=>{if(!ge||Xe)return;ri(""),ii("");let b=sc();if(!b){ri(Eg);return}if(typeof navigator<"u"&&navigator.onLine===!1){ri(Tg);return}let d=hn.current;if(!d||gd(ge.hash,e,d.extra)){ri(Mg);return}let P=kt,z=fd(P).calls;if(a!==!0){let J=wg(z);if(J){ii(J);return}}Jn(!0);let B=!!d.opts.lights,F=async(J,$,ot)=>{let st=await Rg(J),ft=await Ag({job:e,image:st,key:b,prompt:$,n:ot});return ft.ok&&oc()&&Sg(1),ft};try{let J=(e.customer.trim()||"kitchen").replace(/[^a-z0-9]+/gi,"-").replace(/^-|-$/g,"").toLowerCase()||"kitchen",$=Xt=>/png/.test(Xt.type)?"png":"jpg",ot=[],st={mode:P,prompts:[],drawn:[],named:[]},ft=async(Xt,Bt)=>{let et=await Cy(Xt),ct=pd(e,{mode:Xt,lights:B,inFrame:et.inFrame});return st.prompts.push(ct),st.drawn.push(et.drawn),st.named.push(_g(e,Xt,et.inFrame).byKind),{cap:et,prompt:ct,r:await F(et.blob,ct,Bt)}};if(P==="closed"||P==="open"){let{r:Xt}=await ft(P);if(!Xt.ok){ri(Xt.msg);return}ot=(await Wl(Xt)).map(Bt=>({blob:Bt}))}else{let Xt=P==="compare"?1:void 0,[Bt,et]=await Promise.all([ft("closed",Xt),ft("open",Xt)]),ct=[Bt.r,et.r].find(Dt=>!Dt.ok),xt=null;if(P==="compare"){let Dt=await Pg(Bt.cap.blob,et.cap.blob),$t=pd(e,{mode:"side",lights:B,inFrame:Bt.cap.inFrame,inFrameOpen:et.cap.inFrame});st.prompts.push($t);let ue=await F(Dt,$t,1);if(ue.ok){let It=await Wl(ue);It[0]&&(xt=await Lg(It[0]))}else if(!ct){ri(ue.msg);return}}if(ct&&!xt){ri(ct.msg);return}if(!ct){let Dt=await Wl(Bt.r),$t=await Wl(et.r);for(let ue=0;ue<Math.min(Dt.length,$t.length);ue++)ot.push({blob:await Ig(Dt[ue],$t[ue]),label:P==="compare"?"Two renders joined":void 0})}xt&&ot.unshift({blob:xt,label:"One render, both halves"}),ct&&ri("Only the one-render picture came back: "+ct.msg)}window.__millcutAiLast=st;let Ut=ot.map((Xt,Bt)=>({url:URL.createObjectURL(Xt.blob),blob:Xt.blob,label:Xt.label,name:`millcut-ai-render-${J}${P==="closed"?"":"-"+P}${ot.length>1?"-"+(Bt+1):""}.${$(Xt.blob)}`}));if(!Ut.length){ri("Couldn't make the AI picture. Try again.");return}la(),Cr(!1),on(Ut),Se(Ut[0])}catch{ri("Couldn't make the AI picture. Try again.")}finally{Jn(!1)}},Iy=()=>{la(),Cr(!1),ri(""),ii(""),aa()},Py=()=>{Cr(!1),la(),Jn(!1),ri(""),Bn.current++,Rr(!1),ke(a=>(a&&URL.revokeObjectURL(a.url),null))},Vl=typeof navigator<"u"?navigator:{},S1=(()=>{if(!me||!Vl.canShare||typeof File>"u")return!1;try{return Vl.canShare({files:[new File([me.blob],me.name,{type:"image/png"})]})}catch{return!1}})(),Up=a=>{a&&hg(a.blob,a.name,"Kitchen design")},Fp=a=>{a&&(window.__millcutExports=[...window.__millcutExports||[],{name:a.name,supplier:!1,labels:[],blob:a.blob}],cd(a.name,a.blob,a.blob&&a.blob.type||"image/png"))},[Op,Bp]=(0,Y.useState)(!1),[Ah,Ly]=(0,Y.useState)(!0),[Rh,Dy]=(0,Y.useState)(!1),Ny=async()=>{if(!ge)return;let a=[...Ah?_d(e.finishes):[],...Rh?["Coating: "+sd(e.finishes,e.walls.flatMap(b=>b.units||[]))]:[]];try{let b=a.length?await kg(ge.blob,a):ge.blob,d=ge.name.replace("millcut-render-","millcut-supplier-");window.__millcutExports=[...window.__millcutExports||[],{name:d,supplier:!0,labels:a,blob:b}],cd(d,b,b.type||"image/png"),Bp(!1)}catch{nt("Sorry, this phone couldn't make the supplier picture.")}},w1=()=>Up(me),E1=()=>Fp(me),Wi=!!Pe&&!bi,Uy=(()=>{let a=Pe||ge;if(Wi)return!1;if(a&&ug())return!0;if(!a||!Vl.canShare||typeof File>"u")return!1;try{return Vl.canShare({files:[new File([a.blob],a.name,{type:a.blob.type||"image/png"})]})}catch{return!1}})();if((0,Y.useEffect)(()=>{if(Ht||Le!=="half"){Fn&&We(!1);return}let a=document.getElementById("three-body"),b=()=>{let P=document.getElementById("three-body"),z=!!P&&P.scrollHeight-P.clientHeight-P.scrollTop>24;We(B=>B===z?B:z)};b();let d=setTimeout(b,300);return a&&a.addEventListener("scroll",b,{passive:!0}),()=>{clearTimeout(d),a&&a.removeEventListener("scroll",b)}}),(0,Y.useEffect)(()=>{if(!ge)return;let a=()=>{let d=document.getElementById("render-overlay"),P=document.getElementById("view3d-wrap");if(!d||!P)return;let z=P.getBoundingClientRect(),B=window.visualViewport&&window.visualViewport.height||window.innerHeight,F=document.getElementById("tab-bar"),J=F&&getComputedStyle(F).display!=="none"?F.getBoundingClientRect():null,$=J&&J.top>B/2?Math.min(B,J.top):B,ot=Math.max(0,-z.top),st=Math.round(Math.min(z.bottom,$)-Math.max(0,z.top));st>=200&&Math.round(z.height)-st>1?(d.style.bottom="auto",d.style.top=ot+"px",d.style.height=st+"px"):(d.style.bottom="0px",d.style.top="0px",d.style.height="")};a();let b=setTimeout(a,250);return window.addEventListener("resize",a),window.addEventListener("scroll",a,{passive:!0}),()=>{clearTimeout(b),window.removeEventListener("resize",a),window.removeEventListener("scroll",a)}},[ge,Pe]),!Dr||!zi)return(0,R.jsx)("div",{style:{color:M.text.secondary,fontSize:15},children:"Type a wall length and the 3D room shows up here."});let Fy={display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",margin:"8px 0"},xn=44,[Fr,Gl]=(0,Y.useState)(!1),[Xl,kp]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{kp(!1)},[n,bt]);let[Ch,Oy]=(0,Y.useState)(70);(0,Y.useEffect)(()=>{let a=document.getElementById("zoom-stack-3d"),b=a&&a.parentElement?a.parentElement.offsetWidth:0,d=a?a.offsetWidth:0,P=b&&d>b*.5?0:d;Math.abs(P-Ch)>1&&Oy(P)});let Ke=!Ht&&!h&&jt.w>=280,kn={width:52,height:52,borderRadius:26,border:"none",background:rt?"rgba(30,30,30,.82)":"rgba(255,253,248,.92)",color:M.text.primary,fontSize:22,fontWeight:700,boxShadow:"0 1px 4px rgba(0,0,0,.25)",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",cursor:"pointer"},ql=(a,b,d)=>(0,R.jsx)("button",{type:"button","aria-label":d,style:{...kn,width:44,height:44,borderRadius:22,fontSize:18},onPointerDown:P=>{P.preventDefault(),oa(a,!0)},onPointerUp:()=>oa(a,!1),onPointerLeave:()=>oa(a,!1),onPointerCancel:()=>oa(a,!1),children:b}),T1=e.walls.some(a=>(a.units||[]).length>0),zp={width:44,height:44,borderRadius:22,border:`1px solid ${M.border.default}`,background:M.bg.base,color:M.text.primary,fontSize:22,fontWeight:700,cursor:"pointer",lineHeight:1,padding:0},Ih=a=>s({lights:!0,lightLevel:Sn(Math.round(a),0,100)}),By=(0,R.jsxs)("div",{id:"light-dimmer",role:"group","aria-label":"Light brightness",style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,R.jsx)("button",{type:"button",id:"light-minus","aria-label":"Dimmer",style:zp,onClick:()=>Ih(Z%10===0?Z-10:Math.floor(Z/10)*10),children:"\u2212"}),(0,R.jsx)("input",{id:"light-slider",type:"range",min:0,max:100,step:5,value:Z,"aria-label":"Light brightness","aria-valuetext":`${Z}%`,onChange:a=>Ih(+a.target.value),style:{width:110,height:44,accentColor:Hn.copperBtn,touchAction:"pan-y",margin:0}}),(0,R.jsx)("button",{type:"button",id:"light-plus","aria-label":"Brighter",style:zp,onClick:()=>Ih(Math.floor(Z/10)*10+10),children:"+"})]}),Ph=typeof window<"u"&&window.innerHeight<700,bs=typeof window<"u"&&window.innerHeight<500,Lh=()=>{c&&c(),Ur.current=!0},Dh=(0,Y.useRef)(null),[Qs,ky]=(0,Y.useState)(44),Yl=(0,Y.useRef)(null),[Hp,Wp]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let a=Yl.current;if(!a){Wp(!1);return}let b=0,d=()=>{let B=a.scrollWidth-a.clientWidth-a.scrollLeft>2;Wp(F=>F===B?F:B)};d();let P=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)};a.addEventListener("scroll",P,{passive:!0});let z=typeof ResizeObserver<"u"?new ResizeObserver(P):null;if(z){z.observe(a);for(let B of Array.from(a.children))z.observe(B)}return window.addEventListener("resize",P),()=>{cancelAnimationFrame(b),a.removeEventListener("scroll",P),z&&z.disconnect(),window.removeEventListener("resize",P)}}),(0,Y.useEffect)(()=>{if(!yn)return;let a=Dh.current;if(!a)return;let b=0,d=()=>{let z=Math.round(a.getBoundingClientRect().height);z>0&&ky(B=>Math.abs(B-z)>1?z:B)};d();let P=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(b),b=requestAnimationFrame(d)}):null;return P&&P.observe(a),window.addEventListener("resize",d),()=>{cancelAnimationFrame(b),P&&P.disconnect(),window.removeEventListener("resize",d)}});let rn={minHeight:44,padding:"0 8px",borderRadius:10,border:`1px solid ${M.border.default}`,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:M.font.family},Vp=e.walls.flatMap((a,b)=>(a.openings||[]).filter(d=>d.kind==="door").map(d=>({o:d,wi:b}))).map((a,b)=>({...a,n:b+1})),Nh=(a,b)=>s({walls:e.walls.map(d=>({...d,openings:(d.openings||[]).map(P=>P.id===a?{...P,...b}:P)}))}),Gp=(a,b)=>s({finishes:{...e.finishes||fr,[a]:b}}),[Uh,Xp]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{if(Ht){Xp(0);return}let a=()=>{let B=document.getElementById("zoom-extra-3d"),F=B&&B.parentElement;if(!F)return;let J=F.getBoundingClientRect().top,$=0;for(let st of["tab-tip","top-bar"]){let ft=document.getElementById(st);if(!ft)continue;let Ut=ft.getBoundingClientRect();Ut.height>0&&Ut.bottom>J&&Ut.top<J+120&&($=Math.max($,Ut.bottom))}let ot=Math.max(0,Math.round($-J));Xp(st=>Math.abs(st-ot)>1?ot:st)};a();let b=setTimeout(a,400);window.addEventListener("scroll",a,{passive:!0}),window.addEventListener("resize",a);let d=0,P=typeof ResizeObserver<"u"?new ResizeObserver(()=>{cancelAnimationFrame(d),d=requestAnimationFrame(a)}):null,z=document.getElementById("tab-tip");return P&&z&&P.observe(z),()=>{cancelAnimationFrame(d),clearTimeout(b),window.removeEventListener("scroll",a),window.removeEventListener("resize",a),P&&P.disconnect()}});let Ms={minHeight:44,padding:"0 12px",borderRadius:10,border:"2px solid transparent",background:M.fill.secondary,color:M.text.primary,fontSize:16,fontWeight:600,fontFamily:M.font.family,cursor:"pointer"},an=a=>({...Ms,display:"inline-flex",alignItems:"center",gap:6,border:a?`2px solid ${M.text.accent}`:"2px solid transparent",background:a?M.fill.accentSubtle:M.fill.secondary}),ur={minHeight:44,padding:"0 8px",fontSize:14,boxShadow:"0 1px 4px rgba(0,0,0,.15)",whiteSpace:"nowrap"},Fh=Ht&&!h&&yt==="orbit",zy=typeof window<"u"&&window.innerHeight>=560&&!(typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches),yn=Fh&&(jt.h>=480||zy),Ti=yn&&jt.w>0&&jt.w<760&&jt.h<480,Ai=yn&&(typeof window>"u"||window.innerWidth>=ph),[js,qp]=(0,Y.useState)(0),[Ss,Kr]=(0,Y.useState)(!1),[Yp,Hy]=(0,Y.useState)(0),Oh=(0,Y.useRef)({}),Bh=(0,Y.useRef)(null);(0,Y.useEffect)(()=>{if(!Ai)return;let a=[],b=()=>Bh.current?.(),d=()=>{a.forEach(z=>window.clearTimeout(z)),a=[0,100,300,700,1500].map(z=>window.setTimeout(b,z))};d(),window.addEventListener("resize",d),window.addEventListener("load",d),document.addEventListener("transitionend",b),document.fonts?.addEventListener?.("loadingdone",b);let P=window.setInterval(()=>{document.hidden||b()},500);return()=>{a.forEach(z=>window.clearTimeout(z)),window.clearInterval(P),window.removeEventListener("resize",d),window.removeEventListener("load",d),document.removeEventListener("transitionend",b),document.fonts?.removeEventListener?.("loadingdone",b)}},[Ai]),(0,Y.useLayoutEffect)(()=>{let a=Dh.current,b=Yl.current;if(Bh.current=null,!Ai||!a||!b){js!==0&&qp(0),Ss&&Kr(!1);return}let d=()=>{let F=a.offsetParent;if(!F)return;let J=F.getBoundingClientRect(),$=a.getBoundingClientRect();if(!J.width)return;let ot=J.left+F.clientLeft+F.clientWidth-10;for(let It of["view3d-full-btn","back-btn"]){let de=F.querySelector("#"+It);if(!de)continue;let oe=de.getBoundingClientRect();oe.width>0&&oe.height>0&&oe.left>$.left+100&&oe.top<$.top+44&&oe.bottom>$.top&&(ot=Math.min(ot,oe.left-8))}let st=Math.max(1,Math.floor(ot-$.left)),ft=Array.from(b.querySelectorAll("button"));for(let It of ft){let de=It.getBoundingClientRect().width;It.id&&de>0&&(!It.closest("#pin-more-menu")||!Oh.current[It.id])&&(Oh.current[It.id]=de)}let Ut=It=>Oh.current[It]||0,Xt=ft.filter(It=>It.id!=="pin-more-btn"),Bt=It=>It.id==="make-picture-btn"||It.id==="pin-lights",et=Xt.filter(Bt),ct=Xt.filter(It=>!Bt(It)),xt=Ti?6:8,Dt=(It,de,oe=et)=>{let qe=oe.reduce((oi,zn)=>oi+Ut(zn.id),0)+Math.max(0,oe.length-1)*xt,Tn=It.length+(de?1:0),Ri=Ti?6:4;return qe+(Tn?6:0)+It.reduce((oi,zn)=>oi+Ut(zn.id),0)+(de?Ut("pin-more-btn")||88:0)+Math.max(0,Tn-1)*Ri},$t=Dt(ct,!1),ue=0;if($t>st+.5)for(ue=1;ue<=1+np.length;ue++){let It=Ml(ue);if(Dt(ct.filter(de=>!It.includes(de.id)),!0,et.filter(de=>!It.includes(de.id)))<=st+.5||ue===1+np.length)break}b.scrollLeft=0,Hy(It=>It===st?It:st),qp(It=>It===ue?It:ue),ue===0&&Kr(It=>It&&!1)};d(),Bh.current=d;let P=0,z=()=>{cancelAnimationFrame(P),P=requestAnimationFrame(d)},B=typeof ResizeObserver<"u"?new ResizeObserver(z):null;if(B){a.offsetParent&&B.observe(a.offsetParent),B.observe(b);for(let J of Array.from(b.querySelectorAll("button")))B.observe(J);let F=a.parentElement?.querySelector("#view3d-full-btn");F&&B.observe(F)}return window.addEventListener("resize",z),()=>{cancelAnimationFrame(P),B&&B.disconnect(),window.removeEventListener("resize",z)}}),(0,Y.useEffect)(()=>{if(!Ss)return;let a=d=>{let P=document.getElementById("pin-more-wrap");P&&!P.contains(d.target)&&Kr(!1)},b=d=>{d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),Kr(!1),document.getElementById("pin-more-btn")?.focus())};return document.addEventListener("pointerdown",a,!0),document.addEventListener("keydown",b,!0),()=>{document.removeEventListener("pointerdown",a,!0),document.removeEventListener("keydown",b,!0)}},[Ss]);let Qr=!Ht&&!h&&!bt&&Ke&&typeof window<"u"&&window.innerHeight>=window.innerWidth;q.current=yn&&!Ti?10+Qs+12:0,Zm(yn?Ti?56:62:0),Ti&&!hi&&(ei.current=14),(0,Y.useEffect)(()=>{let a=Wt.current,b=si.current;if(!a||!b||a.dist!==b.dist||a.yaw!==b.yaw||a.elev!==b.elev)return;let d=Re.current;if(!d)return;so(q.current);let P=uo(d,Jt.current,ro(d,Jt.current,re.current.w,$r(re.current.w,re.current.h)),re.current.w,$r(re.current.w,re.current.h));Wt.current=P,si.current={...P},Cn()},[yn,Qs]);let ca=(a,b,d)=>{let P=Ht?$n===a:On===a||a==="lights"&&On==="view";return(0,R.jsxs)("div",{id:`ctl-group-${a}`,role:"group","aria-label":b,"data-active":P?"1":"0",style:{display:Ht||P?"block":"none",marginTop:!Ht&&a==="lights"?12:void 0,borderBottom:Ht?`1px solid ${M.border.weak}`:void 0,paddingBottom:Ht?4:void 0},children:[Ht?(0,R.jsxs)("button",{type:"button",id:`ctl-menu-${a}`,className:"ctl-menu-heading","data-control-title":"1","aria-expanded":P,onClick:()=>Zn(z=>z===a?null:a),style:{width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent",border:"none",padding:"10px 4px",minHeight:44,cursor:"pointer",color:M.text.primary,...pi,fontFamily:M.font.family,textAlign:"left"},children:[(0,R.jsx)("span",{children:b}),(0,R.jsx)("span",{"aria-hidden":"true",style:{fontSize:13,color:M.text.secondary},children:P?"\u25BE":"\u25B8"})]}):a==="lights"?(0,R.jsx)("h3",{"data-control-title":"1",style:{margin:"0 0 8px",...pi},children:b}):null,!Ht||P?(0,R.jsx)("div",{style:Ht?{padding:"4px 2px 10px"}:void 0,children:d}):null]},a)},$p=(0,R.jsxs)("div",{id:"three-bar",role:"group","aria-label":"3D view controls",style:{display:"flex",flexDirection:"column",gap:Ht?2:0},children:[ca("colours","Colours",(0,R.jsxs)("div",{id:"ctl-swatches",style:{display:"grid",gap:10},children:[e.side!=="wardrobe"&&!h?(0,R.jsx)(Ng,{job:e,pick:bh,armed:hy,onArm:a=>{$s.current=a,bp(a),Cn()},onPick:a=>{uy(a),$s.current=!0,bp(!0)},onWall:a=>Ol.current([a]),onAll:()=>Ol.current(e.walls.map((a,b)=>a.isl?-1:b).filter(a=>a>=0),!0)}):null,sg.filter(({key:a})=>e.side!=="wardrobe"||a!=="worktop"&&a!=="splashback").map(({key:a,label:b})=>[a==="floor"?(0,R.jsx)(cg,{finishes:e.finishes,onPick:d=>Gp(a,d)},a):(0,R.jsx)(Og,{surface:a,label:b,finishes:e.finishes,wrap:!0,onPick:d=>Gp(a,d)},a),a==="fronts"||a==="ends"?(0,R.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:8,margin:"0 0 10px",flexWrap:"wrap"},children:[(0,R.jsx)("span",{"data-control-title":"1",style:{...pi},children:a==="fronts"?"Front coating":"End panel coating"}),(0,R.jsx)("select",{id:a==="fronts"?"ctl-finish-coatFronts":"ctl-finish-coatEnds","aria-label":a==="fronts"?"Front coating":"End panel coating",value:rg(e.finishes,a==="fronts"?"fronts":"ends"),onChange:d=>s({finishes:{...e.finishes||fr,[a==="fronts"?"coatFronts":"coatEnds"]:d.target.value}}),style:{height:46,fontSize:16,padding:"0 8px",borderRadius:10,flex:"1 1 150px",minWidth:0,maxWidth:260},children:ig.map(d=>(0,R.jsx)("option",{value:d.id,children:d.label},d.id))})]},a+"-coat"):null,a==="worktop"?(0,R.jsxs)("div",{id:"wt-board",role:"group","aria-label":"Worktop board length",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,R.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Boards"}),ag.map(d=>(0,R.jsxs)("button",{type:"button",id:"wt-board-"+d,"aria-pressed":od(e)===d,onClick:()=>s({wtBoard:d}),style:an(od(e)===d),children:[d," mm"]},d))]},"wt-board"):null,a==="worktop"?(0,R.jsxs)("div",{id:"wt-thick",role:"group","aria-label":"Worktop thickness",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,R.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Thickness"}),om.map(d=>(0,R.jsxs)("button",{type:"button",id:"wt-thick-"+d,"aria-pressed":Xh(e)===d,onClick:()=>s({wtT:d}),style:an(Xh(e)===d),children:[d," mm"]},d))]},"wt-thick"):null,a==="worktop"?(0,R.jsxs)("div",{id:"wt-over",role:"group","aria-label":"Worktop front overhang",style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",margin:"2px 0 12px"},children:[(0,R.jsx)("span",{"data-control-title":"1",style:{...pi},children:"Front overhang"}),["reduced","standard","larger"].map(d=>(0,R.jsx)("button",{type:"button",id:"wt-over-"+d,"aria-pressed":(e.wtOver||"standard")===d,onClick:()=>s({wtOver:d}),style:an((e.wtOver||"standard")===d),children:d==="reduced"?"Reduced":d==="larger"?"Larger":"Standard"},d))]},"wt-over"):null]),Vp.length?(0,R.jsxs)("div",{id:"door-cols",role:"group","aria-label":"Room door colours",style:{display:"flex",flexDirection:"column",gap:10,marginTop:4},children:[(0,R.jsx)("div",{"data-control-title":"1",style:{...pi},children:"Room doors (walk-in doors)"}),Vp.map(({o:a,wi:b,n:d})=>{let P=Rm(a);return(0,R.jsxs)("div",{"data-door":a.id,"data-door-col":P.col,"data-grain":P.grain?"1":"0",style:{display:"flex",flexDirection:"column",gap:6},children:[(0,R.jsxs)("span",{style:{fontSize:14,fontWeight:600},children:["Door ",d," on wall ",xa(b),": ",(Qh.find(z=>z.v===P.col)||{label:"Your colour"}).label]}),(0,R.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[ic(Qh,z=>z.label).map(z=>(0,R.jsx)("button",{type:"button","data-leaf-pick":z.v,"aria-pressed":P.col===z.v,"aria-label":z.label+" door",title:z.label,onClick:()=>Nh(a.id,{leafCol:z.v}),style:{width:44,height:44,borderRadius:10,background:z.hex,cursor:"pointer",border:P.col===z.v?"3px solid "+M.text.accent:"1px solid "+M.border.strong,padding:0}},z.v)),(0,R.jsxs)("label",{style:{fontSize:13,display:"inline-flex",alignItems:"center",gap:4},children:["Own",(0,R.jsx)("input",{id:"door-hex-"+a.id,type:"color","aria-label":"Your own door colour",value:P.hex,onChange:z=>Nh(a.id,{leafCol:z.target.value}),style:{width:44,height:44,padding:2}})]}),(0,R.jsx)("button",{type:"button","data-grain-btn":a.id,"aria-pressed":P.grain,onClick:()=>Nh(a.id,{grain:P.grain?void 0:!0}),style:an(P.grain),children:"Wood grain"})]})]},a.id)})]}):null]})),ca("view","View",(0,R.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,R.jsx)(ad,{options:[{value:"orbit",label:"Look around"},{value:"walk",label:"Walk around"}],value:yt,onChange:a=>Ay(a)}),(0,R.jsx)(lo,{label:"Reset view",onClick:Nl}),(0,R.jsx)(co,{label:"Show inside",value:at,onChange:ht}),hi?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(lo,{label:"Open wardrobe",onClick:qs}),(0,R.jsx)(lo,{label:"Close wardrobe",onClick:Il}),(0,R.jsx)(co,{id:"ward-elev-toggle",label:"Inside elevation",value:wi,onChange:ys})]}):null,(0,R.jsx)(co,{id:"fill-cupboards-toggle",label:"Fill cupboards",value:Mt,onChange:ie,title:"Show tins, pans, plates, mugs and jars inside open cupboards and drawers"}),t?(0,R.jsx)(co,{label:"Show sizes",value:!!i,onChange:a=>t(a)}):null,(0,R.jsxs)("span",{id:"base-pick",style:{display:"inline-flex",flexDirection:"column",gap:2},children:[(0,R.jsx)("span",{"data-control-title":"1",style:pi,children:"Base"}),(0,R.jsx)(ad,{options:[{value:"plinth",label:"Kickboard"},{value:"legs",label:"Visible legs"}],value:K?"legs":"plinth",onChange:a=>s({legs:a==="legs"})}),(0,R.jsx)("span",{style:{fontSize:13,color:M.text.secondary},children:"Kickboard: a panel hides the legs along the bottom."})]}),K?(0,R.jsx)(lo,{label:"Look under",onClick:yy}):null,p?(0,R.jsxs)("button",{type:"button",id:"wire-btn","aria-pressed":Et,title:"Wireframe: show edges only",onClick:()=>U(!Et),style:an(Et),children:[(0,R.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,R.jsx)("path",{d:"M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zm0 0v18M4 7.5l8 4.5 8-4.5",fill:"none",stroke:M.text.primary,strokeWidth:"1.6",strokeLinejoin:"round"})}),"Wireframe"]}):null,v]})),ca("people","People",(0,R.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:(0,R.jsxs)("div",{id:"people-ctl",role:"group","aria-label":"People for scale",style:{display:"flex",flexDirection:"column",gap:8,flexBasis:"100%"},children:[(0,R.jsx)("span",{id:"people-toggle",style:{display:"inline-flex"},children:(0,R.jsx)(co,{label:"People for scale",value:pt.on,onChange:a=>ye(a)})}),(0,R.jsxs)("div",{id:"people-panel",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,R.jsx)("div",{style:{fontSize:14,color:M.text.secondary},children:"Plain grey figures and a high chair to judge sizes by. Add as many as you like, drag each one over the floor, and change any height. They are never in the cut list, prices or downloads."}),(0,R.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:Kl.map(a=>{let b=pt.figs.filter(d=>d.type===a.type).length;return(0,R.jsxs)("button",{type:"button",id:"people-add-"+a.type,"data-count":b,"aria-label":"Add a "+a.label.toLowerCase()+" ("+b+" now)",disabled:pt.figs.length>=jh,style:{...Ms,display:"inline-flex",alignItems:"center",gap:6},onClick:()=>{let d=Re.current,P=d?jl(d,pt.figs,e.ceiling):{x:0,y:0},z={id:Math.random().toString(36).slice(2,8),type:a.type,x:Math.round(P.x),y:Math.round(P.y),h:a.h};Ct({on:!0,figs:[...pt.figs,z]})},children:["+ ",a.label,b?(0,R.jsxs)("span",{style:{fontWeight:700,color:M.text.accent},children:[" \xB7 ",b]}):null]},a.type)})}),pt.figs.length?(0,R.jsx)("div",{id:"people-list",style:{display:"flex",flexDirection:"column",gap:6},children:pt.figs.map(a=>(0,R.jsxs)("div",{"data-fig":a.id,"data-type":a.type,style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[(0,R.jsx)("span",{style:{fontSize:15,fontWeight:600,minWidth:74},children:Ql(a,pt.figs)}),(0,R.jsx)("input",{id:"people-h-"+a.id,type:"text",inputMode:"numeric","aria-label":Ql(a,pt.figs)+" height in mm",defaultValue:String(a.h),onFocus:b=>b.target.select(),onBlur:b=>{let d=Math.round(Number(b.target.value));isFinite(d)&&d>=Pm&&d<=Lm?Ct({...pt,figs:pt.figs.map(P=>P.id===a.id?{...P,h:d}:P)}):b.target.value=String(a.h)},onKeyDown:b=>{b.key==="Enter"&&b.target.blur()},style:{width:84,height:44,fontSize:16,padding:"0 8px",borderRadius:8,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,boxSizing:"border-box"}},a.id+"-"+a.h),(0,R.jsx)("span",{style:{fontSize:13,color:M.text.secondary},children:"mm"}),(0,R.jsx)("button",{type:"button",id:"people-del-"+a.id,"aria-label":"Delete "+Ql(a,pt.figs),style:Ms,onClick:()=>{let b=pt.figs.filter(d=>d.id!==a.id);Ct({...pt,figs:b,on:b.length?pt.on:!1})},children:"Delete"})]},a.id))}):null,(0,R.jsxs)("details",{id:"people-src",children:[(0,R.jsx)("summary",{style:{cursor:"pointer",minHeight:44,display:"flex",alignItems:"center",fontSize:14,color:M.text.secondary},children:"Where the starting sizes come from"}),(0,R.jsx)("ul",{style:{margin:"4px 0",paddingLeft:20,fontSize:13,color:M.text.secondary},children:Kl.map(a=>(0,R.jsxs)("li",{children:[a.label," ",a.h," mm: ",a.src]},a.type))})]})]})]})})),ca("lights","Lights",(0,R.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"},children:[(0,R.jsx)(mg,{value:lt,onChange:a=>{s&&s({shadowMode:a})}}),Fh?null:(0,R.jsxs)("button",{type:"button",id:"lights-btn","aria-pressed":G,title:"Lights under the wall units. Tap to switch on or off.",onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:an(G),children:[(0,R.jsx)(tp,{on:G,color:M.text.primary})," ",G?`Under-cabinet lights: On \xB7 ${Z}%`:"Under-cabinet lights: Off"]}),By,(0,R.jsxs)("div",{style:{width:"100%"},children:[(0,R.jsx)(rc,{id:"lp-main",label:"Room lights",on:G,onChange:()=>At.current("main")}),(0,R.jsx)("div",{style:{height:8}}),(0,R.jsx)(fg,{wardrobe:e.side==="wardrobe",dress:e.dress,hasIsland:bm(e),onChange:a=>s({dress:a,lighting:{...e.lighting||{},underCab:a.led!==!1,pendants:a.pendants!==!1}})}),(0,R.jsx)("div",{style:{height:8}}),(0,R.jsx)("button",{type:"button",id:"lp-close-all",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{minHeight:48,width:"100%",borderRadius:12,border:"1px solid "+M.border.default,background:"transparent",color:M.text.primary,fontSize:16,cursor:"pointer",opacity:l&&l.length?1:.5},children:"Close all doors and drawers"})]})]})),ca("picture","Picture",(0,R.jsxs)("div",{style:{display:"grid",gap:8,justifyItems:"start"},children:[Fh?(0,R.jsx)("div",{id:"pic-pinned-note",style:{fontSize:15,fontWeight:600},children:"Use \u{1F4F7} Make picture at the top left of the 3D view."}):(0,R.jsx)(lo,{id:"make-picture-btn",label:Ge?"Making picture\u2026":"Make picture",variant:"primary",disabled:Ge,onClick:aa}),(0,R.jsxs)("div",{style:{fontSize:14,color:M.text.secondary},children:["Draws this view as a finished picture you can save or share",p?". In Trade you can also turn it into an AI photo render from there":"","."]})]}))]}),Wy=(0,R.jsxs)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-ctl",onClick:()=>mt(!gt),style:{...an(gt),minHeight:48,padding:"0 16px",borderRadius:12,fontSize:17,fontWeight:700},children:[(0,R.jsx)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,R.jsx)("path",{d:"M4 7h16M4 12h16M4 17h16",stroke:M.text.primary,strokeWidth:"2",strokeLinecap:"round"})}),gt?"Hide controls":"Controls"]}),Vy=()=>or.current,Zp=()=>{let a=Wt.current,b=Re.current;if(!a||!b)return;let d=Vy(),P=d&&d.clientWidth||800,z=d&&d.clientHeight||600;for(let B=0;B<10;B++){if(!Ym(b,Xi(a,P,z).pos,60))return;a.dist=a.dist*1.08,a.elev=Math.min(jf,Math.max(a.elev,.3))}},Gy=a=>{if(!(a.target&&a.target.closest&&a.target.closest("#ctl-btn"))){Be.current=null;return}let b=performance.now();Be.current={y:a.clientY,h:Al,cur:Al,vy:0,lastY:a.clientY,lastT:b,moved:!1,from:Le}},Xy=a=>{let b=Be.current;if(!b)return;let d=a.clientY-b.y;if(!b.moved){if(Math.abs(d)<8)return;b.moved=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}let P=performance.now();b.vy=(a.clientY-b.lastY)/Math.max(1,P-b.lastT),b.lastY=a.clientY,b.lastT=P,b.cur=Sn(b.h-d,Ko,mh),S(b.cur)},Jp=(a,b)=>{let d=Be.current;if(Be.current=null,!d||!d.moved)return;Tt.current=!0,setTimeout(()=>{Tt.current=!1},0);let P;!b&&d.vy>.5?P="peek":!b&&d.vy<-.5?P=d.from==="peek"?"half":"full":P=[["peek",Ko],["half",sp],["full",mh]].reduce((B,F)=>Math.abs(F[1]-d.cur)<Math.abs(B[1]-d.cur)?F:B)[0],Oe(P),S(null)},qy=[["colours","Colours"],["view","View"],["people","People"],["lights","Lights"],["picture","Picture"]],$l=a=>a==="lights"||a==="picture",ua=je&&(Le!=="peek"||!!x),to=!Ht&&!h?(0,R.jsxs)("div",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":gt||ua?"1":"0","data-snap":Le,"data-phone-sheet":ua?"1":"0",style:je&&(ua||!ci)?{position:"fixed",inset:0,display:ua?"flex":"none",flexDirection:"column",zIndex:70,boxSizing:"border-box",background:M.bg.base,padding:"calc(12px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left))",width:"100vw",fontFamily:M.font.family,color:M.text.primary}:ci?{position:"absolute",left:0,right:0,top:0,bottom:0,display:Qo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:M.bg.base,borderRadius:16,border:"1px solid "+M.border.default,overscrollBehavior:"contain",fontFamily:M.font.family,color:M.text.primary}:{position:"absolute",left:0,right:0,bottom:up,height:L!==null?L:Al,display:Qo?"none":"flex",flexDirection:"column",zIndex:6,boxSizing:"border-box",background:M.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",transition:L===null?"height .2s ease":"none",overscrollBehavior:"contain",fontFamily:M.font.family,color:M.text.primary},children:[(0,R.jsxs)("div",{id:"ctl-head",onPointerDown:Gy,onPointerMove:Xy,onPointerUp:a=>Jp(a),onPointerCancel:a=>Jp(a,!0),style:{flex:"0 0 auto",touchAction:"pan-y",userSelect:"none",WebkitUserSelect:"none"},children:[(0,R.jsx)("button",{type:"button",id:"ctl-btn","aria-expanded":gt,"aria-controls":"three-body","aria-label":gt?"Controls. Tap to shrink, drag to resize":"Controls. Tap to open, drag to resize",onClick:()=>{Tt.current||Oe(Le==="peek"?"half":"peek")},style:{position:"relative",display:"flex",width:"100%",height:44,marginTop:-22,marginBottom:0,zIndex:1,padding:0,background:"none",border:"none",justifyContent:"center",alignItems:"center",cursor:"grab",touchAction:"none"},children:(0,R.jsx)("span",{"aria-hidden":"true",style:{width:44,height:5,borderRadius:3,background:M.border.strong}})}),(0,R.jsxs)("div",{id:"ctl-chips",role:"group","aria-label":"Control groups",style:{display:"flex",gap:6,padding:"0 6px 6px",flexWrap:jt.w<353||je?"wrap":void 0},children:[qy.map(([a,b])=>(0,R.jsx)("button",{type:"button",id:`ctl-chip-${a}`,hidden:$l(a),"aria-hidden":$l(a)?"true":void 0,tabIndex:$l(a)?-1:void 0,"aria-pressed":Le!=="peek"&&On===a,onClick:()=>{Tt.current||(pn(a),Le==="peek"&&Oe("half"))},style:{...an(Le!=="peek"&&On===a),...$l(a)?{display:"none"}:{},flex:jt.w<353||je?"1 1 22%":"1 1 0",minWidth:je?64:jt.w<353?44:0,minHeight:44,justifyContent:"center",padding:je?"0 8px":"0 2px",fontSize:jt.w<420?13:15,overflow:"hidden",textOverflow:"clip",whiteSpace:"nowrap",border:"1px solid "+M.border.default},children:b},a)),(0,R.jsx)("button",{type:"button",id:"ctl-add-units","aria-label":"Add units on the plan",onClick:()=>{Tt.current||window.dispatchEvent(new Event("millcut-open-add"))},style:{...an(!1),flex:jt.w<353||je?"1 1 22%":"0 0 auto",minWidth:64,minHeight:44,justifyContent:"center",padding:"0 8px",fontSize:jt.w<420?13:15,border:"1px solid "+M.border.default},children:"+ Add"}),Le!=="peek"||je?(0,R.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Close the controls",onClick:()=>{Tt.current||Oe("peek")},style:{...an(!1),flex:je?"1 1 100%":"0 0 44px",minWidth:44,minHeight:je?56:44,justifyContent:"center",padding:0,fontSize:je?18:20,fontWeight:700},children:je?"Done":"\xD7"}):null]})]}),(0,R.jsx)("div",{id:"three-body",style:{flex:"1 1 0",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",WebkitOverflowScrolling:"touch",padding:Le==="half"&&Fn&&L===null?"2px 12px 2px":"4px 12px calc(14px + env(safe-area-inset-bottom))",display:Le==="peek"&&L===null&&!ci?"none":"block"},children:$p}),Le==="half"&&Fn&&L===null?(0,R.jsx)("div",{id:"ctl-more-bar",style:{flex:"0 0 auto",display:"flex",justifyContent:"center",padding:"2px 12px 2px",borderTop:"1px solid "+M.border.default,background:M.bg.base},children:(0,R.jsx)("button",{type:"button",id:"ctl-more","aria-label":"Show more controls",onClick:()=>{Tt.current||Oe("full")},style:{minHeight:44,padding:"0 16px",borderRadius:22,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontFamily:M.font.family,fontSize:14,fontWeight:700,cursor:"pointer"},children:"\u25B2 Drag up for more"})}):null]}):null,ha=Math.max(Hs,Math.floor((ee.w||1200)*.5)),jr=Sn(ti,Hs,ha),eo=a=>{let b=Math.round(Sn(a,Hs,ha));X(b),Ue("millcut-3d-panel-w",String(b))},Yy=a=>{let b=a.shiftKey?80:20;a.key==="ArrowLeft"||a.key==="ArrowUp"?(a.preventDefault(),eo(jr+b)):a.key==="ArrowRight"||a.key==="ArrowDown"?(a.preventDefault(),eo(jr-b)):a.key==="Home"?(a.preventDefault(),eo(Hs)):a.key==="End"?(a.preventDefault(),eo(ha)):(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),mt(!1))},$y=Ht&&!h?(0,R.jsxs)(R.Fragment,{children:[Rn?(0,R.jsxs)("div",{id:"ctl-resize",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":"Resize the controls panel. Left and right arrow keys change the width. Enter pushes it in.","aria-valuemin":Hs,"aria-valuemax":ha,"aria-valuenow":Math.round(jr),onKeyDown:Yy,onPointerDown:a=>{Ze.current={x:a.clientX,w:jr,cur:jr};try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerMove:a=>{let b=Ze.current;b&&(b.cur=Sn(b.w-(a.clientX-b.x),Hs,ha),X(b.cur))},onPointerUp:()=>{let a=Ze.current;Ze.current=null,a&&eo(a.cur)},onPointerCancel:()=>{let a=Ze.current;Ze.current=null,a&&eo(a.cur)},onDoubleClick:()=>mt(!1),style:{flex:"0 0 14px",position:"relative",cursor:"col-resize",touchAction:"none",userSelect:"none",WebkitUserSelect:"none",outline:"none"},children:[(0,R.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:-15,width:44,top:0,bottom:0}}),(0,R.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",left:5,top:"calc(50% - 28px)",width:4,height:56,borderRadius:2,background:M.border.strong}})]}):(0,R.jsx)("button",{type:"button",id:"ctl-tab","aria-label":"Show the controls panel","aria-expanded":!1,onClick:()=>mt(!0),style:{flex:"0 0 44px",width:44,alignSelf:"flex-start",marginLeft:8,minHeight:250,padding:0,borderRadius:12,border:`1px solid ${M.border.default}`,background:M.fill.secondary,color:M.text.primary,fontSize:16,fontWeight:700,fontFamily:M.font.family,cursor:"pointer",writingMode:"vertical-rl"},children:"\u25C2 Controls: View, People"}),(0,R.jsxs)("aside",{id:"three-ctl",role:"region","aria-label":"3D controls","data-shown":Rn?"1":"0","data-width":Math.round(jr),style:{display:Rn?"flex":"none",flexDirection:"column",flex:`0 0 ${Math.round(jr)}px`,width:Math.round(jr),minWidth:0,boxSizing:"border-box",background:M.bg.base,border:`1px solid ${M.border.default}`,borderRadius:14,overflow:"hidden",fontFamily:M.font.family,color:M.text.primary},children:[(0,R.jsxs)("div",{id:"ctl-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",flexWrap:"wrap",justifyContent:"space-between",gap:6,padding:"6px 8px 6px 14px",borderBottom:`1px solid ${M.border.default}`},children:[(0,R.jsx)("span",{"data-control-title":"1",style:{order:1,...pi},children:"Controls"}),(0,R.jsx)("span",{id:"ctl-jump",role:"group","aria-label":"Jump to",style:{display:"flex",gap:4,flexWrap:"nowrap",order:3,flex:"1 1 100%"},children:[["colours","Colours"],["view","View"],["people","People"]].map(([a,b])=>(0,R.jsx)("button",{type:"button",id:"jump-"+a,onClick:()=>{a==="people"&&!Vt.current.on&&ye(!0),Zn(a);let d=document.getElementById("ctl-group-"+a);d&&d.scrollIntoView&&d.scrollIntoView({block:"start"})},style:{...Ms,minHeight:44,padding:"0 8px",fontSize:14},children:b},a))}),(0,R.jsx)("button",{type:"button",id:"ctl-hide","aria-label":"Push the controls panel in",onClick:()=>mt(!1),style:{...Ms,fontSize:15,order:2},children:"Hide \u25B8"})]}),(0,R.jsx)("div",{id:"three-body",style:{flex:"1 1 auto",minHeight:0,overflowY:"auto",overscrollBehavior:"contain",padding:"12px 14px 16px"},children:$p})]})]}):null,fi=ms&&n&&zi?zi.units.get(n):null,Zy=a=>{Vs(!0),window.setTimeout(()=>{let b=document.getElementById("unit-panel-3d");if(!b)return;let d=[...b.querySelectorAll("label")].find(J=>a.test((J.textContent||"").trim())&&J.querySelector("input, select, button")),P=d?d.querySelector("input, select, button"):null,z=P||[...b.querySelectorAll("div, span")].find(J=>J.children.length===0&&a.test((J.textContent||"").trim()));if(!z)return;if(z.scrollIntoView({block:"center",behavior:"smooth"}),P)try{P.focus({preventScroll:!0}),P.select&&P.select()}catch{}let B=P&&P.closest("label")||z,F=B.style.boxShadow;B.style.boxShadow="0 0 0 3px "+M.text.accent,window.setTimeout(()=>{B.style.boxShadow=F},1200)},60)},no=(a,b,d,P)=>(0,R.jsxs)("button",{type:"button",id:"side-chip-"+a,onClick:()=>Zy(P),style:{flex:"1 1 30%",minWidth:96,minHeight:48,padding:"4px 8px",display:"flex",flexDirection:"column",alignItems:"flex-start",justifyContent:"center",gap:0,borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontFamily:M.font.family,cursor:"pointer",textAlign:"left"},children:[(0,R.jsx)("span",{style:{fontSize:12,color:M.text.secondary,lineHeight:"14px"},children:b}),(0,R.jsx)("span",{style:{fontSize:15,fontWeight:700,lineHeight:"19px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"100%"},children:d})]},a),Jy=ms?(0,R.jsxs)("aside",{id:"unit-side",role:"dialog","aria-label":"Unit","data-size":gs?"big":"peek","data-open":"1",style:{display:"flex",flexDirection:"column",flex:"0 0 "+Sn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420)+"px",width:Sn(Math.round((typeof window<"u"?window.innerWidth:1200)*.28),340,420),minWidth:0,boxSizing:"border-box",marginLeft:8,background:M.bg.base,border:"1px solid "+M.border.default,borderRadius:14,overflow:"hidden",fontFamily:M.font.family,color:M.text.primary,animation:"side-in .18s ease-out"},children:[(0,R.jsx)("style",{children:'@keyframes side-in { from { transform: translateX(40px); opacity: .2 } to { transform: none; opacity: 1 } } #unit-side[data-size="peek"] .unit-more, #unit-side[data-size="peek"] .unit-note, #unit-side[data-size="peek"] .size-head { display: none; }'}),(0,R.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 6px 14px",borderBottom:"1px solid "+M.border.default},children:[(0,R.jsx)("span",{id:"unit-side-title",style:{flex:"1 1 auto",...pi,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:fi?"Unit "+Sa(e,fi.u.id)+" \xB7 "+nc(fi.u):"Unit"}),(0,R.jsx)("button",{type:"button",id:"unit-side-more","aria-expanded":gs,onClick:()=>Vs(!gs),style:{...Ms,fontSize:14},children:gs?"Fewer options":"All options"}),(0,R.jsx)("button",{type:"button",id:"unit-side-close","aria-label":"Close the unit panel",onClick:()=>ra(),style:{...Ms,width:44,minWidth:44,padding:0,fontSize:20},children:"\xD7"})]}),fi&&!h&&O?(0,R.jsx)("div",{id:"unit-side-move",style:{flex:"0 0 auto",display:"flex",borderBottom:"1px solid "+M.border.default},children:O}):null,fi?(()=>{let a=As(fi.u,e.ceiling),b=(fi.u.fittings||[]).length+eg(fi.u,e.ceiling);return(0,R.jsxs)("div",{id:"unit-side-chips",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:6,padding:"8px 10px",borderBottom:"1px solid "+M.border.default},children:[no("width","Width",Math.round(fi.u.width)+" mm",/^Width/),no("height","Height",Math.round(a.height)+" mm",/^Height/),no("depth","Depth",Math.round(a.depth)+" mm",/^Depth/),Zh(fi.u.kind)&&!Jh(fi.u)?null:(0,R.jsxs)(R.Fragment,{children:[no("style","Door style",xm(mm(e,fi.u)),/Door style|Doors and drawers/),no("handle","Handle",ym(gm(e,fi.u)),/Handle|Doors and drawers/)]}),no("extras","Extras",b?b+" fitted":"none",/Fitted|Extras|Fittings|Shelves|Doors and drawers/)]})})():null,(0,R.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,R.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",padding:"6px 12px 16px"},children:(0,R.jsx)("div",{id:"unit-panel-3d",children:x})})]}):null,da=!!(N&&n&&!j&&yt==="orbit"&&N.ok(n)),fa=Ht&&!h&&yt==="orbit",kh=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?44:40,zh={width:kh,height:kh,minWidth:kh,opacity:.9},Kp=(0,R.jsxs)("div",{id:"zoom-extra-3d","data-cover":Uh,style:Qr?{position:"relative",display:"flex",gap:4,flexWrap:"wrap",flex:"1 1 100%"}:{position:"absolute",left:10,top:10+Uh,display:"flex",gap:4,zIndex:5,maxWidth:"calc(100% - 76px)",flexWrap:"wrap"},children:[" ",(0,R.jsxs)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Turn lights off":"Turn lights on",title:G?"Turn lights off":"Turn lights on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...kn,width:"auto",minWidth:xn,height:xn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?M.fill.primary:M.bg.base,color:G?M.text.onPrimary:M.text.primary,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:["\u{1F4A1}",(0,R.jsx)("span",{children:G?"Turn lights off":"Turn lights on"})]}),(0,R.jsxs)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",title:"Make a picture",disabled:Ge,onClick:aa,style:{...kn,width:"auto",minWidth:xn,height:xn,padding:"0 12px",borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,whiteSpace:"nowrap"},children:[Ge?"\u2026":"\u{1F4F7}",(0,R.jsx)("span",{children:"Picture"})]})]}),Qp=(0,R.jsxs)("div",{id:"zoom-stack-3d","data-slim":Ke?"1":"0","data-edge":fa?"1":void 0,style:Qr?{position:"relative",display:"flex",flexDirection:"row",alignItems:"center",gap:4,marginLeft:"auto"}:fa?{position:"absolute",right:4,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:4,zIndex:5,padding:3,borderRadius:22,background:"rgba(255,255,255,.28)",opacity:.82}:{position:"absolute",right:Ke?6:10,bottom:(Ke?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!En?(Qn?Qn+14:66)+Kn:Kn),display:"flex",flexDirection:Ke&&!h?"column":h||Ke||!Ht?"row":"column",flexWrap:Ke&&!h?"wrap-reverse":"nowrap",alignItems:"flex-end",alignContent:"flex-end",maxHeight:Ke&&!h?Math.max(96,jt.h-58-((Ke?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!En?(Qn?Qn+14:66)+Kn:Kn))):void 0,gap:Ke||!Ht?3:8,zIndex:5},children:[(0,R.jsx)("button",{type:"button",id:"zoom-in-3d","aria-label":"Zoom in",style:fa?{...kn,...zh,fontSize:19}:Ke?{...kn,width:xn,height:xn,fontSize:xn<44?16:19,opacity:.9}:kn,onClick:()=>{let a=Wt.current;a&&Ei({...a,dist:Math.max(350,a.dist/1.4)},250)},children:"+"}),(0,R.jsx)("button",{type:"button",id:"zoom-out-3d","aria-label":"Zoom out",style:fa?{...kn,...zh,fontSize:19}:Ke?{...kn,width:xn,height:xn,fontSize:xn<44?16:19,opacity:.9}:kn,onClick:()=>{let a=Wt.current;a&&Ei({...a,dist:Math.min(4e4,a.dist*1.4)},250)},children:"\u2212"}),(0,R.jsx)("button",{type:"button",id:"reset-view-3d","aria-label":"Reset view",title:"Reset view",style:fa?{...kn,...zh,borderRadius:22,padding:0,fontSize:11,fontWeight:700}:Ke?{...kn,width:xn,height:xn,borderRadius:22,padding:0,fontSize:11,fontWeight:700,opacity:.9}:{...kn,fontSize:13,fontWeight:700},onClick:Nl,children:"Reset"}),!Ht&&!h&&(n||_t)?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("button",{type:"button",id:"zoom-lights-3d","aria-label":G?"Lights on. Tap to switch off":"Lights off. Tap to switch on","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...kn,width:xn,height:xn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95,background:G?M.fill.primary:M.bg.base,color:G?M.text.onPrimary:M.text.primary},children:"\u{1F4A1}"}),(0,R.jsx)("button",{type:"button",id:"zoom-picture-3d","aria-label":"Make a picture",disabled:Ge,onClick:aa,style:{...kn,width:xn,height:xn,padding:0,borderRadius:22,fontSize:13,fontWeight:700,opacity:.95},children:Ge?"\u2026":"\u{1F4F7}"})]}):null]}),jp=yt==="orbit"&&!h&&!(_t&&!Ht)?(0,R.jsxs)("div",{id:"view-btns",role:"group","aria-label":"Look from",style:Qr?{display:nn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,position:"relative"}:yn?{position:"absolute",left:10,bottom:10+(dn&&!En?Qn?Qn+14:66:0),display:"flex",flexWrap:"wrap",alignItems:"center",gap:4,maxWidth:"calc(100% - 76px)",zIndex:5,pointerEvents:"auto"}:Ke?{position:"absolute",left:6,bottom:6+(nn?Mi+(bt?0:Ir):dn&&!sr&&!En?(Qn?Qn+14:66)+Kn:Kn),display:nn&&jt.h<440?"none":"flex",flexDirection:"column",alignItems:"flex-start",gap:4,zIndex:5,maxWidth:"calc(100% - 62px)"}:{position:"absolute",left:10,bottom:10+(nn?Mi+(bt?0:Ir):dn&&!sr&&!En?(Qn?Qn+14:66)+Kn:Kn)+56,display:nn&&jt.h<440?"none":"flex",flexWrap:"wrap",maxWidth:h?"calc(100% - 12px)":"calc(100% - 96px)",gap:4,zIndex:5},children:[" ",Ti?(0,R.jsxs)("button",{type:"button",id:"views-btn-top","aria-expanded":Fr,"aria-label":"Views: look from the front, left, right, back, top or overhead",onClick:()=>Gl(a=>!a),style:{minWidth:64,height:38,padding:"0 9px",borderRadius:22,border:"none",background:Fr?M.fill.primary:M.bg.base,color:Fr?M.text.onPrimary:M.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:12.5,fontWeight:700,fontFamily:M.font.family,cursor:"pointer"},children:["Views ",Fr?"\u25B4":"\u25BE"]}):null,Ke&&!h?(0,R.jsxs)("button",{type:"button",id:"views-btn","aria-expanded":Fr,"aria-label":"Views: look from the front, left, right, back or top",onClick:()=>Gl(a=>!a),style:{minWidth:72,height:44,padding:"0 12px",borderRadius:22,border:"none",opacity:.95,background:Fr?M.fill.primary:M.bg.base,color:Fr?M.text.onPrimary:M.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:M.font.family,cursor:"pointer",order:2},children:["Views ",Fr?"\u25B4":"\u25BE"]}):null,!Ke&&!Ti||h||Fr?(0,R.jsxs)("div",{id:"view-row",style:{display:"flex",flexWrap:"wrap",gap:4,order:1},children:[[["front","Front"],["left","Left"],["right","Right"],["back","Back"],["top","Top"],["over","Overhead"]].map(([a,b])=>(0,R.jsx)("button",{type:"button",id:`view-${a}`,"aria-pressed":ir===a,onClick:d=>{xy(a),Gl(!1);try{d.currentTarget.blur()}catch{}},"aria-label":`View from the ${b.toLowerCase()}`,style:{minWidth:xn,height:xn,padding:Ke?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ke?.95:1,background:ir===a?M.fill.primary:M.bg.base,color:ir===a?M.text.onPrimary:M.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:M.font.family,cursor:"pointer"},children:b},a)),(0,R.jsx)("button",{type:"button",id:"view-showroom","aria-pressed":ir==="showroom",onClick:a=>{gy(),Gl(!1);try{a.currentTarget.blur()}catch{}},"aria-label":"Showroom view at eye level from inside the room",style:{minWidth:xn,height:xn,padding:Ke?"0 9px":"0 8px",borderRadius:22,border:"none",opacity:Ke?.95:1,background:ir==="showroom"?M.fill.primary:M.bg.base,color:ir==="showroom"?M.text.onPrimary:M.text.primary,boxShadow:"0 1px 4px rgba(0,0,0,.2)",fontSize:14,fontWeight:700,fontFamily:M.font.family,cursor:"pointer"},children:"Showroom"})]}):null]}):null,tm=hi&&!h&&(!yn||bt),Hh=bt&&!h,pa=Hh&&En,em=(0,R.jsxs)("div",{id:"unit-pop",ref:hp,"data-docked":En?"1":void 0,"data-collapsed":pa&&!Xl?"1":void 0,role:"group","aria-label":"Unit actions",style:{position:"absolute",left:10,right:Math.max(80,Ch+16),bottom:10+Kn,zIndex:6,display:"flex",flexWrap:"wrap",gap:4,padding:"4px 52px 4px 4px",maxHeight:"34%",overflowY:"auto",boxSizing:"border-box",borderRadius:14,background:M.bg.base,border:`1px solid ${M.border.default}`,boxShadow:"0 4px 16px rgba(0,0,0,.25)",fontFamily:M.font.family,...En?{position:"relative",left:"auto",right:"auto",bottom:"auto",width:"100%",maxHeight:"none",overflowY:"visible",padding:pa?"4px 6px":"6px 54px 6px 6px",gap:6,boxShadow:"none"}:sr?{left:"auto",right:Math.max(56,Ch+12),top:52,width:132,flexDirection:"column",flexWrap:"nowrap",padding:4,maxHeight:"none"}:{}},children:[pa?(0,R.jsxs)("div",{id:"unit-pop-header",style:{flex:"1 1 100%",display:"flex",alignItems:"center",gap:6,minHeight:40},children:[(0,R.jsx)("span",{id:"focus-label",style:{flex:"1 1 auto",minWidth:0,padding:"4px 8px",borderRadius:8,background:M.fill.secondary,fontSize:13.5,fontWeight:600,color:M.text.primary,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:_i||"Selected unit"}),(0,R.jsx)("button",{type:"button",id:"unit-pop-toggle","aria-expanded":Xl,onClick:()=>kp(a=>!a),style:{...rn,flex:"0 0 auto",minHeight:40,height:40,padding:"0 10px",fontSize:13.5,fontWeight:700,whiteSpace:"nowrap"},children:Xl?"Hide \u25BE":"Options \u25B4"}),(0,R.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...rn,flex:"0 0 auto",width:40,minWidth:40,minHeight:40,height:40,padding:0},onClick:()=>ra(),children:"\xD7"})]}):En&&(_i||da)?(0,R.jsxs)("div",{id:"unit-pop-pills",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:6,alignItems:"center"},children:[_i?(0,R.jsx)("span",{id:"focus-label",style:{padding:"4px 10px",borderRadius:9,background:M.fill.secondary,fontSize:14,fontWeight:600,color:M.text.primary,maxWidth:"100%",overflowWrap:"anywhere"},children:_i}):null,da?(0,R.jsxs)("span",{id:"move-hint",style:{display:"inline-flex",alignItems:"center",gap:6,padding:"4px 10px",borderRadius:999,background:M.fill.primary,color:M.text.onPrimary,fontSize:13,fontWeight:700},children:[(0,R.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,R.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{minHeight:36,padding:"0 10px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null]}):null,!h&&H?(0,R.jsx)("div",{id:"unit-pop-move",style:{order:-1,flex:"1 1 100%",minWidth:0},children:H}):null,!pa||Xl?(0,R.jsxs)(R.Fragment,{children:[!Ht||jt.h<500?(0,R.jsxs)("button",{type:"button",id:"unit-back-btn",onClick:()=>Ap(),style:{...rn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:["\u2190 Back to whole ",hi?"room":"kitchen"]}):null,f&&n?(0,R.jsx)("button",{type:"button",id:"open-unit-btn",onClick:()=>{n&&gp(n)&&xp(n),f(n)},style:{...rn,flex:"1 1 45%",minHeight:44,fontSize:14,fontWeight:700,whiteSpace:"normal",lineHeight:"17px"},children:"Open this unit"}):null,hi&&!tm?(0,R.jsx)("button",{type:"button",id:"open-wardrobe-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:qs,children:"Open wardrobe"}):null,hi&&!tm?(0,R.jsx)("button",{type:"button",id:"change-inside-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px",overflow:"visible",fontWeight:700},onClick:Cl,children:"Change the inside"}):null,Hh?null:(0,R.jsx)("button",{type:"button",id:"open-all-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:Lh,children:"Open all"}),Hh?null:(0,R.jsx)("button",{type:"button",id:"close-all-btn",style:{...rn,flex:"1 1 auto",minWidth:44,paddingLeft:6,paddingRight:6,whiteSpace:"normal",lineHeight:"17px"},onClick:()=>u&&u(),children:"Close all"}),(0,R.jsx)("button",{type:"button",id:"edit-unit-btn",style:{...rn,flex:"1 1 0",minWidth:44,paddingLeft:6,paddingRight:6,fontWeight:700},onClick:()=>{Oi(!1),g&&g()},children:"Edit"}),pa?null:(0,R.jsx)("button",{type:"button",id:"unit-pop-close","aria-label":"Close",style:{...rn,position:sr||En?En?"absolute":"static":"absolute",top:4,right:4,width:sr?"100%":44,minWidth:44,minHeight:44,height:44,padding:0},onClick:()=>ra(),children:"\xD7"}),_?(0,R.jsx)("div",{id:"unit-pop-interior",style:{flex:"1 1 100%",display:"flex",flexWrap:"wrap",gap:4,alignItems:"center"},children:_}):null]}):null]}),Ky=(0,R.jsxs)("div",{ref:jo,id:bt?"view3d-wrap-full":"view3d-wrap","data-port-h":ci?Jo:void 0,style:ci?{position:"relative",flex:"0 0 auto",height:Jo,minHeight:0,width:"100%",overflow:"hidden"}:{position:"relative",flex:"1 1 auto",minHeight:bt?"60%":0,width:"100%",overflow:"hidden"},children:[(0,R.jsx)("canvas",{ref:xh,"aria-hidden":"true",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,pointerEvents:"none"}}),(0,R.jsx)("canvas",{"data-open":new Set((l||[]).map(a=>a.slice(0,a.lastIndexOf("#")))).size,"data-fronts":(l||[]).length,"data-open-keys":(l||[]).join(","),ref:or,tabIndex:0,"aria-label":"3D view of the kitchen. Drag to turn, two fingers or right-drag to slide, pinch or scroll to zoom, tap a part for a close-up.",style:{display:"block",position:"absolute",left:0,top:0,width:"100%",height:"100%",borderRadius:bt?0:12,touchAction:"none",overscrollBehavior:"contain",userSelect:"none",WebkitUserSelect:"none",cursor:"grab",outline:"none"},onPointerDown:_y,onPointerMove:a=>{if(by(a),$s.current&&!In.current.has(a.pointerId)){let b=sa(a),d=Lp(b.x,b.y);Ys.current!==d&&(Ys.current=d,Mp(d),Cn())}},onPointerLeave:()=>{Ys.current!==null&&(Ys.current=null,Mp(null),Cn())},onPointerUp:Dp,onPointerCancel:Dp,onKeyDown:a=>zl(a,!0),onKeyUp:a=>zl(a,!1),onContextMenu:a=>a.preventDefault()}),(0,R.jsx)("div",{id:"view3d-fallback",hidden:!0,style:{position:"absolute",inset:0,display:"none",alignItems:"center",justifyContent:"center",padding:16,textAlign:"center",fontSize:16,background:"#e8eef2",color:"#111"},children:"This device cannot draw the 3D view. Use the Plan tab to see the kitchen."}),_t?(()=>{let a=e.walls.flatMap(st=>st.units||[]).find(st=>st.id===_t.id);if(!a)return null;let b=Zh(a.kind)&&!Jh(a),d=Math.max(160,Math.min(280,jt.w-16)),P=Math.max(8,Math.min(jt.w-d-8,_t.x+8)),z=Math.max(120,jt.h-16),B=Math.max(8,Math.min(jt.h-8-Math.min(z,b?220:400),_t.y+8)),F=Math.max(100,jt.h-B-8),J=(st,ft)=>{let Ut=0,Xt=[];V(et=>{let ct=_m(et,_t.id,st,ft);return Ut=ct.n,Xt=ct.kept,ct.job});let Bt=()=>Xt.length?" Kept its own "+(st==="handle"?"handle":"style")+": "+Xt.map(et=>"unit "+Sa(e,et)).join(", ")+".":"";setTimeout(()=>Gt({..._t,done:(st==="handle"?"Handles":st==="height"?"Handle height":"Door style")+" copied to "+(ft==="all"?"every unit":ft+" units")+" ("+Ut+")."+Bt()+" Undo puts it back."}),0)},$={minHeight:44,minWidth:0,boxSizing:"border-box",overflowWrap:"anywhere",WebkitAppearance:"none",appearance:"none",fontFamily:"inherit",padding:"6px 4px",borderRadius:10,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,fontSize:14,cursor:"pointer"},ot=[["all","All units"],["base","Base"],["wall","Wall"],["tall","Tall"]];return(0,R.jsxs)("div",{id:"unit-menu",role:"menu","data-unit":a.id,onPointerDown:st=>st.stopPropagation(),"data-app":b?"1":void 0,style:{position:"absolute",left:P,top:B,width:d,maxHeight:F,overflowY:"auto",overscrollBehavior:"contain",boxSizing:"border-box",zIndex:20,background:M.bg.base,border:"1px solid "+M.border.default,borderRadius:14,boxShadow:"0 8px 28px rgba(0,0,0,.22)",padding:10,display:"flex",flexDirection:"column",gap:8},children:[(0,R.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:6},children:[(0,R.jsxs)("div",{style:{fontWeight:700,flex:"1 1 auto",fontSize:15},children:["Unit ",Sa(e,a.id)," \xB7 ",nc(a)]}),(0,R.jsx)("button",{type:"button",id:"unit-menu-close","aria-label":"Close",onClick:()=>Gt(null),style:{...$,minHeight:44,minWidth:44,padding:"2px 10px",fontSize:20},children:"\xD7"})]}),w?w(a.id):null,_t.done&&_t.done!=="remove?"?(0,R.jsx)("div",{id:"unit-menu-done",role:"status",style:{fontSize:14,color:M.text.secondary},children:_t.done}):null,b?(0,R.jsxs)("div",{id:"unit-menu-app",style:{display:"flex",flexDirection:"column",gap:8},children:[(0,R.jsx)("div",{style:{fontSize:14,color:M.text.secondary},children:"Freestanding appliance: no doors or handles to match. Drag it to move it."}),(0,R.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-change",onClick:()=>{Gt(null);let st=e.walls.findIndex(ft=>(ft.units||[]).some(Ut=>Ut.id===a.id));r(st,a.id)},style:$,children:"Colour, type or size\u2026"}),(0,R.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-remove",onClick:()=>{if(_t.done!=="remove?"){Gt({..._t,done:"remove?"});return}let st=a.id;Gt(null),V(ft=>({...ft,walls:ft.walls.map(Ut=>({...Ut,units:(Ut.units||[]).filter(Xt=>Xt.id!==st)}))}))},style:{...$,color:M.text.danger||M.text.primary},children:_t.done==="remove?"?"Tap again to remove":"Remove it"})]}):null,(b?[]:["handle","height","door"]).map(st=>(0,R.jsxs)("div",{children:[(0,R.jsx)("div",{style:{fontSize:13,fontWeight:600,marginBottom:4},children:st==="handle"?"Use this handle on":st==="height"?"Use this handle height on":"Use this door style on"}),(0,R.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(52px, 1fr))",gap:4},children:ot.map(([ft,Ut])=>(0,R.jsx)("button",{type:"button",role:"menuitem","data-what":st,"data-group":ft,onClick:()=>J(st,ft),style:$,children:Ut},ft))})]},st)),b?null:(0,R.jsx)("button",{type:"button",role:"menuitem",id:"unit-menu-just",onClick:()=>{Gt(null);let st=e.walls.findIndex(ft=>(ft.units||[]).some(Ut=>Ut.id===a.id));r(st,a.id)},style:$,children:"Change just this unit\u2026"})]})})():null,!bt&&!h?(0,R.jsxs)("button",{type:"button",id:"view3d-full-btn","aria-label":"Full screen",title:"Full view",onClick:()=>Ft(!0),style:{position:"absolute",top:Ht?8:10+Uh,right:je?92:10,minWidth:44,height:je?36:44,padding:Ht?"0 12px":je?"0 9px":"0 10px",borderRadius:22,border:`1px solid ${M.border.default}`,background:M.bg.base,color:M.text.primary,fontSize:13,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",gap:5,cursor:"pointer",opacity:.96,zIndex:9,boxShadow:"0 2px 8px rgba(0,0,0,.14)",whiteSpace:"nowrap"},children:[(0,R.jsx)(gg,{color:M.text.primary}),(0,R.jsx)("span",{style:je?{fontSize:12}:void 0,children:"Full view"})]}):null,_i&&!cp&&!En?(0,R.jsx)("div",{id:"focus-label",style:{position:"absolute",left:Xs&&Ke&&!h?116:10,top:yn?10+Qs+8:Ht&&!h&&yt==="orbit"||Ke&&!h?62:10,right:yn&&da?"auto":Xs&&!(Ke&&!h)?bt?122:176:bt?10:58,maxWidth:yn&&da?"calc(50% - 125px)":void 0,boxSizing:"border-box",overflowWrap:"anywhere",padding:"6px 10px",borderRadius:9,fontFamily:M.font.family,background:rt?"rgba(20,20,20,.8)":"rgba(255,253,248,.92)",fontSize:14,fontWeight:600,color:M.text.primary,pointerEvents:"none"},children:_i}):null,Xs?(0,R.jsx)("button",{type:"button",id:"back-btn",onClick:Ap,style:{...kn,position:"absolute",...Ke&&!h?{left:10}:{right:bt?10:54},top:10,width:"auto",height:44,borderRadius:22,padding:"0 16px",fontSize:16},children:"\u2190 Back"}):null,ci?null:to,Ge&&!ge?(0,R.jsx)("div",{id:"render-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",zIndex:9,padding:"12px 20px",borderRadius:14,background:M.fill.primary,color:M.text.onPrimary,fontSize:17,fontWeight:700,fontFamily:M.font.family,boxShadow:"0 2px 12px rgba(0,0,0,.35)"},children:"Rendering\u2026"}):null,ge?(0,R.jsxs)("div",{id:"render-overlay",role:"dialog","aria-label":"Rendered picture of this view",style:{position:"absolute",left:0,top:0,right:0,bottom:0,zIndex:9,background:"#1b1a18",borderRadius:bt?0:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[(0,R.jsx)("div",{style:{flex:"1 1 auto",minHeight:0,display:"flex",alignItems:"center",justifyContent:"center"},children:(0,R.jsx)("img",{id:"render-img",src:(Pe||ge).url,"data-ai":Pe?"1":void 0,alt:Pe?"AI photo render of this 3D view":"Rendered picture of this 3D view","data-w":ge.w,"data-h":ge.h,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain",display:"block"}})}),Xe?(0,R.jsxs)("div",{id:"ai-busy",role:"status","aria-live":"polite",style:{position:"absolute",left:"50%",top:"42%",transform:"translate(-50%,-50%)",padding:"14px 20px",borderRadius:14,background:M.fill.primary,color:M.text.onPrimary,fontSize:17,fontWeight:700,textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.4)"},children:[(0,R.jsx)("span",{className:"kmu-pulse",style:{display:"inline-block",width:12,height:12,borderRadius:6,background:M.text.onPrimary,marginRight:8}}),"Making the AI picture\u2026 up to a minute"]}):null,Wi&&De.length>1?(0,R.jsx)("div",{id:"ai-picks",role:"radiogroup","aria-label":"Pick a picture",style:{flex:"0 0 auto",display:"flex",gap:8,justifyContent:"center",padding:"8px",background:"rgba(0,0,0,.55)"},children:De.map((a,b)=>(0,R.jsx)("button",{type:"button",id:`ai-pick-${b+1}`,role:"radio","aria-checked":!!Pe&&Pe.url===a.url,"aria-label":`Picture ${b+1} of ${De.length}${a.label?": "+a.label:""}`,title:a.label||void 0,onClick:()=>Se(a),style:{width:96,height:56,padding:0,borderRadius:8,overflow:"hidden",cursor:"pointer",border:Pe&&Pe.url===a.url?`3px solid ${Hn.copperBtn}`:"2px solid #9a948c",background:"#000"},children:(0,R.jsx)("img",{src:a.url,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}})},a.url))}):null,Wi?(0,R.jsxs)("div",{id:"ai-review-note",role:"status",style:{flex:"0 0 auto",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[Pe&&Pe.label?(0,R.jsxs)("b",{id:"ai-pick-label",children:[Pe.label,". "]}):null,"This is an AI picture. Check the sizes match your design (units, gaps, worktop, windows) before you keep it. ",De.length>1?` Pick the best of the ${De.length}, then tap Keep. Discard throws them all away.`:""," Nothing is saved or shared until you tap Keep."]}):null,p&&!Wi&&!Xe&&Ph?(0,R.jsxs)("div",{id:"ai-mode",role:"group","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,padding:"6px 8px 0",background:"rgba(0,0,0,.55)",color:"#e8e2d8",fontSize:14,lineHeight:"18px"},children:[(0,R.jsx)("label",{id:"ai-mode-title",htmlFor:"ai-mode-select",style:{fontWeight:700,flex:"0 0 auto"},children:"Appliances"}),(0,R.jsx)("select",{id:"ai-mode-select",value:kt,onChange:a=>{wn(a.target.value),ii("")},style:{flex:"1 1 auto",minWidth:0,minHeight:40,fontSize:16,borderRadius:8,padding:"0 6px"},children:dd.map(a=>(0,R.jsxs)("option",{value:a.id,children:[a.label,a.calls>1?" ("+a.calls+" renders)":""]},a.id))}),(0,R.jsxs)("span",{id:"ai-cost",style:{flex:"0 0 auto",whiteSpace:"nowrap"},children:[kt==="side"?"about 50p":kt==="compare"?"about 20p":"about 25p",oc()?" \xB7 "+yd()+"/"+xd+" used":""]})]}):null,p&&!Wi&&!Xe&&!Ph?(0,R.jsxs)("div",{id:"ai-mode",role:"radiogroup","aria-label":"Appliances in the photo",style:{flex:"0 0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))",gap:6,padding:"6px 8px 0",background:"rgba(0,0,0,.55)"},children:[(0,R.jsx)("div",{id:"ai-mode-title",style:{gridColumn:"1 / -1",color:"#e8e2d8",fontSize:14,fontWeight:700,lineHeight:"18px"},children:"Appliances in the photo"}),dd.map(a=>(0,R.jsxs)("button",{type:"button",id:`ai-mode-${a.id}`,role:"radio","aria-checked":kt===a.id,onClick:()=>{wn(a.id),ii("")},style:{...rn,minHeight:bs?40:44,padding:"4px 8px",fontSize:15,fontWeight:700,lineHeight:"18px",border:kt===a.id?`3px solid ${Hn.copperBtn}`:"1px solid #9a948c",background:kt===a.id?"#fff":"#3a3836",color:kt===a.id?"#111":"#fff"},children:[a.label,a.calls>1?(0,R.jsxs)("span",{style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"14px"},children:[a.calls," renders"]}):null]},a.id))]}):null,p&&!Wi&&!Xe&&!Ph?(0,R.jsxs)("div",{id:"ai-cost",style:{flex:"0 0 auto",color:"#e8e2d8",background:"rgba(0,0,0,.55)",fontSize:14,lineHeight:"19px",padding:"6px 12px 0",textAlign:"center"},children:[kt==="closed"||kt==="open"?(0,R.jsxs)(R.Fragment,{children:["Photo render makes 3 wide pictures to pick from. ",yg]}):kt==="side"?"Side by side makes 2 renders (doors closed and appliances open, 3 pictures each) and joins them into 3 labelled pictures, so it costs 2 renders: about 50p. ":"Compare makes 3 renders of 1 picture: the side by side drawn in one render, and the same joined from 2 renders, so you can judge which is better. About 20p. ",kt==="open"?" "+fd("open").note:"",oc()?` Test renders used: ${yd()} of ${xd}.`:""]}):null,Ie?(0,R.jsxs)("div",{id:"ai-cap-ask",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#fff3d6",color:"#3a2a05",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,R.jsx)("span",{style:{flex:"1 1 220px"},children:Ie}),(0,R.jsx)("button",{type:"button",id:"ai-cap-go",style:{...rn,minHeight:44,border:"none",background:Hn.copperBtn,color:"#fff",fontWeight:700},onClick:()=>Np(!0),children:"Carry on"}),(0,R.jsx)("button",{type:"button",id:"ai-cap-cancel",style:{...rn,minHeight:44,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>ii(""),children:"Cancel"})]}):null,ge&&hn.current&&gd(ge.hash,e,hn.current.extra)&&!Xe?(0,R.jsxs)("div",{id:"ai-stale",role:"alert",style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",background:"#ffe1d6",color:"#3a1505",fontSize:15,lineHeight:"21px",padding:"8px 12px",fontWeight:600},children:[(0,R.jsxs)("span",{style:{flex:"1 1 220px"},children:[Pe?"The design has changed since this picture was made, so it no longer matches.":"The design has changed since this render."," Re-render to bring it up to date."]}),(0,R.jsx)("button",{type:"button",id:"ai-rerender",style:{...rn,minHeight:44,border:"none",background:Hn.copperBtn,color:"#fff",fontWeight:700},onClick:Iy,children:"Re-render"})]}):null,ip?(0,R.jsx)("div",{id:"ai-msg",role:"alert",style:{flex:"0 0 auto",background:"rgba(0,0,0,.75)",color:"#fff",fontSize:15,lineHeight:"21px",padding:"8px 12px"},children:ip}):null,(0,R.jsxs)("div",{style:{flex:"0 0 auto",display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center",padding:"8px 8px calc(8px + env(safe-area-inset-bottom))",background:"rgba(0,0,0,.55)"},children:[Wi?null:(0,R.jsxs)("button",{type:"button",id:"render-download","data-primary":"1",style:{...rn,flex:"1 1 100%",minHeight:bs?56:60,fontSize:20,fontWeight:800,border:"none",background:Hn.copperBtn,color:"#fff"},onClick:()=>Fp(Pe||ge),children:["\u2B07 ",ud(Pe?"Save picture":"Download picture","Save / share picture")]}),Wi?(0,R.jsx)("button",{type:"button",id:"ai-keep",style:{...rn,flex:"1 1 auto",minHeight:bs?44:52,fontSize:17,fontWeight:700,border:"none",background:Hn.copperBtn,color:"#fff"},onClick:Ry,children:"\u2713 Keep this picture"}):null,Wi?(0,R.jsx)("button",{type:"button",id:"ai-discard",style:{...rn,flex:"1 1 auto",minHeight:bs?44:52,fontSize:17,fontWeight:700,background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{la(),Cr(!1),ri("")},children:De.length>1?"Discard all":"Discard"}):null,p?(0,R.jsx)("button",{type:"button",id:"ai-render-btn",disabled:Xe,style:{...rn,flex:"1 1 auto",minHeight:bs?44:52,fontSize:17,fontWeight:700,...Pe?{background:"#3a3836",color:"#fff",border:"1px solid #9a948c"}:{border:"none",background:Hn.copperBtn,color:"#fff"}},onClick:()=>Np(!1),children:Pe?"Try again":sc()?"Photo render":"Photo render (needs your own key)"}):null,p&&!Pe&&!Xe&&!sc()?(0,R.jsx)("div",{id:"ai-key-note",style:{flex:"1 1 100%",color:"#e8e2d8",fontSize:14,lineHeight:"19px",textAlign:"center"},children:"Photo render uses an online picture service with your own key. Add it once under Help, Trade, AI photo render key. It stays on this device only."}):null,Pe&&!Wi?(0,R.jsx)("button",{type:"button",id:"ai-offline-btn",style:{...rn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>{la(),Cr(!1),ri("")},children:"Plain render"}):null,Uy?(0,R.jsx)("button",{type:"button",id:"render-share",style:{...rn,flex:"1 1 auto",background:"#3a3836",color:"#fff",border:"1px solid #9a948c"},onClick:()=>Up(Pe||ge),children:"Share"}):null,p&&!Wi&&!Pe?(0,R.jsxs)("button",{type:"button",id:"export-supplier-btn","aria-expanded":Op,"aria-describedby":"export-supplier-why",style:{...rn,flex:"1 1 auto",minHeight:bs?44:52,border:"2px solid "+Hn.copperBtn,background:"#fff",color:"#111",fontWeight:700},onClick:()=>Bp(a=>!a),children:["Export for supplier",(0,R.jsx)("span",{id:"export-supplier-why",style:{display:"block",fontSize:12,fontWeight:500,lineHeight:"15px"},children:"A copy with the worktop label"})]}):null,p&&Op&&!Pe?(0,R.jsxs)("div",{id:"supplier-panel",role:"group","aria-label":"Export for supplier",style:{flex:"1 1 100%",display:"grid",gap:8,padding:10,borderRadius:12,background:"#2b2927",color:"#fff"},children:[(0,R.jsx)("div",{style:{fontSize:14},children:"A separate copy of this picture with a small label for the worktop, for a counter supplier. Your normal picture stays clean."}),(0,R.jsx)(rc,{id:"sup-brand-switch",label:"Show worktop brand",on:Ah,onChange:Ly,hint:Ah?_d(e.finishes)[0]:void 0}),(0,R.jsx)(rc,{id:"sup-coat-switch",label:"Show door coating",on:Rh,onChange:Dy,hint:Rh?sd(e.finishes,e.walls.flatMap(a=>a.units||[])):void 0}),(0,R.jsxs)("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[(0,R.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Brand",(0,R.jsx)("input",{id:"sup-brand",defaultValue:ac(e.finishes).brand,onBlur:a=>s({finishes:{...e.finishes||fr,worktopBrand:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]}),(0,R.jsxs)("label",{style:{flex:"1 1 140px",fontSize:14},children:["Range",(0,R.jsx)("input",{id:"sup-range",defaultValue:ac(e.finishes).range,onBlur:a=>s({finishes:{...e.finishes||fr,worktopRange:a.target.value.trim()||void 0}}),style:{width:"100%",minHeight:44,fontSize:16,boxSizing:"border-box"}})]})]}),(0,R.jsxs)("button",{type:"button",id:"sup-export-go",style:{...rn,minHeight:52,fontWeight:700,border:"none",background:Hn.copperBtn,color:"#fff"},onClick:Ny,children:["\u2B07 ",ud("Download supplier picture","Save / share supplier picture")]})]}):null,(0,R.jsxs)("button",{type:"button",id:"render-close","aria-label":"Close the picture",style:{...rn,flex:"1 1 auto",minHeight:bs?44:52,fontSize:17,fontWeight:700,border:"2px solid #222",background:"#fff",color:"#111"},onClick:Py,children:[(0,R.jsx)("span",{"aria-hidden":"true",style:{fontSize:22,lineHeight:1,marginRight:6},children:"\xD7"}),"Close"]})]})]}):null,da&&!En?(0,R.jsxs)("div",{id:"move-hint",style:{pointerEvents:"none",position:"absolute",left:10,top:yn?10+Qs+8:Ht&&!h&&yt==="orbit"&&_i?110:62,transform:"none",zIndex:7,display:"flex",alignItems:"center",gap:8,padding:"4px 6px 4px 12px",borderRadius:999,background:M.fill.primary,color:M.text.onPrimary,fontSize:14,fontWeight:700,fontFamily:M.font.family,whiteSpace:"nowrap",maxWidth:"94%"},children:[(0,R.jsx)("span",{children:N.hint||"Drag it to move"}),N.turn?(0,R.jsx)("button",{type:"button",id:"move-turn",onClick:N.turn,style:{pointerEvents:"auto",minHeight:36,padding:"0 12px",borderRadius:999,border:"1px solid rgba(255,255,255,.6)",background:"transparent",color:"inherit",font:"inherit"},children:"Turn 90\xB0"}):null]}):null,j?(0,R.jsx)("div",{id:"grab-label",role:"status",style:{position:"absolute",left:"50%",top:yn?10+Qs+8+(_i?48:0):Ht&&!h&&yt==="orbit"&&_i?110:62,transform:"translateX(-50%)",zIndex:7,padding:"6px 12px",borderRadius:999,background:j.includes("\u26A0")?"#c0392b":M.fill.primary,color:M.text.onPrimary,fontSize:15,fontWeight:700,fontFamily:M.font.family,pointerEvents:"none",whiteSpace:"normal",textAlign:"center",width:"max-content",maxWidth:"94%"},children:j}):null,dn?En?op?(0,ep.createPortal)(em,op):null:em:null,!dn&&!h&&n&&!x&&yt==="orbit"&&H?(0,R.jsxs)("div",{id:"unit-island-move",role:"group","aria-label":"Unit actions",onPointerDown:a=>a.stopPropagation(),style:{position:"absolute",left:10,bottom:10,zIndex:6,display:"flex",alignItems:"center",gap:4,maxWidth:"calc(100% - 100px)",padding:6,boxSizing:"border-box",borderRadius:14,background:M.bg.base,border:"1px solid "+M.border.default,boxShadow:"0 4px 16px rgba(0,0,0,.25)"},children:[H,(0,R.jsx)("button",{type:"button","aria-label":"Close",onClick:()=>ra(),style:{...rn,width:40,minWidth:40,padding:0},children:"\xD7"})]}):null,nn?(0,R.jsxs)("div",{id:"unit-sheet",role:"dialog","aria-label":"Unit","data-short":jt.h<320?"1":"0","data-size":je?"full":Ar?"big":"peek",style:je?{position:"fixed",inset:0,zIndex:72,display:"flex",flexDirection:"column",background:M.bg.base,padding:"8px 12px calc(12px + env(safe-area-inset-bottom))",fontFamily:M.font.family,color:M.text.primary}:{position:"absolute",left:0,right:0,bottom:bt?0:Ir,height:Mi,display:"flex",flexDirection:"column",zIndex:6,background:M.bg.base,borderRadius:"16px 16px 0 0",boxShadow:"0 -6px 24px rgba(0,0,0,.25)",padding:"0 12px",fontFamily:M.font.family,color:M.text.primary},children:[(0,R.jsx)("style",{children:'#unit-sheet[data-size="peek"] .unit-more, #unit-sheet[data-size="peek"] .unit-note, #unit-sheet[data-size="peek"] .size-head { display: none; } #unit-sheet[data-short="1"][data-size="peek"] .size-row, #unit-sheet[data-short="1"][data-size="peek"] .front-edit { display: none !important; } /* Karl 11 Dec 20:35: in the small sheet the handle row is slim and Expand sits beside Close on the title row, so Size, Opens and the door row all fit */ #unit-sheet[data-size="peek"] .u3-head { min-height: 12px !important; padding-top: 2px !important; } #unit-sheet[data-size="peek"] #unit-sheet-handle { height: 10px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { top: 4px !important; } #unit-sheet[data-size="peek"] #unit-sheet-expand { position: absolute; top: 8px; right: 12px; z-index: 2; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { padding-right: 92px; } #unit-sheet[data-size="peek"] .size-row, #unit-sheet[data-size="peek"] #up-opens, #unit-sheet[data-size="peek"] #up-doors3d { margin-top: 1px !important; margin-bottom: 1px !important; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title { margin-bottom: 0 !important; } /* panel3d + doorsheet: compact door options in the small sheet (labels 13 px, 44 px fields, Opens and Coating on one line; on a short wide screen the door options sit beside Opens) */ #unit-sheet[data-size="peek"] #unit-panel label { gap: 0 !important; } #unit-sheet[data-size="peek"] #unit-panel label > span:first-child { font-size: 13px !important; line-height: 13px !important; } #unit-sheet[data-size="peek"] #up-opens > div:nth-child(2) { padding: 2px !important; } #unit-sheet[data-size="peek"] #unit-panel select, #unit-sheet[data-size="peek"] #unit-panel input:not([type=checkbox]):not([type=radio]) { height: 44px !important; font-size: 16px !important; } #unit-sheet[data-size="peek"] #up-opens { flex-wrap: nowrap !important; align-items: flex-end !important; } #unit-sheet[data-size="peek"] #up-opens > div:first-child { align-self: center; } #unit-sheet[data-size="peek"] .opens-coat label > span:first-child { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); } #unit-sheet[data-short="1"][data-size="peek"] .door-line { display: flex; flex-wrap: wrap; gap: 0 12px; align-items: flex-end; } #unit-sheet[data-short="1"][data-size="peek"] .door-line > * { flex: 1 1 300px; min-width: 0; } #unit-sheet[data-size="peek"] #unit-panel > .u3-title > div:first-child { font-size: 16px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }'}),(0,R.jsxs)("div",{className:"u3-head",style:{flex:"0 0 auto",display:"flex",alignItems:"center",gap:8,minHeight:36,paddingTop:8},children:[(0,R.jsx)("div",{id:"unit-sheet-handle",role:"button","aria-label":Ar?"Drag down for a shorter panel":"Drag up for more room",style:{flex:"1 1 auto",height:36,display:"flex",alignItems:"center",justifyContent:"center",touchAction:"none",cursor:"grab"},onPointerDown:a=>{Ws.current=a.clientY;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}},onPointerUp:a=>{let b=Ws.current;if(Ws.current=null,b===null)return;let d=a.clientY-b;d<-20?Oi(!0):d>20?Oi(!1):Oi(!Ar)},children:(0,R.jsx)("span",{style:{width:44,height:5,borderRadius:3,background:M.border.strong}})}),(0,R.jsx)("button",{type:"button",id:"unit-sheet-expand","aria-expanded":Ar,onClick:()=>{if(je){m&&m();return}Oi(!Ar)},style:{flex:"0 0 auto",minHeight:je?56:44,padding:"0 12px",borderRadius:10,border:`1px solid ${M.border.default}`,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:700,fontFamily:M.font.family,cursor:"pointer"},children:je?"Done":Ar?"Smaller":"Expand"})]}),(0,R.jsx)("style",{children:"#unit-sheet-body, #unit-side-body { overflow-x: hidden !important; } #unit-sheet-body label, #unit-sheet-body select, #unit-sheet-body input:not([type=checkbox]):not([type=radio]) { max-width: 100%; box-sizing: border-box; min-width: 0; } #unit-sheet-body select { width: 100%; }"}),(0,R.jsx)("div",{id:"unit-sheet-body",style:{flex:"1 1 auto",minHeight:0,overflowX:"hidden",overflowY:"auto",overscrollBehavior:"contain",touchAction:"pan-y",padding:bt?"0 0 calc(14px + env(safe-area-inset-bottom))":"0 0 14px"},children:(0,R.jsxs)("div",{id:"unit-panel-3d",children:[!h&&O?(0,R.jsx)("div",{style:{display:"flex"},children:O}):null,x]})})]}):null,Ht&&!h&&yt==="orbit"?(0,R.jsxs)(R.Fragment,{children:[yn?(0,R.jsx)("style",{children:".pin-scroll-3d::-webkit-scrollbar{display:none}.pin-scroll-3d button{flex-shrink:0 !important;white-space:nowrap !important}"}):null,Ai?(0,R.jsx)("style",{children:"#pin-top-3d #pin-more-menu button{width:100%;justify-content:flex-start;box-shadow:none!important;border-radius:8px}#pin-top-3d #pin-more-menu button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}"}):null,Ti?(0,R.jsx)("style",{children:"#pin-top-3d[data-compact] button{min-height:38px !important;height:38px !important;padding:0 7px !important;font-size:12.5px !important;border-width:1px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 9px !important;font-size:13px !important}#pin-top-3d[data-compact] #pin-3d{gap:5px !important}#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns,#pin-top-3d[data-compact] #view-row{gap:3px !important}#pin-top-3d[data-compact] #view-btns button{min-width:38px !important}#pin-top-3d[data-compact] #pin-3d,#pin-top-3d[data-compact] #pin-tools-3d,#pin-top-3d[data-compact] #view-btns{display:contents !important}#pin-top-3d[data-compact] button{padding:0 5px !important}#pin-top-3d[data-compact] #pin-3d button{padding:0 7px !important}"}):null,(0,R.jsxs)("div",{id:"pin-top-3d",ref:Dh,"data-compact":Ti?"1":void 0,style:yn?{position:"absolute",left:10,top:10,...Ti?{}:{flexDirection:"column",flexWrap:"nowrap"},maxWidth:Ai?Yp?Yp+"px":"calc(100% - 132px)":Xs?"calc(100% - 176px)":"calc(100% - 112px)",display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:6,zIndex:5,pointerEvents:"none"}:{display:"contents"},children:[(0,R.jsxs)("div",{id:"pin-actions-3d",ref:Yl,className:"pin-scroll-3d",style:Ai?{display:"flex",flexWrap:"nowrap",alignItems:"center",gap:6,maxWidth:"100%",overflow:"visible",pointerEvents:"auto",boxSizing:"border-box"}:yn?{display:"flex",flexWrap:"nowrap",alignItems:"flex-start",gap:6,maxWidth:"100%",overflowX:"auto",overflowY:"hidden",scrollbarWidth:"none",pointerEvents:"auto",touchAction:"pan-x",boxSizing:"border-box",...Hp?{maskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))",WebkitMaskImage:"linear-gradient(to right, #000 calc(100% - 36px), transparent calc(100% - 4px))"}:{}}:{display:"contents"},children:[(0,R.jsxs)("div",{id:"pin-3d",role:"group","aria-label":"Picture and lights",style:yn?{display:"flex",gap:8,flex:"0 0 auto",pointerEvents:"auto"}:{position:"absolute",left:10,top:10,display:"flex",gap:8,zIndex:5},children:[(0,R.jsx)("button",{type:"button",id:"make-picture-btn","data-pin":"1",className:"pic-cam",disabled:Ge,onClick:aa,style:{...an(!1),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:Ge?"Making picture\u2026":"Make picture"}),Ai&&Ml(js).includes("pin-lights")?null:(0,R.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...an(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,R.jsx)(tp,{on:G,color:M.text.primary})," ",G?"Turn lights off":"Turn lights on"]})]}),yn?(()=>{let a=[hi?(0,R.jsx)("button",{type:"button",id:"pin-open-wardrobe","aria-pressed":yp(),title:"Slide the sliding panels aside and open the hinged doors to see inside",onClick:qs,style:{...an(!1),...ur},children:"Open wardrobe"}):null,hi?(0,R.jsx)("button",{type:"button",id:"pin-change-inside",title:"Pick a wardrobe section and change its shelves, rails and drawers",onClick:Cl,style:{...an(!1),...ur},children:"Change the inside"}):null,(0,R.jsx)("button",{type:"button",id:"pin-open-all","aria-label":"Open all doors",title:"Open all doors",onClick:Lh,style:{...an(!1),...ur},children:"Open doors"}),hi?(0,R.jsx)("button",{type:"button",id:"pin-ward-elev","aria-pressed":wi,title:"Inside elevation: each wardrobe section with its shelves, rails and drawers",onClick:()=>ys(!wi),style:{...an(wi),...ur},children:"Inside elevation"}):null,(0,R.jsx)("button",{type:"button",id:"pin-close-all","aria-label":"Close all doors",title:"Close all doors and drawers",disabled:!(l&&l.length),onClick:()=>u&&u(),style:{...an(!1),...ur,opacity:l&&l.length?1:.5},children:"Close doors"}),t?(0,R.jsx)("button",{type:"button",id:"pin-sizes","aria-label":"Show sizes","aria-pressed":!!i,title:"Show sizes",onClick:()=>t(!i),style:{...an(!!i),...ur},children:"Sizes"}):null,(0,R.jsx)("button",{type:"button",id:"pin-inside","aria-label":"Show inside","aria-pressed":at,title:"Show inside",onClick:()=>ht(!at),style:{...an(at),...ur},children:"Units"}),(0,R.jsx)("button",{type:"button",id:"pin-people","aria-label":"People for scale","aria-pressed":pt.on,title:"People for scale",onClick:()=>ye(!pt.on),style:{...an(pt.on),...ur},children:"People"}),(0,R.jsx)("button",{type:"button",id:"reset-view-pin","aria-label":"Reset view",title:"Reset view",onClick:Nl,style:{...an(!1),...ur},children:"Reset view"})].filter(Boolean),b=Ai&&js>0,d=$=>b&&Ml(js).includes($.props.id),P=a.filter(d).length+(Ai&&Ml(js).includes("pin-lights")?1:0),z=Math.max(160,(jt.h||600)-Qs-90),B=Ti?38:44,F=Math.max(1,Math.floor((z-14+4)/(B+4))),J=P>F?Math.min(3,Math.ceil(P/F)):1;return(0,R.jsxs)("div",{id:"pin-tools-3d",role:"group","aria-label":"View options",style:{display:"flex",flexWrap:"nowrap",flex:"0 0 auto",maxWidth:Ai?"100%":void 0,gap:4,pointerEvents:"auto"},children:[a.filter($=>!d($)),b?(0,R.jsxs)("div",{id:"pin-more-wrap",style:{display:"flex",flex:"0 0 auto",pointerEvents:"auto"},onBlur:$=>{let ot=$.relatedTarget;ot&&!$.currentTarget.contains(ot)&&Kr(!1)},children:[(0,R.jsx)("button",{type:"button",id:"pin-more-btn","aria-label":"More 3D options","aria-expanded":Ss,"aria-controls":"pin-more-menu",onClick:()=>Kr($=>!$),onKeyDown:$=>{$.key==="ArrowDown"&&($.preventDefault(),Kr(!0),requestAnimationFrame(()=>document.querySelector("#pin-more-menu button:not(:disabled)")?.focus()))},style:{...an(Ss),...ur},children:"More \u25BE"}),(0,R.jsxs)("div",{id:"pin-more-menu",role:"group","aria-label":"More 3D options",hidden:!Ss,onClick:$=>{let ot=$.target.closest("button");ot&&!ot.disabled&&(Kr(!1),requestAnimationFrame(()=>{let st=document.activeElement;(!st||st===document.body||st===ot)&&document.getElementById("pin-more-btn")?.focus({preventScroll:!0})}))},style:{display:Ss?J>1?"grid":"flex":"none",position:"absolute",right:0,...J>1?{left:0,right:"auto",gridTemplateColumns:"repeat("+J+", minmax(0, 1fr))"}:{},top:"calc(100% + 6px)",zIndex:20,flexDirection:"column",gap:4,width:J>1?Math.min(J*180+14,(jt.w||518)-20):210,maxWidth:J>1?"none":"100%",maxHeight:z,overflowY:"auto",padding:6,boxSizing:"border-box",borderRadius:12,border:"1px solid "+M.border.default,background:M.bg.base,boxShadow:"0 8px 24px rgba(0,0,0,.2)",pointerEvents:"auto"},children:[Ai&&Ml(js).includes("pin-lights")?(0,R.jsxs)("button",{type:"button",id:"pin-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{...an(G),minHeight:44,boxShadow:"0 1px 4px rgba(0,0,0,.15)"},children:[(0,R.jsx)(tp,{on:G,color:M.text.primary})," ",G?"Turn lights off":"Turn lights on"]}):null,a.filter(d)]})]}):null]})})():null]}),yn&&!Ai&&Hp?(0,R.jsx)("button",{type:"button",id:"pin-scroll-hint","aria-label":"More buttons: scroll the row sideways",title:"More buttons",onClick:()=>{let a=Yl.current;a&&a.scrollBy({left:Math.max(120,a.clientWidth*.6),behavior:"smooth"})},style:{position:"absolute",right:-40,top:0,height:Ti?38:44,width:34,borderRadius:22,border:`1px solid ${M.border.default}`,background:M.bg.base,color:M.text.primary,fontSize:20,fontWeight:700,cursor:"pointer",zIndex:6,pointerEvents:"auto",boxShadow:"-8px 0 12px 4px rgba(245,240,230,.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:0},children:"\u203A"}):null,null]})]}):null,Qr?null:jp,yt==="orbit"?(0,R.jsxs)(R.Fragment,{children:[Qr?null:Qp,!Ht&&!h&&!Qr&&k&&!n&&!_t&&!(jt.w>0&&jt.w<300)?(0,R.jsx)("div",{id:"auto-3d-row",style:{position:"absolute",left:Ke?84:10,bottom:(Ke?6:10)+(nn?Mi+(bt?0:Ir):dn&&!sr&&!En?(Qn?Qn+14:66)+Kn:Kn),zIndex:5},children:k}):null,!Qr&&!Ht&&!h&&!n&&!_t&&!gt?Kp:null]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("button",{type:"button",id:"walk-map-btn","aria-label":Js==="small"?"Map. Tap to enlarge":Js==="big"?"Map. Tap to hide":"Map. Tap to show",onClick:py,style:Js==="off"?{...kn,position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:44,height:44,borderRadius:22,fontSize:20,zIndex:5}:{position:"absolute",...jt.w>jt.h?{right:64}:{left:10},top:10,width:Js==="small"?Math.min(100,jt.w*.28):150,height:Js==="small"?Math.min(80,jt.w*.22):120,background:"transparent",border:"none",padding:0,zIndex:5,cursor:"pointer"},children:Js==="off"?"\u{1F5FA}":""}),(0,R.jsxs)("div",{id:"walk-pad-3d",style:{position:"absolute",left:8,bottom:10+(nn?Mi+(bt?0:Ir):Kn),display:"grid",gridTemplateColumns:"repeat(4, 44px)",gap:3,zIndex:5,opacity:.6},children:[" ",ql("left","\u25C0","Turn left"),ql("fwd","\u25B2","Walk forward"),ql("back","\u25BC","Walk back"),ql("right","\u25B6","Turn right")]})]})]}),Zl=!Ht&&!h&&p?(0,R.jsx)("span",{id:"phone-price-job-wrap",style:{display:"inline-flex",flex:"0 0 auto",marginLeft:"auto"},children:(0,R.jsx)(Dg,{id:"phone-price-job",compact:!0})}):null,Qy=!bt&&(!Ht||C)?(0,R.jsxs)("div",{id:"three-top","data-phone-price":Zl?"1":void 0,style:{...Fy,margin:"0 0 6px",flex:"0 0 auto"},children:[Zl?(0,R.jsxs)("style",{children:["/* panel3d fix 17 Dec 2026: the price text wraps as a paragraph (was flex-wrap, which stacked it on 3 lines and made the row 62 px, shrinking the 3D so the compact unit sheet hid Shelves at 375x667) */","#three-top[data-phone-price]{flex-wrap:nowrap !important}#three-top[data-phone-price] #live-total{flex:0 1 auto !important;min-width:0 !important;display:block !important;line-height:18px;max-width:calc(100% - 104px) !important}@media (max-width:359px){#three-top[data-phone-price] #live-total{font-size:13px !important;line-height:16px !important}}"]}):null,C,Zl]}):null,nm=(0,R.jsxs)("div",{id:"view3d-layout",ref:Q,style:h?{display:"flex",width:"100%",height:"100%"}:bt?{display:"flex",flex:"1 1 auto",minHeight:0,width:"100%"}:{display:"flex",width:"100%",height:je?"calc(100dvh - 140px)":ee.h||520},children:[(0,R.jsxs)("div",{id:"view3d-main",style:{flex:"1 1 0",minWidth:0,minHeight:0,display:"flex",flexDirection:"column"},children:[h?null:Qy,Ky,Qr&&yt==="orbit"&&!(_t&&!Ht)?(0,R.jsxs)("div",{style:{position:"relative",flex:"0 0 auto",width:"100%"},children:[(0,R.jsxs)("div",{id:"phone-3d-bar",role:"group","aria-label":"Views and Auto design",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",alignItems:"center",gap:6,margin:"6px 0 0",paddingBottom:2,width:"100%",boxSizing:"border-box"},children:[(0,R.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:jp}),k&&!n&&!_t?(0,R.jsx)("div",{id:"auto-3d-row",style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center"},children:k}):null,(0,R.jsx)("div",{style:{flex:"0 0 auto",display:"inline-flex",alignItems:"center",gap:6},children:Qp}),!n&&!_t&&!gt?(0,R.jsxs)("button",{type:"button",id:"phone-3d-more-btn","aria-expanded":ae,onClick:()=>sn(a=>!a),style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${M.border.default}`,background:ae?M.fill.primary:M.bg.base,color:ae?M.text.onPrimary:M.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:["More ",ae?"\u25B4":"\u25BE"]}):null]}),ae&&!n&&!_t&&!gt?(0,R.jsxs)("div",{id:"phone-3d-more-menu",role:"menu",style:{marginTop:6,padding:8,borderRadius:12,border:`1px solid ${M.border.default}`,background:M.bg.base,boxShadow:"0 6px 20px rgba(0,0,0,.16)",display:"flex",flexWrap:"nowrap",overflowX:"auto",gap:6,alignItems:"center"},children:[Kp,(0,R.jsx)("button",{type:"button",id:"phone-3d-more-full",onClick:()=>{sn(!1),Ft(!0)},style:{flex:"0 0 auto",minHeight:44,padding:"0 12px",borderRadius:999,border:`1px solid ${M.border.default}`,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Full view"})]}):null]}):null,hi&&!h&&!yn&&!bt?(0,R.jsxs)("div",{id:"ward-open-bar",role:"group","aria-label":"Wardrobe inside",style:{display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",gap:6,margin:"6px 0 0",paddingBottom:2},children:[(0,R.jsx)("button",{type:"button",id:"ward-open-phone",onClick:qs,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Open wardrobe"}),(0,R.jsx)("button",{type:"button",id:"ward-change-inside-phone",onClick:Cl,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,fontSize:15,fontWeight:700,cursor:"pointer"},children:"Change the inside"}),(0,R.jsx)("button",{type:"button",id:"ward-close-phone",onClick:Il,style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,fontSize:15,cursor:"pointer"},children:"Close wardrobe"}),(0,R.jsx)("button",{type:"button",id:"ward-elev-phone","aria-pressed":wi,onClick:()=>ys(!wi),style:{minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+M.border.default,background:wi?M.fill.accentSubtle:M.bg.base,color:M.text.primary,fontSize:15,cursor:"pointer"},children:"Inside elevation"})]}):null,ci&&to?(0,R.jsx)("div",{id:"three-ctl-below",style:{flex:"1 1 auto",minHeight:0,position:"relative",marginTop:6},children:je&&ua&&typeof document<"u"?(0,ep.createPortal)(to,document.body):to}):null,je&&!h&&!bt?(0,R.jsx)("button",{type:"button",id:"phone-options",onClick:()=>{pn("colours"),Oe("half")},style:{position:"absolute",right:10,top:10,zIndex:8,minHeight:44,padding:"0 14px",borderRadius:12,border:"1px solid "+M.border.default,background:M.bg.base,color:M.text.primary,fontSize:15,fontWeight:700},children:"Options"}):null,je&&!ci&&to?to:null,bt&&!h?(0,R.jsx)("div",{id:"full-3d-bar",role:"group","aria-label":"Full view controls",style:{flex:"0 0 auto",display:"flex",flexWrap:"nowrap",overflowX:"auto",WebkitOverflowScrolling:"touch",scrollbarWidth:"none",gap:6,padding:"6px 8px",borderTop:"1px solid "+M.border.weak,background:M.bg.base,boxSizing:"border-box",width:"100%"},children:hi?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("button",{type:"button",id:"full-ward-open",onClick:qs,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open wardrobe"}),(0,R.jsx)("button",{type:"button",id:"full-ward-close",onClick:Il,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close wardrobe"}),(0,R.jsx)("button",{type:"button",id:"full-ward-inside",onClick:Cl,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Change the inside"}),(0,R.jsx)("button",{type:"button",id:"full-ward-elev","aria-pressed":wi,onClick:()=>ys(a=>!a),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:wi?M.fill.primary:M.fill.secondary,color:wi?M.text.onPrimary:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Inside elevation"})]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)("button",{type:"button",id:"full-open-all",onClick:Lh,style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:700,whiteSpace:"nowrap",cursor:"pointer"},children:"Open all"}),(0,R.jsx)("button",{type:"button",id:"full-close-all",onClick:()=>u&&u(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Close all"}),(0,R.jsx)("button",{type:"button",id:"full-lights","aria-pressed":G,onClick:()=>s(G?{lights:!1}:{lights:!0,lightLevel:Ii({lights:!0,lightLevel:e.lightLevel})||100}),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:G?M.fill.accentSubtle:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:G?"Lights off":"Lights on"}),(0,R.jsx)("button",{type:"button",id:"full-reset",onClick:()=>Nl(),style:{flex:"0 0 auto",minHeight:40,padding:"0 12px",borderRadius:10,border:"1px solid "+M.border.default,background:M.fill.secondary,color:M.text.primary,fontSize:14,fontWeight:600,whiteSpace:"nowrap",cursor:"pointer"},children:"Reset view"})]})}):null,Rl?(0,R.jsx)("div",{id:"unit-pop-dock",ref:iy,style:{flex:"0 0 auto",width:"100%",boxSizing:"border-box",padding:En?bt?"0 6px 6px":"6px 0 78px":0}}):null,hi&&!h&&!bt&&wi&&Rl?(0,R.jsx)("div",{id:"ward-elev-below-dock",style:{flex:"0 0 auto"},children:(0,R.jsx)(bd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>ys(!1)})}):null]}),ms?Jy:$y]});return(0,R.jsxs)("div",{style:h?{position:"absolute",inset:0}:void 0,children:[!bt&&!Ht&&!h&&k&&jt.w>0&&jt.w<300?(0,R.jsx)("div",{id:"auto-3d-top",style:{margin:"0 0 8px"},children:k}):null,bt?(0,R.jsx)(xg,{id:"view3d-full",exitId:"view3d-full-exit",label:"3D view, full screen",onExit:()=>{Ft(!1),Oi(!1)},title:(0,R.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",flex:"1 1 auto"},children:[Ht?Wy:null,C,Zl]}),children:nm}):nm,W?(0,R.jsx)("div",{style:{fontSize:15,color:M.text.danger,marginTop:6},children:W}):null,hi&&!h&&!bt&&wi&&!Rl?(0,R.jsx)(bd,{job:e,selWall:n?e.walls.findIndex(a=>(a.units||[]).some(b=>b.id===n)):-1,selId:n,onClose:()=>ys(!1)}):null]})}var Y,ep,R,p1,np,Ml,Sn,ph,Hs,Jx,Kx,Qx,jx,ty,jf,m1,Sl,y1=dr(()=>{Ug();pm();cv();lg();pv();fv();Y=Ci(Wh()),ep=Ci(jy());ld();Cm();dv();tv();Ea();ev();Bg();lv();zg();Ea();hv();iv();rv();nv();av();sv();Hg();Km();uv();Zx();R=Ci(ts()),p1=["pin-change-inside","pin-ward-elev","pin-sizes","pin-people","reset-view-pin"],np=["pin-close-all","pin-inside","pin-open-all","pin-open-wardrobe","pin-lights"],Ml=i=>i<=0?[]:[...p1,...np.slice(0,i-1)],Sn=(i,t,e)=>Math.max(t,Math.min(e,i)),ph=900,Hs=240,Jx=72,Kx=264,Qx=.006,jx=.005,ty=.22,jf=1.4,m1=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Sl=(i,t,e)=>i+(t-i)*e});y1();export{jf as ELEV_MAX,ty as ELEV_MIN,jx as ORBIT_ELEV,Qx as ORBIT_YAW,x1 as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

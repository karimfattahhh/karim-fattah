import{r as x,j as e,c as ve,w as Ce,b as xe,l as Fe,a as me,C as Se,d as de,e as Re}from"./index-D133JbDa.js";import{B as Oe}from"./Board-R-D9Zmho.js";const Le={aurora:{style:"streak",colors:["#f4efe9","#e9c2b8","#c2433f","#2a1e2a","#22395e","#6f97c2","#e5edf4"],scale:.7,warp:1.4,angle:-.62,gloss:.18,veins:0},ember:{style:"marble",colors:["#07090c","#16252c","#3d5f68","#1a1416","#a3201a","#ef4a2b","#ff8a5c"],scale:.62,warp:3.2,angle:-.5,gloss:.55,veins:.6},dusk:{style:"marble",colors:["#120c18","#3e2850","#8f6c9c","#2b1a24","#b3502f","#eab08a","#fbe7d2"],scale:.75,warp:3.6,angle:.8,gloss:.5,veins:.5},glacier:{style:"streak",colors:["#f7f8fa","#d9e2ea","#9fb4c7","#e8edf2","#bccbd8","#ffffff"],scale:.7,warp:1.6,angle:.35,gloss:.25,veins:0},verdant:{style:"marble",colors:["#070b08","#173024","#4f7a5a","#141812","#a7843a","#e9cf87","#fbf3d6"],scale:.7,warp:3.4,angle:2.1,gloss:.5,veins:.5}};function ze(t){let a=t.trim().replace(/^#/,"");a.length===3&&(a=a[0]+a[0]+a[1]+a[1]+a[2]+a[2]);const s=/^[0-9a-f]{6}$/i.test(a)?parseInt(a,16):8421504;return[s>>16&255,s>>8&255,s&255]}function be(t){let a=t>>>0;return()=>{a=a+1831565813>>>0;let s=a;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296}}function ke(t){let a=2166136261;for(let s=0;s<t.length;s++)a=Math.imul(a^t.charCodeAt(s),16777619);return a>>>0}function Te(t){const a=be(t),s=new Uint8Array(512),l=new Float32Array(512),n=[];for(let r=0;r<256;r++)n.push(r);for(let r=255;r>0;r--){const c=Math.floor(a()*(r+1)),g=n[r];n[r]=n[c],n[c]=g}for(let r=0;r<512;r++)s[r]=n[r&255];for(let r=0;r<256;r++){const c=a()*Math.PI*2;l[r*2]=Math.cos(c),l[r*2+1]=Math.sin(c)}const d=(r,c)=>{const g=Math.floor(r),m=Math.floor(c),b=r-g,v=c-m,i=g&255,h=m&255,R=s[i+s[h]]*2,D=s[i+1+s[h]]*2,I=s[i+s[h+1]]*2,$=s[i+1+s[h+1]]*2,H=l[R]*b+l[R+1]*v,X=l[D]*(b-1)+l[D+1]*v,J=l[I]*b+l[I+1]*(v-1),E=l[$]*(b-1)+l[$+1]*(v-1),O=b*b*b*(b*(b*6-15)+10),P=v*v*v*(v*(v*6-15)+10);return H+O*(X-H)+P*(J-H+O*(E-J-X+H))};return(r,c,g)=>{let m=0,b=.5;for(let v=0;v<g;v++){m+=b*d(r,c);const i=1.6*r+1.2*c+7.1;c=-1.2*r+1.6*c+3.3,r=i,b*=.5}return m}}function Ie(t,a,s,l){const n=Math.max(1,Math.round(t)),d=Math.max(1,Math.round(a)),r=s.colors.length>=2?s.colors:["#111111","#eeeeee"],c=r.map((j,A)=>({t:A/(r.length-1),c:ze(j)})),g=s.scale??.7,m=s.warp??3,b=s.gloss??.4,v=s.veins??0,i=s.style==="streak",h=Te(l*977+13),R=be(l+1),D=R()*50,I=R()*50,$=(s.angle??0)+(R()-.5)*.5,H=Math.cos($),X=Math.sin($),J=Math.min(n,d),E=Math.ceil(n/2)+3,O=Math.ceil(d/2)+3,P=new Float32Array(E*O),W=new Float32Array(E*O),T=new Float32Array(n*d),K=new Float32Array(n*d),B=new Uint8ClampedArray(n*d*4);let V=0;const se=j=>{for(let A=0;A<E;A++){const y=((A-1)*2-n/2)/J,k=((j-1)*2-d/2)/J;let f=(y*H-k*X)*g,u=(y*X+k*H)*g;i&&(f*=.14,u*=2.2),f+=D,u+=I;const N=h(f,u,3),F=h(f+5.2,u+1.3,3),U=h(f+m*N+1.7,u+m*F+9.2,3),S=h(f+m*N+8.3,u+m*F+2.8,3);P[j*E+A]=h(f+m*U,u+m*S,4),W[j*E+A]=Math.sqrt(N*N+F*F)}},pe=()=>{const j=(y,k,f,u)=>(-y+9*k+9*f-u)/16,A=new Float32Array(n*O);for(let y=0;y<O;y++){const k=y*E;for(let f=0;f<n;f++){const u=(f>>1)+1;A[y*n+f]=f&1?j(P[k+u-1],P[k+u],P[k+u+1],P[k+u+2]):P[k+u]}}for(let y=0;y<d;y++){const k=(y>>1)+1;for(let f=0;f<n;f++){T[y*n+f]=y&1?j(A[(k-1)*n+f],A[k*n+f],A[(k+1)*n+f],A[(k+2)*n+f]):A[k*n+f];const u=(f>>1)+1,N=W[k*E+u],F=f&1?(N+W[k*E+u+1])/2:N,U=y&1?f&1?(W[(k+1)*E+u]+W[(k+1)*E+u+1])/2:W[(k+1)*E+u]:F;K[y*n+f]=(F+U)/2}}},fe=()=>{const j=[],A=Math.max(1,Math.floor(T.length/4096));for(let S=0;S<T.length;S+=A)j.push(T[S]);j.sort((S,q)=>S-q);const y=j[Math.floor(j.length*.02)],f=1/(j[Math.floor(j.length*.98)]-y||1),u=-.55,N=-.65,F=.52,U=f*J*.012;for(let S=0;S<d;S++)for(let q=0;q<n;q++){const C=S*n+q;let G=(T[C]-y)*f;G=G<0?0:G>1?1:G;let Z=1;for(;Z<c.length-1&&c[Z].t<G;)Z++;const _=c[Z-1],Y=c[Z];let L=(G-_.t)/(Y.t-_.t||1);L=L<0?0:L>1?1:L,L=L*L*(3-2*L);const Q=(T[q<n-1?C+1:C]-T[q>0?C-1:C])*U,te=(T[S<d-1?C+n:C]-T[S>0?C-n:C])*U,o=(-Q*u-te*N+F)/Math.sqrt(Q*Q+te*te+1),p=Math.pow(o>0?o:0,24)*b*255,w=1+.035*Math.sin(G*150+K[C]*24),M=v*Math.max(0,1-Math.abs(K[C]-.42)*14)*.6,z=(.82+.28*o)*w*(1-M);B[C*4]=(_.c[0]+(Y.c[0]-_.c[0])*L)*z+p,B[C*4+1]=(_.c[1]+(Y.c[1]-_.c[1])*L)*z+p,B[C*4+2]=(_.c[2]+(Y.c[2]-_.c[2])*L)*z+p,B[C*4+3]=255}};return{width:n,height:d,pixels:B,step:j=>{if(V>=O)return!0;const A=Math.min(O,V+Math.max(1,j));for(;V<A;)se(V++);return V<O?!1:(pe(),fe(),!0)}}}function Be(t,a){return a<=1?0:t/(a-1)*2-1}const qe=t=>typeof t=="string"?Le[t]:t,we=new Map,ee=[];let ue=!1;function De(){if(ue)return;ue=!0;const t=()=>{const a=performance.now()+7;for(;ee.length&&performance.now()<a;){const s=ee[0];if(s.job.step(4)){ee.shift();const l=document.createElement("canvas");l.width=s.job.width,l.height=s.job.height,l.getContext("2d")?.putImageData(new ImageData(s.job.pixels,l.width,l.height),0,0),s.done(l)}}ee.length?requestAnimationFrame(t):ue=!1};requestAnimationFrame(t)}function Pe(t,a,s,l,n){const d=JSON.stringify([t,a,s,l]);let r=we.get(d);return r||(r=new Promise(c=>{let g=ee.length;for(;g>1&&ee[g-1].priority>n;)g--;ee.splice(g,0,{job:Ie(s,l,t,a),priority:n,done:c}),De()}),we.set(d,r)),r}function ye({art:t,seed:a,w:s,h:l,density:n,priority:d,className:r}){const c=x.useRef(null),[g,m]=x.useState(!1),b=qe(t),v=JSON.stringify(b),i=Math.round(s*n),h=Math.round(l*n);return x.useEffect(()=>{let R=!0;return m(!1),Pe(JSON.parse(v),a,i,h,d).then(D=>{const I=c.current;!R||!I||(I.width=D.width,I.height=D.height,I.getContext("2d")?.drawImage(D,0,0),m(!0))}),()=>{R=!1}},[v,a,i,h,d]),e.jsx("canvas",{ref:c,"aria-hidden":"true",className:r,"data-ready":g||void 0,style:{width:s,height:l,maxWidth:"none"}})}const oe=340,ie=272,je=54,He=74,le=ie-He,Ne=272,Me=184,Ae="M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z",Ee="M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 "+(le-22)+"A22 22 0 0 1 318 "+le+"L22 "+le+"A22 22 0 0 1 0 "+(le-22)+"Z",_e=4,$e=[{name:"Cover — final",meta:"PNG · 4.8 MB",art:"ember"},{name:"Moodboard",meta:"24 images",art:"dusk"},{name:"Brief.pdf",meta:"PDF · 1.2 MB"}];function We({label:t="My Files",meta:a,tone:s="light",art:l="aurora",seed:n=3,image:d,files:r=$e,action:c="add",onAdd:g,onFilesChange:m,menu:b=[],labelPlacement:v="bottom-left",open:i,defaultOpen:h=!1,onOpenChange:R,onFileSelect:D,width:I=340,appear:$=!0,appearDelay:H=0,className:X,style:J}){const E=x.useId().replace(/:/g,""),O=x.useRef(null),P=x.useRef(null),W=x.useRef(null),T=x.useRef(null),K=x.useRef(null),[B,V]=x.useState(r),se=x.useRef(r.map((o,p)=>p)),pe=x.useRef(r.length),[fe,he]=x.useState(null),[j,A]=x.useState(0),[y,k]=x.useState(h),f=i??y,u=x.useCallback(o=>{i===void 0&&k(o),R?.(o)},[i,R]),[N,F]=x.useState(!1),[U,S]=x.useState(!$),q=I/oe,C=Math.min(1.5,Math.max(1,typeof window>"u"?1:window.devicePixelRatio||1))*q;x.useEffect(()=>{if(!$)return;const o=O.current;if(!o||typeof IntersectionObserver>"u"){S(!0);return}let p=0;const w=new IntersectionObserver(M=>{M.some(z=>z.isIntersecting)&&(w.disconnect(),p=window.setTimeout(()=>S(!0),H))},{threshold:.25});return w.observe(o),()=>{w.disconnect(),window.clearTimeout(p)}},[$,H]),x.useEffect(()=>{const o=O.current;if(!o)return;let p=0,w=0,M=0;const z=()=>{p=0,o.style.setProperty("--gf-px",w.toFixed(3)),o.style.setProperty("--gf-py",M.toFixed(3))},ne=ae=>{if(ae.pointerType==="touch")return;const ce=o.getBoundingClientRect();w=(ae.clientX-ce.left)/ce.width*2-1,M=(ae.clientY-ce.top)/ce.height*2-1,p||(p=requestAnimationFrame(z))},re=()=>{w=0,M=0,p||(p=requestAnimationFrame(z))};return o.addEventListener("pointermove",ne),o.addEventListener("pointerleave",re),()=>{o.removeEventListener("pointermove",ne),o.removeEventListener("pointerleave",re),cancelAnimationFrame(p)}},[]),x.useEffect(()=>{P.current?.toggleAttribute("inert",!f)},[f]),x.useEffect(()=>{if(!f&&!N)return;const o=w=>{w.key==="Escape"&&(N?(F(!1),T.current?.focus()):(u(!1),W.current?.focus()))},p=w=>{const M=w.target;N&&!K.current?.contains(M)&&!T.current?.contains(M)&&F(!1),f&&!N&&!O.current?.contains(M)&&u(!1)};return document.addEventListener("keydown",o),document.addEventListener("pointerdown",p),()=>{document.removeEventListener("keydown",o),document.removeEventListener("pointerdown",p)}},[f,N,u]),x.useEffect(()=>{N&&K.current?.querySelector("[role=menuitem]")?.focus()},[N]);const G=()=>{const p=g?.(B)||{name:"Untitled "+(B.length+1),meta:"Just now"},w=[...B,p],M=pe.current++;se.current=[...se.current,M],V(w),he(M),A(z=>z+1),m?.(w)},Z=[{label:f?"Close folder":"Open folder",onSelect:()=>u(!f)},...b],_=o=>{const p=Array.from(K.current?.querySelectorAll("[role=menuitem]")??[]),w=p.indexOf(document.activeElement),M=z=>{o.preventDefault(),p[(z+p.length)%p.length]?.focus()};o.key==="ArrowDown"?M(w+1):o.key==="ArrowUp"?M(w-1):o.key==="Home"?M(0):o.key==="End"?M(p.length-1):o.key==="Tab"&&F(!1)},Y=Math.max(0,B.length-_e),L=B.slice(Y),Q=B.length,te=a??Q+(Q===1?" item":" items");return e.jsxs("div",{ref:O,className:"gf-root"+(X?" "+X:""),"data-tone":s,"data-open":f||void 0,"data-entered":U||void 0,"data-place":v,style:{width:I,height:(ie+je)*q,...J},children:[e.jsx("style",{children:Ge}),e.jsx("div",{className:"gf-stage",style:{transform:"translateY("+je*q+"px) scale("+q+")"},children:e.jsxs("div",{className:"gf-tilt",children:[e.jsx("div",{className:"gf-shadow","aria-hidden":"true"}),e.jsxs("div",{className:"gf-back",style:{clipPath:"path('"+Ae+"')"},"aria-hidden":"true",children:[d?e.jsx("img",{className:"gf-art",src:d,alt:"",width:oe+24,height:ie+24,draggable:!1}):l!=="none"?e.jsx(ye,{className:"gf-art",art:l,seed:n,w:oe+24,h:ie+24,density:C,priority:0}):null,e.jsx("div",{className:"gf-back-sheen"})]}),e.jsx("svg",{className:"gf-rim gf-back-rim",viewBox:"0 0 "+oe+" "+ie,"aria-hidden":"true",children:e.jsx("path",{d:Ae})}),e.jsxs("div",{className:"gf-front"+(j?" gf-front--bump":""),style:{clipPath:"path('"+Ee+"')"},children:[e.jsx("div",{className:"gf-tint","aria-hidden":"true"}),e.jsx("div",{className:"gf-spec","aria-hidden":"true"}),e.jsxs("svg",{className:"gf-rim gf-front-rim",viewBox:"0 0 "+oe+" "+le,"aria-hidden":"true",children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:"gf-rim-"+E,x1:"0",y1:"0",x2:"0",y2:"1",children:[e.jsx("stop",{offset:"0",stopColor:"#fff",stopOpacity:"0.95"}),e.jsx("stop",{offset:"0.35",stopColor:"#fff",stopOpacity:"0.35"}),e.jsx("stop",{offset:"1",stopColor:"#fff",stopOpacity:"0.12"})]})}),e.jsx("path",{d:Ee,stroke:"url(#gf-rim-"+E+")"})]}),e.jsx("button",{ref:W,type:"button",className:"gf-hit","aria-expanded":f,"aria-label":(f?"Close ":"Open ")+t+", "+Q+(Q===1?" item":" items"),onClick:()=>{F(!1),u(!f)}}),e.jsxs("div",{className:"gf-label",children:[e.jsx("span",{className:"gf-title",children:t}),e.jsx("span",{className:"gf-meta",children:te},te)]})]},j),e.jsx("div",{ref:P,className:"gf-files",role:"list","aria-label":t+" contents",children:L.map((o,p)=>{const w=se.current[Y+p],M=Be(p,L.length),z=be(ke(o.name)+w),ne=!!(o.art||o.image),re=e.jsxs(e.Fragment,{children:[ne?o.image?e.jsx("img",{className:"gf-sheet-art",src:o.image,alt:"",width:Ne,height:Me,draggable:!1}):e.jsx(ye,{className:"gf-sheet-art",art:o.art,seed:ke(o.name)%997,w:Ne,h:Me,density:Math.min(C,1.25),priority:1}):e.jsxs("span",{className:"gf-lines","aria-hidden":"true",children:[e.jsx("i",{style:{width:"86%"}}),e.jsx("i",{style:{width:"92%"}}),e.jsx("i",{style:{width:"64%"}}),e.jsx("i",{style:{width:"88%"}}),e.jsx("i",{style:{width:"42%"}})]}),e.jsxs("span",{className:"gf-sheet-head",children:[e.jsx("span",{className:"gf-sheet-name",children:o.name}),o.meta?e.jsx("span",{className:"gf-sheet-meta",children:o.meta}):null]})]}),ae={className:"gf-sheet"+(ne?" gf-sheet--art":"")+(w===fe?" gf-sheet--drop":""),style:{"--gf-slot":M,"--gf-depth":L.length-1-p,"--gf-jx":((z()-.5)*10).toFixed(2)+"px","--gf-jr":((z()-.5)*3.2).toFixed(2)+"deg",zIndex:p+1},onAnimationEnd:w===fe?()=>he(null):void 0};return e.jsx("div",{role:"listitem",className:"gf-sheet-slot",children:o.href?e.jsx("a",{...ae,href:o.href,onClick:()=>D?.(o,Y+p),children:re}):e.jsx("button",{...ae,type:"button",onClick:()=>D?.(o,Y+p),children:re})},w)})}),c!=="none"?e.jsx("button",{ref:T,type:"button",className:"gf-key gf-key--"+c,"aria-label":c==="add"?"Add a file to "+t:"More options for "+t,"aria-haspopup":c==="more"?"menu":void 0,"aria-expanded":c==="more"?N:void 0,"aria-controls":c==="more"?"gf-menu-"+E:void 0,onClick:()=>c==="add"?G():F(o=>!o),children:c==="add"?e.jsx("svg",{className:"gf-glyph gf-glyph--plus",viewBox:"0 0 24 24","aria-hidden":"true",children:e.jsx("path",{d:"M12 4.5v15M4.5 12h15"})},j):e.jsxs("svg",{className:"gf-glyph gf-glyph--more",viewBox:"0 0 30 12","aria-hidden":"true",children:[e.jsx("rect",{x:"1",y:"1.5",width:"8",height:"9",rx:"3.4"}),e.jsx("rect",{x:"11",y:"1.5",width:"8",height:"9",rx:"3.4"}),e.jsx("rect",{x:"21",y:"1.5",width:"8",height:"9",rx:"3.4"})]})}):null,c==="more"?e.jsx("div",{ref:K,id:"gf-menu-"+E,role:"menu","aria-label":t+" options",className:"gf-menu","data-open":N||void 0,onKeyDown:_,children:Z.map((o,p)=>e.jsx("button",{type:"button",role:"menuitem",tabIndex:N?-1:void 0,disabled:!N,className:"gf-menu-item"+(o.danger?" gf-menu-item--danger":""),onClick:()=>{F(!1),T.current?.focus(),o.onSelect?.()},children:o.label},o.label+p))}):null]})})]})}const Ge=`
.gf-root {
  --gf-px: 0;
  --gf-py: 0;
  --gf-ease: cubic-bezier(.2, .8, .2, 1);
  --gf-spring: cubic-bezier(.34, 1.36, .5, 1);
  --gf-hinge: 0deg;
  --gf-lift: 42px;
  --gf-spread: 0px;
  --gf-fan: 0deg;
  --gf-stack: 15px;
  --gf-ink: #141416;
  --gf-ink-soft: rgba(20, 20, 22, .55);
  position: relative;
  display: inline-block;
  flex: none;
  vertical-align: top;
  font-family: ui-sans-serif, system-ui, -apple-system, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gf-root[data-tone="dark"] { --gf-ink: #f5f5f7; --gf-ink-soft: rgba(245, 245, 247, .58); }
.gf-root:hover, .gf-root:focus-within { --gf-hinge: -11deg; --gf-lift: -34px; --gf-spread: 8px; --gf-fan: 1.4deg; --gf-stack: 10px; }
.gf-root[data-open] { --gf-hinge: -24deg; --gf-lift: -96px; --gf-spread: 40px; --gf-fan: 5deg; --gf-stack: 30px; }

.gf-stage {
  position: absolute;
  left: 0;
  top: 0;
  width: 340px;
  height: 272px;
  transform-origin: 0 0;
}
.gf-tilt {
  position: absolute;
  inset: 0;
  transform: perspective(1400px) rotateX(calc(var(--gf-py) * -3deg)) rotateY(calc(var(--gf-px) * 4deg));
  transition: transform .9s var(--gf-ease);
}

.gf-shadow {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: -6px;
  height: 60px;
  border-radius: 40px;
  background: rgba(16, 18, 24, .34);
  filter: blur(22px);
  transform: translateX(calc(var(--gf-px) * -8px));
  transition: transform .9s var(--gf-ease), opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-shadow { background: rgba(0, 0, 0, .62); }

.gf-back {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: linear-gradient(180deg, #f3f3f4 0%, #e3e3e6 100%);
}
.gf-root[data-tone="dark"] .gf-back { background: linear-gradient(180deg, #2a2a2e 0%, #121214 100%); }
.gf-art {
  position: absolute;
  left: -12px;
  top: -12px;
  max-width: none;
  object-fit: cover;
  transform: translate(calc(var(--gf-px) * -7px), calc(var(--gf-py) * -6px)) scale(1.02);
  transition: transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);
}
canvas.gf-art { opacity: 0; filter: blur(14px) saturate(.6); }
canvas.gf-art[data-ready] { opacity: 1; filter: none; }
.gf-back-sheen {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, 0) 22%),
    radial-gradient(120% 80% at 80% 0%, rgba(255, 255, 255, .16), rgba(255, 255, 255, 0) 60%);
  pointer-events: none;
}

.gf-rim {
  position: absolute;
  left: 0;
  top: 0;
  max-width: none;
  overflow: visible;
  pointer-events: none;
  fill: none;
}
.gf-back-rim { width: 340px; height: 272px; }
.gf-back-rim path { stroke: rgba(255, 255, 255, .45); stroke-width: 1; }
.gf-root[data-tone="dark"] .gf-back-rim path { stroke: rgba(255, 255, 255, .16); }

/* ---- files ---------------------------------------------------------------- */
.gf-files {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  /* nothing hangs out of the bottom of the pocket, however tall the stack */
  clip-path: inset(-400px -400px 10px -400px);
}
.gf-sheet-slot { display: contents; }
.gf-sheet {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  left: 34px;
  top: 96px;
  width: 272px;
  height: 184px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  pointer-events: auto;
  background: linear-gradient(180deg, #ffffff 0%, #f2f2f0 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    0 0 0 .5px rgba(0, 0, 0, .1),
    0 10px 26px -8px rgba(10, 12, 20, .28);
  transform-origin: 50% 100%;
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1))
    rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));
  transition:
    transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms),
    box-shadow .4s var(--gf-ease),
    translate .9s var(--gf-ease),
    opacity .9s var(--gf-ease);
}
.gf-root[data-tone="dark"] .gf-sheet { background: linear-gradient(180deg, #2c2c30 0%, #1c1c1f 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .14), 0 0 0 .5px rgba(255, 255, 255, .08), 0 12px 28px -8px rgba(0, 0, 0, .7); }
.gf-sheet--art { background: #1a1a1d; }
.gf-root[data-open] .gf-sheet:hover,
.gf-root[data-open] .gf-sheet:focus-visible {
  transform:
    translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px))
    rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .1), 0 22px 40px -12px rgba(10, 12, 20, .42);
  transition-delay: 0s;
}
.gf-sheet:focus-visible { outline: 2px solid #4c8dff; outline-offset: 2px; }
.gf-sheet-art {
  position: absolute;
  left: 0;
  top: 0;
  width: 272px;
  height: 184px;
  max-width: none;
  object-fit: cover;
  transition: opacity .9s var(--gf-ease), filter .9s var(--gf-ease);
}
canvas.gf-sheet-art { opacity: 0; filter: blur(10px); }
canvas.gf-sheet-art[data-ready] { opacity: 1; filter: none; }
.gf-sheet--art::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(0, 0, 0, .42) 0%, rgba(0, 0, 0, 0) 34%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .2);
  pointer-events: none;
}
.gf-sheet-head {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 11px;
  z-index: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  white-space: nowrap;
}
.gf-sheet-name {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12.5px;
  font-weight: 560;
  letter-spacing: -.005em;
  color: #18181b;
}
.gf-sheet-meta {
  flex: none;
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  letter-spacing: .02em;
  color: rgba(24, 24, 27, .5);
}
.gf-root[data-tone="dark"] .gf-sheet-name, .gf-sheet--art .gf-sheet-name { color: #fafafa; }
.gf-root[data-tone="dark"] .gf-sheet-meta, .gf-sheet--art .gf-sheet-meta { color: rgba(250, 250, 250, .66); }
.gf-lines {
  position: absolute;
  left: 14px;
  right: 14px;
  top: 40px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.gf-lines i {
  display: block;
  height: 5px;
  border-radius: 3px;
  background: rgba(24, 24, 27, .08);
}
.gf-lines i:first-child { height: 9px; margin-bottom: 4px; background: rgba(24, 24, 27, .14); }
.gf-root[data-tone="dark"] .gf-lines i { background: rgba(255, 255, 255, .08); }
.gf-root[data-tone="dark"] .gf-lines i:first-child { background: rgba(255, 255, 255, .16); }

.gf-sheet--drop { animation: gf-drop .85s var(--gf-ease) both; }
@keyframes gf-drop {
  0% { translate: 0 -190px; rotate: -9deg; opacity: 0; }
  35% { opacity: 1; }
  72% { translate: 0 10px; rotate: 1deg; }
  100% { translate: 0 0; rotate: 0deg; opacity: 1; }
}

/* ---- front glass ----------------------------------------------------------- */
.gf-front {
  position: absolute;
  left: 0;
  top: 74px;
  width: 340px;
  height: 198px;
  z-index: 10;
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  backdrop-filter: blur(22px) saturate(1.5);
  transform-origin: 50% 100%;
  transform: perspective(760px) rotateX(var(--gf-hinge));
  transition: transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);
}
.gf-front--bump { animation: gf-bump .7s var(--gf-ease) .38s both; }
@keyframes gf-bump {
  0% { scale: 1; }
  35% { scale: 1.018 .975; }
  70% { scale: .996 1.006; }
  100% { scale: 1; }
}
.gf-tint {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .5) 42%, rgba(252, 252, 252, .93) 100%);
}
.gf-root[data-tone="dark"] .gf-tint {
  background: linear-gradient(180deg, rgba(18, 18, 20, .18) 0%, rgba(14, 14, 16, .62) 46%, rgba(8, 8, 10, .94) 100%);
}
.gf-spec {
  position: absolute;
  inset: 0;
  background: radial-gradient(260px 200px at calc(50% + var(--gf-px) * 46%) calc(30% + var(--gf-py) * 40%), rgba(255, 255, 255, .5), rgba(255, 255, 255, 0) 70%);
  mix-blend-mode: soft-light;
  opacity: .9;
  transition: background-position .6s var(--gf-ease);
  pointer-events: none;
}
.gf-root[data-tone="dark"] .gf-spec { mix-blend-mode: screen; opacity: .16; }
.gf-front-rim { width: 340px; height: 198px; }
.gf-front-rim path { stroke-width: 2.4; transition: stroke-width .3s var(--gf-ease); }
.gf-root[data-tone="dark"] .gf-front-rim { opacity: .55; }

.gf-hit {
  all: unset;
  position: absolute;
  inset: 0;
  z-index: 1;
  cursor: pointer;
}
.gf-hit:focus-visible ~ .gf-label .gf-title { text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px; }
.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path { stroke-width: 5; }

.gf-label {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 200px;
  pointer-events: none;
  color: var(--gf-ink);
}
.gf-root[data-place="bottom-left"] .gf-label { left: 28px; bottom: 32px; }
.gf-root[data-place="top-left"] .gf-label { left: 28px; top: 34px; }
.gf-root[data-place="top-right"] .gf-label { right: 32px; top: 52px; align-items: flex-start; }
.gf-title {
  font-size: 18px;
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -.012em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.gf-meta {
  font-family: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: .03em;
  color: var(--gf-ink-soft);
  white-space: nowrap;
  animation: gf-roll .5s var(--gf-ease) both;
}
@keyframes gf-roll {
  from { opacity: 0; translate: 0 7px; filter: blur(3px); }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}

/* ---- the key: + or ··· ------------------------------------------------------ */
.gf-key {
  all: unset;
  box-sizing: border-box;
  position: absolute;
  right: 22px;
  bottom: 22px;
  z-index: 12;
  width: 58px;
  height: 58px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), background .35s var(--gf-ease);
}
.gf-key:hover { transform: translateY(-2px); }
.gf-key:active { transform: translateY(0) scale(.93); transition-duration: .12s; }
.gf-key:focus-visible { outline: 2px solid #4c8dff; outline-offset: 3px; }
.gf-key--add {
  color: #fff;
  background: radial-gradient(120% 90% at 50% 0%, #3a3a3f 0%, #121214 55%, #050506 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .22),
    inset 0 -3px 8px rgba(0, 0, 0, .7),
    0 0 0 1px rgba(0, 0, 0, .75),
    0 14px 22px -8px rgba(0, 0, 0, .55),
    0 3px 6px -2px rgba(0, 0, 0, .35);
}
.gf-root[data-tone="dark"] .gf-key--add {
  color: #111113;
  background: radial-gradient(120% 90% at 50% 0%, #ffffff 0%, #ececee 55%, #d2d2d6 100%);
  box-shadow: inset 0 1px 0 #fff, inset 0 -3px 8px rgba(0, 0, 0, .14), 0 0 0 1px rgba(0, 0, 0, .4), 0 14px 22px -8px rgba(0, 0, 0, .7);
}
.gf-key--more {
  color: #111113;
  background: linear-gradient(180deg, rgba(255, 255, 255, .92) 0%, rgba(226, 226, 230, .82) 100%);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  box-shadow:
    inset 0 1px 0 #fff,
    inset 0 -2px 4px rgba(0, 0, 0, .06),
    0 0 0 1px rgba(0, 0, 0, .16),
    0 10px 18px -8px rgba(0, 0, 0, .3);
}
.gf-root[data-tone="dark"] .gf-key--more {
  color: #f5f5f7;
  background: linear-gradient(180deg, rgba(255, 255, 255, .16) 0%, rgba(255, 255, 255, .06) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), 0 0 0 1px rgba(255, 255, 255, .1), 0 10px 18px -8px rgba(0, 0, 0, .6);
}
.gf-key--more[aria-expanded="true"] { transform: scale(.96); }
.gf-glyph { display: block; max-width: none; fill: none; stroke: currentColor; stroke-linecap: round; }
.gf-glyph--plus { width: 26px; height: 26px; stroke-width: 1.6; animation: gf-turn .6s var(--gf-spring); }
.gf-glyph--more { width: 30px; height: 12px; stroke-width: 1.7; }
@keyframes gf-turn { from { rotate: -90deg; } to { rotate: 0deg; } }

/* ---- menu ------------------------------------------------------------------- */
.gf-menu {
  position: absolute;
  right: 22px;
  bottom: 90px;
  z-index: 20;
  min-width: 176px;
  padding: 6px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  background: rgba(252, 252, 253, .72);
  -webkit-backdrop-filter: blur(24px) saturate(1.6);
  backdrop-filter: blur(24px) saturate(1.6);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .9), 0 0 0 .5px rgba(0, 0, 0, .14), 0 24px 48px -16px rgba(10, 12, 20, .4);
  transform-origin: 100% 100%;
  opacity: 0;
  visibility: hidden;
  transform: translateY(6px) scale(.94);
  transition: opacity .2s var(--gf-ease), transform .32s var(--gf-spring), visibility 0s .32s;
}
.gf-menu[data-open] { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
.gf-root[data-tone="dark"] .gf-menu { background: rgba(30, 30, 34, .72); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .1), 0 0 0 .5px rgba(255, 255, 255, .1), 0 24px 48px -16px rgba(0, 0, 0, .8); }
.gf-menu-item {
  all: unset;
  box-sizing: border-box;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 450;
  color: #18181b;
  cursor: pointer;
}
.gf-root[data-tone="dark"] .gf-menu-item { color: #f4f4f5; }
.gf-menu-item:hover, .gf-menu-item:focus-visible { background: rgba(24, 24, 27, .07); }
.gf-root[data-tone="dark"] .gf-menu-item:hover, .gf-root[data-tone="dark"] .gf-menu-item:focus-visible { background: rgba(255, 255, 255, .09); }
.gf-menu-item--danger { color: #d92d20; }
.gf-root[data-tone="dark"] .gf-menu-item--danger { color: #ff6b5e; }

/* ---- entrance: the folder assembles itself ---------------------------------- */
.gf-root:not([data-entered]) .gf-back,
.gf-root:not([data-entered]) .gf-back-rim { translate: 0 22px; opacity: 0; }
.gf-root:not([data-entered]) .gf-sheet { translate: 0 -120px; opacity: 0; }
.gf-root:not([data-entered]) .gf-front { translate: 0 46px; opacity: 0; }
.gf-root:not([data-entered]) .gf-key { opacity: 0; scale: .6; }
.gf-root:not([data-entered]) .gf-shadow { opacity: 0; }
.gf-back, .gf-back-rim { transition: translate 1s var(--gf-ease), opacity .9s var(--gf-ease); }
.gf-root[data-entered] .gf-sheet { transition-delay: calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms); }
.gf-root[data-entered] .gf-front { transition-delay: 0s, .42s, .42s; }
.gf-key { transition: transform .35s var(--gf-spring), box-shadow .35s var(--gf-ease), opacity .6s var(--gf-ease) .7s, scale .7s var(--gf-spring) .7s; }

@media (prefers-reduced-motion: reduce) {
  .gf-root *, .gf-root *::before, .gf-root *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation: none !important;
  }
  .gf-tilt { transform: none; }
}
`,Ye=180;function Xe(t){const[a,s,l]=[1,3,5].map(n=>parseInt(t.slice(n,n+2),16)/255);return .2126*a+.7152*s+.0722*l}function Je(t){const a=t.filter(s=>Xe(s)<.55).slice(0,3);return`linear-gradient(90deg, ${(a.length>1?a:["#0d0d0d","#69626d"]).join(", ")})`}function Ke({label:t,meta:a,colors:s,files:l,i:n,href:d,line:r,go:c,direct:g=!1,width:m=Ye}){const b=x.useRef(!1),[v,i]=x.useState(!1);return e.jsxs("li",{className:"wf","data-open":v||void 0,"data-direct":g||void 0,style:{"--fw":`${m}px`},onMouseEnter:g?()=>i(!0):void 0,onMouseLeave:g?()=>i(!1):void 0,onClickCapture:h=>{const R=h.target;(g?!R.closest(".gf-root, .wf-name, .wf-line"):!b.current||!R.closest(".gf-hit"))||(h.preventDefault(),h.stopPropagation(),c(d,t))},children:[e.jsx(We,{label:t,meta:a,art:{style:"streak",colors:s,scale:.7,warp:1.6,angle:-.5+n*.4,gloss:.2,veins:0},seed:n+3,files:l,action:"none",width:m,appearDelay:n*100,...g?{open:v}:{onOpenChange:h=>{b.current=h,i(h)}}}),e.jsx("span",{className:"wf-name",style:{backgroundImage:Je(s)},children:t}),e.jsx("p",{className:"wf-line",children:r}),!g&&e.jsx("span",{className:"wf-go","aria-hidden":"true",children:"Once more to open"})]})}function ge({href:t,label:a,go:s,className:l,children:n}){return e.jsx("a",{className:l,href:de(t),onClick:d=>{d.preventDefault(),s(t,a)},children:n})}function Ue({company:t,brand:a,go:s}){return e.jsx("li",{children:e.jsxs(ge,{className:"cv-brand",href:me(t,a),label:a.name,go:s,children:[e.jsx("span",{className:"cv-logo",style:{background:a.tile},children:e.jsx("img",{src:a.logo,alt:""})}),e.jsx("span",{className:"cv-name",children:a.name}),e.jsx("span",{className:"cv-line",children:a.line})]})})}function Qe(t,a){const s=Re(t).filter(n=>n.brand===a.slug);for(const n of s){const d=xe[n.slug];if(!d)continue;const r=d.reduce((g,m)=>g+m.frames.length,0);return{files:["christmas","brochure","company-profile","website"].map(g=>d.find(m=>m.slug===g)).filter(g=>g!==void 0).map(g=>({name:g.name,meta:`${g.frames.length}`,image:g.frames[0].src,href:de(`${me(t,a)}/${g.slug}`)})),meta:`${d.length} boards · ${r} frames`}}const l=s.flatMap(n=>n.images.map((d,r)=>({name:r?`${n.name} ${r+1}`:n.name,image:d,href:de("#/work/"+n.slug)})));return{files:l.slice(0,4),meta:l.length?`${l.length} images`:"Coming soon"}}function et({company:t,brand:a,section:s,go:l,open:n}){const d=x.useRef(null),r=a?{href:ve(t),label:t.name}:{href:"#/work",label:"All work"},c=Ce(t,a),g=c.find(i=>xe[i.slug]),m=g&&xe[g.slug],b=a?a.name:t.name,v=x.useMemo(()=>t.brands.map(i=>Qe(t,i)),[t]);return x.useEffect(()=>{d.current?.scrollTo({top:0})},[t.slug,a?.slug]),x.useEffect(()=>{const i=h=>h.key==="Escape"&&l(r.href,r.label);return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[l,r.href,r.label]),a&&m?e.jsx(Oe,{sections:m,title:a.name,focus:s,onClose:()=>l(r.href,r.label)}):e.jsxs("main",{ref:d,className:"pv cv","aria-labelledby":"cv-title",children:[e.jsxs("aside",{className:"pv-info",children:[e.jsxs("nav",{className:"cv-crumbs","aria-label":"Breadcrumb",children:[e.jsx(ge,{href:"#/work",label:"Work",go:l,children:"Work"})," / ",a?e.jsxs(e.Fragment,{children:[e.jsx(ge,{href:ve(t),label:t.name,go:l,children:t.name})," / ",e.jsx("span",{"aria-current":"page",children:a.name})]}):e.jsx("span",{"aria-current":"page",children:t.name})]}),e.jsx("dl",{children:e.jsxs("div",{className:"pv-row",children:[e.jsx("dt",{children:"About"}),e.jsx("dd",{children:a?a.line:t.about})]})}),(t.role.length>0||t.date)&&e.jsxs("dl",{className:"pv-row pv-pair",children:[t.role.length>0&&e.jsxs("div",{children:[e.jsx("dt",{children:"Role"}),e.jsx("dd",{children:t.role.map(i=>e.jsx("span",{children:i},i))})]}),t.date&&e.jsxs("div",{children:[e.jsx("dt",{children:"Date"}),e.jsx("dd",{children:t.date})]})]}),e.jsxs(ge,{className:"pv-close",href:r.href,label:r.label,go:l,children:["← ",r.label]})]}),e.jsxs("h1",{id:"cv-title",className:"pv-title","data-long":b.length>9,style:{"--len":Fe(b)},children:[e.jsx("span",{className:"sr-only",children:a?t.name+": ":t.category+": "}),b]}),e.jsxs("div",{className:"cv-col",children:[a&&!m&&e.jsx("div",{className:"cv-hero",style:{background:a.tile},children:e.jsx("img",{src:a.logo,alt:""})}),!a&&t.brands.length>0&&e.jsxs("section",{className:"cv-section",children:[e.jsxs("h2",{className:"fr-label",children:["The family · ",t.brands.length," brands · open one to see the work"]}),e.jsx("ul",{className:"wf-grid",children:t.brands.map((i,h)=>e.jsx(Ke,{label:i.name,colors:i.colors,i:h,href:me(t,i),line:i.line,go:l,direct:!0,width:200,...v[h]},i.slug))})]}),(a||t.brands.length===0)&&e.jsxs("section",{className:"cv-section",children:[e.jsx("h2",{className:"fr-label",children:"Work"}),c.length>0?e.jsx("ul",{className:"cv-work",children:c.map(i=>e.jsx("li",{children:e.jsxs("a",{className:"cv-case",href:de("#/work/"+i.slug),onClick:h=>{h.preventDefault(),n(i.slug)},children:[e.jsx("span",{className:"cv-thumb",children:i.images[0]?e.jsx("img",{src:i.images[0],alt:"",loading:"lazy"}):e.jsx(Se,{project:i})}),e.jsxs("span",{className:"cv-name",children:[i.name," ",e.jsx("span",{"aria-hidden":"true",children:"→"})]}),e.jsx("span",{className:"cv-line",children:i.line})]})},i.slug))}):e.jsx("p",{className:"cv-empty",children:"Case study in progress."})]}),a&&e.jsxs("section",{className:"cv-section",children:[e.jsxs("h2",{className:"fr-label",children:["Also in ",t.name]}),e.jsx("ul",{className:"cv-brands cv-brands-small",children:t.brands.filter(i=>i.slug!==a.slug).map(i=>e.jsx(Ue,{company:t,brand:i,go:l},i.slug))})]})]})]})}export{et as default};

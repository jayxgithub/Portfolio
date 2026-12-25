(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,61802,e=>{"use strict";var t=e.i(43476);let i=(0,e.i(75254).f)("send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);var s=e.i(71645),r=e.i(35498);function a({title:e,subtitle:i}){return(0,t.jsxs)("div",{className:"flex flex-col items-center gap-4 text-center",children:[(0,t.jsx)("h2",{className:"text-foreground font-serif text-[2rem] leading-[1.1] font-medium tracking-tight sm:text-[2.75rem]",children:e}),i?(0,t.jsx)("p",{className:"text-foreground/60 max-w-[38ch] text-[17px] leading-[1.4] tracking-tight sm:text-[19px]",children:i}):null]})}var l=e.i(83821);let n=["PCB design","Schematic design","Embedded firmware","Debugging / testing","Other"],o="border-foreground/10 bg-background text-foreground placeholder:text-foreground/35 focus-visible:outline-ring w-full rounded-2xl border px-4 py-3 text-[15px] tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid";e.s(["ContactForm",0,function(){let[e,h]=(0,s.useState)("idle");async function u(e){e.preventDefault();let t=e.currentTarget,i=new FormData(t),s=String(i.get("name")??""),r=String(i.get("email")??""),a=String(i.get("type")??""),n=String(i.get("message")??""),o=`${a} enquiry from ${s}`;if(!l.f.web3formsKey){let e=`Name: ${s}
Email: ${r}
Project type: ${a}

${n}`;window.location.href=`mailto:${l.f.email}?subject=${encodeURIComponent(o)}&body=${encodeURIComponent(e)}`;return}h("sending");try{let e=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:l.f.web3formsKey,subject:o,name:s,email:r,project_type:a,message:n,botcheck:i.get("botcheck")??""})});(await e.json()).success?(h("sent"),t.reset()):h("error")}catch{h("error")}}return(0,t.jsxs)("section",{id:"start-a-project",className:"mx-auto w-full max-w-160 scroll-mt-28 px-6 sm:px-10",children:[(0,t.jsx)(a,{title:"Start a project",subtitle:"Tell me what you need. I'll reply by email."}),(0,t.jsx)(r.FadeIn,{delay:.1,className:"mt-10",children:(0,t.jsxs)("form",{onSubmit:u,className:"border-foreground/5 bg-foreground/2 dark:bg-foreground/5 flex flex-col gap-4 rounded-4xl border p-5 sm:p-7",children:[(0,t.jsx)("input",{type:"checkbox",name:"botcheck",className:"hidden",tabIndex:-1,autoComplete:"off"}),(0,t.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,t.jsxs)("label",{className:"flex flex-col gap-1.5 text-[14px] font-medium tracking-tight",children:["Name",(0,t.jsx)("input",{name:"name",required:!0,autoComplete:"name",className:o,placeholder:"Your name"})]}),(0,t.jsxs)("label",{className:"flex flex-col gap-1.5 text-[14px] font-medium tracking-tight",children:["Email",(0,t.jsx)("input",{name:"email",type:"email",required:!0,autoComplete:"email",className:o,placeholder:"you@company.com"})]})]}),(0,t.jsxs)("label",{className:"flex flex-col gap-1.5 text-[14px] font-medium tracking-tight",children:["What do you need?",(0,t.jsx)("select",{name:"type",className:o,defaultValue:n[0],children:n.map(e=>(0,t.jsx)("option",{children:e},e))})]}),(0,t.jsxs)("label",{className:"flex flex-col gap-1.5 text-[14px] font-medium tracking-tight",children:["Project details",(0,t.jsx)("textarea",{name:"message",required:!0,rows:5,className:o,placeholder:"Board purpose, main components, interfaces, deadline…"})]}),(0,t.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,t.jsxs)("button",{type:"submit",disabled:"sending"===e,className:"bg-foreground text-background focus-visible:outline-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid disabled:opacity-60",children:[(0,t.jsx)(i,{className:"h-4 w-4","aria-hidden":"true"}),"sending"===e?"Sending…":"Send message"]}),(0,t.jsxs)("p",{role:"status",className:"text-foreground/65 text-[14px] tracking-tight",children:["sent"===e&&"Thanks! Your message was sent. I'll reply soon.","error"===e&&`Something went wrong. Please email ${l.f.email} instead.`]})]})]})})]})}],61802)},20325,e=>{"use strict";var t=e.i(43476),i=e.i(72520);let s=(0,e.i(75254).f)("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);var r=e.i(24006),a=e.i(46932),l=e.i(72328),n=e.i(22016),o=e.i(83821),h=e.i(83894);let u=[.22,1,.36,1];e.s(["HeroCtas",0,function(){let e=(0,l.f)()?{duration:0}:{duration:.55,ease:u};return(0,t.jsx)(r.f,{children:(0,t.jsxs)(a.f.div,{layout:!0,transition:{layout:e},className:"mt-2 flex flex-wrap items-center gap-3",children:[(0,t.jsx)(h.f,{}),(0,t.jsx)(a.f.div,{layout:!0,transition:{layout:e},children:(0,t.jsxs)(n.default,{href:"/projects",className:"border-foreground/5 focus-visible:outline-ring group bg-background text-foreground hover:bg-foreground/4 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium shadow-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid",children:["View My Work",(0,t.jsx)(i.f,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5","aria-hidden":"true"})]})}),(0,t.jsx)(a.f.div,{layout:!0,transition:{layout:e},children:(0,t.jsxs)(n.default,{href:o.f.upwork,target:"_blank",rel:"noopener noreferrer",className:"border-foreground/5 focus-visible:outline-ring group bg-background text-foreground hover:bg-foreground/4 inline-flex cursor-pointer items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium shadow-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid",children:["Hire me on Upwork",(0,t.jsx)(s,{className:"h-4 w-4","aria-hidden":"true"})]})})]})})}],20325)},14281,e=>{"use strict";var t=e.i(43476),i=e.i(71645),s=e.i(21663),r=e.i(56850),a=e.i(80075),l=e.i(53604),n=e.i(37821);let o=new Uint8Array(4),h=1;class u{constructor(e,{image:t,target:i=e.TEXTURE_2D,type:s=e.UNSIGNED_BYTE,format:r=e.RGBA,internalFormat:a=r,wrapS:l=e.CLAMP_TO_EDGE,wrapT:n=e.CLAMP_TO_EDGE,wrapR:o=e.CLAMP_TO_EDGE,generateMipmaps:u=i===(e.TEXTURE_2D||e.TEXTURE_CUBE_MAP),minFilter:g=u?e.NEAREST_MIPMAP_LINEAR:e.LINEAR,magFilter:m=e.LINEAR,premultiplyAlpha:c=!1,unpackAlignment:p=4,flipY:d=i==(e.TEXTURE_2D||e.TEXTURE_3D),anisotropy:f=0,level:x=0,width:v,height:w=v,length:E=1}={}){this.gl=e,this.id=h++,this.image=t,this.target=i,this.type=s,this.format=r,this.internalFormat=a,this.minFilter=g,this.magFilter=m,this.wrapS=l,this.wrapT=n,this.wrapR=o,this.generateMipmaps=u,this.premultiplyAlpha=c,this.unpackAlignment=p,this.flipY=d,this.anisotropy=Math.min(f,this.gl.renderer.parameters.maxAnisotropy),this.level=x,this.width=v,this.height=w,this.length=E,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(e=0){let t=!(this.image===this.store.image&&!this.needsUpdate);if((t||this.glState.textureUnits[e]!==this.id)&&(this.gl.renderer.activeTexture(e),this.bind()),t){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.level,this.internalFormat,this.format,this.type,this.image[e]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let e=0;e<this.image.length;e++)this.gl.compressedTexImage2D(this.target,e,this.internalFormat,this.image[e].width,this.image[e].height,0,this.image[e].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);if(this.generateMipmaps){var i,s;this.gl.renderer.isWebgl2||((i=this.image.width)&i-1)==0&&((s=this.image.height)&s-1)==0?this.gl.generateMipmap(this.target):(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR)}this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o);this.store.image=this.image}}}let g=`
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,m=`
precision highp float;

uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uProgress;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform vec2 uOrigin;
uniform vec2 uDirection;

varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  vec2 ratio = vec2(
    min((uResolution.x / uResolution.y) / (uImageSize.x / uImageSize.y), 1.0),
    min((uResolution.y / uResolution.x) / (uImageSize.y / uImageSize.x), 1.0)
  );
  return vec2(
    uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    uv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 baseUv = coverUv(uv);

  float p = uProgress;
  float bell = 4.0 * p * (1.0 - p);

  vec2 dir = normalize(uDirection + vec2(0.0001));
  float along = dot(uv - uOrigin, dir);
  float distGradient = (along + 1.4) / 2.8;

  float warpLow = fbm(uv * 1.8 + uTime * 0.05) - 0.5;
  float warpHi = fbm(uv * 5.5 - uTime * 0.04 + 13.0) - 0.5;
  float warp = warpLow * 0.55 + warpHi * 0.18;

  float field = distGradient + warp;

  float remapped = mix(-0.25, 1.25, p);
  float edgeWidth = 0.07;
  float mask = smoothstep(remapped - edgeWidth, remapped + edgeWidth, field);
  mask = 1.0 - mask;

  vec2 perp = vec2(-dir.y, dir.x);
  float ripplePhase = (field - remapped) * 14.0;
  float ripple = sin(ripplePhase) * 0.5 + 0.5;
  float edgeBand = 1.0 - smoothstep(0.0, edgeWidth * 1.6, abs(field - remapped));
  float pushAmount = ripple * edgeBand * 0.025 * bell;
  vec2 pushUv = uv + perp * pushAmount;
  vec2 baseUvA = coverUv(pushUv);
  vec2 baseUvB = coverUv(pushUv);

  vec4 texA = texture2D(uTexA, baseUvA);
  vec4 texB = texture2D(uTexB, baseUvB);

  vec4 color = mix(texA, texB, mask);

  float darken = edgeBand * 0.35 * bell;
  color.rgb *= 1.0 - darken;

  gl_FragColor = color;
}
`;e.s(["PortraitMorph",0,function({srcA:e,srcB:o,alt:h,className:c,grayscale:p=!0}){let d=(0,i.useRef)(null),[f,x]=(0,i.useState)(!1),v=(0,i.useRef)(!1),w=(0,i.useRef)(0),E=(0,i.useRef)([.5,.5]),T=(0,i.useRef)([1,0]),b=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t,i=d.current;if(!i)return;let h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;try{t=new s.f({alpha:!0,premultipliedAlpha:!1,dpr:Math.min(window.devicePixelRatio||1,2)})}catch{return}let c=t.gl,p=c.canvas;p.className="block h-full w-full",i.appendChild(p);let f=new n.f,y=new u(c,{generateMipmaps:!1}),R=new u(c,{generateMipmaps:!1}),A=[1,1],_=(e,t)=>new Promise((i,s)=>{let r=new Image;r.crossOrigin="anonymous",r.onload=()=>{t.image=r,A[0]=r.naturalWidth,A[1]=r.naturalHeight,i()},r.onerror=s,r.src=e}),U=new l.f(c),S=new r.f(c,{vertex:g,fragment:m,uniforms:{uTexA:{value:y},uTexB:{value:R},uProgress:{value:0},uTime:{value:0},uResolution:{value:[1,1]},uImageSize:{value:A},uOrigin:{value:[.5,.5]},uDirection:{value:[1,0]}},transparent:!0});new a.f(c,{geometry:U,program:S}).setParent(f);let N=()=>{let e=i.clientWidth,s=i.clientHeight;t.setSize(e,s),S.uniforms.uResolution.value=[e*t.dpr,s*t.dpr]},P=new ResizeObserver(N);P.observe(i),N();let j=0,I=performance.now(),k=0,D=!0,M=()=>{if(!D)return;let e=performance.now(),i=Math.min((e-I)/1e3,.05);I=e,k+=i;let s=+!!v.current,r=v.current?2.4:2,a=h?1:1-Math.exp(-r*i);w.current+=(s-w.current)*a,S.uniforms.uTime.value=k,S.uniforms.uProgress.value=w.current,S.uniforms.uOrigin.value=E.current,S.uniforms.uDirection.value=T.current,S.uniforms.uImageSize.value=A,t.render({scene:f}),j=requestAnimationFrame(M)};Promise.all([_(e,y),_(o,R)]).then(()=>{x(!0),I=performance.now(),M()}).catch(()=>{x(!1)});let B=(e,t)=>{let i=1-e,s=Math.min(e,i,t,1-t);return s===e?[1,0]:s===i?[-1,0]:s===t?[0,1]:[0,-1]},F=e=>{let t=i.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height;E.current=[s,r],T.current=B(s,r),b.current={x:s,y:r,t:performance.now()},v.current=!0},C=e=>{let t=i.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height;E.current=[s,r],T.current=B(s,r).map(e=>-e),v.current=!1},L=e=>{let t=i.getBoundingClientRect(),s=(e.clientX-t.left)/t.width,r=1-(e.clientY-t.top)/t.height,a=b.current;if(a&&performance.now()-a.t<80&&w.current<.15){let e=s-a.x,t=r-a.y,i=Math.hypot(e,t);i>.01&&(T.current=[e/i,t/i])}b.current={x:s,y:r,t:performance.now()}};return i.addEventListener("pointerenter",F),i.addEventListener("pointerleave",C),i.addEventListener("pointermove",L),()=>{D=!1,cancelAnimationFrame(j),P.disconnect(),i.removeEventListener("pointerenter",F),i.removeEventListener("pointerleave",C),i.removeEventListener("pointermove",L);let e=c.getExtension("WEBGL_lose_context");e&&e.loseContext(),p.parentNode===i&&i.removeChild(p)}},[e,o]),(0,t.jsx)("div",{ref:d,role:"img","aria-label":h,className:`${c??""} relative h-full w-full ${p?"grayscale":""}`,children:f?null:(0,t.jsx)("img",{src:e,alt:h,draggable:!1,className:"absolute inset-0 h-full w-full object-cover select-none"})})}],14281)}]);
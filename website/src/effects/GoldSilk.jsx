import { useEffect, useRef } from 'react';

// Flowing "liquid gold silk" background rendered with a small WebGL shader.
// Designed to sit on white: it outputs gold with alpha, fading out where text lives.
// Pauses offscreen, honours prefers-reduced-motion, and renders at reduced
// resolution (the effect is soft, so upscaling is invisible) to stay light on phones.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uFocus;
uniform float uRadius;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){
  vec2 i=floor(p);vec2 f=fract(p);
  float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));
  vec2 u=f*f*(3.-2.*f);
  return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
}
float fbm(vec2 p){
  float v=0.,a=.5;
  mat2 r=mat2(.8,.6,-.6,.8);
  for(int i=0;i<4;i++){v+=a*noise(p);p=r*p*2.02;a*=.5;}
  return v;
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y)*1.6;
  float t=uTime*.045;
  p+= (uMouse-.5)*.25;
  vec2 q=vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+3.5*q+vec2(1.7,9.2)+t*1.3),fbm(p+3.5*q+vec2(8.3,2.8)-t));
  float f=fbm(p+3.*r);

  // silk folds: thin bright ridges on a soft body
  float ridge=pow(1.-abs(sin(f*9.+t*2.)),6.);
  float body=smoothstep(.25,.85,f);

  vec3 deep=vec3(.55,.40,.10);
  vec3 gold=vec3(.83,.66,.24);
  vec3 cham=vec3(.98,.91,.70);
  vec3 col=mix(cham,gold,body);
  col=mix(col,deep,smoothstep(.6,.95,f)*.55);
  col+=ridge*vec3(1.,.93,.72)*.35;

  // focus mask: strongest around uFocus, fading to transparent (keeps text crisp)
  vec2 d=(uv-uFocus)*vec2(asp,1.);
  float m=1.-smoothstep(0.,uRadius,length(d));
  float a=clamp((body*.75+ridge*.45)*m,0.,1.)*.72;
  gl_FragColor=vec4(col*a,a);
}`;

export default function GoldSilk({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) {
      canvas.classList.add('silk-fallback');
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.classList.add('silk-fallback');
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const uRes = U('uRes'), uTime = U('uTime'), uMouse = U('uMouse'), uFocus = U('uFocus'), uRadius = U('uRadius');

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let w = 0, h = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const mobile = rect.width < 820;
      const scale = mobile ? 0.5 : 0.6; // soft effect: render low-res, upscale via CSS
      w = Math.max(2, Math.round(rect.width * scale));
      h = Math.max(2, Math.round(rect.height * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      // focus behind the portrait: right on desktop, lower-middle on phones
      const rtl = document.documentElement.dir === 'rtl';
      const fx = (x) => (rtl ? 1 - x : x);
      if (mobile) { gl.uniform2f(uFocus, fx(0.6), 0.22); gl.uniform1f(uRadius, 1.05); }
      else { gl.uniform2f(uFocus, fx(0.78), 0.5); gl.uniform1f(uRadius, 1.25); }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0, visible = true, start = performance.now();
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    const draw = (time) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    function loop(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      draw((now - start) / 1000 + 20);
      raf = requestAnimationFrame(loop);
    }
    if (reduce) draw(24);
    else raf = requestAnimationFrame(loop);
    const onVis = () => { if (!document.hidden && visible && !raf && !reduce) raf = requestAnimationFrame(loop); };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return <canvas ref={ref} className={`gold-silk ${className}`} aria-hidden="true" />;
}

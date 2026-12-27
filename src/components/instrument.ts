import * as T from "three";

// Each cross section is a rounded square with a machined bevel. Batch all
// sections into a single mesh. The layer attribute is also the explosion axis.
function laminations() {
  const vertices: number[] = [],
    normals: number[] = [],
    specs: number[] = [],
    indices: number[] = [];
  const ring = 36;
  function plate(y: number, r: number, h: number, finish: number, layer: number, corner = 0.095) {
    const bevel = Math.min(0.014, h * 0.32);
    const first = vertices.length / 3;
    for (const [dy, inset, ny, side] of [
      [-h / 2, bevel, -1, 0],
      [-h / 2 + bevel, 0, 0, 1],
      [h / 2 - bevel, 0, 0, 1],
      [h / 2, bevel, 1, 0],
    ]) {
      for (let k = 0; k < ring; k++) {
        const angle = ((Math.floor(k / 9) + (k % 9) / 8) * Math.PI) / 2;
        const axis = ((Math.floor(k / 9) + 0.5) * Math.PI) / 2;
        const x = Math.cos(angle),
          z = Math.sin(angle);
        const n = vertices.length / 3;
        vertices.push(
          Math.sign(Math.cos(axis)) * (r - corner) + x * (corner - inset),
          y + dy,
          Math.sign(Math.sin(axis)) * (r - corner) + z * (corner - inset),
        );
        normals.push(x * side, ny, z * side);
        specs.push(finish, r, layer, dy / h);
        const b = k % ring === ring - 1 ? n - ring + 1 : n + 1;
        if (n >= first + ring) indices.push(n - ring, n, b, b, b - ring, n - ring);
        if (k >= 2 && ny) {
          const start = n - k;
          if (ny > 0) indices.push(start, n, n - 1);
          else indices.push(start, n - 1, n);
        }
      }
    }
  }
  // Finish codes: anodized graphite, milled aluminium, glass, conductor, lid.
  for (const side of [1, -1]) {
    function slab(y: number, r: number, h: number, f: number, level: number) {
      plate(side * y, r, h, f, level * side);
    }
    slab(0.13, 1.08, 0.045, 1, 1);
    slab(0.164, 1.045, 0.018, 3, 1);
    slab(0.201, 1.09, 0.046, 0, 1);
    for (let i = 0; i < 6; i++) slab(0.25 + 0.031 * i, 1.07, 0.013, 1, 1);
    slab(0.316, 0.996, 0.19, 0, 1);
    slab(0.451, 1.115, 0.061, 2, 2);
    slab(0.505, 1.09, 0.026, 1, 2);
    slab(0.567, 1.054, 0.08, 0, 2);
    slab(0.63, 1.13, 0.032, 1, 3);
    slab(0.676, 1.094, 0.046, 0, 3);
    slab(0.746, 1.115, 0.079, 1, 3);
    slab(0.803, 1.04, 0.031, 0, 3);
    slab(0.846, 1.115, 0.036, 1, 3);
    slab(0.91, 1.085, 0.058, 0, 3);
    slab(0.966, 1.12, 0.041, 4, 3);
  }
  plate(0, 0.91, 0.18, 2, 0);
  plate(0, 0.98, 0.024, 3, 0);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  geo.setAttribute("spec", new T.Float32BufferAttribute(specs, 4));
  geo.setIndex(indices);
  return geo;
}

const vertexShader = `
attribute vec4 spec;
varying vec4 state;
varying vec3 local, norm, eye;
uniform float spread;
void main(){
 local=position;
 state=spec;
 norm=normalize(normalMatrix*normal);
 vec3 p=position;
 p.y+=spec.z*spread;
 vec4 view=modelViewMatrix*vec4(p,1.);
 eye=-view.xyz;
 gl_Position=projectionMatrix*view;
}`;

// Analytic strip lighting in camera space avoids an environment-map download.
// Screen derivatives soften the machining lines as they get smaller.
const fragmentShader = `
varying vec4 state;
varying vec3 local,norm,eye;
uniform float time,spread;
float band(float v,float w){return 1.-smoothstep(w,w+max(fwidth(v),.0001),abs(v));}
float hash(vec2 uv){return fract(sin(dot(uv,vec2(43.19,91.73)))*4239.746);}
float stripe(float x){return exp(-abs(x)*6.);}
void main(){
 vec3 n=normalize(norm);
 vec3 refl=reflect(-normalize(eye),n);
 float f=state.x,r=state.y,edge=abs(state.w);
 vec2 a=abs(local.xz);
 float d=r-max(a.x,a.y);
 float s=a.x>a.y?local.z:local.x;
 float y=abs(local.y);
 float phase=local.x*.79+local.z*.53+refl.x*.55+.08*sin(time*.41);
 float sil=pow(1.-max(dot(n,normalize(eye)),0.),3.);
 float up=step(.5,n.y);
 float side=step(edge,.499);
 float light=.16+.24*max(0.,-n.x)+.23*up+.22*sil;
 light+=.47*stripe(phase+.26)+.35*stripe(phase-1.12)+.29*stripe(phase+1.46);
 light+=.21*sin(phase*4.1+1.4)*(.5+.5*abs(n.x));
 light*=.76+.18*sin(phase*4.-.5)+.1*up;
 light+=.38*stripe(phase-.66)+.29*stripe(phase+1.08);
 float polish=hash(floor(vec2((local.x+local.z)*320.,(local.y+local.z*.02)*890.)));
 float grain=hash(gl_FragCoord.xy);
 float albedo=clamp(light+.055*(polish-.5)+.052*(grain-.5),.06,1.);
 vec3 metal=vec3(.95,.98,1.)*albedo;
 vec3 cyan=vec3(.29,.92,1.);
 vec3 col=metal;
 if(f<.5){
   col=metal*.17;
   float slots=step(.35,fract(s*51.))*step(abs(s),.71);
   col+=side*(slots*.16+.07)*metal;
   if(abs(s)>.77&&abs(s)<.88&&y>.5)col+=side*cyan*step(.57,fract(s*24.))*.85;
 } else if(f<1.5){
   if(y<.42)col*=.7;
   if(y>.7&&y<.8){
    col*=1.-.64*band(s+.45,.35)*step(.56,fract(s*40.))*band(edge,.23);
    col*=1.-.72*band(abs(s)-.94,.025);
   }
 } else if(f<2.5){
   col=metal*.26+vec3(0.,.045,.06);
   col+=cyan*(.18*stripe(phase+.4)+.55*band(edge-.39,.028));
 } else if(f<3.5)col=cyan+vec3(.36);
 else if(side<.5){
   // Lid, concentric trenches, micro-perforations and indexing ticks
   vec2 q=a-.96;
   float rim=.14-length(max(q,0.))-min(max(q.x,q.y),0.);
   col=metal*vec3(.93,.95,.98);
   col*=1.-.62*band(rim-.038,.004);
   col+=.22*band(rim-.048,.003);
   if(rim>.095){
    col*=.19;
    vec2 p=fract(local.xz*31.)-.5;
    col+=metal*(.32*band(length(p),.155)+.11);
   }
   if(rim>.16)col+=metal*.36*band(fract(rim*23.)-.5,.047);
   float radial=length(local.xz);
   if(radial<.795) {
     col=metal*(.32+.06*sin(radial*160.));
     float angle=atan(local.z,local.x);
     col+=metal*band(radial-.74,.023)*step(.63,fract(angle*28.648));
     col+=metal*(band(radial-.779,.003)+band(radial-.67,.002));
   }
   if(radial<.618){
     col=metal*.83;
     col*=1.-.75*band(radial-.599,.003);
     col*=1.-.65*band(radial-.56,.002);
     vec2 cell=fract(local.xz*22.)-.5;
     if(radial<.49)col*=1.-.62*band(length(cell),.208);
   }
   if(radial<.208)col=metal*.18+cyan*band(radial-.154,.009);
   if(radial<.062)col=cyan;
   float screw=length(a-.924);
   if(screw<.044)col=metal*(.2+band(screw-.032,.003)+band(a.x-a.y,.003)*.55);
 }
 // Thin highlights run around the bevels.
 if(side>.5)col+=metal*.42*smoothstep(.27,.485,edge);
 float bloom=exp(-13.*(y+abs(state.z)*spread))*.97;
 col+=cyan*bloom*(.88+.11*sin(4.*s+time))*(.61+stripe(phase));
 if(y<.1)col+=cyan*(.08+step(.91,fract(s*48.))*.6);
 gl_FragColor=vec4(col,1.);
}`;

function signals(uniforms: { spread: { value: number }; time: { value: number } }) {
  let seed = 4;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const points = [];
  for (let i = 0; i < 3900; i++) {
    const t = random() * Math.PI * 2;
    const r = 1.28 + random() ** 3 * 1.16;
    points.push(r * Math.cos(t), (random() - 0.5) * (0.16 + (r - 1.2) * 1.6), r * Math.sin(t));
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  const material = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `uniform float spread,time;
 varying float value;
 void main(){
 vec3 v=position;
 float a=atan(v.z,v.x);
 float k=fract(sin(dot(v.xz,vec2(2.7,8.4)))*319.);
 v.y+=sin(3.*a+time*.42)*.068+(k-.53)*spread*6.;
 v.xz*=1.+spread*k*3.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
 gl_PointSize= .64+k*1.48;
 value=k*max(.0,1.83-length(position)*.67);
 }`,
    fragmentShader: `varying float value;
 void main(){gl_FragColor=vec4(.49,.9,1.,value*.86);}`,
  });
  return new T.Points(geo, material);
}

export function mountInstrument(
  canvas: HTMLCanvasElement,
  progress: { value: number },
  paused: { current: boolean },
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const gl = renderer.getContext();
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 32);
  const uniforms = { time: { value: 0 }, spread: { value: 0 } };
  const rig = new T.Group();
  const body = new T.Mesh(
    laminations(),
    new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader }),
  );
  const dots = signals(uniforms);
  rig.add(body, dots);
  scene.add(rig);
  let x = 0,
    y = 0,
    px = 0,
    py = 0,
    last = 0,
    frame = 0,
    visible = false,
    slow = 0;
  let ratio = Math.min(devicePixelRatio, 1.65);
  function resize() {
    const size = canvas.clientWidth;
    renderer.setPixelRatio(Math.min(ratio, (software ? 650 : 1550) / Math.max(1, size)));
    renderer.setSize(size, size, false);
    schedule();
  }
  function pointer(e: PointerEvent) {
    if (e.pointerType !== "mouse" || !visible || software) return;
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  }
  function draw(t: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    const delta = last ? (t - last) / 1000 : 0;
    if (delta < 0.032) slow = Math.max(0, slow - 1);
    if (delta > 0.036 && ++slow > 18 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.35);
      slow = 0;
      resize();
    }
    last = t;
    if (!paused.current && !software) {
      const k = 1 - Math.exp(-Math.min(delta, 0.06) * 5);
      x += (px - x) * k;
      y += (py - y) * k;
      uniforms.time.value += Math.min(delta, 0.04);
    }
    const clock = uniforms.time.value,
      p = canvas.closest(".native-scroll")
        ? Math.min(1, Math.max(0, window.scrollY / innerHeight))
        : progress.value;
    uniforms.spread.value = p * 0.39;
    rig.rotation.set(
      0.475 + y * 0.23 + Math.sin(clock * 0.31) * 0.035 + p * 0.13,
      -0.69 + x * 0.31 + Math.sin(clock * 0.24) * 0.115 + p * 1.3,
      -0.226 + p * 0.37,
      "ZXY",
    );
    rig.position.y = Math.sin(clock * 0.63) * 0.033;
    camera.position.z = 8.56 + p * 3.75;
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    if (!paused.current && !software && slow < 40) schedule();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    schedule();
  });
  observer.observe(canvas);
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  window.addEventListener("pointermove", pointer);
  window.addEventListener("scroll", schedule);
  document.addEventListener("visibilitychange", schedule);
  const lost = () => {
    visible = false;
    delete canvas.dataset.ready;
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("resume", schedule);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    sizeObserver.disconnect();
    window.removeEventListener("pointermove", pointer);
    window.removeEventListener("scroll", schedule);
    document.removeEventListener("visibilitychange", schedule);
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("resume", schedule);
    for (const mesh of [body, dots]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    renderer.dispose();
  };
}

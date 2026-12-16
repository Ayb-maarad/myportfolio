import * as T from "three";

// A family of luminous curves projected across the viewport.
export function mount(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 3;
  const uniforms = {
    time: { value: 0 },
    cursor: { value: new T.Vector2() },
    mobile: { value: 0 },
  };
  const materials = [];
  const count = 105,
    steps = 290;
  for (let layer = 0; layer < 3; layer++) {
    const vertices = [];
    for (let j = 0; j < count; j++) {
      for (let i = 0; i < steps; i++) {
        vertices.push(
          i / steps,
          j / count,
          layer,
          (i + 1) / steps,
          j / count,
          layer,
        );
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    const material = new T.ShaderMaterial({
      uniforms,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
 uniform float time;
 uniform vec2 cursor;
 uniform float mobile;
 varying vec4 vColor;
 void main(){
 float x=position.x;
 float u=position.y;
 float l=position.z;
 float t=time*.36;
 float phase=1.6*x + u*1.35 + t;
 float bend=sin(phase)*.034+cursor.y*.09;
 float at=x+cursor.x*.021;
 float y=.0;
 vec3 col;
 float a;
 if(l<.5){
 y=.12+.4*smoothstep(.43,1.08,at)+.18*sin(at*7.9+1.6+u*1.9+t*.43)+.19*u;
 col=mix(vec3(.13,.31,1.),vec3(.69,.33,1.),u);
 a=.42;
 }else if(l<1.5){
 y=.19+.42*smoothstep(.49,1.02,at)+.14*sin(at*8.6+1.9+u*2.35+t*.53)+.22*u;
 col=mix(vec3(.16,.42,1.),vec3(.10,.82,1.),u);
 a=.39;
 }else{
 y=.12+.26*smoothstep(.47,1.,at)+.17*sin(at*7.+1.8+u*1.55+t*.57)+.26*u;
 col=mix(vec3(.19,.32,1.),vec3(.68,.35,1.),u);
 a=.21;
 }
 y+=bend+.028*sin(14.*x+u*3.1+t+l);
 y=mix(y,y*.46+.018,mobile);
 float fade=smoothstep(.04,.77,x+mobile*.45);
 float shade=mix(.14+.86*smoothstep(.48,.72,x),1.,max(mobile,1.-smoothstep(.27,.48,y)));
 float alpha=shade*a*fade*(.22+.78*sin(u*3.14159))*(.8+.2*sin(u*79.));
 vColor=vec4(col,alpha);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(x*2.-1.,y*2.-1.,sin(phase),1.);
 }`,
      fragmentShader: `varying vec4 vColor; void main(){gl_FragColor=vColor;}`,
    });
    materials.push(material);
    scene.add(new T.LineSegments(geo, material));
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const target = new T.Vector2();
  let frame,
    visible = true,
    last = 0;
  function request() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  function draw(t) {
    frame = 0;
    if (t - last > 32 || motion.matches || last === 0) {
      last = t;
      uniforms.time.value = motion.matches ? 0 : Math.sin(t * 0.00035) * 2.1;
      uniforms.cursor.value.lerp(
        motion.matches ? new T.Vector2() : target,
        0.055,
      );
      renderer.render(scene, camera);
    }
    if (!motion.matches) request();
  }
  function resize() {
    renderer.setPixelRatio(Math.min(1.6, window.devicePixelRatio));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    uniforms.mobile.value = canvas.clientWidth < 760 ? 1 : 0;
    last = 0;
    request();
  }
  function move(e) {
    target.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight);
  }
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  intersection.observe(canvas);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  window.addEventListener("pointermove", move);
  motion.addEventListener("change", request);
  return () => {
    observer.disconnect();
    intersection.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", move);
    motion.removeEventListener("change", request);
    materials.forEach((m) => m.dispose());
    scene.children.forEach((o) => o.geometry.dispose());
    renderer.dispose();
  };
}

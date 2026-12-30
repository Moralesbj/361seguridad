"use client";
/* eslint-disable react-hooks/immutability -- useFrame actualiza los uniforms en cada cuadro, sin pasar por React */

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Valores que la portada anima con GSAP y la escena lee en cada cuadro. */
export type DomeState = { build: number; open: number; px: number; py: number };

const MARKS = 361;
const CYAN = new THREE.Color("#62b1d9");
const BLUE = new THREE.Color("#0583c6");
// La luz se suma a la foto; el alfa bajo evita que la oscurezca.
const additive = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor } as const;

/** Cúpula geodésica: cada vértice lleva coordenadas baricéntricas para trazar las aristas en el shader. */
function domeGeometry() {
  const g = new THREE.IcosahedronGeometry(1, 7);
  const n = g.attributes.position.count;
  const bary = new Float32Array(n * 3);
  const seed = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    bary[i * 3 + (i % 3)] = 1;
    const f = Math.floor(i / 3);
    seed[i] = (Math.sin(f * 127.1) * 43758.5453) % 1;
  }
  g.setAttribute("bary", new THREE.BufferAttribute(bary, 3));
  g.setAttribute("seed", new THREE.BufferAttribute(seed, 1));
  return g;
}

const shell = {
  vertexShader: `
    attribute vec3 bary; attribute float seed;
    varying vec3 vB, vP, vN, vV; varying float vS;
    void main(){ vB=bary; vP=position; vS=abs(seed); vec4 m=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`,
  fragmentShader: `
    uniform float uT, uBuild, uOpen; uniform vec3 uA, uC; uniform vec2 uM;
    varying vec3 vB, vP, vN, vV; varying float vS;
    void main(){
      if(vP.y<0.) discard;
      vec3 w=fwidth(vB); vec3 s=smoothstep(vec3(0.),w*1.25,vB); float edge=1.-min(min(s.x,s.y),s.z);
      float rim=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.6);
      float front=smoothstep(uBuild+.02,uBuild-.04,vP.y);
      float lead=smoothstep(.07,0.,abs(vP.y-uBuild))*step(uBuild,1.02);
      float scan=smoothstep(.1,0.,abs(vP.y-fract(uT*.09)*1.3));
      float tw=smoothstep(.86,1.,sin(uT*.7+vS*40.)*.5+.5)*step(.7,vS);
      float touch=smoothstep(.55,0.,distance(vP.xy,uM))*.7;
      float base=smoothstep(.5,0.,vP.y);
      float a=edge*(.17+rim*.8+scan*.5+touch*.6+lead+base*.12)+rim*.24+tw*.1+lead*.25;
      a*=front*(1.-uOpen*.85); if(!gl_FrontFacing) a*=.6;
      vec3 c=mix(uA,uC,clamp(rim+scan+lead+touch,0.,1.));
      gl_FragColor=vec4(c*a,a*.35);
    }`,
};
const glow = {
  vertexShader: `varying vec2 vU; void main(){ vU=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float uBuild; uniform vec3 uA; varying vec2 vU; void main(){ float r=length(vU); float a=(smoothstep(1.,.0,r)*.34+smoothstep(.06,0.,abs(r-.84))*.3)*clamp(uBuild*1.6,0.,1.); gl_FragColor=vec4(uA*a,a*.3); }`,
};
const motes = {
  vertexShader: `
    attribute float seed; uniform float uT, uBuild, uDpr; varying float vA;
    void main(){ float t=fract(uT*(.03+seed*.05)+seed); vec3 p=position; p.y=t*1.1; p.x+=sin(uT*.4+seed*30.)*.05;
      vA=sin(t*3.1416)*uBuild; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=(1.5+seed*3.)*uDpr; }`,
  fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float a=smoothstep(.5,0.,length(gl_PointCoord-.5))*vA*.8; gl_FragColor=vec4(uC*a,a*.3); }`,
};

function Scene({ state, mask }: { state: React.RefObject<DomeState>; mask: string }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const texture = useLoader(THREE.TextureLoader, mask);
  const uniforms = useMemo(() => ({ uT: { value: 0 }, uBuild: { value: 0 }, uOpen: { value: 0 }, uDpr: { value: 1 }, uA: { value: BLUE }, uC: { value: CYAN }, uM: { value: new THREE.Vector2(9, 9) } }), []);
  const dome = useMemo(() => domeGeometry(), []);
  const [marks, last, particles] = useMemo(() => {
    const line = (from: number, to: number) => {
      const p: number[] = [];
      for (let i = from; i < to; i++) {
        const a = (i / MARKS) * Math.PI * 2;
        const inner = i === MARKS - 1 ? 0.9 : i % 10 === 0 ? 0.97 : 1;
        p.push(Math.cos(a) * inner, 0, Math.sin(a) * inner, Math.cos(a) * 1.05, 0, Math.sin(a) * 1.05);
      }
      return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    };
    const pos: number[] = [];
    const seed: number[] = [];
    for (let i = 0; i < 90; i++) {
      const s = Math.abs((Math.sin(i * 78.233) * 43758.5453) % 1);
      const a = i * 2.39996;
      const r = 0.35 + s * 0.75;
      pos.push(Math.cos(a) * r, 0, Math.sin(a) * r);
      seed.push(s);
    }
    const pts = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)).setAttribute("seed", new THREE.Float32BufferAttribute(seed, 1));
    return [line(0, MARKS - 1), line(MARKS - 1, MARKS), pts];
  }, []);

  useFrame(({ clock, gl }) => {
    const s = state.current;
    const t = clock.elapsedTime;
    uniforms.uT.value = t;
    uniforms.uBuild.value = s.build * 1.08;
    uniforms.uOpen.value = s.open;
    uniforms.uDpr.value = gl.getPixelRatio();
    uniforms.uM.value.set(s.px * 2.2, 0.45 - s.py * 1.4);
    group.current!.rotation.y = s.px * 0.35;
    group.current!.scale.setScalar(1 + s.open * 1.6);
    ring.current!.rotation.y = -t * 0.05;
    ring.current!.scale.setScalar(0.6 + s.build * 0.4);
  });

  const h = viewport.height;
  return (
    <>
      {/* Silueta del vigilante: solo escribe profundidad y tapa la mitad trasera del domo. */}
      <mesh position={[0, h * (0.5 - (0.3 + 0.7 / 2)), 0]} renderOrder={-1}>
        <planeGeometry args={[h * MASK_W, h * 0.7]} />
        <meshBasicMaterial map={texture} alphaTest={0.5} colorWrite={false} />
      </mesh>
      {/* Base a la altura de los pies; elipsoide algo más alto que ancho. */}
      <group position={[0, h * (0.5 - 0.955), 0]} scale={[h * 0.47, h * 0.7, h * 0.47]} rotation={[0.13, 0, 0]}>
        <group ref={group}>
          <mesh geometry={dome} rotation={[0, 0.3, 0]}><shaderMaterial args={[{ ...shell, uniforms }]} side={THREE.DoubleSide} {...additive} /></mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.4, 2.4]} /><shaderMaterial args={[{ ...glow, uniforms }]} side={THREE.DoubleSide} {...additive} /></mesh>
          <group ref={ring}>
            <lineSegments geometry={marks}><lineBasicMaterial color="#a8d4eb" opacity={0.75} transparent depthWrite={false} /></lineSegments>
            <lineSegments geometry={last}><lineBasicMaterial color="#62b1d9" /></lineSegments>
          </group>
          <points geometry={particles}><shaderMaterial args={[{ ...motes, uniforms }]} {...additive} /></points>
        </group>
      </group>
    </>
  );
}

/** Recorte del vigilante: 24 % del ancho de la foto (3000 px) por 70 % del alto (1947 px). */
const MASK_W = (0.24 * 3000) / 1947;

export default function Dome({ state, active, onReady }: { state: React.RefObject<DomeState>; active: boolean; onReady: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ fov: 24, position: [0, 0, 10] }}
      frameloop={active ? "always" : "never"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); onReady(); }}
      style={{ pointerEvents: "none" }}
    >
      <Scene state={state} mask="/images/hero-vigilante.webp" />
    </Canvas>
  );
}

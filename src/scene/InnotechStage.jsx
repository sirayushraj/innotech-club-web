import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useLocation } from 'react-router-dom';
import { FINISH_PRESETS, useTheme } from '../context/ThemeContext';

const EXPLODE_VECTORS = {
  Yellow_TopChevron: [0.0, 1.55, 0.45],
  Yellow_MidRight: [1.35, 0.55, 0.65],
  Yellow_LowerMid: [0.65, -0.95, 0.5],
  Blue_BottomLeft: [-1.35, -1.05, 0.6],
  Blue_MidLeft: [-1.55, 0.35, 0.4],
  Blue_MidRight: [1.1, -0.2, -0.45],
  Dark_UpperCenter: [0.0, 0.45, -1.05],
  Dark_LowerCenter: [0.0, -0.5, -0.95],
  Dark_BottomRight: [0.95, -1.2, -0.65],
  Accent_TopLeft_Blue: [-1.85, 1.45, 0.95],
  Accent_BottomRight_Yellow: [1.75, -1.4, 0.95],
  Accent_BottomLeft_Dark: [-1.5, -1.45, -0.75],
};

const ROUTE_PRESETS = {
  '/': { camX: 0, camY: 0.25, camZ: 7.4, logoX: 0, logoY: 0.48, rotY: 0.16, floorOp: 0.85, explode: 0 },
  '/events': { camX: -1.1, camY: 0.55, camZ: 8.6, logoX: 2.35, logoY: 0.45, rotY: -0.42, floorOp: 0.35, explode: 0.28 },
  '/projects': { camX: 1.0, camY: -0.05, camZ: 8.2, logoX: -2.4, logoY: 0.3, rotY: 0.5, floorOp: 0.35, explode: 0.68 },
  '/gallery': { camX: 0.8, camY: 0.35, camZ: 8.8, logoX: -2.3, logoY: 0.45, rotY: 0.38, floorOp: 0.25, explode: 0.35 },
  '/team': { camX: 0, camY: 0.75, camZ: 9.2, logoX: 0, logoY: 0.9, rotY: 0.0, floorOp: 0.25, explode: 0.2 },
  '/join': { camX: -0.4, camY: 0.2, camZ: 6.7, logoX: 2.0, logoY: 0.25, rotY: -0.32, floorOp: 0.4, explode: 0.45 },
};

/* -------------------------------------------------------------------------- */
/*  GLSL 1: Domain-Warped Liquid Silk & Architectural Horizon Shader          */
/* -------------------------------------------------------------------------- */
const BACKDROP_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const BACKDROP_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uAccent;
  uniform vec3 uSecondary;
  uniform float uScroll;
  uniform float uScrollVel;
  uniform float uEnergy;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect;

    // Deep obsidian studio base
    vec3 col = vec3(0.030, 0.031, 0.037);

    // Double domain-warped liquid mercury / silk caustics
    float t = uTime * (0.055 + uScrollVel * 0.04);
    vec2 q = vec2(
      fbm(p * 1.85 + vec2(t, -t * 0.6) + uMouse * 0.12),
      fbm(p * 1.85 + vec2(5.2, 1.3) - vec2(t * 0.5, t))
    );
    float r = fbm(p * 2.4 + 2.2 * q + vec2(0.0, uScroll * 0.9));

    // Sharp silky ridge lines inside the liquid warp
    float ridge = pow(1.0 - abs(r * 2.0 - 1.0), 4.0);

    // Keep bottom 28% calm for effortless typography contrast
    float bottomCalm = smoothstep(0.16, 0.54, vUv.y);
    vec2 keyCenter = vec2(uMouse.x * 0.09, 0.11 + uMouse.y * 0.05);
    float distKey = length(p - keyCenter);

    float upperSilk = exp(-distKey * 2.6) * (0.35 + 0.65 * r) * bottomCalm;
    float coolSweep = exp(-length(p - vec2(-0.46, 0.18)) * 2.4) * q.x * bottomCalm;
    float iridescentBand = ridge * exp(-distKey * 1.9) * bottomCalm;

    col += uAccent * upperSilk * (0.09 * uEnergy);
    col += uSecondary * coolSweep * (0.095 * uEnergy);
    col += mix(uSecondary, vec3(0.96, 0.95, 0.92), 0.45) * iridescentBand * (0.08 * uEnergy);

    // Subtle parallax optical scanlines / horizon hairlines
    float h1 = exp(-abs(vUv.y - (0.36 - uScroll * 0.14)) * 420.0) * 0.045;
    float h2 = exp(-abs(vUv.y - (0.68 - uScroll * 0.08)) * 520.0) * 0.03;
    float xFade = max(0.0, 1.0 - abs(vUv.x - 0.5) * 1.5);
    col += vec3(0.95, 0.93, 0.90) * (h1 + h2) * xFade;

    float vig = smoothstep(1.38, 0.28, length(p));
    col *= mix(0.72, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* -------------------------------------------------------------------------- */
/*  GLSL 2: Precision Polar Studio Dial Floor Shader                          */
/* -------------------------------------------------------------------------- */
const DIAL_VERT = /* glsl */ `
  varying vec2 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const DIAL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  uniform float uExplode;
  uniform vec3 uAccent;
  uniform vec3 uSecondary;
  uniform vec2 uCenter;
  uniform float uEnergy;
  varying vec2 vWorldPos;

  void main() {
    vec2 p = vWorldPos - uCenter;
    float r = length(p);
    float angle = atan(p.y, p.x);

    float edgeFade = 1.0 - smoothstep(1.8, 5.4, r);

    float r1 = abs(r - (1.42 + uExplode * 0.18));
    float r2 = abs(r - (2.15 + uExplode * 0.28));
    float r3 = abs(r - (3.05 + uExplode * 0.35));

    float fw = max(fwidth(r), 0.004);
    float ring1 = 1.0 - smoothstep(0.0, fw * 1.5, r1);
    float ring2 = 1.0 - smoothstep(0.0, fw * 1.5, r2);
    float ring3 = 1.0 - smoothstep(0.0, fw * 1.5, r3);

    float tickPhase = fract((angle + uTime * 0.04) * 72.0 / 6.2831853);
    float tickMask = smoothstep(0.46, 0.5, abs(tickPhase - 0.5)) * step(1.48, r) * step(r, 1.62);

    float sweep = smoothstep(0.84, 1.0, cos(angle - uTime * 0.45)) * smoothstep(2.6, 1.3, r);

    vec3 ink = vec3(0.95, 0.94, 0.91);
    vec3 col = vec3(0.0);
    col += ink * (ring1 * 0.24 + ring3 * 0.13 + tickMask * 0.18);
    col += mix(uSecondary, uAccent, 0.6) * (ring2 * 0.28 + sweep * 0.10 * uEnergy);

    float alpha = (ring1 * 0.24 + ring2 * 0.28 + ring3 * 0.13 + tickMask * 0.18 + sweep * 0.10) * edgeFade * uOpacity;
    if (alpha < 0.002) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* -------------------------------------------------------------------------- */
/*  GLSL 3: Liquid Iridescent Aperture Halo Around Emblem                     */
/* -------------------------------------------------------------------------- */
const HALO_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uExplode;
  uniform vec3 uAccent;
  uniform vec3 uSecondary;
  uniform float uEnergy;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x);

    float wave = sin(a * 4.0 + uTime * 0.9) * 0.006 * uEnergy;
    float targetR = 0.34 + uExplode * 0.08 + wave;
    float dist = abs(r - targetR);

    float crisp = exp(-dist * 180.0);
    float corona = exp(-dist * 24.0) * 0.14 * uEnergy;
    float secondaryRing = exp(-abs(r - (targetR + 0.045)) * 210.0) * 0.22;

    float arc = 0.45 + 0.55 * sin(a * 2.0 - uTime * 0.7);
    vec3 col = mix(uSecondary, uAccent, 0.5 + 0.5 * cos(a * 2.0 + uTime * 0.5));
    col = mix(col, vec3(0.97, 0.96, 0.94), crisp * 0.4);

    float alpha = (crisp * 0.45 + corona + secondaryRing) * arc * smoothstep(0.5, 0.42, r);
    gl_FragColor = vec4(col, alpha);
  }
`;

/* -------------------------------------------------------------------------- */
/*  GLSL 4: Soft Bokeh Micro-Particle Shader (Masked above bottom text)       */
/* -------------------------------------------------------------------------- */
const DUST_VERT = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uExplode;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vSeed = aSeed;
    vec3 pos = position;
    pos.y = mod(pos.y + uTime * (0.14 + uExplode * 0.18) + 3.5, 7.0) - 3.5;
    pos.x += sin(uTime * 0.5 + aSeed * 6.283) * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (18.0 + sin(aSeed * 12.0) * 6.0) * uPixelRatio / max(-mvPosition.z, 1.0);

    // Fade out near bottom & top edges so hero typography stays clean
    float vertMask = smoothstep(-2.4, -0.4, pos.y) * smoothstep(3.4, 1.8, pos.y);
    float twinkle = 0.45 + 0.55 * sin(uTime * 1.4 + aSeed * 19.0);
    vAlpha = vertMask * twinkle * 0.55;
  }
`;

const DUST_FRAG = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uSecondary;
  uniform float uEnergy;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(1.0 - d, 2.4);
    vec3 col = mix(uAccent, uSecondary, fract(vSeed * 3.7));
    gl_FragColor = vec4(col, glow * vAlpha * uEnergy);
  }
`;

function makeStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x060608);

  const panels = [
    { pos: [0, 9, 3], scale: [10, 3, 0.2], color: 0xfaf7f2, intensity: 2.8 },
    { pos: [-9, 3, 4], scale: [4, 8, 0.2], color: 0xf5a600, intensity: 1.5 },
    { pos: [9, 3, 4], scale: [4, 8, 0.2], color: 0x3888ff, intensity: 1.6 },
    { pos: [0, -7, 0], scale: [12, 12, 0.2], color: 0x101116, intensity: 0.5 },
  ];

  panels.forEach((p) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(p.color).multiplyScalar(p.intensity),
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
    mesh.position.set(...p.pos);
    mesh.scale.set(...p.scale);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
  });

  const target = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return target.texture;
}

export default function InnotechStage() {
  const canvasRef = useRef(null);
  const location = useLocation();
  const { finish, explodeOverride, shaderEnergy, wireframeMode, stagePaused, setSceneReady } = useTheme();

  const stateRef = useRef({
    route: location.pathname,
    finish,
    explodeOverride,
    shaderEnergy,
    wireframeMode,
    stagePaused,
    mouseX: 0,
    mouseY: 0,
    scrollY: 0,
    prevScrollY: 0,
    scrollVel: 0,
    dragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    dragRotY: 0,
    dragRotX: 0,
  });

  useEffect(() => {
    stateRef.current.route = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    stateRef.current.finish = finish;
  }, [finish]);

  useEffect(() => {
    stateRef.current.explodeOverride = explodeOverride;
  }, [explodeOverride]);

  useEffect(() => {
    stateRef.current.shaderEnergy = shaderEnergy;
  }, [shaderEnergy]);

  useEffect(() => {
    stateRef.current.wireframeMode = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    stateRef.current.stagePaused = stagePaused;
  }, [stagePaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    THREE.ColorManagement.enabled = true;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.environment = makeStudioEnv(renderer);

    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.25, 7.4);

    // 1. Domain-Warped Liquid Backdrop Shader
    const backdropUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uAccent: { value: new THREE.Color(0xf5a600) },
      uSecondary: { value: new THREE.Color(0x1e7bff) },
      uScroll: { value: 0 },
      uScrollVel: { value: 0 },
      uEnergy: { value: 0.75 },
    };
    const backdropMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: BACKDROP_VERT,
        fragmentShader: BACKDROP_FRAG,
        uniforms: backdropUniforms,
        depthWrite: false,
        depthTest: false,
      })
    );
    backdropMesh.frustumCulled = false;
    backdropMesh.renderOrder = -10;
    scene.add(backdropMesh);

    // Calibrated Studio Lighting Rig
    scene.add(new THREE.HemisphereLight(0xf6f3ed, 0x090a0d, 0.55));

    const keyLight = new THREE.DirectionalLight(0xfff9f2, 2.25);
    keyLight.position.set(-4.2, 6.2, 5.4);
    scene.add(keyLight);

    const accentRim = new THREE.PointLight(0xf5a600, 9.5, 11, 2.0);
    accentRim.position.set(-2.9, 1.9, 1.8);
    scene.add(accentRim);

    const secondaryRim = new THREE.PointLight(0x1e7bff, 8.5, 11, 2.0);
    secondaryRim.position.set(3.1, 0.4, 1.9);
    scene.add(secondaryRim);

    const edgeKicker = new THREE.DirectionalLight(0xffffff, 1.15);
    edgeKicker.position.set(0.5, 2.5, -5.0);
    scene.add(edgeKicker);

    // 2. Polar Dial Floor Shader
    const dialUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: 0.85 },
      uExplode: { value: 0 },
      uAccent: { value: new THREE.Color(0xf5a600) },
      uSecondary: { value: new THREE.Color(0x1e7bff) },
      uCenter: { value: new THREE.Vector2(0, 0) },
      uEnergy: { value: 0.75 },
    };
    const dialFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShaderMaterial({
        vertexShader: DIAL_VERT,
        fragmentShader: DIAL_FRAG,
        uniforms: dialUniforms,
        transparent: true,
        depthWrite: false,
      })
    );
    dialFloor.rotation.x = -Math.PI / 2;
    dialFloor.position.set(0, -1.48, 0);
    scene.add(dialFloor);

    // Slim Matte Basalt Pedestal
    const discPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.44, 0.08, 64),
      new THREE.MeshStandardMaterial({
        color: 0x0b0c0f,
        roughness: 0.92,
        metalness: 0.08,
      })
    );
    discPedestal.position.set(0, -1.52, 0);
    scene.add(discPedestal);

    // 3. Liquid Iridescent Aperture Halo Shader
    const haloUniforms = {
      uTime: { value: 0 },
      uExplode: { value: 0 },
      uAccent: { value: new THREE.Color(0xf5a600) },
      uSecondary: { value: new THREE.Color(0x1e7bff) },
      uEnergy: { value: 0.75 },
    };
    const haloRing = new THREE.Mesh(
      new THREE.PlaneGeometry(4.5, 4.5),
      new THREE.ShaderMaterial({
        vertexShader: HALO_VERT,
        fragmentShader: HALO_FRAG,
        uniforms: haloUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    haloRing.position.set(0, 0.48, -0.65);
    scene.add(haloRing);

    // 4. Custom GLSL Bokeh Dust Shader Points
    const dustCount = 110;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeeds = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 10.5;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 6.8;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 5.0 - 0.8;
      dustSeeds[i] = Math.random();
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(dustSeeds, 1));
    const dustUniforms = {
      uTime: { value: 0 },
      uExplode: { value: 0 },
      uPixelRatio: { value: dpr },
      uAccent: { value: new THREE.Color(0xf5a600) },
      uSecondary: { value: new THREE.Color(0x1e7bff) },
      uEnergy: { value: 0.75 },
    };
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        uniforms: dustUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    scene.add(dustPoints);

    const logoRoot = new THREE.Group();
    scene.add(logoRoot);

    const meshMaterials = [];
    const partRecords = [];
    const loader = new GLTFLoader();
    loader.load(
      '/models/innotech_logo.glb',
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.75 / maxDim;

        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        model.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            obj.material.envMapIntensity = 1.65;
            obj.material.needsUpdate = true;
            meshMaterials.push(obj.material);
          }
          if (obj.name && EXPLODE_VECTORS[obj.name]) {
            partRecords.push({
              node: obj,
              basePos: obj.position.clone(),
              baseRot: obj.rotation.clone(),
              offset: new THREE.Vector3(...EXPLODE_VECTORS[obj.name]),
              phase: partRecords.length * 0.52,
            });
          }
        });

        logoRoot.add(model);
        setSceneReady(true);
      },
      undefined,
      (err) => {
        console.error('Failed to load /models/innotech_logo.glb:', err);
        setSceneReady(true);
      }
    );

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      if (e.target?.closest?.('a, button, input, textarea, select, [role="button"], .editorial-sheet')) return;
      stateRef.current.dragging = true;
      stateRef.current.lastPointerX = e.clientX;
      stateRef.current.lastPointerY = e.clientY;
    };

    const onPointerMove = (e) => {
      stateRef.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      stateRef.current.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

      if (stateRef.current.dragging) {
        const dx = e.clientX - stateRef.current.lastPointerX;
        const dy = e.clientY - stateRef.current.lastPointerY;
        stateRef.current.lastPointerX = e.clientX;
        stateRef.current.lastPointerY = e.clientY;
        stateRef.current.dragRotY += dx * 0.008;
        stateRef.current.dragRotX = Math.max(-0.55, Math.min(0.55, stateRef.current.dragRotX + dy * 0.005));
      }
    };

    const onPointerUp = () => {
      stateRef.current.dragging = false;
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - stateRef.current.prevScrollY);
      stateRef.current.prevScrollY = y;
      stateRef.current.scrollY = y;
      stateRef.current.scrollVel = Math.min(2.5, stateRef.current.scrollVel + delta * 0.015);
    };
    const onResize = () => {
      const nextDpr = Math.min(window.devicePixelRatio, 2);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      backdropUniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      dustUniforms.uPixelRatio.value = nextDpr;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const live = {
      camX: 0,
      camY: 0.25,
      camZ: 7.4,
      logoX: 0,
      logoY: 0.48,
      rotY: 0.16,
      floorOp: 0.85,
      explode: 0,
      dragY: 0,
      dragX: 0,
      energy: 0.75,
    };

    const targetPrimary = new THREE.Color(0xf5a600);
    const targetSecondary = new THREE.Color(0x1e7bff);

    let rafId = 0;
    let simTime = 0;
    let lastTs = performance.now();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (document.hidden) return;

      const {
        route,
        finish: activeFinish,
        explodeOverride: ov,
        shaderEnergy: targetEnergy,
        wireframeMode: wf,
        stagePaused: paused,
        mouseX,
        mouseY,
        scrollY,
        dragging,
      } = stateRef.current;

      if (!paused) {
        simTime += dt;
      }

      stateRef.current.scrollVel *= 0.92;
      if (!dragging) {
        stateRef.current.dragRotY *= 0.965;
        stateRef.current.dragRotX *= 0.965;
      }

      const preset = ROUTE_PRESETS[route] || ROUTE_PRESETS['/'];
      const themeCfg = FINISH_PRESETS[activeFinish] || FINISH_PRESETS.solar;

      let targetCamX = preset.camX;
      let targetCamY = preset.camY;
      let targetCamZ = preset.camZ;
      let targetLogoX = preset.logoX;
      let targetLogoY = preset.logoY;
      let targetRotY = preset.rotY;
      let targetFloorOp = preset.floorOp;
      let targetExplode = preset.explode;
      let scrollNorm = 0;

      if (route === '/') {
        const vh = window.innerHeight || 900;
        const p = Math.min(Math.max(scrollY / (vh * 5.2), 0), 1);
        scrollNorm = p;

        if (p < 0.16) {
          const k = p / 0.16;
          targetExplode = k * 0.18;
          targetRotY = 0.16 + k * 0.45;
          targetFloorOp = 0.85;
          targetCamZ = 7.4 - k * 0.7;
          targetLogoX = k * 1.15;
          targetLogoY = 0.48 - k * 0.14;
        } else if (p < 0.56) {
          const k = (p - 0.16) / 0.4;
          targetExplode = 0.18 + Math.sin(k * Math.PI) * 0.92;
          targetRotY = 0.61 + k * Math.PI * 1.65;
          targetLogoX = Math.cos(k * Math.PI * 1.5) * 1.15;
          targetLogoY = 0.34;
          targetCamZ = 6.7 - Math.sin(k * Math.PI) * 1.05;
          targetCamY = 0.25 + Math.sin(k * Math.PI * 2) * 0.42;
          targetFloorOp = 0.88;
        } else if (p < 0.78) {
          const k = (p - 0.56) / 0.22;
          targetExplode = Math.max(0, 0.18 * (1 - k));
          targetRotY = 0.61 + Math.PI * 1.65 + k * 0.65;
          targetLogoX = -1.25 * Math.sin(k * Math.PI * 0.5);
          targetLogoY = 0.34;
          targetCamZ = 6.9 + k * 0.3;
          targetFloorOp = 0.9;
        } else {
          const k = (p - 0.78) / 0.22;
          targetExplode = 0;
          targetLogoX = -1.25 * (1 - k);
          targetLogoY = 0.34;
          targetRotY = 0.61 + Math.PI * 1.65 + 0.65 + k * 0.5;
          targetCamZ = 7.2 + k * 1.2;
          targetFloorOp = 0.9 * (1 - k * 0.7);
        }
      }

      if (typeof ov === 'number') {
        targetExplode = ov;
      }

      const damp = paused ? 0.18 : 0.065;
      live.camX += (targetCamX + (paused ? 0 : mouseX * 0.26) - live.camX) * damp;
      live.camY += (targetCamY + (paused ? 0 : mouseY * 0.16) - live.camY) * damp;
      live.camZ += (targetCamZ - live.camZ) * damp;
      live.logoX += (targetLogoX - live.logoX) * damp;
      live.logoY += (targetLogoY - live.logoY) * damp;
      live.rotY += (targetRotY - live.rotY) * damp;
      live.floorOp += (targetFloorOp - live.floorOp) * 0.08;
      live.explode += (targetExplode - live.explode) * 0.08;
      live.dragY += (stateRef.current.dragRotY - live.dragY) * 0.12;
      live.dragX += (stateRef.current.dragRotX - live.dragX) * 0.12;
      live.energy += (targetEnergy - live.energy) * 0.08;

      camera.position.set(live.camX, live.camY, live.camZ);
      camera.lookAt(live.logoX * 0.22, live.logoY * 0.35, 0);

      const idleFloat = paused ? 0 : Math.sin(simTime * 1.25) * 0.055;
      const idleRotY = paused ? 0 : Math.sin(simTime * 0.38) * 0.07 + mouseX * 0.14;
      const idleRotX = paused ? 0 : -mouseY * 0.07 + Math.cos(simTime * 0.5) * 0.02;

      logoRoot.position.set(live.logoX, live.logoY + idleFloat, 0);
      logoRoot.rotation.y = live.rotY + live.dragY + idleRotY;
      logoRoot.rotation.x = live.dragX + idleRotX;

      haloRing.position.set(live.logoX, live.logoY, -0.65);
      discPedestal.position.x = live.logoX;
      discPedestal.visible = route === '/' && scrollNorm < 0.28;

      for (const mat of meshMaterials) {
        if (mat.wireframe !== wf) {
          mat.wireframe = wf;
          mat.needsUpdate = true;
        }
      }

      for (const rec of partRecords) {
        const hoverFloat = paused ? 0 : live.explode * 0.045 * Math.sin(simTime * 1.6 + rec.phase);
        rec.node.position.copy(rec.basePos).addScaledVector(rec.offset, live.explode);
        rec.node.position.y += hoverFloat;
        rec.node.rotation.z = rec.baseRot.z + live.explode * 0.14;
      }

      targetPrimary.setHex(themeCfg.primaryHex);
      targetSecondary.setHex(themeCfg.secondaryHex);

      accentRim.color.lerp(targetPrimary, 0.07);
      secondaryRim.color.lerp(targetSecondary, 0.07);

      backdropUniforms.uTime.value = simTime;
      backdropUniforms.uMouse.value.lerp(new THREE.Vector2(mouseX, mouseY), 0.08);
      backdropUniforms.uAccent.value.lerp(targetPrimary, 0.07);
      backdropUniforms.uSecondary.value.lerp(targetSecondary, 0.07);
      backdropUniforms.uScroll.value = scrollNorm;
      backdropUniforms.uScrollVel.value = stateRef.current.scrollVel;
      backdropUniforms.uEnergy.value = live.energy;

      dialUniforms.uTime.value = simTime;
      dialUniforms.uOpacity.value = live.floorOp;
      dialUniforms.uExplode.value = live.explode;
      dialUniforms.uAccent.value.lerp(targetPrimary, 0.07);
      dialUniforms.uSecondary.value.lerp(targetSecondary, 0.07);
      dialUniforms.uCenter.value.set(live.logoX, 0);
      dialUniforms.uEnergy.value = live.energy;

      haloUniforms.uTime.value = simTime;
      haloUniforms.uExplode.value = live.explode;
      haloUniforms.uAccent.value.lerp(targetPrimary, 0.07);
      haloUniforms.uSecondary.value.lerp(targetSecondary, 0.07);
      haloUniforms.uEnergy.value = live.energy;

      dustUniforms.uTime.value = simTime;
      dustUniforms.uExplode.value = live.explode;
      dustUniforms.uAccent.value.lerp(targetPrimary, 0.07);
      dustUniforms.uSecondary.value.lerp(targetSecondary, 0.07);
      dustUniforms.uEnergy.value = live.energy;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [setSceneReady]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D INNOTECH 12-part emblem. Drag horizontally to orbit or scroll to inspect assemblies."
      className="fixed inset-0 h-screen w-screen pointer-events-none z-10"
    />
  );
}

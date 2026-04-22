import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

function sampleKeyframes(keyframes, t) {
  if (!keyframes?.length) return keyframes?.[0] ?? {};
  const last = keyframes[keyframes.length - 1];
  if (t <= keyframes[0].t) return keyframes[0];
  if (t >= last.t) return last;

  for (let i = 0; i < keyframes.length - 1; i += 1) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (t >= a.t && t <= b.t) {
      const local = (t - a.t) / (b.t - a.t);
      const u = smoothstep(local);
      return {
        t,
        zoom: lerp(a.zoom, b.zoom, u),
        tilt: lerp(a.tilt, b.tilt, u),
        spin: lerp(a.spin, b.spin, u),
        hue: lerp(a.hue, b.hue, u),
        bloom: lerp(a.bloom, b.bloom, u),
      };
    }
  }
  return last;
}

export default function ThreeHeroScene() {
  const shouldReduceMotion = useReducedMotion();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') return;
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer = null;
    let pointsGeo = null;
    let pointsMat = null;
    let coreGeo = null;
    let coreMat = null;
    let wireGeo = null;
    let wireMat = null;

    try {
      if (!window.WebGL2RenderingContext) return;

      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        depth: true,
        stencil: false,
        premultipliedAlpha: true,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
      if (!gl) return;

      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    const group = new THREE.Group();
    scene.add(group);

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x7c3aed, 16, 30);
    keyLight.position.set(-3.5, 2.5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x22d3ee, 14, 30);
    rimLight.position.set(3.6, -2.2, 6);
    scene.add(rimLight);

    coreGeo = new THREE.IcosahedronGeometry(1.1, 2);
    coreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.2,
      transparent: true,
      opacity: 0.28,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    wireGeo = new THREE.IcosahedronGeometry(1.25, 1);
    wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    group.add(wire);

    const count = 900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const rand = mulberry32(9);
    const tmpColor = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      const r = lerp(1.55, 3.6, rand());
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(lerp(-1, 1, rand()));
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 0] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      tmpColor.setHSL(0.72 + rand() * 0.08, 0.85, 0.62);
      colors[i * 3 + 0] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    pointsMat = new THREE.PointsMaterial({
      size: 0.015,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(pointsGeo, pointsMat);
    group.add(points);

    const keyframes = [
      { t: 0, zoom: 6.6, tilt: -0.18, spin: 0.12, hue: 0.74, bloom: 0.7 },
      { t: 3.6, zoom: 5.3, tilt: 0.12, spin: 0.28, hue: 0.63, bloom: 0.95 },
      { t: 7.8, zoom: 6.0, tilt: -0.06, spin: 0.18, hue: 0.69, bloom: 0.82 },
      { t: 12.0, zoom: 5.6, tilt: 0.16, spin: 0.32, hue: 0.58, bloom: 1.05 },
      { t: 14.0, zoom: 6.6, tilt: -0.18, spin: 0.12, hue: 0.74, bloom: 0.7 },
    ];

    let raf = 0;
    let alive = true;
    const clock = new THREE.Clock();
    const pointer = { x: 0, y: 0 };
    const colorA = new THREE.Color();
    const colorB = new THREE.Color();

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = nx;
      pointer.y = ny;
    };

    const onResize = () => {
      if (!canvas) return;
      const { width, height } = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(width));
      const h = Math.max(1, Math.floor(height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const onVis = () => {
      if (document.hidden) clock.stop();
      else clock.start();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    onResize();

    const animate = () => {
      if (!alive) return;
      raf = window.requestAnimationFrame(animate);

      const t = (clock.getElapsedTime() % 14.0) + 0.0001;
      const k = sampleKeyframes(keyframes, t);

      camera.position.z = k.zoom;
      camera.position.x = pointer.x * 0.22;
      camera.position.y = -pointer.y * 0.18;
      camera.lookAt(0, 0, 0);

      group.rotation.y = t * k.spin;
      group.rotation.x = k.tilt + Math.sin(t * 0.7) * 0.05;

      const hue = k.hue + Math.sin(t * 0.23) * 0.02;
      colorA.setHSL(hue, 0.88, 0.62);
      colorB.setHSL(hue - 0.12, 0.92, 0.58);
      keyLight.color.copy(colorA);
      rimLight.color.copy(colorB);

      coreMat.opacity = 0.22 + k.bloom * 0.12;
      wireMat.opacity = 0.10 + k.bloom * 0.08;
      pointsMat.opacity = 0.55 + k.bloom * 0.3;

      core.rotation.y = -t * 0.22;
      wire.rotation.y = t * 0.14;
      points.rotation.y = -t * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      alive = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);

      pointsGeo?.dispose?.();
      pointsMat?.dispose?.();
      coreGeo?.dispose?.();
      coreMat?.dispose?.();
      wireGeo?.dispose?.();
      wireMat?.dispose?.();
      renderer?.dispose?.();
    };
  }, [shouldReduceMotion]);

  return <canvas ref={canvasRef} className="hero__three" aria-hidden="true" />;
}

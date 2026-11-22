"use client";

import { useEffect, useRef } from "react";
import { useExternalScript } from "@/lib/use-external-script";

const THREE_JS = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";

/*
 * #earth-container: the old page's Three.js r128 globe (textured earth, atmosphere, real-time sun light,
 * 5000 stars, red office marker with a floating "WE ARE HERE" label appended to <body>), auto-rotation that
 * pauses for 2 s after any mouse move, scroll-driven rotation and resize handling — same maths as the old
 * inline script. Everything (renderer, geometries, materials, textures, label, listeners, rAF) is disposed
 * on unmount.
 */
export default function EarthScene() {
  const ready = useExternalScript(THREE_JS);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !container.current) return;
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any -- THREE is a CDN global (no types) */
    const THREE = (window as any).THREE;
    const host = container.current;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    host.appendChild(renderer.domElement);

    /* EARTH */
    const geometry = new THREE.SphereGeometry(1, 128, 128);
    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load("https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg");
    const bumpTexture = textureLoader.load("https://threejs.org/examples/textures/planets/earth_normal_2048.jpg");
    const material = new THREE.MeshStandardMaterial({
      map: earthTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.04,
      roughness: 1,
      metalness: 0,
    });
    const earth = new THREE.Mesh(geometry, material);
    scene.add(earth);

    /* ATMOSPHERE */
    const atmosphereGeometry = new THREE.SphereGeometry(1.05, 128, 128);
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x4da6ff,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    scene.add(atmosphere);

    /* SUN LIGHT — real-time sun position (set once, like the old page) */
    const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
    scene.add(sunLight);
    const hour = new Date().getHours();
    const angle = (hour / 24) * Math.PI * 2;
    sunLight.position.set(Math.cos(angle) * 5, 0, Math.sin(angle) * 5);

    /* AMBIENT */
    scene.add(new THREE.AmbientLight(0x223344, 0.4));

    /* STARS */
    const starGeometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    for (let i = 0; i < 5000; i++) {
      positions.push((Math.random() - 0.5) * 2000, (Math.random() - 0.5) * 2000, (Math.random() - 0.5) * 2000);
    }
    starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const starMaterial = new THREE.PointsMaterial({ size: 0.7 });
    scene.add(new THREE.Points(starGeometry, starMaterial));

    /* OFFICE POINTER */
    const lat = 20.2961;
    const lon = 85.8245;
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const radius = 1.02;
    const officePosition = new THREE.Vector3(
      -(radius * Math.sin(phi) * Math.cos(theta)),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    );

    /* RED LOCATION DOT */
    const markerGeometry = new THREE.SphereGeometry(0.015, 16, 16);
    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xff3b3b });
    const marker = new THREE.Mesh(markerGeometry, markerMaterial);
    marker.position.copy(officePosition);
    earth.add(marker);

    /* FLOATING LABEL (appended to <body>, absolutely positioned — as on the old page) */
    const label = document.createElement("div");
    label.innerHTML = `<div style="
  color:white;
  font-family:sans-serif;
  font-size:14px;
  background:rgba(0,0,0,0.5);
  padding:10px 14px;
  border-radius:30px;
  border:1px solid rgba(255,255,255,0.12);
  white-space:nowrap;
">
WE ARE HERE
</div>
`;
    label.style.position = "absolute";
    label.style.zIndex = "999";
    document.body.appendChild(label);

    /* AUTO ROTATION */
    let autoRotate = true;
    let targetRotation = 1;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;

    /* MOUSE MOVE = STOP ROTATION TEMPORARILY */
    const onMouseMove = () => {
      autoRotate = false;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        autoRotate = true;
      }, 2000);
    };
    /* SCROLL ROTATION */
    const onScroll = () => {
      targetRotation += window.scrollY * 0.0001;
    };
    /* RESPONSIVE */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    /* ANIMATION */
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (autoRotate) earth.rotation.y += 0.0015;
      earth.rotation.y += (targetRotation - earth.rotation.y) * 0.03;
      atmosphere.rotation.y = earth.rotation.y;

      /* LABEL FOLLOWING EARTH */
      const vector = officePosition.clone();
      vector.applyMatrix4(earth.matrixWorld);
      vector.project(camera);
      const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
      const y = (-vector.y * 0.5 + 0.5) * window.innerHeight;
      label.style.left = `${x + 30}px`;
      label.style.top = `${y}px`;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idleTimer);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      label.remove();
      for (const g of [geometry, atmosphereGeometry, starGeometry, markerGeometry]) g.dispose();
      for (const m of [material, atmosphereMaterial, starMaterial, markerMaterial]) m.dispose();
      earthTexture.dispose();
      bumpTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [ready]);

  return <div id="earth-container" ref={container}></div>;
}

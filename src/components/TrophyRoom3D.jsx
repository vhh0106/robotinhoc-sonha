import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createRobloxPet, createStudTexture } from '../three/robloxModels';

export default function TrophyRoom3D({ user, height = 300 }) {
  const mountRef = useRef(null);
  const badges = user?.engagement?.badges || [];
  const stars = user?.stats?.stars || 0;
  const petId = user?.avatar?.pet || 'none';
  const petLevel = user?.avatar?.petLevel || 1;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f172a');

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 3.8, 9.2);
    camera.lookAt(0, 1.3, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight('#ffffff', '#312e81', 1.2);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight('#fef08a', 1.5);
    dir.position.set(5, 10, 6);
    scene.add(dir);

    // Museum floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.4, 8),
      new THREE.MeshStandardMaterial({
        map: createStudTexture('#1e293b', 8, 5),
        roughness: 0.3,
        metalness: 0.2,
      })
    );
    floor.position.y = -0.2;
    scene.add(floor);

    const spinMeshes = [];

    // Center Grand Golden Cup (scales with total stars!)
    const centerPed = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.25, 0.9, 20),
      new THREE.MeshStandardMaterial({ color: '#312e81', roughness: 0.3 })
    );
    centerPed.position.set(0, 0.45, 0);
    scene.add(centerPed);

    const cupGroup = new THREE.Group();
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#facc15',
      emissive: '#a16207',
      emissiveIntensity: 0.35,
      metalness: 0.75,
      roughness: 0.2,
    });
    const cupStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.35, 0.6, 12), goldMat);
    cupStem.position.y = 0.3;
    const cupBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.34, 0.85, 14), goldMat);
    cupBowl.position.y = 0.95;
    const starGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        emissive: '#0284c7',
        emissiveIntensity: 0.7,
      })
    );
    starGem.position.y = 1.65;
    cupGroup.add(cupStem, cupBowl, starGem);
    cupGroup.position.set(0, 0.95, 0);
    scene.add(cupGroup);
    spinMeshes.push(cupGroup);

    // 6 Badge Crystal Pedestals arranged in a semicircle
    const badgeColors = ['#facc15', '#a855f7', '#38bdf8', '#f97316', '#ef4444', '#10b981'];
    const badgeIds = ['first-win', 'perfect-3star', 'dual-subject', 'pet-owner', 'streak-3', 'raid-hero'];
    badgeIds.forEach((bId, i) => {
      const unlocked = badges.includes(bId);
      const angle = ((i - 2.5) / 5) * Math.PI * 0.78;
      const px = Math.sin(angle) * 4.5;
      const pz = -Math.cos(angle) * 2.2 + 1.2;

      const ped = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.6, 0.95),
        new THREE.MeshStandardMaterial({ color: unlocked ? '#334155' : '#0f172a' })
      );
      ped.position.set(px, 0.3, pz);
      scene.add(ped);

      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 0),
        new THREE.MeshStandardMaterial({
          color: unlocked ? badgeColors[i] : '#334155',
          emissive: unlocked ? badgeColors[i] : '#000000',
          emissiveIntensity: unlocked ? 0.6 : 0,
          transparent: !unlocked,
          opacity: unlocked ? 1 : 0.35,
        })
      );
      crystal.position.set(px, 1.1, pz);
      scene.add(crystal);
      if (unlocked) spinMeshes.push(crystal);
    });

    // Show student's Evolved 3D Pet hovering in the Trophy Room!
    const petMesh = createRobloxPet(petId, petLevel);
    if (petMesh) {
      petMesh.position.set(2.4, 2.0, 1.6);
      scene.add(petMesh);
    }

    let camAngle = 0;
    let dragging = false;
    let prevX = 0;
    const dom = renderer.domElement;
    const onDown = (e) => {
      dragging = true;
      prevX = e.clientX;
    };
    const onMove = (e) => {
      if (!dragging) return;
      camAngle -= (e.clientX - prevX) * 0.008;
      prevX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };
    dom.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    const clock = new THREE.Clock();
    let animId = 0;
    const tick = () => {
      animId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      if (!dragging) camAngle = Math.sin(t * 0.35) * 0.35;

      camera.position.x = Math.sin(camAngle) * 9.2;
      camera.position.z = Math.cos(camAngle) * 9.2;
      camera.lookAt(0, 1.25, 0);

      spinMeshes.forEach((m, idx) => {
        m.rotation.y = t * (0.9 + idx * 0.12);
      });
      if (petMesh) {
        petMesh.position.y = 2.0 + Math.sin(t * 3.5) * 0.2;
        petMesh.rotation.y = Math.sin(t * 1.4) * 0.4;
        if (petMesh.userData?.haloRing1) petMesh.userData.haloRing1.rotation.z = t * 2.2;
        if (petMesh.userData?.haloRing2) petMesh.userData.haloRing2.rotation.y = t * 2.6;
      }

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [badges.join(','), stars, petId, petLevel, height]);

  return (
    <div className="relative rounded-3xl overflow-hidden border-2 border-yellow-400/40 bg-slate-950 shadow-xl">
      <div ref={mountRef} style={{ height }} className="w-full cursor-grab active:cursor-grabbing" />
      <div className="absolute top-3 left-3 px-3.5 py-1.5 rounded-full bg-slate-950/80 border border-yellow-400/50 text-yellow-300 text-xs font-black">
        🏛️ Phòng Trưng Bày Cúp & Huy Hiệu 3D ({badges.length}/6 Huy hiệu • {stars} ⭐) — Kéo xoay 360°
      </div>
    </div>
  );
}

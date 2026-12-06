import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  animateRobloxCharacter,
  createRobloxCharacter,
  createStudTexture,
} from '../three/robloxModels';

export default function AvatarPreview3D({
  avatar,
  height = 360,
  action = 'idle', // idle | walk | celebrate | attack
  interactive = true,
  className = '',
}) {
  const mountRef = useRef(null);
  const actionRef = useRef(action);
  actionRef.current = action;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const h = container.clientHeight || height;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / h, 0.1, 100);
    const hasExtraGear =
      (avatar?.pet && avatar.pet !== 'none') ||
      (avatar?.backItem && avatar.backItem !== 'none');
    camera.position.set(0, 2.75, hasExtraGear ? 6.95 : 6.25);
    camera.lookAt(0, 1.75, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Bright cheerful Roblox studio lighting
    const hemi = new THREE.HemisphereLight('#ffffff', '#38bdf8', 1.15);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight('#ffffff', 1.25);
    dir.position.set(4, 8, 6);
    dir.castShadow = true;
    scene.add(dir);
    const rim = new THREE.DirectionalLight('#a855f7', 0.45);
    rim.position.set(-5, 4, -4);
    scene.add(rim);

    // Studded Roblox pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.7, 1.9, 0.45, 24);
    const pedestalMat = new THREE.MeshStandardMaterial({
      map: createStudTexture('#38bdf8', 3, 3),
      roughness: 0.35,
      metalness: 0.1,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.22;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const ringGeo = new THREE.TorusGeometry(1.85, 0.06, 10, 32);
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#facc15',
      emissive: '#ca8a04',
      emissiveIntensity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.02;
    scene.add(ring);

    // Build Roblox Avatar
    const character = createRobloxCharacter(avatar);
    scene.add(character);

    // Drag to rotate
    let isDragging = false;
    let prevX = 0;
    let targetRotY = 0.25;
    let currentRotY = 0.25;

    const onDown = (e) => {
      if (!interactive) return;
      isDragging = true;
      prevX = e.touches ? e.touches[0].clientX : e.clientX;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      targetRotY += (x - prevX) * 0.012;
      prevX = x;
    };
    const onUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    dom.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const nh = container.clientHeight || height;
      camera.aspect = w / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(w, nh);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!isDragging) {
        targetRotY += 0.0055;
      }
      currentRotY = THREE.MathUtils.lerp(currentRotY, targetRotY, 0.12);
      character.rotation.y = currentRotY;
      ring.rotation.z = t * 0.6;

      const mode = actionRef.current;
      const attackP = mode === 'attack' ? (t * 2.2) % 1 : 0;
      animateRobloxCharacter(character, t, mode, attackP);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      dom.removeEventListener('touchstart', onDown);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [
    avatar?.skinColor,
    avatar?.shirtColor,
    avatar?.pantsColor,
    avatar?.face,
    avatar?.hat,
    avatar?.weapon,
    avatar?.backItem,
    avatar?.pet,
    avatar?.petLevel,
    height,
    interactive,
  ]);

  return (
    <div
      ref={mountRef}
      style={{ height }}
      className={`w-full select-none cursor-grab active:cursor-grabbing ${className}`}
      title={interactive ? 'Kéo sang trái/phải để xoay nhân vật 360°' : undefined}
    />
  );
}

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createRobloxMonster, spawnRobloxBurst } from '../three/robloxModels';

export default function BossPreview3D({
  bossColor = '#dc2626',
  accentColor = '#facc15',
  hitPulse = 0,
  defeated = false,
  height = 260,
}) {
  const mountRef = useRef(null);
  const hurtTimerRef = useRef(0);
  const burstHookRef = useRef(null);

  useEffect(() => {
    if (hitPulse > 0) {
      hurtTimerRef.current = 0.45;
      burstHookRef.current?.();
    }
  }, [hitPulse]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 3.0, 8.2);
    camera.lookAt(0, 2.3, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight('#ffffff', '#312e81', 1.2);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight('#fff7ed', 1.5);
    dir.position.set(5, 9, 7);
    scene.add(dir);

    const boss = createRobloxMonster({
      color: bossColor,
      accentColor,
      scale: 1.18,
      type: 'boss',
    });
    scene.add(boss);

    // Glowing platform pedestal
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.7, 2.2, 24),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    scene.add(ring);

    let particles = [];
    burstHookRef.current = () => {
      particles.push(...spawnRobloxBurst(scene, new THREE.Vector3(0, 2.2, 0), accentColor, 18));
    };

    const clock = new THREE.Clock();
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      boss.visible = !defeated;
      ring.rotation.z = t * 1.4;

      if (!defeated) {
        boss.position.y = Math.abs(Math.sin(t * 2.6)) * 0.25;
        boss.rotation.y = Math.sin(t * 1.1) * 0.35;
        if (hurtTimerRef.current > 0) {
          hurtTimerRef.current -= dt;
          boss.position.x = Math.sin(t * 70) * 0.35;
        } else {
          boss.position.x = 0;
        }
      }

      particles = particles.filter((pt) => {
        pt.life -= dt * 1.5;
        pt.velocity.y -= 12 * dt;
        pt.mesh.position.addScaledVector(pt.velocity, dt);
        pt.mesh.scale.setScalar(Math.max(0.01, pt.life));
        if (pt.life <= 0) {
          scene.remove(pt.mesh);
          return false;
        }
        return true;
      });

      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [bossColor, accentColor, height, defeated]);

  return <div ref={mountRef} style={{ height }} className="w-full" />;
}

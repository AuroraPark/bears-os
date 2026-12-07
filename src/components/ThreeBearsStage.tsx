import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { playPraySound } from '../utils/soundFx';

interface ThreeBearsStageProps {
  soundOn: boolean;
  onPitchSpin?: () => void;
}

const PITCH_CALLS = [
  '곽빈 #47 · 155km/h 포심 직구 🔥',
  '김택연 #63 · 152km/h 돌직구 ⚡',
  '니느님 #40 · 203cm 내리꽂는 패스트볼 👑',
  '박철순 #21 · 1982 불사조 변화구 🏛️',
  '유희관 밈 · 112km/h 아리랑 커브 🌀',
];

function createBaseballTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm leather baseball base
  ctx.fillStyle = '#FAF8F3';
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle leather grain dots
  ctx.fillStyle = 'rgba(19, 18, 48, 0.035)';
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    ctx.fillRect(x, y, 2, 2);
  }

  // Iconic Doosan Bears Stamp on Leather
  ctx.fillStyle = '#131230';
  ctx.font = '900 44px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DOOSAN BEARS', 512, 244);
  ctx.fillStyle = '#E61E2B';
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.fillText('EST. 1982 · OFFICIAL V7 BALL', 512, 282);

  // Curved Red Baseball Seams (sinusoidal double seam)
  const drawSeam = (yOffset: number, phase: number) => {
    ctx.strokeStyle = '#D91C24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 0; x <= 1024; x += 4) {
      const y = yOffset + Math.sin((x / 1024) * Math.PI * 2 + phase) * 86;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Cross stitches
    ctx.strokeStyle = '#E61E2B';
    ctx.lineWidth = 3.5;
    for (let x = 8; x < 1024; x += 18) {
      const y = yOffset + Math.sin((x / 1024) * Math.PI * 2 + phase) * 86;
      ctx.beginPath();
      ctx.moveTo(x - 6, y - 9);
      ctx.lineTo(x + 6, y + 9);
      ctx.stroke();
    }
  };

  drawSeam(128, 0);
  drawSeam(384, Math.PI);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export const ThreeBearsStage: React.FC<ThreeBearsStageProps> = ({
  soundOn,
  onPitchSpin,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const spinBoostRef = useRef(0);
  const targetRotRef = useRef({ x: 0.25, y: 0 });
  const [pitchLabel, setPitchLabel] = useState('3D 야구공을 드래그하거나 클릭해서 던져보세요!');
  const [throwCount, setThrowCount] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Studio Lighting (Crisp Daylight + Doosan Navy/Red Rim Lights)
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const redRim = new THREE.PointLight(0xe61e2b, 3.2, 12);
    redRim.position.set(-4, -2, 3);
    scene.add(redRim);

    const navyRim = new THREE.PointLight(0x131230, 2.5, 12);
    navyRim.position.set(4, -3, -2);
    scene.add(navyRim);

    // 1. 3D Stitched Baseball
    const ballGeo = new THREE.SphereGeometry(1.38, 48, 48);
    const ballMat = new THREE.MeshStandardMaterial({
      map: createBaseballTexture(),
      roughness: 0.42,
      metalness: 0.05,
    });
    const baseball = new THREE.Mesh(ballGeo, ballMat);
    scene.add(baseball);

    // 2. Doosan Navy & Red Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.05, 0.032, 16, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x131230,
      roughness: 0.3,
      metalness: 0.6,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.25;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.3, 0.018, 16, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xe61e2b,
      roughness: 0.3,
      metalness: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.1;
    ring2.rotation.y = -0.35;
    scene.add(ring2);

    // 3. Floating Stadium Confetti / Dust Particles
    const particleCount = 48;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x131230,
      size: 0.06,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Decay spin boost smoothly
      spinBoostRef.current *= 0.94;
      const spinSpeed = 0.009 + spinBoostRef.current;

      baseball.rotation.y += spinSpeed;
      baseball.rotation.x += (targetRotRef.current.x - baseball.rotation.x) * 0.06;
      baseball.position.y = Math.sin(t * 1.8) * 0.1;

      ring1.rotation.z += 0.006 + spinBoostRef.current * 0.4;
      ring2.rotation.z -= 0.008 + spinBoostRef.current * 0.5;
      particles.rotation.y = t * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      ballGeo.dispose();
      ballMat.map?.dispose();
      ballMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    targetRotRef.current = { x: ny * 0.9, y: nx * 0.9 };
  };

  const handleClickBall = () => {
    spinBoostRef.current = 0.28;
    playPraySound(soundOn);
    setThrowCount((c) => c + 1);
    setPitchLabel(PITCH_CALLS[Math.floor(Math.random() * PITCH_CALLS.length)]);
    onPitchSpin?.();
  };

  return (
    <div className="relative flex flex-col items-center justify-between h-full min-h-[300px] select-none">
      <div className="flex items-center justify-between w-full px-1">
        <span className="rounded-full bg-[#131230] px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-white">
          THREE.JS 3D · INTERACTIVE
        </span>
        <span className="font-mono-tech text-[11px] font-bold text-[#131230]/55">
          투구 {throwCount}구
        </span>
      </div>

      <div
        ref={mountRef}
        onPointerMove={handlePointerMove}
        onClick={handleClickBall}
        className="w-full h-[250px] sm:h-[270px] cursor-grab active:cursor-grabbing"
        title="클릭하면 광속 회전 투구!"
      />

      <button
        onClick={handleClickBall}
        className="w-full rounded-2xl bg-[#F7F5F0] border border-[#E4DFD5] px-4 py-2.5 text-center text-xs font-extrabold text-[#131230] hover:border-[#131230] transition cursor-pointer"
      >
        ⚾️ {pitchLabel}
      </button>
    </div>
  );
};

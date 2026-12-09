import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export type BearEdition = 'home' | 'away' | 'kim63';
export type FurToneId = 'original' | 'cream' | 'cocoa' | 'strawberry' | 'midnight';
export type AccessoryId = 'none' | 'baseball' | 'crown' | 'aura';

export interface DugoutProfile {
  edition: BearEdition;
  furTone: FurToneId;
  accessory: AccessoryId;
  jerseyNumber: string;
  nickname: string;
  bio: string;
}

export const DEFAULT_DUGOUT_PROFILE: DugoutProfile = {
  edition: 'home',
  furTone: 'original',
  accessory: 'baseball',
  jerseyNumber: '31',
  nickname: '잠실먹산곰',
  bio: '2027 V7까지 종신 두산! 🐻⚾️',
};

const STORAGE_KEY = 'bears_dugout_profile_v1';

export function loadDugoutProfile(): DugoutProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DUGOUT_PROFILE;
    return { ...DEFAULT_DUGOUT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_DUGOUT_PROFILE;
  }
}

export function saveDugoutProfile(profile: DugoutProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

export const EDITION_META: Record<
  BearEdition,
  { label: string; badge: string; file: string; accent: string; desc: string }
> = {
  home: {
    label: '홈 화이트',
    badge: 'HOME',
    file: '/models/bear-home.glb',
    accent: '#202343',
    desc: '클래식 잠실 1루 화이트 유니폼',
  },
  away: {
    label: '원정 네이비',
    badge: 'AWAY',
    file: '/models/bear-away.glb',
    accent: '#1E3A8A',
    desc: '카리스마 뿜뿜 원정 네이비 킷',
  },
  kim63: {
    label: '김택연 #63 에디션',
    badge: 'NO.63',
    file: '/models/bear-kim63.glb',
    accent: '#E25955',
    desc: '삼색 캡 & #63 스페셜 자수 유니폼',
  },
};

const FUR_TONES: { id: FurToneId; label: string; hex: string | null; swatch: string }[] = [
  { id: 'original', label: '오리지널', hex: null, swatch: '#C8B8A6' },
  { id: 'cream', label: '밀크 크림', hex: '#F3E9DC', swatch: '#F3E9DC' },
  { id: 'cocoa', label: '코코아 곰', hex: '#8D6748', swatch: '#8D6748' },
  { id: 'strawberry', label: '딸기 우유', hex: '#F4B8C4', swatch: '#F4B8C4' },
  { id: 'midnight', label: '네이비 곰', hex: '#38416A', swatch: '#38416A' },
];

const ACCESSORIES: { id: AccessoryId; label: string; icon: string }[] = [
  { id: 'none', label: '기본', icon: '✨' },
  { id: 'baseball', label: '회전 야구공', icon: '⚾' },
  { id: 'crown', label: 'V7 왕관', icon: '👑' },
  { id: 'aura', label: '골드 오라', icon: '🌟' },
];

interface DugoutBearStudioProps {
  profile: DugoutProfile;
  onChangeProfile: (next: DugoutProfile) => void;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

export const DugoutBearStudio: React.FC<DugoutBearStudioProps> = ({
  profile,
  onChangeProfile,
  onGainXp,
  onShowToast,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const bearPivotRef = useRef<THREE.Group | null>(null);
  const accessoryGroupRef = useRef<THREE.Group | null>(null);
  const modelCacheRef = useRef<Partial<Record<BearEdition, THREE.Group>>>({});
  const originalFurColorRef = useRef<Map<THREE.MeshStandardMaterial, THREE.Color>>(new Map());
  const rotRef = useRef({ y: 0.25, x: 0.08, dragging: false, lastX: 0, lastY: 0 });

  const [loadingModel, setLoadingModel] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);

  const applyFurTone = useCallback((root: THREE.Object3D, tone: FurToneId) => {
    const preset = FUR_TONES.find((f) => f.id === tone);
    root.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          const std = m as THREE.MeshStandardMaterial;
          if (!std || !std.color) return;
          if (std.name && std.name.toLowerCase().includes('mushroom')) {
            if (!originalFurColorRef.current.has(std)) {
              originalFurColorRef.current.set(std, std.color.clone());
            }
            if (preset?.hex) {
              std.color.set(preset.hex);
            } else {
              const orig = originalFurColorRef.current.get(std);
              if (orig) std.color.copy(orig);
            }
            std.needsUpdate = true;
          }
        });
      }
    });
  }, []);

  const rebuildAccessory = useCallback((acc: AccessoryId) => {
    const group = accessoryGroupRef.current;
    if (!group) return;
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }

    if (acc === 'baseball') {
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0xfaf8f1, roughness: 0.45 })
      );
      ball.position.set(1.08, 0.55, 0.38);
      const seam = new THREE.Mesh(
        new THREE.TorusGeometry(0.242, 0.018, 10, 32),
        new THREE.MeshStandardMaterial({ color: 0xe25955, roughness: 0.5 })
      );
      seam.rotation.set(0.6, 0.4, 0.2);
      ball.add(seam);
      ball.name = 'orbit-item';
      group.add(ball);
    } else if (acc === 'crown') {
      const crown = new THREE.Group();
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xf5c542,
        metalness: 0.72,
        roughness: 0.25,
      });
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.16, 20), goldMat);
      crown.add(band);
      for (let i = 0; i < 5; i++) {
        const angle = (i / 5) * Math.PI * 2;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 8), goldMat);
        spike.position.set(Math.cos(angle) * 0.26, 0.17, Math.sin(angle) * 0.26);
        crown.add(spike);
      }
      crown.position.set(0, 1.56, 0.05);
      crown.rotation.z = -0.08;
      crown.name = 'crown-item';
      group.add(crown);
    } else if (acc === 'aura') {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.028, 12, 64),
        new THREE.MeshStandardMaterial({
          color: 0xf7ec9a,
          emissive: 0xffb2a8,
          emissiveIntensity: 0.55,
          roughness: 0.2,
        })
      );
      ring.rotation.x = Math.PI / 2.25;
      ring.position.set(0, -0.82, 0);
      ring.name = 'aura-item';
      group.add(ring);
    }
  }, []);

  // Initialize Three.js Studio once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 360;
    const h = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);
    camera.lookAt(0, 0.1, 0);
    sceneRef.current = scene;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    rendererRef.current = renderer;
    container.appendChild(renderer.domElement);

    // Warm Plush Studio 3-Point Lighting
    scene.add(new THREE.AmbientLight(0xfffaf0, 1.25));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(3.5, 5.5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffd7ce, 0.75);
    fillLight.position.set(-4.5, 2, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc7e7d7, 0.65);
    rimLight.position.set(0, 3.5, -5);
    scene.add(rimLight);

    // Subtle Pedestal Shadow Disc
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.22, 0.08, 40),
      new THREE.MeshStandardMaterial({ color: 0xeee6fe, roughness: 0.75 })
    );
    pedestal.position.set(0, -1.26, 0);
    scene.add(pedestal);

    const bearPivot = new THREE.Group();
    scene.add(bearPivot);
    bearPivotRef.current = bearPivot;

    const accGroup = new THREE.Group();
    bearPivot.add(accGroup);
    accessoryGroupRef.current = accGroup;

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!rotRef.current.dragging) {
        rotRef.current.y += 0.0055;
      }
      bearPivot.rotation.y = rotRef.current.y;
      bearPivot.rotation.x = rotRef.current.x;
      bearPivot.position.y = Math.sin(t * 2.1) * 0.04;

      accGroup.children.forEach((c) => {
        if (c.name === 'orbit-item') {
          c.rotation.y = t * 2.4;
          c.position.y = 0.52 + Math.sin(t * 3.2) * 0.09;
        } else if (c.name === 'crown-item') {
          c.position.y = 1.56 + Math.sin(t * 2.5) * 0.03;
        } else if (c.name === 'aura-item') {
          c.rotation.z = t * 0.9;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 360;
      const nh = container.clientHeight || 360;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Load & switch GLB bear model whenever edition changes
  useEffect(() => {
    const pivot = bearPivotRef.current;
    if (!pivot) return;
    let cancelled = false;

    const mountModel = (model: THREE.Group) => {
      // Remove previous bear model while preserving accessoryGroup
      pivot.children
        .filter((c) => c !== accessoryGroupRef.current)
        .forEach((c) => pivot.remove(c));

      applyFurTone(model, profile.furTone);
      pivot.add(model);
      rebuildAccessory(profile.accessory);
      setLoadingModel(false);
    };

    const cached = modelCacheRef.current[profile.edition];
    if (cached) {
      mountModel(cached);
      return;
    }

    setLoadingModel(true);
    setLoadProgress(10);
    const loader = new GLTFLoader();
    loader.load(
      EDITION_META[profile.edition].file,
      (gltf) => {
        if (cancelled) return;
        const model = gltf.scene;

        // Auto-center & normalize height to ~2.45 units so every bear fits cleanly on the pedestal
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.45 / maxDim;
        model.scale.setScalar(scale);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = new THREE.Vector3();
        scaledBox.getCenter(scaledCenter);
        model.position.x -= scaledCenter.x;
        model.position.z -= scaledCenter.z;
        model.position.y -= scaledBox.min.y + 1.22;

        modelCacheRef.current[profile.edition] = model;
        mountModel(model);
      },
      (evt) => {
        if (evt.total > 0) {
          setLoadProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      () => {
        if (!cancelled) {
          setLoadingModel(false);
          onShowToast('⚠️ 3D 곰돌이 모델을 불러오지 못했습니다. 새로고침해 주세요.');
        }
      }
    );

    return () => {
      cancelled = true;
    };
  }, [profile.edition, applyFurTone, rebuildAccessory, onShowToast]);

  // Live update fur tone & accessory without reloading GLB
  useEffect(() => {
    const cached = modelCacheRef.current[profile.edition];
    if (cached) applyFurTone(cached, profile.furTone);
  }, [profile.edition, profile.furTone, applyFurTone]);

  useEffect(() => {
    rebuildAccessory(profile.accessory);
  }, [profile.accessory, rebuildAccessory]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
    rotRef.current.y += dx * 0.013;
    rotRef.current.x = Math.max(-0.35, Math.min(0.45, rotRef.current.x + dy * 0.008));
  };
  const handlePointerUp = () => {
    rotRef.current.dragging = false;
  };

  // Export 4:5 Opaque 1080x1350 Jamsil Dugout Collectible Card PNG
  const handleExportCardPng = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    if (sceneRef.current && cameraRef.current) {
      renderer.render(sceneRef.current, cameraRef.current);
    }

    const W = 1080;
    const H = 1350;
    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const ctx = out.getContext('2d')!;

    // Warm Dugout Night Sky + Stadium Grass Background
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1D2245');
    sky.addColorStop(0.58, '#2D3466');
    sky.addColorStop(0.85, '#347C4E');
    sky.addColorStop(1, '#1E5432');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Subtle stadium floodlight bokeh
    ctx.fillStyle = 'rgba(247, 236, 154, 0.14)';
    ctx.beginPath();
    ctx.arc(210, 260, 140, 0, Math.PI * 2);
    ctx.arc(870, 260, 140, 0, Math.PI * 2);
    ctx.fill();

    // Editorial Cream Outer Frame
    ctx.strokeStyle = 'rgba(250, 248, 241, 0.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(38, 38, W - 76, H - 76, 42);
    ctx.stroke();

    // Top Header Pill
    ctx.fillStyle = '#FAF8F1';
    ctx.beginPath();
    ctx.roundRect(W / 2 - 260, 74, 520, 62, 31);
    ctx.fill();
    ctx.fillStyle = '#202343';
    ctx.font = '900 26px Pretendard, "Apple SD Gothic Neo", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`🐻 허슬두 덕아웃 · ${EDITION_META[profile.edition].label}`, W / 2, 114);

    // Draw 3D Bear centered
    const glCanvas = renderer.domElement;
    const aspect = glCanvas.width / Math.max(1, glCanvas.height);
    let drawW = 860;
    let drawH = drawW / aspect;
    if (drawH > 820) {
      drawH = 820;
      drawW = drawH * aspect;
    }
    ctx.drawImage(glCanvas, (W - drawW) / 2, 160 + (820 - drawH) / 2, drawW, drawH);

    // Bottom Player Card Box
    ctx.fillStyle = '#FAF8F1';
    ctx.beginPath();
    ctx.roundRect(76, 1020, W - 152, 244, 34);
    ctx.fill();

    ctx.fillStyle = EDITION_META[profile.edition].accent;
    ctx.beginPath();
    ctx.roundRect(W / 2 - 210, 1048, 420, 52, 26);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 28px "JetBrains Mono", Pretendard, sans-serif';
    ctx.fillText(`NO.${profile.jerseyNumber || '31'}  ${profile.nickname || '잠실먹산곰'}`, W / 2, 1084);

    ctx.fillStyle = '#202343';
    ctx.font = '900 32px Pretendard, "Apple SD Gothic Neo", sans-serif';
    const shownBio = (profile.bio || '최강두산 V7 가자!').slice(0, 26);
    ctx.fillText(`“${shownBio}”`, W / 2, 1160);

    ctx.fillStyle = 'rgba(32, 35, 67, 0.58)';
    ctx.font = '800 24px "JetBrains Mono", Pretendard, sans-serif';
    ctx.fillText('HUSTLEDOO.KR  ·  BEARS.OS DUGOUT', W / 2, 1222);

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `HUSTLEDOO_BEAR_${profile.edition}_NO${profile.jerseyNumber || '31'}.png`;
    a.click();
    onGainXp(20);
    onShowToast('📸 나만의 3D 허슬두 곰돌이 카드 PNG 저장 완료! (+20 XP)');
  }, [profile, onGainXp, onShowToast]);

  const updateField = <K extends keyof DugoutProfile>(key: K, val: DugoutProfile[K]) => {
    const next = { ...profile, [key]: val };
    onChangeProfile(next);
    saveDugoutProfile(next);
  };

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-7 shadow-sm fold-two-pane">
      {/* Left: Interactive 3D Blender Bear Stage */}
      <div className="space-y-3 min-w-0">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#202343] via-[#2D3363] to-[#FAF8F1] border border-[#D7D4C9] overflow-hidden">
          <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#202343]/90 px-3 py-1 font-mono-tech text-[10px] font-bold text-[#F7EC9A]">
            <span>🐻 360° 드래그해서 구경</span>
          </div>

          <button
            type="button"
            onClick={handleExportCardPng}
            className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-[#FFFDF8] border border-[#D7D4C9] px-3 py-1 text-[11px] font-extrabold text-[#202343] hover:bg-[#FFB2A8] transition cursor-pointer shadow-xs"
          >
            📸 카드 PNG 저장
          </button>

          {loadingModel && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#202343]/80 backdrop-blur-xs text-[#FAF8F1] gap-2">
              <div className="text-2xl animate-bounce">🐻</div>
              <div className="text-xs font-extrabold">
                3D 곰돌이 유니폼 갈아입는 중... ({loadProgress}%)
              </div>
              <div className="w-40 h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-[#F7EC9A] transition-all duration-200"
                  style={{ width: `${Math.max(12, loadProgress)}%` }}
                />
              </div>
            </div>
          )}

          <div
            ref={mountRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-[320px] sm:h-[400px] touch-none select-none cursor-grab active:cursor-grabbing"
          />

          <div className="bg-[#FFFDF8]/95 border-t border-[#D7D4C9] px-4 py-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-black text-white"
                  style={{ backgroundColor: EDITION_META[profile.edition].accent }}
                >
                  NO.{profile.jerseyNumber || '31'}
                </span>
                <span className="text-sm font-black text-[#202343] truncate">
                  {profile.nickname || '잠실먹산곰'}
                </span>
              </div>
              <p className="text-[11px] font-semibold text-[#202343]/70 truncate mt-0.5">
                “{profile.bio || '최강두산 V7 가자!'}”
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#EEE6FE] px-2.5 py-1 text-[10px] font-black text-[#202343]">
              {EDITION_META[profile.edition].label}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Customizer Controls */}
      <div className="space-y-5 min-w-0">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DED5F7] px-3 py-1 font-mono-tech text-[10px] font-black text-[#202343]">
            3D BLENDER CHARACTER STUDIO
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#202343] mt-2">
            나만의 허슬두 곰돌이 꾸미기 🐻
          </h2>
          <p className="text-xs sm:text-sm text-[#202343]/70 mt-1">
            유니폼·털 색깔·소품을 고르면 아래 <strong>잠실 1루 실시간 방명록</strong>에 내 곰돌이 배지로 바로 등장해요!
          </p>
        </div>

        {/* 1. Uniform Edition */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold text-[#202343]">1. 유니폼 에디션 (실제 3D 모델)</div>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(EDITION_META) as BearEdition[]).map((ed) => {
              const meta = EDITION_META[ed];
              const active = profile.edition === ed;
              return (
                <button
                  key={ed}
                  type="button"
                  onClick={() => {
                    updateField('edition', ed);
                    if (ed === 'kim63') updateField('jerseyNumber', '63');
                  }}
                  className={`rounded-2xl p-2.5 text-left border-2 transition cursor-pointer ${
                    active
                      ? 'bg-[#202343] text-[#FAF8F1] border-[#202343] shadow-sm'
                      : 'bg-[#FAF8F1] text-[#202343] border-[#D7D4C9] hover:border-[#202343]'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] font-black opacity-75">{meta.badge}</div>
                  <div className="text-xs font-black mt-0.5 leading-tight">{meta.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Fur Tone */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold text-[#202343]">2. 곰돌이 털 색깔</div>
          <div className="flex flex-wrap gap-2">
            {FUR_TONES.map((f) => {
              const active = profile.furTone === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => updateField('furTone', f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold border-2 transition cursor-pointer ${
                    active
                      ? 'border-[#202343] bg-[#F7EC9A] text-[#202343]'
                      : 'border-[#D7D4C9] bg-[#FAF8F1] text-[#202343]/80 hover:border-[#202343]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: f.swatch }}
                  />
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. 3D Accessories */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold text-[#202343]">3. 3D 응원 소품</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ACCESSORIES.map((a) => {
              const active = profile.accessory === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => updateField('accessory', a.id)}
                  className={`rounded-2xl py-2 px-2.5 text-xs font-extrabold border-2 transition cursor-pointer ${
                    active
                      ? 'bg-[#FFB2A8] text-[#202343] border-[#202343]'
                      : 'bg-[#FAF8F1] text-[#202343]/75 border-[#D7D4C9] hover:border-[#202343]'
                  }`}
                >
                  {a.icon} {a.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. Nameplate & Jersey Number */}
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-[11px] font-extrabold text-[#202343]/70 mb-1">등번호</label>
            <input
              type="text"
              maxLength={2}
              value={profile.jerseyNumber}
              onChange={(e) => updateField('jerseyNumber', e.target.value.replace(/[^0-9]/g, '').slice(0, 2))}
              placeholder="31"
              className="w-full rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3 py-2 font-mono-tech text-sm font-black text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-[11px] font-extrabold text-[#202343]/70 mb-1">곰돌이 닉네임</label>
            <input
              type="text"
              maxLength={16}
              value={profile.nickname}
              onChange={(e) => updateField('nickname', e.target.value)}
              placeholder="잠실먹산곰"
              className="w-full rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3 py-2 text-sm font-bold text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-[#202343]/70 mb-1">
            프로필 한마디 (최대 30자)
          </label>
          <input
            type="text"
            maxLength={30}
            value={profile.bio}
            onChange={(e) => updateField('bio', e.target.value)}
            placeholder="2027 V7까지 종신 두산! 🐻⚾️"
            className="w-full rounded-xl border border-[#D7D4C9] bg-[#FAF8F1] px-3.5 py-2.5 text-sm font-bold text-[#202343] focus:border-[#202343] focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

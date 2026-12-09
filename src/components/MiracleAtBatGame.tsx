import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { Flame, RotateCcw, Trophy } from 'lucide-react';
import { playPraySound, playChantClapSound } from '../utils/soundFx';
import { supabase, isSupabaseReady } from '../lib/supabaseClient';

interface RankingRow {
  id: string;
  nickname: string;
  best_distance: number;
  best_streak: number;
  created_at: string;
}

const LOCAL_RANK_KEY = 'bears_batting_rankings_v1';

interface MiracleAtBatGameProps {
  soundOn: boolean;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

interface RandomPitch {
  name: string;
  speedKm: number;
  durationSec: number;
  arcHeight: number;
  curveX: number;
  dropY: number;
}

type GameOutcome =
  | null
  | {
      type: 'homerun' | 'hit' | 'foul' | 'strike';
      title: string;
      subtitle: string;
      exitVelo?: number;
      distance?: number;
      color: string;
    };

function makeRandomPitch(): RandomPitch {
  const roll = Math.random();
  if (roll < 0.22) {
    // Ridiculous ultra-slow Arirang ball
    const speedKm = Math.round(64 + Math.random() * 24);
    return {
      name: '유희관급 초슬로우 아리랑볼',
      speedKm,
      durationSec: 1.75 + Math.random() * 0.55,
      arcHeight: 3.4,
      curveX: (Math.random() - 0.5) * 0.4,
      dropY: 0.2,
    };
  }
  if (roll < 0.48) {
    // Insane alien fastball
    const speedKm = Math.round(153 + Math.random() * 14);
    return {
      name: '외계인 광속 포심',
      speedKm,
      durationSec: 0.5 + Math.random() * 0.16,
      arcHeight: 0.22,
      curveX: 0,
      dropY: 0,
    };
  }
  if (roll < 0.74) {
    // Wicked slider
    const speedKm = Math.round(128 + Math.random() * 15);
    return {
      name: '횡으로 휘는 마구 슬라이더',
      speedKm,
      durationSec: 0.8 + Math.random() * 0.22,
      arcHeight: 0.45,
      curveX: (Math.random() > 0.5 ? 1 : -1) * 1.4,
      dropY: 0.2,
    };
  }
  // Forkball / Splitter
  const speedKm = Math.round(132 + Math.random() * 14);
  return {
    name: '땅으로 꺼지는 포크볼',
    speedKm,
    durationSec: 0.74 + Math.random() * 0.2,
    arcHeight: 0.55,
    curveX: 0,
    dropY: 1.2,
  };
}

const USELESS_HR_NOTES = [
  '잠실 롯데월드타워 42층 창문 스침',
  '한강 유람선 갑판에 정확히 착지',
  '잠실새내 새마을시장 닭강정집 지붕 강타',
  '우주정거장 레이더에 미확인 비행물체로 포착',
  '두산 프런트 사무실 유리창에 홈런볼 배달 완료',
];

const USELESS_WHIFF_NOTES = [
  '지금 휘두른 바람으로 잠실 미세먼지 3% 감소',
  '배트 스피드는 좋은데 공이 이미 포수 미트에서 자고 있음',
  '괜찮아요, 병살타보다는 헛스윙이 덜 아픕니다',
  '이 정도면 야구 말고 깻잎닭강정 먹는 데 집중하시죠',
];

function createMiniBaseballTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#E61E2B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = 0; x <= 256; x += 4) {
    const y = 32 + Math.sin((x / 256) * Math.PI * 2) * 20;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.beginPath();
  for (let x = 0; x <= 256; x += 4) {
    const y = 96 + Math.sin((x / 256) * Math.PI * 2 + Math.PI) * 20;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const MiracleAtBatGame: React.FC<MiracleAtBatGameProps> = ({
  soundOn,
  onGainXp,
  onShowToast,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'ready' | 'pitching' | 'launched' | 'result'>('ready');
  const [pitchInfo, setPitchInfo] = useState<RandomPitch | null>(null);
  const [outcome, setOutcome] = useState<GameOutcome>(null);
  const [streak, setStreak] = useState(0);
  const [wastedPitches, setWastedPitches] = useState(0);
  const [bestDistance, setBestDistance] = useState<number>(() => {
    const saved = localStorage.getItem('bears_best_hr');
    return saved ? Number(saved) : 0;
  });
  const [rankings, setRankings] = useState<RankingRow[]>([]);
  const [rankNick, setRankNick] = useState('');
  const [submittingRank, setSubmittingRank] = useState(false);

  const loadRankings = useCallback(async () => {
    const client = supabase;
    if (client && isSupabaseReady) {
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
      const { data, error } = await client
        .from('batting_rankings')
        .select('id, nickname, best_distance, best_streak, created_at')
        .gte('created_at', weekAgo)
        .order('best_distance', { ascending: false })
        .limit(5);
      if (!error && data) {
        setRankings(data as RankingRow[]);
        return;
      }
    }
    try {
      const raw = localStorage.getItem(LOCAL_RANK_KEY);
      if (raw) setRankings(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadRankings();
  }, [loadRankings]);

  const handleSubmitRank = async (e: React.FormEvent) => {
    e.preventDefault();
    const nick = rankNick.trim();
    if (!nick || bestDistance < 90) return;
    setSubmittingRank(true);
    try {
      const client = supabase;
      if (client && isSupabaseReady) {
        const { error } = await client.from('batting_rankings').insert([
          { nickname: nick.slice(0, 20), best_distance: bestDistance, best_streak: streak },
        ]);
        if (error) throw error;
      } else {
        const next: RankingRow[] = [
          ...rankings,
          {
            id: `local-${Date.now()}`,
            nickname: nick.slice(0, 20),
            best_distance: bestDistance,
            best_streak: streak,
            created_at: new Date().toISOString(),
          },
        ]
          .sort((a, b) => b.best_distance - a.best_distance)
          .slice(0, 5);
        localStorage.setItem(LOCAL_RANK_KEY, JSON.stringify(next));
        setRankings(next);
      }
      setRankNick('');
      onGainXp(20);
      onShowToast(`🏆 주간 홈런 랭킹 등록 완료! (${bestDistance}m)`);
      await loadRankings();
    } catch {
      onShowToast('⚠️ 랭킹 등록 실패 (batting_rankings SQL 실행 확인)');
    } finally {
      setSubmittingRank(false);
    }
  };
  const [shaking, setShaking] = useState(false);

  // Mutable simulation state read inside Three.js RAF loop
  const simRef = useRef({
    mode: 'ready' as 'ready' | 'pitching' | 'launched' | 'result',
    pitch: makeRandomPitch(),
    t: 0, // 0..1+ normalized pitch time
    batSwing: 0, // 0..1 swing animation
    ballPos: new THREE.Vector3(0, 1.5, -18),
    ballVel: new THREE.Vector3(0, 0, 0),
    launchTimer: 0,
  });

  const finishLookingStrikeRef = useRef<() => void>(() => {});
  finishLookingStrikeRef.current = () => {
    setStreak(0);
    setPhase('result');
    setOutcome({
      type: 'strike',
      title: '루킹 삼진... 🧍‍♂️',
      subtitle: '공이 너무 빠르거나 너무 느려서 넋 놓고 구경만 하셨습니다.',
      color: '#131230',
    });
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdbeafe);
    scene.fog = new THREE.Fog(0xdbeafe, 24, 62);

    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.set(0, 1.65, 3.6);
    camera.lookAt(0, 1.15, -16);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const sun = new THREE.DirectionalLight(0xfffbeb, 1.6);
    sun.position.set(10, 18, 8);
    scene.add(sun);

    // Green Jamsil Outfield Turf
    const turf = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 90),
      new THREE.MeshStandardMaterial({ color: 0x227c3d, roughness: 0.9 })
    );
    turf.rotation.x = -Math.PI / 2;
    scene.add(turf);

    // Infield Dirt Diamond
    const dirt = new THREE.Mesh(
      new THREE.CircleGeometry(15, 32),
      new THREE.MeshStandardMaterial({ color: 0xc28a5b, roughness: 0.95 })
    );
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.set(0, 0.01, -9);
    scene.add(dirt);

    // Outfield Navy Wall ("JAMSIL 125M")
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(36, 36, 4.2, 32, 1, true, Math.PI * 0.72, Math.PI * 0.56),
      new THREE.MeshStandardMaterial({ color: 0x131230, side: THREE.DoubleSide })
    );
    wall.position.set(0, 2.1, -6);
    scene.add(wall);

    // Pitcher's Mound
    const mound = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5, 2.4, 0.35, 24),
      new THREE.MeshStandardMaterial({ color: 0xb07546, roughness: 0.95 })
    );
    mound.position.set(0, 0.17, -18);
    scene.add(mound);

    // Funny Minimalist 3D Pitcher Silhouette on Mound
    const pitcherGroup = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.85, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0x131230 })
    );
    body.position.y = 1.05;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfde68a })
    );
    head.position.y = 1.85;
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xe61e2b })
    );
    cap.position.y = 1.9;
    pitcherGroup.add(body, head, cap);
    pitcherGroup.position.set(0, 0.3, -18);
    scene.add(pitcherGroup);

    // Home Plate
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.04, 0.65),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    plate.position.set(0, 0.02, 0.9);
    scene.add(plate);

    // Glowing Strike Zone Target Ring right above Home Plate (z = 0.9)
    const zoneRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.035, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 })
    );
    zoneRing.position.set(0, 1.12, 0.9);
    scene.add(zoneRing);

    // 3D Stitched Baseball
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 24, 24),
      new THREE.MeshStandardMaterial({ map: createMiniBaseballTexture(), roughness: 0.35 })
    );
    ball.position.set(0, 1.5, -18);
    scene.add(ball);

    // 3D Wooden Baseball Bat (First-person right hand)
    const batPivot = new THREE.Group();
    batPivot.position.set(0.95, 1.05, 2.0);
    const batMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.04, 1.65, 16),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45 })
    );
    batMesh.position.set(-0.55, 0.35, -0.45);
    batMesh.rotation.z = Math.PI / 3.2;
    batPivot.add(batMesh);
    scene.add(batPivot);

    let animId = 0;
    let lastNow = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const sim = simRef.current;

      // Bat swing animation
      if (sim.batSwing > 0) {
        sim.batSwing = Math.max(0, sim.batSwing - dt * 4.2);
        const swingCurve = Math.sin(sim.batSwing * Math.PI);
        batPivot.rotation.y = swingCurve * 2.15;
        batPivot.rotation.x = -swingCurve * 0.35;
      } else {
        batPivot.rotation.y = Math.sin(now * 0.004) * 0.08;
        batPivot.rotation.x = 0;
      }

      if (sim.mode === 'pitching') {
        sim.t += dt / sim.pitch.durationSec;
        const p = sim.t;
        // z flies from -18 (mound) to 0.9 (strike zone) at p = 0.88
        const z = -18 + (p / 0.88) * 18.9;
        const y =
          1.45 -
          0.33 * p +
          Math.sin(Math.min(1, p / 0.88) * Math.PI) * sim.pitch.arcHeight -
          Math.pow(Math.max(0, p - 0.5), 2) * sim.pitch.dropY * 2.4;
        const x = Math.sin(Math.min(1, p / 0.88) * Math.PI) * sim.pitch.curveX;

        ball.position.set(x, Math.max(0.2, y), z);
        ball.rotation.x += 0.35;
        ball.rotation.z += 0.15;

        // Highlight ring when ball is right in the sweet spot!
        const inZone = Math.abs(p - 0.88) <= 0.085;
        zoneRing.scale.setScalar(inZone ? 1.18 : 1.0);
        (zoneRing.material as THREE.MeshBasicMaterial).color.setHex(
          inZone ? 0xe61e2b : 0xfde047
        );

        if (p >= 1.08) {
          sim.mode = 'result';
          finishLookingStrikeRef.current();
        }
      } else if (sim.mode === 'launched') {
        sim.launchTimer += dt;
        sim.ballVel.y -= 13.5 * dt; // Gravity
        ball.position.addScaledVector(sim.ballVel, dt);
        ball.rotation.x -= 0.4;
        if (ball.position.y < 0.2) {
          ball.position.y = 0.2;
          sim.ballVel.multiplyScalar(0.4);
        }
        if (sim.launchTimer > 1.35) {
          sim.mode = 'result';
          setPhase('result');
        }
      } else if (sim.mode === 'ready') {
        ball.position.set(0, 1.55 + Math.sin(now * 0.005) * 0.08, -18);
        zoneRing.scale.setScalar(1);
        (zoneRing.material as THREE.MeshBasicMaterial).color.setHex(0xfde047);
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const startPitch = useCallback(() => {
    const nextPitch = makeRandomPitch();
    simRef.current.pitch = nextPitch;
    simRef.current.t = 0;
    simRef.current.mode = 'pitching';
    simRef.current.batSwing = 0;
    setPitchInfo(nextPitch);
    setOutcome(null);
    setWastedPitches((c) => c + 1);
    setPhase('pitching');
  }, []);

  const handleSwing = useCallback(() => {
    const sim = simRef.current;
    if (sim.mode !== 'pitching') {
      startPitch();
      return;
    }

    sim.batSwing = 1;
    const diff = Math.abs(sim.t - 0.88);

    if (diff <= 0.075) {
      // WALK-OFF 3D HOME RUN!
      const exitVelo = Math.round(168 + (0.075 - diff) * 260);
      const distance = Math.round(124 + (0.075 - diff) * 340);
      sim.mode = 'launched';
      sim.launchTimer = 0;
      sim.ballVel.set((Math.random() - 0.5) * 7, 13.5, -28);
      setPhase('launched');
      playChantClapSound(soundOn);
      setShaking(true);
      setTimeout(() => setShaking(false), 450);

      setStreak((s) => s + 1);
      if (distance > bestDistance) {
        setBestDistance(distance);
        localStorage.setItem('bears_best_hr', String(distance));
      }
      onGainXp(40);
      onShowToast(`💥 3D 장외 만루홈런!! 비거리 ${distance}m (+40 XP)`);

      const funNote = USELESS_HR_NOTES[Math.floor(Math.random() * USELESS_HR_NOTES.length)];
      setOutcome({
        type: 'homerun',
        title: `💥 끝내기 만루홈런!! (${distance}m)`,
        subtitle: `${funNote} · 미라클 두산 대역전승!`,
        exitVelo,
        distance,
        color: '#E61E2B',
      });
    } else if (diff <= 0.15) {
      sim.mode = 'launched';
      sim.launchTimer = 0;
      sim.ballVel.set((Math.random() - 0.5) * 10, 6.5, -18);
      setPhase('launched');
      playPraySound(soundOn);
      onGainXp(15);
      setOutcome({
        type: 'hit',
        title: '🔥 우중간 2타점 적시타!',
        subtitle: '조금만 더 정타 맞추면 잠실 담장 넘어간다!',
        exitVelo: 147,
        distance: 94,
        color: '#131230',
      });
    } else if (diff <= 0.24) {
      sim.mode = 'launched';
      sim.launchTimer = 0;
      sim.ballVel.set(sim.t < 0.88 ? -16 : 16, 9, -6);
      setPhase('launched');
      playPraySound(soundOn);
      setOutcome({
        type: 'foul',
        title: '⚡ 아슬아슬 파울 커트!',
        subtitle:
          sim.t < 0.88
            ? `${sim.pitch.speedKm}km/h 공에 너무 성급하게 휘둘렀습니다!`
            : '타이밍이 살짝 늦었어요! 배트 스피드 올려!',
        color: '#B45309',
      });
    } else {
      sim.mode = 'result';
      setPhase('result');
      setStreak(0);
      const roast = USELESS_WHIFF_NOTES[Math.floor(Math.random() * USELESS_WHIFF_NOTES.length)];
      setOutcome({
        type: 'strike',
        title: '💨 허공 가르는 헛스윙 삼진!',
        subtitle: `${sim.pitch.speedKm}km/h ${sim.pitch.name}에 완전히 속았습니다. (${roast})`,
        color: '#E61E2B',
      });
    }
  }, [bestDistance, onGainXp, onShowToast, soundOn, startPitch]);

  return (
    <div
      className={`editorial-card rounded-3xl p-5 sm:p-6 relative overflow-hidden ${
        shaking ? 'animate-shake' : ''
      }`}
    >
      {/* Top Scorebug */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#E61E2B] px-2.5 py-0.5 font-mono-tech text-[11px] font-bold text-white">
            THREE.JS 3D 타석
          </span>
          <span className="font-mono-tech text-xs font-extrabold text-[#131230]">
            64~167km/h 랜덤 속도 투구
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono-tech text-[11px]">
          <span className="text-[#131230]/55">
            낭비한 투구 <strong className="text-[#131230]">{wastedPitches}구</strong>
          </span>
          <span className="text-[#131230]/55">
            연속 홈런 <strong className="text-[#E61E2B]">{streak}</strong>
          </span>
          <span className="text-[#131230]/55">
            최고 <strong className="text-[#131230]">{bestDistance}m</strong>
          </span>
        </div>
      </div>

      {/* Real 3D Three.js Canvas Arena */}
      <div
        onClick={handleSwing}
        className="relative h-72 sm:h-80 rounded-2xl border-2 border-[#131230]/15 overflow-hidden cursor-pointer select-none"
      >
        <div ref={mountRef} className="w-full h-full" />

        {/* Live Pitch Speed HUD */}
        <div className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-10 rounded-full bg-[#131230]/90 px-4 py-1.5 font-mono-tech text-xs font-bold text-white shadow-md whitespace-nowrap">
          {phase === 'pitching' && pitchInfo
            ? `🔥 ${pitchInfo.name} · ${pitchInfo.speedKm} km/h`
            : phase === 'launched'
            ? '🚀 타구 비행 중!!'
            : '화면을 탭하거나 아래 버튼으로 3D 타석 입장!'}
        </div>

        {/* Result Card Overlay */}
        {phase === 'result' && outcome && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-4 bg-black/20">
            <div className="text-center space-y-2 bg-white/95 backdrop-blur-md border-2 border-[#131230] rounded-2xl px-5 py-4 max-w-md shadow-xl">
              <div className="text-lg sm:text-xl font-black" style={{ color: outcome.color }}>
                {outcome.title}
              </div>
              <p className="text-xs text-[#131230]/80 leading-relaxed font-semibold">
                {outcome.subtitle}
              </p>
              {outcome.exitVelo && outcome.distance && (
                <div className="flex justify-center gap-2 pt-1 font-mono-tech text-xs">
                  <span className="rounded-lg bg-[#131230] px-2.5 py-1 text-white font-bold">
                    타구속도 {outcome.exitVelo}km/h
                  </span>
                  <span className="rounded-lg bg-[#E61E2B] px-2.5 py-1 text-white font-bold">
                    비거리 {outcome.distance}m
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Big Tactile Swing Button */}
      <div className="mt-4">
        {phase === 'pitching' ? (
          <button
            onClick={handleSwing}
            className="w-full rounded-2xl bg-[#E61E2B] py-4 text-base sm:text-lg font-black text-white shadow-lg active:scale-95 transition cursor-pointer"
          >
            🏏 3D 배트 휘두르기!! (SWING!)
          </button>
        ) : (
          <button
            onClick={startPitch}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#131230] py-4 text-sm sm:text-base font-black text-white shadow-md hover:bg-[#E61E2B] active:scale-95 transition cursor-pointer"
          >
            {phase === 'result' ? (
              <>
                <RotateCcw className="w-4 h-4" />
                랜덤 구속 공 다시 받기!
              </>
            ) : (
              <>
                <Flame className="w-5 h-5" />
                3D 잠실 타석 들어가기 (쓸모없지만 중독됨)
              </>
            )}
          </button>
        )}
      </div>

      {bestDistance >= 100 && (
        <form
          onSubmit={handleSubmitRank}
          className="mt-4 rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] p-3.5 flex flex-col sm:flex-row sm:items-center gap-2"
        >
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#E61E2B] shrink-0">
            <Trophy className="w-4 h-4" />
            <span>최고 {bestDistance}m 기록 등록!</span>
          </div>
          <input
            type="text"
            maxLength={16}
            value={rankNick}
            onChange={(e) => setRankNick(e.target.value)}
            placeholder="랭킹에 올릴 닉네임"
            className="flex-1 rounded-xl border border-[#D7D4C9] bg-white px-3 py-2 text-xs font-bold text-[#131230] focus:border-[#131230] focus:outline-none"
          />
          <button
            type="submit"
            disabled={submittingRank || !rankNick.trim()}
            className="rounded-xl bg-[#131230] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#E61E2B] transition cursor-pointer disabled:opacity-45 whitespace-nowrap"
          >
            {submittingRank ? '등록 중...' : '주간 랭킹 올리기'}
          </button>
        </form>
      )}

      {/* Weekly Top 5 Home Run Leaderboard */}
      <div className="mt-4 rounded-2xl bg-[#FAF8F1] border border-[#D7D4C9] p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-extrabold text-[#131230]">
          <span>🏆 이번 주 3D 잠실 홈런왕 TOP 5</span>
          <span className="font-mono-tech text-[10px] text-[#131230]/55">최근 7일 최고 비거리</span>
        </div>
        {rankings.length === 0 ? (
          <p className="text-[11px] font-semibold text-[#131230]/55">
            아직 이번 주 기록이 없어요! 100m 이상 홈런을 치고 1호 홈런왕에 이름을 올려보세요 ⚾
          </p>
        ) : (
          <div className="space-y-1.5">
            {rankings.map((r, idx) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl bg-white border border-[#D7D4C9]/70 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tech font-black text-[#E61E2B]">#{idx + 1}</span>
                  <span className="font-extrabold text-[#131230] truncate">{r.nickname}</span>
                </div>
                <span className="font-mono-tech font-black text-[#131230] shrink-0">
                  {r.best_distance}m
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

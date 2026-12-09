import React, { useState, useEffect } from 'react';
import {
  DugoutBearStudio,
  DugoutProfile,
  DEFAULT_DUGOUT_PROFILE,
  loadDugoutProfile,
  saveDugoutProfile,
  BearEdition,
  FurToneId,
  AccessoryId,
} from './DugoutBearStudio';
import { DugoutGuestbook } from './DugoutGuestbook';
import { supabase, loginWithKakaoOnHub } from '../lib/supabaseClient';

interface DugoutSectionProps {
  authUserId: string | null;
  authDisplayName: string | null;
  onGainXp: (amount: number) => void;
  onShowToast: (msg: string) => void;
}

export const DugoutSection: React.FC<DugoutSectionProps> = ({
  authUserId,
  authDisplayName,
  onGainXp,
  onShowToast,
}) => {
  const [profile, setProfile] = useState<DugoutProfile>(() => loadDugoutProfile());
  const [savingCloud, setSavingCloud] = useState(false);
  const [loginBusy, setLoginBusy] = useState(false);

  // Load saved cloud bear profile when logged in
  useEffect(() => {
    const client = supabase;
    if (!authUserId || !client) return;
    let active = true;

    client
      .from('dugout_profiles')
      .select('edition, fur_tone, accessory, jersey_number, nickname, bio')
      .eq('user_id', authUserId)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        if (data) {
          const loaded: DugoutProfile = {
            edition: (data.edition as BearEdition) || 'home',
            furTone: (data.fur_tone as FurToneId) || 'original',
            accessory: (data.accessory as AccessoryId) || 'baseball',
            jerseyNumber: data.jersey_number || '31',
            nickname: data.nickname || authDisplayName || DEFAULT_DUGOUT_PROFILE.nickname,
            bio: data.bio || DEFAULT_DUGOUT_PROFILE.bio,
          };
          setProfile(loaded);
          saveDugoutProfile(loaded);
        } else if (authDisplayName) {
          setProfile((prev) => ({
            ...prev,
            nickname: prev.nickname === DEFAULT_DUGOUT_PROFILE.nickname ? authDisplayName : prev.nickname,
          }));
        }
      });

    return () => {
      active = false;
    };
  }, [authUserId, authDisplayName]);

  const handleKakaoEnter = async () => {
    setLoginBusy(true);
    try {
      await loginWithKakaoOnHub();
    } catch (err) {
      onShowToast(`⚠️ ${err instanceof Error ? err.message : '카카오 로그인 시작 실패'}`);
      setLoginBusy(false);
    }
  };

  const handleSaveToSeatCloud = async () => {
    const client = supabase;
    if (!authUserId || !client) return;
    setSavingCloud(true);
    try {
      const { error } = await client.from('dugout_profiles').upsert(
        {
          user_id: authUserId,
          edition: profile.edition,
          fur_tone: profile.furTone,
          accessory: profile.accessory,
          jersey_number: profile.jerseyNumber.trim() || '31',
          nickname: profile.nickname.trim() || '잠실먹산곰',
          bio: profile.bio.trim().slice(0, 30),
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      );
      if (error) throw error;
      saveDugoutProfile(profile);
      onGainXp(25);
      onShowToast('🐻 저장 완료! 이제 seats.hustledoo.kr 내 좌석 의자에 내 곰돌이가 앉아 있어요!');
    } catch (err) {
      onShowToast(`⚠️ ${err instanceof Error ? err.message : '저장 실패 (dugout_profiles SQL 실행 확인)'}`);
    } finally {
      setSavingCloud(false);
    }
  };

  // Login Gate: Only logged-in fans can enter Dugout & sit their bear on their Jamsil seat!
  if (!authUserId) {
    return (
      <section className="max-w-xl mx-auto py-6 sm:py-10">
        <div className="editorial-card rounded-3xl p-7 sm:p-10 text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#202343] text-3xl flex items-center justify-center shadow-md">
            🐻
          </div>
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#DED5F7] px-3 py-1 font-mono-tech text-[10px] font-black text-[#202343]">
              MEMBERS ONLY · 3D DUGOUT
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#202343]">
              로그인하고 내 곰돌이를<br />잠실 좌석에 앉혀보세요! 🪑
            </h2>
            <p className="text-xs sm:text-sm text-[#202343]/70 leading-relaxed max-w-md mx-auto">
              카카오로 3초 로그인하면 <strong>홈·원정·김택연 #63</strong> 3D 곰돌이를 내 취향대로 꾸밀 수 있고,
              <strong> seats.hustledoo.kr</strong>에서 분양받은 내 3D 잠실 의자에 그대로 앉힐 수 있어요!
            </p>
          </div>

          <button
            type="button"
            disabled={loginBusy}
            onClick={handleKakaoEnter}
            className="w-full max-w-sm mx-auto flex items-center justify-center gap-2.5 rounded-full bg-[#FEE500] py-4 px-6 text-sm sm:text-base font-black text-[#191919] hover:brightness-95 active:scale-[0.98] transition cursor-pointer shadow-sm disabled:opacity-50"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#191919" aria-hidden="true">
              <path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.85 5.31 4.64 6.72-.2.74-.73 2.68-.84 3.1-.13.52.19.51.4.37.16-.11 2.57-1.74 3.61-2.45.71.1 1.44.16 2.19.16 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
            </svg>
            {loginBusy ? '카카오로 이동 중...' : '카카오로 3초 만에 덕아웃 입장'}
          </button>

          <p className="text-[11px] font-semibold text-[#202343]/50">
            이메일·프로필 사진은 저장하지 않으며, 닉네임은 자유롭게 수정할 수 있어요.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-7 pb-8">
      {/* Cloud Sync Banner: Sit Bear directly on Claimed Seat */}
      <div className="rounded-3xl bg-[#202343] text-[#FAF8F1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1">
          <div className="text-[11px] font-extrabold text-[#F7EC9A]">
            🪑 SEATS.HUSTLEDOO.KR 자동 연동
          </div>
          <p className="text-sm sm:text-base font-black">
            꾸민 3D 곰돌이를 저장하면 내 잠실 의자에 바로 앉아요!
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={savingCloud}
            onClick={handleSaveToSeatCloud}
            className="rounded-full bg-[#F7EC9A] px-5 py-2.5 text-xs sm:text-sm font-black text-[#202343] hover:bg-[#FFB2A8] active:scale-95 transition cursor-pointer disabled:opacity-50"
          >
            {savingCloud ? '저장 중...' : '💾 저장하고 내 좌석에 앉히기'}
          </button>
          <a
            href="https://seats.hustledoo.kr/"
            className="rounded-full bg-white/12 border border-white/25 px-4 py-2.5 text-xs font-extrabold text-[#FAF8F1] hover:bg-white/20 transition"
          >
            내 좌석 보러가기 →
          </a>
        </div>
      </div>

      <DugoutBearStudio
        profile={profile}
        onChangeProfile={setProfile}
        onGainXp={onGainXp}
        onShowToast={onShowToast}
      />
      <DugoutGuestbook
        profile={profile}
        onGainXp={onGainXp}
        onShowToast={onShowToast}
      />
    </div>
  );
};

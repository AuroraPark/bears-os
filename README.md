# 🐻 BEARS.OS — 두산 베어스 비시즌 입덕 클럽

야알못 입문자를 3분 만에 잠실 1루 먹산 특공대로 개조하는 **두산 베어스 오픈소스 팬 웹앱**입니다.

- **라이브 데모**: https://hustledoo.kr (Vercel: https://bears-os.vercel.app)

## 주요 기능
- **Three.js 3D 인터랙티브 야구공 & 1인칭 3D 랜덤 구속 타석 게임** (64~167km/h)
- **잠실 야구장 LED 전광판 주접 생성기** (PNG 다운로드)
- **2026 실제 선수 기록 3D 홀로그램 카드 도감 · 가챠 · 스탯 배틀**
- **1982 OB 원년 우승 ~ 2026 스토브리그 연대기**
- **직관 생존 백과** (자리 줄임말, 취소표, 인증샷, 부모님 동반, 우천, 다이소·쿠팡템, 당근 모임)
- **일일 두산 동향 브리핑 봇** (`scripts/daily-trend-agent.mjs` + GitHub Actions 매일 08:30 KST 자동 실행)

## 💰 최저 금액 운용 아키텍처 (월 0원 ~ 연 1만 원대)
| 항목 | 추천 서비스 | 비용 |
| :--- | :--- | :--- |
| **웹 호스팅 & 자동 배포** | Vercel Hobby + GitHub 연동 | **무료 (0원)** |
| **실시간 기도 카운터 DB** | Supabase Free Tier (`supabase/schema.sql`) | **무료 (0원)** |
| **일일 동향 브리핑 봇** | GitHub Actions Cron (월 2,000분 무료) | **무료 (0원)** |
| **커스텀 도메인** | Cloudflare Registrar (`.com` 원가 약 \$10.44/년) 또는 가비아/호스팅KR (`.kr` 첫해 약 1~1.5만 원) | **연 약 1.4만 원** |

## 로컬 실행
```bash
npm install
npm run dev
```

두산 팬 개발자분들의 PR을 언제나 환영합니다! 자세한 내용은 [CONTRIBUTING.md](./CONTRIBUTING.md)를 참고해주세요.

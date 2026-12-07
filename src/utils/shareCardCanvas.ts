import { PersonaResult } from '../data/bearsData';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function generateShareCardDataUrl(
  persona: PersonaResult,
  nickname: string,
  prayCount: number
): string {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // 1. Warm Baseball Cream Paper Background (2026 Sporty Editorial)
  ctx.fillStyle = '#F7F5F0';
  ctx.fillRect(0, 0, width, height);

  // Subtle Baseball Pinstripes
  ctx.fillStyle = 'rgba(19, 18, 48, 0.04)';
  for (let x = 0; x < width; x += 28) {
    ctx.fillRect(x, 0, 2, height);
  }

  // Main Ticket Card Surface
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, 52, 52, width - 104, height - 104, 40);
  ctx.fill();
  ctx.strokeStyle = '#131230';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Top Varsity Navy Banner inside Ticket
  ctx.fillStyle = '#131230';
  drawRoundedRect(ctx, 52, 52, width - 104, 150, 40);
  ctx.fill();
  ctx.fillRect(52, 140, width - 104, 62);

  // Varsity Red Accent Stripe
  ctx.fillStyle = '#E61E2B';
  ctx.fillRect(52, 202, width - 104, 12);

  // Header Text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px "Space Grotesk", sans-serif';
  ctx.fillText('BEARS.OS // JAMSIL 1F PASS', 96, 124);

  ctx.fillStyle = '#FF6B70';
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.fillText('EST. 1982 DOOSAN BEARS OFFICIAL FAN DIAGNOSTIC', 96, 168);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 24px "JetBrains Mono", monospace';
  ctx.fillText('SEC 1F · V7', width - 96, 124);
  ctx.textAlign = 'left';

  // Nickname & Code
  const displayNick = nickname.trim() || '익명의 잠실 10번 타자';
  ctx.fillStyle = 'rgba(19, 18, 48, 0.65)';
  ctx.font = '700 30px Pretendard, sans-serif';
  ctx.fillText(`${displayNick} 님의 두산 입덕 유형`, 96, 286);

  ctx.fillStyle = '#E61E2B';
  ctx.font = '800 24px "JetBrains Mono", monospace';
  ctx.fillText(persona.code, 96, 330);

  // Emoji Badge
  ctx.fillStyle = '#F7F5F0';
  drawRoundedRect(ctx, 96, 362, 168, 168, 32);
  ctx.fill();
  ctx.strokeStyle = '#131230';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.font = '92px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(persona.emoji, 180, 478);
  ctx.textAlign = 'left';

  // Persona Title
  ctx.fillStyle = '#131230';
  ctx.font = '900 52px Pretendard, sans-serif';
  const titleLines =
    persona.title.length > 11
      ? [
          persona.title.slice(0, Math.ceil(persona.title.length / 2)),
          persona.title.slice(Math.ceil(persona.title.length / 2)),
        ]
      : [persona.title];

  titleLines.forEach((line, idx) => {
    ctx.fillText(line.trim(), 296, 434 + idx * 66);
  });

  ctx.fillStyle = '#E61E2B';
  ctx.font = '700 28px Pretendard, sans-serif';
  ctx.fillText(`"${persona.subtitle}"`, 96, 586);

  // Description Box
  ctx.fillStyle = '#F7F5F0';
  drawRoundedRect(ctx, 96, 618, width - 192, 174, 24);
  ctx.fill();

  ctx.fillStyle = '#131230';
  ctx.font = '600 27px Pretendard, sans-serif';
  const maxChars = 28;
  const words = persona.description;
  let lineY = 668;
  for (let i = 0; i < words.length; i += maxChars) {
    ctx.fillText(words.slice(i, i + maxChars), 126, lineY);
    lineY += 40;
    if (lineY > 780) break;
  }

  // Stats Section
  const stats = [
    { label: '허슬두 뚝심력', val: persona.stats.hustle, color: '#131230' },
    { label: '먹산 전투력', val: persona.stats.meoksan, color: '#E61E2B' },
    { label: '주접 & 떼창력', val: persona.stats.joojeop, color: '#131230' },
    { label: '9회말 도파민 내성', val: persona.stats.dopamine, color: '#E61E2B' },
  ];

  stats.forEach((st, idx) => {
    const y = 842 + idx * 72;
    ctx.fillStyle = '#131230';
    ctx.font = '800 24px Pretendard, sans-serif';
    ctx.fillText(st.label, 96, y);

    ctx.fillStyle = st.color;
    ctx.font = '800 24px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${st.val}%`, width - 96, y);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#E4DFD5';
    drawRoundedRect(ctx, 96, y + 14, width - 192, 16, 8);
    ctx.fill();

    ctx.fillStyle = st.color;
    drawRoundedRect(ctx, 96, y + 14, ((width - 192) * st.val) / 100, 16, 8);
    ctx.fill();
  });

  // Ticket Perforation Dashed Line
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(84, 1126);
  ctx.lineTo(width - 84, 1126);
  ctx.stroke();
  ctx.setLineDash([]);

  // Seat & Soul Food Ticket Stub
  ctx.fillStyle = '#131230';
  ctx.font = '800 24px Pretendard, sans-serif';
  ctx.fillText(`🏟️ 추천 좌석: ${persona.recommendedSeat}`, 96, 1178);
  ctx.fillStyle = '#E61E2B';
  ctx.font = '800 23px Pretendard, sans-serif';
  ctx.fillText(`🍗 소울 푸드: ${persona.soulFood}`, 96, 1216);

  // Footer Viral Stamp
  ctx.fillStyle = 'rgba(19, 18, 48, 0.6)';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText(`🙏 정수빈 재계약 기원 +${prayCount.toLocaleString()}회`, 96, 1266);

  ctx.fillStyle = '#131230';
  ctx.font = '800 21px Pretendard, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('BEARS-OS.VERCEL.APP 🐻', width - 96, 1266);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

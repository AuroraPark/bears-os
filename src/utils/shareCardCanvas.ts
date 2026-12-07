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

function wrapTextByWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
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

  // 1. Warm Cream Paper Background (#FAF8F1)
  ctx.fillStyle = '#FAF8F1';
  ctx.fillRect(0, 0, width, height);

  // Subtle Pinstripes
  ctx.fillStyle = 'rgba(32, 35, 67, 0.035)';
  for (let x = 0; x < width; x += 28) {
    ctx.fillRect(x, 0, 2, height);
  }

  // Main Ticket Card Surface
  ctx.fillStyle = '#FFFDF8';
  drawRoundedRect(ctx, 52, 52, width - 104, height - 104, 40);
  ctx.fill();
  ctx.strokeStyle = '#202343';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Top Deep Indigo Banner
  ctx.fillStyle = '#212442';
  drawRoundedRect(ctx, 52, 52, width - 104, 150, 40);
  ctx.fill();
  ctx.fillRect(52, 140, width - 104, 62);

  // Coral Accent Stripe
  ctx.fillStyle = '#FFB2A8';
  ctx.fillRect(52, 202, width - 104, 12);

  // Header Text
  ctx.fillStyle = '#FAF8F1';
  ctx.font = '900 32px "Space Grotesk", sans-serif';
  ctx.fillText('BEARS.OS // JAMSIL 1F PASS', 96, 124);

  ctx.fillStyle = '#FFB2A8';
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.fillText('EST. 1982 DOOSAN BEARS FAN DIAGNOSTIC', 96, 168);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FAF8F1';
  ctx.font = '800 24px "JetBrains Mono", monospace';
  ctx.fillText('SEC 1F · V7', width - 96, 124);
  ctx.textAlign = 'left';

  // Nickname & Code
  const displayNick = nickname.trim() || '익명의 잠실 10번 타자';
  ctx.fillStyle = 'rgba(32, 35, 67, 0.68)';
  ctx.font = '700 30px Pretendard, sans-serif';
  ctx.fillText(`${displayNick} 님의 두산 입덕 유형`, 96, 282);

  ctx.fillStyle = '#E25955';
  ctx.font = '800 23px "JetBrains Mono", monospace';
  ctx.fillText(persona.code, 96, 326);

  // Emoji Badge
  ctx.fillStyle = '#EEE6FE';
  drawRoundedRect(ctx, 96, 356, 164, 164, 32);
  ctx.fill();
  ctx.strokeStyle = '#202343';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.font = '88px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(persona.emoji, 178, 468);
  ctx.textAlign = 'left';

  // Persona Title (Word-wrapped cleanly so syllables never split!)
  ctx.fillStyle = '#202343';
  ctx.font = '900 46px Pretendard, sans-serif';
  const titleLines = wrapTextByWidth(ctx, persona.title, width - 392);
  const titleStartY = titleLines.length > 1 ? 416 : 450;
  titleLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 292, titleStartY + idx * 60);
  });

  // Subtitle
  ctx.fillStyle = '#E25955';
  ctx.font = '700 27px Pretendard, sans-serif';
  ctx.fillText(`"${persona.subtitle}"`, 96, 578);

  // Description Box (Dynamic word-wrap with zero cutoff!)
  ctx.fillStyle = '#FAF8F1';
  drawRoundedRect(ctx, 96, 608, width - 192, 198, 24);
  ctx.fill();
  ctx.strokeStyle = '#D7D4C9';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#202343';
  ctx.font = '600 25px Pretendard, sans-serif';
  const descLines = wrapTextByWidth(ctx, persona.description, width - 252);
  descLines.slice(0, 4).forEach((line, idx) => {
    ctx.fillText(line, 126, 658 + idx * 40);
  });

  // Stats Section
  const stats = [
    { label: '허슬두 뚝심력', val: persona.stats.hustle, color: '#202343' },
    { label: '먹산 전투력', val: persona.stats.meoksan, color: '#E25955' },
    { label: '주접 & 떼창력', val: persona.stats.joojeop, color: '#202343' },
    { label: '9회말 도파민 내성', val: persona.stats.dopamine, color: '#E25955' },
  ];

  stats.forEach((st, idx) => {
    const y = 852 + idx * 68;
    ctx.fillStyle = '#202343';
    ctx.font = '800 23px Pretendard, sans-serif';
    ctx.fillText(st.label, 96, y);

    ctx.fillStyle = st.color;
    ctx.font = '800 23px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${st.val}%`, width - 96, y);
    ctx.textAlign = 'left';

    ctx.fillStyle = '#ECE8DF';
    drawRoundedRect(ctx, 96, y + 13, width - 192, 15, 7.5);
    ctx.fill();

    ctx.fillStyle = st.color;
    drawRoundedRect(ctx, 96, y + 13, ((width - 192) * st.val) / 100, 15, 7.5);
    ctx.fill();
  });

  // Ticket Perforation Dashed Line
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = '#ADA4BE';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(84, 1132);
  ctx.lineTo(width - 84, 1132);
  ctx.stroke();
  ctx.setLineDash([]);

  // Seat & Soul Food Ticket Stub
  ctx.fillStyle = '#202343';
  ctx.font = '800 24px Pretendard, sans-serif';
  ctx.fillText(`🏟️ 추천 좌석: ${persona.recommendedSeat}`, 96, 1180);
  ctx.fillStyle = '#E25955';
  ctx.font = '800 23px Pretendard, sans-serif';
  ctx.fillText(`🍗 소울 푸드: ${persona.soulFood}`, 96, 1218);

  // Footer Viral Stamp
  ctx.fillStyle = 'rgba(32, 35, 67, 0.6)';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText(`🙏 정수빈 재계약 기원 +${prayCount.toLocaleString()}회`, 96, 1266);

  ctx.fillStyle = '#202343';
  ctx.font = '800 21px Pretendard, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('HUSTLEDOO.KR 🐻', width - 96, 1266);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

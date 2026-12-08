#!/usr/bin/env node
/**
 * BEARS.OS Daily Trend Agent
 * Fetches latest Doosan Bears news & stove-league buzz via Google News RSS,
 * updates public/daily-brief.json, and optionally sends a daily digest to Discord/Slack.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const RSS_URL =
  'https://news.google.com/rss/search?q=%EB%91%90%EC%82%B0+%EB%B2%A0%EC%96%B4%EC%8A%A4&hl=ko&gl=KR&ceid=KR:ko';

const TRACKED_KEYWORDS = [
  '정수빈',
  '양의지',
  '곽빈',
  '김택연',
  '김원형',
  '조성환',
  '안재석',
  '박준순',
  '먹산',
  'FA',
  '재계약',
  '망곰',
];

function decodeXml(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

async function run() {
  const res = await fetch(RSS_URL);
  if (!res.ok) throw new Error(`RSS fetch failed: ${res.status}`);
  const xml = await res.text();

  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xml)) !== null && items.length < 6) {
    const block = match[1];
    const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '');
    const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || 'Google News');
    if (title && link) {
      items.push({ title, source, url: link });
    }
  }

  const combinedText = items.map((i) => i.title).join(' ');
  const detectedTags = TRACKED_KEYWORDS.filter((kw) => combinedText.includes(kw)).map(
    (kw) => `#${kw}`
  );
  const hotTags =
    detectedTags.length >= 3
      ? detectedTags.slice(0, 5)
      : ['#두산베어스', '#정수빈FA', '#양의지', '#먹산', '#최강두산'];

  const nowKst = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

  const topHeadlines = items.slice(0, 4);
  const brief = {
    updatedAt: `${nowKst} KST`,
    vibeSummary: `오늘 두산 베어스 핫 키워드는 ${hotTags.slice(0, 3).join(', ')}! 확인된 최신 기사 ${topHeadlines.length}건입니다.`,
    fanWish: '팬덤 한줄 바람: 양의지 종신 두산에 이어 정수빈 FA 재계약 도장만 남았다! 🐻🙏',
    hotTags,
    headlines: topHeadlines,
  };

  const outPath = path.resolve(__dirname, '../public/daily-brief.json');
  await fs.writeFile(outPath, JSON.stringify(brief, null, 2) + '\n', 'utf8');
  console.log('Updated', outPath);

  // Optional Discord/Slack webhook daily notification
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (webhook) {
    const content = [
      `🐻 **BEARS.OS 오늘의 두산 동향 브리핑 (${brief.updatedAt})**`,
      brief.vibeSummary,
      '',
      ...brief.headlines.map((h, i) => `${i + 1}. [${h.title}](${h.url}) (${h.source})`),
    ].join('\n');

    await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    console.log('Sent Discord webhook briefing.');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

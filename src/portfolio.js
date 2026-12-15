// Portfolio over the graveyard: a run of stops grouped in chapters. Changing stop hides the panel, the blade cuts the
// scene behind, then the next stop shows. Edit SITE and STOPS to change the content (img: a path under public/, or leave out).
const SITE = { name: 'G-DUCK NP', sub: 'PORTFOLIO' };

const CHAPTERS = [
  { key: 'about', label: 'About', place: 'THE STREET' },
  { key: 'projects', label: 'Projects', place: 'THE DUNES' },
  { key: 'experience', label: 'Experience', place: 'THE GRAVES' },
  { key: 'contact', label: 'Contact', place: 'THE WOOD' },
];

const num = (t) => esc(t).replace(/\d[\d,.]*\+?(?:\s?(?:ระบบ|ล้านบาท|ล้าน|ชิ้น))?/g, '<span class="num">$&</span>');
const LINE_URL = 'https://line.me/ti/p/~ong_kt';
const growth = (since) => {
  const now = 2026, years = Math.max(1, now - since), N = 6, B = 300, H = 36, W = 260, C = 160;
  let rows = '';
  for (let k = 0; k < N; k++) {
    const y = 2021 + k, on = y >= since, y0 = B - k * H, y1 = y0 - H + 4, w0 = W * (1 - k / N) / 2, w1 = W * (1 - (k + 1) / N) / 2 + 2;
    rows += `<g class="lvl${on ? ' on' : ''}" style="--i:${k * 0.12}s"><polygon points="${C - w0},${y0} ${C + w0},${y0} ${C + w1},${y1} ${C - w1},${y1}"/><text x="${C}" y="${y0 - H / 2 + 5}">${y}</text></g>`;
  }
  return `<div class="growth"><div class="gh"><span>EXPERIENCE</span><span>ตั้งแต่ปี ${since}</span></div><svg viewBox="0 0 320 320"><text x="${C}" y="58" class="big">${years}</text><text x="${C}" y="76" class="unit">${years > 1 ? 'YEARS' : 'YEAR'}</text>${rows}</svg></div>`;
};
const SKILLS = [
  ['Languages & markup', 'JavaScript · TypeScript · Python · PHP · CSS · SQL · HTML'],
  ['Front end', 'React · Next.js · Vite · Tailwind CSS · Three.js · WordPress'],
  ['Back end', 'Node.js · Express.js · Python (FastAPI) · PHP · REST APIs · Webhooks'],
  ['Databases & Server', 'PostgreSQL · MySQL · Redis · Linux · Docker · Nginx'],
  ['LLM & Agents', 'AI Models · Local LLM (Ollama) · RAG · AI Agents · Prompting'],
  ['AI tools', 'Claude Code · Codex CLI · Gemini CLI · Qwen · DeepSeek · Kimi · GLM'],
];
const STOPS = [
  { ch: 'about', kicker: 'Entrepreneur · ครีเอเตอร์ดิจิทัล', title: "I'M G-DUCK.", tags: ['SEO Google · 5 Y', 'AI Engineer · 1 Y', 'ADS Facebook · 2 Y', 'Full Stack Developer · 4 Y'], lead: '', body: 'สาย AI Engineer และ Full Stack Dev ทำระบบ AI Automation เว็บไซต์ติด SEO และยิงแอด Facebook ครบจบในคนเดียว', card: { head: 'G-Duck NP', note: 'รูปโปรไฟล์', img: 'works/profile.webp', btn: 'My story', link: 'https://www.facebook.com/g.duck.np.2025/', skills: true } },
  { ch: 'about', kicker: 'เรื่องของฉัน', title: 'MY STORY.', lead: 'เริ่มจากสาย SEO', boxLead: true, body: 'เริ่มทำ SEO ตั้งแต่ปี 2021 เริ่มทำ Dev ในปี 2022 ต่อยอดมารับทำเว็บไซต์และโปรแกรมต่าง ๆ ยิงแอด Facebook และทำ Shopee Affiliate ในปี 2024 แล้วมาเป็น AI Engineer สร้างระบบ AI Automation ในปี 2025', gallery: [{ img: 'works/story-2.webp', cap: 'ออฟฟิศ G-SEO' }, { img: 'works/story-1.webp', cap: 'สร้างคอนเทนต์ด้วย AI' }, { img: 'works/story-3.webp', cap: 'AI · ML · GENERATIVE AI' }] },
  { ch: 'projects', kicker: 'ผลงาน / 01 OF 04', title: 'AI\nAUTOMATION.', lead: 'ทำระบบ AI Automation มาแล้ว 10+ ระบบ', body: 'วางระบบอัตโนมัติด้วย AI ให้ธุรกิจ ลดต้นทุนได้จริงรวมกว่า 10 ล้านบาท', wide: true, gallery: [{ img: 'works/ai-automation.webp', cap: 'AI AUTOMATION · ลดต้นทุน 10M+' }, { img: 'works/ai-shop-images.webp', cap: 'ดึงภาพสินค้าอัตโนมัติ' }, { img: 'works/ai-shop-reel.webp', cap: 'AI ทำคลิปรีวิวสินค้า' }] },
  { ch: 'projects', kicker: 'ผลงาน / 02 OF 04', title: 'G-SEO\nWEBSITE.', lead: 'Owner & CFO · 2024', body: 'G-SEO แมวรับทำเว็บไซต์ รับออกแบบและทำเว็บไซต์ พร้อมวางโครงให้ติดอันดับค้นหา', wide: true, gallery: [{ img: 'works/web-alphatac.webp', cap: 'ALPHA TAC · CUSTOM GEAR THAILAND' }, { img: 'works/web-screend.webp', cap: 'SCREEN D · รับสกรีนเสื้อ' }, { img: 'works/web-besta.webp', cap: 'BESTA WORLD', url: 'https://besta-world.com/' }] },
  { ch: 'projects', kicker: 'ผลงาน / 03 OF 04', title: 'ALL-ROUND\nDEV.', lead: 'Dev พัฒนาทุกประเภท', body: 'รับพัฒนาทุกประเภท ทั้งเว็บไซต์ แอป และระบบต่าง ๆ รวมไปถึงเกม Roblox', badge: 'ผลงานมากกว่า 150 ชิ้น', wide: true, gallery: [{ img: 'works/dev-carbooking.webp', cap: 'ระบบจองรถเช่า' }, { img: 'works/dev-seo-agents.webp', cap: 'AI Agents วางกลยุทธ์ SEO' }, { img: 'works/dev-primeprint.webp', cap: 'PRIMEPRINT · ระบบจัดการงานพิมพ์' }] },
  { ch: 'projects', kicker: 'ผลงาน / 04 OF 04', title: 'FACEBOOK\nADS.', lead: 'ยิงแอดและดูแลแคมเปญครบวงจร', body: 'วางแคมเปญ ทำคอนเทนต์โฆษณา ทดสอบ A/B คุมงบ และปรับให้ต้นทุนต่อผลลัพธ์ต่ำลง', badge: 'ทำเองครบทุกขั้นตอน', card: { head: 'Facebook Ads', note: 'ภาพผลงาน', img: 'works/fb-ads.webp', tag: 'Meta Ads Manager' } },
  { ch: 'experience', kicker: 'ประสบการณ์ / 2021 - NOW', since: 2021, title: 'SEO\nSPECIALIST.', lead: 'Search Engine Optimizer · Google', body: 'ดูแลการทำ SEO ให้เว็บไซต์ติดอันดับบน Google', badge: '2021 - ปัจจุบัน' },
  { ch: 'experience', kicker: 'ประสบการณ์ / 2024 - NOW', since: 2024, title: 'SHOPEE\nAFFILIATE.', lead: 'Shopee Affiliate Thailand', body: 'ทำคอนเทนต์รีวิวสินค้าและการตลาดแบบ Affiliate', badge: 'ตั้งแต่ปี 2024' },
  { ch: 'experience', kicker: 'ประสบการณ์ / 2024 - NOW', since: 2024, title: 'FACEBOOK ADS\nSPECIALIST.', lead: 'Meta / Facebook Ads', body: 'ดูแลโฆษณา Facebook ทั้งระบบ ตั้งแต่วางกลุ่มเป้าหมาย ทำครีเอทีฟ ยิงแอด วัดผล จนถึงปรับงบให้คุ้มที่สุด' },
  { ch: 'experience', kicker: 'ประสบการณ์ / 2025 - NOW', since: 2025, title: 'AI\nENGINEER.', lead: 'AI Engineer', body: 'พัฒนาระบบ AI และ AI Automation ให้ธุรกิจ', badge: '2025 - ปัจจุบัน' },
  { ch: 'contact', kicker: 'ติดต่อ', title: "LET'S TALK.", lead: 'อยากร่วมงานกัน?', body: 'ทักมาได้ทุกช่องทาง ตอบไวทาง Facebook', links: [['fb', 'Facebook', 'G-Duck NP', 'https://www.facebook.com/g.duck.np.2025/'], ['tt', 'TikTok', '@gduck.np', 'https://www.tiktok.com/@gduck.np'], ['ig', 'Instagram', 'gduck_np', 'https://www.instagram.com/gduck_np/'], ['ln', 'LINE', 'ong_kt', 'https://line.me/ti/p/~ong_kt']] },
];

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export function createPortfolio({ spells, reset }) {
  const root = document.createElement('div');
  root.id = 'folio';
  root.innerHTML = `<style>
    @font-face { font-family: 'Kanit TH'; src: url(fonts/kanit-th-300.woff2) format('woff2'); font-weight: 100 449; font-display: swap; unicode-range: U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC; }
    @font-face { font-family: 'Kanit TH'; src: url(fonts/kanit-th-400.woff2) format('woff2'); font-weight: 450 549; font-display: swap; unicode-range: U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC; }
    @font-face { font-family: 'Kanit TH'; src: url(fonts/kanit-th-500.woff2) format('woff2'); font-weight: 550 649; font-display: swap; unicode-range: U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC; }
    @font-face { font-family: 'Kanit TH'; src: url(fonts/kanit-th-600.woff2) format('woff2'); font-weight: 650 900; font-display: swap; unicode-range: U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC; }
    #folio { position: fixed; inset: 0; z-index: 1000; color: #efe6d2; font-family: 'Kanit TH', -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI Variable Text', 'Segoe UI', 'Leelawadee UI', sans-serif; pointer-events: none; }
    #folio * { box-sizing: border-box; }
    #folio button, #folio a, #folio .card, #folio .quick { pointer-events: auto; }
    #folio .serif { font-family: 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif; }
    #folio .bar { position: absolute; left: 0; right: 0; top: 0; display: flex; align-items: center; gap: 10px; padding: 14px 28px; background: linear-gradient(#07080cdd, #07080c00); }
    #folio .brand { display: flex; align-items: center; gap: 14px; margin-right: auto; }
    #folio .mark { width: 30px; height: 30px; border: 1px solid #d4281c; display: grid; place-items: center; transform: rotate(45deg); margin: 0 4px; }
    #folio .mark i { transform: rotate(-45deg); font-style: normal; font-weight: 700; font-size: 15px; line-height: 1; color: #ff1e14; text-shadow: 0 0 10px #ff4a3a; font-family: 'Palatino Linotype', Georgia, serif; }
    #folio .brand b { display: block; font-size: 20px; letter-spacing: .14em; color: #ffe2dc; }
    #folio .brand small { font-size: 10px; letter-spacing: .4em; opacity: .6; }
    #folio .btn { all: unset; pointer-events: auto; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; padding: 9px 16px; font-size: 14px; letter-spacing: .06em; border: 1px solid #ffffff2a; background: #10121acc; color: #e9dfc8; transition: background .2s, border-color .2s, color .2s; }
    #folio .btn:hover { border-color: #ff1e14; color: #ffbeb4; box-shadow: 0 0 10px #ff1e1466; }
    #folio .btn.on { background: #ff1e14; color: #ffffff; border-color: #ffbeb4; box-shadow: 0 0 14px #ff1e14aa; }
    #folio .btn svg { width: 16px; height: 16px; }
    #folio .tabs { display: flex; gap: 8px; margin-right: 10px; }
    #folio .crumb { position: absolute; left: 28px; top: 84px; font-size: 12px; letter-spacing: .28em; opacity: .75; }
    #folio .crumb { display: none !important; }
    #folio .prog { position: absolute; right: 28px; top: 76px; display: flex; align-items: center; gap: 12px; font-size: 12px; letter-spacing: .2em; }
    #folio .track { width: 90px; height: 6px; border: 1px solid #d4281c88; }
    #folio .track i { display: block; height: 100%; background: #d4281c; transition: width .5s; }
    #folio .stage { position: absolute; inset: 120px 6vw 90px; display: grid; grid-template-columns: 1fr 1fr; gap: 4vw; align-items: center; transition: opacity .4s, transform .4s, filter .4s; }
    #folio .stage.gone { opacity: 0; transform: translateY(-30px); filter: blur(8px); }
    #folio .stage.gone * { pointer-events: none; }
    #folio .stage.frozen, #folio .stage.frozen * { animation: none !important; pointer-events: none !important; }
    #folio .stage.frozen .fig { opacity: 1; transform: rotate(var(--r)); }
    #folio .th { letter-spacing: 0; }
    #folio .kicker { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: .24em; color: #ff3a2e; text-shadow: 0 0 8px #ff1e14, 0 0 16px #ff1e1488; text-transform: uppercase; }
    #folio .kicker::before { content: ''; width: 22px; height: 2px; background: #ff1e14; box-shadow: 0 0 8px #ff1e14; }
    #folio h1 { margin: 14px 0 18px; font-size: clamp(40px, 6vw, 84px); line-height: .95; letter-spacing: .03em; white-space: pre-line; color: #fbeeea; text-shadow: 0 4px 30px #000c; }
    #folio h1 .last { color: #d4281c; }
    #folio .lead { font-size: 20px; font-weight: 600; margin: 0 0 8px; text-shadow: 0 2px 10px #000; }
    #folio .body { font-size: 17px; line-height: 1.6; opacity: .85; max-width: 460px; margin: 0; text-shadow: 0 2px 10px #000; }
    #folio .card { justify-self: end; width: min(480px, 100%); background: #0d0f16e6; border: 1px solid #d4281c66; box-shadow: 10px 10px 0 #00000080, 0 0 40px #d4281c22; }
    #folio .card .head { display: flex; justify-content: space-between; padding: 12px 16px; font-size: 13px; letter-spacing: .1em; border-bottom: 1px solid #d4281c44; }
    #folio .card .head span:last-child { opacity: .6; }
    #folio .card .pic { aspect-ratio: 16 / 10; display: grid; place-items: center; background: radial-gradient(circle at 50% 40%, #2a2a3a, #0a0b10); color: #ffffff55; font-size: 14px; letter-spacing: .1em; }
    #folio .card .pic:has(img) { aspect-ratio: auto; }
    #folio .card .pic img { display: block; width: 100%; height: auto; max-height: 56vh; object-fit: contain; }
    #folio .card:has(.sk) { width: min(572px, 100%); }
    #folio .card:has(.sk) .pic { aspect-ratio: auto; display: block; }
    #folio .stage:has(.sk) { overflow-y: auto; scrollbar-width: none; align-items: safe center; }
    #folio .card:has(.sk) .pic img { width: auto; max-width: 85%; max-height: max(180px, calc(100vh - 547px)); margin: 0 auto; }
    #folio .card .foot { padding: 14px 16px; border-top: 1px solid #d4281c44; }
    #folio .card .go { display: inline-block; padding: 11px 20px; background: #d4281c; color: #ffffff; font-weight: 600; text-decoration: none; }
    #folio .card .go:hover { background: #ff4a3a; }
    #folio .walk { user-select: none; position: absolute; left: 50%; bottom: 26px; transform: translateX(-50%); display: flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: .3em; opacity: .7; }
    #folio .walk i { display: none; width: 14px; height: 22px; border: 1px solid #efe6d2; border-radius: 8px; position: relative; }
    #folio .walk i::after { content: ''; position: absolute; left: 5px; top: 4px; width: 2px; height: 5px; background: #efe6d2; animation: wheel 1.4s infinite; }
    @keyframes wheel { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(7px); opacity: 0; } }
    #folio .quick { position: absolute; inset: 0; display: grid; place-items: center; background: #05060acc; backdrop-filter: blur(6px); }
    #folio .quick[hidden] { display: none; }
    #folio .card .go.ghost { margin-left: 10px; border: 1px solid #d4281c; background: transparent; color: #ffd2c8; font: inherit; font-weight: 600; cursor: pointer; }
    #folio .card .go.ghost:hover { background: #d4281c33; }
    #folio .skills { position: absolute; inset: 0; display: grid; place-items: center; background: #05060acc; backdrop-filter: blur(6px); pointer-events: auto; z-index: 5; }
    #folio .skills[hidden] { display: none; }
    #folio .skills .box { position: relative; width: min(720px, 92vw); max-height: 84vh; overflow: auto; background: #0d0f16; border: 1px solid #d4281c66; padding: 28px 32px; }
    #folio .skills h2 { margin: 0 0 8px; font-size: 34px; letter-spacing: .04em; }
    #folio .skills .last { color: #d4281c; }
    #folio .card .sk .grid, #folio .skills .grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 32px; }
    #folio .card .sk .grid div, #folio .skills .grid div { border-top: 1px solid #d4281c55; padding: 16px 0 12px; }
    #folio .card .sk b, #folio .skills b { display: block; font-size: 17px; margin-bottom: 6px; }
    #folio .card .sk p, #folio .skills p { margin: 0; font-family: Consolas, 'Cascadia Mono', monospace; font-size: 13px; line-height: 1.6; color: #e8d8d4cc; }
    #folio .skills .x { all: unset; cursor: pointer; position: absolute; top: 14px; right: 14px; width: 32px; height: 32px; display: grid; place-items: center; }
    #folio .skills .x svg { width: 18px; height: 18px; fill: none; stroke: #ffd2c8; stroke-width: 1.5; }
    @media (max-width: 640px) { #folio .skills .grid { grid-template-columns: 1fr; } }
    #folio .quick .list { width: min(640px, 92vw); max-height: 80vh; overflow: auto; background: #0d0f16; border: 1px solid #d4281c66; padding: 18px; }
    #folio .quick button { all: unset; pointer-events: auto; cursor: pointer; display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; width: 100%; box-sizing: border-box; padding: 12px; border-bottom: 1px solid #ffffff12; }
    #folio .quick button:hover, #folio .quick button.on { background: #d4281c22; }
    #folio .quick em { font-style: normal; color: #d4281c; }
    #folio .quick small { opacity: .5; letter-spacing: .15em; }
    #folio .badge { display: inline-block; margin-left: 6px; padding: 2px 10px; font-size: 13px; font-weight: 600; white-space: nowrap; vertical-align: 1px; letter-spacing: .08em; color: #ffd2c8; border: 1px solid #d4281c; background: #d4281c22; }
    #folio .card .sk { padding: 0 18px 6px; }
    #folio .card .sk .grid { column-gap: 22px; }
    #folio .card .sk .grid div { padding: 9px 0 7px; }
    #folio .card .sk b { font-size: 14px; margin-bottom: 4px; }
    #folio .card .sk p { font-size: 12px; line-height: 1.5; }
    #folio .card .head { align-items: center; }
    #folio .card:has(.sk) { font-family: 'Cascadia Code', Consolas, 'JetBrains Mono', monospace; border-radius: 6px; overflow: hidden; }
    #folio .card:has(.sk) .head { font-size: 12px; letter-spacing: 0; color: #ffbeb4; background: #08090d; padding: 8px 16px; }
    #folio .card .dots { display: inline-flex; gap: 6px; margin-right: 12px; vertical-align: -1px; }
    #folio .card .dots u { width: 10px; height: 10px; border-radius: 50%; background: #ff1e14; }
    #folio .card .dots u:nth-child(2) { background: #ff1e1488; } #folio .card .dots u:nth-child(3) { background: #ff1e1444; }
    #folio .card .cur { font-weight: 400; color: #fff; }
    #folio .card .cur::after { content: '▋'; margin-left: 3px; color: #ff1e14; animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    #folio .card .sk b { font-family: inherit; font-size: 13px; color: #fff; }
    #folio .card .sk b i { font-style: normal; color: #ff3a2e; }
    #folio .card .sk p { color: #ffffff66; }
    #folio .card .sk p { display: flex; flex-wrap: wrap; gap: 6px 5px; }
    #folio .card .sk p s { text-decoration: none; color: #ffbeb4; padding: 1px 7px; border: 1px solid #ff1e1455; background: #ff1e1414; border-radius: 3px; font-size: 11px; line-height: 1.4; }
    #folio .card .mini { padding: 4px 12px; font-size: 12px; font-weight: 600; letter-spacing: .08em; color: #fff; background: #d4281c; text-decoration: none; }
    #folio .card .mini:hover { background: #ff4a3a; }
    #folio .growth { justify-self: end; width: min(460px, 100%); background: #0d0f16e6; border: 1px solid #d4281c66; box-shadow: 10px 10px 0 #00000080, 0 0 40px #d4281c22; }
    #folio .growth .gh { display: flex; justify-content: space-between; padding: 12px 16px; font-size: 13px; letter-spacing: .1em; border-bottom: 1px solid #d4281c44; }
    #folio .growth .gh span:last-child { color: #ffd2c8; }
    #folio .growth svg { display: block; width: 100%; padding: 10px 6px 6px; box-sizing: border-box; }
    #folio .growth .lvl polygon { fill: #ffffff08; stroke: #ff1e1433; stroke-width: 1; }
    #folio .growth .lvl text { fill: #ffffff44; font-size: 12px; text-anchor: middle; }
    #folio .growth .lvl.on polygon { fill: #ff1e14cc; stroke: #ffbeb4; filter: drop-shadow(0 0 6px #ff1e14); }
    #folio .growth .lvl.on text { fill: #fff; font-weight: 600; }
    #folio .growth .lvl { animation: lvlIn .5s var(--i) ease-out both; }
    #folio .growth .big { fill: #ff3a2e; font-size: 34px; font-weight: 700; text-anchor: middle; filter: drop-shadow(0 0 6px #ff1e14); }
    #folio .growth .unit { fill: #ffbeb4; font-size: 10px; letter-spacing: .3em; text-anchor: middle; }
    @keyframes lvlIn { from { opacity: 0; transform: translateY(14px); } }
    #folio .num { display: inline-block; padding: 0 7px; margin: 0 2px; border: 1px solid #d4281c; background: #d4281c22; color: #ffe0da; font-weight: 600; line-height: 1.5; }
    #folio .tags .badge { display: inline-flex; align-items: center; gap: 8px; }
    #folio .tags .yr { font-style: normal; display: inline-grid; place-items: center; min-width: 24px; height: 24px; padding: 0 4px; box-sizing: border-box; border-radius: 12px; background: #ff1e14; color: #fff; font-size: 10px; font-weight: 700; letter-spacing: 0; box-shadow: 0 0 8px #ff1e14aa; margin-right: -6px; }
    #folio .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
    #folio .tags .badge { margin: 0; padding: 6px 12px; font-size: 13px; text-align: center; }
    #folio .lead.box { display: inline-block; padding: 4px 14px; border: 1px solid #d4281c; background: #d4281c22; }
    #folio .reach { justify-self: end; width: min(360px, 100%); background: #0d0f16e6; border: 1px solid #d4281c66; box-shadow: 8px 8px 0 #00000080, 0 0 30px #d4281c22; padding: 16px 18px; }
    #folio .reach .who { font-size: 12px; letter-spacing: .12em; color: #ffd2c8; padding-bottom: 10px; border-bottom: 1px solid #ffffff14; margin-bottom: 6px; }
    #folio .reach a { pointer-events: auto; display: grid; grid-template-columns: 34px 1fr auto; align-items: center; gap: 10px; padding: 9px 4px; color: #fbeeea; text-decoration: none; border-bottom: 1px solid #ffffff0d; transition: background .2s; }
    #folio .reach a:last-child { border-bottom: 0; }
    #folio .reach a:hover { background: #d4281c22; }
    #folio .reach svg { width: 30px; height: 30px; padding: 6px; box-sizing: border-box; border: 1px solid #ffffff33; border-radius: 50%; background: #ffffff10; fill: none; stroke: #fff; stroke-width: 1.5; stroke-linejoin: round; }
    #folio .reach b { font-weight: 600; font-size: 14px; }
    #folio .reach span { font-size: 12px; opacity: .6; }
    #folio .gal { justify-self: end; position: relative; width: min(500px, 100%); height: min(62vh, 520px); }
    #folio .gal .fig { display: block; text-decoration: none; pointer-events: auto; position: absolute; margin: 0; width: 52%; background: #0d0f16; border: 1px solid #d4281c88; box-shadow: 10px 10px 0 #00000080, 0 0 30px #d4281c33; padding: 6px; opacity: 0; transform: translateY(30px) scale(.85) rotate(var(--r)); animation: pop .55s cubic-bezier(.2, 1.4, .4, 1) forwards; animation-delay: var(--d); }
    #folio .gal img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 72%; }
    #folio .gal figcaption { font-size: 11px; letter-spacing: .1em; padding: 6px 2px 0; color: #ffd2c8; }
    #folio .gal.wide .fig { width: 66%; }
    #folio .gal .ph { aspect-ratio: 16 / 10; background: radial-gradient(circle at 50% 40%, #2a1418, #0a0b10); }
    #folio .gal.wide .fig { width: 62%; }
    #folio .gal.wide img { width: 100%; aspect-ratio: 16 / 9; height: auto; object-fit: cover; object-position: 0 0; }
    #folio .gal.wide figcaption { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #folio .gal .fig:hover { z-index: 5; }
    @keyframes pop { to { opacity: 1; transform: translateY(0) scale(1) rotate(var(--r)); } }
    @media (max-width: 860px) { #folio .tabs { display: none; } #folio .stage { grid-template-columns: 1fr; inset: 110px 6vw 80px; } #folio .card { justify-self: start; } #folio h1 { font-size: 44px; } }
    @media (max-width: 640px) {
      #folio .walk { display: none; }
      #folio .stage { inset: 112px 0 0; padding: 0 5vw 40px; scrollbar-width: none; overflow-y: auto; overflow-x: hidden; align-items: start; grid-template-columns: minmax(0, 1fr); gap: 20px; pointer-events: auto; -webkit-overflow-scrolling: touch; }
      #folio .stage > * { min-width: 0; }
      #folio h1 { font-size: clamp(26px, 8.6vw, 38px) !important; white-space: normal; line-height: 1.05; }
      #folio .card, #folio .card:has(.sk) { width: 100%; }
      #folio .card:has(.sk) .pic img { width: 100%; max-width: 100%; max-height: none; }
      #folio .card .sk { padding: 4px 14px 12px; }
      #folio .card .sk .grid { column-gap: 14px; }
      #folio .card .sk p { font-size: 11px; overflow-wrap: anywhere; }
      #folio .tags { gap: 6px 10px; }
      #folio .tags { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      #folio .tags .badge { font-size: 12px; padding: 6px 8px; gap: 6px; letter-spacing: 0; text-align: center; white-space: nowrap; line-height: 1.2; display: flex; align-items: center; justify-content: center; }
    }
  </style>
  <div class="bar">
    <div class="brand"><div class="mark"><i>G</i></div><div><b class="serif">${esc(SITE.name)}</b><small>${esc(SITE.sub)}</small></div></div>
    <div class="tabs">${CHAPTERS.map((c) => `<button class="btn" data-ch="${c.key}">${c.label}</button>`).join('')}</div>
    <button class="btn" data-go="-1" aria-label="Previous stop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button class="btn" data-go="1" aria-label="Next stop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M9 5l7 7-7 7"/></svg></button>
  </div>
  <div class="crumb serif"></div>
  <div class="prog"><span class="n"></span><span class="track"><i></i></span></div>
  <div class="stage"><div class="text"></div><div class="side"></div></div>
  <div class="walk">SCROLL OR ← → TO TURN THE PAGE</div>
  <div class="quick" hidden><div class="list"></div></div>
  <div class="skills" hidden><div class="box"><button class="x" aria-label="close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2 class="serif">SKILLS<span class="last">.</span></h2><div class="grid">${SKILLS.map(([h, t]) => `<div><b>${h}</b><p>${t}</p></div>`).join('')}</div></div></div>`;
  document.body.appendChild(root);
  const $ = (s) => root.querySelector(s);
  const stage = $('.stage'), quick = $('.quick'), skills = $('.skills');
  root.addEventListener('click', (e) => { if (e.target.closest('[data-skills]')) skills.hidden = false; else if (e.target.closest('.skills .x') || e.target === skills) skills.hidden = true; });
  const pad = (n) => String(n).padStart(2, '0');

  let at = 0, busy = false, idleAt = 0;
  const show = (i) => {
    const s = STOPS[i], ci = CHAPTERS.findIndex((c) => c.key === s.ch), lines = s.title.split('\n');
    $('.text').innerHTML = `<div class="kicker">${esc(s.kicker)}</div><h1 class="serif">${(lines.length > 1 ? lines.map((l, k) => (k === lines.length - 1 ? `<span class="last">${esc(l)}</span>` : esc(l))).join('\n') : esc(s.title).replace(/(\S+)$/, '<span class="last">$1</span>'))}</h1>${s.lead ? `<p class="lead${s.boxLead ? ' box' : ''}">${num(s.lead)}</p>` : ''}<p class="body">${num(s.body)}${s.badge ? ` <span class="badge">${esc(s.badge)}</span>` : ''}</p>${s.tags ? `<div class="tags">${s.tags.map((t) => { const [n, y] = t.split(' · '); return `<span class="badge">${esc(n)}${y ? `<i class="yr">${esc(y.replace(' ', ''))}+</i>` : ''}</span>`; }).join('')}</div>` : ''}`;
    const WSPOT = [['0%', '2%', '-3deg'], ['38%', '24%', '2.5deg'], ['14%', '48%', '-1deg']], c = s.card, G = s.gallery, SPOT = [['0%', '0%', '-6deg'], ['42%', '8%', '5deg'], ['14%', '38%', '-2deg']];
    const L = s.links, ICON = { ln: '<path d="M12 5c-4.4 0-8 2.8-8 6.3 0 3.1 2.8 5.7 6.6 6.2.6.1.5.6.4 1.4 0 .4.4.6.8.3 2.6-1.5 8.2-4.6 8.2-7.9C20 7.8 16.4 5 12 5Z"/>', fb: '<path d="M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2l.5-3H14V8.5c0-.3.2-.5.5-.5Z"/>', tt: '<path d="M14 4c.4 2.2 1.8 3.6 4 4v3c-1.5 0-2.8-.5-4-1.3V15a5 5 0 1 1-5-5v3a2 2 0 1 0 2 2V4h3Z"/>', ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6"/>' };
    $('.side').innerHTML = s.since ? growth(s.since) : L ? `<div class="reach"><div class="who">G-Duck NP · ช่องทางติดต่อ</div>${L.map(([k, name, handle, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${ICON[k]}</svg><b>${esc(name)}</b><span>${esc(handle)}</span></a>`).join('')}</div>` : G ? `<div class="gal${s.wide ? ' wide' : ''}">${G.map((g, k) => `<${g.url ? `a href="${esc(g.url)}" target="_blank" rel="noopener"` : 'figure'} class="fig" style="left:${(s.wide ? WSPOT : SPOT)[k % 3][0]};top:${(s.wide ? WSPOT : SPOT)[k % 3][1]};--r:${(s.wide ? WSPOT : SPOT)[k % 3][2]};z-index:${k + 1};--d:${0.15 + k * 0.22}s">${g.img ? `<img src="${esc(g.img)}" alt="">` : '<div class="ph"></div>'}<figcaption>${esc(g.cap)}</figcaption></${g.url ? 'a' : 'figure'}>`).join('')}</div>` : c ? `<div class="card"><div class="head"><span>${c.skills ? '<em class="dots"><u></u><u></u><u></u></em>g-duck@np:~$ <b class="cur">cat skills.ts</b>' : esc(c.head)}</span>${c.skills ? `<a class="mini" href="${LINE_URL}" target="_blank" rel="noopener">Contact</a>` : `<span>${esc(c.tag ?? '')}</span>`}</div><div class="pic">${c.img ? `<img src="${esc(c.img)}" alt="">` : esc(c.note)}</div>${c.skills ? `<div class="foot sk"><div class="grid">${SKILLS.map(([h, t]) => `<div><b><i>//</i> ${h}</b><p>${t.split(' · ').map((x) => `<s>${x}</s>`).join('')}</p></div>`).join('')}</div></div>` : c.btn && c.link && c.link !== '#' ? `<div class="foot"><a class="go" href="${esc(c.link ?? '#')}" target="_blank" rel="noopener">${esc(c.btn)}</a>${c.skills ? '<button class="go ghost" data-skills>Skills</button>' : ''}</div>` : ''}</div>` : '';
    $('.crumb').textContent = `◆ ${pad(ci + 1)} / ${CHAPTERS[ci].place}`;
    $('.n').textContent = `${pad(i + 1)}/${pad(STOPS.length)}`;
    $('.track i').style.width = `${((i + 1) / STOPS.length) * 100}%`;
    root.querySelectorAll('[data-ch]').forEach((b) => b.classList.toggle('on', b.dataset.ch === s.ch));
    const tw = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT), hits = [];
    while (tw.nextNode()) if (/[\u0E00-\u0E7F]/.test(tw.currentNode.data) && !tw.currentNode.parentElement.closest('.th') && getComputedStyle(tw.currentNode.parentElement).letterSpacing !== 'normal') hits.push(tw.currentNode);
    for (const t of hits) { const w = document.createElement('span'); w.innerHTML = esc(t.data).replace(/[\u0E00-\u0E7F]+(?:[\s\u0E00-\u0E7F]*[\u0E00-\u0E7F])?/g, '<span class="th">$&</span>'); t.replaceWith(...w.childNodes); }
    stage.classList.remove('gone');
  };

  // The cut is played frame by frame (the world slows while it is drawn, so timers would miss frames):
  // press, let go (the point comes out), press and sweep, let go (it strikes).
  let base = null, plan = [], done = null, want = null;
  const VIEWS = {
    about: [[0, 36, Math.PI, 0.08], [-2, 22, Math.PI / 2, 0.05]],
    projects: [[41, 20, Math.PI / 2, 0.1], [44, 14, 1.2, 0.1], [43, 34, 2.16, 0.08], [41, 27, 1.9, 0.12]],
    experience: [[0, 41, 0, 0.08], [7.5, 44, -0.45, 0.1], [-7.5, 44, 0.45, 0.1], [0, 73, Math.PI, 0.2]],
    contact: [[-37, 20, -Math.PI / 2, 0.02], [-38, 36, -2.33, 0.03]],
  };
  const viewOf = (i) => { const ch = STOPS[i].ch, k = STOPS.slice(0, i).filter((s) => s.ch === ch).length; return VIEWS[ch][k % VIEWS[ch].length]; };
  let pitch = 0.08;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // every turn of the page is one stroke right across the screen, along one of these lines (from -> to, in screen halves; steer clamps at the edges)
  const STROKES = [[-1, 0, 1, 0], [1, 0, -1, 0], [0, 1, 0, -1], [-1, 1, 1, -1], [1, 1, -1, -1], [-1, -1, 1, 1], [1, -0.4, -1, 0.4], [-0.5, 1, 0.5, -1]];
  let last = -1;
  const slash = (ch) => new Promise((r) => {
    const pool = ch === 'experience' ? [3, 4, 0, 1, 6] : [0, 1, 3, 4, 5, 6];
    let k; do k = pool[Math.floor(Math.random() * pool.length)]; while (k === last && pool.length > 1); last = k;
    const [sx, sy, ex, ey] = STROKES[k];
    // (before the world is up, the same cues a real stroke gives, at the same times, so it sounds just as it will once it is)
    if (!spells.live) { const c = (w, o) => spells.cue?.(w, o); c('cleave', { what: 'draw' }); setTimeout(() => c('cleave', { what: 'release', span: 1.5 }).then(() => setTimeout(() => { c('cleave', { what: 'hit', welds: 6, pieces: 272, trees: 1, ground: 118 }); setTimeout(() => { for (const [x, z] of [[-9.8, 15.4], [12.7, 20.7], [-12.5, 12], [9, 9.5], [15, 18.5], [-31, 23]]) c('treeShake', { x, z }); }, 260); r(k); }, 327)), 85); return; }
    spells.ready?.();
    plan = [...Array(3).fill({ down: true }), ...Array(3).fill({ down: false }), ...Array(3).fill({ down: false, sw: { x: sx * 0.6, y: sy * 0.6 } }),
      ...Array(2).fill({ down: true }), ...Array(10).fill({ down: true, sw: { x: (ex - sx) * 0.15, y: (ey - sy) * 0.125 } }), { down: false }];
    done = () => r(k);
  });
  const step = (inp) => {
    const f = plan.shift();
    if (f.down) spells.press(); else spells.release();
    if (f.sw) { inp.look.x = f.sw.x; inp.look.y = f.sw.y; }
    if (!plan.length) { done?.(); done = null; }
  };

  // the panel is cut along the stroke: two halves of it slide apart either side of the line and fade
  const cutStage = ([sx, sy, ex, ey]) => {
    const W = innerWidth, H = innerHeight, r = stage.getBoundingClientRect();
    const p = [(sx + 1) / 2 * W - r.left, (1 - sy) / 2 * H - r.top], q = [(ex + 1) / 2 * W - r.left, (1 - ey) / 2 * H - r.top];
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], n = [-d[1], d[0]], F = 4000;
    const A = [p[0] - d[0] * F, p[1] - d[1] * F], B = [p[0] + d[0] * F, p[1] + d[1] * F];
    for (const side of [1, -1]) {
      const c = stage.cloneNode(true), off = (v) => [v[0] + n[0] * F * side, v[1] + n[1] * F * side];
      c.classList.add('frozen');
      c.style.clipPath = `polygon(${[A, B, off(B), off(A)].map((v) => `${v[0].toFixed(1)}px ${v[1].toFixed(1)}px`).join(',')})`;
      stage.after(c);
      requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = 'transform .8s cubic-bezier(.2,.7,.3,1), opacity .8s ease-in, filter .8s'; c.style.transform = `translate(${n[0] * 70 * side}px, ${n[1] * 70 * side + 30}px) rotate(${side * 2.5}deg)`; c.style.opacity = '0'; c.style.filter = 'blur(2px)'; }));
      setTimeout(() => c.remove(), 900);
    }
    stage.classList.add('gone'); stage.style.transition = 'none';
  };

  const goTo = async (to, full = false) => {
    if (busy || to === at || to < 0 || to >= STOPS.length) return;
    const from = STOPS[at].ch;
    busy = true; at = to;
    stage.style.pointerEvents = 'none';
    const k = await slash(from);
    await wait(120);
    cutStage(STROKES[k]);
    await wait(750);
    reset?.(); want = viewOf(at);
    await wait(250);
    stage.style.transition = ''; stage.style.pointerEvents = '';
    show(at);
    busy = false; idleAt = performance.now();
  };

  root.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => goTo(at + Number(b.dataset.go), true)));
  root.querySelectorAll('[data-ch]').forEach((b) => b.addEventListener('click', () => goTo(STOPS.findIndex((s) => s.ch === b.dataset.ch))));
  quick.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); quick.hidden = true; if (b) goTo(Number(b.dataset.i)); });

  // The mouse only points and presses; as it moves it leaves a blade's trail of red light, with a few sparks.
  {
    const cv = document.createElement('canvas'), g = cv.getContext('2d'), pts = [], sparks = [];
    cv.style.cssText = 'position:fixed;inset:0;z-index:1001;pointer-events:none';
    document.body.appendChild(cv);
    const fit = () => { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); };
    fit(); addEventListener('resize', fit);
    addEventListener('mousemove', (e) => {
      const p = pts[pts.length - 1], t = performance.now();
      pts.push({ x: e.clientX, y: e.clientY, t });
      if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 14 && Math.random() < 0.5) sparks.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3 - 1, t });
    });
    const LIFE = 260;
    const draw = () => {
      const now = performance.now();
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      while (sparks.length && now - sparks[0].t > 500) sparks.shift();
      g.clearRect(0, 0, innerWidth, innerHeight);
      g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], k = 1 - (now - b.t) / LIFE, w = 1 + 9 * k * (i / pts.length);
        g.strokeStyle = `rgba(255,30,20,${0.35 * k})`; g.lineWidth = w * 2.6; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
        g.strokeStyle = `rgba(255,190,180,${0.9 * k})`; g.lineWidth = w * 0.6; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      }
      for (const s of sparks) { const k = 1 - (now - s.t) / 500; s.x += s.vx; s.y += s.vy; s.vy += 0.12; g.fillStyle = `rgba(255,${80 + 120 * k},${60 * k},${k})`; g.fillRect(s.x - 1, s.y - 1, 2.4, 2.4); }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  }
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape') quick.hidden = true;
    if (!quick.hidden) return;
    if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space'].includes(e.code)) e.preventDefault();
    if (e.code === 'ArrowRight') goTo(at + 1, true);
    if (e.code === 'ArrowLeft') goTo(at - 1, true);
    if (['ArrowDown', 'PageDown', 'Space'].includes(e.code)) goTo(at + 1, 'v');
    if (['ArrowUp', 'PageUp'].includes(e.code)) goTo(at - 1, 'v');
  });
  addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > 20 && performance.now() - idleAt > 600) goTo(at + Math.sign(e.deltaY), 'v'); }, { passive: true });
  let y0 = null, edge = 0;
  let x0 = null;
  addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; edge = (stage.scrollTop + stage.clientHeight >= stage.scrollHeight - 2 ? 1 : 0) - (stage.scrollTop <= 1 ? 1 : 0); }, { passive: true });
  addEventListener('touchend', (e) => { if (y0 !== null) { const t = e.changedTouches[0], dy = y0 - t.clientY, dx = x0 - t.clientX, h = Math.abs(dx) > Math.abs(dy), d = h ? dx : dy; if (!h && stage.scrollHeight > stage.clientHeight + 4 && Math.sign(d) !== edge) { y0 = x0 = null; return; } if (Math.abs(d) > 40) goTo(at + Math.sign(d)); } y0 = x0 = null; }, { passive: true });

  show(0);
  // fed each frame from main: the sweep of the cut, else the view is held on the scene
  return { get cutting() { return plan.length > 0; }, look(inp, walker) { if (want && walker) { walker.place(want[0], want[1], want[2]); pitch = walker.pitch = want[3]; base = want[2]; want = null; } else if (plan.length) step(inp); else if (!busy && walker) { base ??= walker.yaw; inp.look.x = (walker.yaw - base) * 0.05; inp.look.y = (pitch - walker.pitch) * 0.03; } } };
}

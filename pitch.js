const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.3" x 7.5"
pres.title = 'Make it a Movie';

const BG = '0a0a0a';
const WHITE = 'f5f5f0';
const GOLD = 'c9a84c';
const DIM = '555555';

function bg(slide) {
  slide.addShape(pres.ShapeType.rect, { x: 0, y: 0, w: 13.33, h: 7.5, fill: { color: BG }, line: { color: BG } });
}

function slideNum(slide, n) {
  slide.addText(`${n}`, { x: 12.5, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: GOLD, align: 'right', fontFace: 'Calibri' });
}

// ── Slide 1: Title ──────────────────────────────────────────────
const s1 = pres.addSlide();
bg(s1);
s1.addText('Make it a Movie.', {
  x: 1.5, y: 2.2, w: 10.3, h: 1.6,
  fontSize: 64, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
});
s1.addText('Every photo has a story.', {
  x: 1.5, y: 4.0, w: 10.3, h: 0.7,
  fontSize: 22, color: GOLD, fontFace: 'Georgia', align: 'center', italic: true
});
s1.addText('Built entirely with ara.so', {
  x: 1.5, y: 5.2, w: 10.3, h: 0.5,
  fontSize: 14, color: DIM, fontFace: 'Calibri', align: 'center', italic: true
});
slideNum(s1, 1);

// ── Slide 2: Problem ────────────────────────────────────────────
const s2 = pres.addSlide();
bg(s2);
s2.addText('1.8 trillion', {
  x: 0.8, y: 1.2, w: 11.7, h: 2.0,
  fontSize: 96, bold: true, color: GOLD, fontFace: 'Georgia', align: 'center'
});
s2.addText('photos taken every year.', {
  x: 0.8, y: 3.1, w: 11.7, h: 0.8,
  fontSize: 28, color: WHITE, fontFace: 'Georgia', align: 'center'
});
s2.addText('Every one is silent.', {
  x: 0.8, y: 4.2, w: 11.7, h: 0.7,
  fontSize: 22, color: DIM, fontFace: 'Georgia', align: 'center', italic: true
});
slideNum(s2, 2);

// ── Slide 3: Solution ───────────────────────────────────────────
const s3 = pres.addSlide();
bg(s3);
s3.addText('Upload a photo.\nGet a cinematic film.', {
  x: 0.8, y: 0.9, w: 11.7, h: 1.8,
  fontSize: 44, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
});
const benefits = [
  { icon: '◆', label: 'AI reads the scene — script written in seconds' },
  { icon: '◆', label: 'Narrated in its own voice — first-person, cinematic' },
  { icon: '◆', label: 'Mood-matched music — epic, melancholic, mysterious, hopeful' }
];
benefits.forEach((b, i) => {
  s3.addShape(pres.ShapeType.rect, {
    x: 1.2, y: 3.0 + i * 1.1, w: 10.9, h: 0.85,
    fill: { color: '1a1a1a' }, line: { color: '2a2a2a', width: 1 }
  });
  s3.addText([
    { text: b.icon + '  ', options: { color: GOLD, bold: true } },
    { text: b.label, options: { color: WHITE } }
  ], {
    x: 1.5, y: 3.05 + i * 1.1, w: 10.3, h: 0.75,
    fontSize: 16, fontFace: 'Calibri', valign: 'middle'
  });
});
slideNum(s3, 3);

// ── Slide 4: How it Works ───────────────────────────────────────
const s4 = pres.addSlide();
bg(s4);
s4.addText('How it Works', {
  x: 0.8, y: 0.5, w: 11.7, h: 0.9,
  fontSize: 36, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
});
const steps = [
  { n: '1', title: 'Upload\nPhoto', sub: 'Any image\nfrom your camera' },
  { n: '2', title: 'AI Reads\nthe Scene', sub: 'Groq vision\ngenerates the script' },
  { n: '3', title: 'Voice\nGenerated', sub: 'Cinematic narration\nin seconds' },
  { n: '4', title: 'Video\nDelivered', sub: '15-second film\nready to share' }
];
steps.forEach((s, i) => {
  const x = 0.6 + i * 3.1;
  // Connector arrow
  if (i < 3) {
    s4.addShape(pres.ShapeType.rect, { x: x + 2.4, y: 3.15, w: 0.7, h: 0.06, fill: { color: GOLD }, line: { color: GOLD } });
  }
  // Card
  s4.addShape(pres.ShapeType.rect, {
    x, y: 1.7, w: 2.5, h: 3.8,
    fill: { color: '141414' }, line: { color: '2a2a2a', width: 1 }
  });
  // Number
  s4.addText(s.n, {
    x, y: 1.85, w: 2.5, h: 0.8,
    fontSize: 40, bold: true, color: GOLD, fontFace: 'Georgia', align: 'center'
  });
  // Title
  s4.addText(s.title, {
    x, y: 2.75, w: 2.5, h: 1.1,
    fontSize: 18, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
  });
  // Sub
  s4.addText(s.sub, {
    x, y: 3.9, w: 2.5, h: 1.2,
    fontSize: 12, color: DIM, fontFace: 'Calibri', align: 'center'
  });
});
slideNum(s4, 4);

// ── Slide 5: Tech Stack ─────────────────────────────────────────
const s5 = pres.addSlide();
bg(s5);
s5.addText('Built with', {
  x: 0.8, y: 0.5, w: 11.7, h: 0.9,
  fontSize: 36, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
});
const tech = [
  { name: 'Groq', sub: 'Vision + Script\nAI scene analysis' },
  { name: 'macOS TTS', sub: 'Cinematic Voice\nZero latency, zero cost' },
  { name: 'FFmpeg', sub: 'Video Composer\nHD output in seconds' },
  { name: 'React + Vite', sub: 'Mobile App\nInstant, responsive UI' }
];
tech.forEach((t, i) => {
  const x = 0.65 + i * 3.05;
  s5.addShape(pres.ShapeType.rect, {
    x, y: 1.8, w: 2.7, h: 3.6,
    fill: { color: '111111' }, line: { color: GOLD, width: 1 }
  });
  s5.addText(t.name, {
    x, y: 2.4, w: 2.7, h: 0.8,
    fontSize: 20, bold: true, color: GOLD, fontFace: 'Georgia', align: 'center'
  });
  s5.addText(t.sub, {
    x, y: 3.35, w: 2.7, h: 1.5,
    fontSize: 14, color: WHITE, fontFace: 'Calibri', align: 'center'
  });
});
slideNum(s5, 5);

// ── Slide 6: Demo ───────────────────────────────────────────────
const s6 = pres.addSlide();
bg(s6);
s6.addText('Let\'s watch it live.', {
  x: 0.8, y: 2.6, w: 11.7, h: 2.0,
  fontSize: 72, bold: true, color: GOLD, fontFace: 'Georgia', align: 'center', italic: true
});
slideNum(s6, 6);

// ── Slide 7: Vision ─────────────────────────────────────────────
const s7 = pres.addSlide();
bg(s7);
s7.addText('Every memory deserves a movie.', {
  x: 0.8, y: 0.8, w: 11.7, h: 1.4,
  fontSize: 40, bold: true, color: WHITE, fontFace: 'Georgia', align: 'center'
});
const vision = [
  { title: 'Social Sharing', body: 'One tap to share your film to Instagram, TikTok, or WhatsApp' },
  { title: 'Multiple Voices & Styles', body: 'Dramatic, comedic, documentary — the same photo, infinite stories' },
  { title: 'One-tap from Camera Roll', body: 'Native app integration — your whole photo library becomes a studio' }
];
vision.forEach((v, i) => {
  const x = 0.65 + i * 4.05;
  s7.addShape(pres.ShapeType.rect, {
    x, y: 2.4, w: 3.7, h: 3.7,
    fill: { color: '111111' }, line: { color: '2a2a2a', width: 1 }
  });
  s7.addShape(pres.ShapeType.rect, { x: x + 1.55, y: 2.55, w: 0.6, h: 0.06, fill: { color: GOLD }, line: { color: GOLD } });
  s7.addText(v.title, {
    x, y: 2.75, w: 3.7, h: 0.8,
    fontSize: 18, bold: true, color: GOLD, fontFace: 'Georgia', align: 'center'
  });
  s7.addText(v.body, {
    x: x + 0.2, y: 3.65, w: 3.3, h: 2.0,
    fontSize: 14, color: WHITE, fontFace: 'Calibri', align: 'center'
  });
});
slideNum(s7, 7);

pres.writeFile({ fileName: '/Users/patt/make-it-a-movie/pitch.pptx' })
  .then(() => console.log('✓ pitch.pptx saved'))
  .catch(e => { console.error(e); process.exit(1); });

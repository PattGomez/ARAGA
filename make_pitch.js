const pptxgen = require("pptxgenjs");

const pres = new pptxgen();

// Widescreen 13.33" x 7.5"
pres.layout = "LAYOUT_WIDE";
pres.title = "Make it a Movie";
pres.author = "Make it a Movie";

// Design tokens
const BG = "0a0a0a";
const TEXT = "f5f5f0";
const GOLD = "c9a84c";
const W = 13.33;
const H = 7.5;

// Helper: add slide number bottom-right in gold
function addSlideNumber(slide, num) {
  slide.addText(String(num), {
    x: W - 0.6,
    y: H - 0.4,
    w: 0.4,
    h: 0.25,
    fontSize: 10,
    fontFace: "Calibri",
    color: GOLD,
    align: "right",
    margin: 0,
  });
}

// ─── Slide 1: Title ───────────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("Make it a Movie", {
    x: 1.5,
    y: 2.2,
    w: 10.33,
    h: 1.6,
    fontSize: 72,
    fontFace: "Georgia",
    color: TEXT,
    bold: true,
    align: "center",
    margin: 0,
  });

  slide.addText("Every photo has a story.", {
    x: 1.5,
    y: 4.1,
    w: 10.33,
    h: 0.7,
    fontSize: 26,
    fontFace: "Georgia",
    color: GOLD,
    italic: true,
    align: "center",
    margin: 0,
  });

  addSlideNumber(slide, 1);
}

// ─── Slide 2: Problem ─────────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("1.8 trillion", {
    x: 1.0,
    y: 1.0,
    w: 11.33,
    h: 1.8,
    fontSize: 96,
    fontFace: "Georgia",
    color: GOLD,
    bold: true,
    align: "center",
    margin: 0,
  });

  slide.addText("photos taken every year.", {
    x: 1.0,
    y: 2.9,
    w: 11.33,
    h: 0.7,
    fontSize: 28,
    fontFace: "Calibri",
    color: TEXT,
    align: "center",
    margin: 0,
  });

  slide.addText("Every one is silent.", {
    x: 1.0,
    y: 4.0,
    w: 11.33,
    h: 0.65,
    fontSize: 32,
    fontFace: "Georgia",
    color: TEXT,
    italic: true,
    align: "center",
    margin: 0,
  });

  slide.addText("We capture moments. We lose the feeling.", {
    x: 1.5,
    y: 4.9,
    w: 10.33,
    h: 0.5,
    fontSize: 18,
    fontFace: "Calibri",
    color: "888880",
    align: "center",
    margin: 0,
  });

  addSlideNumber(slide, 2);
}

// ─── Slide 3: Solution ────────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("Upload a photo. Get a cinematic film.", {
    x: 0.75,
    y: 0.9,
    w: 11.83,
    h: 1.0,
    fontSize: 38,
    fontFace: "Georgia",
    color: TEXT,
    bold: true,
    align: "center",
    margin: 0,
  });

  const benefits = [
    { icon: "◆", label: "AI reads the scene" },
    { icon: "◆", label: "Narrated in its own voice" },
    { icon: "◆", label: "Mood-matched music" },
  ];

  benefits.forEach((b, i) => {
    const y = 2.5 + i * 1.2;

    slide.addText(b.icon, {
      x: 3.0,
      y: y,
      w: 0.5,
      h: 0.6,
      fontSize: 14,
      fontFace: "Calibri",
      color: GOLD,
      align: "center",
      margin: 0,
    });

    slide.addText(b.label, {
      x: 3.6,
      y: y,
      w: 7.0,
      h: 0.6,
      fontSize: 26,
      fontFace: "Calibri",
      color: TEXT,
      align: "left",
      margin: 0,
    });
  });

  addSlideNumber(slide, 3);
}

// ─── Slide 4: How it Works ────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("How it Works", {
    x: 0.75,
    y: 0.7,
    w: 11.83,
    h: 0.8,
    fontSize: 36,
    fontFace: "Georgia",
    color: TEXT,
    bold: true,
    align: "center",
    margin: 0,
  });

  const steps = [
    { num: "1", label: "Upload\nPhoto" },
    { num: "2", label: "AI Reads\nScene" },
    { num: "3", label: "Voice\nGenerated" },
    { num: "4", label: "Video\nDelivered" },
  ];

  const cardW = 2.4;
  const cardH = 2.8;
  const startX = 0.9;
  const cardY = 2.0;
  const gap = 0.5;

  steps.forEach((step, i) => {
    const x = startX + i * (cardW + gap);

    // Card background
    slide.addShape(pres.ShapeType.rect, {
      x: x,
      y: cardY,
      w: cardW,
      h: cardH,
      fill: { color: "1a1a1a" },
      line: { color: GOLD, width: 1 },
    });

    // Step number
    slide.addText(step.num, {
      x: x,
      y: cardY + 0.3,
      w: cardW,
      h: 0.9,
      fontSize: 52,
      fontFace: "Georgia",
      color: GOLD,
      bold: true,
      align: "center",
      margin: 0,
    });

    // Step label
    slide.addText(step.label, {
      x: x + 0.1,
      y: cardY + 1.4,
      w: cardW - 0.2,
      h: 1.1,
      fontSize: 20,
      fontFace: "Calibri",
      color: TEXT,
      align: "center",
      margin: 0,
    });

    // Arrow between steps
    if (i < steps.length - 1) {
      const arrowX = x + cardW + 0.05;
      slide.addText("→", {
        x: arrowX,
        y: cardY + cardH / 2 - 0.3,
        w: gap,
        h: 0.6,
        fontSize: 24,
        fontFace: "Calibri",
        color: GOLD,
        align: "center",
        margin: 0,
      });
    }
  });

  addSlideNumber(slide, 4);
}

// ─── Slide 5: Tech Stack ──────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("Tech Stack", {
    x: 0.75,
    y: 0.7,
    w: 11.83,
    h: 0.8,
    fontSize: 36,
    fontFace: "Georgia",
    color: TEXT,
    bold: true,
    align: "center",
    margin: 0,
  });

  const cards = [
    { title: "Groq", sub: "Vision + Script" },
    { title: "macOS TTS", sub: "Cinematic Voice" },
    { title: "FFmpeg", sub: "Video Composer" },
    { title: "React + Vite", sub: "Mobile App" },
  ];

  const cW = 2.7;
  const cH = 2.5;
  const cY = 2.3;
  const cStartX = 0.65;
  const cGap = 0.45;

  cards.forEach((card, i) => {
    const x = cStartX + i * (cW + cGap);

    slide.addShape(pres.ShapeType.rect, {
      x: x,
      y: cY,
      w: cW,
      h: cH,
      fill: { color: "141414" },
      line: { color: "2a2a2a", width: 1 },
    });

    // Gold accent top bar (thin, inside card)
    slide.addShape(pres.ShapeType.rect, {
      x: x,
      y: cY,
      w: cW,
      h: 0.06,
      fill: { color: GOLD },
      line: { color: GOLD, width: 0 },
    });

    slide.addText(card.title, {
      x: x + 0.15,
      y: cY + 0.5,
      w: cW - 0.3,
      h: 0.8,
      fontSize: 26,
      fontFace: "Georgia",
      color: GOLD,
      bold: true,
      align: "center",
      margin: 0,
    });

    slide.addText(card.sub, {
      x: x + 0.15,
      y: cY + 1.45,
      w: cW - 0.3,
      h: 0.6,
      fontSize: 18,
      fontFace: "Calibri",
      color: TEXT,
      align: "center",
      margin: 0,
    });
  });

  addSlideNumber(slide, 5);
}

// ─── Slide 6: Demo ────────────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("Let's watch it live.", {
    x: 0.75,
    y: 2.5,
    w: 11.83,
    h: 2.0,
    fontSize: 72,
    fontFace: "Georgia",
    color: GOLD,
    bold: true,
    align: "center",
    valign: "middle",
    margin: 0,
  });

  addSlideNumber(slide, 6);
}

// ─── Slide 7: Vision ──────────────────────────────────────────────────────────
{
  const slide = pres.addSlide();
  slide.background = { color: BG };

  slide.addText("Every memory deserves a movie.", {
    x: 0.75,
    y: 0.9,
    w: 11.83,
    h: 1.0,
    fontSize: 38,
    fontFace: "Georgia",
    color: TEXT,
    bold: true,
    align: "center",
    margin: 0,
  });

  const visionPoints = [
    { title: "Social Sharing", desc: "Share cinematic memories instantly" },
    { title: "Multiple Voices & Styles", desc: "Customize tone, narrator, and mood" },
    { title: "One-Tap from Camera Roll", desc: "Frictionless — no effort required" },
  ];

  visionPoints.forEach((pt, i) => {
    const y = 2.4 + i * 1.35;

    // Small gold dot
    slide.addShape(pres.ShapeType.ellipse, {
      x: 2.5,
      y: y + 0.18,
      w: 0.2,
      h: 0.2,
      fill: { color: GOLD },
      line: { color: GOLD, width: 0 },
    });

    slide.addText(pt.title, {
      x: 2.85,
      y: y,
      w: 5.0,
      h: 0.55,
      fontSize: 24,
      fontFace: "Georgia",
      color: GOLD,
      bold: true,
      align: "left",
      margin: 0,
    });

    slide.addText(pt.desc, {
      x: 2.85,
      y: y + 0.55,
      w: 8.0,
      h: 0.5,
      fontSize: 17,
      fontFace: "Calibri",
      color: TEXT,
      align: "left",
      margin: 0,
    });
  });

  addSlideNumber(slide, 7);
}

// ─── Save ─────────────────────────────────────────────────────────────────────
pres.writeFile({ fileName: "/Users/patt/make-it-a-movie/pitch.pptx" }).then(() => {
  console.log("Saved: /Users/patt/make-it-a-movie/pitch.pptx");
});

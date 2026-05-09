import { Router } from 'express';
import { unlink } from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';
import { analyzeImage } from '../services/claude.js';
import { generateVoiceover } from '../services/elevenlabs.js';
import { getMusicTrack } from '../services/music.js';
import { composeVideo, saveImageToDisk } from '../services/ffmpeg.js';

const router = Router();
const CLEANUP_DELAY_MS = 10 * 60 * 1000;

function scheduleCleanup(...paths) {
  setTimeout(async () => {
    for (const p of paths) {
      try { await unlink(p); } catch {}
    }
  }, CLEANUP_DELAY_MS);
}

router.post('/', async (req, res, next) => {
  const id = uuidv4();
  const imagePath  = `/tmp/${id}-image.jpg`;
  const voicePath  = `/tmp/${id}-voice.mp3`;
  const outputPath = `/tmp/${id}.mp4`;

  try {
    const { image } = req.body;
    if (!image) return res.status(400).json({ error: 'image is required' });

    const { script, mood } = await analyzeImage(image);
    await generateVoiceover(script, voicePath);
    const musicPath = getMusicTrack(mood);
    await saveImageToDisk(image, imagePath);
    await composeVideo({ imagePath, voicePath, musicPath, outputPath });

    scheduleCleanup(imagePath, voicePath, outputPath);
    res.json({ script, mood, videoUrl: `/output/${id}.mp4` });
  } catch (err) {
    scheduleCleanup(imagePath, voicePath, outputPath);
    next(err);
  }
});

export default router;

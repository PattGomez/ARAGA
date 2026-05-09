import { fal } from '@fal-ai/client';
import { createWriteStream } from 'fs';
import { pipeline } from 'stream/promises';

fal.config({ credentials: () => process.env.FAL_API_KEY });

const MOOD_PROMPTS = {
  epic:        'Dramatic slow cinematic camera orbit, epic golden light, powerful sweeping motion',
  melancholic: 'Slow gentle drift, soft melancholic haze, subtle mournful motion',
  mysterious:  'Slow eerie orbit, mysterious shadows, fog drifting through the scene',
  hopeful:     'Gentle upward camera rise, warm golden light blooming, hopeful atmosphere'
};

async function uploadImage(base64Image, mimeType) {
  const buffer = Buffer.from(base64Image, 'base64');
  const formData = new FormData();
  formData.append('file', new Blob([buffer], { type: mimeType }), 'photo.jpg');
  const res = await fetch('https://tmpfiles.org/api/v1/upload', { method: 'POST', body: formData });
  const json = await res.json();
  const url = json.data?.url?.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
  if (!url) throw new Error('Image upload failed');
  return url;
}

export async function generateHiggsfieldVideo(base64Image, mimeType, mood, outputPath) {
  const imageUrl = await uploadImage(base64Image, mimeType);

  const result = await fal.subscribe('fal-ai/kling-video/v1.6/standard/image-to-video', {
    input: {
      image_url: imageUrl,
      prompt: MOOD_PROMPTS[mood] ?? MOOD_PROMPTS.hopeful,
      duration: '5',
      aspect_ratio: '9:16'
    },
    pollInterval: 4000,
    timeout: 180_000
  });

  const videoUrl = result.data?.video?.url;
  if (!videoUrl) throw new Error(`No video URL: ${JSON.stringify(result)}`);

  const res = await fetch(videoUrl);
  await pipeline(res.body, createWriteStream(outputPath));
  return outputPath;
}

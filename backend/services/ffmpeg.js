import ffmpeg from 'fluent-ffmpeg';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function composeVideo({ imagePath, voicePath, musicPath, outputPath }) {
  return new Promise((resolve, reject) => {
    const cmd = ffmpeg();

    cmd.input(imagePath).inputOptions(['-loop 1']);

    cmd
      .input(voicePath)
      .input(musicPath)
      .inputOptions(['-stream_loop -1'])
      .complexFilter([
        '[1:a]volume=1.0[voice]',
        '[2:a]volume=0.3[music]',
        '[voice][music]amix=inputs=2:duration=first:dropout_transition=2[aout]'
      ])
      .outputOptions([
        '-map 0:v',
        '-map [aout]',
        '-c:v libx264',
        '-tune stillimage',
        '-c:a aac',
        '-b:a 192k',
        '-pix_fmt yuv420p',
        '-t 15',
        '-shortest',
        '-movflags +faststart'
      ])
      .output(outputPath)
      .on('end', () => resolve(outputPath))
      .on('error', reject)
      .run();
  });
}

export async function saveImageToDisk(base64Image, outputPath) {
  let imageData = base64Image;
  if (base64Image.startsWith('data:')) {
    imageData = base64Image.split(',')[1];
  }
  await writeFile(outputPath, Buffer.from(imageData, 'base64'));
  return outputPath;
}

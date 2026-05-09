import { execFile } from 'child_process';
import { promisify } from 'util';
import { unlink } from 'fs/promises';

const execFileAsync = promisify(execFile);

// macOS `say` voices with cinematic quality — Daniel (British) or Samantha (US)
const VOICE = 'Samantha';

export async function generateVoiceover(script, outputPath) {
  const aiffPath = outputPath.replace('.mp3', '.aiff');

  // say → AIFF (macOS built-in)
  await execFileAsync('say', ['-v', VOICE, '-r', '160', '-o', aiffPath, script]);

  // Convert AIFF → MP3 via FFmpeg for compatibility with our pipeline
  await execFileAsync('ffmpeg', [
    '-y', '-i', aiffPath,
    '-c:a', 'libmp3lame', '-b:a', '128k',
    outputPath
  ]);

  // Clean up intermediate AIFF
  await unlink(aiffPath).catch(() => {});

  return outputPath;
}

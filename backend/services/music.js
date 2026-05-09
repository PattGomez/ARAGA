import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MUSIC_DIR = join(__dirname, '../assets/music');

const MOOD_TRACKS = {
  epic:        join(MUSIC_DIR, 'epic.mp3'),
  melancholic: join(MUSIC_DIR, 'melancholic.mp3'),
  mysterious:  join(MUSIC_DIR, 'mysterious.mp3'),
  hopeful:     join(MUSIC_DIR, 'hopeful.mp3')
};

export function getMusicTrack(mood) {
  const track = MOOD_TRACKS[mood] ?? MOOD_TRACKS.hopeful;
  return track;
}

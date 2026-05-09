import { useState, useEffect } from 'react';

const LINES = [
  { text: 'Reading the scene...', sub: 'Analyzing light, shadow, and story' },
  { text: 'Finding the voice within...', sub: 'Writing your cinematic narration' },
  { text: 'Recording the voiceover...', sub: 'Bringing the words to life' },
  { text: 'Selecting the score...', sub: 'Matching music to the mood' },
  { text: 'Rolling the film...', sub: 'Composing your 15-second cinema' },
];

export default function LoadingScreen() {
  const [lineIndex, setLineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setLineIndex(i => Math.min(i + 1, LINES.length - 1));
        setVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const line = LINES[lineIndex];

  return (
    <div style={styles.screen} className="screen-enter">
      {/* Film aperture spinner */}
      <div style={styles.apertureWrap}>
        <div style={styles.outerRing} />
        <div style={styles.innerRing} />
        <div style={styles.dot} />
      </div>

      <div style={{ ...styles.textWrap, opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        <p style={styles.line}>{line.text}</p>
        <p style={styles.sub}>{line.sub}</p>
      </div>

      <p style={styles.eta}>~20 seconds</p>
    </div>
  );
}

const styles = {
  screen: {
    height: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0a0a0a',
    gap: '2.5rem',
  },
  apertureWrap: {
    position: 'relative',
    width: 64,
    height: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    border: '2px solid #2a2a2a',
    borderTopColor: '#c9a84c',
    animation: 'spin 1.4s linear infinite',
  },
  innerRing: {
    position: 'absolute',
    inset: 10,
    borderRadius: '50%',
    border: '1px solid #1a1a1a',
    borderBottomColor: '#c9a84c55',
    animation: 'spin 2.2s linear infinite reverse',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: '50%',
    background: '#c9a84c',
    animation: 'pulse 1.4s ease-in-out infinite',
  },
  textWrap: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    padding: '0 2rem',
  },
  line: {
    fontSize: '1.1rem',
    color: '#f5f5f0',
    fontStyle: 'italic',
  },
  sub: {
    fontSize: '0.8rem',
    color: '#555',
    letterSpacing: '0.05em',
  },
  eta: {
    fontSize: '0.72rem',
    color: '#333',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  }
};

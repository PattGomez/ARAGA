import { useRef } from 'react';

export default function PhotoCapture({ onPhoto }) {
  const inputRef = useRef();

  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  return (
    <div style={styles.screen} className="screen-enter">
      {/* Vignette overlay */}
      <div style={styles.vignette} />

      <div style={styles.inner}>
        <div style={styles.frameCorners}>
          <span style={{...styles.corner, top: 0, left: 0,   borderWidth: '2px 0 0 2px'}} />
          <span style={{...styles.corner, top: 0, right: 0,  borderWidth: '2px 2px 0 0'}} />
          <span style={{...styles.corner, bottom: 0, left: 0,  borderWidth: '0 0 2px 2px'}} />
          <span style={{...styles.corner, bottom: 0, right: 0, borderWidth: '0 2px 2px 0'}} />

          <div style={styles.content}>
            <p style={styles.tagline}>Every photo has a story.</p>
            <h1 style={styles.title}>Make it a Movie.</h1>
            <p style={styles.sub}>
              Upload a photo. Receive a cinematic 15-second film —<br />
              narrated in its own voice.
            </p>

            <button style={styles.btn} onClick={() => inputRef.current.click()}>
              Choose a Photo
            </button>

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              capture="environment"
              style={{ display: 'none' }}
              onChange={handleFile}
            />

            <p style={styles.hint}>or take one with your camera</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  screen: {
    height: '100dvh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(ellipse at center, #111 0%, #0a0a0a 70%)',
    padding: '2rem',
    position: 'relative',
  },
  vignette: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)',
    pointerEvents: 'none',
  },
  inner: {
    maxWidth: 340,
    width: '100%',
    position: 'relative',
    zIndex: 1,
  },
  frameCorners: {
    position: 'relative',
    padding: '2rem',
  },
  corner: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderColor: '#c9a84c',
    borderStyle: 'solid',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    textAlign: 'center',
  },
  tagline: {
    fontSize: '0.75rem',
    letterSpacing: '0.25em',
    textTransform: 'uppercase',
    color: '#c9a84c',
    animation: 'pulse 3s ease-in-out infinite',
  },
  title: {
    fontSize: '2.6rem',
    fontWeight: 'normal',
    lineHeight: 1.1,
    color: '#f5f5f0',
    animation: 'flicker 8s ease-in-out infinite',
  },
  sub: {
    fontSize: '0.88rem',
    color: '#666',
    lineHeight: 1.7,
    marginBottom: '0.5rem',
  },
  btn: {
    width: '100%',
    padding: '1rem',
    background: '#c9a84c',
    color: '#0a0a0a',
    fontSize: '0.95rem',
    fontWeight: 'bold',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    borderRadius: '2px',
    fontFamily: 'Georgia, serif',
    transition: 'opacity 0.2s',
  },
  hint: {
    fontSize: '0.75rem',
    color: '#444',
    letterSpacing: '0.05em',
  }
};

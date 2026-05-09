export default function VideoResult({ videoUrl, script, onReset }) {
  function handleDownload() {
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = 'my-movie.mp4';
    a.click();
  }

  async function handleShare() {
    try {
      const res = await fetch(videoUrl);
      const blob = await res.blob();
      const file = new File([blob], 'my-movie.mp4', { type: 'video/mp4' });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Make it a Movie' });
        return;
      }
    } catch {}
    handleDownload();
  }

  return (
    <div style={styles.screen} className="screen-enter">
      {/* Letterbox bars */}
      <div style={{ ...styles.bar, top: 0 }} />
      <div style={{ ...styles.bar, bottom: 0 }} />

      <video
        style={styles.video}
        src={videoUrl}
        autoPlay
        controls
        playsInline
        loop
      />

      <div style={styles.overlay}>
        <p style={styles.script}>"{script}"</p>
        <div style={styles.actions}>
          <button style={styles.btnShare} onClick={handleShare}>Share</button>
          <button style={styles.btnDown} onClick={handleDownload}>Download</button>
        </div>
        <button style={styles.btnAgain} onClick={onReset}>Make another →</button>
      </div>
    </div>
  );
}

const styles = {
  screen: {
    height: '100dvh',
    position: 'relative',
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: '7%',
    background: '#000',
    zIndex: 3,
    pointerEvents: 'none',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    position: 'absolute',
    inset: 0,
    zIndex: 1,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 4,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.5rem 1.5rem 2rem',
    background: 'linear-gradient(transparent, rgba(0,0,0,0.92) 40%)',
  },
  script: {
    fontSize: '0.85rem',
    fontStyle: 'italic',
    color: '#bbb',
    textAlign: 'center',
    lineHeight: 1.6,
    maxWidth: 320,
  },
  actions: {
    display: 'flex',
    gap: '0.75rem',
    width: '100%',
    maxWidth: 340,
  },
  btnShare: {
    flex: 1,
    padding: '0.9rem',
    background: '#c9a84c',
    color: '#0a0a0a',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    borderRadius: '2px',
    fontFamily: 'Georgia, serif',
  },
  btnDown: {
    flex: 1,
    padding: '0.9rem',
    background: 'transparent',
    color: '#f5f5f0',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    borderRadius: '2px',
    border: '1px solid #444',
    fontFamily: 'Georgia, serif',
  },
  btnAgain: {
    background: 'none',
    color: '#555',
    fontSize: '0.8rem',
    padding: '0.25rem',
    fontFamily: 'Georgia, serif',
    letterSpacing: '0.05em',
  }
};

export default function ErrorState({ message, onRetry }) {
  return (
    <div style={styles.screen}>
      <div style={styles.inner}>
        <p style={styles.label}>Something went wrong</p>
        <p style={styles.message}>{message}</p>
        <button style={styles.btn} onClick={onRetry}>Try again</button>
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
    background: '#0a0a0a',
    padding: '2rem',
  },
  inner: {
    maxWidth: 360,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    textAlign: 'center',
  },
  label: {
    fontSize: '0.8rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#c0392b',
  },
  message: {
    color: '#888',
    fontSize: '0.9rem',
    lineHeight: 1.5,
  },
  btn: {
    marginTop: '0.5rem',
    padding: '0.9rem 2rem',
    background: '#2a2a2a',
    color: '#f5f5f0',
    fontSize: '0.95rem',
    borderRadius: '4px',
    fontFamily: 'Georgia, serif',
  }
};

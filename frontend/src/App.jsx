import { useState } from 'react';
import PhotoCapture from './components/PhotoCapture.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import VideoResult from './components/VideoResult.jsx';
import ErrorState from './components/ErrorState.jsx';

export default function App() {
  const [state, setState] = useState('idle'); // idle | loading | result | error
  const [videoUrl, setVideoUrl] = useState(null);
  const [script, setScript] = useState('');
  const [error, setError] = useState('');

  async function handlePhoto(base64Image) {
    setState('loading');
    try {
      const res = await fetch('/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image })
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error || `Server error ${res.status}`);
      }
      const data = await res.json();
      setVideoUrl(data.videoUrl);
      setScript(data.script);
      setState('result');
    } catch (err) {
      setError(err.message);
      setState('error');
    }
  }

  function reset() {
    setState('idle');
    setVideoUrl(null);
    setScript('');
    setError('');
  }

  return (
    <div key={state} style={{ height: '100%' }}>
      {state === 'idle'    && <PhotoCapture onPhoto={handlePhoto} />}
      {state === 'loading' && <LoadingScreen />}
      {state === 'result'  && <VideoResult videoUrl={videoUrl} script={script} onReset={reset} />}
      {state === 'error'   && <ErrorState message={error} onRetry={reset} />}
    </div>
  );
}

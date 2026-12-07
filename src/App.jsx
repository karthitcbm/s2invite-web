import { useRef, useState } from 'react';

export default function App() {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) {
      video.play();
    }
  };

  return (
    <main className="video-container">
      <video
        ref={videoRef}
        className="hero-video"
        src="/promo.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <button
        type="button"
        className="sound-btn"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
      >
        {isMuted ? 'Tap for Sound' : 'Mute'}
      </button>
    </main>
  );
}
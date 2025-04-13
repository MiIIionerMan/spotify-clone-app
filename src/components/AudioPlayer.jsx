import React, { useRef, useEffect, useState } from 'react';

const AudioPlayer = ({ trackUrl }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }

    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      setIsPlaying(false);
    }
  }, [trackUrl]);

  return (
    <div className="bg-zinc-900 p-4 flex items-center gap-4">
      <button onClick={togglePlay} className="text-white text-lg font-bold">
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <audio ref={audioRef}>
        <source src={trackUrl} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default AudioPlayer;

import React, { useEffect, useRef, useState } from 'react';
import {
  FaStepBackward,
  FaStepForward,
  FaRandom,
  FaRedoAlt,
  FaVolumeUp,
  FaVolumeMute,
  FaPause,
  FaPlay
} from 'react-icons/fa';

const formatTime = (time) => {
  if (isNaN(time)) return '00:00';
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

const MusicPlayer = ({ songs = [], currentIndex = 0, setCurrentIndex }) => {
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(1);
  const [lastVolume, setLastVolume] = useState(1);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showVolume, setShowVolume] = useState(false);

  const currentSong = songs[currentIndex];

  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.src;
      audioRef.current.volume = volume;
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error('Playback error:', err));
    }
  }, [currentIndex, songs]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration || 0);
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    return () => audio.removeEventListener('timeupdate', updateProgress);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSongEnd = () => {
    if (isRepeating) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    } else if (isShuffling) {
      const nextIndex = Math.floor(Math.random() * songs.length);
      setCurrentIndex(nextIndex);
    } else {
      const nextIndex = (currentIndex + 1) % songs.length;
      setCurrentIndex(nextIndex);
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      const percent = e.target.value;
      const time = (percent / 100) * audio.duration;
      audio.currentTime = time;
      setProgress(percent);
    }
  };

  if (!songs.length || !currentSong) {
    return (
      <div className="p-4 text-center text-gray-400 bg-gray-900 border-t border-gray-800">
        No song selected
      </div>
    );
  }

  return (
    <div className="text-white p-4 bg-gray-900 border-t border-gray-800 shadow-lg">
      {/* Now Playing Info */}
      <div className="mb-2">
        <h2 className="text-lg font-semibold">
          Now Playing: {currentSong.title}
        </h2>
        <p className="text-sm text-gray-400">{currentSong.artist}</p>
      </div>

      <audio
        ref={audioRef}
        onEnded={handleSongEnd}
        loop={isRepeating}
      />

      {/* Progress Bar */}
      <div className="w-full flex items-center gap-2 text-sm text-gray-300 mb-2">
        <span>{formatTime(currentTime)}</span>
        <input
          type="range"
          value={progress}
          onChange={handleSeek}
          className="flex-1 accent-green-500"
        />
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-5 text-xl">
          <button
            onClick={() => setIsShuffling(!isShuffling)}
            className={`${isShuffling ? 'text-green-400' : 'text-white'} hover:text-green-400`}
            title="Shuffle"
          >
            <FaRandom />
          </button>

          <button
            onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
            className="hover:text-blue-400"
            title="Previous"
          >
            <FaStepBackward />
          </button>

          <button
            onClick={togglePlay}
            className="text-2xl hover:text-blue-400"
            title="Play / Pause"
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button
            onClick={() => setCurrentIndex((currentIndex + 1) % songs.length)}
            className="hover:text-blue-400"
            title="Next"
          >
            <FaStepForward />
          </button>

          <button
            onClick={() => setIsRepeating(!isRepeating)}
            className={`${isRepeating ? 'text-green-400' : 'text-white'} hover:text-green-400`}
            title="Repeat"
          >
            <FaRedoAlt />
          </button>
        </div>

        {/* Volume */}
        <div
          className="relative flex items-center"
          onMouseEnter={() => setShowVolume(true)}
          onMouseLeave={() => setShowVolume(false)}
        >
          <button
            className="text-xl cursor-pointer"
            onClick={() => {
              if (volume === 0) {
                setVolume(lastVolume || 1);
              } else {
                setLastVolume(volume);
                setVolume(0);
              }
            }}
            title={volume === 0 ? 'Unmute' : 'Mute'}
          >
            {volume === 0 ? <FaVolumeMute className="text-red-400" /> : <FaVolumeUp />}
          </button>

          {showVolume && (
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => {
                const vol = parseFloat(e.target.value);
                setVolume(vol);
                if (vol > 0) setLastVolume(vol);
              }}
              className="ml-2 w-32 accent-blue-500"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;

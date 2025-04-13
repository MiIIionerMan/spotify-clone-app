import React, { useState } from 'react';
import SongList from './SongList';
import MusicPlayer from './MusicPlayer';

const songs = [
  {
    title: "On & On",
    artist: "Cartoon, Daniel Levi",
    url: "/songs/song1.mp3",
  },
  {
    title: "Dreams",
    artist: "Joakim Karud",
    url: "/songs/song2.mp3",
  },
  {
    title: "Sunset Drive",
    artist: "Future Joust",
    url: "/songs/song3.mp3",
  },
];

const PlayerContainer = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <SongList songs={songs} currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />
      <MusicPlayer songs={songs} currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />
    </div>
  );
};

export default PlayerContainer;


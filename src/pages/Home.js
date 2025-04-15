// src/pages/Home.jsx
import React from 'react';
import SongList from '../components/SongList'; // ✅ Make sure this is correct

const Home = ({ onSelectSong }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">MJ Welcomes You To Spotify Clone</h1>
      <SongList onSelectSong={onSelectSong} /> {/* ✅ Pass the prop to SongList */}
    </div>
  );
};

export default Home;



// src/components/SongList.jsx
import React from 'react';
import songs from '../data/songs';

const SongList = ({ onSelectSong }) => {
  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-bold mb-4">Song List</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {songs.length > 0 ? (
          songs.map((song, index) => (
            <div
              key={song.id}
              onClick={() => onSelectSong(index)}
              className="cursor-pointer bg-gray-800 hover:bg-gray-700 p-2 rounded transition-all text-center"
            >
              <img
                src={song.cover}
                alt={song.title}
                className="w-full aspect-square object-cover rounded"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/150';
                }}
              />
              <h3 className="text-sm font-semibold mt-2 truncate">
                {song.title}
              </h3>
              <p className="text-xs text-gray-400 truncate">{song.artist}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-400 col-span-full">No songs available.</p>
        )}
      </div>
    </div>
  );
};

export default SongList;





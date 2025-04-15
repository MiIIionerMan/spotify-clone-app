// src/pages/Search.jsx
import React from 'react';
import { useLocation } from 'react-router-dom';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Search = ({ songs, onSelectSong }) => {
  const query = useQuery().get('q')?.toLowerCase() || '';

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query)
  );

  return (
    <div className="p-4 text-white">
      <h2 className="text-2xl font-bold mb-4">Search Results for: "{query}"</h2>

      {filteredSongs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSongs.map((song, index) => {
            // Find the actual index of this song in the full list
            const realIndex = songs.findIndex(
              (s) => s.title === song.title && s.artist === song.artist
            );

            return (
              <div
                key={index}
                onClick={() => onSelectSong(realIndex)}
                className="cursor-pointer bg-gray-800 hover:bg-gray-700 p-4 rounded transition-all"
              >
                <img
                  src={song.thumbnail}
                  alt={song.title}
                  className="w-full h-40 object-cover rounded mb-2"
                />
                <h3 className="font-bold">{song.title}</h3>
                <p className="text-sm text-gray-400">{song.artist}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-gray-400">No songs found for "{query}"</p>
      )}
    </div>
  );
};

export default Search;




  
import React from 'react';
import { FaPlay, FaStepBackward, FaStepForward, FaPause, FaRandom, FaRedoAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="bg-zinc-900 text-white p-4 flex items-center justify-between">
      {/* Song Info */}
      <div className="flex items-center space-x-4">
        <img
          src="https://via.placeholder.com/50"
          alt="Album Art"
          className="w-12 h-12 rounded"
        />
        <div>
          <h4 className="text-sm font-semibold">Song Title</h4>
          <p className="text-xs text-gray-400">Artist Name</p>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center space-y-1">
        <div className="flex items-center space-x-6 text-xl">
          <FaRandom />
          <FaStepBackward />
          <button className="bg-white text-black p-2 rounded-full hover:scale-110 transition">
            <FaPlay />
          </button>
          <FaStepForward />
          <FaRedoAlt />
        </div>
        <div className="text-xs text-gray-400 mt-2">00:00 / 03:30</div>
      </div>

      {/* Volume or Extra (Placeholder) */}
      <div className="text-sm text-gray-400">
        🔈 Volume Controls (Coming Soon)
      </div>
    </div>
  );
};

export default Footer;


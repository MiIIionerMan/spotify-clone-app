import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBars } from 'react-icons/fa'; // Hamburger icon

const TopBar = ({ onToggleSidebar }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className="flex items-center gap-4 justify-between px-4 py-3 bg-black text-white">
      {/* Hamburger for all screen sizes */}
      <button
        className="p-2 bg-gray-800 rounded"
        onClick={onToggleSidebar}
      >
        <FaBars />
       </button>

      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-2 bg-gray-800 text-white rounded-full outline-none"
        />
      </form>

      {/* User Icon / Profile */}
      <div className="px-4 py-2 bg-gray-800 rounded-full whitespace-nowrap">
        👤 User
      </div>
    </div>
  );
};

export default TopBar;





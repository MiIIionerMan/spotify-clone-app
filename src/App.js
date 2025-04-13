import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import Topbar from './components/TopBar';
import MusicPlayer from './components/MusicPlayer';
import songs from './data/songs';

const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Sidebar - only render when open */}
      {isSidebarOpen && (
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />
      )}

      {/* Main layout */}
      <div className="flex flex-col flex-1 transition-all duration-300">
        <Topbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-4">
          <Routes>
            <Route path="/" element={<Home onSelectSong={setCurrentIndex} />} />
            <Route path="/search" element={<Search songs={songs} onSelectSong={setCurrentIndex} />} />
            <Route path="/library" element={<Library />} />
          </Routes>
        </div>

        {/* Music player */}
        <div className="sticky bottom-0 z-50 bg-gray-900 shadow-lg">
          <MusicPlayer
            songs={songs}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
          />
        </div>
      </div>
    </div>
  );
};

export default App;













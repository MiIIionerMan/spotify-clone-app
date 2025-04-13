function MainContent() {
    return (
      <div className="flex-1 bg-gray-900 text-white p-6 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4">🎵 Featured Content</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Sample Cards */}
          {Array(8).fill(0).map((_, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition">
              <div className="bg-gray-700 h-40 mb-3 rounded-md"></div>
              <h3 className="text-lg font-semibold">Playlist {i + 1}</h3>
              <p className="text-sm text-gray-400">Some description</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  export default MainContent;
  
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <>
      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 left-0 h-full bg-gray-900 text-white px-6 py-4 w-4/5 max-w-xs md:w-64 transition-transform duration-300 z-40 border-r border-gray-700
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <h1 className="text-2xl font-bold mb-6 whitespace-nowrap">Spotify Clone</h1>
        <ul className="space-y-4">
          <li>
            <Link
              to="/"
              className="hover:text-green-500"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/search"
              className="hover:text-green-500"
              onClick={() => setIsOpen(false)}
            >
              Search
            </Link>
          </li>
          <li>
            <Link
              to="/library"
              className="hover:text-green-500"
              onClick={() => setIsOpen(false)}
            >
              Library
            </Link>
          </li>
        </ul>
      </div>

      {/* Backdrop for mobile + desktop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;



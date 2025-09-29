import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">My Portfolio</h1>
        <nav className="space-x-4 hidden md:flex">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/about" className="hover:text-gray-300">About</Link>
          <Link to="/academics" className="hover:text-gray-300">Academics</Link>
          <Link to="/skills" className="hover:text-gray-300">Skills</Link>
          <Link to="/projects" className="hover:text-gray-300">Projects</Link>
          <Link to="/achievements" className="hover:text-gray-300">Achievements</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
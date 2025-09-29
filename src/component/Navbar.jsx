import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-indigo-600 text-white p-4 flex justify-center space-x-6">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/academics">Academics</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/achievements">Achievements</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
};

export default Navbar;
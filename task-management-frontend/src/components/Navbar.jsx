import React from 'react';
import { NavLink } from 'react-router-dom';
import { Moon, Sun, Layers, PlusCircle, CheckSquare } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="navbar glass-panel">
      <NavLink to="/" className="nav-logo">
        <Layers size={28} />
        <span>TaskStream</span>
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            end
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/tasks" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Tasks
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/create" 
            className="btn btn-primary"
            style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}
          >
            <PlusCircle size={16} />
            <span>New Task</span>
          </NavLink>
        </li>
        <li>
          <button 
            onClick={toggleDarkMode} 
            className="theme-toggle-btn"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

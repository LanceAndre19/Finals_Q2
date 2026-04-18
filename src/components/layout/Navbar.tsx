import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Waves, Info, ListTodo } from 'lucide-react';

const Navbar: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <ListTodo size={24} />
        <span>TodoChain</span>
      </div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
          <ListTodo size={18} /> Todos
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
          <Info size={18} /> About
        </NavLink>
      </div>
      <div className="theme-switcher">
        <button 
          className={theme === 'light' ? 'active' : ''} 
          onClick={() => setTheme('light')}
          title="Light Theme"
        >
          <Sun size={18} />
        </button>
        <button 
          className={theme === 'dark' ? 'active' : ''} 
          onClick={() => setTheme('dark')}
          title="Dark Theme"
        >
          <Moon size={18} />
        </button>
        <button 
          className={theme === 'ocean' ? 'active' : ''} 
          onClick={() => setTheme('ocean')}
          title="Ocean Theme"
        >
          <Waves size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

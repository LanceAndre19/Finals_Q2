import React from 'react';
import Navbar from './Navbar';
import { useTodos } from '../../context/TodoContext';
import { AlertTriangle } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isTampered } = useTodos();

  return (
    <div className="app-container">
      <Navbar />
      {isTampered && (
        <div className="tamper-banner">
          <AlertTriangle size={20} />
          <span>Warning: Chain Integrity Compromised! Data tampering detected.</span>
        </div>
      )}
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>&copy; 2026 TodoChain System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;

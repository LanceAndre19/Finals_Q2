import React from 'react';

export const AboutPage: React.FC = () => (
  <div className="page about-page">
    <h1>About TodoChain</h1>
    <div className="card">
      <p>TodoChain is a production-grade Todo Management System built with a focus on integrity and modern web technologies.</p>
      <h3>Technology Stack</h3>
      <ul>
        <li><strong>Backend:</strong> ASP.NET Core Web API</li>
        <li><strong>Frontend:</strong> React + TypeScript (Vite)</li>
        <li><strong>State Management:</strong> Context API</li>
        <li><strong>Integrity:</strong> SHA-256 Hashing Chain</li>
      </ul>
      <h3>Key Features</h3>
      <ul>
        <li>Full CRUD operation with persistence</li>
        <li>Real-time integrity verification</li>
        <li>Persistent themes (Light, Dark, Ocean)</li>
        <li>FIFO completion enforcement</li>
        <li>15s auto-deletion for completed tasks</li>
      </ul>
    </div>
  </div>
);

export const NotFoundPage: React.FC = () => (
  <div className="page not-found-page">
    <h1>404</h1>
    <p>Oops! The page you're looking for doesn't exist.</p>
    <a href="/" className="btn-primary">Back to Todos</a>
  </div>
);

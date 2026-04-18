import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { TodoProvider } from './context/TodoContext';
import Layout from './components/layout/Layout';
import TodoPage from './pages/TodoPage';
import { AboutPage, NotFoundPage } from './pages/AboutPage';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <TodoProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<TodoPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </Router>
      </TodoProvider>
    </ThemeProvider>
  );
};

export default App;

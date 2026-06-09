import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import ThemeCustomizer from './components/ThemeCustomizer/ThemeCustomizer';
import './styles/variables.css';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <ThemeCustomizer />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

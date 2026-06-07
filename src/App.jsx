import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PlayerProvider } from './contexts/PlayerContext';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ui/Toast';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import MusicasPage from './pages/MusicasPage';
import ArtistasPage from './pages/ArtistasPage';
import AlbunsPage from './pages/AlbunsPage';
import UsuariosPage from './pages/UsuariosPage';

export default function App() {
  return (
    <AuthProvider>
      <PlayerProvider>
        <BrowserRouter>
        <Routes>
          {/* Rotas públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/registrar" element={<RegisterPage />} />

          {/* Rotas protegidas (requer login) */}
          <Route path="/" element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          } />
          <Route path="/musicas" element={
            <ProtectedRoute>
              <MusicasPage />
            </ProtectedRoute>
          } />
          <Route path="/artistas" element={
            <ProtectedRoute>
              <ArtistasPage />
            </ProtectedRoute>
          } />
          <Route path="/albuns" element={
            <ProtectedRoute>
              <AlbunsPage />
            </ProtectedRoute>
          } />

          {/* Rota exclusiva Admin */}
          <Route path="/usuarios" element={
            <ProtectedRoute requireAdmin>
              <UsuariosPage />
            </ProtectedRoute>
          } />

          {/* Redireciona qualquer rota desconhecida para home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Sistema de notificações global */}
        <ToastContainer />
      </BrowserRouter>
      </PlayerProvider>
    </AuthProvider>
  );
}

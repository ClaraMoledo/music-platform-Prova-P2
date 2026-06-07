import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Protege rotas que requerem autenticação
export default function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAutenticado, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-spotify-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-spotify-green border-t-transparent rounded-full animate-spin" />
          <p className="text-spotify-light-gray text-sm">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAutenticado()) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin()) {
    return <Navigate to="/" replace />;
  }

  return children;
}

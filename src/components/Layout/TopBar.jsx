import { useAuth } from '../../contexts/AuthContext';
import { Bell, Search } from 'lucide-react';

export default function TopBar({ titulo = '' }) {
  const { usuario, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-spotify-black/80 backdrop-blur-md border-b border-white/5 px-8 py-4 flex items-center justify-between">
      {/* Título da página */}
      <h1 className="text-white font-bold text-xl">{titulo}</h1>

      <div className="flex items-center gap-4">
        {/* Badge de role */}
        <span className={
          isAdmin()
            ? 'badge-admin'
            : usuario?.role === 'premium'
            ? 'badge-premium'
            : 'badge-user'
        }>
          {usuario?.role === 'admin' ? '👑 Admin' :
           usuario?.role === 'premium' ? '⭐ Premium' : 'Ouvinte'}
        </span>
      </div>
    </header>
  );
}

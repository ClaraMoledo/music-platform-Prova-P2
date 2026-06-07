import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home, Music, Mic2, Disc3, Users, LogOut, Music2
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Início', icon: Home, exact: true },
  { to: '/musicas', label: 'Músicas', icon: Music },
  { to: '/artistas', label: 'Artistas', icon: Mic2 },
  { to: '/albuns', label: 'Álbuns', icon: Disc3 },
];

export default function Sidebar() {
  const { usuario, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-black flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-spotify-green rounded-full flex items-center justify-center">
            <Music2 size={20} className="text-black" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">SoundWave</span>
        </div>
      </div>

      {/* Nav principal */}
      <nav className="px-3 flex-1">
        <p className="px-3 py-2 text-xs font-bold text-spotify-gray uppercase tracking-widest mb-1">
          Menu
        </p>
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}

        {/* Seção Admin */}
        {isAdmin() && (
          <>
            <p className="px-3 py-2 mt-4 text-xs font-bold text-spotify-gray uppercase tracking-widest mb-1">
              Admin
            </p>
            <NavLink
              to="/usuarios"
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <Users size={20} />
              Usuários
            </NavLink>
          </>
        )}
      </nav>

      {/* Perfil do usuário */}
      <div className="p-3 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors duration-200 group">
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-spotify-green to-spotify-green-dark flex items-center justify-center flex-shrink-0">
            <span className="text-black font-bold text-sm">
              {usuario?.nome?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{usuario?.nome}</p>
            <p className="text-spotify-light-gray text-xs truncate capitalize">{usuario?.role}</p>
          </div>
          <button
            id="btn-logout"
            onClick={handleLogout}
            title="Sair"
            className="opacity-0 group-hover:opacity-100 text-spotify-light-gray hover:text-white transition-all duration-200"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}

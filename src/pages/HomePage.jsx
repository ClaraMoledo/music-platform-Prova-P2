import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AppLayout from '../components/Layout/AppLayout';
import { musicaService } from '../services/musicaService';
import { artistaService } from '../services/artistaService';
import { albumService } from '../services/albumService';
import { Music, Mic2, Disc3, TrendingUp, Play } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, to }) {
  return (
    <Link to={to} className="block">
      <div className={`glass-card p-6 card-hover group relative overflow-hidden`}>
        <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 ${color}`} />
        <div className="relative z-10">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} bg-opacity-20`}>
            <Icon size={24} className="text-white" />
          </div>
          <p className="text-spotify-light-gray text-sm font-medium">{label}</p>
          <p className="text-white text-4xl font-black mt-1">{value ?? '—'}</p>
        </div>
      </div>
    </Link>
  );
}

function MusicaRow({ musica, index }) {
  return (
    <div className="table-row flex items-center gap-4 px-4 py-3 rounded-lg group">
      <span className="text-spotify-gray text-sm w-5 group-hover:hidden">{index + 1}</span>
      <Play size={14} className="text-spotify-green hidden group-hover:block w-5" />
      <div className="w-8 h-8 bg-gradient-to-br from-spotify-green/30 to-purple-600/30 rounded flex items-center justify-center flex-shrink-0">
        <Music size={12} className="text-spotify-green" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">{musica.titulo}</p>
        <p className="text-spotify-light-gray text-xs truncate">{musica.genero}</p>
      </div>
      <span className="text-spotify-light-gray text-xs">{musica.anoLancamento}</span>
      <span className="text-spotify-light-gray text-xs">
        {Math.floor(musica.duracao / 60)}:{String(musica.duracao % 60).padStart(2, '0')}
      </span>
    </div>
  );
}

export default function HomePage() {
  const { usuario, isAdmin } = useAuth();
  const [stats, setStats] = useState({ musicas: null, artistas: null, albuns: null });
  const [musicas, setMusicas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [m, a, al] = await Promise.all([
          musicaService.listar(),
          artistaService.listar(),
          albumService.listar(),
        ]);
        setStats({ musicas: m.length, artistas: a.length, albuns: al.length });
        setMusicas(m.slice(0, 5));
      } catch {
        // silencioso
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const hora = new Date().getHours();
  const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';

  return (
    <AppLayout titulo="Início">
      {/* Boas vindas */}
      <div className="mb-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-4xl font-black text-white">
              {saudacao}, <span className="text-gradient">{usuario?.nome?.split(' ')[0]}</span>! 👋
            </h2>
            <p className="text-spotify-light-gray mt-2">O que você quer ouvir hoje?</p>
          </div>
          {isAdmin() && (
            <span className="badge-admin text-sm px-4 py-1.5">
              👑 Painel Administrativo
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard
          icon={Music}
          label="Músicas no catálogo"
          value={loading ? '...' : stats.musicas}
          color="bg-spotify-green"
          to="/musicas"
        />
        <StatCard
          icon={Mic2}
          label="Artistas registrados"
          value={loading ? '...' : stats.artistas}
          color="bg-purple-600"
          to="/artistas"
        />
        <StatCard
          icon={Disc3}
          label="Álbuns disponíveis"
          value={loading ? '...' : stats.albuns}
          color="bg-blue-600"
          to="/albuns"
        />
      </div>

      {/* Últimas músicas */}
      <div className="glass-card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-lg flex items-center gap-2">
            <TrendingUp size={20} className="text-spotify-green" />
            Catálogo de Músicas
          </h3>
          <Link to="/musicas" className="text-spotify-green hover:text-spotify-green-light text-sm font-medium transition-colors">
            Ver tudo →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-8 h-8 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : musicas.length === 0 ? (
          <p className="text-spotify-light-gray text-sm text-center py-8">
            Nenhuma música cadastrada ainda.
          </p>
        ) : (
          <div className="space-y-1">
            {musicas.map((m, i) => <MusicaRow key={m._id || i} musica={m} index={i} />)}
          </div>
        )}
      </div>

      {/* Quick actions para admin */}
      {isAdmin() && (
        <div className="glass-card p-6">
          <h3 className="text-white font-bold text-lg mb-4">⚡ Ações Rápidas</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Gerenciar Músicas', to: '/musicas', icon: '🎵' },
              { label: 'Gerenciar Artistas', to: '/artistas', icon: '🎤' },
              { label: 'Gerenciar Álbuns', to: '/albuns', icon: '💿' },
              { label: 'Gerenciar Usuários', to: '/usuarios', icon: '👥' },
            ].map(a => (
              <Link
                key={a.to}
                to={a.to}
                className="flex flex-col items-center gap-2 p-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all duration-200 hover:scale-105 text-center"
              >
                <span className="text-2xl">{a.icon}</span>
                <span className="text-white text-xs font-medium">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

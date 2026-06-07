import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { showToast } from '../components/ui/Toast';
import { Music2, Eye, EyeOff, LogIn } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', senha: '' });
  const [showSenha, setShowSenha] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'E-mail é obrigatório';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'E-mail inválido';
    if (!form.senha) errs.senha = 'Senha é obrigatória';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      await login(form.email, form.senha);
      showToast('Login realizado com sucesso! 🎵', 'success');
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.erro || 'Erro ao fazer login. Tente novamente.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-spotify-black flex">
      {/* Lado esquerdo — visual */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-spotify-green/20 via-spotify-black to-purple-900/30 items-center justify-center relative overflow-hidden">
        {/* Círculos decorativos */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-spotify-green/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl" />

        <div className="relative z-10 text-center px-12">
          <div className="w-20 h-20 bg-spotify-green rounded-full flex items-center justify-center mx-auto mb-6 glow-green">
            <Music2 size={40} className="text-black" />
          </div>
          <h1 className="text-5xl font-black text-white mb-4 leading-tight">
            Sound<span className="text-gradient">Wave</span>
          </h1>
          <p className="text-spotify-light-gray text-lg leading-relaxed">
            Sua plataforma de música moderna.<br />
            Descubra, gerencie e ouça músicas incríveis.
          </p>

          {/* Features */}
          <div className="mt-10 grid grid-cols-1 gap-4 text-left">
            {[
              { icon: '🎵', label: 'Catálogo completo de músicas' },
              { icon: '🎤', label: 'Artistas e álbuns organizados' },
              { icon: '🔐', label: 'Controle de acesso por perfil' },
            ].map(f => (
              <div key={f.label} className="flex items-center gap-3 text-spotify-light-gray text-sm">
                <span className="text-2xl">{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lado direito — formulário */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo mobile */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 bg-spotify-green rounded-full flex items-center justify-center">
              <Music2 size={20} className="text-black" />
            </div>
            <span className="text-white font-bold text-xl">SoundWave</span>
          </div>

          <h2 className="text-white font-black text-3xl mb-2">Entrar na plataforma</h2>
          <p className="text-spotify-light-gray mb-8">
            Não tem conta?{' '}
            <Link to="/registrar" className="text-spotify-green hover:text-spotify-green-light font-medium transition-colors">
              Cadastre-se grátis
            </Link>
          </p>

          <form id="form-login" onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="flex flex-col gap-1.5">
              <label className="text-spotify-light-gray text-sm font-medium">E-mail</label>
              <input
                id="input-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
              />
              {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-spotify-light-gray text-sm font-medium">Senha</label>
              <div className="relative">
                <input
                  id="input-senha"
                  type={showSenha ? 'text' : 'password'}
                  name="senha"
                  value={form.senha}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`input-field pr-12 ${errors.senha ? 'border-red-500 focus:ring-red-500' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowSenha(s => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-spotify-light-gray hover:text-white transition-colors"
                >
                  {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.senha && <p className="text-red-400 text-xs">{errors.senha}</p>}
            </div>

            <button
              id="btn-login"
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Entrar
                </>
              )}
            </button>
          </form>

          {/* Credenciais de demo */}
          <div className="mt-8 p-4 bg-spotify-dark rounded-xl border border-white/5">
            <p className="text-spotify-light-gray text-xs font-medium mb-2">🔑 Credenciais de exemplo:</p>
            <div className="space-y-1 text-xs text-spotify-gray">
              <p><span className="text-white">Admin:</span> admin@soundwave.com / Admin@123</p>
              <p><span className="text-white">User:</span> user@soundwave.com / User@123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { showToast } from '../components/ui/Toast';
import { Music2, Eye, EyeOff, UserPlus } from 'lucide-react';

export default function RegisterPage() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: '', email: '', senha: '', role: 'user' });
  const [showSenha, setShowSenha] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.nome.trim()) errs.nome = 'Nome é obrigatório';
    if (!form.email) errs.email = 'E-mail é obrigatório';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'E-mail inválido';
    if (!form.senha) errs.senha = 'Senha é obrigatória';
    else if (form.senha.length < 6) errs.senha = 'Senha deve ter pelo menos 6 caracteres';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      await registrar(form.nome, form.email, form.senha, form.role);
      showToast('Conta criada com sucesso! 🎵', 'success');
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.erro || 'Erro ao criar conta. Tente novamente.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-spotify-black flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-9 h-9 bg-spotify-green rounded-full flex items-center justify-center">
            <Music2 size={20} className="text-black" />
          </div>
          <span className="text-white font-bold text-xl">SoundWave</span>
        </div>

        <h2 className="text-white font-black text-3xl mb-2">Criar conta grátis</h2>
        <p className="text-spotify-light-gray mb-8">
          Já tem conta?{' '}
          <Link to="/login" className="text-spotify-green hover:text-spotify-green-light font-medium transition-colors">
            Entrar
          </Link>
        </p>

        <form id="form-register" onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="flex flex-col gap-1.5">
            <label className="text-spotify-light-gray text-sm font-medium">Nome completo</label>
            <input
              id="input-nome"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Seu nome"
              className={`input-field ${errors.nome ? 'border-red-500 focus:ring-red-500' : ''}`}
            />
            {errors.nome && <p className="text-red-400 text-xs">{errors.nome}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-spotify-light-gray text-sm font-medium">E-mail</label>
            <input
              id="input-email-register"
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
                id="input-senha-register"
                type={showSenha ? 'text' : 'password'}
                name="senha"
                value={form.senha}
                onChange={handleChange}
                placeholder="Mínimo 6 caracteres"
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

          <div className="flex flex-col gap-1.5">
            <label className="text-spotify-light-gray text-sm font-medium">Plano</label>
            <select
              id="select-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              className="input-field"
            >
              <option value="user">Gratuito</option>
              <option value="premium">Premium ⭐</option>
            </select>
          </div>

          <button
            id="btn-registrar"
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <UserPlus size={18} />
                Criar conta
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import AppLayout from '../components/Layout/AppLayout';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { showToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { usuarioService } from '../services/usuarioService';
import { Users, Pencil, Trash2, Search, Shield } from 'lucide-react';

const EMPTY_EDIT = { nome: '', email: '', role: 'user', senha: '' };

function UsuarioForm({ initial = EMPTY_EDIT, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(initial);

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const dados = { nome: form.nome, email: form.email, role: form.role };
    if (form.senha) dados.senha = form.senha;
    onSubmit(dados);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Nome</label>
        <input name="nome" value={form.nome} onChange={handle}
          placeholder="Nome do ouvinte" className="input-field" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">E-mail</label>
        <input name="email" type="email" value={form.email} onChange={handle}
          placeholder="email@exemplo.com" className="input-field" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Plano / Role</label>
        <select name="role" value={form.role} onChange={handle} className="input-field">
          <option value="user">Gratuito (user)</option>
          <option value="premium">Premium</option>
          <option value="admin">Admin 👑</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Nova senha (opcional)</label>
        <input name="senha" type="password" value={form.senha} onChange={handle}
          placeholder="Deixe em branco para manter" className="input-field" />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onClose} className="btn-secondary py-2 px-5 text-sm">Cancelar</button>
        <button type="submit" disabled={loading} className="btn-primary py-2 px-5 text-sm flex items-center gap-2">
          {loading && <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />}
          Salvar
        </button>
      </div>
    </form>
  );
}

function getRoleBadge(role) {
  if (role === 'admin') return <span className="badge-admin">👑 Admin</span>;
  if (role === 'premium') return <span className="badge-premium">⭐ Premium</span>;
  return <span className="badge-user">Gratuito</span>;
}

export default function UsuariosPage() {
  const { usuario: me } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await usuarioService.listar();
      setUsuarios(data);
    } catch {
      showToast('Erro ao carregar usuários.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = usuarios.filter(u =>
    u.nome?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  const handleUpdate = async (dados) => {
    setSaving(true);
    try {
      await usuarioService.atualizar(editItem.id, dados);
      showToast('Usuário atualizado! 👤', 'success');
      setEditItem(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao atualizar.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await usuarioService.deletar(deleteItem.id);
      showToast('Usuário removido.', 'info');
      setDeleteItem(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao remover.', 'error');
    }
  };

  const counts = {
    admin: usuarios.filter(u => u.role === 'admin').length,
    premium: usuarios.filter(u => u.role === 'premium').length,
    user: usuarios.filter(u => u.role === 'user').length,
  };

  return (
    <AppLayout titulo="Usuários">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Gerenciar Ouvintes</h2>
          <p className="text-spotify-light-gray text-sm mt-1">{usuarios.length} usuários registrados</p>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-spotify-light-gray" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar usuários..." className="input-field pl-9 py-2 text-sm w-56" />
        </div>
      </div>

      {/* Stats por role */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Admins', count: counts.admin, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
          { label: 'Premium', count: counts.premium, color: 'text-spotify-green', bg: 'bg-spotify-green/10' },
          { label: 'Gratuitos', count: counts.user, color: 'text-spotify-light-gray', bg: 'bg-white/5' },
        ].map(s => (
          <div key={s.label} className={`glass-card p-4 flex items-center gap-4 ${s.bg}`}>
            <Shield size={24} className={s.color} />
            <div>
              <p className={`text-2xl font-black ${s.color}`}>{s.count}</p>
              <p className="text-spotify-light-gray text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabela */}
      <div className="glass-card overflow-hidden">
        <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-white/5 text-spotify-gray text-xs font-bold uppercase tracking-widest">
          <div className="col-span-1">#</div>
          <div className="col-span-4">Nome</div>
          <div className="col-span-4">E-mail</div>
          <div className="col-span-2">Plano</div>
          <div className="col-span-1 text-right">Ações</div>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-spotify-light-gray">
            <Users size={48} className="opacity-30" />
            <p>Nenhum usuário encontrado.</p>
          </div>
        ) : (
          filtered.map((u, i) => (
            <div key={u.id} className="table-row grid grid-cols-12 gap-4 px-4 py-3 items-center group">
              <div className="col-span-1 text-spotify-gray text-sm">{i + 1}</div>
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-spotify-green/30 to-purple-600/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xs">
                    {u.nome?.charAt(0)?.toUpperCase()}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">
                    {u.nome}
                    {u.id === me?.id && <span className="text-spotify-green text-xs ml-2">(você)</span>}
                  </p>
                </div>
              </div>
              <div className="col-span-4 text-spotify-light-gray text-sm truncate">{u.email}</div>
              <div className="col-span-2">{getRoleBadge(u.role)}</div>
              <div className="col-span-1 flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  id={`btn-edit-user-${u.id}`}
                  onClick={() => setEditItem(u)}
                  className="text-spotify-light-gray hover:text-spotify-green p-1 rounded transition-colors"
                  title="Editar"
                >
                  <Pencil size={14} />
                </button>
                {u.id !== me?.id && (
                  <button
                    id={`btn-delete-user-${u.id}`}
                    onClick={() => setDeleteItem(u)}
                    className="text-spotify-light-gray hover:text-red-400 p-1 rounded transition-colors"
                    title="Remover"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal editar */}
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="✏️ Editar Usuário">
        {editItem && (
          <UsuarioForm
            initial={{ nome: editItem.nome, email: editItem.email, role: editItem.role, senha: '' }}
            onSubmit={handleUpdate}
            onClose={() => setEditItem(null)}
            loading={saving}
          />
        )}
      </Modal>

      {/* Confirmar exclusão */}
      <ConfirmDialog
        isOpen={!!deleteItem}
        title="Remover usuário"
        message={`Tem certeza que deseja remover a conta de "${deleteItem?.nome}"? Esta ação é irreversível.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </AppLayout>
  );
}

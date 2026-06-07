import { useEffect, useState } from 'react';
import AppLayout from '../components/Layout/AppLayout';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { showToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { artistaService } from '../services/artistaService';
import { Plus, Pencil, Trash2, Mic2, Search, Globe } from 'lucide-react';

const EMPTY = { nome: '', generoPrincipal: '', biografia: '', paisOrigem: '' };

function ArtistaForm({ initial = EMPTY, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.nome.trim()) e.nome = 'Nome obrigatório';
    if (!form.generoPrincipal.trim()) e.generoPrincipal = 'Gênero obrigatório';
    if (!form.paisOrigem.trim()) e.paisOrigem = 'País de origem obrigatório';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Nome do Artista *</label>
        <input name="nome" value={form.nome} onChange={handle}
          placeholder="Ex: Queen, The Beatles..." className={`input-field ${errors.nome ? 'border-red-500' : ''}`} />
        {errors.nome && <p className="text-red-400 text-xs">{errors.nome}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">Gênero Principal *</label>
          <input name="generoPrincipal" value={form.generoPrincipal} onChange={handle}
            placeholder="Ex: Rock" className={`input-field ${errors.generoPrincipal ? 'border-red-500' : ''}`} />
          {errors.generoPrincipal && <p className="text-red-400 text-xs">{errors.generoPrincipal}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">País de Origem *</label>
          <input name="paisOrigem" value={form.paisOrigem} onChange={handle}
            placeholder="Ex: Reino Unido" className={`input-field ${errors.paisOrigem ? 'border-red-500' : ''}`} />
          {errors.paisOrigem && <p className="text-red-400 text-xs">{errors.paisOrigem}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Biografia</label>
        <textarea name="biografia" value={form.biografia} onChange={handle}
          placeholder="Escreva uma breve biografia..."
          rows={3}
          className="input-field resize-none"
        />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onClose} className="btn-secondary py-2 px-5 text-sm">
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="btn-primary py-2 px-5 text-sm flex items-center gap-2">
          {loading && <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />}
          Salvar
        </button>
      </div>
    </form>
  );
}

// Gera cor consistente a partir do nome
function stringToColor(str) {
  const colors = [
    'from-purple-600 to-purple-900',
    'from-blue-600 to-blue-900',
    'from-rose-600 to-rose-900',
    'from-amber-500 to-amber-800',
    'from-teal-500 to-teal-800',
    'from-spotify-green to-green-800',
    'from-indigo-600 to-indigo-900',
    'from-pink-500 to-pink-800',
  ];
  let hash = 0;
  for (const c of str) hash = c.charCodeAt(0) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function ArtistaCard({ artista, onEdit, onDelete, isAdmin }) {
  const gradient = stringToColor(artista.nome || '');
  return (
    <div className="glass-card group overflow-hidden card-hover">
      {/* Capa */}
      <div className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <Mic2 size={48} className="text-white opacity-40" />
        {/* Overlay ações admin */}
        {isAdmin && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              onClick={onEdit}
              className="bg-white/20 hover:bg-white/30 text-white p-2.5 rounded-full transition-all hover:scale-110"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={onDelete}
              className="bg-red-600/80 hover:bg-red-500 text-white p-2.5 rounded-full transition-all hover:scale-110"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-4">
        <h3 className="text-white font-bold truncate">{artista.nome}</h3>
        <p className="text-spotify-light-gray text-xs mt-1">{artista.generoPrincipal}</p>
        {artista.paisOrigem && (
          <div className="flex items-center gap-1 mt-2">
            <Globe size={11} className="text-spotify-gray" />
            <span className="text-spotify-gray text-xs">{artista.paisOrigem}</span>
          </div>
        )}
        {artista.biografia && (
          <p className="text-spotify-gray text-xs mt-2 line-clamp-2">{artista.biografia}</p>
        )}
      </div>
    </div>
  );
}

export default function ArtistasPage() {
  const { isAdmin } = useAuth();
  const [artistas, setArtistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await artistaService.listar();
      setArtistas(data);
    } catch {
      showToast('Erro ao carregar artistas.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = artistas.filter(a =>
    a.nome?.toLowerCase().includes(search.toLowerCase()) ||
    a.generoPrincipal?.toLowerCase().includes(search.toLowerCase()) ||
    a.paisOrigem?.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (dados) => {
    setSaving(true);
    try {
      await artistaService.criar(dados);
      showToast('Artista adicionado! 🎤', 'success');
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao criar artista.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (dados) => {
    setSaving(true);
    try {
      await artistaService.atualizar(editItem._id, dados);
      showToast('Artista atualizado! 🎤', 'success');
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
      await artistaService.deletar(deleteItem._id);
      showToast('Artista removido.', 'info');
      setDeleteItem(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao remover.', 'error');
    }
  };

  return (
    <AppLayout titulo="Artistas">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Artistas</h2>
          <p className="text-spotify-light-gray text-sm mt-1">{artistas.length} artistas registrados</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-spotify-light-gray" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar artistas..." className="input-field pl-9 py-2 text-sm w-56" />
          </div>
          {isAdmin() && (
            <button
              id="btn-add-artista"
              onClick={() => setModalOpen(true)}
              className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-spotify-light-gray">
          <Mic2 size={48} className="opacity-30" />
          <p>{search ? 'Nenhum artista encontrado.' : 'Nenhum artista cadastrado.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(a => (
            <ArtistaCard
              key={a._id}
              artista={a}
              isAdmin={isAdmin()}
              onEdit={() => setEditItem(a)}
              onDelete={() => setDeleteItem(a)}
            />
          ))}
        </div>
      )}

      {/* Modais */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="➕ Adicionar Artista">
        <ArtistaForm onSubmit={handleCreate} onClose={() => setModalOpen(false)} loading={saving} />
      </Modal>
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="✏️ Editar Artista">
        {editItem && (
          <ArtistaForm
            initial={{ nome: editItem.nome, generoPrincipal: editItem.generoPrincipal, biografia: editItem.biografia || '', paisOrigem: editItem.paisOrigem }}
            onSubmit={handleUpdate}
            onClose={() => setEditItem(null)}
            loading={saving}
          />
        )}
      </Modal>
      <ConfirmDialog
        isOpen={!!deleteItem}
        title="Remover artista"
        message={`Tem certeza que deseja remover "${deleteItem?.nome}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </AppLayout>
  );
}

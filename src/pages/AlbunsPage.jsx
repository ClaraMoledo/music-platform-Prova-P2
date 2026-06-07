import { useEffect, useState } from 'react';
import AppLayout from '../components/Layout/AppLayout';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { showToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { albumService } from '../services/albumService';
import { Plus, Pencil, Trash2, Disc3, Search, Hash } from 'lucide-react';

const EMPTY = { nome: '', anoLancamento: '', gravadora: '', numeroFaixas: '' };

function AlbumForm({ initial = EMPTY, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.nome.trim()) e.nome = 'Nome obrigatório';
    if (!form.anoLancamento || isNaN(form.anoLancamento)) e.anoLancamento = 'Ano inválido';
    if (!form.gravadora.trim()) e.gravadora = 'Gravadora obrigatória';
    if (!form.numeroFaixas || isNaN(form.numeroFaixas) || Number(form.numeroFaixas) < 1) e.numeroFaixas = 'Número de faixas inválido';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({ nome: form.nome, anoLancamento: Number(form.anoLancamento), gravadora: form.gravadora, numeroFaixas: Number(form.numeroFaixas) });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Nome do Álbum *</label>
        <input name="nome" value={form.nome} onChange={handle}
          placeholder="Ex: A Night at the Opera" className={`input-field ${errors.nome ? 'border-red-500' : ''}`} />
        {errors.nome && <p className="text-red-400 text-xs">{errors.nome}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">Ano de Lançamento *</label>
          <input name="anoLancamento" type="number" value={form.anoLancamento} onChange={handle}
            placeholder="Ex: 1975" className={`input-field ${errors.anoLancamento ? 'border-red-500' : ''}`} />
          {errors.anoLancamento && <p className="text-red-400 text-xs">{errors.anoLancamento}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">Nº de Faixas *</label>
          <input name="numeroFaixas" type="number" value={form.numeroFaixas} onChange={handle}
            placeholder="Ex: 12" className={`input-field ${errors.numeroFaixas ? 'border-red-500' : ''}`} />
          {errors.numeroFaixas && <p className="text-red-400 text-xs">{errors.numeroFaixas}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Gravadora *</label>
        <input name="gravadora" value={form.gravadora} onChange={handle}
          placeholder="Ex: EMI Records" className={`input-field ${errors.gravadora ? 'border-red-500' : ''}`} />
        {errors.gravadora && <p className="text-red-400 text-xs">{errors.gravadora}</p>}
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

function stringToGradient(str) {
  const gs = [
    'from-blue-700 to-indigo-900',
    'from-purple-700 to-purple-900',
    'from-rose-700 to-red-900',
    'from-teal-600 to-teal-900',
    'from-amber-600 to-orange-900',
    'from-spotify-green/80 to-green-900',
    'from-cyan-600 to-cyan-900',
    'from-fuchsia-600 to-fuchsia-900',
  ];
  let h = 0;
  for (const c of str) h = c.charCodeAt(0) + ((h << 5) - h);
  return gs[Math.abs(h) % gs.length];
}

function AlbumCard({ album, onEdit, onDelete, isAdmin }) {
  const gradient = stringToGradient(album.nome || '');
  return (
    <div className="glass-card group overflow-hidden card-hover">
      <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <Disc3 size={56} className="text-white opacity-30" />
        {isAdmin && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button onClick={onEdit} className="bg-white/20 hover:bg-white/30 text-white p-2.5 rounded-full transition-all hover:scale-110">
              <Pencil size={16} />
            </button>
            <button onClick={onDelete} className="bg-red-600/80 hover:bg-red-500 text-white p-2.5 rounded-full transition-all hover:scale-110">
              <Trash2 size={16} />
            </button>
          </div>
        )}
        {/* Ano badge */}
        <span className="absolute top-3 right-3 text-xs bg-black/60 text-white px-2 py-0.5 rounded-full">
          {album.anoLancamento}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-white font-bold text-sm truncate">{album.nome}</h3>
        <p className="text-spotify-light-gray text-xs mt-1 truncate">{album.gravadora}</p>
        <div className="flex items-center gap-1 mt-2">
          <Hash size={10} className="text-spotify-gray" />
          <span className="text-spotify-gray text-xs">{album.numeroFaixas} faixas</span>
        </div>
      </div>
    </div>
  );
}

export default function AlbunsPage() {
  const { isAdmin } = useAuth();
  const [albuns, setAlbuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await albumService.listar();
      setAlbuns(data);
    } catch {
      showToast('Erro ao carregar álbuns.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = albuns.filter(a =>
    a.nome?.toLowerCase().includes(search.toLowerCase()) ||
    a.gravadora?.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (dados) => {
    setSaving(true);
    try {
      await albumService.criar(dados);
      showToast('Álbum adicionado! 💿', 'success');
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao criar álbum.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (dados) => {
    setSaving(true);
    try {
      await albumService.atualizar(editItem._id, dados);
      showToast('Álbum atualizado! 💿', 'success');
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
      await albumService.deletar(deleteItem._id);
      showToast('Álbum removido.', 'info');
      setDeleteItem(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao remover.', 'error');
    }
  };

  return (
    <AppLayout titulo="Álbuns">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Álbuns</h2>
          <p className="text-spotify-light-gray text-sm mt-1">{albuns.length} álbuns disponíveis</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-spotify-light-gray" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar álbuns..." className="input-field pl-9 py-2 text-sm w-56" />
          </div>
          {isAdmin() && (
            <button
              id="btn-add-album"
              onClick={() => setModalOpen(true)}
              className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-spotify-light-gray">
          <Disc3 size={48} className="opacity-30" />
          <p>{search ? 'Nenhum álbum encontrado.' : 'Nenhum álbum cadastrado.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map(a => (
            <AlbumCard
              key={a._id}
              album={a}
              isAdmin={isAdmin()}
              onEdit={() => setEditItem(a)}
              onDelete={() => setDeleteItem(a)}
            />
          ))}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="➕ Adicionar Álbum">
        <AlbumForm onSubmit={handleCreate} onClose={() => setModalOpen(false)} loading={saving} />
      </Modal>
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="✏️ Editar Álbum">
        {editItem && (
          <AlbumForm
            initial={{ nome: editItem.nome, anoLancamento: editItem.anoLancamento, gravadora: editItem.gravadora, numeroFaixas: editItem.numeroFaixas }}
            onSubmit={handleUpdate}
            onClose={() => setEditItem(null)}
            loading={saving}
          />
        )}
      </Modal>
      <ConfirmDialog
        isOpen={!!deleteItem}
        title="Remover álbum"
        message={`Tem certeza que deseja remover "${deleteItem?.nome}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </AppLayout>
  );
}

import { useEffect, useState } from 'react';
import AppLayout from '../components/Layout/AppLayout';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { showToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { usePlayer } from '../contexts/PlayerContext';
import { musicaService } from '../services/musicaService';
import { Plus, Pencil, Trash2, Music, Search, Play } from 'lucide-react';

const EMPTY = { titulo: '', duracao: '', genero: '', anoLancamento: '' };

function MusicaForm({ initial = EMPTY, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.titulo.trim()) e.titulo = 'Título obrigatório';
    if (!form.duracao || isNaN(form.duracao) || Number(form.duracao) <= 0) e.duracao = 'Duração inválida (segundos)';
    if (!form.genero.trim()) e.genero = 'Gênero obrigatório';
    if (!form.anoLancamento || isNaN(form.anoLancamento)) e.anoLancamento = 'Ano inválido';
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit({
      titulo: form.titulo,
      duracao: Number(form.duracao),
      genero: form.genero,
      anoLancamento: Number(form.anoLancamento),
    });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Título *</label>
        <input name="titulo" value={form.titulo} onChange={handle}
          placeholder="Nome da música" className={`input-field ${errors.titulo ? 'border-red-500' : ''}`} />
        {errors.titulo && <p className="text-red-400 text-xs">{errors.titulo}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">Duração (seg) *</label>
          <input name="duracao" type="number" value={form.duracao} onChange={handle}
            placeholder="Ex: 354" className={`input-field ${errors.duracao ? 'border-red-500' : ''}`} />
          {errors.duracao && <p className="text-red-400 text-xs">{errors.duracao}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-spotify-light-gray text-sm font-medium">Ano *</label>
          <input name="anoLancamento" type="number" value={form.anoLancamento} onChange={handle}
            placeholder="Ex: 1975" className={`input-field ${errors.anoLancamento ? 'border-red-500' : ''}`} />
          {errors.anoLancamento && <p className="text-red-400 text-xs">{errors.anoLancamento}</p>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-spotify-light-gray text-sm font-medium">Gênero *</label>
        <input name="genero" value={form.genero} onChange={handle}
          placeholder="Ex: Rock, Pop, Jazz..." className={`input-field ${errors.genero ? 'border-red-500' : ''}`} />
        {errors.genero && <p className="text-red-400 text-xs">{errors.genero}</p>}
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

export default function MusicasPage() {
  const { isAdmin } = useAuth();
  const { play } = usePlayer();
  const [musicas, setMusicas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await musicaService.listar();
      setMusicas(data);
    } catch {
      showToast('Erro ao carregar músicas.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = musicas.filter(m =>
    m.titulo?.toLowerCase().includes(search.toLowerCase()) ||
    m.genero?.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = async (dados) => {
    setSaving(true);
    try {
      await musicaService.criar(dados);
      showToast('Música adicionada com sucesso! 🎵', 'success');
      setModalOpen(false);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao criar música.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (dados) => {
    setSaving(true);
    try {
      await musicaService.atualizar(editItem._id, dados);
      showToast('Música atualizada! 🎵', 'success');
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
      await musicaService.deletar(deleteItem._id);
      showToast('Música removida.', 'info');
      setDeleteItem(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.erro || 'Erro ao remover.', 'error');
    }
  };

  const formatDur = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <AppLayout titulo="Músicas">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white">Catálogo de Músicas</h2>
          <p className="text-spotify-light-gray text-sm mt-1">{musicas.length} faixas disponíveis</p>
        </div>
        <div className="flex gap-3">
          {/* Busca */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-spotify-light-gray" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar músicas..."
              className="input-field pl-9 py-2 text-sm w-56"
            />
          </div>
          {isAdmin() && (
            <button
              id="btn-add-musica"
              onClick={() => setModalOpen(true)}
              className="btn-primary py-2 px-4 text-sm flex items-center gap-2"
            >
              <Plus size={16} /> Adicionar
            </button>
          )}
        </div>
      </div>

      {/* Tabela */}
      <div className="glass-card overflow-hidden">
        {/* Cabeçalho */}
        <div className="grid grid-cols-12 gap-4 px-4 py-3 border-b border-white/5 text-spotify-gray text-xs font-bold uppercase tracking-widest">
          <div className="col-span-1">#</div>
          <div className="col-span-4">Título</div>
          <div className="col-span-2">Gênero</div>
          <div className="col-span-2">Ano</div>
          <div className="col-span-2">Duração</div>
          {isAdmin() && <div className="col-span-1 text-right">Ações</div>}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-spotify-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-spotify-light-gray">
            <Music size={48} className="opacity-30" />
            <p>{search ? 'Nenhuma música encontrada.' : 'Nenhuma música cadastrada.'}</p>
            {isAdmin() && !search && (
              <button onClick={() => setModalOpen(true)} className="text-spotify-green hover:underline text-sm">
                Adicionar primeira música
              </button>
            )}
          </div>
        ) : (
          <div>
            {filtered.map((m, i) => (
              <div
                key={m._id}
                className="table-row grid grid-cols-12 gap-4 px-4 py-3 items-center group"
              >
                <div className="col-span-1">
                  <span className="text-spotify-gray text-sm group-hover:hidden">{i + 1}</span>
                  <button
                    onClick={() => play(m)}
                    className="text-spotify-green hidden group-hover:block hover:text-spotify-green-light transition-colors p-1 rounded"
                    title="Tocar"
                  >
                    <Play size={14} fill="currentColor" />
                  </button>
                </div>
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-spotify-green/20 to-purple-600/20 rounded flex items-center justify-center flex-shrink-0">
                    <Music size={12} className="text-spotify-green" />
                  </div>
                  <span className="text-white text-sm font-medium truncate">{m.titulo}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-xs bg-white/10 text-spotify-light-gray px-2 py-0.5 rounded-full">{m.genero}</span>
                </div>
                <div className="col-span-2 text-spotify-light-gray text-sm">{m.anoLancamento}</div>
                <div className="col-span-2 text-spotify-light-gray text-sm">{formatDur(m.duracao)}</div>
                {isAdmin() && (
                  <div className="col-span-1 flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      id={`btn-edit-musica-${m._id}`}
                      onClick={() => setEditItem(m)}
                      className="text-spotify-light-gray hover:text-spotify-green p-1 rounded transition-colors"
                      title="Editar"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      id={`btn-delete-musica-${m._id}`}
                      onClick={() => setDeleteItem(m)}
                      className="text-spotify-light-gray hover:text-red-400 p-1 rounded transition-colors"
                      title="Remover"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal criar */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="➕ Adicionar Música">
        <MusicaForm onSubmit={handleCreate} onClose={() => setModalOpen(false)} loading={saving} />
      </Modal>

      {/* Modal editar */}
      <Modal isOpen={!!editItem} onClose={() => setEditItem(null)} title="✏️ Editar Música">
        {editItem && (
          <MusicaForm
            initial={{ titulo: editItem.titulo, duracao: editItem.duracao, genero: editItem.genero, anoLancamento: editItem.anoLancamento }}
            onSubmit={handleUpdate}
            onClose={() => setEditItem(null)}
            loading={saving}
          />
        )}
      </Modal>

      {/* Confirmar exclusão */}
      <ConfirmDialog
        isOpen={!!deleteItem}
        title="Remover música"
        message={`Tem certeza que deseja remover "${deleteItem?.titulo}"? Esta ação não pode ser desfeita.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteItem(null)}
      />
    </AppLayout>
  );
}

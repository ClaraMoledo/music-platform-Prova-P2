import api from './api';

export const musicaService = {
  // GET /api/musicas — Qualquer usuário logado
  listar: async () => {
    const response = await api.get('/api/musicas');
    return response.data;
  },

  // GET /api/musicas/:id
  obter: async (id) => {
    const response = await api.get(`/api/musicas/${id}`);
    return response.data;
  },

  // POST /api/musicas — Admin only
  criar: async (dados) => {
    const response = await api.post('/api/musicas', dados);
    return response.data;
  },

  // PUT /api/musicas/:id — Admin only
  atualizar: async (id, dados) => {
    const response = await api.put(`/api/musicas/${id}`, dados);
    return response.data;
  },

  // DELETE /api/musicas/:id — Admin only
  deletar: async (id) => {
    const response = await api.delete(`/api/musicas/${id}`);
    return response.data;
  },
};

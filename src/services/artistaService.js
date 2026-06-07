import api from './api';

export const artistaService = {
  // GET /api/artistas
  listar: async () => {
    const response = await api.get('/api/artistas');
    return response.data;
  },

  // GET /api/artistas/:id
  obter: async (id) => {
    const response = await api.get(`/api/artistas/${id}`);
    return response.data;
  },

  // POST /api/artistas — Admin only
  criar: async (dados) => {
    const response = await api.post('/api/artistas', dados);
    return response.data;
  },

  // PUT /api/artistas/:id — Admin only
  atualizar: async (id, dados) => {
    const response = await api.put(`/api/artistas/${id}`, dados);
    return response.data;
  },

  // DELETE /api/artistas/:id — Admin only
  deletar: async (id) => {
    const response = await api.delete(`/api/artistas/${id}`);
    return response.data;
  },
};

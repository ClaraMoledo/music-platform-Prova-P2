import api from './api';

export const albumService = {
  // GET /api/albuns
  listar: async () => {
    const response = await api.get('/api/albuns');
    return response.data;
  },

  // GET /api/albuns/:id
  obter: async (id) => {
    const response = await api.get(`/api/albuns/${id}`);
    return response.data;
  },

  // POST /api/albuns — Admin only
  criar: async (dados) => {
    const response = await api.post('/api/albuns', dados);
    return response.data;
  },

  // PUT /api/albuns/:id — Admin only
  atualizar: async (id, dados) => {
    const response = await api.put(`/api/albuns/${id}`, dados);
    return response.data;
  },

  // DELETE /api/albuns/:id — Admin only
  deletar: async (id) => {
    const response = await api.delete(`/api/albuns/${id}`);
    return response.data;
  },
};

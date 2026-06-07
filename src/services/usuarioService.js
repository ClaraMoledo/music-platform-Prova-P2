import api from './api';

export const usuarioService = {
  // GET /api/usuarios — Admin only
  listar: async () => {
    const response = await api.get('/api/usuarios');
    return response.data;
  },

  // GET /api/usuarios/:id
  obter: async (id) => {
    const response = await api.get(`/api/usuarios/${id}`);
    return response.data;
  },

  // PUT /api/usuarios/:id
  atualizar: async (id, dados) => {
    const response = await api.put(`/api/usuarios/${id}`, dados);
    return response.data;
  },

  // DELETE /api/usuarios/:id
  deletar: async (id) => {
    const response = await api.delete(`/api/usuarios/${id}`);
    return response.data;
  },
};

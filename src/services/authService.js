import api from './api';

export const authService = {
  // POST /api/auth/login
  login: async (email, senha) => {
    const response = await api.post('/api/auth/login', { email, senha });
    return response.data;
  },

  // POST /api/auth/registrar
  registrar: async (nome, email, senha, role = 'user') => {
    const response = await api.post('/api/auth/registrar', { nome, email, senha, role });
    return response.data;
  },
};

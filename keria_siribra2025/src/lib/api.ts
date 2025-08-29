import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ajouter automatiquement le token Django dans les requêtes
api.interceptors.request.use(
  (config) => {
    let token = localStorage.getItem('token');
    
    // En développement, utiliser le token par défaut si aucun token n'est stocké
    if (!token && process.env.NODE_ENV === 'development') {
      token = '76f134457c8cc585ac4754db08206f439b415faf'; // Token par défaut
      localStorage.setItem('token', token); // Stocker pour éviter de le redemander
    }
    
    if (token && config.headers) {
      config.headers.Authorization = `Token ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Gérer les erreurs globales
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl: string | undefined = error.config?.url;
    const isAuthEndpoint = typeof requestUrl === 'string' && requestUrl.includes('/auth/');
    const isOnAuthPage = typeof window !== 'undefined' && window.location.pathname.startsWith('/auth');

    if (status === 401) {
      // Nettoyer le stockage, mais éviter la redirection si on est déjà sur la page d'auth
      // ou si l'appel concerne un endpoint d'authentification (login/register/etc.)
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!isAuthEndpoint && !isOnAuthPage) {
        window.location.href = '/auth';
      }
    } else if (status === 403) {
      // Optionnel: éviter les popups bloquants
      // alert("Accès refusé. Vous n'avez pas les permissions nécessaires.");
      console.warn("Accès refusé (403)");
    }
    console.error('Erreur API :', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
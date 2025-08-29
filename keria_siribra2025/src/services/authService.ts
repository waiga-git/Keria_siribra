import api from '@/lib/api';
import API_ENDPOINTS from '@/config/endpoints';
import { AuthResponse, LoginData, RegisterData, AuthUser } from '@/config/types';

class AuthService {
  // Connexion
  async login(data: LoginData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, data);
    const { user, token } = response.data;
    
    // ✅ Sauvegarder token ET user
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    return response.data;
  }

  // Inscription
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(API_ENDPOINTS.AUTH.REGISTER, data);
    const { user, token } = response.data;
    
    // ✅ Sauvegarder token ET user
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    
    return response.data;
  }

  // Déconnexion
  async logout(): Promise<void> {
    try {
      await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    } finally {
      // ✅ Nettoyer token ET user
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  // Vérifier si l'utilisateur est connecté
  isAuthenticated(): boolean {
    return !!(localStorage.getItem('token') && localStorage.getItem('user'));
  }

  // Obtenir l'utilisateur actuel
  getCurrentUser(): AuthUser | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Obtenir le token actuel
  getCurrentToken(): string | null {
    return localStorage.getItem('token');
  }

  // Vérifier le statut de l'authentification
  async checkAuthStatus(): Promise<AuthUser | null> {
    try {
      const response = await api.get<{ user: AuthUser }>(API_ENDPOINTS.AUTH.ME);
      const user = response.data.user;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      // Si l'utilisateur n'est pas authentifié
      if (error.response?.status === 401) {
        this.logout();
        return null;
      }
      throw error;
    }
  }
}

export default new AuthService();

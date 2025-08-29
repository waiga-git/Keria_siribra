
import { createContext, useContext, useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { authService, AuthUser, LoginData, RegisterData } from '@/services';

type AuthContextType = {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const checkAuthStatus = async () => {
    try {
      const currentUser = await authService.checkAuthStatus();
      setUser(currentUser);
    } catch (error) {
      // En développement, utiliser l'utilisateur par défaut
      if (process.env.NODE_ENV === 'development') {
        const defaultUser: AuthUser = {
          id: 1,
          username: 'default_user',
          email: 'default@example.com',
          first_name: 'Utilisateur',
          last_name: 'Par Défaut'
        };
        setUser(defaultUser);
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Vérifier le statut d'authentification au chargement
    checkAuthStatus();
  }, []);

  const login = async (data: LoginData) => {
    try {
      const response = await authService.login(data);
      setUser(response.user);
      
      toast({
        title: "Connexion réussie !",
        description: "Bienvenue sur Kër IA !",
      });
    } catch (error: any) {
      toast({
        title: "Erreur de connexion",
        description: error.response?.data?.message || "Une erreur est survenue lors de la connexion",
        variant: "destructive",
      });
      throw error;
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await authService.register(data);
      setUser(response.user);
      
      toast({
        title: "Inscription réussie !",
        description: "Votre compte a été créé avec succès !",
      });
    } catch (error: any) {
      toast({
        title: "Erreur d'inscription",
        description: error.response?.data?.message || "Une erreur est survenue lors de l'inscription",
        variant: "destructive",
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
      
      toast({
        title: "Déconnexion réussie",
        description: "Vous êtes maintenant déconnecté(e).",
      });
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
      // Forcer la déconnexion même en cas d'erreur
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

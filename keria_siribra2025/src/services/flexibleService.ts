import api from '@/lib/api';
import { AllowAny, TypeUtils, FlexibleUser, FlexibleLesson, FlexibleGame } from '@/config/types';

// Service flexible utilisant allowAny pour une meilleure adaptabilité
class FlexibleService {
  
  // Méthode générique pour récupérer des données avec validation optionnelle
  async getData<T = AllowAny>(
    endpoint: string, 
    validate: boolean = false,
    requiredFields: string[] = []
  ): Promise<T> {
    try {
      const response = await api.get<AllowAny>(endpoint);
      const data = response.data;
      
      // Validation optionnelle
      if (validate && requiredFields.length > 0) {
        if (!TypeUtils.validateStructure(data, requiredFields)) {
          throw new Error(`Invalid data structure for endpoint: ${endpoint}`);
        }
      }
      
      return data as T;
    } catch (error) {
      console.error(`Error fetching data from ${endpoint}:`, error);
      throw error;
    }
  }
  
  // Méthode pour récupérer des utilisateurs avec validation flexible
  async getUsers(validate: boolean = false): Promise<FlexibleUser[]> {
    const requiredFields = validate ? ['id', 'email', 'first_name'] : ['id'];
    return this.getData<FlexibleUser[]>('/users/', validate, requiredFields);
  }
  
  // Méthode pour récupérer des leçons avec validation flexible
  async getLessons(validate: boolean = false): Promise<FlexibleLesson[]> {
    const requiredFields = validate ? ['id', 'title', 'content'] : ['id'];
    return this.getData<FlexibleLesson[]>('/lessons/', validate, requiredFields);
  }
  
  // Méthode pour récupérer des jeux avec validation flexible
  async getGames(validate: boolean = false): Promise<FlexibleGame[]> {
    const requiredFields = validate ? ['id', 'title', 'category'] : ['id'];
    return this.getData<FlexibleGame[]>('/games/', validate, requiredFields);
  }
  
  // Méthode pour récupérer des données avec filtres dynamiques
  async getDataWithFilters<T = AllowAny>(
    endpoint: string,
    filters: Record<string, AllowAny> = {},
    validate: boolean = false
  ): Promise<T> {
    try {
      const response = await api.get<AllowAny>(endpoint, { params: filters });
      const data = response.data;
      
      // Validation basique si activée
      if (validate && data) {
        if (!TypeUtils.hasProperty(data, 'id')) {
          console.warn('Data missing required id field');
        }
      }
      
      return data as T;
    } catch (error) {
      console.error(`Error fetching filtered data from ${endpoint}:`, error);
      throw error;
    }
  }
  
  // Méthode pour créer des données avec structure flexible
  async createData<T = AllowAny>(
    endpoint: string,
    data: AllowAny,
    validate: boolean = false
  ): Promise<T> {
    try {
      const response = await api.post<AllowAny>(endpoint, data);
      const result = response.data;
      
      // Validation basique de la réponse
      if (validate && result) {
        if (!TypeUtils.hasProperty(result, 'id')) {
          console.warn('Created data missing id field');
        }
      }
      
      return result as T;
    } catch (error) {
      console.error(`Error creating data at ${endpoint}:`, error);
      throw error;
    }
  }
  
  // Méthode pour mettre à jour des données avec structure flexible
  async updateData<T = AllowAny>(
    endpoint: string,
    id: number | string,
    data: AllowAny,
    validate: boolean = false
  ): Promise<T> {
    try {
      const response = await api.put<AllowAny>(`${endpoint}${id}/`, data);
      const result = response.data;
      
      // Validation basique de la réponse
      if (validate && result) {
        if (!TypeUtils.hasProperty(result, 'id')) {
          console.warn('Updated data missing id field');
        }
      }
      
      return result as T;
    } catch (error) {
      console.error(`Error updating data at ${endpoint}${id}/:`, error);
      throw error;
    }
  }
  
  // Méthode pour supprimer des données
  async deleteData(endpoint: string, id: number | string): Promise<void> {
    try {
      await api.delete(`${endpoint}${id}/`);
    } catch (error) {
      console.error(`Error deleting data at ${endpoint}${id}/:`, error);
      throw error;
    }
  }
  
  // Méthode pour gérer les réponses d'API avec structure variable
  async handleApiResponse<T = AllowAny>(
    endpoint: string,
    options: {
      validate?: boolean;
      requiredFields?: string[];
      transform?: (data: AllowAny) => T;
      fallback?: T;
    } = {}
  ): Promise<T> {
    try {
      const {
        validate = false,
        requiredFields = [],
        transform,
        fallback
      } = options;
      
      const response = await api.get<AllowAny>(endpoint);
      let data = response.data;
      
      // Validation si demandée
      if (validate && requiredFields.length > 0) {
        if (!TypeUtils.validateStructure(data, requiredFields)) {
          if (fallback !== undefined) {
            console.warn(`Validation failed for ${endpoint}, using fallback`);
            return fallback;
          }
          throw new Error(`Invalid data structure for endpoint: ${endpoint}`);
        }
      }
      
      // Transformation si fournie
      if (transform) {
        data = transform(data);
      }
      
      return data as T;
    } catch (error) {
      console.error(`Error handling API response from ${endpoint}:`, error);
      
      // Retourner le fallback si disponible
      if (options.fallback !== undefined) {
        console.warn(`Using fallback data for ${endpoint}`);
        return options.fallback;
      }
      
      throw error;
    }
  }
  
  // Méthode pour gérer les erreurs de manière flexible
  handleError(error: AllowAny, context: string = 'Unknown'): {
    message: string;
    code?: string;
    details?: AllowAny;
    recoverable: boolean;
  } {
    const errorInfo = {
      message: 'An error occurred',
      code: undefined,
      details: undefined,
      recoverable: true
    };
    
    try {
      if (error && typeof error === 'object') {
        // Extraire les informations d'erreur de manière flexible
        errorInfo.message = TypeUtils.getProperty(error, 'message', errorInfo.message);
        errorInfo.code = TypeUtils.getProperty(error, 'code', errorInfo.code);
        errorInfo.details = TypeUtils.getProperty(error, 'details', errorInfo.details);
        
        // Déterminer si l'erreur est récupérable
        const status = TypeUtils.getProperty(error, 'response.status', 500);
        errorInfo.recoverable = status < 500; // Erreurs 4xx sont récupérables
      }
    } catch (parseError) {
      console.warn(`Error parsing error object in ${context}:`, parseError);
    }
    
    return errorInfo;
  }
}

export default new FlexibleService();

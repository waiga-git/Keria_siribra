import api from '@/lib/api';

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon_url?: string;
  color: string;
  parent_id?: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryWithCounts extends Category {
  lessons_count: number;
  games_count: number;
  quizzes_count: number;
}

export interface CreateCategoryData {
  name: string;
  slug: string;
  description: string;
  icon_url?: string;
  color: string;
  parent_id?: number;
}

export interface CategoryTree extends Category {
  children: CategoryTree[];
  lessons_count: number;
  games_count: number;
  quizzes_count: number;
}

class CategoryService {
  // Obtenir toutes les catégories
  async getAllCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>('/categories/');
    return response.data;
  }

  // Obtenir une catégorie par ID
  async getCategoryById(id: number): Promise<Category> {
    const response = await api.get<Category>(`/categories/${id}/`);
    return response.data;
  }

  // Obtenir une catégorie par slug
  async getCategoryBySlug(slug: string): Promise<Category> {
    const response = await api.get<Category>(`/categories/slug/${slug}/`);
    return response.data;
  }

  // Obtenir les catégories avec compteurs
  async getCategoriesWithCounts(): Promise<CategoryWithCounts[]> {
    const response = await api.get<CategoryWithCounts[]>('/categories/with-counts/');
    return response.data;
  }

  // Obtenir l'arbre des catégories
  async getCategoryTree(): Promise<CategoryTree[]> {
    const response = await api.get<CategoryTree[]>('/categories/tree/');
    return response.data;
  }

  // Obtenir les catégories parentes (niveau 0)
  async getParentCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>('/categories/parents/');
    return response.data;
  }

  // Obtenir les sous-catégories d'une catégorie
  async getSubCategories(parentId: number): Promise<Category[]> {
    const response = await api.get<Category[]>(`/categories/${parentId}/children/`);
    return response.data;
  }

  // Obtenir les leçons d'une catégorie
  async getCategoryLessons(categoryId: number, limit?: number): Promise<{
    category: Category;
    lessons: any[]; // Utiliser l'interface Lesson du lessonService
    total_count: number;
  }> {
    const response = await api.get<{
      category: Category;
      lessons: any[];
      total_count: number;
    }>(`/categories/${categoryId}/lessons/`, {
      params: { limit }
    });
    return response.data;
  }

  // Obtenir les jeux d'une catégorie
  async getCategoryGames(categoryId: number, limit?: number): Promise<{
    category: Category;
    games: any[]; // Utiliser l'interface Game du gameService
    total_count: number;
  }> {
    const response = await api.get<{
      category: Category;
      games: any[];
      total_count: number;
    }>(`/categories/${categoryId}/games/`, {
      params: { limit }
    });
    return response.data;
  }

  // Obtenir les quiz d'une catégorie
  async getCategoryQuizzes(categoryId: number, limit?: number): Promise<{
    category: Category;
    quizzes: any[]; // Utiliser l'interface Quiz du quizService
    total_count: number;
  }> {
    const response = await api.get<{
      category: Category;
      quizzes: any[];
      total_count: number;
    }>(`/categories/${categoryId}/quizzes/`, {
      params: { limit }
    });
    return response.data;
  }

  // Créer une nouvelle catégorie (admin seulement)
  async createCategory(data: CreateCategoryData): Promise<Category> {
    const response = await api.post<Category>('/categories/', data);
    return response.data;
  }

  // Mettre à jour une catégorie (admin seulement)
  async updateCategory(id: number, data: Partial<CreateCategoryData>): Promise<Category> {
    const response = await api.put<Category>(`/categories/${id}/`, data);
    return response.data;
  }

  // Supprimer une catégorie (admin seulement)
  async deleteCategory(id: number): Promise<void> {
    await api.delete(`/categories/${id}/`);
  }

  // Rechercher des catégories
  async searchCategories(query: string): Promise<Category[]> {
    const response = await api.get<Category[]>(`/categories/search/?q=${encodeURIComponent(query)}`);
    return response.data;
  }

  // Obtenir les catégories populaires
  async getPopularCategories(limit: number = 10): Promise<CategoryWithCounts[]> {
    const response = await api.get<CategoryWithCounts[]>(`/categories/popular/?limit=${limit}`);
    return response.data;
  }

  // Obtenir les statistiques des catégories
  async getCategoryStats(): Promise<{
    total_categories: number;
    total_parent_categories: number;
    total_sub_categories: number;
    most_popular_category: CategoryWithCounts;
    least_popular_category: CategoryWithCounts;
    categories_with_most_content: CategoryWithCounts[];
  }> {
    const response = await api.get('/categories/stats/');
    return response.data;
  }

  // Reorganiser l'ordre des catégories (admin seulement)
  async reorderCategories(categoryIds: number[]): Promise<void> {
    await api.post('/categories/reorder/', { category_ids: categoryIds });
  }

  // Déplacer une catégorie vers un autre parent (admin seulement)
  async moveCategory(categoryId: number, newParentId: number | null): Promise<void> {
    await api.post(`/categories/${categoryId}/move/`, { new_parent_id: newParentId });
  }

  // Obtenir les catégories suggérées pour un utilisateur
  async getSuggestedCategories(userId: number): Promise<CategoryWithCounts[]> {
    const response = await api.get<CategoryWithCounts[]>(`/categories/suggested/${userId}/`);
    return response.data;
  }

  // Marquer une catégorie comme favorite pour un utilisateur
  async toggleFavoriteCategory(categoryId: number): Promise<{
    is_favorite: boolean;
    message: string;
  }> {
    const response = await api.post(`/categories/${categoryId}/toggle-favorite/`);
    return response.data;
  }

  // Obtenir les catégories favorites d'un utilisateur
  async getFavoriteCategories(): Promise<CategoryWithCounts[]> {
    const response = await api.get<CategoryWithCounts[]>('/categories/favorites/');
    return response.data;
  }
}

export default new CategoryService();

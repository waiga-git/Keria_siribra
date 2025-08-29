import { useState, useEffect } from 'react';
import { Search, X, Filter, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

interface SearchFilters {
  query: string;
  category?: string;
  difficulty?: string;
  minAge?: number;
  maxAge?: number;
}

interface SearchComponentProps {
  onSearch: (filters: SearchFilters) => void;
  onClear: () => void;
  categories: string[];
  difficulties: string[];
  searchType: 'lessons' | 'games';
  loading?: boolean;
}

const SearchComponent = ({ 
  onSearch, 
  onClear, 
  categories, 
  difficulties, 
  searchType,
  loading = false 
}: SearchComponentProps) => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    difficulty: '',
    minAge: undefined,
    maxAge: undefined
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  useEffect(() => {
    // Déclencher la recherche automatiquement après un délai
    const timeoutId = setTimeout(() => {
      if (filters.query || filters.category || filters.difficulty || filters.minAge || filters.maxAge) {
        onSearch(filters);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [filters, onSearch]);

  const handleInputChange = (field: keyof SearchFilters, value: string | number | undefined) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleClear = () => {
    setFilters({
      query: '',
      category: '',
      difficulty: '',
      minAge: undefined,
      maxAge: undefined
    });
    onClear();
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Débutant';
      case 'intermediate': return 'Intermédiaire';
      case 'advanced': return 'Avancé';
      default: return difficulty;
    }
  };

  const getCategoryLabel = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      'introduction': 'Introduction',
      'machine-learning': 'Apprentissage Machine',
      'neural-networks': 'Réseaux de Neurones',
      'practical': 'Pratique',
      'ethics': 'Éthique',
      'computer-vision': 'Vision par Ordinateur',
      'creativity': 'Créativité',
      'nlp': 'Traitement du Langage',
      'classification': 'Classification',
      'recognition': 'Reconnaissance',
      'programming': 'Programmation',
      'detective': 'Enquête',
      'racing': 'Course',
      'music': 'Musique',
      'puzzle': 'Puzzle',
      'strategy': 'Stratégie'
    };
    return categoryMap[category] || category;
  };

  const hasActiveFilters = filters.query || filters.category || filters.difficulty || filters.minAge || filters.maxAge;

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Barre de recherche principale */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              placeholder={`Rechercher des ${searchType === 'lessons' ? 'leçons' : 'jeux'}...`}
              value={filters.query}
              onChange={(e) => handleInputChange('query', e.target.value)}
              className="pl-10 pr-4"
            />
            {filters.query && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                onClick={() => handleInputChange('query', '')}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Filtres avancés */}
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-kid-blue hover:text-blue-600"
            >
              <Filter className="h-4 w-4 mr-2" />
              {showAdvanced ? 'Masquer' : 'Afficher'} les filtres
            </Button>

            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                className="text-gray-600 hover:text-gray-800"
              >
                <X className="h-4 w-4 mr-2" />
                Effacer les filtres
              </Button>
            )}
          </div>

          {showAdvanced && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
              {/* Catégorie */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie
                </label>
                <Select
                  value={filters.category}
                  onValueChange={(value) => handleInputChange('category', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Toutes les catégories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Toutes les catégories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {getCategoryLabel(category)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Difficulté */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulté
                </label>
                <Select
                  value={filters.difficulty}
                  onValueChange={(value) => handleInputChange('difficulty', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tous les niveaux" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Tous les niveaux</SelectItem>
                    {difficulties.map((difficulty) => (
                      <SelectItem key={difficulty} value={difficulty}>
                        {getDifficultyLabel(difficulty)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Âge minimum (pour les jeux) */}
              {searchType === 'games' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Âge minimum
                  </label>
                  <Select
                    value={filters.minAge?.toString() || ''}
                    onValueChange={(value) => handleInputChange('minAge', value ? parseInt(value) : undefined)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tous âges" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Tous âges</SelectItem>
                      {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((age) => (
                        <SelectItem key={age} value={age.toString()}>
                          {age} ans et +
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Âge maximum (pour les jeux) */}
              {searchType === 'games' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Âge maximum
                  </label>
                  <Select
                    value={filters.maxAge?.toString() || ''}
                    onValueChange={(value) => handleInputChange('maxAge', value ? parseInt(value) : undefined)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tous âges" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Tous âges</SelectItem>
                      {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((age) => (
                        <SelectItem key={age} value={age.toString()}>
                          Jusqu'à {age} ans
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
              </div>
              )}
            </div>
          )}

          {/* Filtres actifs */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 pt-2">
              {filters.query && (
                <Badge variant="secondary" className="bg-kid-blue/20 text-kid-blue">
                  Recherche: "{filters.query}"
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-2 hover:bg-kid-blue/30"
                    onClick={() => handleInputChange('query', '')}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              
              {filters.category && (
                <Badge variant="secondary" className="bg-kid-green/20 text-kid-green">
                  Catégorie: {getCategoryLabel(filters.category)}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-2 hover:bg-kid-green/30"
                    onClick={() => handleInputChange('category', '')}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              
              {filters.difficulty && (
                <Badge variant="secondary" className="bg-kid-yellow/20 text-kid-yellow">
                  Niveau: {getDifficultyLabel(filters.difficulty)}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-2 hover:bg-kid-yellow/30"
                    onClick={() => handleInputChange('difficulty', '')}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              
              {filters.minAge && (
                <Badge variant="secondary" className="bg-kid-purple/20 text-kid-purple">
                  Âge min: {filters.minAge} ans
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-2 hover:bg-kid-purple/30"
                    onClick={() => handleInputChange('minAge', undefined)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
              
              {filters.maxAge && (
                <Badge variant="secondary" className="bg-kid-purple/20 text-kid-purple">
                  Âge max: {filters.maxAge} ans
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0 ml-2 hover:bg-kid-purple/30"
                    onClick={() => handleInputChange('maxAge', undefined)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
            </div>
          )}

          {/* Indicateur de chargement */}
          {loading && (
            <div className="flex items-center justify-center py-4">
              <Loader2 className="h-5 w-5 animate-spin text-kid-blue mr-2" />
              <span className="text-gray-600">Recherche en cours...</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchComponent;

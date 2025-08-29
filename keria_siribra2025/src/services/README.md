# Services API - Kër IA

Ce dossier contient tous les services pour interagir avec votre backend Django via l'API REST.

## Structure des Services

### 🔐 AuthService (`authService.ts`)
Gère l'authentification des utilisateurs.

**Fonctionnalités :**
- Connexion/Inscription
- Déconnexion
- Vérification du statut d'authentification
- Gestion des tokens
- Rafraîchissement des tokens

**Utilisation :**
```typescript
import { authService } from '@/services';

// Connexion
const user = await authService.login({ email, password });

// Inscription
const newUser = await authService.register({ email, password, first_name, last_name });

// Vérifier si connecté
if (authService.isAuthenticated()) {
  // Utilisateur connecté
}

// Déconnexion
await authService.logout();
```

### 📚 LessonService (`lessonService.ts`)
Gère les leçons d'IA.

**Fonctionnalités :**
- Récupération des leçons
- Filtrage par catégorie/difficulté
- Recherche de leçons
- Gestion du progrès
- Statistiques

**Utilisation :**
```typescript
import { lessonService } from '@/services';

// Toutes les leçons
const lessons = await lessonService.getAllLessons();

// Leçon par ID
const lesson = await lessonService.getLessonById(1);

// Leçons par catégorie
const mlLessons = await lessonService.getLessonsByCategory('machine-learning');

// Recherche
const results = await lessonService.searchLessons('réseaux de neurones');
```

### 🎮 GameService (`gameService.ts`)
Gère les jeux éducatifs.

**Fonctionnalités :**
- Récupération des jeux
- Filtrage par âge/difficulté
- Soumission des scores
- Statistiques de jeu
- Jeux populaires/récents

**Utilisation :**
```typescript
import { gameService } from '@/services';

// Tous les jeux
const games = await gameService.getAllGames();

// Jeux par tranche d'âge
const gamesForKids = await gameService.getGamesByAgeRange(6, 9);

// Soumettre un score
await gameService.submitGameScore(gameId, score, maxScore, timeSpent);

// Statistiques
const stats = await gameService.getGameStats();
```

### 🧠 QuizService (`quizService.ts`)
Gère les quiz et évaluations.

**Fonctionnalités :**
- Récupération des quiz
- Questions et réponses
- Soumission des réponses
- Historique des tentatives
- Statistiques

**Utilisation :**
```typescript
import { quizService } from '@/services';

// Quiz avec questions
const { quiz, questions } = await quizService.getQuizWithQuestions(quizId);

// Soumettre des réponses
const attempt = await quizService.submitQuizAnswers(quizId, answers);

// Meilleure tentative
const bestAttempt = await quizService.getBestQuizAttempt(quizId);
```

### 👤 UserService (`userService.ts`)
Gère les profils utilisateurs et préférences.

**Fonctionnalités :**
- Profil utilisateur
- Mise à jour du profil
- Statistiques personnelles
- Réalisations et badges
- Objectifs d'apprentissage
- Préférences de notification

**Utilisation :**
```typescript
import { userService } from '@/services';

// Profil complet
const profile = await userService.getUserProfile();

// Mettre à jour le profil
await userService.updateProfile({ bio: 'Nouvelle bio' });

// Statistiques
const stats = await userService.getUserStats();

// Réalisations
const achievements = await userService.getUserAchievements();
```

## Hooks Personnalisés

### `useApi<T>`
Hook générique pour gérer les appels API avec état de chargement et gestion d'erreurs.

```typescript
import { useApi } from '@/hooks/useApi';

const MyComponent = () => {
  const { data, loading, error, execute } = useApi(lessonService.getAllLessons);

  useEffect(() => {
    execute();
  }, [execute]);

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return <div>{data?.map(lesson => <LessonCard key={lesson.id} lesson={lesson} />)}</div>;
};
```

### `useApiList<T>`
Hook spécialisé pour les listes avec pagination.

```typescript
import { useApiList } from '@/hooks/useApi';

const MyListComponent = () => {
  const { data, loading, error, loadMore, hasMore } = useApiList(lessonService.getAllLessons);

  return (
    <div>
      {data?.map(item => <Item key={item.id} item={item} />)}
      {hasMore && (
        <Button onClick={loadMore} disabled={loading}>
          Charger plus
        </Button>
      )}
    </div>
  );
};
```

### `useApiCrud<T>`
Hook pour les opérations CRUD.

```typescript
import { useApiCrud } from '@/hooks/useApi';

const MyCrudComponent = () => {
  const { create, update, remove, getById, data, loading } = useApiCrud({
    create: lessonService.createLesson,
    update: lessonService.updateLesson,
    delete: lessonService.deleteLesson,
    getById: lessonService.getLessonById,
  });

  const handleCreate = async () => {
    await create({ title: 'Nouvelle leçon', description: '...' });
  };

  return (
    <div>
      <Button onClick={handleCreate} disabled={loading}>
        Créer
      </Button>
    </div>
  );
};
```

## Configuration

### Base URL
L'API est configurée pour pointer vers votre backend Django à `http://127.0.0.1:8000/api`.

### Authentification
Les tokens Django sont automatiquement ajoutés aux en-têtes de toutes les requêtes via les intercepteurs Axios.

### Gestion des Erreurs
- **401 Unauthorized** : Redirection automatique vers `/auth`
- **403 Forbidden** : Affichage d'un avertissement
- **404 Not Found** : Gestion gracieuse des ressources manquantes
- **500+ Server Error** : Affichage des messages d'erreur du serveur

## Types TypeScript

Tous les services exportent leurs types TypeScript correspondants :

```typescript
import { 
  Lesson, 
  Game, 
  Quiz, 
  User, 
  UserProfile 
} from '@/services';
```

## Exemples d'Intégration

### Page de Leçons
```typescript
import { useApi } from '@/hooks/useApi';
import { lessonService } from '@/services';

const LessonsPage = () => {
  const { data: lessons, loading, error, execute } = useApi(lessonService.getAllLessons);

  useEffect(() => {
    execute();
  }, [execute]);

  // Rendu conditionnel basé sur l'état
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={execute} />;

  return <LessonsGrid lessons={lessons || []} />;
};
```

### Formulaire d'Authentification
```typescript
import { authService } from '@/services';

const handleLogin = async (credentials: LoginData) => {
  try {
    const user = await authService.login(credentials);
    // Redirection après connexion réussie
    navigate('/');
  } catch (error) {
    // Gestion des erreurs
    showError(error.message);
  }
};
```

## Bonnes Pratiques

1. **Gestion d'État** : Utilisez les hooks `useApi` pour gérer l'état des appels API
2. **Gestion d'Erreurs** : Toujours gérer les erreurs et afficher des messages appropriés
3. **États de Chargement** : Affichez des indicateurs de chargement pour une meilleure UX
4. **Validation** : Validez les données côté client avant l'envoi
5. **Types** : Utilisez les types TypeScript pour une meilleure sécurité du code

## Support

Pour toute question ou problème avec les services API, consultez :
- La documentation de votre backend Django
- Les types TypeScript dans chaque service
- Les exemples d'utilisation dans les composants

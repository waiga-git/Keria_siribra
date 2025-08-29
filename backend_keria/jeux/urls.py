from django.urls import path
from .views import (
    JeuListCreateView, JeuDetailView, JeuScoreListView, TopScoresView,
    submit_score, search_jeux,
    AnimalQuizGameListView, AnimalQuizGameDetailView, AnimalQuestionListView,
    start_animal_game_session, update_animal_game_session,
    get_user_animal_game_sessions, get_animal_game_leaderboard,
    ColorMemoryGameListView, ColorMemoryGameDetailView,
    start_color_memory_session, update_color_memory_session,
    ShapePuzzleGameListView, ShapePuzzleGameDetailView,
    start_puzzle_session, update_puzzle_session,
    AvatarCreatorGameListView, AvatarCreatorGameDetailView,
    start_avatar_session, update_avatar_session
)

urlpatterns = [
    # Gestion des jeux
    path('', JeuListCreateView.as_view(), name='jeu-list-create'),
    path('<int:pk>/', JeuDetailView.as_view(), name='jeu-detail'),
    
    # Scores
    path('<int:jeu_id>/scores/', JeuScoreListView.as_view(), name='jeu-scores'),
    path('<int:jeu_id>/top-scores/', TopScoresView.as_view(), name='jeu-top-scores'),
    path('<int:jeu_id>/submit-score/', submit_score, name='submit-score'),
    
    # Recherche
    path('search/', search_jeux, name='search-jeux'),
    
    # Jeux d'animaux
    path('animal-quiz-games/', AnimalQuizGameListView.as_view(), name='animal-quiz-game-list'),
    path('animal-quiz-games/<int:pk>/', AnimalQuizGameDetailView.as_view(), name='animal-quiz-game-detail'),
    path('animal-quiz-games/<int:game_id>/questions/', AnimalQuestionListView.as_view(), name='animal-question-list'),
    path('animal-quiz-games/<int:game_id>/start-session/', start_animal_game_session, name='start-animal-game-session'),
    path('animal-game-sessions/<int:session_id>/update/', update_animal_game_session, name='update-animal-game-session'),
    path('animal-game-sessions/user/', get_user_animal_game_sessions, name='user-animal-game-sessions'),
    path('animal-quiz-games/<int:game_id>/leaderboard/', get_animal_game_leaderboard, name='animal-game-leaderboard'),
    
    # Jeu de mémoire des couleurs
    path('color-memory-games/', ColorMemoryGameListView.as_view(), name='color-memory-game-list'),
    path('color-memory-games/<int:pk>/', ColorMemoryGameDetailView.as_view(), name='color-memory-game-detail'),
    path('color-memory-games/<int:game_id>/start-session/', start_color_memory_session, name='start-color-memory-session'),
    path('color-memory-sessions/<int:session_id>/update/', update_color_memory_session, name='update-color-memory-session'),
    
    # Puzzle des formes
    path('shape-puzzle-games/', ShapePuzzleGameListView.as_view(), name='shape-puzzle-game-list'),
    path('shape-puzzle-games/<int:pk>/', ShapePuzzleGameDetailView.as_view(), name='shape-puzzle-game-detail'),
    path('shape-puzzle-games/<int:game_id>/start-session/', start_puzzle_session, name='start-puzzle-session'),
    path('puzzle-sessions/<int:session_id>/update/', update_puzzle_session, name='update-puzzle-session'),
    
    # Créateur d'avatar
    path('avatar-creator-games/', AvatarCreatorGameListView.as_view(), name='avatar-creator-game-list'),
    path('avatar-creator-games/<int:pk>/', AvatarCreatorGameDetailView.as_view(), name='avatar-creator-game-detail'),
    path('avatar-creator-games/<int:game_id>/start-session/', start_avatar_session, name='start-avatar-session'),
    path('avatar-sessions/<int:session_id>/update/', update_avatar_session, name='update-avatar-session'),
]

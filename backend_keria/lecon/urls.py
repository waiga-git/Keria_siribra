from django.urls import path
from .views import (
    LessonListCreateView, LessonDetailView, LessonContentView, LessonProgressView,
    LessonSectionView, QuizView, QuizDetailView, GameView, GameDetailView,
    ExerciseView, ExerciseDetailView
)

urlpatterns = [
    # URLs principales des leçons
    path('lessons/', LessonListCreateView.as_view(), name='lesson-list-create'),
    path('lessons/<int:pk>/', LessonDetailView.as_view(), name='lesson-detail'),
    path('lessons/<int:lesson_id>/content/', LessonContentView.as_view(), name='lesson-content'),
    path('lessons/<int:pk>/progress/', LessonProgressView.as_view(), name='lesson-progress'),
    
    # URLs pour les sections
    path('sections/', LessonSectionView.as_view(), name='section-list-create'),
    
    # URLs pour les quiz
    path('quizzes/', QuizView.as_view(), name='quiz-list-create'),
    path('quizzes/<int:pk>/', QuizDetailView.as_view(), name='quiz-detail'),
    
    # URLs pour les jeux
    path('games/', GameView.as_view(), name='game-list-create'),
    path('games/<int:pk>/', GameDetailView.as_view(), name='game-detail'),
    
    # URLs pour les exercices
    path('exercises/', ExerciseView.as_view(), name='exercise-list-create'),
    path('exercises/<int:pk>/', ExerciseDetailView.as_view(), name='exercise-detail'),
]

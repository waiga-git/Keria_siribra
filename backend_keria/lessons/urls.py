from django.urls import path
from . import views

urlpatterns = [
    # Lister toutes les leçons
    path('lessons/', views.get_all_lessons, name='get_all_lessons'),
    
    # Créer une nouvelle leçon
    path('lessons/create/', views.create_lesson, name='create_lesson'),
    
    # Récupérer les détails complets d'une leçon
    path('lesson/<int:lesson_id>/', views.get_lesson_detail, name='get_lesson_detail'),
    
    # Marquer un élément de leçon comme terminé
    path('lesson/complete/', views.complete_lesson_item, name='complete_lesson_item'),
    
    # Récupérer la progression d'un utilisateur sur une leçon
    path('lesson/<int:lesson_id>/progress/', views.get_user_lesson_progress, name='get_user_lesson_progress'),
    
    # Créer du contenu pour les leçons
    path('chapters/create/', views.create_chapter, name='create_chapter'),
    path('quiz/create/', views.create_quiz, name='create_quiz'),
    path('exercises/create/', views.create_exercise, name='create_exercise'),
]

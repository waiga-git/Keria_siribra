from django.urls import path
from . import views

urlpatterns = [
    # ===== VUES POUR CRÉER ET GÉRER LE CONTENU DES LEÇONS =====
    path('lesson/<int:lesson_id>/content/create/', views.create_lesson_content, name='create-lesson-content'),
    path('lesson/<int:lesson_id>/content/', views.manage_lesson_content, name='manage-lesson-content'),
    path('lesson/<int:lesson_id>/chapter/add/', views.add_chapter, name='add-chapter'),
    path('chapter/<int:chapter_id>/', views.manage_chapter, name='manage-chapter'),
    path('lesson/<int:lesson_id>/quiz/create/', views.create_quiz, name='create-quiz'),
    path('lesson/<int:lesson_id>/exercise/create/', views.create_exercise, name='create-exercise'),
    path('lesson/<int:lesson_id>/game/create/', views.create_game, name='create-game'),
    
    # ===== VUE POUR RÉCUPÉRER LE CONTENU COMPLET =====
    path('lesson/<int:lesson_id>/content/display/', views.get_lesson_content, name='get-lesson-content'),
]
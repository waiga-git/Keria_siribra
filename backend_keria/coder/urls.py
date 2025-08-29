from django.urls import path
from .views import (
    CodeExerciseListView, CodeExerciseDetailView, CodeSubmissionListView,
    ExerciseSubmissionListView, execute_code, submit_solution, code_draft, exercise_stats
)

urlpatterns = [
    # Gestion des exercices
    path('exercises/', CodeExerciseListView.as_view(), name='exercise-list-create'),
    path('exercises/<int:pk>/', CodeExerciseDetailView.as_view(), name='exercise-detail'),
    
    # Exécution et soumission
    path('execute/', execute_code, name='execute-code'),
    path('exercises/<int:exercise_id>/submit/', submit_solution, name='submit-solution'),
    
    # Soumissions
    path('submissions/', CodeSubmissionListView.as_view(), name='user-submissions'),
    path('exercises/<int:exercise_id>/submissions/', ExerciseSubmissionListView.as_view(), name='exercise-submissions'),
    
    # Brouillons
    path('exercises/<int:exercise_id>/draft/', code_draft, name='code-draft'),
    
    # Statistiques
    path('exercises/<int:exercise_id>/stats/', exercise_stats, name='exercise-stats'),
]

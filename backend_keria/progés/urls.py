from django.urls import path
from . import views

urlpatterns = [
    path('progress/', views.get_user_progress, name='get_user_progress'),
    path('progress/complete-lesson/', views.complete_lesson, name='complete_lesson'),
    path('progress/complete-game/', views.complete_game, name='complete_game'),
    path('progress/track-activity/', views.track_activity, name='track_activity'),
    path('progress/update/', views.update_user_progress, name='update_user_progress'),
    path('progress/reset/', views.reset_progress, name='reset_progress'),
]

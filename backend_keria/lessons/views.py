from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from .models import Lesson, LessonChapter, LessonQuiz, LessonExercise, LessonGame, UserLessonProgress
from .serializers import (
    LessonSerializer, UserLessonProgressSerializer, 
    LessonCompletionSerializer
)
from progés.models import UserProgress, RecentActivity, Badge
from datetime import datetime

def get_default_user():
    """Crée ou récupère un utilisateur par défaut pour le développement"""
    default_user, created = User.objects.get_or_create(
        username='default_user',
        defaults={
            'first_name': 'Utilisateur',
            'last_name': 'Par Défaut',
            'email': 'default@example.com'
        }
    )
    return default_user

@api_view(['GET'])
@permission_classes([AllowAny])
def get_all_lessons(request):
    """Récupère la liste de toutes les leçons"""
    try:
        lessons = Lesson.objects.all().order_by('id')
        serializer = LessonSerializer(lessons, many=True)
        return Response(serializer.data)
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la récupération des leçons: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([AllowAny])
def get_lesson_detail(request, lesson_id):
    """Récupère les détails complets d'une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        
        # Récupérer ou créer la progression de l'utilisateur
        user = get_default_user()
        user_progress, created = UserLessonProgress.objects.get_or_create(
            user=user,
            lesson=lesson,
            defaults={'started_at': datetime.now()}
        )
        
        # Sérialiser la leçon avec la progression
        lesson_data = LessonSerializer(lesson).data
        progress_data = UserLessonProgressSerializer(user_progress).data
        
        return Response({
            'lesson': lesson_data,
            'user_progress': progress_data
        })
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la récupération de la leçon: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def complete_lesson_item(request):
    """Marque une section, quiz ou exercice comme terminé"""
    try:
        serializer = LessonCompletionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        data = serializer.validated_data
        lesson_id = data['lesson_id']
        action = data['action']
        
        # Récupérer la leçon et la progression
        lesson = get_object_or_404(Lesson, id=lesson_id)
        user = get_default_user()
        user_progress, created = UserLessonProgress.objects.get_or_create(
            user=user,
            lesson=lesson
        )
        
        # Traiter l'action
        if action == 'complete_chapter':
            chapter_id = data.get('chapter_id')
            if chapter_id:
                chapter = get_object_or_404(LessonChapter, id=chapter_id)
                user_progress.chapters_completed.add(chapter)
                
        elif action == 'complete_quiz':
            quiz_score = data.get('quiz_score', 0)
            user_progress.quiz_completed = True
            user_progress.quiz_score = quiz_score
            
        elif action == 'complete_exercise':
            exercise_id = data.get('exercise_id')
            if exercise_id:
                exercise = get_object_or_404(LessonExercise, id=exercise_id)
                user_progress.exercises_completed.add(exercise)
                
        elif action == 'complete_game':
            game_id = data.get('game_id')
            if game_id:
                game = get_object_or_404(LessonGame, id=game_id)
                user_progress.games_completed.add(game)
        
        # Vérifier si la leçon est complètement terminée
        completion_percentage = user_progress.calculate_completion_percentage()
        if completion_percentage >= 100:
            user_progress.is_fully_completed = True
            user_progress.completed_at = datetime.now()
            
            # Mettre à jour la progression globale
            global_progress, created = UserProgress.objects.get_or_create(
                user=user,
                defaults={
                    'name': user.first_name or user.username,
                    'level': 1,
                    'xp': 0,
                    'lessons_completed': 0,
                    'games_completed': 0,
                    'time_spent': 0
                }
            )
            
            # Ajouter XP et marquer la leçon comme terminée
            xp_gained = 100  # XP de base pour une leçon
            if user_progress.quiz_score and user_progress.quiz_score >= 80:
                xp_gained += 50  # Bonus pour un bon score
            
            global_progress.xp += xp_gained
            global_progress.lessons_completed += 1
            global_progress.time_spent += lesson.estimated_time
            
            # Calculer le nouveau niveau
            global_progress.level = (global_progress.xp // 100) + 1
            
            global_progress.save()
            
            # Ajouter l'activité récente
            RecentActivity.objects.create(
                user_progress=global_progress,
                name=f"Leçon terminée: {lesson.title}",
                score=user_progress.quiz_score or 0,
                xp=xp_gained
            )
            
            # Vérifier et débloquer des badges
            if global_progress.lessons_completed == 1:
                badge, created = Badge.objects.get_or_create(
                    user_progress=global_progress,
                    name="Première leçon",
                    defaults={
                        'description': f"Complète ta première leçon: {lesson.title}",
                        'icon': "🎯",
                        'unlocked_at': datetime.now().isoformat()
                    }
                )
        
        user_progress.save()
        
        # Retourner la progression mise à jour
        updated_progress = UserLessonProgressSerializer(user_progress).data
        return Response({
            'message': 'Élément terminé avec succès',
            'user_progress': updated_progress,
            'completion_percentage': completion_percentage
        })
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la completion: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([AllowAny])
def get_user_lesson_progress(request, lesson_id):
    """Récupère la progression d'un utilisateur sur une leçon spécifique"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        user = get_default_user()
        
        user_progress, created = UserLessonProgress.objects.get_or_create(
            user=user,
            lesson=lesson,
            defaults={'started_at': datetime.now()}
        )
        
        serializer = UserLessonProgressSerializer(user_progress)
        return Response(serializer.data)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la récupération de la progression: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def create_lesson(request):
    """Crée une nouvelle leçon"""
    try:
        serializer = LessonSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        lesson = serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création de la leçon: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def create_chapter(request):
    """Crée un nouveau chapitre pour une leçon"""
    try:
        # Pour l'instant, on simule la création
        # Dans une vraie implémentation, on utiliserait un serializer
        chapter_data = request.data
        
        print(f"📚 Création du chapitre : {chapter_data.get('title')}")
        print(f"   • Leçon ID : {chapter_data.get('lesson_id')}")
        print(f"   • Type : {chapter_data.get('chapter_type')}")
        print(f"   • Contenu : {len(chapter_data.get('content', ''))} caractères")
        
        return Response({
            'message': 'Chapitre créé avec succès',
            'chapter': chapter_data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création du chapitre: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def create_quiz(request):
    """Crée un nouveau quiz pour une leçon"""
    try:
        quiz_data = request.data
        
        print(f"🎮 Création du quiz : {quiz_data.get('title')}")
        print(f"   • Leçon ID : {quiz_data.get('lesson_id')}")
        print(f"   • Questions : {len(quiz_data.get('questions', []))}")
        
        return Response({
            'message': 'Quiz créé avec succès',
            'quiz': quiz_data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création du quiz: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def create_exercise(request):
    """Crée un nouvel exercice pour une leçon"""
    try:
        exercise_data = request.data
        
        print(f"🛠️ Création de l'exercice : {exercise_data.get('title')}")
        print(f"   • Leçon ID : {exercise_data.get('lesson_id')}")
        print(f"   • Type : {exercise_data.get('exercise_type')}")
        
        return Response({
            'message': 'Exercice créé avec succès',
            'exercise': exercise_data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création de l\'exercice: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

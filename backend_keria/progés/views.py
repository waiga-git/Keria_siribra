from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.utils import timezone
from .models import UserProgress, Badge, RecentActivity, Goal, Achievement
from .serializers import UserProgressSerializer, UserProgressUpdateSerializer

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

def get_user_for_request(request):
    """Récupère l'utilisateur pour cette requête (authentifié ou par défaut)"""
    if request.user.is_authenticated:
        return request.user
    else:
        # En développement, créer un utilisateur unique basé sur la session
        session_key = request.session.session_key
        if not session_key:
            request.session.save()
            session_key = request.session.session_key
        
        username = f'user_session_{session_key[:8]}'
        user, created = User.objects.get_or_create(
            username=username,
            defaults={
                'first_name': f'Utilisateur',
                'last_name': f'Session',
                'email': f'{username}@example.com'
            }
        )
        return user

@api_view(['GET'])
@permission_classes([AllowAny])
def get_user_progress(request):
    """Récupère la progression de l'utilisateur connecté"""
    try:
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        
        # Récupérer ou créer la progression de l'utilisateur
        user_progress, created = UserProgress.objects.get_or_create(
            user=user,
            defaults={
                'name': user.first_name or user.username,
                'level': 1,
                'xp': 0,
                'xp_to_next_level': 100,
                'streak': 0,
                'lessons_completed': 0,
                'total_lessons': 10,
                'time_spent': 0
            }
        )
        
        # Si c'est un nouvel utilisateur, créer des objectifs et achievements par défaut
        if created:
            create_default_goals_and_achievements(user_progress)
        
        serializer = UserProgressSerializer(user_progress)
        return Response(serializer.data)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la récupération de la progression: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def complete_lesson(request):
    """Enregistre la completion d'une leçon"""
    try:
        lesson_name = request.data.get('lesson_name')
        score = request.data.get('score', 10)
        time_spent = request.data.get('time_spent', 15)
        
        if not lesson_name:
            return Response(
                {'error': 'Le nom de la leçon est requis'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        
        user_progress, created = UserProgress.objects.get_or_create(
            user=user, 
            defaults={
                'name': user.first_name or user.username,
                'level': 1,
                'xp': 0,
                'xp_to_next_level': 100,
                'streak': 0,
                'lessons_completed': 0,
                'total_lessons': 10,
                'time_spent': 0
            }
        )
        
        # Marquer la leçon comme terminée
        result = user_progress.complete_lesson(lesson_name, score, time_spent)
        
        # Vérifier les objectifs et achievements
        check_and_update_goals(user_progress)
        check_and_update_achievements(user_progress)
        
        serializer = UserProgressSerializer(user_progress)
        response_data = serializer.data
        response_data['completion_status'] = result
        return Response(response_data)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la completion de la leçon: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def complete_game(request):
    """Enregistre la completion d'un jeu"""
    try:
        game_name = request.data.get('game_name')
        score = request.data.get('score', 10)
        time_spent = request.data.get('time_spent', 10)
        
        if not game_name:
            return Response(
                {'error': 'Le nom du jeu est requis'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        
        user_progress, created = UserProgress.objects.get_or_create(
            user=user,
            defaults={
                'name': user.first_name or user.username,
                'level': 1,
                'xp': 0,
                'xp_to_next_level': 100,
                'streak': 0,
                'lessons_completed': 0,
                'total_lessons': 10,
                'time_spent': 0
            }
        )
        
        # Marquer le jeu comme terminé
        user_progress.complete_game(game_name, score, time_spent)
        
        # Vérifier les objectifs et achievements
        check_and_update_goals(user_progress)
        check_and_update_achievements(user_progress)
        
        serializer = UserProgressSerializer(user_progress)
        return Response(serializer.data)

    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la completion du jeu: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['PUT', 'POST', 'PATCH'])
@permission_classes([AllowAny])
def update_user_progress(request):
    """Met à jour la progression de l'utilisateur"""
    try:
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        user_progress, created = UserProgress.objects.get_or_create(
            user=user,
            defaults={
                'name': user.first_name or user.username,
                'level': 1,
                'xp': 0,
                'xp_to_next_level': 100,
                'streak': 0,
                'lessons_completed': 0,
                'total_lessons': 10,
                'time_spent': 0
            }
        )
        
        if created:
            create_default_goals_and_achievements(user_progress)
        
        serializer = UserProgressUpdateSerializer(user_progress, data=request.data, partial=True)
        
        if serializer.is_valid():
            serializer.save()
            updated_progress = UserProgressSerializer(user_progress)
            return Response(updated_progress.data)
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la mise à jour: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])
def reset_progress(request):
    """Remet à zéro la progression de l'utilisateur"""
    try:
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        user_progress = UserProgress.objects.get(user=user)
        
        # Supprimer toutes les données associées
        user_progress.badges.all().delete()
        user_progress.recent_activities.all().delete()
        user_progress.goals.all().delete()
        user_progress.achievements.all().delete()
        user_progress.completed_lessons.all().delete()  # Nouveau
        user_progress.activity_progress.all().delete()  # Nouveau
        
        # Remettre à zéro la progression
        user_progress.level = 1
        user_progress.xp = 0
        user_progress.xp_to_next_level = 100
        user_progress.streak = 0
        user_progress.lessons_completed = 0
        user_progress.time_spent = 0
        user_progress.save()
        
        # Recréer les objectifs et achievements par défaut
        create_default_goals_and_achievements(user_progress)
        
        serializer = UserProgressSerializer(user_progress)
        return Response(serializer.data)
        
    except UserProgress.DoesNotExist:
        return Response(
            {'error': 'Progression utilisateur non trouvée'},
            status=status.HTTP_404_NOT_FOUND
        )
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la remise à zéro: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

def create_default_goals_and_achievements(user_progress):
    """Crée des objectifs et achievements par défaut pour un nouvel utilisateur"""
    
    # Objectifs par défaut
    default_goals = [
        {
            'name': 'Première leçon',
            'description': 'Complète ta première leçon',
            'target': 1,
            'xp_reward': 50
        },
        {
            'name': 'Apprenti',
            'description': 'Complète 5 leçons',
            'target': 5,
            'xp_reward': 100
        },
        {
            'name': 'Étudiant',
            'description': 'Complète 10 leçons',
            'target': 10,
            'xp_reward': 200
        }
    ]
    
    for goal_data in default_goals:
        Goal.objects.create(
            user_progress=user_progress,
            **goal_data
        )
    
    # Achievements par défaut
    default_achievements = [
        {
            'name': 'Débutant',
            'description': 'Complète ta première leçon',
            'icon': '🌟'
        },
        {
            'name': 'Curieux',
            'description': 'Passe 30 minutes à apprendre',
            'icon': '🔍'
        },
        {
            'name': 'Persévérant',
            'description': 'Maintiens un streak de 3 jours',
            'icon': '🔥'
        }
    ]
    
    for achievement_data in default_achievements:
        Achievement.objects.create(
            user_progress=user_progress,
            **achievement_data
        )

def check_and_update_goals(user_progress):
    """Vérifie et met à jour les objectifs de l'utilisateur"""
    goals = user_progress.goals.all()
    
    for goal in goals:
        if not goal.completed:
            if goal.name == 'Première leçon' and user_progress.lessons_completed >= 1:
                goal.current = 1
                goal.completed = True
                goal.save()
            elif goal.name == 'Apprenti' and user_progress.lessons_completed >= 5:
                goal.current = user_progress.lessons_completed
                goal.completed = True
                goal.save()
            elif goal.name == 'Étudiant' and user_progress.lessons_completed >= 10:
                goal.current = user_progress.lessons_completed
                goal.completed = True
                goal.save()

def check_and_update_achievements(user_progress):
    """Vérifie et met à jour les achievements de l'utilisateur"""
    achievements = user_progress.achievements.all()
    
    for achievement in achievements:
        if not achievement.unlocked:
            if achievement.name == 'Débutant' and user_progress.lessons_completed >= 1:
                achievement.unlocked = True
                achievement.unlocked_at = timezone.now()
                achievement.save()
                
                # Créer un badge pour cet achievement
                Badge.objects.create(
                    user_progress=user_progress,
                    name='Premier Pas',
                    description='Ta première leçon est terminée !',
                    icon='🎯'
                )
                
            elif achievement.name == 'Curieux' and user_progress.time_spent >= 30:
                achievement.unlocked = True
                achievement.unlocked_at = timezone.now()
                achievement.save()
                
            elif achievement.name == 'Persévérant' and user_progress.streak >= 3:
                achievement.unlocked = True
                achievement.unlocked_at = timezone.now()
                achievement.save()

@api_view(['POST'])
@permission_classes([AllowAny])
def track_activity(request):
    """Endpoint pour traquer n'importe quelle activité"""
    try:
        activity_type = request.data.get('activity_type')
        activity_id = request.data.get('activity_id')
        activity_name = request.data.get('activity_name')
        score = request.data.get('score')
        time_spent = request.data.get('time_spent', 0)
        completed = request.data.get('completed', False)
        
        if not all([activity_type, activity_id, activity_name]):
            return Response(
                {'error': 'activity_type, activity_id et activity_name sont requis'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Utiliser l'utilisateur authentifié ou créer un utilisateur unique par session
        user = get_user_for_request(request)
        
        user_progress, created = UserProgress.objects.get_or_create(
            user=user,
            defaults={
                'name': user.first_name or user.username,
                'level': 1,
                'xp': 0,
                'xp_to_next_level': 100,
                'streak': 0,
                'lessons_completed': 0,
                'total_lessons': 10,
                'time_spent': 0
            }
        )
        
        # Traquer l'activité
        activity_progress = user_progress.track_activity(
            activity_type=activity_type,
            activity_id=activity_id,
            activity_name=activity_name,
            score=score,
            time_spent=time_spent,
            completed=completed
        )
        
        # Vérifier les objectifs et achievements
        check_and_update_goals(user_progress)
        check_and_update_achievements(user_progress)
        
        # Retourner la progression mise à jour
        serializer = UserProgressSerializer(user_progress)
        response_data = serializer.data
        response_data['activity_updated'] = {
            'id': activity_progress.id,
            'status': activity_progress.status,
            'progress_percentage': activity_progress.progress_percentage,
            'best_score': activity_progress.best_score
        }
        
        return Response(response_data)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors du tracking: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

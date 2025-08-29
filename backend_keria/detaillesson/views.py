from django.shortcuts import render
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.contrib.auth.models import User
from lecon.models import Lesson
from .models import (
    LessonContent, 
    LessonChapter, 
    LessonQuiz, 
    LessonExercise, 
    LessonGame
)
from .serializers import (
    LessonContentSerializer,
    LessonChapterSerializer,
    LessonQuizSerializer,
    LessonExerciseSerializer,
    LessonGameSerializer
)

# ===== VUES POUR CRÉER ET GÉRER LE CONTENU DES LEÇONS =====

@api_view(['POST'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def create_lesson_content(request, lesson_id):
    """Créer le contenu détaillé d'une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        
        # Vérifier si le contenu existe déjà
        if hasattr(lesson, 'detailed_content'):
            return Response(
                {'error': 'Cette leçon a déjà un contenu détaillé'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Créer le contenu de base
        content_data = {
            'lesson': lesson,
            'introduction': request.data.get('introduction', ''),
            'conclusion': request.data.get('conclusion', '')
        }
        
        lesson_content = LessonContent.objects.create(**content_data)
        
        return Response({
            'message': 'Contenu de leçon créé avec succès',
            'content': LessonContentSerializer(lesson_content).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création du contenu: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET', 'PUT'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def manage_lesson_content(request, lesson_id):
    """Récupérer ou modifier le contenu d'une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        lesson_content = get_object_or_404(LessonContent, lesson=lesson)
        
        if request.method == 'GET':
            serializer = LessonContentSerializer(lesson_content)
            return Response(serializer.data)
        
        elif request.method == 'PUT':
            serializer = LessonContentSerializer(lesson_content, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    'message': 'Contenu mis à jour avec succès',
                    'content': serializer.data
                })
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
            
    except Exception as e:
        return Response(
            {'error': f'Erreur: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def add_chapter(request, lesson_id):
    """Ajouter un chapitre à une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        lesson_content = get_object_or_404(LessonContent, lesson=lesson)
        
        chapter_data = {
            'lesson_content': lesson_content,
            'title': request.data.get('title'),
            'content': request.data.get('content'),
            'order': request.data.get('order'),
            'chapter_type': request.data.get('chapter_type', 'theory')
        }
        
        chapter = LessonChapter.objects.create(**chapter_data)
        
        return Response({
            'message': 'Chapitre ajouté avec succès',
            'chapter': LessonChapterSerializer(chapter).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de l\'ajout du chapitre: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['PUT', 'DELETE'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def manage_chapter(request, chapter_id):
    """Modifier ou supprimer un chapitre"""
    try:
        chapter = get_object_or_404(LessonChapter, id=chapter_id)
        
        if request.method == 'PUT':
            serializer = LessonChapterSerializer(chapter, data=request.data, partial=True)
            if serializer.is_valid():
                serializer.save()
                return Response({
                    'message': 'Chapitre mis à jour avec succès',
                    'chapter': serializer.data
                })
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        elif request.method == 'DELETE':
            chapter.delete()
            return Response({'message': 'Chapitre supprimé avec succès'})
            
    except Exception as e:
        return Response(
            {'error': f'Erreur: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def create_quiz(request, lesson_id):
    """Créer un quiz pour une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        lesson_content = get_object_or_404(LessonContent, lesson=lesson)
        
        quiz_data = {
            'lesson_content': lesson_content,
            'title': request.data.get('title'),
            'description': request.data.get('description'),
            'questions': request.data.get('questions', [])
        }
        
        quiz = LessonQuiz.objects.create(**quiz_data)
        
        return Response({
            'message': 'Quiz créé avec succès',
            'quiz': LessonQuizSerializer(quiz).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création du quiz: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def create_exercise(request, lesson_id):
    """Créer un exercice pour une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        lesson_content = get_object_or_404(LessonContent, lesson=lesson)
        
        exercise_data = {
            'lesson_content': lesson_content,
            'title': request.data.get('title'),
            'description': request.data.get('description'),
            'content': request.data.get('content'),
            'exercise_type': request.data.get('exercise_type', 'problem_solving'),
            'solution': request.data.get('solution', '')
        }
        
        exercise = LessonExercise.objects.create(**exercise_data)
        
        return Response({
            'message': 'Exercice créé avec succès',
            'exercise': LessonExerciseSerializer(exercise).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création de l\'exercice: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['POST'])
@permission_classes([AllowAny])  # Temporairement AllowAny pour les tests
def create_game(request, lesson_id):
    """Créer un jeu pour une leçon"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        lesson_content = get_object_or_404(LessonContent, lesson=lesson)
        
        game_data = {
            'lesson_content': lesson_content,
            'title': request.data.get('title'),
            'description': request.data.get('description'),
            'game_type': request.data.get('game_type', 'memory'),
            'game_data': request.data.get('game_data', {})
        }
        
        game = LessonGame.objects.create(**game_data)
        
        return Response({
            'message': 'Jeu créé avec succès',
            'game': LessonGameSerializer(game).data
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la création du jeu: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

@api_view(['GET'])
@permission_classes([AllowAny])
def get_lesson_content(request, lesson_id):
    """Récupérer le contenu complet d'une leçon pour l'affichage"""
    try:
        lesson = get_object_or_404(Lesson, id=lesson_id)
        
        # Vérifier si le contenu détaillé existe
        if not hasattr(lesson, 'detailed_content'):
            return Response({
                'error': 'Cette leçon n\'a pas encore de contenu détaillé',
                'lesson': {
                    'id': lesson.id,
                    'title': lesson.title,
                    'description': lesson.description
                }
            }, status=status.HTTP_404_NOT_FOUND)
        
        lesson_content = lesson.detailed_content
        
        # Construire la réponse complète
        content_data = {
            'lesson': {
                'id': lesson.id,
                'title': lesson.title,
                'description': lesson.description,
                'difficulty': lesson.difficulty,
                'category': lesson.category,
                'level': lesson.level,
                'duration': lesson.duration
            },
            'introduction': lesson_content.introduction,
            'conclusion': lesson_content.conclusion,
            'chapters': LessonChapterSerializer(lesson_content.chapters.all(), many=True).data,
            'quizzes': LessonQuizSerializer(lesson_content.quizzes.filter(is_active=True), many=True).data,
            'exercises': LessonExerciseSerializer(lesson_content.exercises.filter(is_active=True), many=True).data,
            'games': LessonGameSerializer(lesson_content.games.filter(is_active=True), many=True).data
        }
        
        return Response(content_data)
        
    except Exception as e:
        return Response(
            {'error': f'Erreur lors de la récupération du contenu: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Lesson, LessonSection, Quiz, Game, Exercise
from .serializers import (
    LessonSerializer, LessonDetailSerializer, 
    LessonSectionSerializer, QuizSerializer, 
    GameSerializer, ExerciseSerializer
)

class LessonListCreateView(generics.ListCreateAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    permission_classes = [AllowAny]

class LessonDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Lesson.objects.all()
    serializer_class = LessonDetailSerializer
    permission_classes = [AllowAny]

class LessonContentView(APIView):
    """Vue pour récupérer le contenu complet d'une leçon"""
    permission_classes = [AllowAny]
    
    def get(self, request, lesson_id):
        lesson = get_object_or_404(Lesson, pk=lesson_id)
        
        # Récupérer tous les composants de la leçon
        sections = lesson.lesson_sections.all().order_by('order')
        quizzes = lesson.lesson_quizzes.all()
        games = lesson.lesson_games.all()
        exercises = lesson.lesson_exercises.all()
        
        content = {
            'lesson': {
                'id': lesson.id,
                'title': lesson.title,
                'description': lesson.description,
                'color': lesson.color,
                'icon': lesson.icon,
                'level': lesson.level,
                'duration': lesson.duration,
                'difficulty': lesson.difficulty,
                'category': lesson.category
            },
            'sections': LessonSectionSerializer(sections, many=True).data,
            'quizzes': QuizSerializer(quizzes, many=True).data,
            'games': GameSerializer(games, many=True).data,
            'exercises': ExerciseSerializer(exercises, many=True).data,
            'has_quiz': lesson.has_quiz,
            'has_game': lesson.has_game,
            'has_exercise': lesson.has_exercise
        }
        
        return Response(content, status=status.HTTP_200_OK)

class LessonProgressView(APIView):
    permission_classes = [AllowAny]
    
    def get(self, request, pk):
        """Récupérer la progression d'une leçon spécifique"""
        lesson = get_object_or_404(Lesson, pk=pk)
        
        # Pour l'instant, retourner des données de progression factices
        progress_data = {
            'lesson_id': lesson.id,
            'lesson_title': lesson.title,
            'completed': False,
            'progress_percentage': 0,
            'time_spent': 0,
            'score': 0,
            'last_accessed': None
        }
        
        return Response(progress_data, status=status.HTTP_200_OK)

# Vues pour les sections
class LessonSectionView(generics.ListCreateAPIView):
    queryset = LessonSection.objects.all()
    serializer_class = LessonSectionSerializer
    permission_classes = [AllowAny]

# Vues pour les quiz
class QuizView(generics.ListCreateAPIView):
    queryset = Quiz.objects.all()
    serializer_class = QuizSerializer
    permission_classes = [AllowAny]

class QuizDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Quiz.objects.all()
    serializer_class = QuizSerializer
    permission_classes = [AllowAny]

# Vues pour les jeux
class GameView(generics.ListCreateAPIView):
    queryset = Game.objects.all()
    serializer_class = GameSerializer
    permission_classes = [AllowAny]

class GameDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Game.objects.all()
    serializer_class = GameSerializer
    permission_classes = [AllowAny]

# Vues pour les exercices
class ExerciseView(generics.ListCreateAPIView):
    queryset = Exercise.objects.all()
    serializer_class = ExerciseSerializer
    permission_classes = [AllowAny]

class ExerciseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Exercise.objects.all()
    serializer_class = ExerciseSerializer
    permission_classes = [AllowAny]

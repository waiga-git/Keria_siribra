from rest_framework import serializers
from .models import (
    LessonContent, 
    LessonChapter, 
    LessonQuiz, 
    LessonExercise, 
    LessonGame
)

# ===== SÉRIALISEURS POUR LE CONTENU DES LEÇONS =====

class LessonContentSerializer(serializers.ModelSerializer):
    lesson_title = serializers.CharField(source='lesson.title', read_only=True)
    lesson_description = serializers.CharField(source='lesson.description', read_only=True)
    
    class Meta:
        model = LessonContent
        fields = [
            'id', 'lesson', 'lesson_title', 'lesson_description',
            'introduction', 'conclusion', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']

class LessonChapterSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonChapter
        fields = [
            'id', 'lesson_content', 'title', 'content', 'order', 'chapter_type'
        ]

class LessonQuizSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonQuiz
        fields = [
            'id', 'lesson_content', 'title', 'description', 'questions', 
            'is_active', 'created_at'
        ]
        read_only_fields = ['created_at']

class LessonExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonExercise
        fields = [
            'id', 'lesson_content', 'title', 'description', 'content',
            'exercise_type', 'solution', 'is_active', 'created_at'
        ]
        read_only_fields = ['created_at']

class LessonGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonGame
        fields = [
            'id', 'lesson_content', 'title', 'description', 'game_type',
            'game_data', 'is_active', 'created_at'
        ]
        read_only_fields = ['created_at']

# ===== SÉRIALISEUR COMPLET POUR L'AFFICHAGE =====

class CompleteLessonContentSerializer(serializers.ModelSerializer):
    """Sérialiseur complet pour afficher le contenu d'une leçon"""
    lesson_info = serializers.SerializerMethodField()
    introduction = serializers.CharField(source='introduction')
    conclusion = serializers.CharField(source='conclusion')
    chapters = LessonChapterSerializer(many=True, read_only=True)
    quizzes = LessonQuizSerializer(many=True, read_only=True)
    exercises = LessonExerciseSerializer(many=True, read_only=True)
    games = LessonGameSerializer(many=True, read_only=True)
    
    class Meta:
        model = LessonContent
        fields = [
            'lesson_info', 'introduction', 'conclusion', 'chapters',
            'quizzes', 'exercises', 'games'
        ]
    
    def get_lesson_info(self, obj):
        return {
            'id': obj.lesson.id,
            'title': obj.lesson.title,
            'description': obj.lesson.description,
            'difficulty': obj.lesson.difficulty,
            'category': obj.lesson.category,
            'level': obj.lesson.level,
            'duration': obj.lesson.duration
        }

from rest_framework import serializers
from .models import Lesson, LessonSection, Quiz, Game, Exercise

class LessonSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonSection
        fields = '__all__'

class QuizSerializer(serializers.ModelSerializer):
    class Meta:
        model = Quiz
        fields = '__all__'

class GameSerializer(serializers.ModelSerializer):
    class Meta:
        model = Game
        fields = '__all__'

class ExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Exercise
        fields = '__all__'

class LessonSerializer(serializers.ModelSerializer):
    lesson_sections = LessonSectionSerializer(many=True, read_only=True)
    lesson_quizzes = QuizSerializer(many=True, read_only=True)
    lesson_games = GameSerializer(many=True, read_only=True)
    lesson_exercises = ExerciseSerializer(many=True, read_only=True)
    
    class Meta:
        model = Lesson
        fields = '__all__'

class LessonDetailSerializer(serializers.ModelSerializer):
    """Sérialiseur détaillé pour une leçon complète avec tout son contenu"""
    lesson_sections = LessonSectionSerializer(many=True, read_only=True)
    lesson_quizzes = QuizSerializer(many=True, read_only=True)
    lesson_games = GameSerializer(many=True, read_only=True)
    lesson_exercises = ExerciseSerializer(many=True, read_only=True)
    
    class Meta:
        model = Lesson
        fields = '__all__'






from rest_framework import serializers
from .models import Lesson, LessonChapter, LessonQuiz, QuizQuestion, QuizAnswer, LessonExercise, LessonGame, UserLessonProgress

class QuizAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuizAnswer
        fields = ['id', 'answer_text', 'order', 'explanation', 'is_correct']

class QuizQuestionSerializer(serializers.ModelSerializer):
    answers = QuizAnswerSerializer(many=True, read_only=True)
    
    class Meta:
        model = QuizQuestion
        fields = ['id', 'question_text', 'question_type', 'order', 'points', 'explanation', 'answers']

class LessonQuizSerializer(serializers.ModelSerializer):
    questions = QuizQuestionSerializer(many=True, read_only=True)
    
    class Meta:
        model = LessonQuiz
        fields = ['id', 'title', 'description', 'passing_score', 'time_limit', 'max_attempts', 'is_randomized', 'is_active', 'questions']

class LessonExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonExercise
        fields = ['id', 'title', 'description', 'content', 'instructions', 'order', 'exercise_type', 'difficulty', 'estimated_time', 'hints', 'is_active']

class LessonGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonGame
        fields = ['id', 'title', 'description', 'game_type', 'game_data', 'order', 'estimated_time', 'is_required', 'is_active']

class LessonChapterSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonChapter
        fields = ['id', 'title', 'content', 'order', 'chapter_type', 'duration_estimate', 'is_required', 'has_interaction']

class LessonSerializer(serializers.ModelSerializer):
    chapters = LessonChapterSerializer(many=True, read_only=True)
    quiz = LessonQuizSerializer(read_only=True)
    exercises = LessonExerciseSerializer(many=True, read_only=True)
    games = LessonGameSerializer(many=True, read_only=True)
    
    class Meta:
        model = Lesson
        fields = ['id', 'title', 'description', 'difficulty', 'estimated_time', 'image_url', 'category', 'tags', 'is_active', 'chapters', 'quiz', 'exercises', 'games']

class UserLessonProgressSerializer(serializers.ModelSerializer):
    lesson = LessonSerializer(read_only=True)
    completion_percentage = serializers.SerializerMethodField()
    
    class Meta:
        model = UserLessonProgress
        fields = ['id', 'lesson', 'chapters_completed', 'quiz_completed', 'quiz_score', 'quiz_attempts', 'quiz_best_score',
                 'exercises_completed', 'games_completed', 'is_fully_completed', 'started_at', 'completed_at', 'last_activity', 'time_spent', 'completion_percentage']
    
    def get_completion_percentage(self, obj):
        return obj.calculate_completion_percentage()

class LessonCompletionSerializer(serializers.Serializer):
    """Sérialiseur pour marquer un chapitre/quiz/exercice/jeu comme terminé"""
    lesson_id = serializers.IntegerField()
    chapter_id = serializers.IntegerField(required=False)
    quiz_score = serializers.IntegerField(required=False)
    exercise_id = serializers.IntegerField(required=False)
    game_id = serializers.IntegerField(required=False)
    action = serializers.ChoiceField(choices=['complete_chapter', 'complete_quiz', 'complete_exercise', 'complete_game'])

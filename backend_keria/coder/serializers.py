from rest_framework import serializers
from .models import CodeExercise, CodeSubmission, CodeDraft

class CodeExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = CodeExercise
        fields = '__all__'

class CreateCodeExerciseSerializer(serializers.ModelSerializer):
    class Meta:
        model = CodeExercise
        fields = ['title', 'description', 'difficulty', 'language', 'initial_code', 'expected_output', 'hints', 'solution']

class CodeSubmissionSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    exercise_title = serializers.CharField(source='exercise.title', read_only=True)
    
    class Meta:
        model = CodeSubmission
        fields = ['id', 'exercise', 'exercise_title', 'user', 'user_username', 'code', 'output', 'is_correct', 'execution_time', 'submitted_at']
        read_only_fields = ['user', 'output', 'is_correct', 'execution_time', 'submitted_at']

class CodeExecutionSerializer(serializers.Serializer):
    code = serializers.CharField()
    language = serializers.CharField()
    exercise_id = serializers.IntegerField(required=False)

class CodeExecutionResultSerializer(serializers.Serializer):
    output = serializers.CharField()
    error = serializers.CharField(required=False, allow_blank=True)
    execution_time = serializers.FloatField()
    is_correct = serializers.BooleanField()

class CodeDraftSerializer(serializers.ModelSerializer):
    class Meta:
        model = CodeDraft
        fields = ['code', 'saved_at']
        read_only_fields = ['saved_at']

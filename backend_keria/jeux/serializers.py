from rest_framework import serializers
from .models import (
    Jeu, JeuScore, AnimalQuizGame, AnimalQuestion, AnimalGameSession,
    ColorMemoryGame, ColorCard, ColorMemorySession,
    ShapePuzzleGame, PuzzleShape, PuzzleSession,
    AvatarCreatorGame, AvatarChallenge, AvatarPart, AvatarSession
)

class JeuSerializer(serializers.ModelSerializer):
    learning_objectives = serializers.SerializerMethodField()
    
    class Meta:
        model = Jeu
        fields = '__all__'
    
    def get_learning_objectives(self, obj):
        """Convertir le texte des objectifs en liste"""
        if obj.learning_objectives:
            return [obj.strip() for obj in obj.learning_objectives.split(',') if obj.strip()]
        return []

class JeuScoreSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    jeu_title = serializers.CharField(source='jeu.title', read_only=True)
    
    class Meta:
        model = JeuScore
        fields = ['id', 'jeu', 'jeu_title', 'user', 'user_username', 'score', 'time_spent', 'completed_at']
        read_only_fields = ['user', 'completed_at']

class CreateJeuSerializer(serializers.ModelSerializer):
    learning_objectives = serializers.ListField(child=serializers.CharField(), required=False)
    
    class Meta:
        model = Jeu
        fields = ['title', 'description', 'category', 'difficulty', 'min_age', 'max_age', 'duration', 'image_url', 'game_url', 'instructions', 'learning_objectives']
    
    def create(self, validated_data):
        learning_objectives = validated_data.pop('learning_objectives', [])
        if learning_objectives:
            validated_data['learning_objectives'] = ', '.join(learning_objectives)
        return super().create(validated_data)

class SubmitScoreSerializer(serializers.Serializer):
    score = serializers.IntegerField(min_value=0)
    time_spent = serializers.IntegerField(min_value=0)

class AnimalQuizGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnimalQuizGame
        fields = '__all__'

class AnimalQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnimalQuestion
        fields = '__all__'

class AnimalGameSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnimalGameSession
        fields = '__all__'

class ColorMemoryGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = ColorMemoryGame
        fields = '__all__'

class ColorCardSerializer(serializers.ModelSerializer):
    class Meta:
        model = ColorCard
        fields = '__all__'

class ColorMemorySessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ColorMemorySession
        fields = '__all__'

class ShapePuzzleGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = ShapePuzzleGame
        fields = '__all__'

class PuzzleShapeSerializer(serializers.ModelSerializer):
    class Meta:
        model = PuzzleShape
        fields = '__all__'

class PuzzleSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PuzzleSession
        fields = '__all__'

class AvatarCreatorGameSerializer(serializers.ModelSerializer):
    class Meta:
        model = AvatarCreatorGame
        fields = '__all__'

class AvatarChallengeSerializer(serializers.ModelSerializer):
    class Meta:
        model = AvatarChallenge
        fields = '__all__'

class AvatarPartSerializer(serializers.ModelSerializer):
    class Meta:
        model = AvatarPart
        fields = '__all__'

class AvatarSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AvatarSession
        fields = '__all__'

from django.contrib import admin
from .models import (
    Jeu, JeuScore,
    AnimalQuizGame, AnimalQuestion, AnimalGameSession,
    ColorMemoryGame, ColorCard, ColorMemorySession,
    ShapePuzzleGame, PuzzleShape, PuzzleSession,
    AvatarCreatorGame, AvatarChallenge, AvatarPart, AvatarSession
)

@admin.register(Jeu)
class JeuAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'difficulty', 'is_active', 'created_at']
    list_filter = ['category', 'difficulty', 'is_active', 'created_at']
    search_fields = ['title', 'description', 'category']
    list_editable = ['is_active']
    ordering = ['-created_at']

@admin.register(JeuScore)
class JeuScoreAdmin(admin.ModelAdmin):
    list_display = ['user', 'jeu', 'score', 'time_spent', 'completed_at']
    list_filter = ['jeu', 'completed_at']
    search_fields = ['user__username', 'jeu__title']
    ordering = ['-completed_at']

@admin.register(AnimalQuizGame)
class AnimalQuizGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'description', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title', 'description']

@admin.register(AnimalQuestion)
class AnimalQuestionAdmin(admin.ModelAdmin):
    list_display = ['animal_name', 'emoji', 'game', 'correct_answer', 'order', 'is_active']
    list_filter = ['game', 'is_active', 'order']
    search_fields = ['animal_name', 'correct_answer']
    ordering = ['game', 'order']

@admin.register(AnimalGameSession)
class AnimalGameSessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'game', 'score', 'level', 'streak', 'time_spent', 'completed', 'started_at']
    list_filter = ['game', 'completed', 'level', 'started_at']
    search_fields = ['user__username', 'game__title']
    readonly_fields = ['started_at', 'completed_at']

@admin.register(ColorMemoryGame)
class ColorMemoryGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'description', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title', 'description']

@admin.register(ColorCard)
class ColorCardAdmin(admin.ModelAdmin):
    list_display = ['color_name', 'emoji', 'game', 'color_code', 'order', 'is_active']
    list_filter = ['game', 'is_active', 'order']
    search_fields = ['color_name', 'color_code']
    ordering = ['game', 'order']

@admin.register(ColorMemorySession)
class ColorMemorySessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'game', 'score', 'level', 'moves', 'time_spent', 'completed', 'started_at']
    list_filter = ['game', 'completed', 'level', 'started_at']
    search_fields = ['user__username', 'game__title']
    readonly_fields = ['started_at', 'completed_at']

@admin.register(ShapePuzzleGame)
class ShapePuzzleGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'description', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title', 'description']

@admin.register(PuzzleShape)
class PuzzleShapeAdmin(admin.ModelAdmin):
    list_display = ['shape_name', 'emoji', 'game', 'order', 'is_active']
    list_filter = ['game', 'is_active', 'order']
    search_fields = ['shape_name']
    ordering = ['game', 'order']

@admin.register(PuzzleSession)
class PuzzleSessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'game', 'score', 'level', 'moves', 'time_spent', 'completed', 'started_at']
    list_filter = ['game', 'completed', 'level', 'started_at']
    search_fields = ['user__username', 'game__title']
    readonly_fields = ['started_at', 'completed_at']

@admin.register(AvatarCreatorGame)
class AvatarCreatorGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'description', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['title', 'description']

@admin.register(AvatarChallenge)
class AvatarChallengeAdmin(admin.ModelAdmin):
    list_display = ['title', 'theme', 'emoji', 'game', 'order', 'is_active']
    list_filter = ['game', 'theme', 'is_active', 'order']
    search_fields = ['title', 'description', 'theme']
    ordering = ['game', 'order']

@admin.register(AvatarPart)
class AvatarPartAdmin(admin.ModelAdmin):
    list_display = ['name', 'part_type', 'emoji', 'game', 'order', 'is_active']
    list_filter = ['game', 'part_type', 'is_active', 'order']
    search_fields = ['name', 'part_type']
    ordering = ['game', 'part_type', 'order']

@admin.register(AvatarSession)
class AvatarSessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'game', 'score', 'level', 'current_challenge', 'started_at', 'last_played']
    list_filter = ['game', 'level', 'started_at', 'last_played']
    search_fields = ['user__username', 'game__title']
    readonly_fields = ['started_at', 'last_played']

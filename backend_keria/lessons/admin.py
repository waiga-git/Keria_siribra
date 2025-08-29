from django.contrib import admin
from django.utils.html import format_html
from .models import (
    Lesson, LessonChapter, LessonQuiz, QuizQuestion, 
    QuizAnswer, LessonExercise, LessonGame, UserLessonProgress
)

@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ['title', 'difficulty', 'category', 'estimated_time', 'is_active', 'created_at', 'get_total_content']
    list_filter = ['difficulty', 'category', 'is_active', 'created_at']
    search_fields = ['title', 'description', 'category', 'tags']
    readonly_fields = ['created_at', 'updated_at']
    prepopulated_fields = {'tags': ('title',)}
    
    fieldsets = (
        ('Informations générales', {
            'fields': ('title', 'description', 'difficulty', 'estimated_time', 'image_url')
        }),
        ('Catégorisation', {
            'fields': ('category', 'tags', 'is_active')
        }),
        ('Métadonnées', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    def get_total_content(self, obj):
        """Affiche le total du contenu de la leçon"""
        chapters = obj.get_total_chapters()
        exercises = obj.get_total_exercises()
        games = obj.get_total_games()
        has_quiz = obj.has_quiz()
        
        content_summary = f"📖 {chapters} chapitres"
        if has_quiz:
            content_summary += f" | ❓ Quiz"
        content_summary += f" | 📝 {exercises} exercices | 🎮 {games} jeux"
        
        return format_html(content_summary)
    get_total_content.short_description = "Contenu total"

@admin.register(LessonChapter)
class LessonChapterAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson', 'chapter_type', 'order', 'is_required', 'has_interaction', 'duration_estimate']
    list_filter = ['chapter_type', 'is_required', 'has_interaction', 'lesson']
    search_fields = ['title', 'content', 'lesson__title']
    ordering = ['lesson', 'order']
    
    fieldsets = (
        ('Informations du chapitre', {
            'fields': ('lesson', 'title', 'content', 'order', 'chapter_type')
        }),
        ('Configuration', {
            'fields': ('duration_estimate', 'is_required', 'has_interaction')
        }),
    )

@admin.register(LessonQuiz)
class LessonQuizAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson', 'passing_score', 'time_limit', 'max_attempts', 'is_active']
    list_filter = ['is_active', 'is_randomized', 'lesson']
    search_fields = ['title', 'description', 'lesson__title']
    
    fieldsets = (
        ('Informations du quiz', {
            'fields': ('lesson', 'title', 'description')
        }),
        ('Configuration', {
            'fields': ('passing_score', 'time_limit', 'max_attempts', 'is_randomized', 'is_active')
        }),
    )

@admin.register(QuizQuestion)
class QuizQuestionAdmin(admin.ModelAdmin):
    list_display = ['question_text', 'quiz', 'question_type', 'order', 'points', 'is_required']
    list_filter = ['question_type', 'is_required', 'quiz__lesson']
    search_fields = ['question_text', 'quiz__title']
    ordering = ['quiz', 'order']
    
    fieldsets = (
        ('Question', {
            'fields': ('quiz', 'question_text', 'question_type', 'order', 'points', 'is_required')
        }),
        ('Explication', {
            'fields': ('explanation',),
            'classes': ('collapse',)
        }),
    )

@admin.register(QuizAnswer)
class QuizAnswerAdmin(admin.ModelAdmin):
    list_display = ['answer_text', 'question', 'is_correct', 'order']
    list_filter = ['is_correct', 'question__quiz__lesson']
    search_fields = ['answer_text', 'question__question_text']
    ordering = ['question', 'order']
    
    fieldsets = (
        ('Réponse', {
            'fields': ('question', 'answer_text', 'is_correct', 'order')
        }),
        ('Explication', {
            'fields': ('explanation',),
            'classes': ('collapse',)
        }),
    )

@admin.register(LessonExercise)
class LessonExerciseAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson', 'exercise_type', 'difficulty', 'order', 'estimated_time', 'is_active']
    list_filter = ['exercise_type', 'difficulty', 'is_active', 'lesson']
    search_fields = ['title', 'description', 'content', 'lesson__title']
    ordering = ['lesson', 'order']
    
    fieldsets = (
        ('Informations de l\'exercice', {
            'fields': ('lesson', 'title', 'description', 'content', 'order', 'exercise_type')
        }),
        ('Configuration', {
            'fields': ('instructions', 'difficulty', 'estimated_time', 'is_active')
        }),
        ('Solution et indices', {
            'fields': ('solution', 'hints'),
            'classes': ('collapse',)
        }),
    )

@admin.register(LessonGame)
class LessonGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson', 'game_type', 'order', 'estimated_time', 'is_required', 'is_active']
    list_filter = ['game_type', 'is_required', 'is_active', 'lesson']
    search_fields = ['title', 'description', 'lesson__title']
    ordering = ['lesson', 'order']
    
    fieldsets = (
        ('Informations du jeu', {
            'fields': ('lesson', 'title', 'description', 'game_type', 'order')
        }),
        ('Configuration', {
            'fields': ('estimated_time', 'is_required', 'is_active')
        }),
        ('Données du jeu', {
            'fields': ('game_data',),
            'classes': ('collapse',),
            'description': 'JSON avec les règles, cartes, images, etc.'
        }),
    )

@admin.register(UserLessonProgress)
class UserLessonProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'lesson', 'completion_percentage', 'is_fully_completed', 'started_at', 'last_activity']
    list_filter = ['is_fully_completed', 'quiz_completed', 'started_at', 'lesson']
    search_fields = ['user__username', 'lesson__title']
    readonly_fields = ['started_at', 'completed_at', 'last_activity']
    
    fieldsets = (
        ('Progression générale', {
            'fields': ('user', 'lesson', 'is_fully_completed', 'started_at', 'completed_at', 'last_activity')
        }),
        ('Chapitres', {
            'fields': ('chapters_completed',),
            'classes': ('collapse',)
        }),
        ('Quiz', {
            'fields': ('quiz_completed', 'quiz_score', 'quiz_attempts', 'quiz_best_score'),
            'classes': ('collapse',)
        }),
        ('Exercices et jeux', {
            'fields': ('exercises_completed', 'games_completed'),
            'classes': ('collapse',)
        }),
        ('Statistiques', {
            'fields': ('time_spent',),
            'classes': ('collapse',)
        }),
    )
    
    def completion_percentage(self, obj):
        """Affiche le pourcentage de completion"""
        percentage = obj.calculate_completion_percentage()
        color = 'green' if percentage >= 100 else 'orange' if percentage >= 50 else 'red'
        return format_html(
            '<span style="color: {}; font-weight: bold;">{}%</span>',
            color, percentage
        )
    completion_percentage.short_description = "Progression"

# Configuration de l'admin
admin.site.site_header = "Administration Keria Siribra 2025"
admin.site.site_title = "Keria Admin"
admin.site.index_title = "Gestion des leçons et de la progression"

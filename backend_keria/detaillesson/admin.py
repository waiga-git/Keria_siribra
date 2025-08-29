from django.contrib import admin
from .models import (
    LessonContent,
    LessonChapter,
    LessonQuiz,
    LessonExercise,
    LessonGame
)

# ===== ADMIN POUR LE CONTENU DES LEÇONS =====

class LessonChapterInline(admin.TabularInline):
    model = LessonChapter
    extra = 1
    fields = ['title', 'content', 'order', 'chapter_type']

class LessonQuizInline(admin.TabularInline):
    model = LessonQuiz
    extra = 1
    fields = ['title', 'description', 'questions', 'is_active']

class LessonExerciseInline(admin.TabularInline):
    model = LessonExercise
    extra = 1
    fields = ['title', 'description', 'content', 'exercise_type', 'solution', 'is_active']

class LessonGameInline(admin.TabularInline):
    model = LessonGame
    extra = 1
    fields = ['title', 'description', 'game_type', 'game_data', 'is_active']

class LessonContentAdmin(admin.ModelAdmin):
    list_display = ['lesson', 'lesson_title', 'chapters_count', 'quizzes_count', 'exercises_count', 'games_count', 'created_at']
    list_filter = ['created_at', 'updated_at']
    search_fields = ['lesson__title', 'lesson__description']
    readonly_fields = ['created_at', 'updated_at']
    inlines = [LessonChapterInline, LessonQuizInline, LessonExerciseInline, LessonGameInline]
    
    def lesson_title(self, obj):
        return obj.lesson.title
    lesson_title.short_description = 'Titre de la leçon'
    
    def chapters_count(self, obj):
        return obj.chapters.count()
    chapters_count.short_description = 'Chapitres'
    
    def quizzes_count(self, obj):
        return obj.quizzes.count()
    quizzes_count.short_description = 'Quiz'
    
    def exercises_count(self, obj):
        return obj.exercises.count()
    exercises_count.short_description = 'Exercices'
    
    def games_count(self, obj):
        return obj.games.count()
    games_count.short_description = 'Jeux'

class LessonChapterAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson_content', 'order', 'chapter_type', 'content_preview']
    list_filter = ['chapter_type', 'order', 'lesson_content__lesson']
    search_fields = ['title', 'content', 'lesson_content__lesson__title']
    ordering = ['lesson_content__lesson', 'order']
    
    def content_preview(self, obj):
        return obj.content[:100] + '...' if len(obj.content) > 100 else obj.content
    content_preview.short_description = 'Aperçu du contenu'

class LessonQuizAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson_content', 'questions_count', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at', 'lesson_content__lesson']
    search_fields = ['title', 'description', 'lesson_content__lesson__title']
    readonly_fields = ['created_at']
    
    def questions_count(self, obj):
        return len(obj.questions) if obj.questions else 0
    questions_count.short_description = 'Questions'

class LessonExerciseAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson_content', 'exercise_type', 'is_active', 'created_at']
    list_filter = ['exercise_type', 'is_active', 'created_at', 'lesson_content__lesson']
    search_fields = ['title', 'description', 'content', 'lesson_content__lesson__title']
    readonly_fields = ['created_at']

class LessonGameAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson_content', 'game_type', 'is_active', 'created_at']
    list_filter = ['game_type', 'is_active', 'created_at', 'lesson_content__lesson']
    search_fields = ['title', 'description', 'lesson_content__lesson__title']
    readonly_fields = ['created_at']

# Enregistrer les modèles dans l'admin
admin.site.register(LessonContent, LessonContentAdmin)
admin.site.register(LessonChapter, LessonChapterAdmin)
admin.site.register(LessonQuiz, LessonQuizAdmin)
admin.site.register(LessonExercise, LessonExerciseAdmin)
admin.site.register(LessonGame, LessonGameAdmin)

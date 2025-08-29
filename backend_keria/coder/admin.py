from django.contrib import admin
from .models import CodeExercise, CodeSubmission, CodeDraft

@admin.register(CodeExercise)
class CodeExerciseAdmin(admin.ModelAdmin):
    list_display = ['title', 'language', 'difficulty', 'is_active', 'created_at']
    list_filter = ['language', 'difficulty', 'is_active', 'created_at']
    search_fields = ['title', 'description']
    list_editable = ['is_active']
    ordering = ['-created_at']

@admin.register(CodeSubmission)
class CodeSubmissionAdmin(admin.ModelAdmin):
    list_display = ['user', 'exercise', 'is_correct', 'execution_time', 'submitted_at']
    list_filter = ['is_correct', 'submitted_at', 'exercise__language']
    search_fields = ['user__username', 'exercise__title']
    ordering = ['-submitted_at']

@admin.register(CodeDraft)
class CodeDraftAdmin(admin.ModelAdmin):
    list_display = ['user', 'exercise', 'saved_at']
    list_filter = ['saved_at', 'exercise__language']
    search_fields = ['user__username', 'exercise__title']
    ordering = ['-saved_at']

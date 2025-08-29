from django.contrib import admin
from .models import UserProgress, Badge, RecentActivity, Goal, Achievement

@admin.register(UserProgress)
class UserProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'name', 'level', 'xp', 'lessons_completed', 'time_spent', 'streak']
    list_filter = ['level', 'lessons_completed']
    search_fields = ['user__username', 'user__first_name', 'name']
    readonly_fields = ['created_at', 'updated_at']

@admin.register(Badge)
class BadgeAdmin(admin.ModelAdmin):
    list_display = ['user_progress', 'name', 'icon', 'unlocked_at']
    list_filter = ['unlocked_at']
    search_fields = ['name', 'user_progress__user__username']

@admin.register(RecentActivity)
class RecentActivityAdmin(admin.ModelAdmin):
    list_display = ['user_progress', 'name', 'type', 'score', 'xp', 'date']
    list_filter = ['type', 'date', 'created_at']
    search_fields = ['name', 'user_progress__user__username']

@admin.register(Goal)
class GoalAdmin(admin.ModelAdmin):
    list_display = ['user_progress', 'name', 'current', 'target', 'completed', 'xp_reward']
    list_filter = ['completed']
    search_fields = ['name', 'user_progress__user__username']

@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ['user_progress', 'name', 'icon', 'unlocked', 'unlocked_at']
    list_filter = ['unlocked', 'unlocked_at']
    search_fields = ['name', 'user_progress__user__username']

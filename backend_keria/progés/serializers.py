from rest_framework import serializers
from .models import UserProgress, Badge, RecentActivity, Goal, Achievement, ActivityProgress, CompletedLesson

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = ['id', 'name', 'description', 'icon', 'unlocked_at']

class RecentActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = RecentActivity
        fields = ['id', 'name', 'type', 'score', 'xp', 'date']

class GoalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Goal
        fields = ['id', 'name', 'description', 'current', 'target', 'xp_reward', 'completed']

class AchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Achievement
        fields = ['id', 'name', 'description', 'icon', 'unlocked', 'unlocked_at']

class ActivityProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityProgress
        fields = [
            'id', 'activity_type', 'activity_id', 'activity_name', 
            'status', 'progress_percentage', 'best_score', 'total_attempts',
            'total_time_spent', 'xp_earned', 'first_started_at', 
            'last_activity_at', 'completed_at'
        ]

class CompletedLessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompletedLesson
        fields = ['id', 'lesson_name', 'lesson_id', 'score', 'time_spent', 'completed_at']

class UserProgressSerializer(serializers.ModelSerializer):
    badges = BadgeSerializer(many=True, read_only=True)
    recent_activities = RecentActivitySerializer(many=True, read_only=True)
    goals = GoalSerializer(many=True, read_only=True)
    achievements = AchievementSerializer(many=True, read_only=True)
    activity_progress = ActivityProgressSerializer(many=True, read_only=True)
    completed_lessons = CompletedLessonSerializer(many=True, read_only=True)
    activity_summary = serializers.SerializerMethodField()
    
    class Meta:
        model = UserProgress
        fields = [
            'id', 'name', 'level', 'xp', 'xp_to_next_level', 'streak',
            'lessons_completed', 'total_lessons', 'time_spent',
            'badges', 'recent_activities', 'goals', 'achievements',
            'activity_progress', 'completed_lessons', 'activity_summary',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']
    
    def get_activity_summary(self, obj):
        return obj.get_activity_summary()

class UserProgressUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProgress
        fields = ['name', 'time_spent']  # Seuls les champs "sûrs" peuvent être modifiés

from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class UserProgress(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='progress')
    
    # Informations de base
    name = models.CharField(max_length=100, default="")
    level = models.IntegerField(default=1)
    xp = models.IntegerField(default=0)
    xp_to_next_level = models.IntegerField(default=100)
    streak = models.IntegerField(default=0)
    
    # Statistiques
    lessons_completed = models.IntegerField(default=0)
    total_lessons = models.IntegerField(default=10)
    time_spent = models.IntegerField(default=0)  # en minutes
    
    # Métadonnées
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Progression de {self.user.username}"

    def add_xp(self, amount):
        """Ajoute de l'XP et vérifie le passage de niveau"""
        self.xp += amount
        while self.xp >= self.xp_to_next_level:
            self.xp -= self.xp_to_next_level
            self.level += 1
            self.xp_to_next_level = int(self.xp_to_next_level * 1.5)  # Augmentation progressive
        self.save()
    
    def complete_lesson(self, lesson_name, score, time_spent, lesson_id=None):
        """Enregistre la completion d'une leçon (une seule fois par leçon)"""
        # Vérifier si cette leçon a déjà été terminée
        existing_lesson = self.completed_lessons.filter(lesson_name=lesson_name).first()
        
        if existing_lesson:
            # Leçon déjà terminée - mettre à jour le score seulement s'il est meilleur
            if score > existing_lesson.score:
                old_score = existing_lesson.score
                existing_lesson.score = score
                existing_lesson.time_spent += time_spent
                existing_lesson.save()
                
                # Ajouter la différence d'XP
                xp_difference = score - old_score
                if xp_difference > 0:
                    self.add_xp(xp_difference)
                    self.time_spent += time_spent
                    self.save()
                
                print(f"🔄 Score amélioré pour '{lesson_name}': {old_score} → {score}")
                return "updated"
            else:
                print(f"⚠️ Leçon '{lesson_name}' déjà terminée avec un meilleur score ({existing_lesson.score} >= {score})")
                return "already_completed"
        else:
            # Nouvelle leçon - enregistrer normalement
            CompletedLesson.objects.create(
                user_progress=self,
                lesson_name=lesson_name,
                lesson_id=lesson_id,
                score=score,
                time_spent=time_spent
            )
            
            self.lessons_completed += 1
            self.time_spent += time_spent
            self.add_xp(score)
            self.save()
            
            # Créer une activité récente
            RecentActivity.objects.create(
                user_progress=self,
                name=lesson_name,
                type="lesson",
                score=score,
                xp=score,
                date=timezone.now().strftime("%d/%m/%Y")
            )
            
            print(f"✅ Nouvelle leçon terminée: '{lesson_name}' (score: {score})")
            return "completed"
    
    def complete_game(self, game_name, score, time_spent):
        """Enregistre la completion d'un jeu"""
        self.time_spent += time_spent
        self.add_xp(score)
        self.save()

        # Créer une activité récente
        RecentActivity.objects.create(
            user_progress=self,
            name=game_name,
            type="game",
            score=score,
            xp=score,
            date=timezone.now().strftime("%d/%m/%Y")
        )
    
    def track_activity(self, activity_type, activity_id, activity_name, score=None, time_spent=0, completed=False):
        """Méthode universelle pour traquer n'importe quelle activité"""
        activity_progress, created = ActivityProgress.objects.get_or_create(
            user_progress=self,
            activity_type=activity_type,
            activity_id=activity_id,
            defaults={'activity_name': activity_name}
        )
        
        if created:
            activity_progress.start_activity()
        
        activity_progress.update_progress(score=score, time_spent=time_spent, completed=completed)
        
        return activity_progress
    
    def get_activity_summary(self):
        """Retourne un résumé de toutes les activités"""
        activities = self.activity_progress.all()
        
        summary = {
            'total_activities': activities.count(),
            'completed_activities': activities.filter(status='completed').count(),
            'in_progress_activities': activities.filter(status='in_progress').count(),
            'not_started_activities': activities.filter(status='not_started').count(),
            'by_type': {}
        }
        
        for activity_type, _ in ActivityProgress.ACTIVITY_TYPES:
            type_activities = activities.filter(activity_type=activity_type)
            summary['by_type'][activity_type] = {
                'total': type_activities.count(),
                'completed': type_activities.filter(status='completed').count(),
                'in_progress': type_activities.filter(status='in_progress').count(),
            }
        
        return summary

class Badge(models.Model):
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='badges')
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=10)  # Emoji ou icône
    unlocked_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Badge {self.name} de {self.user_progress.user.username}"

class RecentActivity(models.Model):
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='recent_activities')
    name = models.CharField(max_length=100)
    type = models.CharField(max_length=20, choices=[('lesson', 'Leçon'), ('game', 'Jeu')])
    score = models.IntegerField()
    xp = models.IntegerField()
    date = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Activité {self.name} de {self.user_progress.user.username}"

class Goal(models.Model):
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='goals')
    name = models.CharField(max_length=100)
    description = models.TextField()
    current = models.IntegerField(default=0)
    target = models.IntegerField()
    xp_reward = models.IntegerField()
    completed = models.BooleanField(default=False)

    def __str__(self):
        return f"Objectif {self.name} de {self.user_progress.user.username}"

class CompletedLesson(models.Model):
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='completed_lessons')
    lesson_name = models.CharField(max_length=255)
    lesson_id = models.IntegerField(null=True, blank=True)  # ID de la leçon si disponible
    score = models.IntegerField()
    time_spent = models.IntegerField()  # en minutes
    completed_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ('user_progress', 'lesson_name')  # Une leçon ne peut être terminée qu'une fois par utilisateur
    
    def __str__(self):
        return f"{self.lesson_name} terminée par {self.user_progress.user.username}"

class Achievement(models.Model):
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='achievements')
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=10)
    unlocked = models.BooleanField(default=False)
    unlocked_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Achievement {self.name} de {self.user_progress.user.username}"

class ActivityProgress(models.Model):
    """Modèle pour traquer toutes les activités individuelles"""
    ACTIVITY_TYPES = [
        ('lesson', 'Leçon'),
        ('game', 'Jeu'),
        ('quiz', 'Quiz'),
        ('exercise', 'Exercice'),
    ]
    
    STATUS_CHOICES = [
        ('not_started', 'Non commencé'),
        ('in_progress', 'En cours'),
        ('completed', 'Terminé'),
        ('mastered', 'Maîtrisé'),
    ]
    
    user_progress = models.ForeignKey(UserProgress, on_delete=models.CASCADE, related_name='activity_progress')
    
    # Identification de l'activité
    activity_type = models.CharField(max_length=20, choices=ACTIVITY_TYPES)
    activity_id = models.IntegerField()  # ID dans la table correspondante (lecon, jeux, etc.)
    activity_name = models.CharField(max_length=255)
    
    # État et progression
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='not_started')
    progress_percentage = models.IntegerField(default=0)  # 0-100%
    
    # Scores et statistiques
    best_score = models.IntegerField(default=0)
    total_attempts = models.IntegerField(default=0)
    total_time_spent = models.IntegerField(default=0)  # en minutes
    xp_earned = models.IntegerField(default=0)
    
    # Métadonnées
    first_started_at = models.DateTimeField(null=True, blank=True)
    last_activity_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('user_progress', 'activity_type', 'activity_id')
        ordering = ['-last_activity_at', '-created_at']
    
    def __str__(self):
        return f"{self.activity_name} ({self.activity_type}) - {self.status} by {self.user_progress.user.username}"
    
    def start_activity(self):
        """Démarre une activité"""
        if self.status == 'not_started':
            self.status = 'in_progress'
            self.first_started_at = timezone.now()
        self.last_activity_at = timezone.now()
        self.save()
    
    def update_progress(self, score=None, time_spent=0, completed=False):
        """Met à jour la progression d'une activité"""
        if score is not None:
            self.best_score = max(self.best_score, score)
            self.total_attempts += 1
        
        self.total_time_spent += time_spent
        self.last_activity_at = timezone.now()
        
        if completed and self.status != 'completed':
            self.status = 'completed'
            self.completed_at = timezone.now()
            self.progress_percentage = 100
            
            # Ajouter XP si pas encore fait
            if score and self.xp_earned == 0:
                self.xp_earned = score
                self.user_progress.add_xp(score)
        
        self.save()
        
        # Créer une activité récente
        RecentActivity.objects.create(
            user_progress=self.user_progress,
            name=self.activity_name,
            type=self.activity_type,
            score=self.best_score,
            xp=self.xp_earned,
            date=timezone.now().strftime("%d/%m/%Y")
        )

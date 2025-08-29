from django.db import models
from django.contrib.auth.models import User

class CodeExercise(models.Model):
    DIFFICULTY_CHOICES = [
        ('beginner', 'Débutant'),
        ('intermediate', 'Intermédiaire'),
        ('advanced', 'Avancé'),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES)
    language = models.CharField(max_length=50)
    initial_code = models.TextField()
    expected_output = models.TextField()
    hints = models.JSONField(default=list)  # Liste de chaînes
    solution = models.TextField()
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} ({self.language})"

    class Meta:
        verbose_name = "Exercice de code"
        verbose_name_plural = "Exercices de code"

class CodeSubmission(models.Model):
    exercise = models.ForeignKey(CodeExercise, on_delete=models.CASCADE, related_name='submissions')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    code = models.TextField()
    output = models.TextField()
    is_correct = models.BooleanField()
    execution_time = models.FloatField(help_text="Temps d'exécution en secondes")
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.exercise.title} - {'Correct' if self.is_correct else 'Incorrect'}"

    class Meta:
        verbose_name = "Soumission de code"
        verbose_name_plural = "Soumissions de code"
        ordering = ['-submitted_at']

class CodeDraft(models.Model):
    exercise = models.ForeignKey(CodeExercise, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    code = models.TextField()
    saved_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - {self.exercise.title} - Brouillon"

    class Meta:
        verbose_name = "Brouillon de code"
        verbose_name_plural = "Brouillons de code"
        unique_together = ['exercise', 'user']

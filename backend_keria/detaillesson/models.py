from django.db import models
from lecon.models import Lesson

class LessonContent(models.Model):
    """Contenu détaillé d'une leçon créé dans detaillesson"""
    lesson = models.OneToOneField(Lesson, on_delete=models.CASCADE, related_name='detailed_content')
    introduction = models.TextField(help_text="Introduction de la leçon")
    conclusion = models.TextField(help_text="Conclusion de la leçon")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Contenu détaillé de leçon"
        verbose_name_plural = "Contenus détaillés de leçons"
    
    def __str__(self):
        return f"Contenu de {self.lesson.title}"

class LessonChapter(models.Model):
    """Chapitre d'une leçon (Grand 1, Grand 2, etc.)"""
    lesson_content = models.ForeignKey(LessonContent, on_delete=models.CASCADE, related_name='chapters')
    title = models.CharField(max_length=255, help_text="Ex: Grand 1: Qu'est-ce que l'IA ?")
    content = models.TextField(help_text="Contenu détaillé du chapitre")
    order = models.PositiveIntegerField(help_text="Ordre du chapitre")
    chapter_type = models.CharField(
        max_length=50,
        choices=[
            ('theory', 'Théorie'),
            ('example', 'Exemple'),
            ('practice', 'Pratique'),
            ('summary', 'Résumé'),
        ],
        default='theory'
    )
    
    class Meta:
        ordering = ['order']
        verbose_name = "Chapitre de leçon"
        verbose_name_plural = "Chapitres de leçons"
        unique_together = ['lesson_content', 'order']
    
    def __str__(self):
        return f"{self.lesson_content.lesson.title} - {self.title}"

class LessonQuiz(models.Model):
    """Quiz créé dans detaillesson pour une leçon"""
    lesson_content = models.ForeignKey(LessonContent, on_delete=models.CASCADE, related_name='quizzes')
    title = models.CharField(max_length=255, help_text="Titre du quiz")
    description = models.TextField(help_text="Description du quiz")
    questions = models.JSONField(help_text="Liste des questions au format JSON")
    is_active = models.BooleanField(default=True, help_text="Quiz actif ou non")
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Quiz de leçon"
        verbose_name_plural = "Quiz de leçons"
    
    def __str__(self):
        return f"Quiz: {self.title} - {self.lesson_content.lesson.title}"

class LessonExercise(models.Model):
    """Exercice créé dans detaillesson pour une leçon"""
    lesson_content = models.ForeignKey(LessonContent, on_delete=models.CASCADE, related_name='exercises')
    title = models.CharField(max_length=255, help_text="Titre de l'exercice")
    description = models.TextField(help_text="Description de l'exercice")
    content = models.TextField(help_text="Énoncé de l'exercice")
    exercise_type = models.CharField(
        max_length=50,
        choices=[
            ('problem_solving', 'Résolution de problème'),
            ('reflection', 'Réflexion'),
            ('observation', 'Observation'),
            ('practice', 'Pratique'),
        ],
        default='problem_solving'
    )
    solution = models.TextField(help_text="Solution ou correction de l'exercice")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Exercice de leçon"
        verbose_name_plural = "Exercices de leçons"
    
    def __str__(self):
        return f"Exercice: {self.title} - {self.lesson_content.lesson.title}"

class LessonGame(models.Model):
    """Jeu créé dans detaillesson pour une leçon"""
    lesson_content = models.ForeignKey(LessonContent, on_delete=models.CASCADE, related_name='games')
    title = models.CharField(max_length=255, help_text="Titre du jeu")
    description = models.TextField(help_text="Description du jeu")
    game_type = models.CharField(
        max_length=50,
        choices=[
            ('memory', 'Memory'),
            ('puzzle', 'Puzzle'),
            ('quiz_game', 'Jeu Quiz'),
            ('simulation', 'Simulation'),
        ],
        default='memory'
    )
    game_data = models.JSONField(help_text="Données du jeu (cartes, règles, etc.)")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name = "Jeu de leçon"
        verbose_name_plural = "Jeux de leçons"
    
    def __str__(self):
        return f"Jeu: {self.title} - {self.lesson_content.lesson.title}"

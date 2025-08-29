from django.db import models

class Lesson(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    color = models.CharField(max_length=50)
    icon = models.CharField(max_length=100)
    level = models.CharField(max_length=50)
    duration = models.CharField(max_length=20)
    
    # Nouveaux champs pour le contenu enrichi
    content = models.TextField(blank=True, null=True)  # Contenu principal de la leçon
    lesson_sections_data = models.JSONField(default=list, blank=True)  # Sections de la leçon (renommé)
    has_quiz = models.BooleanField(default=False)  # Contient un quiz
    has_game = models.BooleanField(default=False)  # Contient un jeu
    has_exercise = models.BooleanField(default=False)  # Contient des exercices
    difficulty = models.CharField(max_length=50, default='beginner')  # Niveau de difficulté
    category = models.CharField(max_length=50, default='Général')  # Catégorie
    
    def __str__(self):
        return self.title

class LessonSection(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='lesson_sections')
    title = models.CharField(max_length=255)
    content = models.TextField()
    order = models.IntegerField(default=0)
    section_type = models.CharField(max_length=50, choices=[
        ('theory', 'Théorie'),
        ('example', 'Exemple'),
        ('exercise', 'Exercice'),
        ('game', 'Jeu'),
        ('quiz', 'Quiz'),
        ('summary', 'Résumé')
    ])
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.lesson.title} - {self.title}"

class Quiz(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='lesson_quizzes')
    title = models.CharField(max_length=255)
    description = models.TextField()
    questions = models.JSONField(default=list)  # Liste des questions et réponses
    
    def __str__(self):
        return f"Quiz: {self.lesson.title} - {self.title}"

class Game(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='lesson_games')
    title = models.CharField(max_length=255)
    description = models.TextField()
    game_type = models.CharField(max_length=50, choices=[
        ('puzzle', 'Puzzle'),
        ('memory', 'Mémoire'),
        ('matching', 'Association'),
        ('drag_drop', 'Glisser-déposer'),
        ('interactive', 'Interactif')
    ])
    game_data = models.JSONField(default=dict)  # Données du jeu
    
    def __str__(self):
        return f"Jeu: {self.lesson.title} - {self.title}"

class Exercise(models.Model):
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='lesson_exercises')
    title = models.CharField(max_length=255)
    description = models.TextField()
    exercise_type = models.CharField(max_length=50, choices=[
        ('multiple_choice', 'Choix multiple'),
        ('fill_blank', 'Remplir les blancs'),
        ('coding', 'Exercice de code'),
        ('problem_solving', 'Résolution de problème')
    ])
    content = models.TextField()
    solution = models.TextField()
    
    def __str__(self):
        return f"Exercice: {self.lesson.title} - {self.title}"
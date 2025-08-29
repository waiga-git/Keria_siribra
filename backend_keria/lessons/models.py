from django.db import models
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.utils import timezone
import json
import math

class Lesson(models.Model):
    """Modèle pour une leçon principale"""
    DIFFICULTY_CHOICES = [
        ('beginner', 'Débutant'),
        ('intermediate', 'Intermédiaire'),
        ('advanced', 'Avancé')
    ]
    
    title = models.CharField(max_length=200, verbose_name="Titre")
    description = models.TextField(verbose_name="Description")
    difficulty = models.CharField(
        max_length=20, 
        choices=DIFFICULTY_CHOICES,
        default='beginner',
        verbose_name="Difficulté"
    )
    estimated_time = models.IntegerField(
        help_text="Temps estimé en minutes",
        verbose_name="Temps estimé"
    )
    image_url = models.URLField(blank=True, null=True, verbose_name="URL de l'image")
    category = models.CharField(
        max_length=100, 
        blank=True, 
        verbose_name="Catégorie"
    )
    tags = models.TextField(
        blank=True, 
        help_text="Tags séparés par des virgules",
        verbose_name="Tags"
    )
    is_active = models.BooleanField(default=True, verbose_name="Active")
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Créée le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Modifiée le")
    
    class Meta:
        ordering = ['difficulty', 'title']
        verbose_name = "Leçon"
        verbose_name_plural = "Leçons"
    
    def __str__(self):
        return self.title
    
    def get_total_chapters(self):
        """Retourne le nombre total de chapitres"""
        return self.chapters.count()
    
    def get_total_exercises(self):
        """Retourne le nombre total d'exercices"""
        return self.exercises.count()
    
    def get_total_games(self):
        """Retourne le nombre total de jeux"""
        return self.games.count()
    
    def has_quiz(self):
        """Vérifie si la leçon a un quiz"""
        return hasattr(self, 'quiz')
    
    def get_completion_requirements(self):
        """Retourne les exigences pour compléter la leçon"""
        requirements = {
            'chapters': self.get_total_chapters(),
            'quiz': 1 if self.has_quiz() else 0,
            'exercises': self.get_total_exercises(),
            'games': self.get_total_games()
        }
        return requirements
    
    def get_xp_reward(self):
        """Calcule la récompense XP basée sur la difficulté et le contenu"""
        base_xp = {
            'beginner': 50,
            'intermediate': 100,
            'advanced': 150
        }
        content_multiplier = (
            self.get_total_chapters() * 0.3 +
            (1 if self.has_quiz() else 0) * 0.2 +
            self.get_total_exercises() * 0.3 +
            self.get_total_games() * 0.2
        )
        return math.ceil(base_xp.get(self.difficulty, 50) * content_multiplier)

class LessonChapter(models.Model):
    """Chapitre d'une leçon (définition, explication, exemple, etc.)"""
    CHAPTER_TYPE_CHOICES = [
        ('introduction', 'Introduction'),
        ('definition', 'Définition'),
        ('explanation', 'Explication'),
        ('example', 'Exemple'),
        ('concept', 'Concept'),
        ('theory', 'Théorie'),
        ('practice', 'Pratique'),
        ('conclusion', 'Conclusion'),
        ('warning', 'Attention'),
        ('tip', 'Conseil'),
        ('note', 'Note importante')
    ]
    
    lesson = models.ForeignKey(
        Lesson, 
        on_delete=models.CASCADE, 
        related_name='chapters',
        verbose_name="Leçon"
    )
    title = models.CharField(max_length=200, verbose_name="Titre du chapitre")
    content = models.TextField(verbose_name="Contenu du chapitre")
    order = models.IntegerField(verbose_name="Ordre")
    chapter_type = models.CharField(
        max_length=20, 
        choices=CHAPTER_TYPE_CHOICES,
        default='explanation',
        verbose_name="Type de chapitre"
    )
    duration_estimate = models.IntegerField(
        blank=True, 
        null=True,
        help_text="Durée estimée en minutes",
        verbose_name="Durée estimée"
    )
    is_required = models.BooleanField(
        default=True,
        help_text="Ce chapitre est-il obligatoire ?",
        verbose_name="Obligatoire"
    )
    has_interaction = models.BooleanField(
        default=False,
        help_text="Ce chapitre a-t-il des interactions ?",
        verbose_name="Interactif"
    )
    
    class Meta:
        ordering = ['order']
        unique_together = ['lesson', 'order']
        verbose_name = "Chapitre de leçon"
        verbose_name_plural = "Chapitres de leçon"
    
    def __str__(self):
        return f"{self.lesson.title} - {self.title}"
    
    def clean(self):
        """Validation personnalisée"""
        if self.order < 1:
            raise ValidationError("L'ordre doit être supérieur à 0")
        
        # Vérifier que l'ordre est unique pour cette leçon
        if LessonChapter.objects.filter(
            lesson=self.lesson, 
            order=self.order
        ).exclude(pk=self.pk).exists():
            raise ValidationError(f"Un chapitre avec l'ordre {self.order} existe déjà pour cette leçon")
    
    def get_content_preview(self, max_length=100):
        """Retourne un aperçu du contenu"""
        if len(self.content) <= max_length:
            return self.content
        return self.content[:max_length] + "..."
    
    def get_estimated_xp(self):
        """Calcule l'XP estimé pour ce chapitre"""
        base_xp = 15
        if self.chapter_type in ['definition', 'concept', 'theory']:
            base_xp = 20
        elif self.chapter_type in ['example', 'practice']:
            base_xp = 25
        elif self.has_interaction:
            base_xp += 10
        return base_xp

class LessonQuiz(models.Model):
    """Quiz d'une leçon"""
    lesson = models.OneToOneField(
        Lesson, 
        on_delete=models.CASCADE, 
        related_name='quiz',
        verbose_name="Leçon"
    )
    title = models.CharField(max_length=200, verbose_name="Titre du quiz")
    description = models.TextField(verbose_name="Description et consignes")
    passing_score = models.IntegerField(
        default=70,
        help_text="Score minimum pour réussir (en pourcentage)",
        verbose_name="Score de passage"
    )
    time_limit = models.IntegerField(
        blank=True, 
        null=True,
        help_text="Limite de temps en minutes (optionnel)",
        verbose_name="Limite de temps"
    )
    max_attempts = models.IntegerField(
        default=3,
        help_text="Nombre maximum de tentatives",
        verbose_name="Tentatives max"
    )
    is_randomized = models.BooleanField(
        default=False,
        help_text="Les questions sont-elles mélangées ?",
        verbose_name="Questions mélangées"
    )
    is_active = models.BooleanField(default=True, verbose_name="Quiz actif")
    
    class Meta:
        verbose_name = "Quiz de leçon"
        verbose_name_plural = "Quiz de leçons"
    
    def __str__(self):
        return f"Quiz: {self.lesson.title}"
    
    def get_total_questions(self):
        """Retourne le nombre total de questions"""
        return self.questions.count()
    
    def get_total_points(self):
        """Calcule le total des points possibles"""
        return sum(question.points for question in self.questions.all())
    
    def get_estimated_xp(self):
        """Calcule l'XP estimé pour ce quiz"""
        base_xp = 40
        question_bonus = self.get_total_questions() * 5
        return base_xp + question_bonus

class QuizQuestion(models.Model):
    """Question d'un quiz"""
    QUESTION_TYPE_CHOICES = [
        ('multiple_choice', 'Choix multiple'),
        ('true_false', 'Vrai/Faux'),
        ('fill_blank', 'Remplir les blancs'),
        ('matching', 'Association'),
        ('ordering', 'Ordre'),
        ('open_ended', 'Question ouverte')
    ]
    
    quiz = models.ForeignKey(
        LessonQuiz, 
        on_delete=models.CASCADE, 
        related_name='questions',
        verbose_name="Quiz"
    )
    question_text = models.TextField(verbose_name="Question")
    question_type = models.CharField(
        max_length=20, 
        choices=QUESTION_TYPE_CHOICES,
        default='multiple_choice',
        verbose_name="Type de question"
    )
    order = models.IntegerField(verbose_name="Ordre")
    points = models.IntegerField(
        default=1,
        help_text="Points pour cette question",
        verbose_name="Points"
    )
    explanation = models.TextField(
        blank=True,
        help_text="Explication de la réponse",
        verbose_name="Explication"
    )
    is_required = models.BooleanField(default=True, verbose_name="Obligatoire")
    
    class Meta:
        ordering = ['order']
        unique_together = ['quiz', 'order']
        verbose_name = "Question de quiz"
        verbose_name_plural = "Questions de quiz"
    
    def __str__(self):
        return f"Question {self.order}: {self.question_text[:50]}..."
    
    def clean(self):
        """Validation personnalisée"""
        if self.order < 1:
            raise ValidationError("L'ordre doit être supérieur à 0")
        
        if self.points < 1:
            raise ValidationError("Les points doivent être supérieurs à 0")
        
        # Vérifier que l'ordre est unique pour ce quiz
        if QuizQuestion.objects.filter(
            quiz=self.quiz, 
            order=self.order
        ).exclude(pk=self.pk).exists():
            raise ValidationError(f"Une question avec l'ordre {self.order} existe déjà pour ce quiz")
    
    def get_correct_answers(self):
        """Retourne les réponses correctes"""
        return self.answers.filter(is_correct=True)
    
    def get_incorrect_answers(self):
        """Retourne les réponses incorrectes"""
        return self.answers.filter(is_correct=False)
    
    def is_multiple_correct(self):
        """Vérifie s'il y a plusieurs réponses correctes"""
        return self.get_correct_answers().count() > 1

class QuizAnswer(models.Model):
    """Réponse d'une question de quiz"""
    question = models.ForeignKey(
        QuizQuestion, 
        on_delete=models.CASCADE, 
        related_name='answers',
        verbose_name="Question"
    )
    answer_text = models.TextField(verbose_name="Réponse")
    is_correct = models.BooleanField(default=False, verbose_name="Correcte")
    order = models.IntegerField(verbose_name="Ordre")
    explanation = models.TextField(
        blank=True,
        help_text="Explication de cette réponse",
        verbose_name="Explication"
    )
    
    class Meta:
        ordering = ['order']
        unique_together = ['question', 'order']
        verbose_name = "Réponse de quiz"
        verbose_name_plural = "Réponses de quiz"
    
    def __str__(self):
        return f"{self.question.question_text[:30]}... - {self.answer_text}"
    
    def clean(self):
        """Validation personnalisée"""
        if self.order < 1:
            raise ValidationError("L'ordre doit être supérieur à 0")
        
        # Vérifier que l'ordre est unique pour cette question
        if QuizAnswer.objects.filter(
            question=self.question, 
            order=self.order
        ).exclude(pk=self.pk).exists():
            raise ValidationError(f"Une réponse avec l'ordre {self.order} existe déjà pour cette question")

class LessonExercise(models.Model):
    """Exercice pratique d'une leçon"""
    EXERCISE_TYPE_CHOICES = [
        ('practice', 'Pratique'),
        ('challenge', 'Défi'),
        ('project', 'Mini-projet'),
        ('reflection', 'Réflexion'),
        ('experiment', 'Expérience'),
        ('qcm', 'Questionnaire à choix multiples'),
        ('redaction', 'Rédaction'),
        ('code', 'Exercice de code'),
        ('problem_solving', 'Résolution de problème')
    ]
    
    lesson = models.ForeignKey(
        Lesson, 
        on_delete=models.CASCADE, 
        related_name='exercises',
        verbose_name="Leçon"
    )
    title = models.CharField(max_length=200, verbose_name="Titre de l'exercice")
    description = models.TextField(verbose_name="Description")
    content = models.TextField(verbose_name="Énoncé de l'exercice")
    instructions = models.TextField(verbose_name="Instructions détaillées")
    solution = models.TextField(verbose_name="Solution")
    order = models.IntegerField(verbose_name="Ordre")
    exercise_type = models.CharField(
        max_length=20,
        choices=EXERCISE_TYPE_CHOICES,
        default='practice',
        verbose_name="Type d'exercice"
    )
    difficulty = models.CharField(
        max_length=20,
        choices=Lesson.DIFFICULTY_CHOICES,
        default='beginner',
        verbose_name="Difficulté"
    )
    estimated_time = models.IntegerField(
        blank=True,
        null=True,
        help_text="Temps estimé en minutes",
        verbose_name="Temps estimé"
    )
    hints = models.TextField(
        blank=True,
        help_text="Indices pour aider l'utilisateur",
        verbose_name="Indices"
    )
    is_active = models.BooleanField(default=True, verbose_name="Exercice actif")
    
    class Meta:
        ordering = ['order']
        unique_together = ['lesson', 'order']
        verbose_name = "Exercice de leçon"
        verbose_name_plural = "Exercices de leçons"
    
    def __str__(self):
        return f"{self.lesson.title} - {self.title}"
    
    def clean(self):
        """Validation personnalisée"""
        if self.order < 1:
            raise ValidationError("L'ordre doit être supérieur à 0")
        
        # Vérifier que l'ordre est unique pour cette leçon
        if LessonExercise.objects.filter(
            lesson=self.lesson, 
            order=self.order
        ).exclude(pk=self.pk).exists():
            raise ValidationError(f"Un exercice avec l'ordre {self.order} existe déjà pour cette leçon")
    
    def get_estimated_xp(self):
        """Calcule l'XP estimé pour cet exercice"""
        base_xp = 30
        difficulty_multiplier = {
            'beginner': 1.0,
            'intermediate': 1.5,
            'advanced': 2.0
        }
        return math.ceil(base_xp * difficulty_multiplier.get(self.difficulty, 1.0))

class LessonGame(models.Model):
    """Jeu d'une leçon pour la gamification"""
    GAME_TYPE_CHOICES = [
        ('puzzle', 'Puzzle'),
        ('memory', 'Memory'),
        ('matching', 'Association'),
        ('ordering', 'Ordre'),
        ('word_search', 'Mots cachés'),
        ('crossword', 'Mots croisés'),
        ('drag_drop', 'Glisser-déposer'),
        ('click_sequence', 'Séquence de clics'),
        ('simulation', 'Simulation'),
        ('interactive_story', 'Histoire interactive')
    ]
    
    lesson = models.ForeignKey(
        Lesson, 
        on_delete=models.CASCADE, 
        related_name='games',
        verbose_name="Leçon"
    )
    title = models.CharField(max_length=200, verbose_name="Titre du jeu")
    description = models.TextField(verbose_name="Description du jeu")
    game_type = models.CharField(
        max_length=20,
        choices=GAME_TYPE_CHOICES,
        default='puzzle',
        verbose_name="Type de jeu"
    )
    game_data = models.JSONField(
        default=dict,
        help_text="Données du jeu (règles, cartes, images, etc.)",
        verbose_name="Données du jeu"
    )
    order = models.IntegerField(verbose_name="Ordre")
    estimated_time = models.IntegerField(
        blank=True,
        null=True,
        help_text="Temps estimé en minutes",
        verbose_name="Temps estimé"
    )
    is_required = models.BooleanField(
        default=False,
        help_text="Ce jeu est-il obligatoire ?",
        verbose_name="Obligatoire"
    )
    is_active = models.BooleanField(default=True, verbose_name="Jeu actif")
    
    class Meta:
        ordering = ['order']
        unique_together = ['lesson', 'order']
        verbose_name = "Jeu de leçon"
        verbose_name_plural = "Jeux de leçons"
    
    def __str__(self):
        return f"{self.lesson.title} - {self.title}"
    
    def clean(self):
        """Validation personnalisée"""
        if self.order < 1:
            raise ValidationError("L'ordre doit être supérieur à 0")
        
        # Vérifier que l'ordre est unique pour cette leçon
        if LessonGame.objects.filter(
            lesson=self.lesson, 
            order=self.order
        ).exclude(pk=self.pk).exists():
            raise ValidationError(f"Un jeu avec l'ordre {self.order} existe déjà pour cette leçon")
    
    def get_game_rules(self):
        """Retourne les règles du jeu depuis game_data"""
        return self.game_data.get('rules', '')
    
    def get_game_assets(self):
        """Retourne les assets du jeu depuis game_data"""
        return self.game_data.get('assets', {})
    
    def get_estimated_xp(self):
        """Calcule l'XP estimé pour ce jeu"""
        base_xp = 20
        if self.game_type in ['puzzle', 'simulation']:
            base_xp = 30
        elif self.game_type in ['interactive_story', 'drag_drop']:
            base_xp = 25
        return base_xp

class UserLessonProgress(models.Model):
    """Progression d'un utilisateur sur une leçon spécifique"""
    user = models.ForeignKey(
        User, 
        on_delete=models.CASCADE,
        verbose_name="Utilisateur"
    )
    lesson = models.ForeignKey(
        Lesson, 
        on_delete=models.CASCADE,
        verbose_name="Leçon"
    )
    chapters_completed = models.ManyToManyField(
        LessonChapter, 
        blank=True,
        verbose_name="Chapitres terminés"
    )
    quiz_completed = models.BooleanField(default=False, verbose_name="Quiz terminé")
    quiz_score = models.IntegerField(
        null=True, 
        blank=True,
        verbose_name="Score du quiz"
    )
    quiz_attempts = models.IntegerField(default=0, verbose_name="Tentatives de quiz")
    quiz_best_score = models.IntegerField(
        null=True,
        blank=True,
        verbose_name="Meilleur score"
    )
    exercises_completed = models.ManyToManyField(
        LessonExercise, 
        blank=True,
        verbose_name="Exercices terminés"
    )
    games_completed = models.ManyToManyField(
        LessonGame,
        blank=True,
        verbose_name="Jeux terminés"
    )
    is_fully_completed = models.BooleanField(default=False, verbose_name="Complètement terminée")
    started_at = models.DateTimeField(auto_now_add=True, verbose_name="Commencée le")
    completed_at = models.DateTimeField(null=True, blank=True, verbose_name="Terminée le")
    last_activity = models.DateTimeField(auto_now=True, verbose_name="Dernière activité")
    time_spent = models.IntegerField(
        default=0,
        help_text="Temps passé en minutes",
        verbose_name="Temps passé"
    )
    
    class Meta:
        unique_together = ['user', 'lesson']
        verbose_name = "Progression de leçon"
        verbose_name_plural = "Progressions de leçons"
    
    def __str__(self):
        return f"{self.user.username} - {self.lesson.title}"
    
    def calculate_completion_percentage(self):
        """Calcule le pourcentage de completion de la leçon"""
        total_items = (
            self.lesson.chapters.filter(is_required=True).count() + 
            (1 if self.lesson.has_quiz() else 0) +
            self.lesson.exercises.count() +
            self.lesson.games.filter(is_required=True).count()
        )
        
        if total_items == 0:
            return 0
            
        completed_items = (
            self.chapters_completed.filter(is_required=True).count() + 
            (1 if self.quiz_completed else 0) +
            self.exercises_completed.count() +
            self.games_completed.filter(is_required=True).count()
        )
        
        return round((completed_items / total_items) * 100, 1)
    
    def get_completion_status(self):
        """Retourne le statut de completion détaillé"""
        return {
            'chapters': {
                'completed': self.chapters_completed.count(),
                'total': self.lesson.get_total_chapters(),
                'required': self.lesson.chapters.filter(is_required=True).count()
            },
            'quiz': {
                'completed': self.quiz_completed,
                'score': self.quiz_score,
                'best_score': self.quiz_best_score,
                'attempts': self.quiz_attempts
            },
            'exercises': {
                'completed': self.exercises_completed.count(),
                'total': self.lesson.get_total_exercises()
            },
            'games': {
                'completed': self.games_completed.count(),
                'total': self.lesson.get_total_games(),
                'required': self.lesson.games.filter(is_required=True).count()
            },
            'overall': {
                'percentage': self.calculate_completion_percentage(),
                'fully_completed': self.is_fully_completed
            }
        }
    
    def mark_chapter_completed(self, chapter):
        """Marque un chapitre comme terminé"""
        if chapter.lesson == self.lesson:
            self.chapters_completed.add(chapter)
            self.save()
            return True
        return False
    
    def mark_quiz_completed(self, score):
        """Marque le quiz comme terminé avec un score"""
        self.quiz_completed = True
        self.quiz_score = score
        self.quiz_attempts += 1
        
        if self.quiz_best_score is None or score > self.quiz_best_score:
            self.quiz_best_score = score
        
        self.save()
    
    def mark_exercise_completed(self, exercise):
        """Marque un exercice comme terminé"""
        if exercise.lesson == self.lesson:
            self.exercises_completed.add(exercise)
            self.save()
            return True
        return False
    
    def mark_game_completed(self, game):
        """Marque un jeu comme terminé"""
        if game.lesson == self.lesson:
            self.games_completed.add(game)
            self.save()
            return True
        return False
    
    def check_completion(self):
        """Vérifie si la leçon est complètement terminée"""
        if self.is_fully_completed:
            return True
            
        completion_percentage = self.calculate_completion_percentage()
        if completion_percentage >= 100:
            self.is_fully_completed = True
            self.completed_at = timezone.now()
            self.save()
            return True
        
        return False
    
    def get_earned_xp(self):
        """Calcule l'XP gagné pour cette leçon"""
        if not self.is_fully_completed:
            return 0
        
        base_xp = self.lesson.get_xp_reward()
        
        # Bonus pour le score du quiz
        if self.quiz_completed and self.quiz_score:
            if self.quiz_score >= 90:
                base_xp += 25
            elif self.quiz_score >= 80:
                base_xp += 15
        
        # Bonus pour le temps
        if self.time_spent <= self.lesson.estimated_time:
            base_xp += 15
        
        return base_xp
    
    def add_time_spent(self, minutes):
        """Ajoute du temps passé"""
        self.time_spent += minutes
        self.save()

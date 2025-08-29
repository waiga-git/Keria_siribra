from django.db import models
from django.contrib.auth.models import User

class Jeu(models.Model):
    DIFFICULTY_CHOICES = [
        ('beginner', 'Débutant'),
        ('intermediate', 'Intermédiaire'),
        ('advanced', 'Avancé'),
    ]
    
    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=100)
    difficulty = models.CharField(max_length=20, choices=DIFFICULTY_CHOICES)
    min_age = models.PositiveIntegerField(default=5, help_text="Âge minimum recommandé")
    max_age = models.PositiveIntegerField(default=12, help_text="Âge maximum recommandé")
    duration = models.PositiveIntegerField(default=15, help_text="Durée estimée en minutes")
    image_url = models.URLField(blank=True, null=True)
    game_url = models.URLField(blank=True, null=True)
    instructions = models.TextField(blank=True, null=True)
    learning_objectives = models.TextField(blank=True, null=True, help_text="Liste des objectifs d'apprentissage (séparés par des virgules)")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

    class Meta:
        verbose_name = "Jeu"
        verbose_name_plural = "Jeux"

class JeuScore(models.Model):
    jeu = models.ForeignKey(Jeu, on_delete=models.CASCADE, related_name='scores')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    score = models.IntegerField()
    time_spent = models.IntegerField(help_text="Temps en secondes")
    completed_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.jeu.title} - {self.score}"

    class Meta:
        verbose_name = "Score de jeu"
        verbose_name_plural = "Scores de jeux"
        ordering = ['-score', 'time_spent']

class AnimalQuizGame(models.Model):
    """Modèle pour le jeu de quiz des animaux"""
    title = models.CharField(max_length=255, default="Devine l'Animal")
    description = models.TextField(default="Quiz amusant pour apprendre les animaux")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

class AnimalQuestion(models.Model):
    """Questions pour le quiz des animaux"""
    game = models.ForeignKey(AnimalQuizGame, on_delete=models.CASCADE)
    animal_name = models.CharField(max_length=100)
    emoji = models.CharField(max_length=10)
    options = models.JSONField(help_text="Liste des options de réponse")
    correct_answer = models.CharField(max_length=100)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.animal_name} ({self.emoji})"

class AnimalGameSession(models.Model):
    """Session de jeu pour le quiz des animaux"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    game = models.ForeignKey(AnimalQuizGame, on_delete=models.CASCADE)
    score = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    streak = models.IntegerField(default=0)
    time_spent = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.game.title} - Niveau {self.level}"

class ColorMemoryGame(models.Model):
    """Modèle pour le jeu de memory des couleurs"""
    title = models.CharField(max_length=255, default="Memory des Couleurs")
    description = models.TextField(default="Jeu de mémoire avec des couleurs")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

class ColorCard(models.Model):
    """Cartes de couleur pour le memory"""
    game = models.ForeignKey(ColorMemoryGame, on_delete=models.CASCADE)
    color_name = models.CharField(max_length=50)
    emoji = models.CharField(max_length=10)
    color_code = models.CharField(max_length=20, help_text="Code couleur CSS (ex: bg-red-500)")
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.color_name} ({self.emoji})"

class ColorMemorySession(models.Model):
    """Session de jeu pour le memory des couleurs"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    game = models.ForeignKey(ColorMemoryGame, on_delete=models.CASCADE)
    score = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    moves = models.IntegerField(default=0)
    time_spent = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.game.title} - Niveau {self.level}"

class ShapePuzzleGame(models.Model):
    """Modèle pour le jeu de puzzle des formes"""
    title = models.CharField(max_length=255, default="Puzzle des Formes")
    description = models.TextField(default="Assemble les pièces dans le bon ordre")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

class PuzzleShape(models.Model):
    """Formes pour le puzzle"""
    game = models.ForeignKey(ShapePuzzleGame, on_delete=models.CASCADE)
    shape_name = models.CharField(max_length=50)
    emoji = models.CharField(max_length=10)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.shape_name} ({self.emoji})"

class PuzzleSession(models.Model):
    """Session de jeu pour le puzzle des formes"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    game = models.ForeignKey(ShapePuzzleGame, on_delete=models.CASCADE)
    score = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    moves = models.IntegerField(default=0)
    time_spent = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)
    started_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.game.title} - Niveau {self.level}"

class AvatarCreatorGame(models.Model):
    """Modèle pour le créateur d'avatar"""
    title = models.CharField(max_length=255, default="Créateur d'Avatar")
    description = models.TextField(default="Crée ton personnage virtuel")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

class AvatarChallenge(models.Model):
    """Défis pour le créateur d'avatar"""
    game = models.ForeignKey(AvatarCreatorGame, on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    description = models.TextField()
    theme = models.CharField(max_length=100)
    emoji = models.CharField(max_length=10)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['order']
    
    def __str__(self):
        return f"{self.title} ({self.theme})"

class AvatarPart(models.Model):
    """Parties d'avatar disponibles"""
    PART_TYPES = [
        ('hair', 'Coiffure'),
        ('eyes', 'Yeux'),
        ('mouth', 'Bouche'),
        ('clothes', 'Vêtements'),
        ('accessories', 'Accessoires'),
        ('colors', 'Couleurs'),
    ]
    
    game = models.ForeignKey(AvatarCreatorGame, on_delete=models.CASCADE)
    part_type = models.CharField(max_length=20, choices=PART_TYPES)
    name = models.CharField(max_length=100)
    emoji = models.CharField(max_length=10)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['part_type', 'order']
    
    def __str__(self):
        return f"{self.get_part_type_display()} - {self.name}"

class AvatarSession(models.Model):
    """Session de création d'avatar"""
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    game = models.ForeignKey(AvatarCreatorGame, on_delete=models.CASCADE)
    score = models.IntegerField(default=0)
    level = models.IntegerField(default=1)
    current_challenge = models.ForeignKey(AvatarChallenge, on_delete=models.CASCADE, null=True)
    avatar_data = models.JSONField(default=dict, help_text="Configuration de l'avatar créé")
    completed_challenges = models.JSONField(default=list, help_text="Liste des défis terminés")
    started_at = models.DateTimeField(auto_now_add=True)
    last_played = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username} - {self.game.title} - Niveau {self.level}"

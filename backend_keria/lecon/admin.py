from django.contrib import admin
from django import forms
from .models import Lesson

class LessonAdminForm(forms.ModelForm):
    # Définir des choix pour les couleurs et icônes
    COLOR_CHOICES = [
        ('blue', 'Bleu'),
        ('green', 'Vert'),
        ('yellow', 'Jaune'),
        ('red', 'Rouge'),
        ('purple', 'Violet'),
        ('orange', 'Orange'),
        ('pink', 'Rose'),
        ('indigo', 'Indigo'),
        ('teal', 'Teal'),
        ('cyan', 'Cyan'),
    ]
    
    ICON_CHOICES = [
        ('brain', '🧠 Cerveau'),
        ('bot', '🤖 Robot'),
        ('layers', '📚 Couches'),
        ('puzzle', '🧩 Puzzle'),
        ('video', '🎥 Vidéo'),
        ('star', '⭐ Étoile'),
        ('headphones', '🎧 Casque'),
        ('code', '💻 Code'),
        ('book', '📖 Livre'),
        ('lightbulb', '💡 Ampoule'),
        ('target', '🎯 Cible'),
        ('zap', '⚡ Éclair'),
        ('heart', '❤️ Cœur'),
        ('music', '🎵 Musique'),
        ('camera', '📷 Caméra'),
        ('gamepad', '🎮 Manette'),
        ('palette', '🎨 Palette'),
        ('globe', '🌍 Globe'),
        ('shield', '🛡️ Bouclier'),
    ]
    
    LEVEL_CHOICES = [
        ('débutant', 'Débutant'),
        ('intermédiaire', 'Intermédiaire'),
        ('avancé', 'Avancé'),
    ]
    
    DURATION_CHOICES = [
        ('5 min', '5 minutes'),
        ('10 min', '10 minutes'),
        ('15 min', '15 minutes'),
        ('20 min', '20 minutes'),
        ('30 min', '30 minutes'),
        ('45 min', '45 minutes'),
        ('1h', '1 heure'),
    ]
    
    color = forms.ChoiceField(choices=COLOR_CHOICES, label="Couleur")
    icon = forms.ChoiceField(choices=ICON_CHOICES, label="Icône")
    level = forms.ChoiceField(choices=LEVEL_CHOICES, label="Niveau")
    duration = forms.ChoiceField(choices=DURATION_CHOICES, label="Durée")
    
    class Meta:
        model = Lesson
        fields = '__all__'
        widgets = {
            'title': forms.TextInput(attrs={'size': 60}),
            'description': forms.Textarea(attrs={'rows': 4, 'cols': 60}),
        }

@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    form = LessonAdminForm
    
    list_display = ('title', 'level', 'duration', 'color', 'icon')
    list_filter = ('level', 'color')
    search_fields = ('title', 'description')
    ordering = ('id',)
    
    fieldsets = (
        ('Informations de base', {
            'fields': ('title', 'description')
        }),
        ('Apparence', {
            'fields': ('color', 'icon'),
            'classes': ('collapse',)
        }),
        ('Métadonnées', {
            'fields': ('level', 'duration'),
            'classes': ('collapse',)
        }),
    )
    


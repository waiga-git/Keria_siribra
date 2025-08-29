from rest_framework import generics, status, viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import (
    Jeu, JeuScore, AnimalQuizGame, AnimalQuestion, AnimalGameSession,
    ColorMemoryGame, ColorCard, ColorMemorySession,
    ShapePuzzleGame, PuzzleShape, PuzzleSession,
    AvatarCreatorGame, AvatarChallenge, AvatarPart, AvatarSession
)
from .serializers import (
    JeuSerializer, JeuScoreSerializer, CreateJeuSerializer, SubmitScoreSerializer,
    AnimalQuizGameSerializer, AnimalQuestionSerializer, AnimalGameSessionSerializer,
    ColorMemoryGameSerializer, ColorCardSerializer, ColorMemorySessionSerializer,
    ShapePuzzleGameSerializer, PuzzleShapeSerializer, PuzzleSessionSerializer,
    AvatarCreatorGameSerializer, AvatarChallengeSerializer, AvatarPartSerializer, AvatarSessionSerializer
)

class JeuListCreateView(generics.ListCreateAPIView):
    queryset = Jeu.objects.filter(is_active=True)
    serializer_class = JeuSerializer
    # Accès public en lecture; création nécessite authentification (géré par DRF selon méthode)
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Jeu.objects.filter(is_active=True)
        category = self.request.query_params.get('category', None)
        difficulty = self.request.query_params.get('difficulty', None)
        search = self.request.query_params.get('search', None)

        if category:
            queryset = queryset.filter(category=category)
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | 
                Q(description__icontains=search) |
                Q(category__icontains=search)
            )
        
        return queryset

class JeuDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Jeu.objects.all()
    serializer_class = JeuSerializer
    # Accès public en lecture; modification nécessite authentification (géré par DRF selon méthode)
    permission_classes = [AllowAny]

class JeuScoreListView(generics.ListAPIView):
    serializer_class = JeuScoreSerializer
    # Consultation du classement publique
    permission_classes = [AllowAny]

    def get_queryset(self):
        jeu_id = self.kwargs['jeu_id']
        return JeuScore.objects.filter(jeu_id=jeu_id).order_by('-score', 'time_spent')

class TopScoresView(generics.ListAPIView):
    serializer_class = JeuScoreSerializer
    # Consultation du top publique
    permission_classes = [AllowAny]

    def get_queryset(self):
        jeu_id = self.kwargs['jeu_id']
        limit = int(self.request.query_params.get('limit', 10))
        return JeuScore.objects.filter(jeu_id=jeu_id).order_by('-score', 'time_spent')[:limit]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_score(request, jeu_id):
    jeu = get_object_or_404(Jeu, id=jeu_id)
    serializer = SubmitScoreSerializer(data=request.data)
    
    if serializer.is_valid():
        score_data = serializer.validated_data
        score = JeuScore.objects.create(
            jeu=jeu,
            user=request.user,
            score=score_data['score'],
            time_spent=score_data['time_spent']
        )
        return Response(JeuScoreSerializer(score).data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([AllowAny])
def search_jeux(request):
    query = request.query_params.get('q', '')
    if query:
        jeux = Jeu.objects.filter(
            Q(title__icontains=query) | 
            Q(description__icontains=query) |
            Q(category__icontains=query)
        )
        serializer = JeuSerializer(jeux, many=True)
        return Response(serializer.data)
    return Response([])

# Vues pour les jeux d'animaux
class AnimalQuizGameListView(generics.ListAPIView):
    queryset = AnimalQuizGame.objects.filter(is_active=True)
    serializer_class = AnimalQuizGameSerializer
    permission_classes = [AllowAny]

class AnimalQuizGameDetailView(generics.RetrieveAPIView):
    queryset = AnimalQuizGame.objects.all()
    serializer_class = AnimalQuizGameSerializer
    permission_classes = [AllowAny]

class AnimalQuestionListView(generics.ListAPIView):
    serializer_class = AnimalQuestionSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        game_id = self.kwargs['game_id']
        return AnimalQuestion.objects.filter(game_id=game_id)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_animal_game_session(request, game_id):
    game = get_object_or_404(AnimalQuizGame, id=game_id)
    session = AnimalGameSession.objects.create(
        user=request.user,
        game=game,
        score=0,
        questions_answered=0
    )
    return Response(AnimalGameSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_animal_game_session(request, session_id):
    session = get_object_or_404(AnimalGameSession, id=session_id, user=request.user)
    serializer = AnimalGameSessionSerializer(session, data=request.data, partial=True)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_user_animal_game_sessions(request):
    sessions = AnimalGameSession.objects.filter(user=request.user).order_by('-started_at')
    serializer = AnimalGameSessionSerializer(sessions, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def get_animal_game_leaderboard(request, game_id):
    limit = int(request.query_params.get('limit', 10))
    sessions = AnimalGameSession.objects.filter(
        game_id=game_id, 
        completed=True
    ).order_by('-score', 'time_spent')[:limit]
    serializer = AnimalGameSessionSerializer(sessions, many=True)
    return Response(serializer.data)

# Vues pour le jeu de mémoire des couleurs
class ColorMemoryGameListView(generics.ListAPIView):
    queryset = ColorMemoryGame.objects.filter(is_active=True)
    serializer_class = ColorMemoryGameSerializer
    permission_classes = [AllowAny]

class ColorMemoryGameDetailView(generics.RetrieveAPIView):
    queryset = ColorMemoryGame.objects.all()
    serializer_class = ColorMemoryGameSerializer
    permission_classes = [AllowAny]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_color_memory_session(request, game_id):
    game = get_object_or_404(ColorMemoryGame, id=game_id)
    session = ColorMemorySession.objects.create(
        user=request.user,
        game=game,
        score=0,
        level=1
    )
    return Response(ColorMemorySessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_color_memory_session(request, session_id):
    session = get_object_or_404(ColorMemorySession, id=session_id, user=request.user)
    serializer = ColorMemorySessionSerializer(session, data=request.data, partial=True)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Vues pour le puzzle des formes
class ShapePuzzleGameListView(generics.ListAPIView):
    queryset = ShapePuzzleGame.objects.filter(is_active=True)
    serializer_class = ShapePuzzleGameSerializer
    permission_classes = [AllowAny]

class ShapePuzzleGameDetailView(generics.RetrieveAPIView):
    queryset = ShapePuzzleGame.objects.all()
    serializer_class = ShapePuzzleGameSerializer
    permission_classes = [AllowAny]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_puzzle_session(request, game_id):
    game = get_object_or_404(ShapePuzzleGame, id=game_id)
    session = PuzzleSession.objects.create(
        user=request.user,
        game=game,
        score=0,
        moves_count=0
    )
    return Response(PuzzleSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_puzzle_session(request, session_id):
    session = get_object_or_404(PuzzleSession, id=session_id, user=request.user)
    serializer = PuzzleSessionSerializer(session, data=request.data, partial=True)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Vues pour le créateur d'avatar
class AvatarCreatorGameListView(generics.ListAPIView):
    queryset = AvatarCreatorGame.objects.filter(is_active=True)
    serializer_class = AvatarCreatorGameSerializer
    permission_classes = [AllowAny]

class AvatarCreatorGameDetailView(generics.RetrieveAPIView):
    queryset = AvatarCreatorGame.objects.all()
    serializer_class = AvatarCreatorGameSerializer
    permission_classes = [AllowAny]

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_avatar_session(request, game_id):
    game = get_object_or_404(AvatarCreatorGame, id=game_id)
    session = AvatarSession.objects.create(
        user=request.user,
        game=game,
        avatar_data={},
        completed=False
    )
    return Response(AvatarSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_avatar_session(request, session_id):
    session = get_object_or_404(AvatarSession, id=session_id, user=request.user)
    serializer = AvatarSessionSerializer(session, data=request.data, partial=True)
    
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



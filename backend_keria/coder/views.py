from rest_framework import generics, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db.models import Q, Count, Avg
import subprocess
import tempfile
import os
import time
from .models import CodeExercise, CodeSubmission, CodeDraft
from .serializers import (
    CodeExerciseSerializer, CreateCodeExerciseSerializer, CodeSubmissionSerializer,
    CodeExecutionSerializer, CodeExecutionResultSerializer, CodeDraftSerializer
)

class CodeExerciseListView(generics.ListCreateAPIView):
    queryset = CodeExercise.objects.filter(is_active=True)
    serializer_class = CodeExerciseSerializer
    # Accès public en lecture; création nécessite authentification
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = CodeExercise.objects.filter(is_active=True)
        language = self.request.query_params.get('language', None)
        difficulty = self.request.query_params.get('difficulty', None)
        search = self.request.query_params.get('search', None)

        if language:
            queryset = queryset.filter(language=language)
        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | 
                Q(description__icontains=search)
            )
        
        return queryset

class CodeExerciseDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = CodeExercise.objects.all()
    serializer_class = CodeExerciseSerializer
    # Accès public en lecture; modification nécessite authentification
    permission_classes = [AllowAny]

class CodeSubmissionListView(generics.ListAPIView):
    serializer_class = CodeSubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CodeSubmission.objects.filter(user=self.request.user)

class ExerciseSubmissionListView(generics.ListAPIView):
    serializer_class = CodeSubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        exercise_id = self.kwargs['exercise_id']
        return CodeSubmission.objects.filter(exercise_id=exercise_id, user=self.request.user)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def execute_code(request):
    serializer = CodeExecutionSerializer(data=request.data)
    
    if serializer.is_valid():
        data = serializer.validated_data
        code = data['code']
        language = data['language']
        exercise_id = data.get('exercise_id')
        
        # Exécution du code (exemple simple pour Python)
        start_time = time.time()
        output = ""
        error = ""
        is_correct = False
        
        try:
            if language.lower() == 'python':
                # Créer un fichier temporaire
                with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
                    f.write(code)
                    temp_file = f.name
                
                # Exécuter le code
                result = subprocess.run(
                    ['python', temp_file], 
                    capture_output=True, 
                    text=True, 
                    timeout=10
                )
                
                output = result.stdout
                error = result.stderr
                
                # Nettoyer le fichier temporaire
                os.unlink(temp_file)
                
                # Vérifier si c'est correct (si un exercice est spécifié)
                if exercise_id:
                    exercise = get_object_or_404(CodeExercise, id=exercise_id)
                    is_correct = output.strip() == exercise.expected_output.strip()
                
            else:
                error = f"Langage {language} non supporté"
                
        except subprocess.TimeoutExpired:
            error = "Timeout: Le code a pris trop de temps à s'exécuter"
        except Exception as e:
            error = str(e)
        
        execution_time = time.time() - start_time
        
        result_data = {
            'output': output,
            'error': error,
            'execution_time': execution_time,
            'is_correct': is_correct
        }
        
        return Response(result_data)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_solution(request, exercise_id):
    exercise = get_object_or_404(CodeExercise, id=exercise_id)
    serializer = CodeExecutionSerializer(data=request.data)
    
    if serializer.is_valid():
        data = serializer.validated_data
        code = data['code']
        language = data['language']
        
        # Exécuter le code
        start_time = time.time()
        output = ""
        error = ""
        is_correct = False
        
        try:
            if language.lower() == 'python':
                with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
                    f.write(code)
                    temp_file = f.name
                
                result = subprocess.run(
                    ['python', temp_file], 
                    capture_output=True, 
                    text=True, 
                    timeout=10
                )
                
                output = result.stdout
                error = result.stderr
                os.unlink(temp_file)
                
                # Vérifier si c'est correct
                is_correct = output.strip() == exercise.expected_output.strip()
                
            else:
                error = f"Langage {language} non supporté"
                
        except subprocess.TimeoutExpired:
            error = "Timeout: Le code a pris trop de temps à s'exécuter"
        except Exception as e:
            error = str(e)
        
        execution_time = time.time() - start_time
        
        # Créer la soumission
        submission = CodeSubmission.objects.create(
            exercise=exercise,
            user=request.user,
            code=code,
            output=output,
            is_correct=is_correct,
            execution_time=execution_time
        )
        
        return Response(CodeSubmissionSerializer(submission).data, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def code_draft(request, exercise_id):
    exercise = get_object_or_404(CodeExercise, id=exercise_id)
    
    if request.method == 'GET':
        draft = CodeDraft.objects.filter(exercise=exercise, user=request.user).first()
        if draft:
            serializer = CodeDraftSerializer(draft)
            return Response(serializer.data)
        return Response({'code': ''})
    
    elif request.method == 'POST':
        serializer = CodeDraftSerializer(data=request.data)
        if serializer.is_valid():
            draft, created = CodeDraft.objects.get_or_create(
                exercise=exercise,
                user=request.user,
                defaults={'code': serializer.validated_data['code']}
            )
            if not created:
                draft.code = serializer.validated_data['code']
                draft.save()
            return Response(CodeDraftSerializer(draft).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def exercise_stats(request, exercise_id):
    exercise = get_object_or_404(CodeExercise, id=exercise_id)
    
    submissions = CodeSubmission.objects.filter(exercise=exercise)
    total_submissions = submissions.count()
    correct_submissions = submissions.filter(is_correct=True).count()
    success_rate = (correct_submissions / total_submissions * 100) if total_submissions > 0 else 0
    average_execution_time = submissions.aggregate(avg=Avg('execution_time'))['avg'] or 0
    
    stats = {
        'total_submissions': total_submissions,
        'correct_submissions': correct_submissions,
        'success_rate': success_rate,
        'average_execution_time': average_execution_time
    }
    
    return Response(stats)

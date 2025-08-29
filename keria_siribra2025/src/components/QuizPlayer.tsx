import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { XCircle, Trophy, Star, Clock, Target } from 'lucide-react';

interface QuizPlayerProps {
  quiz: any;
  onComplete: (score: number, correctAnswers: number, totalQuestions: number) => void;
  onClose: () => void;
}

const QuizPlayer: React.FC<QuizPlayerProps> = ({ quiz, onComplete, onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // on stocke l'ID de la réponse si dispo, sinon le texte
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number | string }>({});
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(
    Math.max(1, Number(quiz?.time_limit ?? 1)) * 60
  );

  const questions = quiz?.questions || [];
  const totalQuestions = questions.length;

  useEffect(() => {
    if (quizStarted && !quizCompleted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleQuizComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, quizCompleted, timeRemaining]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  // Sélectionne la réponse par ID si présent, sinon par texte
  const handleAnswerSelect = (questionIndex: number, answer: any) => {
    const value = typeof answer?.id !== 'undefined' ? answer.id : String(answer?.answer_text ?? '');
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: value }));
  };

  // Calcule les résultats de façon robuste (ID prioritaire, sinon texte normalisé)
  const computeResults = () => {
    let correct = 0;

    for (let i = 0; i < totalQuestions; i++) {
      const q = questions[i];
      const selected = selectedAnswers[i];

      if (!q) continue;

      const correctAns = q.answers?.find((a: any) => a.is_correct);
      if (!correctAns) continue;

      // Cas 1 : comparaison par ID (fiable)
      const selectedIsId = typeof selected === 'number';
      if (selectedIsId && typeof correctAns.id !== 'undefined' && selected === correctAns.id) {
        correct++;
        continue;
      }

      // Cas 2 : fallback par texte (normalisé)
      const selText = String(selected ?? '').trim().toLowerCase();
      const correctText = String(correctAns?.answer_text ?? '').trim().toLowerCase();
      if (!selectedIsId && selText && correctText && selText === correctText) {
        correct++;
      }
    }

    const percentage = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;
    const passed = percentage >= Number(quiz?.passing_score ?? 70);
    return { correct, percentage, passed };
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((i) => i + 1);
    } else {
      handleQuizComplete();
    }
  };

  const handleQuizComplete = () => {
    setQuizCompleted(true);
    const { correct, percentage } = computeResults();
    // onComplete(score%, nb bonnes réponses, total)
    onComplete(percentage, correct, totalQuestions);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (quizCompleted) {
    const { correct, percentage, passed } = computeResults();

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-2xl">
          <CardHeader
            className={`text-center ${
              passed
                ? 'bg-gradient-to-r from-kid-green to-kid-blue'
                : 'bg-gradient-to-r from-kid-red to-kid-orange'
            } text-white`}
          >
            <CardTitle className="flex items-center justify-center gap-2">
              {passed ? <Trophy className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
              {passed ? 'Quiz réussi !' : 'Quiz échoué'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">{passed ? '🎉' : '😔'}</div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-kid-blue">{correct}</div>
                <div className="text-sm text-gray-600">Bonnes réponses</div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-kid-green">{totalQuestions}</div>
                <div className="text-sm text-gray-600">Total questions</div>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-lg font-semibold text-kid-blue mb-2">Score : {percentage}%</div>
              <Progress value={percentage} className="w-full" />
              <div className="text-sm text-gray-600 mt-1">
                Score minimum requis : {quiz.passing_score}%
              </div>
            </div>

            {passed && (
              <div className="mb-6 p-4 bg-kid-green/10 rounded-lg border border-kid-green">
                <h4 className="font-semibold text-kid-green mb-2">🏆 Félicitations !</h4>
                <p className="text-sm text-gray-700">
                  Tu as réussi le quiz ! Tu comprends bien ce concept d&apos;IA.
                </p>
              </div>
            )}

            {!passed && (
              <div className="mb-6 p-4 bg-kid-red/10 rounded-lg border border-kid-red">
                <h4 className="font-semibold text-kid-red mb-2">💡 Conseils</h4>
                <p className="text-sm text-gray-700">
                  Relis la leçon et réessaie le quiz. L&apos;apprentissage se fait par la pratique !
                </p>
              </div>
            )}

            <Button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-kid-blue to-kid-purple hover:from-blue-600 hover:to-purple-600"
            >
              <Star className="h-4 w-4 mr-2" />
              Continuer l&apos;apprentissage
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!quizStarted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-2xl">
          <CardHeader className="bg-gradient-to-r from-kid-green to-kid-blue text-white text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              🎯 {quiz?.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 text-center">
            <div className="text-6xl mb-4">🧠</div>
            <h3 className="text-2xl font-bold text-kid-blue mb-4">Prêt pour le quiz ?</h3>

            <div className="space-y-4 mb-6 text-left">
              <div className="p-3 bg-kid-yellow/10 rounded-lg border border-kid-yellow">
                <h4 className="font-semibold text-kid-blue mb-1">📋 Instructions</h4>
                <p className="text-sm text-gray-700">{quiz?.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-kid-blue/10 rounded-lg border border-kid-blue">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Temps : {quiz?.time_limit} min</span>
                  </div>
                </div>
                <div className="p-3 bg-kid-green/10 rounded-lg border border-kid-green">
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4" />
                    <span>Score min : {quiz?.passing_score}%</span>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleStartQuiz}
              size="lg"
              className="bg-gradient-to-r from-kid-green to-kid-blue hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 text-lg"
            >
              <Star className="h-6 w-6 mr-2" />
              Commencer le quiz !
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = totalQuestions > 0 ? ((currentQuestionIndex + 1) / totalQuestions) * 100 : 0;

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-kid-green to-kid-blue text-white">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              🎯 Question {currentQuestionIndex + 1} sur {totalQuestions}
            </CardTitle>
            <div className="flex items-center gap-4 text-sm">
              <span>⏱️ {formatTime(timeRemaining)}</span>
              <span>🎯 {quiz?.passing_score}% requis</span>
            </div>
          </div>
          <Progress value={progress} className="w-full mt-2" />
        </CardHeader>

        <CardContent className="p-6">
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-kid-blue mb-4">
              {currentQuestion?.question_text}
            </h3>

            <div className="space-y-3">
              {currentQuestion?.answers?.map((answer: any, index: number) => {
                const choiceValue =
                  typeof answer?.id !== 'undefined' ? answer.id : String(answer?.answer_text ?? '');
                const isSelected = selectedAnswers[currentQuestionIndex] === choiceValue;

                return (
                  <Button
                    key={typeof answer?.id !== 'undefined' ? answer.id : index}
                    variant="outline"
                    className={`w-full justify-start p-4 h-auto text-left ${
                      isSelected
                        ? 'border-kid-blue bg-kid-blue/10 text-kid-blue'
                        : 'border-gray-200 hover:border-kid-blue'
                    }`}
                    onClick={() => handleAnswerSelect(currentQuestionIndex, answer)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span>{answer?.answer_text}</span>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} sur {totalQuestions}
            </div>

            <div className="flex gap-3">
              {currentQuestionIndex > 0 && (
                <Button variant="outline" onClick={() => setCurrentQuestionIndex((i) => i - 1)}>
                  Précédent
                </Button>
              )}

              <Button
                onClick={handleNextQuestion}
                disabled={typeof selectedAnswers[currentQuestionIndex] === 'undefined'}
                className="bg-kid-green hover:bg-green-600"
              >
                {currentQuestionIndex === totalQuestions - 1 ? 'Terminer' : 'Suivant'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizPlayer;

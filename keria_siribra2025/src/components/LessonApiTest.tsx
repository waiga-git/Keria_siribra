import { useState, useEffect } from "react";
import { lessonService, Lesson } from "@/services";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const LessonApiTest = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testLessonApi = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("🧪 Test de l'API des leçons...");
      const fetchedLessons = await lessonService.getAllLessons();
      console.log("📚 Leçons récupérées:", fetchedLessons);
      setLessons(fetchedLessons);
    } catch (error) {
      console.error('❌ Erreur API des leçons:', error);
      setError(error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-blue-50 border-2 border-blue-300">
      <CardHeader>
        <CardTitle className="text-blue-800">🧪 Test API des Leçons</CardTitle>
      </CardHeader>
      <CardContent>
        <Button 
          onClick={testLessonApi} 
          disabled={loading}
          className="mb-4 bg-blue-600 hover:bg-blue-700"
        >
          {loading ? "Chargement..." : "Tester l'API des Leçons"}
        </Button>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
            <strong>Erreur :</strong> {error}
          </div>
        )}

        {lessons.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2 text-green-700">
              ✅ {lessons.length} leçons trouvées dans l'API :
            </h4>
            <div className="space-y-2">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="p-2 bg-green-100 rounded text-sm">
                  <strong>{lesson.title}</strong> - {lesson.difficulty} - {lesson.duration}min
                </div>
              ))}
            </div>
          </div>
        )}

        {lessons.length === 0 && !loading && !error && (
          <div className="text-gray-600">
            Cliquez sur le bouton pour tester l'API des leçons
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LessonApiTest;

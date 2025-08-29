import { useState, useEffect } from "react";
import { gameService, Game } from "@/services";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GameApiTest = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const testGameApi = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("🧪 Test de l'API des jeux...");
      const fetchedGames = await gameService.getAllGames();
      console.log("🎮 Jeux récupérés:", fetchedGames);
      setGames(fetchedGames);
    } catch (error) {
      console.error('❌ Erreur API des jeux:', error);
      setError(error instanceof Error ? error.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-yellow-50 border-2 border-yellow-300">
      <CardHeader>
        <CardTitle className="text-yellow-800">🧪 Test API des Jeux</CardTitle>
      </CardHeader>
      <CardContent>
        <Button 
          onClick={testGameApi} 
          disabled={loading}
          className="mb-4 bg-yellow-600 hover:bg-yellow-700"
        >
          {loading ? "Chargement..." : "Tester l'API des Jeux"}
        </Button>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700">
            <strong>Erreur :</strong> {error}
          </div>
        )}

        {games.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2 text-green-700">
              ✅ {games.length} jeux trouvés dans l'API :
            </h4>
            <div className="space-y-2">
              {games.map((game) => (
                <div key={game.id} className="p-2 bg-green-100 rounded text-sm">
                  <strong>{game.title}</strong> - {game.difficulty} - {game.duration}min
                </div>
              ))}
            </div>
          </div>
        )}

        {games.length === 0 && !loading && !error && (
          <div className="text-gray-600">
            Cliquez sur le bouton pour tester l'API des jeux
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default GameApiTest;

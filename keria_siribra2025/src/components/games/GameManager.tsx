import React from 'react';
import InteractiveHunt from '../InteractiveHunt';
import TimelineBuilder from '../TimelineBuilder';
import RobotTraining from '../RobotTraining';
import NeuralNetworkBuilder from '../NeuralNetworkBuilder';
import ModelCreator from '../ModelCreator';
import CharacterDesigner from '../CharacterDesigner';
import ImageRecognition from '../ImageRecognition';
import AiArtCreator from '../AiArtCreator';
import ScenarioSimulator from '../ScenarioSimulator';

interface GameManagerProps {
  game: any;
  onClose: () => void;
  onComplete?: (score: number, additionalData: any) => void;
}

const GameManager: React.FC<GameManagerProps> = ({ game, onClose, onComplete }) => {
  const handleGameComplete = (score: number, additionalData: any) => {
    console.log(`Jeu terminé : ${game.title} - Score: ${score}`, additionalData);
    if (onComplete) {
      onComplete(score, additionalData);
    }
    onClose();
  };

  // Mapper les types de jeux aux composants
  const renderGame = () => {
    switch (game.game_type) {
      case 'interactive_hunt':
        return (
          <InteractiveHunt
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'timeline_builder':
        return (
          <TimelineBuilder
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'robot_training':
        return (
          <RobotTraining
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'neural_network_builder':
        return (
          <NeuralNetworkBuilder
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'model_creator':
        return (
          <ModelCreator
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'character_designer':
        return (
          <CharacterDesigner
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'image_recognition':
        return (
          <ImageRecognition
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'ai_art_creator':
        return (
          <AiArtCreator
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      case 'scenario_simulator':
        return (
          <ScenarioSimulator
            onComplete={handleGameComplete}
            onClose={onClose}
          />
        );
      
      default:
        return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg text-center">
              <h2 className="text-2xl font-bold text-kid-blue mb-4">🎮 Jeu en cours de développement</h2>
              <p className="text-gray-600 mb-6">
                Ce jeu n'est pas encore disponible. Reviens bientôt !
              </p>
              <button
                onClick={onClose}
                className="bg-kid-blue hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
              >
                Fermer
              </button>
            </div>
          </div>
        );
    }
  };

  return renderGame();
};

export default GameManager;

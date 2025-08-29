import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Clock, CheckCircle, Trophy, Star } from 'lucide-react';

interface TimelineBuilderProps {
  gameData: any;
  onComplete: (score: number, badges: string[]) => void;
  onClose: () => void;
}

const TimelineBuilder: React.FC<TimelineBuilderProps> = ({ gameData, onComplete, onClose }) => {
  const [placedActivities, setPlacedActivities] = useState<{ [key: string]: string }>({});
  const [discoveredIA, setDiscoveredIA] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const timelineHours = gameData.timeline_hours || [];
  const activities = gameData.activities || [];

  const handleActivityPlacement = (activityName: string, timeSlot: string) => {
    setPlacedActivities({ ...placedActivities, [timeSlot]: activityName });
    
    // Trouver l'activité pour obtenir les points
    const activity = activities.find((a: any) => a.name === activityName);
    if (activity) {
      setScore(score + activity.points);
    }
  };

  const handleIADiscovery = (activityName: string) => {
    if (!discoveredIA.includes(activityName)) {
      setDiscoveredIA([...discoveredIA, activityName]);
      setScore(score + 10); // Points bonus pour découverte IA
    }
  };

  const isGameComplete = Object.keys(placedActivities).length >= 8;

  const getBadges = () => {
    const badges = [];
    if (Object.keys(placedActivities).length >= 5) badges.push('⏰ Chronomètre');
    if (Object.keys(placedActivities).length >= 8) badges.push('🔍 Détective IA');
    if (discoveredIA.length >= 6) badges.push('🏆 Expert IA');
    if (score >= 150) badges.push('⭐ Maître du temps');
    return badges;
  };

  const handleComplete = () => {
    const finalBadges = getBadges();
    onComplete(score, finalBadges);
  };

  const getActivityByTime = (time: string) => {
    return placedActivities[time];
  };

  const getActivityData = (activityName: string) => {
    return activities.find((a: any) => a.name === activityName);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-kid-yellow to-kid-orange text-white">
          <CardTitle className="flex items-center gap-2">
            ⏰ {gameData.title}
          </CardTitle>
          <div className="flex items-center gap-4 text-sm">
            <span>Score: {score}</span>
            <span>Activités placées: {Object.keys(placedActivities).length}/{timelineHours.length}</span>
            <span>IA découvertes: {discoveredIA.length}</span>
            <Progress value={(Object.keys(placedActivities).length / timelineHours.length) * 100} className="w-32" />
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {/* Instructions */}
          <div className="mb-6 p-4 bg-kid-yellow/10 rounded-lg border border-kid-yellow">
            <h3 className="font-semibold text-kid-blue mb-2">📋 Instructions</h3>
            <p className="text-sm mb-2">{gameData.challenge}</p>
            <ul className="space-y-1 text-sm">
              <li>1. Glisse les activités sur la timeline</li>
              <li>2. Clique sur chaque activité pour découvrir l'IA</li>
              <li>3. Collectionne les badges "Détective IA"</li>
              <li>4. Trouve au moins 8 moments où l'IA t'aide !</li>
            </ul>
          </div>

          {/* Timeline */}
          <div className="mb-6">
            <h3 className="font-semibold text-kid-blue mb-4">📅 Ta journée avec l'IA</h3>
            <div className="grid grid-cols-15 gap-2">
              {timelineHours.map((hour: string) => (
                <div key={hour} className="text-center">
                  <div className="text-sm font-semibold text-kid-blue mb-1">{hour}</div>
                  <div className="h-20 border-2 border-dashed border-gray-300 rounded-lg p-2 flex items-center justify-center">
                    {getActivityByTime(hour) ? (
                      <div className="text-center">
                        <div className="text-lg mb-1">
                          {getActivityData(getActivityByTime(hour))?.icon}
                        </div>
                        <div className="text-xs font-semibold">
                          {getActivityByTime(hour)}
                        </div>
                        <Button
                          size="sm"
                          className="mt-1 text-xs bg-kid-blue hover:bg-blue-600"
                          onClick={() => handleIADiscovery(getActivityByTime(hour))}
                        >
                          Découvrir l'IA
                        </Button>
                      </div>
                    ) : (
                      <div className="text-gray-400 text-xs">Vide</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activités disponibles */}
          <div className="mb-6">
            <h3 className="font-semibold text-kid-blue mb-4">🎯 Activités disponibles</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {activities.map((activity: any) => (
                <div 
                  key={activity.name}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    Object.values(placedActivities).includes(activity.name)
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 bg-gray-50 hover:border-kid-blue hover:bg-blue-50'
                  }`}
                  onClick={() => {
                    if (!Object.values(placedActivities).includes(activity.name)) {
                      // Demander à l'utilisateur de choisir un créneau
                      const availableSlots = timelineHours.filter(h => !placedActivities[h]);
                      if (availableSlots.length > 0) {
                        const timeSlot = prompt(`À quelle heure veux-tu placer "${activity.name}" ?\nCréneaux disponibles: ${availableSlots.join(', ')}`);
                        if (timeSlot && availableSlots.includes(timeSlot)) {
                          handleActivityPlacement(activity.name, timeSlot);
                        }
                      }
                    }
                  }}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-1">{activity.icon}</div>
                    <div className="text-sm font-semibold">{activity.name}</div>
                    <div className="text-xs text-gray-600">{activity.ia_usage}</div>
                    <div className="text-xs text-kid-blue font-bold">{activity.points} pts</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges et récompenses */}
          <div className="mb-6 p-4 bg-gradient-to-r from-kid-green/10 to-kid-blue/10 rounded-lg border border-kid-green">
            <h3 className="font-semibold text-kid-green mb-2">🏆 Badges disponibles</h3>
            <div className="flex flex-wrap gap-2">
              {gameData.badges.map((badge: any, index: number) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className={`${
                    (badge.name === 'Détective IA' && Object.keys(placedActivities).length >= 8) ||
                    (badge.name === 'Chronomètre' && Object.keys(placedActivities).length >= 5) ||
                    (badge.name === 'Expert IA' && discoveredIA.length >= 6)
                      ? 'bg-kid-green text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {badge.icon} {badge.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose}>
              Fermer
            </Button>
            {isGameComplete && (
              <Button 
                onClick={handleComplete}
                className="bg-gradient-to-r from-kid-green to-kid-blue hover:from-green-600 hover:to-blue-600"
              >
                <Trophy className="h-4 w-4 mr-2" />
                Terminer ma journée !
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelineBuilder;

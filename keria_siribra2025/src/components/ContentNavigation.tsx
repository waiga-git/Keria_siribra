import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Gamepad2, 
  Brain, 
  Target, 
  Star, 
  TrendingUp,
  Clock,
  Trophy
} from 'lucide-react';
import { SERVICES_CONFIG, getCategoryColor, getCategoryLabel } from '@/config/services';

interface ContentNavigationProps {
  currentType: 'lessons' | 'games';
  stats?: {
    total: number;
    completed: number;
    inProgress: number;
    favoriteCategory?: string;
  };
}

const ContentNavigation = ({ currentType, stats }: ContentNavigationProps) => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'categories' | 'progress'>('overview');

  const isLessonsPage = currentType === 'lessons';
  const isGamesPage = currentType === 'games';

  const navigationItems = [
    {
      type: 'lessons',
      label: 'Leçons IA',
      icon: BookOpen,
      path: '/lessons',
      description: 'Apprends l\'intelligence artificielle',
      color: 'text-kid-blue',
      bgColor: 'bg-kid-blue/10',
      borderColor: 'border-kid-blue/20'
    },
    {
      type: 'games',
      label: 'Jeux Éducatifs',
      icon: Gamepad2,
      path: '/games',
      description: 'Joue et apprends en même temps',
      color: 'text-kid-purple',
      bgColor: 'bg-kid-purple/10',
      borderColor: 'border-kid-purple/20'
    }
  ];

  const quickActions = [
    {
      label: 'Continuer',
      icon: Play,
      action: () => console.log('Continuer la dernière activité'),
      color: 'text-kid-green',
      bgColor: 'bg-kid-green/10'
    },
    {
      label: 'Nouveau',
      icon: Plus,
      action: () => console.log('Commencer quelque chose de nouveau'),
      color: 'text-kid-blue',
      bgColor: 'bg-kid-blue/10'
    },
    {
      label: 'Favoris',
      icon: Heart,
      action: () => console.log('Voir les favoris'),
      color: 'text-kid-pink',
      bgColor: 'bg-kid-pink/10'
    }
  ];

  const progressItems = [
    {
      label: 'Terminé',
      value: stats?.completed || 0,
      total: stats?.total || 0,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'En cours',
      value: stats?.inProgress || 0,
      total: stats?.total || 0,
      icon: Clock,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'À commencer',
      value: (stats?.total || 0) - (stats?.completed || 0) - (stats?.inProgress || 0),
      total: stats?.total || 0,
      icon: Play,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Navigation principale */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link key={item.type} to={item.path}>
              <Card className={`h-full transition-all duration-200 hover:shadow-lg ${
                isActive 
                  ? `${item.bgColor} ${item.borderColor} border-2` 
                  : 'hover:scale-105'
              }`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${item.bgColor}`}>
                      <Icon className={`h-8 w-8 ${item.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-semibold ${item.color}`}>
                        {item.label}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {item.description}
                      </p>
                    </div>
                    {isActive && (
                      <Badge variant="secondary" className="bg-kid-blue text-white">
                        Actif
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Onglets de navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Vue d\'ensemble', icon: Target },
          { id: 'categories', label: 'Catégories', icon: Brain },
          { id: 'progress', label: 'Progrès', icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <Button
              key={tab.id}
              variant={isActive ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 ${isActive ? 'bg-kid-blue text-white' : 'text-gray-600'}`}
            >
              <Icon className="h-4 w-4 mr-2" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      {/* Contenu des onglets */}
      <div className="min-h-[200px]">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Actions rapides */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                
                return (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={action.action}
                    className={`h-auto p-4 flex flex-col items-center gap-2 ${action.bgColor} hover:bg-opacity-20`}
                  >
                    <Icon className={`h-6 w-6 ${action.color}`} />
                    <span className="font-medium">{action.label}</span>
                  </Button>
                );
              })}
            </div>

            {/* Statistiques rapides */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-kid-blue">{stats.total}</div>
                  <div className="text-sm text-gray-600">Total</div>
                </Card>
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-kid-green">{stats.completed}</div>
                  <div className="text-sm text-gray-600">Terminé</div>
                </Card>
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-kid-yellow">{stats.inProgress}</div>
                  <div className="text-sm text-gray-600">En cours</div>
                </Card>
              </div>
            )}
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Explore par catégorie
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {(isLessonsPage ? SERVICES_CONFIG.CATEGORIES.LESSONS : SERVICES_CONFIG.CATEGORIES.GAMES).map((category) => (
                <Card 
                  key={category} 
                  className="text-center p-4 cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className={`${getCategoryColor(category)} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div className="font-semibold text-gray-800 text-sm">
                    {getCategoryLabel(category)}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Ton progrès
            </h3>
            <div className="space-y-3">
              {progressItems.map((item, index) => {
                const Icon = item.icon;
                const percentage = item.total > 0 ? Math.round((item.value / item.total) * 100) : 0;
                
                return (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Icon className={`h-5 w-5 ${item.color}`} />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {item.value} / {item.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${item.bgColor}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <div className="text-right mt-1">
                      <span className="text-xs text-gray-500">{percentage}%</span>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Composants manquants
const Play = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const Heart = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default ContentNavigation;

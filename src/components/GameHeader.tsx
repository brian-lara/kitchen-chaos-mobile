
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChefHat } from 'lucide-react';

interface GameHeaderProps {
  score: number;
  timeLeft: number;
  onPause: () => void;
}

export const GameHeader: React.FC<GameHeaderProps> = ({ score, timeLeft, onPause }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const timeColor = timeLeft <= 30 ? 'text-red-500' : timeLeft <= 60 ? 'text-yellow-500' : 'text-green-500';

  return (
    <header className="bg-white shadow-lg border-b-4 border-orange-400">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-full">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              Kitchen Rush
            </h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <p className="text-sm text-gray-500">Score</p>
              <p className="text-xl font-bold text-orange-600">{score}</p>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-500">Time</p>
              <p className={`text-xl font-bold ${timeColor}`}>
                {formatTime(timeLeft)}
              </p>
            </div>
            
            <Button 
              onClick={onPause}
              variant="outline"
              className="border-orange-300 text-orange-600 hover:bg-orange-50"
            >
              Pause
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

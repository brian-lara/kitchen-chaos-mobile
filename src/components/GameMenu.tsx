
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChefHat, CookingPot, Utensils } from 'lucide-react';

interface GameMenuProps {
  onStartGame: () => void;
  score: number;
}

export const GameMenu: React.FC<GameMenuProps> = ({ onStartGame, score }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-2xl">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-full w-20 h-20 flex items-center justify-center">
            <ChefHat className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Kitchen Rush
          </CardTitle>
          <p className="text-gray-600 text-lg">Cook, Serve, Score!</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="flex justify-center space-x-4 mb-4">
              <div className="flex items-center space-x-2 text-orange-600">
                <CookingPot className="w-5 h-5" />
                <span className="text-sm font-medium">Prepare</span>
              </div>
              <div className="flex items-center space-x-2 text-red-600">
                <Utensils className="w-5 h-5" />
                <span className="text-sm font-medium">Cook</span>
              </div>
              <div className="flex items-center space-x-2 text-pink-600">
                <ChefHat className="w-5 h-5" />
                <span className="text-sm font-medium">Serve</span>
              </div>
            </div>
            
            {score > 0 && (
              <div className="mb-4 p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg">
                <p className="text-sm text-gray-600">Last Score</p>
                <p className="text-2xl font-bold text-orange-600">{score}</p>
              </div>
            )}
          </div>
          
          <Button 
            onClick={onStartGame}
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-6 text-lg rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105"
          >
            Start Cooking!
          </Button>
          
          <div className="text-center text-sm text-gray-500">
            <p>Complete orders before time runs out!</p>
            <p>5 minutes • Click ingredients to prepare them</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

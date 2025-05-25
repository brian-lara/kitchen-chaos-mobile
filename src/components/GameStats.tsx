
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GameStatsProps {
  completedOrders: number;
  score: number;
  timeLeft: number;
}

export const GameStats: React.FC<GameStatsProps> = ({ 
  completedOrders, 
  score, 
  timeLeft 
}) => {
  const efficiency = completedOrders > 0 ? Math.round(score / completedOrders) : 0;

  return (
    <Card className="border-2 border-indigo-200">
      <CardHeader>
        <CardTitle className="flex items-center text-indigo-700">
          <span className="mr-2">📊</span>
          Stats
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Orders Done:</span>
            <span className="font-bold text-indigo-600">{completedOrders}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Total Score:</span>
            <span className="font-bold text-indigo-600">{score}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Avg per Order:</span>
            <span className="font-bold text-indigo-600">{efficiency}</span>
          </div>
          
          <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
            <p className="text-xs text-center text-indigo-700">
              {timeLeft > 240 ? "🔥 Great start!" :
               timeLeft > 120 ? "⚡ Halfway there!" :
               timeLeft > 60 ? "🏃 Final sprint!" :
               "⏰ Time's almost up!"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

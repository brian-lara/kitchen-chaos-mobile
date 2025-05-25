
import React, { useState, useEffect } from 'react';
import { GameHeader } from '@/components/GameHeader';
import { IsometricKitchen } from '@/components/IsometricKitchen';
import { RecipePanel } from '@/components/RecipePanel';
import { GameStats } from '@/components/GameStats';
import { GameMenu } from '@/components/GameMenu';

const Index = () => {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused'>('menu');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [orders, setOrders] = useState<any[]>([]);
  const [completedOrders, setCompletedOrders] = useState(0);

  // Game timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState === 'playing' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setGameState('menu');
    }
    return () => clearInterval(interval);
  }, [gameState, timeLeft]);

  const startGame = () => {
    setGameState('playing');
    setScore(0);
    setTimeLeft(300);
    setCompletedOrders(0);
    setOrders([]);
  };

  const completeOrder = (orderScore: number) => {
    setScore(prev => prev + orderScore);
    setCompletedOrders(prev => prev + 1);
  };

  if (gameState === 'menu') {
    return <GameMenu onStartGame={startGame} score={score} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-100">
      <GameHeader 
        score={score} 
        timeLeft={timeLeft} 
        onPause={() => setGameState('paused')}
      />
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
            <IsometricKitchen 
              onCompleteOrder={completeOrder}
              orders={orders}
              setOrders={setOrders}
            />
          </div>
          
          <div className="space-y-6">
            <RecipePanel />
            <GameStats 
              completedOrders={completedOrders}
              score={score}
              timeLeft={timeLeft}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;

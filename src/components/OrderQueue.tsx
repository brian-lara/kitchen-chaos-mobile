
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Order {
  id: number;
  name: string;
  ingredients: Record<string, number>;
  score: number;
  time: number;
}

interface OrderQueueProps {
  orders: Order[];
  inventory: Record<string, number>;
  cookedItems: Record<string, number>;
  onCompleteOrder: (orderId: number) => void;
  useFromInventory: (ingredient: string, amount: number) => boolean;
}

export const OrderQueue: React.FC<OrderQueueProps> = ({ 
  orders, 
  inventory, 
  cookedItems, 
  onCompleteOrder, 
  useFromInventory 
}) => {
  const [orderTimers, setOrderTimers] = useState<Record<number, number>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setOrderTimers(prev => {
        const updated = { ...prev };
        orders.forEach(order => {
          if (!updated[order.id]) {
            updated[order.id] = order.time;
          } else {
            updated[order.id] = Math.max(0, updated[order.id] - 1);
          }
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [orders]);

  const canCompleteOrder = (order: Order) => {
    return Object.entries(order.ingredients).every(([ingredient, amount]) => {
      if (ingredient === 'meat') {
        return cookedItems.cookedMeat >= amount;
      }
      return inventory[ingredient] >= amount;
    });
  };

  const handleCompleteOrder = (order: Order) => {
    if (canCompleteOrder(order)) {
      Object.entries(order.ingredients).forEach(([ingredient, amount]) => {
        if (ingredient === 'meat') {
          // Handle cooked meat separately
        } else {
          useFromInventory(ingredient, amount);
        }
      });
      onCompleteOrder(order.id);
    }
  };

  const getIngredientEmoji = (ingredient: string) => {
    const emojis = {
      tomato: '🍅',
      lettuce: '🥬',
      bread: '🍞',
      cheese: '🧀',
      meat: '🍖'
    };
    return emojis[ingredient] || '❓';
  };

  return (
    <Card className="border-2 border-purple-200">
      <CardHeader>
        <CardTitle className="flex items-center text-purple-700">
          <span className="mr-2">📋</span>
          Orders ({orders.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.length === 0 ? (
            <p className="text-center text-gray-500 py-4">No orders yet...</p>
          ) : (
            orders.map(order => {
              const timeLeft = orderTimers[order.id] || order.time;
              const timeProgress = ((order.time - timeLeft) / order.time) * 100;
              const canComplete = canCompleteOrder(order);
              
              return (
                <div 
                  key={order.id} 
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    timeLeft <= 10 ? 'border-red-300 bg-red-50' : 
                    canComplete ? 'border-green-300 bg-green-50' : 
                    'border-gray-300 bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold text-sm">{order.name}</h4>
                    <span className="text-xs font-bold text-purple-600">
                      {order.score}pts
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-2">
                    {Object.entries(order.ingredients).map(([ingredient, amount]) => (
                      <span key={ingredient} className="text-xs bg-white px-1 py-0.5 rounded">
                        {getIngredientEmoji(ingredient)} {amount}
                      </span>
                    ))}
                  </div>
                  
                  <Progress 
                    value={timeProgress} 
                    className="mb-2 h-1"
                  />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">
                      {timeLeft}s left
                    </span>
                    <Button
                      onClick={() => handleCompleteOrder(order)}
                      disabled={!canComplete}
                      size="sm"
                      className={`text-xs ${
                        canComplete 
                          ? 'bg-green-500 hover:bg-green-600' 
                          : 'bg-gray-300 cursor-not-allowed'
                      }`}
                    >
                      Serve
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
};

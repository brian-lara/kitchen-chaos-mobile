
import React from 'react';

interface Order {
  id: number;
  name: string;
  ingredients: Record<string, number>;
  score: number;
  time: number;
}

interface IsometricOrderQueueProps {
  orders: Order[];
}

export const IsometricOrderQueue: React.FC<IsometricOrderQueueProps> = ({ orders }) => {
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
    <div className="mt-6 bg-white p-4 rounded-lg shadow-lg">
      <h3 className="font-bold text-lg mb-3 text-center text-purple-700">
        📋 Active Orders ({orders.length})
      </h3>
      
      {orders.length === 0 ? (
        <p className="text-center text-gray-500 py-4">No orders yet...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {orders.map(order => (
            <div 
              key={order.id} 
              className="p-3 bg-purple-50 rounded-lg border-2 border-purple-200 hover:border-purple-400 transition-all duration-200"
            >
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-sm text-purple-800">{order.name}</h4>
                <span className="text-xs font-bold text-purple-600">{order.score}pts</span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-2">
                {Object.entries(order.ingredients).map(([ingredient, amount]) => (
                  <span key={ingredient} className="text-xs bg-white px-2 py-1 rounded flex items-center gap-1">
                    {getIngredientEmoji(ingredient)} {amount}
                  </span>
                ))}
              </div>
              
              <div className="text-xs text-gray-600 text-center">
                ⏰ {order.time}s to complete
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

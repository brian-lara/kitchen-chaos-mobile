
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IngredientStationProps {
  onAddIngredient: (ingredient: string, amount?: number) => void;
  inventory: Record<string, number>;
}

export const IngredientStation: React.FC<IngredientStationProps> = ({ 
  onAddIngredient, 
  inventory 
}) => {
  const ingredients = [
    { name: 'tomato', emoji: '🍅', color: 'bg-red-100 hover:bg-red-200 border-red-300' },
    { name: 'lettuce', emoji: '🥬', color: 'bg-green-100 hover:bg-green-200 border-green-300' },
    { name: 'bread', emoji: '🍞', color: 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300' },
    { name: 'cheese', emoji: '🧀', color: 'bg-orange-100 hover:bg-orange-200 border-orange-300' },
    { name: 'meat', emoji: '🥩', color: 'bg-pink-100 hover:bg-pink-200 border-pink-300' }
  ];

  return (
    <Card className="border-2 border-blue-200">
      <CardHeader>
        <CardTitle className="flex items-center text-blue-700">
          <span className="mr-2">📦</span>
          Ingredients
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {ingredients.map(ingredient => (
            <Button
              key={ingredient.name}
              onClick={() => onAddIngredient(ingredient.name)}
              className={`${ingredient.color} text-gray-800 border-2 h-16 flex flex-col items-center justify-center transform transition-all duration-200 hover:scale-105`}
              variant="outline"
            >
              <span className="text-2xl">{ingredient.emoji}</span>
              <span className="text-xs font-bold mt-1">
                {inventory[ingredient.name]}
              </span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

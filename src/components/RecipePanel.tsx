
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const RecipePanel: React.FC = () => {
  const recipes = [
    {
      name: 'Sandwich',
      ingredients: ['🍞 Bread x2', '🥬 Lettuce x1', '🍅 Tomato x1'],
      score: 50
    },
    {
      name: 'Burger', 
      ingredients: ['🍞 Bread x2', '🍖 Cooked Meat x1', '🥬 Lettuce x1', '🧀 Cheese x1'],
      score: 75
    },
    {
      name: 'Salad',
      ingredients: ['🥬 Lettuce x2', '🍅 Tomato x2'],
      score: 30
    }
  ];

  return (
    <Card className="border-2 border-cyan-200">
      <CardHeader>
        <CardTitle className="flex items-center text-cyan-700">
          <span className="mr-2">📖</span>
          Recipes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recipes.map(recipe => (
            <div key={recipe.name} className="p-3 bg-cyan-50 rounded-lg border border-cyan-200">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold text-sm text-cyan-800">{recipe.name}</h4>
                <span className="text-xs font-bold text-cyan-600">{recipe.score}pts</span>
              </div>
              <div className="space-y-1">
                {recipe.ingredients.map((ingredient, index) => (
                  <p key={index} className="text-xs text-gray-700">{ingredient}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};


import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CookingPot } from 'lucide-react';

interface CookingStationProps {
  inventory: Record<string, number>;
  onCookItem: (item: string) => void;
  cookedItems: Record<string, number>;
}

export const CookingStation: React.FC<CookingStationProps> = ({ 
  inventory, 
  onCookItem, 
  cookedItems 
}) => {
  return (
    <Card className="border-2 border-orange-200">
      <CardHeader>
        <CardTitle className="flex items-center text-orange-700">
          <CookingPot className="mr-2 w-5 h-5" />
          Cooking Station
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Button
            onClick={() => onCookItem('meat')}
            disabled={inventory.meat === 0}
            className="w-full bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white border-0 h-16 flex flex-col items-center justify-center transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <span className="text-2xl">🍖</span>
            <span className="text-xs">Cook Meat ({cookedItems.cookedMeat})</span>
          </Button>
          
          <div className="text-center text-sm text-gray-600">
            <p>Raw Meat: {inventory.meat}</p>
            <p>Cooked Meat: {cookedItems.cookedMeat}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

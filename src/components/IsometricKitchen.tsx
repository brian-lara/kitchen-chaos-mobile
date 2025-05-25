
import React, { useState, useEffect, useCallback } from 'react';
import { Chef } from './Chef';
import { IsometricStation } from './IsometricStation';
import { IsometricOrderQueue } from './IsometricOrderQueue';

interface Position {
  x: number;
  y: number;
}

interface IsometricKitchenProps {
  onCompleteOrder: (score: number) => void;
  orders: any[];
  setOrders: (orders: any[]) => void;
}

export const IsometricKitchen: React.FC<IsometricKitchenProps> = ({
  onCompleteOrder,
  orders,
  setOrders
}) => {
  const [chefPosition, setChefPosition] = useState<Position>({ x: 3, y: 3 });
  const [chefHolding, setChefHolding] = useState<string | null>(null);
  const [inventory, setInventory] = useState({
    tomato: 5,
    lettuce: 5,
    bread: 5,
    cheese: 5,
    meat: 5
  });
  const [cookedItems, setCookedItems] = useState({
    cookedMeat: 0,
    sandwich: 0,
    burger: 0
  });

  // Kitchen layout (7x7 grid)
  const kitchenLayout = [
    ['wall', 'wall', 'wall', 'wall', 'wall', 'wall', 'wall'],
    ['wall', 'ingredient', 'floor', 'cooking', 'floor', 'assembly', 'wall'],
    ['wall', 'floor', 'floor', 'floor', 'floor', 'floor', 'wall'],
    ['wall', 'floor', 'floor', 'floor', 'floor', 'floor', 'wall'],
    ['wall', 'floor', 'floor', 'floor', 'floor', 'floor', 'wall'],
    ['wall', 'serving', 'floor', 'trash', 'floor', 'orders', 'wall'],
    ['wall', 'wall', 'wall', 'wall', 'wall', 'wall', 'wall']
  ];

  // Generate orders
  useEffect(() => {
    const generateOrder = () => {
      const recipes = [
        { name: 'Sandwich', ingredients: { bread: 2, lettuce: 1, tomato: 1 }, score: 50, time: 45 },
        { name: 'Burger', ingredients: { bread: 2, meat: 1, lettuce: 1, cheese: 1 }, score: 75, time: 60 },
        { name: 'Salad', ingredients: { lettuce: 2, tomato: 2 }, score: 30, time: 30 }
      ];
      return recipes[Math.floor(Math.random() * recipes.length)];
    };

    const interval = setInterval(() => {
      if (orders.length < 3) {
        const newOrder = { ...generateOrder(), id: Date.now() };
        setOrders([...orders, newOrder]);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [orders, setOrders]);

  // Movement handler
  const handleMovement = useCallback((direction: string) => {
    setChefPosition(prev => {
      const newPos = { ...prev };
      switch (direction) {
        case 'ArrowUp':
        case 'w':
          newPos.y = Math.max(1, prev.y - 1);
          break;
        case 'ArrowDown':
        case 's':
          newPos.y = Math.min(5, prev.y + 1);
          break;
        case 'ArrowLeft':
        case 'a':
          newPos.x = Math.max(1, prev.x - 1);
          break;
        case 'ArrowRight':
        case 'd':
          newPos.x = Math.min(5, prev.x + 1);
          break;
      }
      
      // Check if new position is walkable
      const cellType = kitchenLayout[newPos.y][newPos.x];
      if (cellType === 'wall') {
        return prev; // Can't move to walls
      }
      
      return newPos;
    });
  }, []);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        e.preventDefault();
        handleMovement(key);
      } else if (key === 'e' || key === ' ') {
        handleInteraction();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleMovement, chefPosition, chefHolding]);

  const handleInteraction = () => {
    const currentCell = kitchenLayout[chefPosition.y][chefPosition.x];
    const adjacentCells = [
      { x: chefPosition.x, y: chefPosition.y - 1 }, // up
      { x: chefPosition.x, y: chefPosition.y + 1 }, // down
      { x: chefPosition.x - 1, y: chefPosition.y }, // left
      { x: chefPosition.x + 1, y: chefPosition.y }  // right
    ];

    // Check current cell or adjacent cells for interactions
    for (const pos of [chefPosition, ...adjacentCells]) {
      if (pos.x >= 0 && pos.x < 7 && pos.y >= 0 && pos.y < 7) {
        const cellType = kitchenLayout[pos.y][pos.x];
        
        switch (cellType) {
          case 'ingredient':
            if (!chefHolding) {
              // Pick up random ingredient
              const ingredients = ['tomato', 'lettuce', 'bread', 'cheese', 'meat'];
              const randomIngredient = ingredients[Math.floor(Math.random() * ingredients.length)];
              if (inventory[randomIngredient] > 0) {
                setChefHolding(randomIngredient);
                setInventory(prev => ({ ...prev, [randomIngredient]: prev[randomIngredient] - 1 }));
              }
            }
            break;
            
          case 'cooking':
            if (chefHolding === 'meat') {
              setChefHolding('cookedMeat');
            }
            break;
            
          case 'trash':
            if (chefHolding) {
              setChefHolding(null);
            }
            break;
            
          case 'serving':
            if (chefHolding) {
              // Try to complete an order
              completeOrderWithItem(chefHolding);
            }
            break;
        }
      }
    }
  };

  const completeOrderWithItem = (item: string) => {
    // Simple order completion logic - in a real game this would be more complex
    const completableOrder = orders.find(order => 
      Object.keys(order.ingredients).includes(item === 'cookedMeat' ? 'meat' : item)
    );
    
    if (completableOrder) {
      onCompleteOrder(completableOrder.score);
      setOrders(orders.filter(o => o.id !== completableOrder.id));
      setChefHolding(null);
    }
  };

  const getInteractionPrompt = () => {
    const currentCell = kitchenLayout[chefPosition.y][chefPosition.x];
    const adjacentCells = [
      { x: chefPosition.x, y: chefPosition.y - 1 },
      { x: chefPosition.x, y: chefPosition.y + 1 },
      { x: chefPosition.x - 1, y: chefPosition.y },
      { x: chefPosition.x + 1, y: chefPosition.y }
    ];

    for (const pos of [chefPosition, ...adjacentCells]) {
      if (pos.x >= 0 && pos.x < 7 && pos.y >= 0 && pos.y < 7) {
        const cellType = kitchenLayout[pos.y][pos.x];
        
        switch (cellType) {
          case 'ingredient':
            if (!chefHolding) return 'Press E to grab ingredients';
            break;
          case 'cooking':
            if (chefHolding === 'meat') return 'Press E to cook meat';
            break;
          case 'trash':
            if (chefHolding) return 'Press E to throw away';
            break;
          case 'serving':
            if (chefHolding) return 'Press E to serve dish';
            break;
        }
      }
    }
    return null;
  };

  return (
    <div className="relative bg-gradient-to-br from-amber-100 to-orange-200 p-8 rounded-xl overflow-hidden">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Isometric Kitchen 🍳
      </h2>
      
      {/* Game Controls */}
      <div className="mb-4 text-center text-sm text-gray-600">
        Use WASD or Arrow Keys to move • Press E or Space to interact
      </div>

      {/* Kitchen Grid */}
      <div className="relative mx-auto" style={{ width: '600px', height: '400px' }}>
        {kitchenLayout.map((row, y) =>
          row.map((cell, x) => (
            <IsometricStation
              key={`${x}-${y}`}
              type={cell}
              x={x}
              y={y}
              isChefNear={Math.abs(chefPosition.x - x) <= 1 && Math.abs(chefPosition.y - y) <= 1}
            />
          ))
        )}
        
        {/* Chef Character */}
        <Chef
          position={chefPosition}
          holding={chefHolding}
        />
        
        {/* Interaction Prompt */}
        {getInteractionPrompt() && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black text-white px-3 py-1 rounded-full text-sm animate-bounce">
            {getInteractionPrompt()}
          </div>
        )}
      </div>

      {/* Game Stats */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="bg-white p-3 rounded-lg shadow">
          <h3 className="font-bold text-sm mb-2">Inventory</h3>
          <div className="text-xs space-y-1">
            {Object.entries(inventory).map(([item, count]) => (
              <div key={item} className="flex justify-between">
                <span>{item}:</span>
                <span>{count}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-3 rounded-lg shadow">
          <h3 className="font-bold text-sm mb-2">Chef Status</h3>
          <div className="text-xs">
            <div>Holding: {chefHolding || 'Nothing'}</div>
            <div>Position: ({chefPosition.x}, {chefPosition.y})</div>
          </div>
        </div>
      </div>

      {/* Orders */}
      <IsometricOrderQueue orders={orders} />
    </div>
  );
};

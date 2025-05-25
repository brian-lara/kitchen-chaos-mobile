
import React, { useState, useEffect } from 'react';
import { CookingStation } from '@/components/CookingStation';
import { OrderQueue } from '@/components/OrderQueue';
import { IngredientStation } from '@/components/IngredientStation';

interface KitchenProps {
  onCompleteOrder: (score: number) => void;
  orders: any[];
  setOrders: (orders: any[]) => void;
}

export const Kitchen: React.FC<KitchenProps> = ({ onCompleteOrder, orders, setOrders }) => {
  const [inventory, setInventory] = useState({
    tomato: 0,
    lettuce: 0,
    bread: 0,
    cheese: 0,
    meat: 0
  });

  const [cookedItems, setCookedItems] = useState({
    cookedMeat: 0,
    sandwich: 0,
    burger: 0
  });

  // Generate random orders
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

  const addToInventory = (ingredient: string, amount: number = 1) => {
    setInventory(prev => ({
      ...prev,
      [ingredient]: prev[ingredient] + amount
    }));
  };

  const useFromInventory = (ingredient: string, amount: number = 1) => {
    if (inventory[ingredient] >= amount) {
      setInventory(prev => ({
        ...prev,
        [ingredient]: prev[ingredient] - amount
      }));
      return true;
    }
    return false;
  };

  const cookItem = (item: string) => {
    if (item === 'meat' && useFromInventory('meat', 1)) {
      setCookedItems(prev => ({
        ...prev,
        cookedMeat: prev.cookedMeat + 1
      }));
    }
  };

  const completeOrder = (orderId: number) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      onCompleteOrder(order.score);
      setOrders(orders.filter(o => o.id !== orderId));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <span className="mr-2">🍳</span>
        Kitchen
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <IngredientStation onAddIngredient={addToInventory} inventory={inventory} />
        <CookingStation 
          inventory={inventory}
          onCookItem={cookItem}
          cookedItems={cookedItems}
        />
        <OrderQueue 
          orders={orders}
          inventory={inventory}
          cookedItems={cookedItems}
          onCompleteOrder={completeOrder}
          useFromInventory={useFromInventory}
        />
      </div>
    </div>
  );
};

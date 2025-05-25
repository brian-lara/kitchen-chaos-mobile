
import React from 'react';

interface ChefProps {
  position: { x: number; y: number };
  holding: string | null;
}

export const Chef: React.FC<ChefProps> = ({ position, holding }) => {
  // Convert grid position to isometric coordinates
  const getIsometricPosition = (gridX: number, gridY: number) => {
    const tileWidth = 60;
    const tileHeight = 30;
    
    const isoX = (gridX - gridY) * (tileWidth / 2);
    const isoY = (gridX + gridY) * (tileHeight / 2);
    
    return {
      x: isoX + 300, // Center offset
      y: isoY + 50   // Top offset
    };
  };

  const isoPos = getIsometricPosition(position.x, position.y);
  
  const getHoldingEmoji = (item: string | null) => {
    const emojis = {
      tomato: '🍅',
      lettuce: '🥬',
      bread: '🍞',
      cheese: '🧀',
      meat: '🥩',
      cookedMeat: '🍖'
    };
    return item ? emojis[item] || '📦' : '';
  };

  return (
    <div
      className="absolute transition-all duration-300 ease-in-out z-20"
      style={{
        left: `${isoPos.x}px`,
        top: `${isoPos.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {/* Chef Character */}
      <div className="relative">
        <div className="text-4xl animate-bounce">
          👨‍🍳
        </div>
        
        {/* Holding Item */}
        {holding && (
          <div 
            className="absolute -top-2 -right-2 text-2xl animate-pulse"
            style={{ filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))' }}
          >
            {getHoldingEmoji(holding)}
          </div>
        )}
        
        {/* Chef Shadow */}
        <div 
          className="absolute bg-black opacity-20 rounded-full"
          style={{
            width: '30px',
            height: '15px',
            bottom: '-5px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
        />
      </div>
    </div>
  );
};

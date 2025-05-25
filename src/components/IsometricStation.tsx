
import React from 'react';

interface IsometricStationProps {
  type: string;
  x: number;
  y: number;
  isChefNear: boolean;
}

export const IsometricStation: React.FC<IsometricStationProps> = ({ 
  type, 
  x, 
  y, 
  isChefNear 
}) => {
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

  const isoPos = getIsometricPosition(x, y);

  const getStationStyle = (stationType: string) => {
    const baseStyle = {
      width: '50px',
      height: '25px',
      position: 'absolute' as const,
      left: `${isoPos.x}px`,
      top: `${isoPos.y}px`,
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.2s ease',
      border: '2px solid',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      zIndex: 10
    };

    const styles = {
      wall: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #8B4513, #A0522D)',
        borderColor: '#654321',
        height: '40px'
      },
      floor: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #F5F5DC, #E6E6FA)',
        borderColor: '#D3D3D3',
        fontSize: '0px' // No emoji for floor
      },
      ingredient: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #90EE90, #98FB98)',
        borderColor: '#228B22',
        boxShadow: isChefNear ? '0 0 10px #00FF00' : 'none'
      },
      cooking: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #FF4500, #FF6347)',
        borderColor: '#DC143C',
        boxShadow: isChefNear ? '0 0 10px #FF4500' : 'none'
      },
      assembly: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #DDA0DD, #E6E6FA)',
        borderColor: '#9370DB',
        boxShadow: isChefNear ? '0 0 10px #9370DB' : 'none'
      },
      serving: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #FFD700, #FFA500)',
        borderColor: '#FF8C00',
        boxShadow: isChefNear ? '0 0 10px #FFD700' : 'none'
      },
      trash: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #696969, #808080)',
        borderColor: '#2F4F4F',
        boxShadow: isChefNear ? '0 0 10px #696969' : 'none'
      },
      orders: {
        ...baseStyle,
        background: 'linear-gradient(45deg, #87CEEB, #B0E0E6)',
        borderColor: '#4682B4',
        boxShadow: isChefNear ? '0 0 10px #87CEEB' : 'none'
      }
    };

    return styles[stationType] || styles.floor;
  };

  const getStationEmoji = (stationType: string) => {
    const emojis = {
      wall: '🧱',
      floor: '',
      ingredient: '📦',
      cooking: '🔥',
      assembly: '🍽️',
      serving: '🚪',
      trash: '🗑️',
      orders: '📋'
    };
    return emojis[stationType] || '';
  };

  return (
    <div style={getStationStyle(type)}>
      {getStationEmoji(type)}
    </div>
  );
};

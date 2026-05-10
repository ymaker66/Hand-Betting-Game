import React from 'react';

interface TileSvgProps {
  type: 'number' | 'dragon' | 'wind';
  subtype: string;
  className?: string;
}

const TILE_WIDTH = 60;
const TILE_HEIGHT = 90;

const TileIllustration: React.FC<TileSvgProps> = ({ type, subtype, className = '' }) => {
  const glowColors: Record<string, Record<string, string>> = {
    number: { base: '#00D4FF', dark: '#0099CC' },
    dragon: { red: '#FF3366', green: '#00FF88', white: '#E0E0E0' },
    wind: { base: '#CC66FF', dark: '#9933CC' },
  };

  const renderNumberTile = () => {
    const num = parseInt(subtype, 10);
    const glowColor = glowColors.number.base;
    return (
      <>
        <defs>
          <filter id={`glow-number-${subtype}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect
          x="2"
          y="2"
          width={TILE_WIDTH - 4}
          height={TILE_HEIGHT - 4}
          rx="8"
          ry="8"
          fill="#1a1a2e"
          stroke={glowColor}
          strokeWidth="2"
          filter={`url(#glow-number-${subtype})`}
        />
        <rect x="2" y="2" width={TILE_WIDTH - 4} height={TILE_HEIGHT - 4} rx="8" ry="8" fill="none" stroke={glowColor} strokeWidth="0.5" opacity="0.5"/>
        <text
          x="30"
          y="62"
          fontSize="38"
          fontWeight="bold"
          fill={glowColor}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, sans-serif"
        >
          {num}
        </text>
        <circle cx="48" cy="12" r="5" fill={glowColor} opacity="0.8"/>
      </>
    );
  };

  const renderDragonTile = () => {
    const dragonColors: Record<string, { stroke: string; text: string }> = {
      red: { stroke: '#FF3366', text: '#FF3366' },
      green: { stroke: '#00FF88', text: '#00FF88' },
      white: { stroke: '#E0E0E0', text: '#E0E0E0' },
    };
    const colors = dragonColors[subtype] || dragonColors.white;

    if (subtype === 'white') {
      return (
        <>
          <defs>
            <filter id={`glow-dragon-${subtype}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <rect
            x="2"
            y="2"
            width={TILE_WIDTH - 4}
            height={TILE_HEIGHT - 4}
            rx="8"
            ry="8"
            fill="#1a1a2e"
            stroke={colors.stroke}
            strokeWidth="2"
            filter={`url(#glow-dragon-${subtype})`}
          />
          <rect
            x="10"
            y="20"
            width={TILE_WIDTH - 20}
            height={TILE_HEIGHT - 40}
            rx="4"
            ry="4"
            fill="none"
            stroke={colors.stroke}
            strokeWidth="2"
            opacity="0.6"
          />
        </>
      );
    }

    return (
      <>
        <defs>
          <filter id={`glow-dragon-${subtype}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect
          x="2"
          y="2"
          width={TILE_WIDTH - 4}
          height={TILE_HEIGHT - 4}
          rx="8"
          ry="8"
          fill="#1a1a2e"
          stroke={colors.stroke}
          strokeWidth="2"
          filter={`url(#glow-dragon-${subtype})`}
        />
        <text
          x="30"
          y="52"
          fontSize="42"
          fontWeight="bold"
          fill={colors.text}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, sans-serif"
        >
          龍
        </text>
      </>
    );
  };

  const renderWindTile = () => {
    const windChars: Record<string, string> = {
      east: '東',
      south: '南',
      west: '西',
      north: '北',
    };
    const char = windChars[subtype] || '?';
    const glowColor = glowColors.wind.base;
    return (
      <>
        <defs>
          <filter id={`glow-wind-${subtype}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect
          x="2"
          y="2"
          width={TILE_WIDTH - 4}
          height={TILE_HEIGHT - 4}
          rx="8"
          ry="8"
          fill="#1a1a2e"
          stroke={glowColor}
          strokeWidth="2"
          filter={`url(#glow-wind-${subtype})`}
        />
        <rect x="2" y="2" width={TILE_WIDTH - 4} height={TILE_HEIGHT - 4} rx="8" ry="8" fill="none" stroke={glowColor} strokeWidth="0.5" opacity="0.5"/>
        <text
          x="30"
          y="52"
          fontSize="38"
          fontWeight="bold"
          fill={glowColor}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="system-ui, sans-serif"
        >
          {char}
        </text>
      </>
    );
  };

  return (
    <svg
      viewBox={`0 0 ${TILE_WIDTH} ${TILE_HEIGHT}`}
      width={TILE_WIDTH}
      height={TILE_HEIGHT}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {type === 'number' && renderNumberTile()}
      {type === 'dragon' && renderDragonTile()}
      {type === 'wind' && renderWindTile()}
    </svg>
  );
};

export default TileIllustration;
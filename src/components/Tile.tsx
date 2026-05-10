import { motion } from 'framer-motion';
import TileIllustration from '../assets/tileIllustrations';
import { TileInstance } from '../store/types';

interface TileProps {
  tile: TileInstance;
  isRevealed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
}

const sizeClasses = {
  sm: 'w-12 h-16',
  md: 'w-20 h-28',
  lg: 'w-28 h-40',
};

const getTypeGlow = (type: string, subtype: string): string => {
  if (type === 'number') return '0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 212, 255, 0.2)';
  if (type === 'dragon') {
    if (subtype === 'red') return '0 0 20px rgba(255, 51, 102, 0.6), 0 0 40px rgba(255, 51, 102, 0.3)';
    if (subtype === 'green') return '0 0 20px rgba(0, 255, 136, 0.6), 0 0 40px rgba(0, 255, 136, 0.3)';
    return '0 0 20px rgba(224, 224, 224, 0.4), 0 0 40px rgba(224, 224, 224, 0.2)';
  }
  return '0 0 20px rgba(204, 102, 255, 0.5), 0 0 40px rgba(204, 102, 255, 0.2)';
};

export const Tile: React.FC<TileProps> = ({
  tile,
  isRevealed = true,
  size = 'md',
  showValue = true,
}) => {
  const getBadgeColor = (value: number) => {
    if (value <= 1 || value >= 9) return 'bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)]';
    if (value >= 6) return 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.6)]';
    return 'bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.6)]';
  };

  const isDangerZone = (value: number) => value <= 1 || value >= 9;

  return (
    <motion.div
      className={`relative ${sizeClasses[size]}`}
      style={{ filter: `drop-shadow(${getTypeGlow(tile.type, String(tile.subtype))})` }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isRevealed ? 0 : 90 }}
        transition={{ duration: 0.5 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <TileIllustration
          type={tile.type}
          subtype={String(tile.subtype)}
        />
      </motion.div>
      {showValue && (
        <motion.div
          className={`absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center ${getBadgeColor(tile.currentValue)} ${isDangerZone(tile.currentValue) ? 'animate-pulse' : ''}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          <span className="text-white text-xs font-bold drop-shadow-lg">
            {tile.currentValue}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Tile;
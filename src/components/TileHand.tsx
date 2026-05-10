import { motion } from 'framer-motion';
import { TileInstance } from '../store/types';
import { Tile } from './Tile';
import { getHandTotal } from '../engine/Tile';

interface TileHandProps {
  tiles: TileInstance[];
  label?: string;
  totalLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  showTotal?: boolean;
  isRevealed?: boolean;
  result?: 'win' | 'loss' | null;
}

const resultRingClasses = {
  win: 'ring-2 ring-green-400 shadow-[0_0_20px_rgba(74,222,128,0.4)]',
  loss: 'ring-2 ring-red-400 shadow-[0_0_20px_rgba(248,113,113,0.4)]',
};

export const TileHand: React.FC<TileHandProps> = ({
  tiles,
  label,
  totalLabel,
  size = 'md',
  showTotal = true,
  isRevealed = true,
  result = null,
}) => {
  const total = getHandTotal(tiles);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const tileVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">{label}</span>
      )}
      <motion.div
        className={`flex gap-2 p-4 bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-md rounded-xl border border-white/10 ${result ? resultRingClasses[result] : ''}`}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {tiles.map((tile) => (
          <motion.div
            key={tile.instanceId}
            variants={tileVariants}
          >
            <Tile
              tile={tile}
              size={size}
              isRevealed={isRevealed}
            />
          </motion.div>
        ))}
      </motion.div>
      {showTotal && (
        <motion.div
          className="text-cyan-400 font-bold text-lg"
          key={total}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          {totalLabel && <span className="text-white/60 mr-1">{totalLabel}</span>}
          <span className="drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">{total}</span>
        </motion.div>
      )}
    </div>
  );
};

export default TileHand;
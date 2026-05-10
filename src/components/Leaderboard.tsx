import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LeaderboardEntry } from '../store/types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

const MedalBadge: React.FC<{ rank: number }> = ({ rank }) => {
  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };
  const colors = {
    1: { bg: 'from-amber-400 to-amber-600', text: 'text-amber-300', glow: 'shadow-amber-400/50' },
    2: { bg: 'from-gray-300 to-gray-500', text: 'text-gray-200', glow: 'shadow-gray-400/30' },
    3: { bg: 'from-orange-600 to-orange-800', text: 'text-orange-300', glow: 'shadow-orange-400/30' },
  };

  if (!medals[rank as keyof typeof medals]) return null;

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      className={`relative`}
    >
      <motion.div
        animate={{ boxShadow: ['0 0 20px rgba(245, 158, 11, 0.3)', '0 0 40px rgba(245, 158, 11, 0.6)', '0 0 20px rgba(245, 158, 11, 0.3)'] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`w-12 h-12 rounded-full bg-gradient-to-br ${colors[rank as keyof typeof colors].bg} flex items-center justify-center ${colors[rank as keyof typeof colors].glow}`}
      >
        <span className="text-2xl">{medals[rank as keyof typeof medals]}</span>
      </motion.div>
      {rank === 1 && (
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-amber-400/20 -z-10"
        />
      )}
    </motion.div>
  );
};

const ScoreCounter: React.FC<{ value: number }> = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{displayValue.toLocaleString()}</span>;
};

const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const getEntryGradient = (entry: LeaderboardEntry) => {
    if (!entry.difficulty) return 'from-gray-500/20 to-gray-600/10';
    switch (entry.difficulty) {
      case 'easy': return 'from-emerald-500/20 to-emerald-600/10';
      case 'medium': return 'from-amber-500/20 to-amber-600/10';
      case 'hard': return 'from-rose-500/20 to-rose-600/10';
    }
  };

  if (entries.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-8 text-center"
      >
        <div className="relative mb-4">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-6xl"
          >
            🎮
          </motion.div>
        </div>
        <p className="text-gray-400 text-lg font-medium">No scores yet</p>
        <p className="text-gray-500 text-sm mt-1">Start playing to appear here!</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence mode="sync">
        {entries.map((entry, index) => {
          const rank = index + 1;
          const isTop3 = rank <= 3;

          return (
            <motion.div
              key={`${entry.name}-${entry.score}-${index}`}
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 24,
                delay: index * 0.06
              }}
              whileHover={{ scale: 1.02, x: 4 }}
              className={`
                relative overflow-hidden rounded-xl p-3 cursor-pointer
                bg-gradient-to-r ${getEntryGradient(entry)} border border-white/10
                hover:border-white/30 hover:shadow-lg hover:shadow-emerald-500/10
                transition-all duration-300
              `}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 flex justify-center">
                  {isTop3 ? (
                    <MedalBadge rank={rank} />
                  ) : (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.06 + 0.2 }}
                      className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
                    >
                      <span className="text-gray-400 font-bold text-sm">{rank}</span>
                    </motion.div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm truncate">
                      {entry.name}
                    </span>
                    {entry.difficulty && (
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        entry.difficulty === 'hard' ? 'bg-rose-500/30 text-rose-400' :
                        entry.difficulty === 'medium' ? 'bg-amber-500/30 text-amber-400' :
                        'bg-emerald-500/30 text-emerald-400'
                      }`}>
                        {entry.difficulty.toUpperCase()}
                      </span>
                    )}
                    {rank === 1 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="px-1.5 py-0.5 bg-amber-500/30 rounded text-amber-400 text-[10px] font-bold"
                      >
                        ★ BEST
                      </motion.span>
                    )}
                  </div>
                  <p className="text-gray-500 text-xs">
                    {new Date(entry.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                <div className="text-right">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.06 + 0.3 }}
                    className={`font-black text-lg ${isTop3 ? 'text-white' : 'text-gray-200'}`}
                  >
                    <ScoreCounter value={entry.score} />
                  </motion.div>
                </div>
              </div>

              {isTop3 && (
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-white/30 to-transparent"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: index * 0.06 + 0.4, duration: 0.5 }}
                />
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default Leaderboard;
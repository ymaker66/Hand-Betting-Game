import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HandHistory } from '../store/types';
import TileIllustration from '../assets/tileIllustrations';

interface HistoryPanelProps {
  history: HandHistory[];
}

const MiniChart: React.FC<{ history: HandHistory[] }> = ({ history }) => {
  const last10 = [...history].reverse().slice(0, 10);
  if (last10.length < 2) return null;

  const maxHeight = 30;
  const barWidth = 12;

  return (
    <div className="flex items-end gap-0.5 h-8 mb-2">
      {last10.map((entry, i) => {
        const isWin = entry.result === 'win';
        return (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: maxHeight }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className={`w-${barWidth} rounded-t ${isWin ? 'bg-green-400' : 'bg-red-400'}`}
            style={{
              width: barWidth,
              minHeight: 4,
              boxShadow: isWin ? '0 0 8px rgba(74, 222, 128, 0.6)' : '0 0 8px rgba(248, 113, 113, 0.6)',
            }}
          />
        );
      })}
    </div>
  );
};

const StreakCounter: React.FC<{ history: HandHistory[] }> = ({ history }) => {
  const last10 = [...history].reverse().slice(0, 10);
  let streak = 0;
  let maxStreak = 0;

  for (const entry of last10) {
    if (entry.result === 'win') {
      streak++;
      maxStreak = Math.max(maxStreak, streak);
    } else {
      streak = 0;
    }
  }

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-gray-400">STREAK</span>
      <span className="font-bold text-cyan-400">{maxStreak}</span>
    </div>
  );
};

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history }) => {
  const recentHistory = [...history].reverse().slice(0, 10);

  if (history.length === 0) {
    return (
      <div className="p-4 text-gray-500 italic">
        No history yet
      </div>
    );
  }

  const winCount = history.filter(h => h.result === 'win').length;
  const lossCount = history.filter(h => h.result === 'loss').length;

  return (
    <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-md rounded-xl border border-white/10 p-4 w-64">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-cyan-400 font-bold tracking-wider text-sm uppercase">History</h3>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-green-400 font-semibold">{winCount}W</span>
          <span className="text-red-400 font-semibold">{lossCount}L</span>
        </div>
      </div>

      <MiniChart history={history} />

      <div className="flex items-center justify-between mb-3">
        <StreakCounter history={history} />
        <span className="text-gray-500 text-xs">{history.length} hands</span>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto pr-1 scrollbar-thin">
        <AnimatePresence mode="popLayout">
          {recentHistory.map((entry, index) => {
            const isWin = entry.result === 'win';
            const isLoss = entry.result === 'loss';

            return (
              <motion.div
                key={`${entry.hand[0]?.instanceId}-${index}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className={`p-3 rounded-lg backdrop-blur-sm border ${
                  isWin
                    ? 'bg-gradient-to-r from-green-900/40 to-green-800/20 border-green-500/30'
                    : isLoss
                    ? 'bg-gradient-to-r from-red-900/40 to-red-800/20 border-red-500/30'
                    : 'bg-gray-800/40 border-gray-600/30'
                }`}
                style={{
                  boxShadow: isWin ? '0 0 12px rgba(74, 222, 128, 0.2)' : isLoss ? '0 0 12px rgba(248, 113, 113, 0.2)' : 'none',
                }}
              >
                <div className="flex items-center gap-1.5 mb-2">
                  {entry.hand.map((tile) => (
                    <div key={tile.instanceId} className="w-7 h-10 opacity-80">
                      <TileIllustration
                        type={tile.type}
                        subtype={String(tile.subtype)}
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                  <span className="ml-auto text-xs font-mono">
                    <span className="text-gray-400">=</span>
                    <span className={isWin ? 'text-green-400' : isLoss ? 'text-red-400' : 'text-gray-300'}>
                      {entry.total}
                    </span>
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {entry.bet && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        entry.bet === 'higher'
                          ? 'bg-cyan-500/20 text-cyan-400'
                          : 'bg-purple-500/20 text-purple-400'
                      }`}>
                        {entry.bet === 'higher' ? '↑ HIGH' : '↓ LOW'}
                      </span>
                    )}
                  </div>
                  {entry.result && (
                    <motion.span
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className={`text-xs font-bold px-2 py-0.5 rounded ${
                        isWin
                          ? 'bg-green-500/30 text-green-400'
                          : 'bg-red-500/30 text-red-400'
                      }`}
                    >
                      {isWin ? 'WIN' : 'LOSS'}
                    </motion.span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HistoryPanel;

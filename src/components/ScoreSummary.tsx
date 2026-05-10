import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { api } from '../store/api';
import { useGameStore } from '../store/gameStore';

interface ScoreSummaryProps {
  score: number;
  reason: string | null;
  onNewGame: () => void;
  onReturnToLanding: () => void;
}

export const ScoreSummary: React.FC<ScoreSummaryProps> = ({
  score,
  reason,
  onNewGame,
  onReturnToLanding,
}) => {
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);
  const playerName = useGameStore((state) => state.playerName);
  const difficulty = useGameStore((state) => state.difficulty);

  useEffect(() => {
    if (score > 0 && playerName && submittedScore !== score) {
      api.submitScore(playerName, score, difficulty).catch(console.error);
      setSubmittedScore(score);
    }
  }, [score, playerName, difficulty, submittedScore]);

  const scoreColor = score >= 0 ? 'text-green-400' : 'text-red-400';
  const scorePrefix = score >= 0 ? '+' : '';

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center gap-6"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <motion.h2
        className="text-3xl font-bold text-white"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Game Over
      </motion.h2>

      {reason && (
        <motion.p
          className="text-gray-300 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {reason}
        </motion.p>
      )}

      {score !== 0 && (
        <motion.div
          className="flex flex-col items-center gap-2 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          {submittedScore === score ? (
            <motion.p
              className="text-emerald-400 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Submitted as {playerName}!
            </motion.p>
          ) : (
            <motion.p
              className="text-gray-400 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              Submitting score...
            </motion.p>
          )}
        </motion.div>
      )}

      <motion.div
        className={`text-6xl font-bold ${scoreColor}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.3 }}
      >
        {scorePrefix}{score}
      </motion.div>

      <div className="flex gap-4 mt-4">
        <button
          onClick={onNewGame}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
        >
          Play Again
        </button>
        <button
          onClick={onReturnToLanding}
          className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
        >
          Return to Home
        </button>
      </div>
    </motion.div>
  );
};

export default ScoreSummary;
import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { api } from '../store/api';
import Leaderboard from './Leaderboard';
import DifficultySelect from './DifficultySelect';
import { LeaderboardEntry } from '../store/types';

type SortOrder = 'hard' | 'medium' | 'easy';

const LandingPage: React.FC = () => {
  const { startGame, setDifficulty, setPlayerName, playerName } = useGameStore();
  const [easyEntries, setEasyEntries] = useState<LeaderboardEntry[]>([]);
  const [mediumEntries, setMediumEntries] = useState<LeaderboardEntry[]>([]);
  const [hardEntries, setHardEntries] = useState<LeaderboardEntry[]>([]);
  const [sortOrder, setSortOrder] = useState<SortOrder>('hard');
  const [showDifficulty, setShowDifficulty] = useState(false);
  const [nameInput, setNameInput] = useState(playerName || '');
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    api.getLeaderboard('easy').then(setEasyEntries).catch(console.error);
    api.getLeaderboard('medium').then(setMediumEntries).catch(console.error);
    api.getLeaderboard('hard').then(setHardEntries).catch(console.error);
  }, []);

  const displayedEntries = useMemo(() => {
    const allEntries = [
      ...hardEntries,
      ...mediumEntries,
      ...easyEntries,
    ];
    const filtered = allEntries.filter(e => e.difficulty === sortOrder);
    return filtered.sort((a, b) => b.score - a.score).slice(0, 5);
  }, [hardEntries, mediumEntries, easyEntries, sortOrder]);

  const handleStartGame = () => {
    if (!nameInput.trim()) {
      setNameError('Please enter your name');
      return;
    }
    setNameError('');
    setPlayerName(nameInput.trim());
    setShowDifficulty(true);
  };

  const handleDifficultySelect = async (difficulty: 'easy' | 'medium' | 'hard') => {
    setDifficulty(difficulty);
    setShowDifficulty(false);
    await startGame();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="text-center mb-12 z-10">
        <h1 className="text-5xl font-bold text-white mb-2">
          Hand Betting Game
        </h1>
        <p className="text-lg text-gray-300">
          Mahjong Tile Edition
        </p>
      </div>

      <motion.div className="mb-4 z-10">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value.slice(0, 20));
              setNameError('');
            }}
            placeholder="Enter your name"
            className={`px-4 py-2 rounded-lg bg-white/10 border text-white placeholder-gray-400 text-center w-64 ${nameError ? 'border-red-500' : 'border-white/20'}`}
          />
          {nameError && (
            <p className="text-red-400 text-sm mt-1 text-center">{nameError}</p>
          )}
        </motion.div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStartGame}
        className="bg-emerald-600 text-white text-xl font-bold py-4 px-12 rounded-lg shadow-lg hover:bg-emerald-500 transition-colors z-10"
      >
        New Game
      </motion.button>

      <div className="mt-16 w-full max-w-2xl z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">
            Leaderboard
          </h2>
          <div className="flex gap-1 bg-white/10 rounded-lg p-1">
            {(['hard', 'medium', 'easy'] as SortOrder[]).map(order => (
              <button
                key={order}
                onClick={() => setSortOrder(order)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  sortOrder === order
                    ? order === 'hard' ? 'bg-rose-500/30 text-rose-400'
                    : order === 'medium' ? 'bg-amber-500/30 text-amber-400'
                    : 'bg-emerald-500/30 text-emerald-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {order.charAt(0).toUpperCase() + order.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-black/30 backdrop-blur-md rounded-xl p-4 border border-white/10">
          <Leaderboard entries={displayedEntries} />
        </div>
      </div>

      {showDifficulty && (
        <DifficultySelect
          onSelect={handleDifficultySelect}
          onClose={() => setShowDifficulty(false)}
        />
      )}
    </div>
  );
};

export default LandingPage;
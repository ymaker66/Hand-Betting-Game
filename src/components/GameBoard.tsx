import { motion } from 'framer-motion';
import { useGameStore } from '../store/gameStore';
import { useState } from 'react';
import TileHand from './TileHand';
import HistoryPanel from './HistoryPanel';

const GameBoard: React.FC = () => {
  const { phase, score, currentHand, nextHand, history, drawPile, discardPile, emptyPileCount, placeBet, returnToLanding } = useGameStore();
  const [confirmExit, setConfirmExit] = useState(false);
  const [hoverYes, setHoverYes] = useState(false);
  const [hoverNo, setHoverNo] = useState(false);
  const [revealedHand, setRevealedHand] = useState<typeof nextHand>(null);
  const [bettingHand, setBettingHand] = useState<typeof currentHand | null>(null);

  const handleBet = (bet: 'higher' | 'lower') => {
    setBettingHand(currentHand);
    setRevealedHand(nextHand);
    placeBet(bet);
  };

  const handleContinue = () => {
    setRevealedHand(null);
    setBettingHand(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col relative">
      <header className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex gap-2">
          <button
            onClick={() => setConfirmExit(true)}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
          >
            Exit
          </button>
        </div>
        <motion.div
          className={`text-2xl font-bold ${
            score >= 0 ? 'text-green-400' : 'text-red-400'
          }`}
          key={score}
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          Score: {score}
        </motion.div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center gap-8 p-8">
        {phase === 'betting' && nextHand && !revealedHand && (
          <>
            <TileHand tiles={currentHand} label="Current Hand" />
            <p className="text-white/80 text-lg mt-4">Will the next hand be higher or lower?</p>
            <div className="flex gap-8">
              <button
                onClick={() => handleBet('higher')}
                className="px-12 py-6 bg-green-600 hover:bg-green-500 text-white text-2xl font-bold rounded-xl transition-colors"
              >
                Bet Higher
              </button>
              <button
                onClick={() => handleBet('lower')}
                className="px-12 py-6 bg-red-600 hover:bg-red-500 text-white text-2xl font-bold rounded-xl transition-colors"
              >
                Bet Lower
              </button>
            </div>
          </>
        )}

        {revealedHand && bettingHand && (
          <>
            <TileHand tiles={bettingHand} label="Current Hand" />
            <div className="flex items-center gap-4">
              <div className="text-white/50 text-lg">vs</div>
            </div>
            <TileHand tiles={revealedHand} label="Next Hand (Revealed)" />
            <p className="text-white/80 text-lg mt-4">
              {history.length > 0 && history[history.length - 1].result === 'win'
                ? 'You won!'
                : 'You lost!'}
            </p>
            {phase !== 'gameOver' && (
              <button
                onClick={handleContinue}
                className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white text-xl font-bold rounded-xl transition-colors"
              >
                Continue
              </button>
            )}
          </>
        )}
      </main>

      <footer className="flex items-center justify-center gap-8 p-4 border-t border-white/10">
        <div className="text-white/80">
          Remaining: <span className="font-bold text-white">{drawPile.length}</span>
        </div>
        <div className="text-white/80">
          Reshuffles: <span className="font-bold text-white">{2 - emptyPileCount}</span>
        </div>
        <div className="text-white/80">
          Discard: <span className="font-bold text-white">{discardPile.length}</span>
        </div>
      </footer>

      <div className="absolute right-4 top-1/2 -translate-y-1/2">
        <HistoryPanel history={history} />
      </div>

      {confirmExit && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 rounded-2xl p-8 flex flex-col items-center gap-6 shadow-xl"
          >
            <div className="text-6xl">{hoverYes ? '😢' : hoverNo ? '😊😄' : '😐'}</div>
            <p className="text-white text-xl font-semibold">Are you sure you want to exit?</p>
            <div className="flex gap-6">
              <button
                onMouseEnter={() => setHoverYes(true)}
                onMouseLeave={() => setHoverYes(false)}
                onClick={returnToLanding}
                className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white text-lg font-bold rounded-xl transition-colors"
              >
                Yes
              </button>
              <button
                onMouseEnter={() => setHoverNo(true)}
                onMouseLeave={() => setHoverNo(false)}
                onClick={() => setConfirmExit(false)}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white text-lg font-bold rounded-xl transition-colors"
              >
                No
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default GameBoard;
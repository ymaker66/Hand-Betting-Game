import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from './store/gameStore';
import LandingPage from './components/LandingPage';
import GameBoard from './components/GameBoard';
import ScoreSummary from './components/ScoreSummary';

function App() {
  const { phase, score, gameOverReason, startGame, returnToLanding } = useGameStore();

  const handleStartGame = async () => {
    await startGame();
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'idle' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <LandingPage />
          </motion.div>
        )}

        {(phase === 'betting' || phase === 'reveal') && (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <GameBoard />
          </motion.div>
        )}

        {phase === 'gameOver' && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center min-h-screen"
          >
            <ScoreSummary
              score={score}
              reason={gameOverReason ?? null}
              onNewGame={handleStartGame}
              onReturnToLanding={returnToLanding}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
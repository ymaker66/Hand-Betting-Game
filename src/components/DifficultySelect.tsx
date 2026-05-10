import { motion } from 'framer-motion';
import { Difficulty } from '../engine/types';

interface DifficultySelectProps {
  onSelect: (d: Difficulty) => void;
  onClose: () => void;
}

const difficulties: { value: Difficulty; label: string; description: string; color: string }[] = [
  { value: 'easy', label: 'Easy', description: 'Relaxed gameplay', color: 'bg-green-600 hover:bg-green-500' },
  { value: 'medium', label: 'Medium', description: 'Balanced challenge', color: 'bg-amber-600 hover:bg-amber-500' },
  { value: 'hard', label: 'Hard', description: 'For experts', color: 'bg-red-600 hover:bg-red-500' },
];

const DifficultySelect: React.FC<DifficultySelectProps> = ({ onSelect, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <motion.div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />
      <motion.div
        className="relative bg-gray-900 rounded-2xl p-8 w-full max-w-md border border-white/10 shadow-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Select Difficulty</h2>
        <p className="text-gray-400 text-center mb-8">Choose your challenge level</p>

        <div className="flex flex-col gap-4">
          {difficulties.map((d) => (
            <button
              key={d.value}
              onClick={() => onSelect(d.value)}
              className={`${d.color} text-white font-semibold py-4 px-6 rounded-lg transition-colors flex flex-col items-center`}
            >
              <span className="text-lg">{d.label}</span>
              <span className="text-sm text-white/70">{d.description}</span>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors"
        >
          Cancel
        </button>
      </motion.div>
    </div>
  );
};

export default DifficultySelect;
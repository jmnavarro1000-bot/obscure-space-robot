import { motion } from 'framer-motion';
import { CheckCircle, RotateCcw, Upload, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SwipeAction } from '@/types/photo';

interface CompletionScreenProps {
  history: SwipeAction[];
  onReset: () => void;
  onUpload: () => void;
}

export function CompletionScreen({ history, onReset, onUpload }: CompletionScreenProps) {
  const stats = {
    deleted: history.filter(h => h.action === 'delete').length,
    kept: history.filter(h => h.action === 'keep').length,
    special: history.filter(h => h.action === 'special').length,
    favorite: history.filter(h => h.action === 'favorite').length,
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center h-full p-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full gradient-primary blur-2xl opacity-30 scale-150" />
        <div className="relative w-24 h-24 rounded-full gradient-primary flex items-center justify-center mb-6 glow-effect">
          <CheckCircle className="w-12 h-12 text-white" strokeWidth={1.5} />
        </div>
      </motion.div>

      <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-2">
        All Done! <Sparkles className="w-6 h-6 text-favorite" />
      </h1>
      <p className="text-muted-foreground mb-8">You've reviewed all your photos</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-10 w-full max-w-xs">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="surface-elevated rounded-2xl p-4"
        >
          <p className="text-3xl font-bold text-destructive">{stats.deleted}</p>
          <p className="text-sm text-muted-foreground">Deleted</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="surface-elevated rounded-2xl p-4"
        >
          <p className="text-3xl font-bold text-success">{stats.kept}</p>
          <p className="text-sm text-muted-foreground">Kept</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="surface-elevated rounded-2xl p-4"
        >
          <p className="text-3xl font-bold text-primary">{stats.special}</p>
          <p className="text-sm text-muted-foreground">Special</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="surface-elevated rounded-2xl p-4"
        >
          <p className="text-3xl font-bold text-favorite">{stats.favorite}</p>
          <p className="text-sm text-muted-foreground">Favorites</p>
        </motion.div>
      </div>

      {/* Actions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col gap-3 w-full max-w-xs"
      >
        <Button
          onClick={onReset}
          className="w-full gradient-primary text-white hover:opacity-90 gap-2 h-12 rounded-xl shadow-lg"
        >
          <RotateCcw className="w-4 h-4" />
          Start Over
        </Button>
        <Button
          variant="outline"
          onClick={onUpload}
          className="w-full gap-2 h-12 rounded-xl"
        >
          <Upload className="w-4 h-4" />
          Add More Photos
        </Button>
      </motion.div>
    </motion.div>
  );
}

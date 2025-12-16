import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Undo2 } from 'lucide-react';
import { SwipeAction } from '@/types/photo';
import { Button } from '@/components/ui/button';

interface UndoBarProps {
  action: SwipeAction | null;
  onUndo: () => void;
  duration?: number;
}

const ACTION_LABELS: Record<SwipeAction['action'], string> = {
  delete: 'Photo deleted',
  keep: 'Photo kept',
  special: 'Saved to Special',
  favorite: 'Added to Favorites',
  'swipe-up': 'Saved to folder',
};

export function UndoBar({ action, onUndo, duration = 5000 }: UndoBarProps) {
  const [visible, setVisible] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    if (action) {
      setVisible(true);
      setKey(prev => prev + 1);
      const timer = setTimeout(() => setVisible(false), duration);
      return () => clearTimeout(timer);
    }
  }, [action, duration]);

  return (
    <AnimatePresence>
      {visible && action && (
        <motion.div
          key={key}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="glass rounded-full px-5 py-3 flex items-center gap-4 shadow-2xl">
            <span className="text-foreground font-medium">
              {ACTION_LABELS[action.action]}
            </span>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onUndo();
                setVisible(false);
              }}
              className="text-primary hover:text-primary hover:bg-primary/20 font-semibold gap-2"
            >
              <Undo2 className="w-4 h-4" />
              Undo
            </Button>
            
            {/* Countdown bar */}
            <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                key={`bar-${key}`}
                className="h-full bg-primary"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: duration / 1000, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

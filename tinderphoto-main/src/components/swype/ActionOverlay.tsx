import { motion } from 'framer-motion';
import { X, Check, Star, FolderUp } from 'lucide-react';
import { SwipeDirection } from '@/types/photo';

interface ActionOverlayProps {
  direction: SwipeDirection;
  intensity: number; // 0-1
}

export function ActionOverlay({ direction, intensity }: ActionOverlayProps) {
  const opacity = Math.min(intensity * 1.5, 1);

  return (
    <>
      {/* Delete - Left */}
      <motion.div
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20"
        initial={{ opacity: 0, scale: 0.5, x: -20 }}
        animate={{
          opacity: direction === 'left' ? opacity : 0,
          scale: direction === 'left' ? 0.8 + intensity * 0.4 : 0.5,
          x: direction === 'left' ? 0 : -20,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="swipe-icon swipe-icon-delete">
          <X className="w-10 h-10" strokeWidth={3} />
        </div>
        <p className="text-destructive text-center mt-2 font-semibold text-shadow">Delete</p>
      </motion.div>

      {/* Keep - Right */}
      <motion.div
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20"
        initial={{ opacity: 0, scale: 0.5, x: 20 }}
        animate={{
          opacity: direction === 'right' ? opacity : 0,
          scale: direction === 'right' ? 0.8 + intensity * 0.4 : 0.5,
          x: direction === 'right' ? 0 : 20,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="swipe-icon swipe-icon-keep">
          <Check className="w-10 h-10" strokeWidth={3} />
        </div>
        <p className="text-success text-center mt-2 font-semibold text-shadow">Keep</p>
      </motion.div>

      {/* Special Folder - Up */}
      <motion.div
        className="absolute top-6 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, scale: 0.5, y: -20 }}
        animate={{
          opacity: direction === 'up' ? opacity : 0,
          scale: direction === 'up' ? 0.8 + intensity * 0.4 : 0.5,
          y: direction === 'up' ? 0 : -20,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="swipe-icon swipe-icon-special mx-auto">
          <FolderUp className="w-10 h-10" strokeWidth={2.5} />
        </div>
        <p className="text-primary text-center mt-2 font-semibold text-shadow">Special</p>
      </motion.div>

      {/* Favorite - Down */}
      <motion.div
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{
          opacity: direction === 'down' ? opacity : 0,
          scale: direction === 'down' ? 0.8 + intensity * 0.4 : 0.5,
          y: direction === 'down' ? 0 : 20,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="swipe-icon swipe-icon-favorite mx-auto">
          <Star className="w-10 h-10" fill="currentColor" strokeWidth={2} />
        </div>
        <p className="text-favorite text-center mt-2 font-semibold text-shadow">Favorite</p>
      </motion.div>
    </>
  );
}

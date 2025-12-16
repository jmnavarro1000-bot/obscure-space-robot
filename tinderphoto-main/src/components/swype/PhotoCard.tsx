import { useState, useCallback, useRef } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Photo, SwipeDirection } from '@/types/photo';
import { ActionOverlay } from './ActionOverlay';

interface PhotoCardProps {
  photo: Photo;
  onSwipe: (direction: SwipeDirection) => void;
  onDoubleTap: () => void;
}

const SWIPE_THRESHOLD = 120;
const VELOCITY_THRESHOLD = 500;

export function PhotoCard({ photo, onSwipe, onDoubleTap }: PhotoCardProps) {
  const [direction, setDirection] = useState<SwipeDirection>(null);
  const lastTapRef = useRef(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateZ = useTransform(x, [-300, 0, 300], [-15, 0, 15]);
  const scale = useTransform(
    [x, y],
    ([latestX, latestY]: number[]) => {
      const distance = Math.sqrt(latestX ** 2 + latestY ** 2);
      return Math.max(0.95, 1 - distance / 2000);
    }
  );

  const [currentIntensity, setCurrentIntensity] = useState(0);

  const handleDrag = useCallback((_: unknown, info: PanInfo) => {
    const { offset } = info;
    const absX = Math.abs(offset.x);
    const absY = Math.abs(offset.y);

    let newDirection: SwipeDirection = null;
    if (absX > absY && absX > 30) {
      newDirection = offset.x > 0 ? 'right' : 'left';
    } else if (absY > absX && absY > 30) {
      newDirection = offset.y > 0 ? 'down' : 'up';
    }
    
    setDirection(newDirection);
    setCurrentIntensity(Math.min(Math.max(absX, absY) / SWIPE_THRESHOLD, 1));
  }, []);

  const handleDragEnd = useCallback((_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    const absX = Math.abs(offset.x);
    const absY = Math.abs(offset.y);
    const absVelX = Math.abs(velocity.x);
    const absVelY = Math.abs(velocity.y);

    let swipeDirection: SwipeDirection = null;

    if (absX > absY) {
      if (absX > SWIPE_THRESHOLD || absVelX > VELOCITY_THRESHOLD) {
        swipeDirection = offset.x > 0 ? 'right' : 'left';
      }
    } else {
      if (absY > SWIPE_THRESHOLD || absVelY > VELOCITY_THRESHOLD) {
        swipeDirection = offset.y > 0 ? 'down' : 'up';
      }
    }

    if (swipeDirection) {
      onSwipe(swipeDirection);
    }

    setDirection(null);
    setCurrentIntensity(0);
  }, [onSwipe]);

  const handleTap = useCallback(() => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      onDoubleTap();
    }
    lastTapRef.current = now;
  }, [onDoubleTap]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <ActionOverlay direction={direction} intensity={currentIntensity} />
      
      <motion.div
        className="absolute w-[85vw] max-w-md aspect-[3/4] cursor-grab active:cursor-grabbing"
        style={{ x, y, rotateZ, scale }}
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={1}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onTap={handleTap}
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ 
          x: direction === 'left' ? -500 : direction === 'right' ? 500 : 0,
          y: direction === 'up' ? -500 : direction === 'down' ? 500 : 0,
          opacity: 0,
          scale: 0.8,
          transition: { duration: 0.3 }
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="w-full h-full rounded-3xl overflow-hidden photo-shadow bg-card">
          <img
            src={photo.url}
            alt={photo.name}
            className="w-full h-full object-cover pointer-events-none select-none"
            draggable={false}
          />
          
          {/* Photo info overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
            <p className="text-white font-medium truncate text-shadow">{photo.name}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

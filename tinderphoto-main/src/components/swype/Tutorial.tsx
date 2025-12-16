import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Star, FolderUp, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TutorialProps {
  onComplete: () => void;
}

const STEPS = [
  {
    icon: X,
    color: 'text-destructive',
    bg: 'bg-destructive/20',
    direction: 'Swipe Left',
    action: 'Delete photo permanently',
    hint: 'Don\'t worry, you can undo for 5 seconds!',
  },
  {
    icon: Check,
    color: 'text-success',
    bg: 'bg-success/20',
    direction: 'Swipe Right',
    action: 'Keep this photo',
    hint: 'Photo stays in place, marked as reviewed',
  },
  {
    icon: FolderUp,
    color: 'text-primary',
    bg: 'bg-primary/20',
    direction: 'Swipe Up',
    action: 'Save to Special folder',
    hint: 'Copies to your designated folder',
  },
  {
    icon: Star,
    color: 'text-favorite',
    bg: 'bg-favorite/20',
    direction: 'Swipe Down',
    action: 'Add to Favorites',
    hint: 'Marks as favorite in your gallery',
  },
  {
    icon: MousePointer2,
    color: 'text-foreground',
    bg: 'bg-foreground/20',
    direction: 'Double Tap',
    action: 'Quick save to Special',
    hint: 'Same as swipe up, but faster!',
  },
];

export function Tutorial({ onComplete }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const step = STEPS[currentStep];
  const Icon = step.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <div className="max-w-sm w-full">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Swype Gallery</h1>
          <p className="text-muted-foreground">Learn the gestures</p>
        </motion.div>

        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-10">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === currentStep ? 'bg-foreground' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="text-center"
          >
            <div className={`w-24 h-24 ${step.bg} rounded-full flex items-center justify-center mx-auto mb-6`}>
              <Icon className={`w-12 h-12 ${step.color}`} strokeWidth={2.5} />
            </div>
            
            <h2 className={`text-2xl font-bold ${step.color} mb-2`}>
              {step.direction}
            </h2>
            
            <p className="text-xl text-foreground mb-2">
              {step.action}
            </p>
            
            <p className="text-muted-foreground text-sm">
              {step.hint}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Actions */}
        <div className="mt-12 flex gap-3">
          <Button
            variant="ghost"
            onClick={onComplete}
            className="flex-1 text-muted-foreground"
          >
            Skip
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 gradient-primary text-white hover:opacity-90"
          >
            {currentStep < STEPS.length - 1 ? 'Next' : 'Start Swyping'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

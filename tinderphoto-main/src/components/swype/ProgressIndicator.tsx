import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full max-w-xs mx-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-foreground font-semibold">
          {current} <span className="text-muted-foreground font-normal">of {total}</span>
        </span>
        <span className="text-sm text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
          {total - current} left
        </span>
      </div>
      
      <div className="h-2 bg-secondary rounded-full overflow-hidden shadow-inner">
        <motion.div
          className="h-full gradient-primary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
      </div>
    </div>
  );
}

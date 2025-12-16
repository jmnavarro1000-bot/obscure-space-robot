import { motion } from 'framer-motion';
import { X, Folder, RotateCcw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SettingsPanelProps {
  onClose: () => void;
  onReset: () => void;
}

export function SettingsPanel({ onClose, onReset }: SettingsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl"
    >
      <div className="h-full overflow-auto">
        <div className="max-w-md mx-auto p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Folder Settings */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Folder className="w-5 h-5 text-special" />
                Folder Destinations
              </h3>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-muted-foreground">Special Folder (Double Tap / Swipe Up)</Label>
                  <Input 
                    placeholder="./SwypeGallery/Special/" 
                    defaultValue="./SwypeGallery/Special/"
                    className="mt-1 bg-card border-border"
                  />
                </div>
                
                <div>
                  <Label className="text-muted-foreground">Swipe Up Folder</Label>
                  <Input 
                    placeholder="./SwypeGallery/Up/" 
                    defaultValue="./SwypeGallery/Up/"
                    className="mt-1 bg-card border-border"
                  />
                </div>
              </div>
            </div>

            {/* Queue Management */}
            <div className="pt-6 border-t border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-success" />
                Queue Management
              </h3>
              
              <div className="space-y-3">
                <Button
                  variant="outline"
                  onClick={onReset}
                  className="w-full justify-start gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Queue (Start Fresh)
                </Button>
                
                <p className="text-sm text-muted-foreground">
                  This will mark all photos as unseen and let you review them again.
                </p>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="pt-6 border-t border-border">
              <h3 className="text-lg font-semibold text-destructive mb-4 flex items-center gap-2">
                <Trash2 className="w-5 h-5" />
                Danger Zone
              </h3>
              
              <div className="glass-dark rounded-xl p-4 border border-destructive/30">
                <p className="text-sm text-muted-foreground mb-3">
                  Swipe Left permanently deletes photos. In web mode, this removes them from the app's memory. On native devices, photos go to trash (if available).
                </p>
                <p className="text-sm text-destructive font-medium">
                  Always use the Undo button if you make a mistake!
                </p>
              </div>
            </div>
          </div>

          {/* Version */}
          <div className="mt-12 text-center">
            <p className="text-sm text-muted-foreground">Swype Gallery v1.0</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Built with ♥</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

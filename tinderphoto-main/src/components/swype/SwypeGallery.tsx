import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SwipeDirection } from '@/types/photo';
import { usePhotoQueue } from '@/hooks/usePhotoQueue';
import { PhotoCard } from './PhotoCard';
import { UndoBar } from './UndoBar';
import { ProgressIndicator } from './ProgressIndicator';
import { Tutorial } from './Tutorial';
import { CompletionScreen } from './CompletionScreen';
import { PhotoUploader } from './PhotoUploader';
import { Header } from './Header';
import { SettingsPanel } from './SettingsPanel';

const TUTORIAL_KEY = 'swype-tutorial-complete';

export function SwypeGallery() {
  const [showTutorial, setShowTutorial] = useState(() => {
    return !localStorage.getItem(TUTORIAL_KEY);
  });
  const [showSettings, setShowSettings] = useState(false);
  const [showUploader, setShowUploader] = useState(false);

  const {
    currentPhoto,
    currentIndex,
    totalPhotos,
    history,
    lastAction,
    processSwipe,
    undoLastAction,
    addPhotos,
    resetQueue,
    isComplete,
  } = usePhotoQueue();

  const handleTutorialComplete = useCallback(() => {
    localStorage.setItem(TUTORIAL_KEY, 'true');
    setShowTutorial(false);
  }, []);

  const handleSwipe = useCallback((direction: SwipeDirection) => {
    if (!direction) return;

    const actionMap: Record<Exclude<SwipeDirection, null>, Parameters<typeof processSwipe>[0]> = {
      left: 'delete',
      right: 'keep',
      up: 'swipe-up',
      down: 'favorite',
    };

    processSwipe(actionMap[direction]);
  }, [processSwipe]);

  const handleDoubleTap = useCallback(() => {
    processSwipe('special');
  }, [processSwipe]);

  return (
    <div className="relative w-full h-screen bg-background overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/3 to-transparent blur-3xl" />
      </div>

      {/* Header */}
      <Header
        onSettings={() => setShowSettings(true)}
        onUpload={() => setShowUploader(true)}
        onHelp={() => setShowTutorial(true)}
      />

      {/* Main content */}
      <main className="relative h-full flex flex-col pt-16 pb-8">
        {/* Progress */}
        <div className="px-6 py-4">
          <ProgressIndicator current={currentIndex} total={totalPhotos} />
        </div>

        {/* Photo area */}
        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            {!isComplete && currentPhoto ? (
              <PhotoCard
                key={currentPhoto.id}
                photo={currentPhoto}
                onSwipe={handleSwipe}
                onDoubleTap={handleDoubleTap}
              />
            ) : (
              <CompletionScreen
                key="complete"
                history={history}
                onReset={resetQueue}
                onUpload={() => setShowUploader(true)}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Undo bar */}
      <UndoBar action={lastAction} onUndo={undoLastAction} />

      {/* Overlays */}
      <AnimatePresence>
        {showTutorial && (
          <Tutorial key="tutorial" onComplete={handleTutorialComplete} />
        )}
        {showSettings && (
          <SettingsPanel
            key="settings"
            onClose={() => setShowSettings(false)}
            onReset={() => {
              resetQueue();
              setShowSettings(false);
            }}
          />
        )}
        {showUploader && (
          <PhotoUploader
            key="uploader"
            onUpload={addPhotos}
            onClose={() => setShowUploader(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

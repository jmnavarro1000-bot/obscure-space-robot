import { useState, useCallback, useRef, useEffect } from 'react';
import { Photo, SwipeAction } from '@/types/photo';

// Sample photos for demo
const SAMPLE_PHOTOS: Photo[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', name: 'Mountain Sunset', status: 'unseen', timestamp: Date.now() },
  { id: '2', url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', name: 'Nature Valley', status: 'unseen', timestamp: Date.now() },
  { id: '3', url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800', name: 'Forest Path', status: 'unseen', timestamp: Date.now() },
  { id: '4', url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800', name: 'Waterfall', status: 'unseen', timestamp: Date.now() },
  { id: '5', url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800', name: 'Lake View', status: 'unseen', timestamp: Date.now() },
  { id: '6', url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800', name: 'Foggy Hills', status: 'unseen', timestamp: Date.now() },
  { id: '7', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', name: 'Sunlit Forest', status: 'unseen', timestamp: Date.now() },
  { id: '8', url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800', name: 'Green Meadow', status: 'unseen', timestamp: Date.now() },
];

export function usePhotoQueue() {
  const [photos, setPhotos] = useState<Photo[]>(SAMPLE_PHOTOS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState<SwipeAction[]>([]);
  const [lastAction, setLastAction] = useState<SwipeAction | null>(null);

  // Refs to avoid stale closures inside callbacks
  const photosRef = useRef(photos);
  const indexRef = useRef(currentIndex);
  const historyRef = useRef(history);
  const blobUrlsRef = useRef<Set<string>>(new Set());

  useEffect(() => { photosRef.current = photos; }, [photos]);
  useEffect(() => { indexRef.current = currentIndex; }, [currentIndex]);
  useEffect(() => { historyRef.current = history; }, [history]);

  // Revoke blob: URLs that are removed from the photos array to avoid memory leaks
  // Revoke blob URLs on unmount to avoid memory leaks
  useEffect(() => {
    const trackedSnapshot = Array.from(blobUrlsRef.current);
    return () => {
      for (const url of trackedSnapshot) {
        try { URL.revokeObjectURL(url); } catch { /* ignore */ }
      }
    };
  }, []);

  const currentPhoto = photosRef.current[indexRef.current] || null;
  const totalPhotos = photos.length;
  const remainingPhotos = totalPhotos - indexRef.current;

  const processSwipe = useCallback((action: SwipeAction['action']) => {
    const idx = indexRef.current;
    const photo = photosRef.current[idx];
    if (!photo) return;

    const swipeAction: SwipeAction = { photo, action, timestamp: Date.now() };

    setHistory(prev => {
      const next = [...prev, swipeAction];
      historyRef.current = next;
      return next;
    });
    setLastAction(swipeAction);

    const statusMap: Record<SwipeAction['action'], Photo['status']> = {
      delete: 'deleted',
      keep: 'kept',
      special: 'special',
      favorite: 'favorite',
      'swipe-up': 'swipe-up',
    };

    setPhotos(prev => prev.map((p, i) => i === idx ? { ...p, status: statusMap[action] } : p));

    setCurrentIndex(prev => {
      const next = Math.min(prev + 1, photosRef.current.length);
      indexRef.current = next;
      return next;
    });
  }, []);

  const undoLastAction = useCallback(() => {
    const last = historyRef.current[historyRef.current.length - 1];
    if (!last) return;

    // move index back
    setCurrentIndex(prev => {
      const next = Math.max(0, prev - 1);
      indexRef.current = next;
      return next;
    });

    setPhotos(prev => prev.map(p => p.id === last.photo.id ? { ...p, status: 'unseen' } : p));

    setHistory(prev => {
      const next = prev.slice(0, -1);
      historyRef.current = next;
      return next;
    });

    setLastAction(historyRef.current[historyRef.current.length - 1] || null);
  }, []);

  const addPhotos = useCallback((newPhotos: Photo[]) => {
    setPhotos(prev => {
      // Track any blob urls created by uploader so we can revoke later
      for (const p of newPhotos) {
        if (typeof p.url === 'string' && p.url.startsWith('blob:')) blobUrlsRef.current.add(p.url);
      }
      return [...prev, ...newPhotos];
    });
  }, []);

  const resetQueue = useCallback(() => {
    // Revoke any blob urls we tracked
    for (const url of Array.from(blobUrlsRef.current)) {
      try { URL.revokeObjectURL(url); } catch { /* ignore */ }
      blobUrlsRef.current.delete(url);
    }

    setPhotos(prev => prev.map(p => ({ ...p, status: 'unseen' })));
    setCurrentIndex(0);
    setHistory([]);
    setLastAction(null);
  }, []);

  return {
    currentPhoto,
    currentIndex,
    totalPhotos,
    remainingPhotos,
    history,
    lastAction,
    processSwipe,
    undoLastAction,
    addPhotos,
    resetQueue,
    isComplete: currentIndex >= totalPhotos,
  };
}

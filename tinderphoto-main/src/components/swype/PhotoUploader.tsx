import { useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, ImagePlus, ShieldCheck } from 'lucide-react';
import { Photo } from '@/types/photo';
import { Button } from '@/components/ui/button';

interface PhotoUploaderProps {
  onUpload: (photos: Photo[]) => void;
  onClose: () => void;
}

export function PhotoUploader({ onUpload, onClose }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;

    const newPhotos: Photo[] = Array.from(files)
      .filter(file => file.type.startsWith('image/'))
      .map((file, index) => ({
        id: `upload-${Date.now()}-${index}`,
        url: URL.createObjectURL(file),
        name: file.name.replace(/\.[^/.]+$/, ''),
        status: 'unseen' as const,
        timestamp: Date.now(),
      }));

    if (newPhotos.length > 0) {
      onUpload(newPhotos);
      onClose();
    }
  }, [onUpload, onClose]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
    >
      <div className="max-w-md w-full">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">Add Photos</h2>
        <p className="text-muted-foreground text-center mb-8">
          Drop your photos here or click to browse
        </p>

        <div className="flex items-center gap-2 justify-center mb-6">
          <ShieldCheck className="w-4 h-4 text-muted-foreground" />
          <p className="text-xs text-muted-foreground text-center">Las imágenes no se envían a ningún servidor; permanecen localmente en tu navegador.</p>
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-muted-foreground/30 rounded-2xl p-12 text-center cursor-pointer hover:border-foreground/50 transition-colors"
        >
          <ImagePlus className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-foreground font-medium mb-1">Drop images here</p>
          <p className="text-sm text-muted-foreground">or click to select files</p>
          
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={e => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>

        <div className="mt-6 flex gap-3">
          <Button
            variant="ghost"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={() => inputRef.current?.click()}
            className="flex-1 bg-foreground text-background hover:bg-foreground/90 gap-2"
          >
            <Upload className="w-4 h-4" />
            Browse Files
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

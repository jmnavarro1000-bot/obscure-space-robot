import { Settings, Upload, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  onSettings: () => void;
  onUpload: () => void;
  onHelp: () => void;
}

export function Header({ onSettings, onUpload, onHelp }: HeaderProps) {
  return (
    <header className="absolute top-0 left-0 right-0 z-30 p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">S</span>
        </div>
        <h1 className="text-xl font-bold gradient-text">Swype</h1>
      </div>
      
      <div className="flex items-center gap-1 glass rounded-full px-1 py-1">
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          onClick={onHelp}
          className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-full"
        >
          <HelpCircle className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onUpload}
          className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-full"
        >
          <Upload className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onSettings}
          className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-full"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
}

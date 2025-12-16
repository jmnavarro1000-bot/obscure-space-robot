export interface Photo {
  id: string;
  url: string;
  name: string;
  status: 'unseen' | 'kept' | 'deleted' | 'special' | 'favorite' | 'swipe-up';
  timestamp: number;
}

export type SwipeDirection = 'left' | 'right' | 'up' | 'down' | null;

export interface SwipeAction {
  photo: Photo;
  action: 'delete' | 'keep' | 'special' | 'favorite' | 'swipe-up';
  timestamp: number;
}

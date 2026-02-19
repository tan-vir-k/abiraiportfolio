export interface Project {
  id: string;
  title: string;
  category: 'Podcast' | 'UGC' | 'Commercial' | 'GenAI';
  thumbnailUrl: string;
  videoUrl?: string; // For embeds
  description: string;
  year: string;
  isVertical: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum SectionType {
  HERO = 'HERO',
  GALLERY_VERTICAL = 'GALLERY_VERTICAL',
  GALLERY_LEGACY = 'GALLERY_LEGACY',
  ABOUT = 'ABOUT',
}
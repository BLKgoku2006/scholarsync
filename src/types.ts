export type ActiveView = 'landing' | 'library' | 'upload' | 'reader';

export interface Note {
  id: string;
  title: string;
  subject: string;
  university: string;
  description: string;
  authorName: string;
  authorImage?: string;
  rating: number;
  ratingCount: number;
  downloads: string;
  bgUrl?: string;
  abstract?: string;
  sections?: { title: string; content: string[] }[];
  figureImage?: string;
  figureCaption?: string;
  isCustom?: boolean; // If uploaded by user
  totalPages?: number;
}

export interface Annotation {
  id: string;
  page: number;
  text: string;
  timestamp: string;
}

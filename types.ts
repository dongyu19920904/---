export enum StyleCategory {
  CASUAL = '松弛感日常',
  BUSINESS = '职场通勤',
  NIGHT_OUT = '约会派对'
}

export interface OutfitGeneration {
  category: StyleCategory;
  imageUrl: string | null;
  loading: boolean;
  error: string | null;
}

export interface EditSession {
  originalImage: string; // The image being edited (base64)
  currentImage: string; // The current state of the edit (base64)
  prompt: string;
  loading: boolean;
  history: string[]; // For undo functionality logic if needed, simplifed here
}
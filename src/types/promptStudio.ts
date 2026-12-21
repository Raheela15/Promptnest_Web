export type TechStack =
  | 'Next.js + Tailwind CSS'
  | 'React.js + Tailwind CSS'
  | 'HTML + CSS + JavaScript';

export type GenerationMode = 'exact' | 'creative';

export interface ColorSwatch {
  hex: string;
  role: string;
  usage: string;
}

export interface VisualAnalysis {
  layoutStructure: string;
  colorPalette: ColorSwatch[];
  gradientNotes: string;
  typography: string;
  navigationAndHeader: string;
  heroAndProductPlacement: string;
  cardsAndComponents: string;
  buttonsAndInteractions: string;
  spacingAndProportions: string;
  backgroundsAndEffects: string;
  responsiveStrategy: string;
  animationsAndHover: string;
  footerDesign: string;
  fidelityAudit: string;
}

export interface AnalysisResult {
  designSummary: string;
  analysis: VisualAnalysis;
  masterPrompt: string;
  modelUsed?: string;
  generationMode?: GenerationMode;
}

export interface UploadedImageState {
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  width: number;
  height: number;
  dataUrl: string;
}

export interface PromptHistoryItem {
  id: string;
  createdAt: string;
  fileName: string;
  thumbnailDataUrl: string;
  techStack: TechStack;
  generationMode: GenerationMode;
  includeLocalStorage: boolean;
  customFocus: string;
  result: AnalysisResult;
}

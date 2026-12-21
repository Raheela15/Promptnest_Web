export type PromptMode =
  | 'Detailed Photorealistic'
  | 'Midjourney v6'
  | 'Concise Direct';

export interface VisualAnalysis {
  compositionAndLayout: string;
  subjectAppearanceAndPose: string;
  objectsAndPlacement: string;
  colorAndGradients: string;
  backgroundAndEnvironment: string;
  lightingAndEffects: string;
  cameraAndPerspective: string;
}

export interface ImageSettings {
  aspectRatio: string;
  orientation: string;
  composition: string;
  cameraPerspective: string;
  visualStyle: string;
  similarityPriority: string;
}

export interface ColorSwatch {
  hex: string;
  role: string;
  usage: string;
}

export interface PromptResult {
  analysis: VisualAnalysis;
  masterPrompt: string;
  negativePrompt: string;
  imageSettings: ImageSettings;
  colorPalette: ColorSwatch[];
  modelUsed?: string;
}

export interface HistoryItem {
  id: string;
  createdAt: string;
  fileName: string;
  thumbnailDataUrl: string;
  promptMode: PromptMode;
  result: PromptResult;
}

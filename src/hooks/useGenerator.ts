import { useState, useEffect, useCallback } from 'react';
import { PromptMode, PromptResult, HistoryItem } from '../types/generator';
import { fileToDataUrl, createThumbnail, urlToDataUrl } from '../utils/imageUtils';

const STORAGE_KEY = 'image_to_prompt_history_v1';

export function useGenerator() {
  const [imageState, setImageState] = useState<{
    fileName: string;
    dataUrl: string;
    mimeType: string;
  } | null>(() => {
    // Default to loading sample image immediately so user sees the reference image right away
    return null;
  });

  const [promptMode, setPromptMode] = useState<PromptMode>('Detailed Photorealistic');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [editableMasterPrompt, setEditableMasterPrompt] = useState('');
  
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  useEffect(() => {
    if (result) {
      setEditableMasterPrompt(result.masterPrompt);
    }
  }, [result]);

  const handleImageSelected = async (file: File) => {
    try {
      setErrorMessage(null);
      const dataUrl = await fileToDataUrl(file);
      setImageState({
        fileName: file.name,
        dataUrl,
        mimeType: file.type || 'image/jpeg',
      });
      setResult(null);
    } catch {
      setErrorMessage('Failed to load image file.');
    }
  };

  const loadSampleImage = async () => {
    try {
      setErrorMessage(null);
      const dataUrl = await urlToDataUrl('/images/hero-tree.jpg');
      setImageState({
        fileName: 'twilight-umbrella-tree.jpg',
        dataUrl,
        mimeType: 'image/jpeg',
      });
      setResult(null);
    } catch {
      setErrorMessage('Failed to load sample image.');
    }
  };

  // Auto load sample image on initial mount if none loaded
  useEffect(() => {
    if (!imageState) {
      loadSampleImage();
    }
  }, []);

  const generatePrompt = async () => {
    if (!imageState || isAnalyzing) return;

    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageState.dataUrl,
          mimeType: imageState.mimeType,
          promptMode,
        }),
      });

      const rawText = await response.text();
      let data: Record<string, unknown> | null = null;
      try {
        data = rawText ? (JSON.parse(rawText) as Record<string, unknown>) : null;
      } catch {
        data = null;
      }

      if (!response.ok) {
        if (response.status === 413) {
          throw new Error('Image payload is too large for serverless processing. Please use an image under 3 MB.');
        }
        throw new Error(
          (typeof data?.error === 'string' && data.error) ||
            `Failed to generate prompt (HTTP ${response.status}).`
        );
      }

      if (!data) {
        throw new Error('Server returned an invalid response.');
      }

      const promptResult = data as unknown as PromptResult;
      setResult(promptResult);
      setEditableMasterPrompt(promptResult.masterPrompt);

      const thumbnail = await createThumbnail(imageState.dataUrl, 200);
      const newItem: HistoryItem = {
        id: `hist-${Date.now()}`,
        createdAt: new Date().toISOString(),
        fileName: imageState.fileName,
        thumbnailDataUrl: thumbnail,
        promptMode,
        result: promptResult,
      };

      setHistory(prev => [newItem, ...prev].slice(0, 30));
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const deleteHistoryItem = useCallback((id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const loadHistoryItem = useCallback((item: HistoryItem) => {
    setImageState({
      fileName: item.fileName,
      dataUrl: item.thumbnailDataUrl,
      mimeType: 'image/jpeg',
    });
    setPromptMode(item.promptMode);
    setResult(item.result);
    setEditableMasterPrompt(item.result.masterPrompt);
    setIsHistoryOpen(false);
  }, []);

  return {
    imageState,
    promptMode,
    isAnalyzing,
    errorMessage,
    result,
    editableMasterPrompt,
    history,
    isHistoryOpen,
    setPromptMode,
    setEditableMasterPrompt,
    setIsHistoryOpen,
    handleImageSelected,
    loadSampleImage,
    generatePrompt,
    deleteHistoryItem,
    clearHistory,
    loadHistoryItem,
  };
}

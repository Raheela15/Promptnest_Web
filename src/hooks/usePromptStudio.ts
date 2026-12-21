import { useCallback, useEffect, useState } from 'react';
import {
  AnalysisResult,
  GenerationMode,
  PromptHistoryItem,
  TechStack,
} from '../types/promptStudio';
import { createHistoryThumbnail } from '../utils/imagePrep';

const STORAGE_KEYS = {
  history: 'itp_history_v1',
  prefs: 'itp_prefs_v1',
} as const;

interface StudioPrefs {
  selectedStack: TechStack;
  generationMode: GenerationMode;
  includeLocalStorage: boolean;
  customFocus: string;
}

const DEFAULT_PREFS: StudioPrefs = {
  selectedStack: 'Next.js + Tailwind CSS',
  generationMode: 'exact',
  includeLocalStorage: true,
  customFocus: '',
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function usePromptStudio() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [history, setHistory] = useState<PromptHistoryItem[]>([]);
  const [prefs, setPrefs] = useState<StudioPrefs>(DEFAULT_PREFS);

  useEffect(() => {
    setHistory(readJson<PromptHistoryItem[]>(STORAGE_KEYS.history, []));
    setPrefs(readJson<StudioPrefs>(STORAGE_KEYS.prefs, DEFAULT_PREFS));
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      writeJson(STORAGE_KEYS.history, history);
    }
  }, [history, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      writeJson(STORAGE_KEYS.prefs, prefs);
    }
  }, [prefs, isHydrated]);

  const updatePrefs = useCallback((updates: Partial<StudioPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...updates }));
  }, []);

  const saveGeneration = useCallback(
    async (params: {
      fileName: string;
      dataUrl: string;
      techStack: TechStack;
      generationMode: GenerationMode;
      includeLocalStorage: boolean;
      customFocus: string;
      result: AnalysisResult;
    }) => {
      const thumbnailDataUrl = await createHistoryThumbnail(params.dataUrl, 320);
      const entry: PromptHistoryItem = {
        id: `hist-${Date.now()}`,
        createdAt: new Date().toISOString(),
        fileName: params.fileName,
        thumbnailDataUrl,
        techStack: params.techStack,
        generationMode: params.generationMode,
        includeLocalStorage: params.includeLocalStorage,
        customFocus: params.customFocus,
        result: params.result,
      };
      setHistory((prev) => [entry, ...prev].slice(0, 20));
      return entry;
    },
    []
  );

  const deleteHistoryItem = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    isHydrated,
    history,
    selectedStack: prefs.selectedStack,
    generationMode: prefs.generationMode,
    includeLocalStorage: prefs.includeLocalStorage,
    customFocus: prefs.customFocus,
    updatePrefs,
    saveGeneration,
    deleteHistoryItem,
    clearHistory,
  };
}

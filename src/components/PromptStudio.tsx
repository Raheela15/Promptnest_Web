import {
  Sparkles,
  Loader2,
  Copy,
  Check,
  Download,
  Palette,
  Ban,
  Sliders,
  FileText,
  Camera,
  Layers,
  Sun,
  Maximize2,
  Compass,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useState } from 'react';
import { PromptMode, PromptResult } from '../types/generator';

interface PromptStudioProps {
  promptMode: PromptMode;
  onModeChange: (mode: PromptMode) => void;
  onGenerate: () => void;
  hasImage: boolean;
  isAnalyzing: boolean;
  result: PromptResult | null;
  editablePrompt: string;
  onPromptChange: (text: string) => void;
  fileName: string;
}

const MODES: { id: PromptMode; label: string; desc: string }[] = [
  {
    id: 'Detailed Photorealistic',
    label: 'Detailed Photorealistic',
    desc: 'Deep descriptive natural language for maximum fidelity',
  },
  {
    id: 'Midjourney v6',
    label: 'Midjourney v6',
    desc: 'Structured description with --ar & --v 6.0 parameters',
  },
  {
    id: 'Concise Direct',
    label: 'Concise Direct',
    desc: 'Short, high-impact literal spatial prompt',
  },
];

export function PromptStudio({
  promptMode,
  onModeChange,
  onGenerate,
  hasImage,
  isAnalyzing,
  result,
  editablePrompt,
  onPromptChange,
  fileName,
}: PromptStudioProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(true);

  const wordCount = editablePrompt.trim() ? editablePrompt.trim().split(/\s+/).length : 0;
  const charCount = editablePrompt.length;

  const handleCopyPrompt = async () => {
    if (!editablePrompt.trim()) return;
    try {
      await navigator.clipboard.writeText(editablePrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyNegative = async () => {
    if (!result?.negativePrompt) return;
    try {
      await navigator.clipboard.writeText(result.negativePrompt);
      setCopiedNegative(true);
      setTimeout(() => setCopiedNegative(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyAll = async () => {
    if (!result || !editablePrompt.trim()) return;
    const formatted = `### REFERENCE IMAGE ANALYSIS
1. Composition & Layout: ${result.analysis.compositionAndLayout}
2. Subject Appearance & Pose: ${result.analysis.subjectAppearanceAndPose}
3. Object Detection & Placement: ${result.analysis.objectsAndPlacement}
4. Color Analysis & Gradients: ${result.analysis.colorAndGradients}
5. Background & Environment: ${result.analysis.backgroundAndEnvironment}
6. Lighting & Effects: ${result.analysis.lightingAndEffects}
7. Camera & Perspective: ${result.analysis.cameraAndPerspective}

### MAIN IMAGE GENERATION PROMPT
${editablePrompt}

### NEGATIVE PROMPT
${result.negativePrompt}

### IMAGE SETTINGS
- Aspect Ratio: ${result.imageSettings.aspectRatio}
- Orientation: ${result.imageSettings.orientation}
- Composition: ${result.imageSettings.composition}
- Camera Perspective: ${result.imageSettings.cameraPerspective}
- Visual Style: ${result.imageSettings.visualStyle}
- Similarity Priority: ${result.imageSettings.similarityPriority}`;

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // ignore
    }
  };

  const handleDownloadTxt = () => {
    if (!editablePrompt.trim()) return;
    const element = document.createElement('a');
    const content = result
      ? `=== HIGH-FIDELITY IMAGE REPLICATION BLUEPRINT ===\n\n` +
        `[MAIN PROMPT]\n${editablePrompt}\n\n` +
        `[NEGATIVE PROMPT]\n${result.negativePrompt}\n\n` +
        `[IMAGE SETTINGS]\n` +
        `Aspect Ratio: ${result.imageSettings.aspectRatio}\n` +
        `Orientation: ${result.imageSettings.orientation}\n` +
        `Composition: ${result.imageSettings.composition}\n` +
        `Camera Perspective: ${result.imageSettings.cameraPerspective}\n` +
        `Visual Style: ${result.imageSettings.visualStyle}\n` +
        `Similarity Priority: ${result.imageSettings.similarityPriority}\n\n` +
        `[VISUAL ANALYSIS]\n` +
        `- Composition: ${result.analysis.compositionAndLayout}\n` +
        `- Subject: ${result.analysis.subjectAppearanceAndPose}\n` +
        `- Objects: ${result.analysis.objectsAndPlacement}\n` +
        `- Colors: ${result.analysis.colorAndGradients}\n` +
        `- Background: ${result.analysis.backgroundAndEnvironment}\n` +
        `- Lighting: ${result.analysis.lightingAndEffects}\n` +
        `- Camera: ${result.analysis.cameraAndPerspective}`
      : editablePrompt;

    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `replication-prompt-${fileName.replace(/\.[^/.]+$/, '')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="card-slate rounded-2xl p-6 flex flex-col space-y-6 shadow-sm text-[#0F172A]">
      {/* 1. Prompt Mode Selector */}
      <div>
        <h3 className="font-display font-medium text-xs uppercase tracking-wider text-[#475569] mb-3 flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Replication Precision Mode</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {MODES.map((mode) => {
            const active = promptMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onModeChange(mode.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  active
                    ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1E40AF] shadow-xs ring-1 ring-[#2563EB]/30'
                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1]'
                }`}
              >
                <span className="font-display font-medium text-xs text-[#0F172A] mb-0.5">
                  {mode.label}
                </span>
                <span className="text-[10px] text-[#475569] font-normal leading-relaxed">
                  {mode.desc}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Analyze & Generate CTA */}
      <button
        type="button"
        disabled={!hasImage || isAnalyzing}
        onClick={onGenerate}
        className="w-full py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-sm shadow-xs transition-all flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin text-white" />
            <span>Analyzing Image Blueprint (High-Fidelity Replication)...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4 text-white" />
            <span>Analyze Reference &amp; Generate Blueprint</span>
          </>
        )}
      </button>

      {/* 3. Output Section */}
      <div className="space-y-5 pt-4 border-t border-[#E2E8F0]">
        {/* Main Prompt Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#2563EB]" />
            <h3 className="font-display font-medium text-sm text-[#0F172A]">
              Main Image Generation Prompt
            </h3>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
              Similarity Priority: Max
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!editablePrompt.trim() || isAnalyzing}
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-xs font-medium border border-[#BFDBFE] transition-colors disabled:opacity-40 cursor-pointer"
            >
              {copiedPrompt ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={!editablePrompt.trim() || isAnalyzing}
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] text-xs font-medium border border-[#CBD5E1] transition-colors disabled:opacity-40 cursor-pointer"
              title="Download formatted blueprint as .txt"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.txt</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={handleCopyAll}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] text-xs font-medium border border-[#CBD5E1] transition-colors cursor-pointer"
                title="Copy entire blueprint including analysis and settings"
              >
                {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedAll ? 'All Copied' : 'Copy All'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Editable Master Prompt Textarea */}
        <div>
          <textarea
            rows={6}
            value={editablePrompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="Upload an image and click 'Analyze Reference & Generate Blueprint' to generate an exact high-fidelity reproduction prompt..."
            className="w-full p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-xs sm:text-[13px] font-mono text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#2563EB] leading-relaxed resize-y"
          />
          <div className="flex justify-between items-center text-[11px] text-[#64748B] px-1 mt-1 font-mono">
            <span>Spatial Terminology &amp; Precise Composition</span>
            <span>
              {wordCount} words · {charCount} characters
            </span>
          </div>
        </div>

        {/* Negative Prompt */}
        {result?.negativePrompt && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-rose-700 uppercase tracking-wider flex items-center gap-1">
                <Ban className="w-3.5 h-3.5" />
                <span>Negative Prompt (Anti-Drift Exclusions)</span>
              </span>
              <button
                type="button"
                onClick={handleCopyNegative}
                className="text-xs text-rose-600 hover:text-rose-700 font-medium cursor-pointer"
              >
                {copiedNegative ? 'Copied Negative!' : 'Copy Negative'}
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 text-xs font-mono text-rose-900 select-all leading-relaxed">
              {result.negativePrompt}
            </div>
          </div>
        )}

        {/* Image Settings */}
        {result?.imageSettings && (
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#475569]">
              <Maximize2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Reference Image Settings &amp; Parameters</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] block uppercase tracking-wider">Aspect Ratio</span>
                <span className="font-semibold text-[#0F172A] font-mono">{result.imageSettings.aspectRatio}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] block uppercase tracking-wider">Orientation</span>
                <span className="font-semibold text-[#0F172A]">{result.imageSettings.orientation}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] block uppercase tracking-wider">Composition</span>
                <span className="font-semibold text-[#0F172A] truncate block" title={result.imageSettings.composition}>
                  {result.imageSettings.composition}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] block uppercase tracking-wider">Perspective</span>
                <span className="font-semibold text-[#0F172A] truncate block" title={result.imageSettings.cameraPerspective}>
                  {result.imageSettings.cameraPerspective}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-[#E2E8F0]">
                <span className="text-[10px] text-[#64748B] block uppercase tracking-wider">Visual Style</span>
                <span className="font-semibold text-[#0F172A] truncate block" title={result.imageSettings.visualStyle}>
                  {result.imageSettings.visualStyle}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
                <span className="text-[10px] text-emerald-700 block uppercase tracking-wider">Similarity Priority</span>
                <span className="font-semibold text-emerald-800">Maximum</span>
              </div>
            </div>
          </div>
        )}

        {/* 7-Dimension Reference Image Analysis Breakdown */}
        {result?.analysis && (
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setShowAnalysis(!showAnalysis)}
              className="w-full px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between text-xs font-medium text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#2563EB]" />
                <span className="uppercase tracking-wider font-semibold">
                  Complete Reference Visual Analysis (7 Dimensions)
                </span>
              </div>
              {showAnalysis ? (
                <ChevronUp className="w-4 h-4 text-[#64748B]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#64748B]" />
              )}
            </button>

            {showAnalysis && (
              <div className="p-4 space-y-3 divide-y divide-[#E2E8F0] text-xs">
                <div className="pt-2 first:pt-0">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Compass className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>A. Composition &amp; Layout:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.compositionAndLayout}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>B. Subject Appearance &amp; Pose:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.subjectAppearanceAndPose}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>C. Object Detection &amp; Placement:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.objectsAndPlacement}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Palette className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>D. Color Analysis &amp; Gradients:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.colorAndGradients}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>E. Background &amp; Environment:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.backgroundAndEnvironment}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Sun className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>F. Lighting &amp; Effects:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.lightingAndEffects}
                  </p>
                </div>

                <div className="pt-3">
                  <span className="font-semibold text-[#0F172A] flex items-center gap-1.5 mb-1">
                    <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>G. Camera &amp; Perspective:</span>
                  </span>
                  <p className="text-[#475569] leading-relaxed pl-5 font-normal">
                    {result.analysis.cameraAndPerspective}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Extracted Color Swatches */}
        {result?.colorPalette && result.colorPalette.length > 0 && (
          <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#475569] flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Dominant Reference Color Palette (Click to Copy Hex)</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {result.colorPalette.map((swatch, idx) => (
                <button
                  key={`${swatch.hex}-${idx}`}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] text-left transition-colors cursor-pointer"
                >
                  <span
                    className="w-7 h-7 rounded-lg border border-black/10 shrink-0 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-mono font-medium text-[#0F172A]">
                        {swatch.hex}
                      </span>
                      <span className="text-[10px] text-[#2563EB] font-medium">
                        {copiedHex === swatch.hex ? 'Copied' : swatch.role}
                      </span>
                    </div>
                    <p className="text-[10px] text-[#475569] truncate font-normal">
                      {swatch.usage}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

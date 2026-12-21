import { Wand2, History, Sparkles } from 'lucide-react';

interface NavbarProps {
  historyCount: number;
  onToggleHistory: () => void;
  onLoadSample: () => void;
  isAnalyzing: boolean;
}

export function Navbar({ historyCount, onToggleHistory, onLoadSample, isAnalyzing }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF] border-b border-[#E2E8F0] shadow-xs text-[#0F172A] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-sm text-white">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <span className="font-display font-medium text-lg tracking-tight text-[#0F172A]">
              PromptNest
            </span>
            <p className="text-[11px] text-[#475569] font-normal">
              Precision AI Image-to-Prompt Generator
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLoadSample}
            disabled={isAnalyzing}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-xs font-medium border border-[#BFDBFE] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Load Sample Reference</span>
          </button>

          <button
            onClick={onToggleHistory}
            className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] text-xs font-medium shadow-xs transition-all cursor-pointer"
          >
            <History className="w-4 h-4 text-[#2563EB]" />
            <span>History</span>
            {historyCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white text-[10px] font-medium flex items-center justify-center shadow-xs">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

import { X, History, Trash2, Clock } from 'lucide-react';
import { HistoryItem } from '../types/generator';

interface HistoryDrawerProps {
  isOpen: boolean;
  history: HistoryItem[];
  onClose: () => void;
  onSelectHistory: (item: HistoryItem) => void;
  onDeleteHistory: (id: string) => void;
  onClearHistory: () => void;
}

export function HistoryDrawer({
  isOpen,
  history,
  onClose,
  onSelectHistory,
  onDeleteHistory,
  onClearHistory,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-xs animate-fade-in text-[#0F172A]">
      <div className="w-full max-w-md bg-white border-l border-[#E2E8F0] h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB]">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-medium text-base text-[#0F172A]">Prompt History</h2>
              <p className="text-xs text-[#475569] font-normal">{history.length} saved item(s)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#E2E8F0] hover:bg-[#CBD5E1] text-[#0F172A] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clear All Action */}
        {history.length > 0 && (
          <div className="px-6 py-3 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F1F5F9]">
            <span className="text-xs text-[#475569] font-normal">Stored in browser localStorage</span>
            <button
              onClick={onClearHistory}
              className="text-xs text-rose-600 hover:text-rose-700 transition-colors cursor-pointer font-medium"
            >
              Clear All History
            </button>
          </div>
        )}

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {history.length === 0 ? (
            <div className="text-center py-24 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center text-[#2563EB]">
                <History className="w-8 h-8" />
              </div>
              <p className="font-display font-medium text-[#0F172A]">No prompt history yet</p>
              <p className="text-xs text-[#475569] max-w-xs mx-auto font-normal">
                Generated AI image prompts will automatically appear here for quick access.
              </p>
            </div>
          ) : (
            history.map(item => (
              <div
                key={item.id}
                onClick={() => onSelectHistory(item)}
                className="group p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] transition-all cursor-pointer flex gap-4 items-start shadow-xs"
              >
                <img
                  src={item.thumbnailDataUrl}
                  alt={item.fileName}
                  className="w-16 h-16 rounded-xl object-cover border border-[#CBD5E1] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-medium text-[#2563EB] truncate">
                      {item.promptMode}
                    </span>
                    <span className="text-[10px] text-[#475569] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-xs text-[#0F172A] line-clamp-2 font-mono leading-relaxed">
                    {item.result.masterPrompt}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteHistory(item.id);
                  }}
                  className="text-[#475569] hover:text-rose-600 p-1.5 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                  title="Delete item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

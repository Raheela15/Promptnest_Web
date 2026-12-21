import { useGenerator } from './hooks/useGenerator';
import { Navbar } from './components/Navbar';
import { ImageStage } from './components/ImageStage';
import { PromptStudio } from './components/PromptStudio';
import { HistoryDrawer } from './components/HistoryDrawer';

export default function App() {
  const {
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
  } = useGenerator();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white relative overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar
        historyCount={history.length}
        onToggleHistory={() => setIsHistoryOpen(true)}
        onLoadSample={loadSampleImage}
        isAnalyzing={isAnalyzing}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 relative z-10">
        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-900">
            <p className="font-medium mb-0.5">Error</p>
            <p className="text-xs text-rose-700">{errorMessage}</p>
          </div>
        )}

        {/* Responsive Split-Screen Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Image Stage */}
          <div className="lg:col-span-5 h-full">
            <ImageStage
              imageState={imageState}
              onImageSelected={handleImageSelected}
              onLoadSample={loadSampleImage}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Right Panel: Prompt Studio */}
          <div className="lg:col-span-7 h-full">
            <PromptStudio
              promptMode={promptMode}
              onModeChange={setPromptMode}
              onGenerate={generatePrompt}
              hasImage={Boolean(imageState)}
              isAnalyzing={isAnalyzing}
              result={result}
              editablePrompt={editableMasterPrompt}
              onPromptChange={setEditableMasterPrompt}
              fileName={imageState?.fileName || 'reference-image'}
            />
          </div>
        </div>
      </main>

      {/* History Drawer */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        history={history}
        onClose={() => setIsHistoryOpen(false)}
        onSelectHistory={loadHistoryItem}
        onDeleteHistory={deleteHistoryItem}
        onClearHistory={clearHistory}
      />
    </div>
  );
}

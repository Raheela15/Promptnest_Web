import { Upload, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import { useState, useRef } from 'react';

interface ImageStageProps {
  imageState: { fileName: string; dataUrl: string; mimeType: string } | null;
  onImageSelected: (file: File) => void;
  onLoadSample: () => void;
  isAnalyzing: boolean;
}

export function ImageStage({
  imageState,
  onImageSelected,
  onLoadSample,
  isAnalyzing,
}: ImageStageProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
        onImageSelected(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelected(e.target.files[0]);
    }
  };

  return (
    <div className="card-slate rounded-2xl p-6 flex flex-col h-full shadow-sm text-[#0F172A]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-medium text-base text-[#0F172A] flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-[#2563EB]" />
          <span>Reference Image Stage</span>
        </h2>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={isAnalyzing}
          className="sm:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] text-[#2563EB] text-xs font-medium border border-[#BFDBFE]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Sample</span>
        </button>
      </div>

      {imageState ? (
        <div className="flex-1 flex flex-col space-y-3">
          {/* Uncropped Image Preview Stage */}
          <div className="relative flex-1 min-h-[380px] max-h-[500px] rounded-xl overflow-hidden checkerboard-bg border border-[#E2E8F0] flex items-center justify-center p-4">
            <img
              src={imageState.dataUrl}
              alt={imageState.fileName}
              className="object-contain w-full h-full max-h-[460px] drop-shadow-md select-none"
            />
          </div>

          <div className="flex items-center justify-between px-2 text-xs text-[#475569]">
            <span className="truncate max-w-[200px] font-medium" title={imageState.fileName}>
              {imageState.fileName}
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isAnalyzing}
              className="text-[#2563EB] hover:underline font-medium cursor-pointer"
            >
              Replace Image
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`flex-1 min-h-[380px] rounded-xl border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center p-8 text-center ${
            isDragging
              ? 'border-[#2563EB] bg-[#EFF6FF]'
              : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#94A3B8] hover:bg-[#F1F5F9]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/jpg, image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[#2563EB] mb-4 shadow-xs">
            <Upload className="w-6 h-6" />
          </div>
          <p className="font-display font-medium text-sm text-[#0F172A] mb-1">
            Drag & drop your image here
          </p>
          <p className="text-xs text-[#475569] mb-5 font-normal">
            Supports PNG, JPG, and WEBP files with zero cropping
          </p>
          <span className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium shadow-xs transition-colors">
            Browse Files
          </span>
        </div>
      )}
    </div>
  );
}

import { ArrowRight, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onViewSignature: () => void;
}

export function Hero({ onExplore, onViewSignature }: HeroProps) {
  return (
    <section className="relative w-screen h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Exact Reference Image Rendered Full-Screen (100vw x 100vh) with zero heavy dark overlays or filters */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src="/images/hero-tree.jpg"
          alt="Sunset Solitude at Horizon - Masterpiece"
          className="w-full h-full object-cover object-center scale-100 transform select-none pointer-events-none"
        />
        {/* Subtle bottom vignette only for text readability, preserving the rich magenta/purple twilight sky and ocean */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-custom border border-white/25 text-rose-200 text-xs font-medium tracking-wider uppercase mb-6 shadow-xl">
          <Sparkles className="w-3.5 h-3.5 text-rose-300" />
          <span>Limited Edition Fine Art Catalog • Series 01</span>
        </div>

        {/* Main Title */}
        <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white mb-6 text-balance drop-shadow-2xl">
          Where Horizon <br />
          <span className="bg-gradient-to-r from-rose-300 via-pink-300 to-purple-200 bg-clip-text text-transparent">
            Meets Soul
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-white font-normal mb-10 text-balance leading-relaxed drop-shadow">
          Museum-grade archival photography capturing ethereal twilight moments, majestic twilight skies, and timeless coastal silhouetted landscapes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-rose-700 via-pink-600 to-purple-800 hover:from-rose-600 hover:to-purple-700 text-white font-medium text-sm shadow-xl shadow-rose-950/60 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 cursor-pointer border border-white/20"
          >
            <span>Explore Fine Art Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onViewSignature}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-custom text-white font-medium text-sm border border-white/25 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Award className="w-4 h-4 text-rose-300" />
            <span>View Signature Masterpiece</span>
          </button>
        </div>
      </div>
    </section>
  );
}

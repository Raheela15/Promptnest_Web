import { Camera, Shield, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-black border-t border-white/10 text-slate-300 text-xs py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Col 1: Brand */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-900 to-rose-700 flex items-center justify-center border border-white/20">
              <Camera className="w-4 h-4 text-rose-200" />
            </div>
            <span className="font-display font-medium text-base text-white tracking-wider">AURA & HORIZON</span>
          </div>
          <p className="text-slate-300 text-xs leading-relaxed font-normal">
            Museum-grade cinematic fine art photography prints, curated for discerning collectors and interior architects worldwide.
          </p>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-display font-medium text-sm text-white uppercase tracking-wider">Atelier Gallery</h4>
          <ul className="space-y-2 font-normal">
            <li><a href="#gallery" className="hover:text-white transition-colors">Limited Editions</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Twilight Horizons</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Coastal & Ocean</a></li>
            <li><a href="#gallery" className="hover:text-white transition-colors">Forest & Mist</a></li>
          </ul>
        </div>

        {/* Col 3: Framing & Archival */}
        <div className="space-y-3">
          <h4 className="font-display font-medium text-sm text-white uppercase tracking-wider">Archival Quality</h4>
          <ul className="space-y-2 font-normal">
            <li><span className="text-slate-300">Hahnemühle Cotton Rag</span></li>
            <li><span className="text-slate-300">Museum Acrylic Face-Mount</span></li>
            <li><span className="text-slate-300">Certificate of Authenticity</span></li>
            <li><span className="text-slate-300">Global Wooden Crate Shipping</span></li>
          </ul>
        </div>

        {/* Col 4: Newsletter & Admin */}
        <div className="space-y-4">
          <h4 className="font-display font-medium text-sm text-white uppercase tracking-wider">Collector Dispatch</h4>
          <p className="text-slate-300 text-xs font-normal">Subscribe for private collection releases and early access invitations.</p>
          {subscribed ? (
            <p className="text-emerald-400 font-medium">Thank you for subscribing to private dispatches.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="bg-black/40 backdrop-blur-custom border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-rose-400 flex-1 font-normal"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-700 to-purple-800 text-white font-medium cursor-pointer border border-white/20"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}

          <div className="pt-2">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-xs text-purple-300 hover:text-white transition-colors cursor-pointer font-medium"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Management Dashboard</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-slate-400 font-normal">
        <p>&copy; {new Date().getFullYear()} Aura & Horizon Fine Art Atelier. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Museum-Grade Pigment Prints • Hand-Signed & Numbered</p>
      </div>
    </footer>
  );
}

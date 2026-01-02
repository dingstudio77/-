
import React from 'react';

interface FooterProps {
  onNavigate?: (view: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-primary py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-12">
          <div className="text-white text-center md:text-left">
            <button onClick={() => onNavigate?.('home')} className="text-2xl font-black tracking-tighter mb-2 hover:text-accent transition-colors">로고마녀<span className="text-accent">.</span></button>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gray-500 font-bold">Logo Witch Creative Design Studio</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10 text-[11px] tracking-widest uppercase font-black text-gray-400">
            <button onClick={() => onNavigate?.('home')} className="hover:text-accent transition-colors">Home</button>
            <button onClick={() => onNavigate?.('portfolio')} className="hover:text-accent transition-colors">Portfolio</button>
            <button onClick={() => onNavigate?.('services')} className="hover:text-accent transition-colors">Services</button>
            <button onClick={() => onNavigate?.('about')} className="hover:text-accent transition-colors">About</button>
            <button onClick={() => onNavigate?.('contact')} className="hover:text-accent transition-colors">Contact</button>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] tracking-widest uppercase text-gray-600 font-bold">© 2024 LOGOMANYEO. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => onNavigate?.('admin')}
              className="text-[10px] text-gray-400 hover:text-accent transition-colors uppercase tracking-[0.2em] font-black flex items-center gap-2 group"
            >
              <span className="w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
              Admin Control Center
            </button>
            <span className="text-gray-800 text-[10px]">|</span>
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-[10px] text-gray-600 hover:text-accent uppercase tracking-widest font-bold">Billing Docs</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


import React from 'react';

interface HeroProps {
  onPortfolioClick?: () => void;
  onContactClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPortfolioClick, onContactClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden pt-20">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
      </div>
      
      {/* Decorative magical glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <span className="text-accentLight text-sm tracking-[0.4em] font-bold uppercase mb-6 block animate-fade-in">Logo Witch : Premium Identity Design</span>
        <h1 className="text-5xl md:text-8xl gothic-title leading-tight mb-8">
          브랜드의 가치를 <br /> 
          증명하는 디자인, <span className="text-accent">로고마녀</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          단순한 로고를 넘어 비즈니스의 본질을 꿰뚫는 마법 같은 감각. <br />
          우리는 당신의 브랜드가 가진 진정성을 가장 완벽한 시각적 언어로 완성합니다.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button 
            onClick={onPortfolioClick}
            className="group relative px-10 py-5 bg-accent text-white font-bold tracking-widest uppercase overflow-hidden transition-all hover:bg-accentLight rounded-full shadow-lg shadow-accent/20"
          >
            <span className="relative z-10">포트폴리오 보기</span>
          </button>
          <button 
            onClick={onContactClick}
            className="px-10 py-5 border border-white/20 text-white font-bold tracking-widest uppercase hover:bg-white hover:text-primary transition-all rounded-full"
          >
            의뢰 문의하기
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;

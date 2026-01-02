
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: any) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Portfolio', value: 'portfolio' },
    { label: 'Services', value: 'services' },
    { label: 'About', value: 'about' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || currentView !== 'home' ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => onNavigate('home')} 
          className="text-2xl font-black tracking-tighter transition-colors flex items-center gap-1 group"
        >
          <span className={`${isScrolled || currentView !== 'home' ? 'text-primary' : 'text-white'} group-hover:text-accent transition-colors`}>로고마녀</span>
          <span className="text-accent text-3xl leading-none">.</span>
        </button>
        
        <nav className="hidden md:flex items-center space-x-10 text-[13px] font-bold tracking-widest uppercase">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => onNavigate(item.value)}
              className={`transition-colors hover:text-accent ${
                (isScrolled || currentView !== 'home') ? (currentView === item.value ? 'text-accent' : 'text-primary') : 'text-white/80'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="flex items-center gap-4 border-l border-gray-200/20 pl-10 ml-2">
            <button 
              onClick={() => onNavigate('contact')}
              className={`px-6 py-2 rounded-full transition-all font-black text-xs ${
                (isScrolled || currentView !== 'home') 
                  ? 'bg-primary text-white hover:bg-accent' 
                  : 'bg-white text-primary hover:bg-accent hover:text-white'
              }`}
            >
              Contact
            </button>
            
            <button 
              onClick={() => onNavigate('admin')}
              title="관리자 페이지"
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-all hover:bg-accent/10 ${
                (isScrolled || currentView !== 'home') ? 'text-gray-400' : 'text-white/40'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => onNavigate('admin')}
            className={isScrolled || currentView !== 'home' ? 'text-gray-400' : 'text-white/40'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </button>
          <button className={isScrolled || currentView !== 'home' ? 'text-primary' : 'text-white'}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

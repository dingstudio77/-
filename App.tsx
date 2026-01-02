
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from './components/Admin';
import { PORTFOLIO_DATA as initialData } from './constants';
import { PortfolioItem } from './types';

type ViewType = 'home' | 'portfolio' | 'services' | 'about' | 'contact' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  // 초기 데이터 로드 (localStorage 우선)
  useEffect(() => {
    const saved = localStorage.getItem('logomanyeo_portfolio');
    if (saved) {
      setPortfolio(JSON.parse(saved));
    } else {
      setPortfolio(initialData);
      localStorage.setItem('logomanyeo_portfolio', JSON.stringify(initialData));
    }
  }, []);

  // 뷰 변경 시 상단으로 스크롤 및 관리자 모드 시 바디 스크롤 제어
  useEffect(() => {
    window.scrollTo(0, 0);
    if (currentView === 'admin') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [currentView]);

  const updatePortfolio = (newData: PortfolioItem[]) => {
    setPortfolio(newData);
    localStorage.setItem('logomanyeo_portfolio', JSON.stringify(newData));
  };

  const navigate = (view: ViewType) => {
    setCurrentView(view);
  };

  if (currentView === 'admin') {
    return <Admin portfolio={portfolio} setPortfolio={updatePortfolio} onClose={() => navigate('home')} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'portfolio':
        return <div className="pt-20"><Portfolio data={portfolio} isFullPage /></div>;
      case 'services':
        return <div className="pt-20"><Services isFullPage /><Process /></div>;
      case 'about':
        return <div className="pt-20"><About isFullPage /><Stats /></div>;
      case 'contact':
        return <div className="pt-20"><Contact isFullPage /></div>;
      default:
        return (
          <>
            <Hero onPortfolioClick={() => navigate('portfolio')} onContactClick={() => navigate('contact')} />
            <Stats />
            <Portfolio data={portfolio} />
            <Services />
            <Process />
            <About />
            <Contact />
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-white font-sans selection:bg-accent/30">
      <Header currentView={currentView} onNavigate={navigate} />
      <main className="animate-fade-in">
        {renderContent()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;


import React, { useState } from 'react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  data: PortfolioItem[];
  isFullPage?: boolean;
}

const Portfolio: React.FC<PortfolioProps> = ({ data, isFullPage = false }) => {
  const [filter, setFilter] = useState<'All' | 'Minimal' | 'Classic' | 'Symbol' | 'Typography'>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = filter === 'All' 
    ? data 
    : data.filter(item => item.style === filter);

  return (
    <section id="portfolio" className={`py-32 bg-white ${isFullPage ? 'min-h-screen' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-accent text-sm tracking-widest uppercase font-bold mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-6xl gothic-title text-primary">
              {isFullPage ? '브랜드의 탄생, 그 마법의 기록' : '작업물 갤러리'}
            </h2>
            {isFullPage && <p className="mt-4 text-gray-400 font-medium">로고마녀가 연성해온 다양한 브랜드 아이덴티티를 확인해보세요.</p>}
          </div>
          
          <div className="flex flex-wrap gap-4 text-xs tracking-widest uppercase font-black">
            {(['All', 'Minimal', 'Classic', 'Symbol', 'Typography'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 border-b-2 transition-all ${filter === cat ? 'border-accent text-accent' : 'border-transparent text-gray-400 hover:text-primary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary mb-6 border border-gray-100 rounded-2xl">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/40 transition-all"></div>
                <div className="absolute bottom-8 left-8 text-white opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                  <p className="text-xs font-bold uppercase tracking-widest mb-1 text-accent">{item.style}</p>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 md:p-12">
          <div 
            className="absolute inset-0 bg-primary/95 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          ></div>
          <div className="relative z-10 bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl rounded-3xl overflow-hidden animate-fade-in">
            <button 
              className="absolute top-6 right-6 text-2xl z-20 bg-white/80 w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-accent hover:text-white transition-all"
              onClick={() => setSelectedItem(null)}
            >✕</button>
            
            <div className="bg-secondary p-8 flex items-center justify-center min-h-[400px]">
              <img src={selectedItem.imageUrl} alt={selectedItem.title} className="w-full h-auto shadow-xl rounded-lg" />
            </div>
            
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <span className="text-accent text-xs tracking-widest uppercase font-bold mb-4">{selectedItem.category} | {selectedItem.style}</span>
              <h3 className="text-4xl font-black mb-8">{selectedItem.title}</h3>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-gray-400 border-b border-gray-100 pb-2">Design Concept</h4>
                  <p className="text-gray-700 leading-relaxed font-medium">{selectedItem.concept}</p>
                </div>
                
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-2 text-gray-400 border-b border-gray-100 pb-2">Business Description</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{selectedItem.description}</p>
                </div>

                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-3 text-gray-400 border-b border-gray-100 pb-2">Brand Palette</h4>
                  <div className="flex gap-3">
                    {selectedItem.colors.map(c => (
                      <div key={c} className="w-10 h-10 rounded-full border border-gray-200 shadow-inner" style={{ backgroundColor: c }}></div>
                    ))}
                  </div>
                </div>
              </div>
              
              <button 
                className="mt-12 bg-primary text-white py-4 tracking-widest uppercase font-black hover:bg-accent transition-all rounded-full"
                onClick={() => setSelectedItem(null)}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;

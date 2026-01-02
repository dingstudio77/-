
import React, { useState } from 'react';
import { PortfolioItem } from '../types';

interface AdminProps {
  portfolio: PortfolioItem[];
  setPortfolio: (data: PortfolioItem[]) => void;
  onClose: () => void;
}

const Admin: React.FC<AdminProps> = ({ portfolio, setPortfolio, onClose }) => {
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [newColor, setNewColor] = useState('#8B5CF6');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '1111') {
      setIsLoggedIn(true);
    } else {
      alert('비밀번호가 일치하지 않습니다.');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    let updated;
    const exists = portfolio.find(i => i.id === editingItem.id);
    if (exists) {
      updated = portfolio.map(i => i.id === editingItem.id ? editingItem : i);
    } else {
      updated = [editingItem, ...portfolio];
    }
    setPortfolio(updated);
    setEditingItem(null);
    alert('포트폴리오가 성공적으로 업데이트되었습니다.');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('정말로 이 프로젝트를 삭제하시겠습니까?')) {
      setPortfolio(portfolio.filter(i => i.id !== id));
    }
  };

  const addColor = () => {
    if (editingItem && !editingItem.colors.includes(newColor)) {
      setEditingItem({
        ...editingItem,
        colors: [...editingItem.colors, newColor]
      });
    }
  };

  const removeColor = (color: string) => {
    if (editingItem) {
      setEditingItem({
        ...editingItem,
        colors: editingItem.colors.filter(c => c !== color)
      });
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] z-[100] flex items-center justify-center p-6">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>
        <form onSubmit={handleLogin} className="relative z-10 bg-[#141414] p-10 max-w-sm w-full rounded-3xl shadow-2xl border border-white/5 text-center">
          <div className="text-5xl mb-6">🔮</div>
          <h2 className="text-xl font-black mb-2 text-white tracking-tight">로고마녀 관리자 센터</h2>
          <p className="text-gray-500 text-sm mb-8">마법의 주문을 입력하세요.</p>
          <input 
            type="password" 
            placeholder="Passcode" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#1e1e1e] border border-white/5 p-4 mb-4 rounded-xl outline-none focus:border-accent transition-all text-center text-white tracking-[0.5em] font-bold"
            autoFocus
          />
          <button className="w-full bg-accent text-white py-4 font-black rounded-xl hover:bg-accentLight transition-all shadow-xl shadow-accent/20 active:scale-95">입장하기</button>
          <button type="button" onClick={onClose} className="w-full mt-6 text-gray-600 text-[10px] font-black uppercase tracking-[0.2em]">사이트로 돌아가기</button>
        </form>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[#0c0c0c] z-[100] overflow-y-auto text-gray-300">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 bg-[#141414] p-8 rounded-[2rem] border border-white/5">
          <div>
            <h1 className="text-2xl font-black tracking-tighter text-white flex items-center gap-3">
              <span className="text-accent">Logo Witch</span> Portfolio Studio
            </h1>
            <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">Content Management System v2.0</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsLoggedIn(false)} 
              className="px-6 py-3 rounded-xl font-bold text-xs text-gray-500 hover:text-white transition-all uppercase tracking-widest"
            >
              Logout
            </button>
            <button 
              onClick={onClose} 
              className="bg-white text-black px-8 py-3 rounded-xl font-black text-xs hover:bg-accent hover:text-white transition-all shadow-lg uppercase tracking-widest"
            >
              Exit to Site
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Portfolio List */}
          <div className="lg:col-span-4 bg-[#141414] p-8 rounded-[2.5rem] border border-white/5 h-fit">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-sm font-black text-white uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                Archive
              </h2>
              <button 
                onClick={() => setEditingItem({
                  id: Date.now().toString(),
                  title: '',
                  category: '',
                  style: 'Minimal',
                  description: '',
                  concept: '',
                  colors: ['#8B5CF6'],
                  imageUrl: ''
                })}
                className="bg-accent/10 text-accent px-5 py-2 rounded-full text-[10px] font-black hover:bg-accent hover:text-white transition-all"
              >
                + NEW MAGIC
              </button>
            </div>
            
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              {portfolio.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => setEditingItem(item)}
                  className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-all group ${editingItem?.id === item.id ? 'border-accent bg-accent/5' : 'border-white/5 hover:border-white/20 hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#1e1e1e] overflow-hidden flex-shrink-0 border border-white/5">
                      {item.imageUrl && <img src={item.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />}
                    </div>
                    <div>
                      <p className={`font-black text-sm leading-tight ${editingItem?.id === item.id ? 'text-accent' : 'text-gray-200'}`}>{item.title || 'Untitled'}</p>
                      <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest mt-1">{item.category || 'N/A'}</p>
                    </div>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="text-gray-700 hover:text-red-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-8">
            {editingItem ? (
              <div className="bg-[#141414] p-10 rounded-[2.5rem] border border-white/5 shadow-2xl animate-fade-in">
                <form onSubmit={handleSave} className="space-y-8">
                  <div className="flex items-center justify-between border-b border-white/5 pb-8">
                    <h2 className="text-xl font-black text-white">Project Enchantment</h2>
                    <span className="text-[10px] font-black text-gray-600 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">ID: {editingItem.id}</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Thumbnail Preview</label>
                        <div className="aspect-video rounded-2xl bg-[#1e1e1e] border border-white/5 overflow-hidden flex items-center justify-center text-gray-700">
                          {editingItem.imageUrl ? <img src={editingItem.imageUrl} className="w-full h-full object-cover" /> : <span className="text-xs uppercase font-bold tracking-widest">No Image Preview</span>}
                        </div>
                        <input 
                          placeholder="Image URL (https://...)" 
                          value={editingItem.imageUrl}
                          onChange={e => setEditingItem({...editingItem, imageUrl: e.target.value})}
                          className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs outline-none focus:border-accent transition-all text-white font-medium mt-2"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Color Palette</label>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {editingItem.colors.map(color => (
                            <div key={color} className="group relative">
                              <div className="w-8 h-8 rounded-full border border-white/10 shadow-lg" style={{ backgroundColor: color }}></div>
                              <button 
                                type="button"
                                onClick={() => removeColor(color)}
                                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >✕</button>
                            </div>
                          ))}
                          <div className="flex gap-2">
                            <input 
                              type="color" 
                              value={newColor} 
                              onChange={(e) => setNewColor(e.target.value)}
                              className="w-8 h-8 rounded-full bg-transparent border-none cursor-pointer p-0"
                            />
                            <button 
                              type="button"
                              onClick={addColor}
                              className="text-[10px] font-black bg-white/5 hover:bg-accent text-white px-3 rounded-lg transition-all"
                            >+</button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Title</label>
                          <input 
                            placeholder="Project Title" 
                            value={editingItem.title}
                            onChange={e => setEditingItem({...editingItem, title: e.target.value})}
                            className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs outline-none focus:border-accent transition-all text-white font-black"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Style</label>
                          <select 
                            value={editingItem.style}
                            onChange={e => setEditingItem({...editingItem, style: e.target.value as any})}
                            className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs outline-none focus:border-accent transition-all text-white font-bold cursor-pointer appearance-none"
                          >
                            <option value="Minimal">Minimal</option>
                            <option value="Classic">Classic</option>
                            <option value="Symbol">Symbol</option>
                            <option value="Typography">Typography</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Category</label>
                        <input 
                          placeholder="Industry (e.g., Cafe, Startup)" 
                          value={editingItem.category}
                          onChange={e => setEditingItem({...editingItem, category: e.target.value})}
                          className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs outline-none focus:border-accent transition-all text-white font-medium"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Description</label>
                        <textarea 
                          placeholder="The story behind the brand..." 
                          value={editingItem.description}
                          onChange={e => setEditingItem({...editingItem, description: e.target.value})}
                          className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs h-24 outline-none focus:border-accent transition-all text-white font-medium resize-none"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-gray-500 tracking-widest ml-1">Design Concept</label>
                        <textarea 
                          placeholder="How did you cast the magic?" 
                          value={editingItem.concept}
                          onChange={e => setEditingItem({...editingItem, concept: e.target.value})}
                          className="w-full bg-[#1e1e1e] border border-white/5 p-4 rounded-xl text-xs h-24 outline-none focus:border-accent transition-all text-white font-medium resize-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button type="submit" className="flex-1 bg-accent text-white py-5 font-black rounded-2xl hover:bg-accentLight transition-all shadow-xl shadow-accent/20 active:scale-95 uppercase tracking-[0.2em] text-xs">Commit Magic</button>
                    <button type="button" onClick={() => setEditingItem(null)} className="flex-1 bg-white/5 text-gray-400 py-5 font-black rounded-2xl hover:bg-white/10 transition-all active:scale-95 uppercase tracking-[0.2em] text-xs">Dismiss</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-[#141414] border-4 border-dashed border-white/5 p-24 rounded-[3rem] flex flex-col items-center justify-center text-center">
                <div className="text-6xl mb-8 grayscale opacity-20">🪄</div>
                <h3 className="text-lg font-black text-gray-700 uppercase tracking-widest">Select an artifact to edit<br/>or forge a new one.</h3>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e1e1e; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #8B5CF6; }
      `}</style>
    </div>
  );
};

export default Admin;


import React, { useState } from 'react';

interface ContactProps {
  isFullPage?: boolean;
}

const Contact: React.FC<ContactProps> = ({ isFullPage = false }) => {
  const [status, setStatus] = useState<null | 'success'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
  };

  return (
    <section id="contact" className={`py-32 bg-white ${isFullPage ? 'min-h-screen flex items-center' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <span className="text-accent text-sm tracking-widest uppercase font-black mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-6xl gothic-title text-primary mb-8 leading-tight">로고마녀에게 <br /> 주문하기</h2>
            <p className="text-gray-500 mb-10 leading-relaxed font-medium">
              프로젝트의 성격과 원하시는 방향을 알려주세요. <br />
              확인 후 24시간 이내에 상담 연락을 드립니다.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-secondary flex items-center justify-center text-primary text-xl font-bold rounded-full">✉</div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Email</p>
                  <p className="text-sm font-black">logowitch@studio.com</p>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-secondary flex items-center justify-center text-primary text-xl font-bold rounded-full">☏</div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-black">Contact</p>
                  <p className="text-sm font-black">010-1111-1111</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-secondary p-8 md:p-14 rounded-3xl border border-gray-100 shadow-sm">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-fade-in">
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-white text-4xl mb-8 shadow-xl">✓</div>
                <h3 className="text-3xl font-black mb-4 tracking-tighter text-primary">주문이 완료되었습니다!</h3>
                <p className="text-gray-500 font-medium">로고마녀가 곧 당신의 브랜드로 찾아갑니다.</p>
                <button 
                  onClick={() => setStatus(null)} 
                  className="mt-10 text-accent underline text-sm uppercase tracking-[0.2em] font-black hover:text-accentLight"
                >
                  Back to Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">성함 / 업체명</label>
                    <input required type="text" className="w-full bg-white border border-gray-200 p-4 text-sm font-medium focus:border-accent outline-none transition-all rounded-xl shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">연락처</label>
                    <input required type="tel" className="w-full bg-white border border-gray-200 p-4 text-sm font-medium focus:border-accent outline-none transition-all rounded-xl shadow-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">브랜드명</label>
                    <input required type="text" className="w-full bg-white border border-gray-200 p-4 text-sm font-medium focus:border-accent outline-none transition-all rounded-xl shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">업종</label>
                    <input required type="text" className="w-full bg-white border border-gray-200 p-4 text-sm font-medium focus:border-accent outline-none transition-all rounded-xl shadow-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">희망 패키지 선택</label>
                  <select className="w-full bg-white border border-gray-200 p-4 text-sm font-bold focus:border-accent outline-none transition-all rounded-xl shadow-sm appearance-none">
                    <option>BASIC (300,000₩~)</option>
                    <option>STANDARD (600,000₩~)</option>
                    <option>PREMIUM (1,200,000₩~)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-black">프로젝트 세부 내용</label>
                  <textarea required rows={5} placeholder="원하는 분위기, 컨셉, 참고할 로고 등을 자유롭게 적어주세요." className="w-full bg-white border border-gray-200 p-4 text-sm font-medium focus:border-accent outline-none transition-all resize-none rounded-xl shadow-sm"></textarea>
                </div>

                <button type="submit" className="w-full py-6 bg-primary text-white text-[13px] font-black tracking-[0.3em] uppercase hover:bg-accent transition-all shadow-xl rounded-full">
                  주문서 보내기 →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


import React from 'react';

interface AboutProps {
  isFullPage?: boolean;
}

const About: React.FC<AboutProps> = ({ isFullPage = false }) => {
  return (
    <section id="about" className={`py-32 bg-primary text-white ${isFullPage ? 'min-h-screen' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] bg-gray-900 overflow-hidden rounded-2xl shadow-2xl shadow-accent/10">
            <img 
              src="https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1000&auto=format&fit=crop" 
              alt="Logo Witch Profile" 
              className="w-full h-full object-cover grayscale opacity-60"
            />
            <div className="absolute bottom-10 left-10 border-l-4 border-accent pl-6">
              <p className="text-3xl font-black italic tracking-tighter">"보랏빛 마법 하나가 <br />브랜드의 운명을 바꿉니다."</p>
            </div>
          </div>

          <div>
            <span className="text-accentLight text-sm tracking-[0.3em] font-black uppercase mb-6 block">The Logo Witch</span>
            <h2 className="text-5xl font-black mb-10 tracking-tighter">
              {isFullPage ? '브랜딩의 주문을 거는 사람들' : '로고마녀 디자인 스튜디오'}
            </h2>
            
            <div className="space-y-8 text-gray-400 leading-relaxed font-light">
              <p className="text-lg text-gray-300">
                우리는 단순한 디자인이 아닌, 비즈니스의 성공을 위한 '시각적 마법'을 만듭니다. 
                로고마녀는 브랜드가 가진 무한한 가능성을 가장 강력한 한 줄의 선과 심볼로 구현해냅니다.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-4 text-accentLight">Core Competency</h4>
                  <ul className="space-y-2 text-sm font-medium">
                    <li>• 브랜드 아이덴티티(BI)</li>
                    <li>• 시그니처 로고 디자인</li>
                    <li>• 프리미엄 브랜드 가이드</li>
                    <li>• 상표권 최적화 그래픽</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-4 text-accentLight">Our Magic</h4>
                  <ul className="space-y-2 text-sm font-medium">
                    <li>• 업계 최고의 만족도</li>
                    <li>• 24시간 내 빠른 피드백</li>
                    <li>• 실무 중심의 활용 가이드</li>
                    <li>• 업종별 타겟팅 분석</li>
                  </ul>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <p className="text-sm italic text-accentLight font-bold">
                  "우리는 당신의 브랜드가 시장에서 가장 매혹적인 존재가 되도록 만듭니다."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

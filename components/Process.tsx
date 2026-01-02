
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { num: '01', title: '마법 같은 상담', desc: '의뢰인의 브랜드 철학과 시장 환경을 면밀히 분석하고 핵심 가치를 도출합니다.' },
    { num: '02', title: '컨셉 주문 제작', desc: '분석된 데이터를 기반으로 시각적 방향성과 독창적인 컨셉을 설정합니다.' },
    { num: '03', title: '로고 연성', desc: '로고마녀만의 감각으로 세상에 없던 독창적인 디자인 시안을 제작합니다.' },
    { num: '04', title: '정교한 수정', desc: '피드백을 마법처럼 반영하여 디테일을 다듬고 최종안을 완벽하게 확정합니다.' },
    { num: '05', title: '비즈니스의 시작', desc: '다양한 환경에서 활용 가능한 원본 파일 및 매뉴얼을 최종 납품합니다.' },
  ];

  return (
    <section id="process" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="md:w-1/3">
            <span className="text-accent text-sm tracking-widest uppercase font-black mb-4 block">Our Process</span>
            <h2 className="text-4xl md:text-5xl gothic-title text-primary mb-8">로고마녀의 <br />작업 방식</h2>
            <p className="text-gray-500 leading-relaxed font-medium">
              체계적이고 투명한 5단계 프로세스를 통해 <br />
              누구보다 확실한 결과물을 약속드립니다.
            </p>
          </div>

          <div className="md:w-2/3 space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-10 group items-start">
                <span className="text-6xl font-black text-gray-100 group-hover:text-accent/20 transition-colors leading-none tracking-tighter">{step.num}</span>
                <div className="pt-2">
                  <h4 className="text-xl font-black mb-3 text-primary">{step.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

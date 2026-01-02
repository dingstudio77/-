import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: '누적 작업 건수', value: '500+' },
    { label: '클라이언트 만족도', value: '99%' },
    { label: '평균 작업 기간', value: '7Days' },
    { label: '재의뢰율', value: '45%' },
  ];

  return (
    <section className="py-20 bg-secondary border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <h3 className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:text-accent transition-colors tracking-tighter">{stat.value}</h3>
              <p className="text-gray-400 text-[11px] font-bold tracking-widest uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="text-center mt-12 text-gray-400 text-sm font-medium italic">
          "실제 비즈니스 현장에서 가장 매혹적인 결과물을 약속합니다."
        </p>
      </div>
    </section>
  );
};

export default Stats;
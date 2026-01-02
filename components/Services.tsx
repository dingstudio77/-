
import React from 'react';
import { SERVICE_PACKAGES } from '../constants';

interface ServicesProps {
  isFullPage?: boolean;
}

const Services: React.FC<ServicesProps> = ({ isFullPage = false }) => {
  return (
    <section id="services" className={`py-32 bg-secondary ${isFullPage ? 'min-h-screen' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-accent text-sm tracking-widest uppercase font-black mb-4 block">Pricing Plans</span>
          <h2 className="text-4xl md:text-6xl gothic-title text-primary mb-6">
            {isFullPage ? '비즈니스를 위한 주문 목록' : '서비스 패키지'}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium">비즈니스의 규모와 브랜드의 가치에 맞는 최적의 플랜을 선택하세요.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SERVICE_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-white p-12 border border-gray-100 flex flex-col hover:shadow-2xl transition-all duration-500 group rounded-3xl">
              <h3 className="text-xs tracking-[0.4em] font-black text-accent mb-6">{pkg.name}</h3>
              <p className="text-4xl font-black text-primary mb-4 tracking-tighter">{pkg.price}</p>
              <p className="text-gray-500 text-sm mb-10 leading-relaxed font-medium min-h-[40px]">{pkg.description}</p>
              
              <ul className="space-y-4 mb-12 flex-grow">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm text-gray-700 font-medium">
                    <span className="text-accent mr-3 text-lg">✦</span> {feature}
                  </li>
                ))}
                <li className="flex items-center text-xs text-gray-400 mt-8 pt-6 border-t border-gray-50 font-bold uppercase tracking-widest">
                  <span className="mr-3 text-lg">⏱</span> {pkg.duration} 소요
                </li>
                <li className="flex items-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                  <span className="mr-3 text-lg">✎</span> {pkg.revisions} 수정
                </li>
              </ul>

              <a 
                href="#contact" 
                className="block text-center py-5 bg-primary text-white text-xs font-black tracking-[0.2em] uppercase hover:bg-accent transition-all rounded-full shadow-lg shadow-primary/10"
              >
                이 패키지로 문의하기
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

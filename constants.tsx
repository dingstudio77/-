
import { PortfolioItem, ServicePackage, Testimonial } from './types';

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: '1',
    title: 'Lumière Café',
    category: 'Food & Beverage',
    style: 'Minimal',
    description: '프렌치 스타일의 프리미엄 로스터리 카페',
    concept: '빛과 향기를 형상화한 미니멀한 라인 아트',
    colors: ['#2D2926', '#E5E1D8'],
    imageUrl: 'https://picsum.photos/seed/cafe/800/600'
  },
  {
    id: '2',
    title: 'Nexus Tech',
    category: 'IT / Startup',
    style: 'Symbol',
    description: '연결을 중심으로 하는 글로벌 클라우드 솔루션',
    concept: '데이터의 흐름과 네트워크망을 기하학적으로 표현',
    colors: ['#003366', '#80A1C1'],
    imageUrl: 'https://picsum.photos/seed/tech/800/600'
  },
  {
    id: '3',
    title: 'Aura Studio',
    category: 'Beauty / Personal Brand',
    style: 'Typography',
    description: '개인의 가치를 찾아주는 퍼스널 브랜딩 스튜디오',
    concept: '세리프 폰트 변형을 통한 우아함과 전문성 강조',
    colors: ['#4A4A4A', '#C5A059'],
    imageUrl: 'https://picsum.photos/seed/beauty/800/600'
  },
  {
    id: '4',
    title: 'The Greenery',
    category: 'Eco / Lifestyle',
    style: 'Classic',
    description: '친환경 라이프스타일 셀렉트숍',
    concept: '자연의 곡선을 활용한 친근하면서도 정제된 심볼',
    colors: ['#2F4F4F', '#A9BA9D'],
    imageUrl: 'https://picsum.photos/seed/eco/800/600'
  },
  {
    id: '5',
    title: 'Velvet Mode',
    category: 'Fashion',
    style: 'Minimal',
    description: '하이엔드 여성 디자이너 패션 브랜드',
    concept: '여백의 미를 살린 고급스러운 워드마크',
    colors: ['#000000', '#F0F0F0'],
    imageUrl: 'https://picsum.photos/seed/fashion/800/600'
  },
  {
    id: '6',
    title: 'Peak Logistics',
    category: 'Logistics',
    style: 'Symbol',
    description: '전국 단위 콜드체인 유통 전문 기업',
    concept: '신뢰와 속도감을 상징하는 화살표 모티프 심볼',
    colors: ['#1A365D', '#EDF2F7'],
    imageUrl: 'https://picsum.photos/seed/logistics/800/600'
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'basic',
    name: 'BASIC',
    price: '300,000₩~',
    description: '작은 시작을 위한 핵심 패키지',
    features: ['심볼/텍스트 로고 1안', '기본 수정 2회', '고해상도 JPG/PNG 제공'],
    duration: '5-7일',
    revisions: '2회'
  },
  {
    id: 'standard',
    name: 'STANDARD',
    price: '600,000₩~',
    description: '비즈니스 성장을 위한 전문 패키지',
    features: ['시안 2~3개 제안', '심화 수정 4회', '원본 AI/PDF 포함', '명함 디자인 1종 서비스'],
    duration: '10-14일',
    revisions: '4회'
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: '1,200,000₩~',
    description: '브랜드 가치를 극대화하는 전체 패키지',
    features: ['시안 3~4개 제안', '무제한 수정(범위 내)', '브랜드 가이드라인 제공', '패키지/어플리케이션 가이드'],
    duration: '21-28일',
    revisions: '무제한'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: '김지현 대표',
    industry: '루미에르 카페',
    comment: '단순히 예쁜 로고가 아니라 우리 브랜드가 가야 할 방향을 시각적으로 명확히 잡아주셨습니다.',
    rating: 5
  },
  {
    id: '2',
    clientName: '이동욱 팀장',
    industry: '넥서스 테크',
    comment: 'IT 기업 특유의 딱딱함을 벗어나면서도 기술력을 신뢰할 수 있는 세련된 결과물을 받았습니다.',
    rating: 5
  }
];

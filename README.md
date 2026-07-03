# Karlen Portfolio

메디컬 도메인에 최적화된 프리미엄 웹 퍼블리셔 포트폴리오 사이트입니다.

## 기술 스택

- **Next.js 15+** (App Router)
- **React 19+**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React**

## 주요 기능

- **SEO 최적화**: Next.js Metadata API를 활용한 완벽한 검색 엔진 최적화
- **반응형 디자인**: 모바일 우선의 완벽한 반응형 레이아웃
- **웹 접근성**: WCAG AA 준수, ARIA 속성, 키보드 네비게이션 지원
- **시맨틱 마크업**: 웹 표준을 준수한 HTML 구조
- **인터랙티브 UI**: 프로젝트 카드 Hover 효과 및 Modal 상세보기

## 시작 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 프로젝트 구조

```
├── app/
│   ├── layout.tsx      # 루트 레이아웃 및 SEO 메타데이터
│   ├── page.tsx        # 메인 페이지
│   └── globals.css     # 전역 스타일
├── components/
│   ├── Button.tsx      # 버튼 컴포넌트
│   ├── Section.tsx    # 섹션 래퍼 컴포넌트
│   ├── ProjectCard.tsx # 프로젝트 카드 컴포넌트
│   └── ProjectModal.tsx # 프로젝트 상세 모달 컴포넌트
├── public/             # 정적 리소스
└── package.json
```

## 디자인 시스템

### 컬러 팔레트

- **배경색**: `#FFFFFF` (순수 화이트)
- **주요 텍스트**: `#2D3748` (Slate-800)
- **헤드라인**: `#1A365D` (딥 네이비)
- **포인트 컬러 1**: `#3182CE` (메디컬 블루)
- **포인트 컬러 2**: `#319795` (바이오 민트)
- **하이라이트**: `#F7FAFC` / `#EBF8FF`

## 배포

이 프로젝트는 Vercel에 배포되도록 설계되었습니다.

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

## 브라우저 지원

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

## 라이선스

© 2026 Karlen. All rights reserved.

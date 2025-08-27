# 냠냠로그 (YumYum Log)

**건강한 식단 관리를 위한 영양 분석 및 식단 추천 플랫폼**

다양한 음식이 넘쳐나는 요즘, 끼니를 건강하게 구성하기 어렵다고 느낄 때.
하루에 먹은 음식들을 관리하고, 식사 플랜을 제공해주는 비서가 필요하다면.
냠냠로그가 그 고민을 해결해 줄 수 있습니다!

달력에 식사 기록을 남기면 영양 분석 그래프를 제공해주고, 사용자의 선택을 기반으로 밥상 추천도 해줍니다.

<br>

## 🚀 주요 개선 사항 (2024년)

### 🎨 **UI/UX 개선**

- **shadcn/ui 통합**: 버튼과 컴포넌트를 shadcn/ui 디자인 시스템으로 통일하여 일관된 사용자 경험 제공
- **Skeleton Loading**: 모든 페이지에 로딩 상태 구현으로 사용자 경험 향상
- **반응형 디자인**: 모바일 환경에 최적화된 레이아웃 및 터치 인터페이스
- **Framer Motion**: 부드러운 애니메이션과 전환 효과로 인터랙티브한 사용자 경험 구현

### 🏗️ **아키텍처 개선**

- **Feature-based 폴더 구조**: `feature/domain/ui` 및 `model` 패턴으로 코드 구조화하여 유지보수성 향상
- **데이터 패칭**: Server Actions와 API Routes를 적절히 활용
- **커스텀 훅 활용**: 기존에 분리된 커스텀 훅들을 체계적으로 정리하고 재사용성 향상

### 🔧 **기술적 개선**

- **TypeScript 타입 안전성**: 엄격한 타입 정의로 런타임 에러 방지
- **성능 최적화**: React Query와 Zustand를 활용한 효율적인 상태 관리
- **접근성 향상**: ARIA 라벨, 키보드 네비게이션 등 웹 접근성 표준 준수
- **Chart.js 오류 해결**: 차트 렌더링 문제 해결 및 성능 최적화
- **Supabase 세션 관리**: 세션 만료 시 데이터 복구 로직 구현으로 사용자 데이터 보호
- **다국어 시스템**: next-intl을 활용한 한국어, 영어, 일본어 지원 및 동적 언어 전환

<br>

## 🛠️ 기술 스택

### **Frontend**

<img src="https://img.shields.io/badge/Next.js-13+-000000?style=for-the-badge&logo=next.js&logoColor=white">
<img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black">
<img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
<img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white">

### **State Management & Data Fetching**

<img src="https://img.shields.io/badge/Zustand-4.4-764ABC?style=for-the-badge&logo=redux&logoColor=white">
<img src="https://img.shields.io/badge/TanStack_Query-5.0-FF4154?style=for-the-badge&logo=reactquery&logoColor=white">

### **Backend & Database**

<img src="https://img.shields.io/badge/Supabase-2.0-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white">
<img src="https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql&logoColor=white">

### **UI Components & Libraries**

- **shadcn/ui**: 모던하고 접근성이 높은 컴포넌트 라이브러리
- **Framer Motion**: 부드러운 애니메이션과 전환 효과를 위한 모션 라이브러리
- **Recharts**: 데이터 시각화를 위한 차트 라이브러리
- **React Hook Form**: 폼 상태 관리 및 유효성 검증
- **Zod**: 런타임 타입 검증 스키마

<br>

### 사용 API

1. [전국통합식품영양성분정보 API](https://www.data.go.kr/data/15100070/standard.do#tab_layer_grid)
2. [식품영양성분DB정보 API](https://www.data.go.kr/data/15127578/openapi.do#/layer-api-guide)

## 📱 주요 기능

### **1. 식단 캘린더 & 영양 분석**

- **월간/일간 데이터 시각화**: Recharts를 활용한 영양소별 차트
- **CRUD 기능**: supabase 사용. 섭취한 음식 정보 불러오기, 업데이트, 삭제 등 가능능

### **2. 식품 검색 & 영양 정보**

- **무한 스크롤**: Intersection Observer를 활용한 성능 최적화
- **영양 성분 분석**: 탄수화물, 단백질, 지방 등 상세 정보 제공

### **3. 식단 추천 시스템**

- **Funnel 패턴**: 단계별 질문을 통한 맞춤형 추천

### **4. 사용자 관리**

- **소셜 로그인**: Google, GitHub, Kakao 연동
- **프로필 관리**: 닉네임 변경, 계정 삭제 등
- **보안**: Row Level Security (RLS)

<br>

## 🏗️ 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── [locale]/          # 다국어 지원
│   └── api/               # API Routes
├── features/              # 도메인별 기능
│   ├── calendar/          # 캘린더 기능
│   │   ├── model/         # 비즈니스 로직
│   │   └── ui/            # UI 컴포넌트
│   ├── home/              # 홈 기능
│   ├── todaysmeal/        # 오늘의 식단
│   └── sign/              # 인증 관련
├── shared/                # 공통 모듈
│   ├── components/        # 재사용 컴포넌트
│   ├── hooks/             # 커스텀 훅
│   ├── actions/           # Server Actions
│   ├── types/             # TypeScript 타입 정의
│   └── utils/             # 유틸리티 함수
├── widgets/               # 페이지 레벨 컴포넌트
└── i18n/                  # 국제화 설정
```

<br>

## 🚀 성능 최적화

### **코드 분할 & 지연 로딩**

- **Dynamic Imports**: 필요한 시점에 컴포넌트 로딩
- **Route-based Code Splitting**: 페이지별 번들 최적화

### **상태 관리 최적화**

- **Zustand**: 가벼운 상태 관리로 번들 크기 최소화
- **React Query**: 서버 상태와 클라이언트 상태 분리

### **이미지 최적화**

- **Next.js Image**: 자동 WebP 변환 및 lazy loading

<br>

## 🔒 보안 및 데이터 보호

### **인증 & 권한 관리**

- **Supabase Auth**: 내장된 JWT 토큰 기반 인증 시스템으로 안전한 사용자 세션 관리
- **쿠키 기반 세션**: SSR 환경에서 안전한 세션 상태 유지
- **Row Level Security**: 데이터베이스 레벨에서의 접근 제어
- **소셜 로그인**: OAuth 2.0 기반 안전한 인증

### **데이터 검증**

- **Zod Schema**: 런타임 데이터 유효성 검증
- **Input Sanitization**: XSS 및 SQL Injection 방지

<br>

- 사이트 소개문구가 적혀있습니다
- 하단에서 식품 영양 정보를 검색할 수 있습니다.

## 🌐 국제화 (i18n)

### **다국어 지원**

- **한국어, 영어, 일본어**: next-intl을 활용한 다국어 지원
- **동적 언어 전환**: 사용자 설정에 따른 언어 변경
- **로케일별 라우팅**: `/ko`, `/en`, `/jp` 경로 지원
  (현재 todaysmeal, home 만 적용된 상태: 다른 페이지는 진행중)

<br>

## 🧪 개발 환경

### **개발 도구**

- **ESLint + Prettier**: 코드 품질 및 일관성 유지
- **Husky**: Git hooks를 통한 자동 코드 검증
- **TypeScript**: 컴파일 타임 에러 방지
  <br>

## 🚀 배포 및 운영

### **배포 환경**

- **Vercel**: Next.js 최적화된 호스팅 플랫폼
- **Supabase**: PostgreSQL 기반 백엔드 서비스

<br>

## 📈 향후 계획

### **기능 확장**

- **OpenAPI AI 기반 식단 추천**
- **소셜쳇 기능**: 사용자 간 식단 공유 및 커뮤니티

### **아키텍처 개선**

- **리펙토링** : 복잡한 파일 구조, 기능 개선

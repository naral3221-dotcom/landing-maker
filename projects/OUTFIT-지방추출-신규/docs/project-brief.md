# OUT FIT 지방추출주사 랜딩페이지 프로젝트 브리프

## 프로젝트 개요
- **상품명**: 아웃핏 (OUT FIT)
- **시술 종류**: 지방추출주사
- **목적**: DB 수집 (리드 생성)
- **타겟 디바이스**: 모바일 전용

## 가격 정보
- **1보틀**: 15.9만원

## 페이지 구조

### 1. Hero Section
- 메인 헤드라인: "아무리 해도 안 빠지는 그 부위, 포기하셨나요?"
- 서브 헤드라인: "OUT FIT이 확실하게 해결해드립니다"
- 가격 배지: 1보틀 15.9만원
- CTA 버튼: 무료 상담 받기

### 2. Pain Points Section
- 고객 고민 공감
- 6가지 주요 고민 포인트

### 3. Why Section
- 왜 특정 부위가 안 빠지는지 과학적 설명
- 지방세포 수, 다이어트의 한계, 유전적 요인

### 4. Solution Section
- OUT FIT 소개
- 3가지 핵심 장점: 합리적 가격, 전 부위 가능, 확실한 효과

### 5. Process Section
- 4단계 시술 과정
- 총 40분 소요 강조

### 6. Testimonials Section
- 실제 고객 후기 캐러셀
- 통계: 26,730+ 누적시술, 97.2% 만족도, 3,000+ 후기

### 7. Lead Form Section
- 이름, 연락처, 관심 부위, 개인정보 동의
- 무료 상담 신청

### 8. FAQ Section
- 6가지 자주 묻는 질문
- 아코디언 형식

### 9. Footer
- 병원 정보
- 진료 시간

### 10. Floating CTA
- 스크롤 시 하단 고정 버튼
- 전화 버튼 포함

## 기술 스택
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (애니메이션)
- React Hook Form + Zod (폼 검증)

## 디자인 시스템
- **Primary Color**: Zinc (#18181B)
- **Accent Color**: Violet (#8B5CF6)
- **Font**: SUIT (본문), Poppins (헤드라인)

## 참고 사이트
- https://balancelab.kr/Landings/Outfit/
- https://balancelab.kr/Landings/Outfit_Fat1/
- https://balancelab.kr/Landings/Outfit3_1/

## 실행 방법
```bash
cd projects/OUTFIT-지방추출-신규
npm install
npm run dev
```

## 배포
Vercel 권장
```bash
vercel deploy
```

## TODO
- [ ] 실제 이미지 교체 (현재 텍스트/아이콘 기반)
- [ ] DB 연동 설정 (Google Sheets / Webhook)
- [ ] 카카오톡 상담 버튼 추가 (선택)
- [ ] Google Analytics / Tag Manager 연동
- [ ] 실제 후기 데이터 교체

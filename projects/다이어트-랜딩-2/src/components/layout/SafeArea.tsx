// 인스타 오버레이 상단/하단 영역을 고려한 Safe Area 값
// 모든 섹션에서 이 값을 사용해야 UI가 겹치지 않음

export const SAFE_AREA = {
    top: 'pt-20',      // 상단 프로필 바 영역 (약 80px)
    bottom: 'pb-24',   // 하단 CTA 영역 (약 96px)
    padding: 'px-5',   // 좌우 패딩
} as const

// 전체 safe area를 적용한 컨테이너 className
export const SAFE_CONTAINER = `${SAFE_AREA.top} ${SAFE_AREA.bottom} ${SAFE_AREA.padding}`

// 숫자 값 (계산용)
export const SAFE_AREA_PX = {
    top: 80,
    bottom: 96,
    horizontal: 20,
} as const

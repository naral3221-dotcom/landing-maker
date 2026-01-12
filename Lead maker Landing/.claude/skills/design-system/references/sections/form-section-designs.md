# 폼 섹션 디자인 가이드

## 개요

DB 수집의 핵심인 폼 섹션 디자인 패턴 모음입니다.

---

## 패턴 1: 센터 카드형

```jsx
<section className="py-20 bg-gray-50">
  <div className="container mx-auto px-4">
    <div className="max-w-xl mx-auto">
      {/* 폼 카드 */}
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            무료 상담 신청
          </h2>
          <p className="text-gray-600">
            상담 신청 시 인바디 측정 무료!
          </p>
        </div>

        {/* 폼 */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              이름
            </label>
            <input
              type="text"
              placeholder="이름을 입력하세요"
              className="
                w-full px-4 py-3
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-gold-500 focus:border-transparent
                transition-all
              "
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              연락처
            </label>
            <input
              type="tel"
              placeholder="010-0000-0000"
              className="
                w-full px-4 py-3
                border border-gray-300 rounded-lg
                focus:ring-2 focus:ring-gold-500 focus:border-transparent
              "
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              관심 시술
            </label>
            <select className="
              w-full px-4 py-3
              border border-gray-300 rounded-lg
              focus:ring-2 focus:ring-gold-500
            ">
              <option>선택해주세요</option>
              <option>실리프팅</option>
              <option>지방흡입</option>
              <option>다이어트</option>
            </select>
          </div>

          {/* 동의 체크박스 */}
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              className="mt-1 w-4 h-4 text-gold-500 rounded"
            />
            <label className="text-sm text-gray-600">
              개인정보 수집 및 이용에 동의합니다.
              <a href="#" className="text-gold-500 underline ml-1">
                자세히
              </a>
            </label>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            className="
              w-full py-4
              bg-gold-500 text-white
              font-semibold rounded-lg
              hover:bg-gold-600
              transition-colors
            "
          >
            무료 상담 신청하기
          </button>
        </form>

        {/* 안심 문구 */}
        <p className="text-center text-sm text-gray-500 mt-4">
          상담만 받으셔도 됩니다. 강제 등록 없습니다.
        </p>
      </div>
    </div>
  </div>
</section>
```

**적합**: 기본형, 범용

---

## 패턴 2: 2단 레이아웃 (텍스트 + 폼)

```jsx
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* 좌측 - 설명 */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          지금 상담 신청하면
          <br />
          <span className="text-gold-500">인바디 측정 무료!</span>
        </h2>
        <ul className="space-y-4 text-gray-600">
          <li className="flex items-center gap-3">
            <CheckIcon className="w-6 h-6 text-green-500" />
            전문의 1:1 맞춤 상담
          </li>
          <li className="flex items-center gap-3">
            <CheckIcon className="w-6 h-6 text-green-500" />
            체성분 분석 무료
          </li>
          <li className="flex items-center gap-3">
            <CheckIcon className="w-6 h-6 text-green-500" />
            맞춤 프로그램 제안
          </li>
        </ul>

        {/* 신뢰 요소 */}
        <div className="mt-8 flex items-center gap-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-gold-500">10,000+</p>
            <p className="text-sm text-gray-500">상담 건수</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gold-500">97%</p>
            <p className="text-sm text-gray-500">만족도</p>
          </div>
        </div>
      </div>

      {/* 우측 - 폼 */}
      <div className="bg-gray-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-6">무료 상담 신청</h3>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="이름"
            className="w-full px-4 py-3 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="연락처"
            className="w-full px-4 py-3 border rounded-lg"
          />
          <select className="w-full px-4 py-3 border rounded-lg">
            <option>관심 시술 선택</option>
          </select>
          <div className="flex items-center gap-2">
            <input type="checkbox" />
            <span className="text-sm">개인정보 수집 동의</span>
          </div>
          <button className="w-full py-4 bg-gold-500 text-white font-semibold rounded-lg">
            무료 상담 신청
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
```

**적합**: 혜택 강조, 설명 필요

---

## 패턴 3: 다크 배경 강조형

```jsx
<section className="py-20 bg-[#1E3A5F]">
  <div className="container mx-auto px-4">
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* 좌측 텍스트 */}
        <div className="text-white">
          <h2 className="text-3xl font-bold mb-4">
            지금 시작하면
            <br />
            3개월 후 달라집니다
          </h2>
          <p className="text-blue-100 mb-6">
            더 이상 미루지 마세요.
            전문가와 함께 이번엔 성공하세요.
          </p>
          <div className="flex gap-4 text-sm">
            <span>✓ 무료 상담</span>
            <span>✓ 강제 등록 없음</span>
          </div>
        </div>

        {/* 우측 폼 - 화이트 */}
        <div className="bg-white rounded-xl p-6 md:p-8">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="이름"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <input
              type="tel"
              placeholder="연락처"
              className="w-full px-4 py-3 border rounded-lg"
            />
            <button className="w-full py-4 bg-[#1E3A5F] text-white font-semibold rounded-lg">
              무료 상담 신청
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
```

**적합**: CTA 강조, 페이지 하단

---

## 패턴 4: 인라인 미니 폼

```jsx
<section className="py-16 bg-gold-50">
  <div className="container mx-auto px-4">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        무료 상담 신청
      </h2>
      <p className="text-gray-600 mb-8">
        간단한 정보 입력으로 전문가 상담을 받아보세요
      </p>

      {/* 인라인 폼 */}
      <form className="flex flex-col md:flex-row gap-3 max-w-xl mx-auto">
        <input
          type="text"
          placeholder="이름"
          className="flex-1 px-4 py-3 border rounded-lg"
        />
        <input
          type="tel"
          placeholder="연락처"
          className="flex-1 px-4 py-3 border rounded-lg"
        />
        <button className="px-8 py-3 bg-gold-500 text-white font-semibold rounded-lg whitespace-nowrap">
          신청하기
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-4">
        ✓ 개인정보는 상담 목적으로만 사용됩니다
      </p>
    </div>
  </div>
</section>
```

**적합**: 간단한 폼, 중간 CTA

---

## 패턴 5: 스텝 진행 폼

```jsx
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">
    <div className="max-w-xl mx-auto">
      {/* 진행 표시 */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 bg-gold-500 text-white rounded-full flex items-center justify-center text-sm">
            1
          </span>
          <span className="w-16 h-1 bg-gray-200" />
          <span className="w-8 h-8 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-sm">
            2
          </span>
          <span className="w-16 h-1 bg-gray-200" />
          <span className="w-8 h-8 bg-gray-200 text-gray-400 rounded-full flex items-center justify-center text-sm">
            3
          </span>
        </div>
      </div>

      {/* 스텝 1: 기본 정보 */}
      <div className="bg-gray-50 rounded-2xl p-8">
        <h3 className="text-xl font-bold mb-2">기본 정보</h3>
        <p className="text-gray-600 mb-6">상담을 위한 기본 정보를 입력해주세요</p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="이름"
            className="w-full px-4 py-3 border rounded-lg"
          />
          <input
            type="tel"
            placeholder="연락처"
            className="w-full px-4 py-3 border rounded-lg"
          />
          <button className="w-full py-4 bg-gold-500 text-white font-semibold rounded-lg">
            다음 단계
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
```

**적합**: 긴 폼, 단계별 수집

---

## 패턴 6: 플로팅 폼 (사이드)

```jsx
{/* 데스크탑에서 우측 고정 */}
<div className="
  hidden lg:block
  fixed right-8 top-1/2 -translate-y-1/2
  w-80
  bg-white rounded-xl shadow-2xl p-6
  z-50
">
  <h3 className="text-lg font-bold mb-4">빠른 상담 신청</h3>
  <form className="space-y-3">
    <input
      type="text"
      placeholder="이름"
      className="w-full px-3 py-2 border rounded-lg text-sm"
    />
    <input
      type="tel"
      placeholder="연락처"
      className="w-full px-3 py-2 border rounded-lg text-sm"
    />
    <button className="w-full py-3 bg-gold-500 text-white font-medium rounded-lg text-sm">
      상담 신청
    </button>
  </form>
</div>
```

**적합**: 항상 노출, 긴 페이지

---

## 패턴 7: 모바일 Sticky 폼

```jsx
{/* 모바일 하단 고정 */}
<div className="
  lg:hidden
  fixed bottom-0 left-0 right-0
  bg-white border-t shadow-lg
  p-4
  z-50
">
  <div className="flex gap-3">
    <input
      type="tel"
      placeholder="연락처 입력"
      className="flex-1 px-4 py-3 border rounded-lg"
    />
    <button className="px-6 py-3 bg-gold-500 text-white font-semibold rounded-lg whitespace-nowrap">
      상담 신청
    </button>
  </div>
</div>
```

**적합**: 모바일 전환 최적화

---

## 패턴 8: 프리미엄 스타일

```jsx
<section className="py-20 bg-[#FBF9F6]">
  <div className="container mx-auto px-4">
    <div className="max-w-lg mx-auto">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* 상단 장식 */}
        <div className="h-2 bg-gradient-to-r from-gold-400 to-gold-600" />

        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-gold-500">
              Premium Consultation
            </span>
            <h2 className="text-2xl font-bold mt-2">VIP 상담 예약</h2>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm text-gray-500 mb-1">성함</label>
              <input
                type="text"
                className="
                  w-full px-4 py-3
                  border-b-2 border-gray-200
                  focus:border-gold-500
                  bg-transparent
                  transition-colors
                "
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">연락처</label>
              <input
                type="tel"
                className="
                  w-full px-4 py-3
                  border-b-2 border-gray-200
                  focus:border-gold-500
                  bg-transparent
                "
              />
            </div>
            <button className="
              w-full py-4 mt-4
              bg-gradient-to-r from-gold-500 to-gold-600
              text-white font-semibold
              rounded-lg
            ">
              프리미엄 상담 신청
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>
```

**적합**: 고급 클리닉, VIP

---

## 폼 필드 스타일

### 기본 인풋

```jsx
<input
  type="text"
  placeholder="플레이스홀더"
  className="
    w-full
    px-4 py-3
    border border-gray-300
    rounded-lg
    text-gray-900
    placeholder-gray-400
    focus:outline-none
    focus:ring-2 focus:ring-gold-500
    focus:border-transparent
    transition-all
  "
/>
```

### 에러 상태

```jsx
<div>
  <input
    type="text"
    className="
      w-full px-4 py-3
      border-2 border-red-500
      rounded-lg
      focus:ring-red-500
    "
  />
  <p className="text-sm text-red-500 mt-1">
    필수 입력 항목입니다
  </p>
</div>
```

### 성공 상태

```jsx
<input
  type="text"
  className="
    w-full px-4 py-3
    border-2 border-green-500
    rounded-lg
    bg-green-50
  "
/>
```

---

## 체크리스트

```
□ 필드 수가 적절한가? (3-4개 권장)
□ 필수/선택 구분이 명확한가?
□ 제출 버튼이 눈에 띄는가?
□ 에러/성공 상태가 있는가?
□ 모바일 터치가 편리한가?
□ 개인정보 동의가 포함되어 있는가?
```

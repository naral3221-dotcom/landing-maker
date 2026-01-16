'use client'

export default function Footer() {
  return (
    <footer className="bg-dark-100 py-10 px-6">
      <div className="max-w-sm mx-auto text-center">
        <div className="text-white/30 text-sm space-y-2">
          <p className="font-semibold text-white/50">밸런스랩 다이어트 클리닉</p>
          <p>대표전화: 1661-8581</p>
          <p className="text-xs leading-relaxed mt-4">
            본 페이지의 내용은 의료 광고 심의를 거친 정보입니다.
            <br />
            개인에 따라 효과가 다를 수 있으며, 부작용이 발생할 수 있습니다.
            <br />
            정확한 정보는 전문의 상담을 통해 확인하시기 바랍니다.
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-white/20 text-xs">
            Copyright 2026. BalanceLab All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

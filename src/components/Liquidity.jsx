import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, RefreshCcw, HandCoins, Info } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Liquidity() {
  return (
    <section
      id="liquidity"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(80%_80%_at_80%_10%,rgba(167,139,250,0.10),transparent),radial-gradient(60%_60%_at_10%_70%,rgba(139,92,246,0.10),transparent)]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <HandCoins size={16} /> 매출 연동 단기 유동성
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          빠른 자금이 필요한 순간, <br />
          <span className="text-[#c4b5fd]">매출 기반 유동성 지원</span>
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          3~6개월 내 상환되는 단기 유동성 옵션입니다.  
          단순 조회만으로 조건 확인이 가능하며, 실행은 제휴 금융기관 심사 후 진행됩니다.
        </p>
      </motion.div>

      {/* 유동성 카드 */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* 캐쉬 플로우형 */}
        <motion.div
          {...fadeUp(1)}
          className="relative rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-8 hover:border-[#a78bfa]/60 hover:shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-all duration-500"
        >
          <div className="flex items-center gap-3 mb-5 text-[#c4b5fd]">
            <TrendingUp size={22} />
            <h3 className="text-2xl font-bold text-[#f5f3ff]">
              매출 연동 캐쉬 (빠른 실행)
            </h3>
          </div>
          <p className="text-[#e9d5ff]/80 text-sm leading-relaxed mb-6">
            정산 데이터 기반으로 즉시 심사.  
            매출 일부 자동 상환 구조로 운영자금 확보에 용이합니다.
          </p>
          <ul className="space-y-2 text-[#ddd7ee]/80 text-sm">
            <li>• 기간: 3 ~ 6개월 (단기)</li>
            <li>• 상환: 정산금 일부 자동 차감</li>
            <li>• APR: 계약 전 명시 (예상표시)</li>
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-colors"
          >
            상담 문의
          </a>
        </motion.div>

        {/* 순환형 한도형 */}
        <motion.div
          {...fadeUp(2)}
          className="relative rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-8 hover:border-[#a78bfa]/60 hover:shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-all duration-500"
        >
          <div className="flex items-center gap-3 mb-5 text-[#c4b5fd]">
            <RefreshCcw size={22} />
            <h3 className="text-2xl font-bold text-[#f5f3ff]">
              순환형 단기 지원 (유연형)
            </h3>
          </div>
          <p className="text-[#e9d5ff]/80 text-sm leading-relaxed mb-6">
            필요 시 재한도 신청이 가능한 순환 구조.  
            매출 변동이 큰 업종에 적합하며 중도상환 수수료는 계약서 기준.
          </p>
          <ul className="space-y-2 text-[#ddd7ee]/80 text-sm">
            <li>• 재한도 신청 가능 (심사 필요)</li>
            <li>• 중도상환 가능</li>
            <li>• 실행: 심사·서류 완료 후</li>
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-colors"
          >
            상담 문의
          </a>
        </motion.div>
      </div>

      {/* 주의 문구 */}
      <motion.div
        {...fadeUp(3)}
        className="mt-20 max-w-5xl mx-auto rounded-2xl border border-[#6d28d9]/40 bg-[#130b1f]/60 p-8"
      >
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-[#8b5cf6]/20 text-[#c4b5fd]">
            <Info size={20} />
          </div>
          <div>
            <h4 className="text-[#f5f3ff] font-semibold mb-2">
              리스크 안내 및 투명 고지
            </h4>
            <ul className="space-y-1 text-[#e9d5ff]/80 text-sm leading-relaxed">
              <li>• 본 내용은 정보 제공용이며 실제 상품 취급 여부는 제휴 금융기관에 따름</li>
              <li>• 모든 비용·APR은 계약서에 명확히 기재</li>
              <li>• 연체 및 미상환 시 서비스 이용 제한 가능</li>
              <li>• 신청 전 재무상태 및 현금흐름 검토 권장</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

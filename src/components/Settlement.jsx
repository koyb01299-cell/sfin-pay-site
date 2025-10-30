import React from "react";
import { motion } from "framer-motion";
import { Clock3, ArrowRight, Wallet } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Settlement() {
  return (
    <section
      id="settlement"
      className="relative py-28 px-6 md:px-16 bg-gradient-to-b from-[#130b1f] to-[#1c1030]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Wallet size={16} /> 실시간 / 익일 정산 선택
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          현금 흐름에 맞는 <span className="text-[#c4b5fd]">정산 플랜</span>
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          SFIN PAY는 매출 규모와 업종 특성에 따라 R+0(15분) 또는 R+1(익일)
          정산을 지원합니다.
        </p>
      </motion.div>

      {/* 정산 카드 */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* R+0 카드 */}
        <motion.div
          {...fadeUp(1)}
          className="relative rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-8 hover:border-[#a78bfa]/60 hover:shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-all duration-500"
        >
          <div className="flex items-center gap-3 mb-5 text-[#c4b5fd]">
            <Clock3 size={22} />
            <h3 className="text-2xl font-bold text-[#f5f3ff]">R+0 (15분 내)</h3>
          </div>
          <p className="text-[#e9d5ff]/80 text-sm leading-relaxed mb-6">
            결제 후 약 15분 내 정산금이 입금됩니다.  
            실시간 리스크 모니터링과 자동 한도 조정으로 소상공인, 스타트업에 적합.
          </p>
          <ul className="space-y-2 text-[#ddd7ee]/80 text-sm">
            <li>• 실시간 리스크 제어 및 모니터링</li>
            <li>• 월 5억 이하 권장</li>
            <li>• 연중무휴 정산 처리</li>
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-colors"
          >
            문의하기 <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* R+1 카드 */}
        <motion.div
          {...fadeUp(2)}
          className="relative rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-8 hover:border-[#a78bfa]/60 hover:shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-all duration-500"
        >
          <div className="flex items-center gap-3 mb-5 text-[#c4b5fd]">
            <Clock3 size={22} />
            <h3 className="text-2xl font-bold text-[#f5f3ff]">R+1 (익일)</h3>
          </div>
          <p className="text-[#e9d5ff]/80 text-sm leading-relaxed mb-6">
            결제 익일 오전 10시 이후 순차 입금됩니다.  
            안정적인 승인율과 운영 효율화를 중시하는 사업자에게 권장됩니다.
          </p>
          <ul className="space-y-2 text-[#ddd7ee]/80 text-sm">
            <li>• 표준 승인율 최적화</li>
            <li>• 업종별 리스크 밸런싱</li>
            <li>• 대다수 기업형 서비스 적용</li>
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-colors"
          >
            문의하기 <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* 간단 배너 CTA */}
      <motion.div
        {...fadeUp(3)}
        className="mt-20 max-w-4xl mx-auto text-center rounded-2xl border border-[#6d28d9]/40 bg-gradient-to-r from-[#1a1230] to-[#130b1f] p-8"
      >
        <p className="text-[#e9d5ff]/80 text-lg mb-4">
          수수료율은 업종·규모별로 상이합니다.
          <br />
          간단한 문의만으로 가장 효율적인 정산 플랜을 안내해드립니다.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          정산 상담 신청 <ArrowRight size={16} />
        </a>
      </motion.div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Building2, Star } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.06 * i },
});

export default function Partners() {
  const partners = [
    "Shinhan",
    "Toss",
    "NH Bank",
    "KakaoPay",
    "NaverPay",
    "Payco",
    "Coupang",
    "SmartStore",
    "Cafe24",
  ];

  return (
    <section
      id="partners"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(80%_80%_at_20%_10%,rgba(139,92,246,0.10),transparent),radial-gradient(60%_60%_at_80%_30%,rgba(167,139,250,0.08),transparent)] overflow-hidden"
    >
      {/* 섹션 헤더 */}
      <motion.div {...fadeUp(0)} className="max-w-3xl mx-auto text-center mb-16">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Building2 size={16} /> 함께하는 파트너
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff]">
          신뢰받는 <span className="text-[#c4b5fd]">제휴 생태계</span>
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          금융기관, 커머스, 플랫폼, 기술기업과 함께  
          <br /> 안정적이고 투명한 결제 환경을 구축합니다.
        </p>
      </motion.div>

      {/* 자동 슬라이드 파트너 로고 */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-10 whitespace-nowrap opacity-90"
      >
        {[...partners, ...partners].map((name, i) => (
          <div
            key={i}
            className="inline-flex items-center justify-center min-w-[180px] h-[80px] rounded-xl bg-[#160f28]/60 border border-[#6d28d9]/30 text-[#c4b5fd] text-lg font-semibold hover:border-[#a78bfa]/50 hover:text-[#d8b4fe] transition-all"
          >
            {name}
          </div>
        ))}
      </motion.div>

      {/* 강조 배너 */}
      <motion.div
        {...fadeUp(1)}
        className="max-w-4xl mx-auto mt-20 rounded-2xl border border-[#6d28d9]/40 bg-gradient-to-r from-[#1a1230] to-[#130b1f] p-8 md:p-10 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm mb-4">
          <Star size={14} /> PARTNERSHIP PROGRAM
        </div>
        <p className="text-[#e9d5ff]/80 text-lg mb-4 leading-relaxed">
          SFIN PAY는 제휴 금융기관, 플랫폼, SaaS 파트너와 함께 성장합니다.  
          API 연동 및 공동 리워드 프로그램에 대해 문의하세요.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          제휴 문의하기
        </a>
      </motion.div>
    </section>
  );
}

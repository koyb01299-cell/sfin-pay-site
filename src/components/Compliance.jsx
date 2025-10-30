import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, FileText, LockKeyhole, Banknote, Scale } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Compliance() {
  return (
    <section
      id="compliance"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(90%_90%_at_30%_10%,rgba(139,92,246,0.08),transparent)]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <ShieldCheck size={16} /> 컴플라이언스 & 보안
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          안전하고 <span className="text-[#c4b5fd]">신뢰할 수 있는</span> 결제 인프라
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          SFIN PAY는 모든 서비스 영역에서 법적 요건과 보안 기준을 준수합니다.  
          규제 대응, 리스크 관리, 개인정보 보호를 시스템적으로 구현했습니다.
        </p>
      </motion.div>

      {/* 인증/준수 항목 5그리드 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          {
            icon: <LockKeyhole />,
            title: "ISMS & 개인정보보호",
            desc: "정보보호 관리체계(ISMS) 인증 및 정기 보안 감사 시행.",
          },
          {
            icon: <FileText />,
            title: "전자금융거래법 준수",
            desc: "결제 중개 및 정산업무는 전자금융거래법에 따라 관리.",
          },
          {
            icon: <Banknote />,
            title: "여신전문금융업법 대응",
            desc: "가맹점 결제대행 및 대금 정산은 법령 기준에 적합.",
          },
          {
            icon: <Scale />,
            title: "리스크·차지백 관리체계",
            desc: "자동 탐지·한도·분석 시스템으로 리스크 제어.",
          },
          {
            icon: <ShieldCheck />,
            title: "데이터 암호화 & 로깅",
            desc: "PAN 토큰화·TLS1.3·AES256·로그 보존·키 주기 교체.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            {...fadeUp(i + 1)}
            className="group relative rounded-2xl border border-[#6d28d9]/30 bg-[#130b1f]/60 p-6 hover:border-[#a78bfa]/50 hover:bg-[#1a1230]/70 transition-colors"
          >
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-[#6d28d9]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#8b5cf6]/20 text-[#c4b5fd]">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#f5f3ff]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#e9d5ff]/80">{item.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 투명성 안내 + CTA */}
      <motion.div
        {...fadeUp(6)}
        className="text-center max-w-2xl mx-auto mt-20"
      >
        <p className="text-[#e9d5ff]/80 text-lg mb-6">
          모든 데이터는 실시간 암호화되어 저장되며, 법정 보존 기간 동안 안전하게 관리됩니다.  
          SFIN PAY는 투명성과 보안을 최우선으로 합니다.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          자세히 보기
        </a>
      </motion.div>
    </section>
  );
}

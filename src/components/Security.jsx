import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Database,
  KeyRound,
  FileText,
  Eye,
} from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Security() {
  return (
    <section
      id="security"
      className="relative py-28 px-6 md:px-16 bg-gradient-to-b from-[#1c1030] to-[#130b1f]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <ShieldCheck size={16} /> 보안 · 컴플라이언스
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          전자금융거래법에 기반한 <br />
          <span className="text-[#c4b5fd]">보안 · 규제 준수 체계</span>
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          SFIN PAY는 금융 보안 표준을 충족하는 내부통제 시스템과  
          <br /> 강력한 암호화·기록보존 체계를 갖추고 있습니다.
        </p>
      </motion.div>

      {/* 보안 기능 카드 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          {
            icon: <Lock size={26} />,
            title: "암호화 / 토큰화",
            desc: "PAN 토큰화, TLS 1.3, 정기적 키 로테이션으로 민감정보 보호.",
          },
          {
            icon: <Database size={26} />,
            title: "데이터 무결성",
            desc: "트랜잭션 로그와 이벤트 이력 자동 보존. tamper-proof 기록체계 적용.",
          },
          {
            icon: <FileText size={26} />,
            title: "컴플라이언스",
            desc: "전자금융거래법, 여신전문법, ISMS 인증 준수. 감사 대응 프로세스 내장.",
          },
          {
            icon: <Eye size={26} />,
            title: "이상거래 탐지(FDS)",
            desc: "비정상 거래 패턴을 실시간 감지하는 자체 리스크 룰 기반 엔진.",
          },
          {
            icon: <KeyRound size={26} />,
            title: "KYC / AML",
            desc: "가맹점 실명확인, 거래모니터링, 자금세탁방지 절차 통합 관리.",
          },
          {
            icon: <ShieldCheck size={26} />,
            title: "내부통제 및 접근권한",
            desc: "권한별 접근제어, 이중승인, 운영자 로그 트래킹으로 통제 강화.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            {...fadeUp(i)}
            className="group relative rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6 hover:border-[#a78bfa]/60 hover:shadow-[0_0_30px_rgba(167,139,250,0.3)] transition-all duration-500"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#8b5cf6]/20 text-[#c4b5fd]">
                {f.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#f5f3ff]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-[#e9d5ff]/80 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 하단 배너 */}
      <motion.div
        {...fadeUp(3)}
        className="mt-20 max-w-5xl mx-auto text-center rounded-2xl border border-[#6d28d9]/40 bg-[#130b1f]/60 p-8"
      >
        <p className="text-[#e9d5ff]/80 text-lg mb-4 leading-relaxed">
          모든 데이터는 암호화되어 저장되며,  
          접속 로그·API 이벤트는 5년간 안전하게 보존됩니다.
          <br />
          금융 보안 표준을 넘어선, SFIN PAY만의 투명한 보안 관리 체계.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          보안 정책 전문 보기
        </a>
      </motion.div>
    </section>
  );
}

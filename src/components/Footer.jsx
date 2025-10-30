import React from "react";
import { motion } from "framer-motion";
import { Mail, Building2, Phone, Send, Copyright } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative py-28 px-6 md:px-16 bg-gradient-to-b from-[#130b1f] to-[#0e0818]"
    >
      {/* 💌 문의 섹션 */}
      <motion.div
        {...fadeUp(0)}
        className="max-w-5xl mx-auto text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Send size={16} /> 상담 및 문의
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff]">
          데모 · 요금 · 정산 일정 상담
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          간단한 정보를 남겨주시면 담당 매니저가 맞춤형 안내를 드립니다.
        </p>
      </motion.div>

      {/* 💬 폼 영역 */}
      <motion.form
        {...fadeUp(1)}
        className="max-w-4xl mx-auto bg-[#160f28]/70 border border-[#6d28d9]/40 rounded-2xl shadow-[0_0_30px_rgba(139,92,246,0.15)] p-8 md:p-10"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="회사명"
            className="w-full p-4 rounded-xl bg-[#130b1f]/50 border border-[#4c1d95]/40 text-[#f5f3ff] placeholder-[#a78bfa]/60 focus:outline-none focus:border-[#a78bfa]"
          />
          <input
            type="email"
            placeholder="이메일"
            className="w-full p-4 rounded-xl bg-[#130b1f]/50 border border-[#4c1d95]/40 text-[#f5f3ff] placeholder-[#a78bfa]/60 focus:outline-none focus:border-[#a78bfa]"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="월 결제건수 / 금액"
            className="w-full p-4 rounded-xl bg-[#130b1f]/50 border border-[#4c1d95]/40 text-[#f5f3ff] placeholder-[#a78bfa]/60 focus:outline-none focus:border-[#a78bfa]"
          />
          <input
            type="text"
            placeholder="요청사항"
            className="w-full p-4 rounded-xl bg-[#130b1f]/50 border border-[#4c1d95]/40 text-[#f5f3ff] placeholder-[#a78bfa]/60 focus:outline-none focus:border-[#a78bfa]"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-4 py-4 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold text-lg transition-all"
        >
          문의 보내기
        </button>
      </motion.form>

      {/* 📞 하단 회사 정보 */}
      <motion.div
        {...fadeUp(2)}
        className="mt-20 max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-[#e9d5ff]/80 text-center md:text-left"
      >
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-[#c4b5fd] font-semibold">
            <Building2 size={18} />
            SFIN PAY
          </div>
          <p className="text-sm leading-relaxed">
            서울특별시 강남구 테크로 77 <br /> SFIN Tower 12F
          </p>
        </div>
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-[#c4b5fd] font-semibold">
            <Mail size={18} />
            문의 메일
          </div>
          <p className="text-sm leading-relaxed">support@sfinpay.co.kr</p>
        </div>
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-[#c4b5fd] font-semibold">
            <Phone size={18} />
            대표 번호
          </div>
          <p className="text-sm leading-relaxed">02-1234-5678</p>
        </div>
      </motion.div>

      {/* 👣 최하단 바 */}
      <div className="mt-16 border-t border-[#6d28d9]/30 pt-6 text-center text-[#a78bfa]/60 text-sm flex flex-col md:flex-row items-center justify-center gap-2">
        <Copyright size={14} /> 2025 SFIN PAY · All Rights Reserved
      </div>
    </footer>
  );
}

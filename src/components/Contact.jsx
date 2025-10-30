import React from "react";
import { motion } from "framer-motion";
import { Send, Mail, Building2, MessageSquare } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(90%_90%_at_50%_10%,rgba(139,92,246,0.08),transparent)]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Mail size={16} /> 문의하기
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          지금, <span className="text-[#c4b5fd]">SFIN PAY</span>와 함께하세요
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          정산, 유동성, 기술 연동 문의를 남겨주시면 담당자가 신속히 연락드립니다.
        </p>
      </motion.div>

      {/* 폼 */}
      <motion.form
        {...fadeUp(1)}
        onSubmit={(e) => e.preventDefault()}
        className="max-w-3xl mx-auto rounded-2xl border border-[#6d28d9]/40 bg-[#130b1f]/60 p-8 md:p-10 space-y-6 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
      >
        {/* 회사명 */}
        <div>
          <label className="block text-sm font-medium text-[#c4b5fd] mb-2 flex items-center gap-2">
            <Building2 size={16} /> 회사명
          </label>
          <input
            type="text"
            placeholder="예: 주식회사 에스핀"
            className="w-full rounded-xl bg-[#1a1230]/80 border border-[#6d28d9]/30 text-[#f5f3ff] px-4 py-3 focus:border-[#a78bfa] focus:outline-none placeholder-[#a78bfa]/40"
          />
        </div>

        {/* 이메일 */}
        <div>
          <label className="block text-sm font-medium text-[#c4b5fd] mb-2 flex items-center gap-2">
            <Mail size={16} /> 이메일
          </label>
          <input
            type="email"
            placeholder="you@company.co.kr"
            className="w-full rounded-xl bg-[#1a1230]/80 border border-[#6d28d9]/30 text-[#f5f3ff] px-4 py-3 focus:border-[#a78bfa] focus:outline-none placeholder-[#a78bfa]/40"
          />
        </div>

        {/* 문의 구분 */}
        <div>
          <label className="block text-sm font-medium text-[#c4b5fd] mb-2 flex items-center gap-2">
            <MessageSquare size={16} /> 문의 유형
          </label>
          <select
            className="w-full rounded-xl bg-[#1a1230]/80 border border-[#6d28d9]/30 text-[#f5f3ff] px-4 py-3 focus:border-[#a78bfa] focus:outline-none"
            defaultValue=""
          >
            <option value="" disabled>
              선택하세요
            </option>
            <option>정산 관련 문의</option>
            <option>유동성(단기 자금) 문의</option>
            <option>기술 연동 / API 문의</option>
            <option>기타 일반 문의</option>
          </select>
        </div>

        {/* 메시지 */}
        <div>
          <label className="block text-sm font-medium text-[#c4b5fd] mb-2">
            세부 내용
          </label>
          <textarea
            rows="4"
            placeholder="문의 내용을 입력해주세요."
            className="w-full rounded-xl bg-[#1a1230]/80 border border-[#6d28d9]/30 text-[#f5f3ff] px-4 py-3 focus:border-[#a78bfa] focus:outline-none placeholder-[#a78bfa]/40 resize-none"
          ></textarea>
        </div>

        {/* 버튼 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          <Send size={18} /> 문의 보내기
        </motion.button>

        <p className="text-center text-[#e9d5ff]/60 text-sm mt-2">
          문의 내용은 암호화되어 전송되며, 영업일 기준 24시간 내 회신드립니다.
        </p>
      </motion.form>
    </section>
  );
}

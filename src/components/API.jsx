import React from "react";
import { motion } from "framer-motion";
import { Code2, Server, TerminalSquare } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

export default function API() {
  return (
    <section
      id="api"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(80%_80%_at_20%_10%,rgba(139,92,246,0.10),transparent),radial-gradient(60%_60%_at_80%_30%,rgba(167,139,250,0.08),transparent)]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Server size={16} /> 개발자 중심 API
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          단 3줄로 완성하는 <br />
          <span className="text-[#c4b5fd]">결제 연동 API</span>
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          SFIN PAY는 직관적인 REST API와 SDK를 제공합니다.  
          웹훅, 샌드박스, 키 관리 등 개발 환경에 최적화되어 있습니다.
        </p>
      </motion.div>

      {/* 코드 예시 카드 */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Request */}
        <motion.div
          {...fadeUp(1)}
          className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6 md:p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
        >
          <div className="flex items-center gap-2 text-[#c4b5fd] mb-4">
            <TerminalSquare size={18} />
            <span className="text-sm uppercase tracking-wide">API REQUEST</span>
          </div>
          <pre className="text-sm text-[#ddd7ee] overflow-x-auto">
{`POST /v1/charges HTTP/1.1
Host: api.sfinpay.co.kr
Authorization: Bearer sk_test_xxx
Content-Type: application/json

{
  "amount": 15000,
  "currency": "KRW",
  "method": "card",
  "order_id": "ORD-2025-0101"
}`}
          </pre>
        </motion.div>

        {/* Response */}
        <motion.div
          {...fadeUp(2)}
          className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6 md:p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
        >
          <div className="flex items-center gap-2 text-[#c4b5fd] mb-4">
            <Code2 size={18} />
            <span className="text-sm uppercase tracking-wide">API RESPONSE</span>
          </div>
          <pre className="text-sm text-[#ddd7ee] overflow-x-auto">
{`{
  "id": "ch_92a13f8",
  "status": "succeeded",
  "amount": 15000,
  "currency": "KRW",
  "approved_at": "2025-10-30T12:12:00Z",
  "receipt_url": "https://sfinpay.co.kr/receipt/ch_92a13f8"
}`}
          </pre>
        </motion.div>
      </div>

      {/* SDK 예시 */}
      <motion.div
        {...fadeUp(3)}
        className="max-w-5xl mx-auto mt-20 rounded-2xl border border-[#6d28d9]/40 bg-[#130b1f]/60 p-8 md:p-10"
      >
        <h3 className="text-2xl font-bold text-[#f5f3ff] mb-4 flex items-center gap-2">
          <Code2 size={22} className="text-[#c4b5fd]" /> SDK 연동 예시
        </h3>
        <pre className="text-sm leading-relaxed text-[#ddd7ee] overflow-x-auto">
{`import { Pay } from '@sfin/pay-sdk'

const pay = new Pay({ key: import.meta.env.VITE_PAY_KEY })

await pay.charge.create({
  amount: 15000,
  currency: 'KRW',
  method: 'card',
  order_id: 'ORD-2025-0101',
})`}
        </pre>
      </motion.div>

      {/* CTA */}
      <motion.div
        {...fadeUp(4)}
        className="text-center mt-20"
      >
        <p className="text-[#e9d5ff]/80 text-lg mb-4">
          REST API, SDK 문서, Postman 컬렉션은 개발자 포털에서 확인하세요.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-all"
        >
          개발자 포털 접속
        </a>
      </motion.div>
    </section>
  );
}

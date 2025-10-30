import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  CreditCard,
  Building2,
  FileCode,
  BarChart3,
  Globe2,
  Sparkles,
  Webhook,
  Link as LinkIcon,
} from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.06 * i },
});

export default function Features() {
  return (
    <section
      id="features"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(80%_80%_at_20%_10%,rgba(139,92,246,0.10),transparent),radial-gradient(60%_60%_at_80%_30%,rgba(167,139,250,0.08),transparent)]"
    >
      {/* 섹션 헤더 */}
      <motion.div
        {...fadeUp()}
        className="max-w-3xl mx-auto text-center mb-14"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Sparkles size={16} /> 보라색으로 통일된 SFIN PAY
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold leading-[1.15] text-[#f5f3ff]">
          복잡한 결제, <span className="text-[#c4b5fd]">세 줄의 SDK</span>로
          끝냅니다
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80">
          카드 · 계좌이체 · 가상계좌 · 해외결제까지 한 번에. R+0(15분) / R+1(익일)
          정산을 기본으로, 개발·보안·운영까지 보라색 톤앤매너로 일관성 있게.
        </p>
      </motion.div>

      {/* 핵심 기능 6그리드 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {[
          {
            icon: <Clock3 />,
            title: "R+0 / R+1 정산",
            desc: "현금흐름에 맞는 15분·익일 정산. 지연 없는 운영을 위한 기본값.",
          },
          {
            icon: <CreditCard />,
            title: "다중 결제수단",
            desc: "카드·계좌이체·가상계좌·해외결제. 확장 가능한 모듈 구조.",
          },
          {
            icon: <ShieldCheck />,
            title: "보안·컴플라이언스",
            desc: "ISMS·개인정보보호·키 로테이션·TLS 1.3. 감사 추적 지원.",
          },
          {
            icon: <FileCode />,
            title: "3줄 SDK & 샌드박스",
            desc: "웹/모바일 SDK·웹훅·샌드박스 제공. 문서 중심 개발 문화.",
          },
          {
            icon: <Webhook />,
            title: "웹훅 & 이벤트",
            desc: "승인/정산/차지백 이벤트를 실시간으로 수신해 자동화.",
          },
          {
            icon: <BarChart3 />,
            title: "운영 인사이트",
            desc: "정산 흐름, 실패 리트라이, 리스크 룰 편집 등 운영 KPI 가시화.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            {...fadeUp(i)}
            className="group relative rounded-2xl border border-[#6d28d9]/30 bg-[#130b1f]/60 p-6 hover:border-[#a78bfa]/50 hover:bg-[#1a1230]/70 transition-colors"
          >
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-tr from-[#6d28d9]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#8b5cf6]/20 text-[#c4b5fd]">
                {f.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#f5f3ff]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-[#e9d5ff]/80">{f.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 코드 스니펫 (보라 글래스 카드) */}
      <motion.div
        {...fadeUp(2)}
        className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-6"
      >
        <div className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#c4b5fd]">웹 SDK</span>
            <span className="text-xs text-[#e9d5ff]/60">3 lines to charge</span>
          </div>
          <pre className="text-sm leading-relaxed text-[#f5f3ff] overflow-x-auto">
            <code>{`// 설치
npm i @sfin/pay-sdk

// 초기화
import { Pay } from '@sfin/pay-sdk'
const pay = new Pay({ key: import.meta.env.VITE_PAY_KEY })

// 결제 생성
await pay.charge.create({ amount: 15000, currency: 'KRW', method: 'card' })`}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#c4b5fd]">웹훅</span>
            <span className="text-xs text-[#e9d5ff]/60">verify & ack</span>
          </div>
          <pre className="text-sm leading-relaxed text-[#f5f3ff] overflow-x-auto">
            <code>{`import express from 'express'
const app = express()

app.post('/webhook', (req, res) => {
  // 시크릿으로 서명 검증
  // 이벤트: charge.succeeded / payout.sent / dispute.opened ...
  res.sendStatus(200)
})`}</code>
          </pre>
        </div>
      </motion.div>

      {/* 파트너/적용 사례 배너 */}
      <motion.div
        {...fadeUp(3)}
        className="max-w-6xl mx-auto mt-16 rounded-2xl border border-[#6d28d9]/30 bg-gradient-to-r from-[#1a1230] to-[#130b1f] p-6 md:p-8"
      >
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureStrip
            icon={<Building2 size={18} />}
            title="엔터프라이즈 지원"
            desc="전담 매니지먼트, 멀티계정·역할 권한, 감사 로그."
          />
          <FeatureStrip
            icon={<Globe2 size={18} />}
            title="해외 확장"
            desc="결제수단·정산 통화 확장성. 단계적 롤아웃 지원."
          />
          <FeatureStrip
            icon={<LinkIcon size={18} />}
            title="연동 편의"
            desc="JS/TS SDK, OpenAPI 문서, 샘플 앱·Postman 컬렉션."
          />
        </div>
      </motion.div>

      {/* 신뢰 배지 + 간단 CTA */}
      <motion.div
        {...fadeUp(4)}
        className="max-w-3xl mx-auto text-center mt-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#6d28d9]/40 bg-[#1a1230]/70 text-[#c4b5fd]">
          <ShieldCheck size={16} />
          ISMS · 개인정보보호 · TLS 1.3 · 키 로테이션
        </div>
        <p className="mt-4 text-[#e9d5ff]/80">
          문서부터 샌드박스까지 — 개발자가 먼저 움직일 수 있게 설계했습니다.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <a
            href="#contact"
            className="px-5 py-3 rounded-xl bg-[#8b5cf6] hover:bg-[#6d28d9] text-white font-semibold transition-colors"
          >
            상담 문의
          </a>
          <a
            href="#api"
            className="px-5 py-3 rounded-xl border border-[#c4b5fd]/60 text-[#f5f3ff] hover:bg-[#c4b5fd] hover:text-[#130b1f] font-semibold transition-colors"
          >
            API 문서
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function FeatureStrip({ icon, title, desc }) {
  return (
    <div className="flex items-start gap-4">
      <div className="p-2 rounded-lg bg-[#8b5cf6]/20 text-[#c4b5fd]">{icon}</div>
      <div>
        <h4 className="text-[#f5f3ff] font-semibold">{title}</h4>
        <p className="text-[#e9d5ff]/80 text-sm mt-1">{desc}</p>
      </div>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { BarChart3, Activity, TrendingUp } from "lucide-react";

const fadeUp = (i = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay: 0.08 * i },
});

const approvalData = [
  { month: "1월", rate: 93 },
  { month: "2월", rate: 95 },
  { month: "3월", rate: 97 },
  { month: "4월", rate: 98 },
  { month: "5월", rate: 99 },
  { month: "6월", rate: 99.2 },
];

const volumeData = [
  { name: "월요일", amount: 1.5 },
  { name: "화요일", amount: 2.3 },
  { name: "수요일", amount: 2.7 },
  { name: "목요일", amount: 3.1 },
  { name: "금요일", amount: 3.5 },
  { name: "토요일", amount: 2.8 },
  { name: "일요일", amount: 1.9 },
];

export default function Insights() {
  return (
    <section
      id="insights"
      className="relative py-28 px-6 md:px-16 bg-[radial-gradient(90%_90%_at_30%_10%,rgba(139,92,246,0.08),transparent)]"
    >
      {/* 헤더 */}
      <motion.div
        {...fadeUp(0)}
        className="text-center max-w-3xl mx-auto mb-14"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8b5cf6]/15 text-[#c4b5fd] text-sm">
          <Activity size={16} /> 인사이트 & 데이터
        </span>
        <h2 className="mt-5 text-4xl md:text-5xl font-extrabold text-[#f5f3ff] leading-tight">
          결제 흐름을 <span className="text-[#c4b5fd]">데이터로 시각화</span>합니다
        </h2>
        <p className="mt-5 text-[#e9d5ff]/80 text-lg">
          승인율, 거래량, 정산 지연율 등을 한눈에 파악하고 리스크를 제어하세요.
        </p>
      </motion.div>

      {/* 차트 영역 */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* 승인율 추이 */}
        <motion.div
          {...fadeUp(1)}
          className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6 md:p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
        >
          <div className="flex items-center gap-2 mb-3 text-[#c4b5fd]">
            <TrendingUp size={18} />
            <h3 className="text-lg font-semibold text-[#f5f3ff]">
              월별 승인율 추이
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={approvalData}>
              <XAxis dataKey="month" stroke="#a78bfa" />
              <YAxis stroke="#a78bfa" domain={[90, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1230",
                  border: "1px solid #6d28d9",
                  color: "#f5f3ff",
                }}
              />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#c4b5fd"
                strokeWidth={3}
                dot={{ r: 4, fill: "#8b5cf6" }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-sm text-[#e9d5ff]/70 mt-3">
            * 2025년 상반기 평균 승인율 97.9%
          </p>
        </motion.div>

        {/* 거래량 요일별 */}
        <motion.div
          {...fadeUp(2)}
          className="rounded-2xl border border-[#6d28d9]/40 bg-[#160f28]/70 p-6 md:p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]"
        >
          <div className="flex items-center gap-2 mb-3 text-[#c4b5fd]">
            <BarChart3 size={18} />
            <h3 className="text-lg font-semibold text-[#f5f3ff]">
              요일별 거래량 (억원)
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={volumeData}>
              <XAxis dataKey="name" stroke="#a78bfa" />
              <YAxis stroke="#a78bfa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1230",
                  border: "1px solid #6d28d9",
                  color: "#f5f3ff",
                }}
              />
              <Bar dataKey="amount" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-sm text-[#e9d5ff]/70 mt-3">
            * 평균 일 거래량 2.7억
          </p>
        </motion.div>
      </div>

      {/* 데이터 신뢰 문구 */}
      <motion.div
        {...fadeUp(3)}
        className="text-center max-w-2xl mx-auto mt-20"
      >
        <p className="text-[#e9d5ff]/80 text-lg">
          실시간 결제 데이터와 정산 현황을 기반으로  
          <span className="text-[#c4b5fd] font-semibold"> 비즈니스 결정을 빠르게 </span>내릴 수 있습니다.
        </p>
      </motion.div>
    </section>
  );
}

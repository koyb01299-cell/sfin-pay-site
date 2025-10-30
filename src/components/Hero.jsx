import React, { useEffect, useRef } from "react";
import { motion, useAnimation, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const controls = useAnimation();
  const ref = useRef(null);

  // 👇 Hero 섹션 기준으로 스크롤 감지
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"], // 섹션이 중앙에 들어오고 나갈 때 트리거
  });

  // 👇 스크롤 비율에 따른 텍스트 투명도 및 이동량
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -60]);

  // 👇 오른쪽 애니메이션 루프
  useEffect(() => {
    const loop = async () => {
      while (true) {
        await controls.start("card");
        await new Promise((r) => setTimeout(r, 1800));
        await controls.start("coin");
        await new Promise((r) => setTimeout(r, 1800));
        await controls.start("bill");
        await new Promise((r) => setTimeout(r, 1800));
        await controls.start("success");
        await new Promise((r) => setTimeout(r, 2500));
      }
    };
    const id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [controls]);

  return (
    <motion.section
      ref={ref}
      className="relative flex flex-col lg:flex-row items-center justify-between min-h-screen bg-[#130b1f]"
      style={{ opacity, y }} // ✅ 전체 섹션에 스크롤 반응 연결
    >
      {/* 왼쪽 텍스트 */}
      <div className="z-10 w-full lg:w-1/2 px-8 md:px-20 py-28 text-left">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold leading-tight text-[#f5f3ff]"
        >
          더 빠른 정산, <br />
          <span className="text-[#c4b5fd]">더 간단한 결제</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-6 text-lg text-[#e9d5ff]/80 leading-relaxed"
        >
          SFIN PAY는 신뢰와 속도를 기반으로 한 보라색 혁신. <br />
          R+0 (15분 내) 및 R+1 (익일) 정산을 지원하며, 단 3줄의 SDK로 시작하세요.
        </motion.p>
      </div>

      {/* 오른쪽 루프 애니메이션 */}
      <div className="hidden lg:flex w-1/2 justify-center items-center relative">
        {/* 카드 */}
        <motion.div
          variants={{
            card: {
              y: [180, 0, 0, 180],
              opacity: [0, 1, 1, 0],
              transition: { duration: 2, ease: "easeInOut" },
            },
            hidden: { opacity: 0 },
          }}
          animate={controls}
          className="absolute w-[220px] h-[130px] rounded-xl bg-gradient-to-tr from-[#8b5cf6] to-[#a78bfa] shadow-[0_15px_40px_rgba(139,92,246,0.5)] flex flex-col justify-between p-5 text-[#f5f3ff]"
          style={{ transform: "rotateX(25deg) rotateY(-10deg)" }}
        >
          <div>
            <p className="font-semibold text-lg tracking-wide">SFIN PAY</p>
            <p className="text-sm opacity-70">Virtual Card</p>
          </div>
          <p className="text-sm tracking-widest opacity-80">**** **** **** 5821</p>
        </motion.div>

        {/* 코인 */}
        <motion.div
          variants={{
            coin: {
              y: [180, 0, 0, 180],
              opacity: [0, 1, 1, 0],
              transition: { duration: 2, ease: "easeInOut" },
            },
            hidden: { opacity: 0 },
          }}
          initial="hidden"
          animate={controls}
          className="absolute w-[110px] h-[110px] rounded-full bg-gradient-to-tr from-[#c084fc] to-[#a78bfa] border-4 border-[#f5f3ff]/20 shadow-[0_15px_30px_rgba(192,132,252,0.4)] flex items-center justify-center text-white font-bold text-2xl"
        >
          ₩
        </motion.div>

        {/* 지폐 */}
        <motion.div
          variants={{
            bill: {
              y: [180, 0, 0, 180],
              opacity: [0, 1, 1, 0],
              transition: { duration: 2, ease: "easeInOut" },
            },
            hidden: { opacity: 0 },
          }}
          initial="hidden"
          animate={controls}
          className="absolute w-[260px] h-[120px] rounded-lg bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6] shadow-[0_15px_40px_rgba(139,92,246,0.4)] border border-[#c4b5fd]/30 flex items-center justify-between px-6 text-[#f5f3ff] font-semibold"
          style={{ transform: "rotateX(20deg) rotateY(-8deg)" }}
        >
          <span>₩10,000</span>
          <span className="text-[#e9d5ff]/70 text-sm">SFIN NOTE</span>
        </motion.div>

        {/* SUCCESS */}
        <motion.div
          variants={{
            success: {
              scale: [0.8, 1.1, 1],
              opacity: [0, 1, 1, 0],
              transition: { duration: 2.5, ease: "easeInOut" },
            },
            hidden: { opacity: 0 },
          }}
          initial="hidden"
          animate={controls}
          className="absolute flex items-center justify-center text-[#c4b5fd] font-extrabold text-4xl drop-shadow-[0_0_10px_rgba(192,132,252,0.6)]"
        >
          SUCCESS ✅
        </motion.div>
      </div>
    </motion.section>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  UtensilsCrossed,
  ShoppingBag,
  HandCoins,
  Building2,
  CreditCard,
  QrCode,
  Settings,
  LifeBuoy,
  MessageSquare,
  Users,
  Rocket,
  Briefcase,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const menuContainerRef = useRef(null);
  const [dropdownMeta, setDropdownMeta] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuContainerRef.current) {
      const rect = menuContainerRef.current.getBoundingClientRect();
      setDropdownMeta({ left: rect.left, width: rect.width });
    }
  }, []);

  const navItems = [
    {
      title: "업종별 추천",
      sub: [
        {
          icon: <UtensilsCrossed size={18} />,
          title: "F&B 사업",
          desc: "레스토랑, 카페 등 프랜차이즈 결제·정산 자동화",
        },
        {
          icon: <ShoppingBag size={18} />,
          title: "유통 사업",
          desc: "오프라인과 온라인 매출 정산 통합 관리",
        },
        {
          icon: <HandCoins size={18} />,
          title: "서비스 업종",
          desc: "학원, 헬스장, 미용실 등 반복 결제 관리",
        },
        {
          icon: <Building2 size={18} />,
          title: "B2B 결제",
          desc: "세금계산서 기반의 기업 대금 정산 지원",
        },
      ],
    },
    {
      title: "제품 소개",
      sub: [
        {
          icon: <CreditCard size={18} />,
          title: "온라인 결제",
          desc: "웹·앱 통합 결제 SDK 제공",
        },
        {
          icon: <QrCode size={18} />,
          title: "QR 결제",
          desc: "간편 스캔 결제 시스템",
        },
        {
          icon: <Settings size={18} />,
          title: "단말기 솔루션",
          desc: "POS·키오스크 결제 단말 통합",
        },
      ],
    },
    {
      title: "고객 지원",
      sub: [
        {
          icon: <LifeBuoy size={18} />,
          title: "도입 안내",
          desc: "5분 만에 시작하는 설치 매뉴얼",
        },
        {
          icon: <MessageSquare size={18} />,
          title: "기술 지원",
          desc: "API 키 발급 및 로그 조회",
        },
        {
          icon: <HelpCircle size={18} />,
          title: "문의하기",
          desc: "도입 및 계약 관련 상담 채널",
        },
      ],
    },
    {
      title: "회사 소개",
      sub: [
        {
          icon: <Users size={18} />,
          title: "기업 개요",
          desc: "혁신적인 결제 인프라를 구축하는 SFIN PAY",
        },
        {
          icon: <Rocket size={18} />,
          title: "비전",
          desc: "기술로 결제의 경계를 허물다",
        },
        {
          icon: <Briefcase size={18} />,
          title: "채용 안내",
          desc: "함께 성장할 인재를 기다립니다",
        },
      ],
    },
    {
      title: "FAQ",
      sub: [
        {
          icon: <CreditCard size={18} />,
          title: "결제 관련",
          desc: "결제 실패, 오류, 한도 관련 문의",
        },
        {
          icon: <ShieldCheck size={18} />,
          title: "정산 관련",
          desc: "입금 일정, 세금계산서, 미수금 등",
        },
        {
          icon: <HelpCircle size={18} />,
          title: "보안 및 정책",
          desc: "데이터 보호 및 법적 준수 안내",
        },
      ],
    },
  ];

  return (
    <>
      {/* 💜 오로라 배경 */}
      <motion.div
        className="fixed top-0 left-0 w-full h-[200px] pointer-events-none z-[90]"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "linear-gradient(120deg, rgba(139,92,246,0.25), rgba(167,139,250,0.25), rgba(109,40,217,0.25))",
          backgroundSize: "300% 300%",
          filter: "blur(60px)",
        }}
      />

      {/* 🧭 Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
          isScrolled
            ? "bg-[#130b1f]/90 backdrop-blur-2xl shadow-[0_0_20px_rgba(139,92,246,0.25)] py-3"
            : "bg-transparent py-6"
        }`}
        onMouseEnter={() => setShowDropdown(true)}
        onMouseLeave={() => {
          setShowDropdown(false);
          setActiveMenu(null);
        }}
      >
        <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-16 relative">
          {/* 로고 */}
          <div className="flex items-center gap-2 cursor-pointer select-none">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#c084fc] via-[#8b5cf6] to-[#6d28d9] blur-[2px]" />
              <div className="absolute inset-[2px] rounded-lg bg-[#0e0717]" />
              <div className="absolute inset-[6px] rounded-md bg-gradient-to-br from-[#c084fc]/70 to-[#8b5cf6]/70 animate-pulse" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              <span className="text-[#c4b5fd]">SFIN</span>
              <span className="text-white ml-1">PAY</span>
            </h1>
          </div>

          {/* 상위 메뉴 */}
          <div
            ref={menuContainerRef}
            className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#e9d5ff]/90"
          >
            {navItems.map((item, i) => (
              <button
                key={i}
                onMouseEnter={() => setActiveMenu(i)}
                className={`flex items-center gap-1 transition ${
                  activeMenu === i
                    ? "text-[#c4b5fd]"
                    : "hover:text-[#c4b5fd] text-[#e9d5ff]/90"
                }`}
              >
                {item.title}
                <ChevronDown size={16} className="mt-[1px]" />
              </button>
            ))}
            <button className="px-5 py-2 rounded-lg font-semibold transition-all duration-500 bg-[#8b5cf6] text-white hover:bg-[#6d28d9] shadow-lg">
              로그인
            </button>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <button
            className="md:hidden text-[#f5f3ff] hover:text-[#c4b5fd] transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* 💠 고급형 메가 드롭다운 (상위 메뉴 폭과 일치) */}
        <AnimatePresence>
          {showDropdown && activeMenu !== null && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="absolute top-[72px] bg-[#1a1230]/95 backdrop-blur-xl border border-[#6d28d9]/30 shadow-[0_8px_24px_rgba(0,0,0,0.3)] rounded-xl py-6 px-8 z-[9999]"
              style={{
                width: dropdownMeta.width || "auto",
                left: dropdownMeta.left || "50%",
              }}
            >
              <div className="grid grid-cols-2 gap-6">
                {navItems[activeMenu].sub.map((sub, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 items-start rounded-lg p-3 hover:bg-[#8b5cf6]/10 transition cursor-pointer"
                  >
                    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-[#8b5cf6]/20 text-[#c4b5fd]">
                      {sub.icon}
                    </div>
                    <div>
                      <h4 className="text-[#f5f3ff] font-semibold text-sm mb-1">
                        {sub.title}
                      </h4>
                      <p className="text-[#e9d5ff]/70 text-xs leading-snug">
                        {sub.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

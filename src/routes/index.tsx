import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, ClipboardList, GraduationCap, Leaf, Menu, MessageCircle, Phone, ShieldCheck, Users, X } from "lucide-react";
import { services } from "@/lib/services";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import office from "../../public/images/office.asset.json";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({ meta: [
    { title: "최 행정연구원 | 행정의 길을 함께 찾습니다" },
    { name: "description", content: "일반행정사, 학술용역, ISO 인증 컨설팅, 면접관, 자치입법 전문강의. 최 행정연구원에서 필요한 업무를 확인하고 상담하세요." },
    { property: "og:title", content: "최 행정연구원 | 행정의 길을 함께 찾습니다" },
    { property: "og:description", content: "복잡한 행정부터 전문적인 연구와 교육까지, 최 행정연구원이 함께합니다." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
});

const icons = [ClipboardList, BookOpen, ShieldCheck, Users, GraduationCap];
const navigation = [{ href: "#about", label: "연구원 소개" }, { href: "#services", label: "주요 업무" }, { href: "#process", label: "상담 안내" }];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div data-testid={ready ? "homepage-ready" : "homepage-loading"}>
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="wordmark" aria-label="최 행정연구원 처음으로"><span className="wordmark-title">최 <span>행정연구원</span></span><span className="wordmark-sub">CHOI ADMINISTRATIVE INSTITUTE</span></a>
          <nav className="desktop-nav" aria-label="주요 메뉴">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <a href="#contact" className="header-contact"><Phone size={15} /> 상담 문의 <ArrowUpRight size={16} /></a>
          <button className="mobile-toggle" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="모바일 메뉴">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>상담 문의</a></nav>}
      </header>
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow"><span className="small-line" /> 당신의 든든한 행정 파트너</p>
            <h1 id="hero-title">복잡한 행정의 길,<br /><span>함께 찾겠습니다.</span></h1>
            <p className="hero-description">작은 궁금증부터 중요한 결정까지.<br />최 행정연구원이 당신의 이야기를 듣고,<br className="mobile-break" /> 필요한 길을 차근차근 안내합니다.</p>
            <div className="hero-buttons"><a className="button-primary" href="#services">주요 업무 살펴보기 <ArrowRight size={18} /></a><a className="text-link" href="#contact">상담 안내 <ArrowUpRight size={17} /></a></div>
            <div className="hero-note"><span className="note-icon"><Leaf size={18} strokeWidth={1.6} /></span><span>전문성에 진심을 더해, 더 가까이 다가갑니다.</span></div>
          </div>
          <div className="hero-visual"><div className="hero-photo-frame"><img src={office.url} alt="햇살과 초록 식물이 어우러진 편안한 상담 공간 이미지" width={1152} height={1440} fetchPriority="high" /></div><div className="photo-badge"><Leaf size={23} strokeWidth={1.4} /><span>신뢰를 바탕으로<br /><strong>함께하는 내일</strong></span></div><span className="photo-caption">A PARTNER FOR YOUR NEXT STEP</span></div>
          <a href="#about" className="scroll-cue" aria-label="연구원 소개로 내려가기"><ArrowDown size={16} /><span>SCROLL TO EXPLORE</span></a>
        </section>
        <section className="values-band" aria-label="연구원의 약속"><div className="container values-grid">{[{ title: "귀 기울이는 상담", text: "당신의 상황을 먼저 이해합니다.", icon: MessageCircle }, { title: "꼼꼼한 업무 안내", text: "필요한 절차를 차근차근 살핍니다.", icon: ClipboardList }, { title: "함께하는 해결 과정", text: "다음 단계까지 함께 고민합니다.", icon: Users }].map(value => <div className="value" key={value.title}><value.icon size={28} strokeWidth={1.4} /><div><h2>{value.title}</h2><p>{value.text}</p></div></div>)}</div></section>
        <section id="services" className="services-section container" aria-labelledby="services-title">
          <div className="section-heading"><div><p className="eyebrow">OUR SERVICES</p><h2 id="services-title">필요한 순간에,<br />맞춤한 전문성으로.</h2></div><p className="section-intro">행정 업무부터 연구, 인증과 교육까지.<br />다양한 분야의 전문 업무를 한곳에서 만나보세요.</p></div>
          <Accordion type="multiple" className="services-grid">{services.map((service, index) => { const Icon = icons[index] ?? ClipboardList; return <AccordionItem value={service.id} key={service.id} className="service-card"><div className="service-card-top"><span className="service-icon"><Icon size={27} strokeWidth={1.45} /></span><span className="service-number">{service.number}</span></div><p className="service-english">{service.english}</p><h3>{service.title}</h3><p className="service-description">{service.description}</p><div className="service-tags">{service.items.map(item => <span key={item}>{item}</span>)}</div><AccordionTrigger className="service-trigger" aria-label={`${service.title} 자세히 보기`}>자세히 보기</AccordionTrigger><AccordionContent className="service-details"><p>{service.details}</p><a className="text-link" href="#contact">이 업무 상담하기 <ArrowUpRight size={16} /></a></AccordionContent></AccordionItem>; })}<div className="service-help"><Leaf size={33} strokeWidth={1.3} /><h3>어디서부터 시작할지<br />고민되시나요?</h3><p>어떤 업무가 필요한지 몰라도 괜찮습니다.<br />함께 첫걸음을 찾아보세요.</p><a href="#contact">상담 안내 확인하기 <ArrowRight size={17} /></a></div></Accordion>
        </section>
        <section id="about" className="about-section" aria-labelledby="about-title"><div className="container about-grid"><div><p className="eyebrow">ABOUT US</p><h2 id="about-title">전문적인 일도,<br /><span>사람을 향해야 하니까.</span></h2></div><div className="about-content"><p className="about-lead">최 행정연구원은 행정과 사람 사이를 잇는<br />가까운 파트너가 되고자 합니다.</p><p>낯선 절차와 어려운 용어 앞에서 막막하지 않도록,<br />의뢰인의 입장에서 생각하고 이해하기 쉽게 안내합니다.<br />일반행정사 업무부터 학술연구, 기업 컨설팅과 전문강의까지<br />필요한 순간에 함께하겠습니다.</p><div className="about-signature"><span>최 행정연구원</span><span>당신의 다음 걸음을 함께합니다.</span></div></div></div></section>
        <section id="process" className="process-section container" aria-labelledby="process-title"><div className="section-heading"><div><p className="eyebrow">HOW WE HELP</p><h2 id="process-title">상담은 편안하게,<br />준비는 꼼꼼하게.</h2></div><p className="section-intro">복잡하게 준비하지 않으셔도 됩니다.<br />궁금한 내용을 정리해 편하게 문의해 주세요.</p></div><div className="process-grid">{[{ n: "01", title: "업무 확인", text: "주요 업무에서 필요한 분야를 살펴봅니다." }, { n: "02", title: "전화 상담", text: "현재 상황과 궁금한 점을 말씀해 주세요." }, { n: "03", title: "진행 방향 안내", text: "필요한 자료와 업무 진행 범위를 협의합니다." }].map(step => <div className="process-step" key={step.n}><span className="step-number">{step.n}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div><p className="process-note"><Check size={15} /> 관련 서류가 있다면 미리 준비해 주시면 상담에 도움이 됩니다.</p></section>
        <section id="contact" className="contact-section container" aria-labelledby="contact-title"><div className="contact-box"><div><p className="eyebrow">LET’S TALK</p><h2 id="contact-title">혼자 고민하지 마세요.<br />함께 이야기 나눠요.</h2><p>필요한 행정 업무와 궁금한 점을 편안하게 상담하세요.</p></div><div className="contact-info"><span className="contact-icon"><Phone size={26} strokeWidth={1.5} /></span><h3>전화 상담 안내</h3><p>상담 연락처 준비 중</p><span className="contact-pending">정확한 연락처가 확인되면 안내해 드립니다.</span></div></div></section>
      </main>
      <footer className="site-footer"><div className="container"><div className="footer-top"><div><p className="footer-name">최 행정연구원</p><p className="footer-description">행정의 길을 함께 찾는, 당신의 든든한 파트너.</p></div><nav aria-label="하단 메뉴">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav></div><div className="footer-bottom"><p>© 2026 최 행정연구원. All rights reserved.</p><span>전문성에 진심을 더합니다.</span><a href="#" aria-label="페이지 맨 위로">맨 위로 <ArrowUpRight size={14} /></a></div></div></footer>
    </div>
  );
}

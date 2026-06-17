"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Language = { code: string; label: string };
type LanguageSection = { title: string; deck: string; items: Language[] };

const sections: LanguageSection[] = [
  { title: "Europe", deck: "유럽 산업과 문화 뉴스를 읽는 언어", items: [{ code: "german", label: "독일어" }, { code: "french", label: "프랑스어" }, { code: "italian", label: "이탈리아어" }, { code: "portuguese", label: "포르투갈어" }, { code: "spanish", label: "스페인어" }] },
  { title: "Asia", deck: "아시아 주요 이슈를 이해하는 언어", items: [{ code: "japanese", label: "일본어" }, { code: "chinese", label: "중국어" }, { code: "vietnamese", label: "베트남어" }, { code: "indonesian", label: "인도네시아어" }, { code: "arabic", label: "아랍어" }] },
  { title: "Global", deck: "국제 뉴스의 공용어와 확장 언어", items: [{ code: "english", label: "영어" }, { code: "russian", label: "러시아어" }] },
];
const allLanguages: Language[] = sections.flatMap((section) => section.items);
const features = [
  ["뉴스로 시작", "오늘의 국제 이슈를 쉬운 외국어 기사로 읽으며 학습을 시작합니다."],
  ["표현으로 확장", "기사에 나온 단어와 표현을 예문, 해석, 퀴즈로 바로 확인합니다."],
  ["맥락으로 완성", "뉴스 배경과 문화/시사 상식까지 함께 제공해 이해가 오래 남습니다."],
];
const plans = [["주 2회", "화 · 목", "예상 가격 12,900원", "가볍게 시작하는 정기 뉴스 학습 루틴"], ["주 3회", "월 · 수 · 금", "예상 가격 15,900원", "뉴스 흐름을 꾸준히 따라가는 프리미엄 에디션"]];
const values = [["12개", "영어·일본어·독일어 등 지원 언어"], ["A1~C1", "초급부터 고급까지 레벨별 에디션"], ["주 2/3회", "선택 가능한 발행 리듬"], ["뉴스+퀴즈", "표현·단어·배경지식까지 구성"]];

export default function Home() {
  const [selected, setSelected] = useState("");
  const selectedLabel = useMemo(() => allLanguages.find((language) => language.code === selected)?.label, [selected]);
  return <main className="page-shell">
    <header className="masthead"><div><div className="logo">Mini News Times</div><div className="sublogo">미니 뉴스 학습지</div></div><p className="mast-note">12개 언어로 읽는 세계 뉴스 학습지. 출시 전 수요조사용 프리뷰입니다.</p></header>
    <section className="hero">
      <div className="hero-copy"><p className="kicker">12 Languages · World News · Level-Based</p><h1 className="hero-title">12개 언어로 읽는<br/><em>오늘의 세계 뉴스</em></h1><p className="hero-desc">세계의 주요 이슈를 내 수준에 맞는 외국어로 읽고, 표현·단어·배경지식·퀴즈까지 한 장의 학습지로 익힙니다.</p><div className="value-strip">{values.map(([number, label]) => <div className="value-item" key={number}><strong>{number}</strong><span>{label}</span></div>)}</div><div className="actions">{selected ? <Link className="btn primary" href={`/sample?lang=${selected}`}>{selectedLabel} 샘플 보기</Link> : <a className="btn primary" href="#languages">언어 선택하고 샘플 보기</a>}<a className="btn" href="#">사전 신청하기</a></div></div>
      <PreviewMockup />
    </section>
    <section className="section" id="languages"><div className="section-grid"><div><p className="kicker">Choose Your Language</p><h2 className="section-title">먼저 배우고 싶은 언어를 고르세요</h2><p className="section-desc">언어를 선택하면 이 자리에서 바로 샘플 보기 버튼이 활성화됩니다. 다시 위로 올라갈 필요 없이 곧바로 선택한 언어의 샘플로 이동할 수 있습니다.</p></div><div><div className="language-board">{sections.map((section) => <section className="lang-section" key={section.title}><div className="lang-head"><h3>{section.title}</h3><p>{section.deck}</p></div><div className="lang-list">{section.items.map((language) => <button className={`lang-chip ${selected === language.code ? "selected" : ""}`} key={language.code} onClick={() => setSelected(language.code)}><span><span className="lang-name">{language.label}</span><span className="lang-key"> {language.code}</span></span><span className="dot" /></button>)}</div></section>)}</div><div className="language-action">{selected ? <p><strong>{selectedLabel}</strong> 에디션이 선택되었습니다. A1 샘플 학습지를 바로 확인해보세요.</p> : <p><strong>12개 언어</strong> 중 하나를 선택하면 샘플 보기 버튼이 바로 활성화됩니다.</p>}{selected ? <Link className="btn primary" href={`/sample?lang=${selected}`}>{selectedLabel} 샘플 보기</Link> : <button className="btn disabled" disabled>선택한 언어 샘플 보기</button>}</div></div></div></section>
    <section className="section"><p className="kicker">Why Mini News Times</p><div className="feature-grid">{features.map(([title, body], index) => <article className="feature" key={title}><span className="feature-num">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="section"><div className="price-wrap"><div><p className="kicker">Subscription Preview</p><h2 className="section-title">정기 구독처럼 받아보는 뉴스 학습지</h2><p className="section-desc">가격은 확정 전 예상 가격입니다. 실제 결제, 로그인, 관리자 기능은 포함하지 않았습니다.</p></div><div className="price-grid">{plans.map(([freq, days, price, note]) => <article className="plan" key={freq}><h3>{freq}</h3><p className="days">{days}</p><p className="price">{price}</p><p>{note}</p></article>)}</div></div><div className="actions bottom-cta">{selected ? <Link className="btn accent" href={`/sample?lang=${selected}`}>선택한 언어 샘플 보기</Link> : <a className="btn accent" href="#languages">관심 언어 선택하고 샘플 보기</a>}<a className="btn" href="#">사전 신청하기</a></div></section>
  </main>;
}

function PreviewMockup() {
  return <aside className="preview" aria-label="Mini News Times sample preview"><div className="preview-paper"><div className="preview-top"><div><p className="kicker">German A1 · Sample</p><h2 className="preview-title">Tesla startet neuen Robotaxi-Service</h2></div><div className="level-mark">A1</div></div><div className="preview-meta"><span>Vocabulary 5</span><span>Expression 1</span><span>Quiz 3</span><span>News Background</span></div><div className="preview-body"><div className="german-lines"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p></div><dl className="context-box"><p className="kicker">Learning Path</p><dt>Words</dt><dd>der Dienst — 서비스</dd><dt>Insight</dt><dd>Cultural Insight · 뉴스 배경</dd></dl></div><div className="composition-list"><span>One-line Summary</span><span>Sentence Translation</span><span>Article Expressions</span><span>Cultural Insight</span></div><div className="quiz-strip"><p className="kicker">Quiz</p><strong>Tesla startet was?</strong><span>① Robotaxi-Service ② Schule ③ Zug</span></div></div></aside>;
}

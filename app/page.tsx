"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Language = {
  code: string;
  label: string;
};

type LanguageSection = {
  title: string;
  deck: string;
  items: Language[];
};

const sections: LanguageSection[] = [
  { title: "Europe", deck: "유럽 산업, 정치, 문화 뉴스를 읽는 언어", items: [{ code: "german", label: "독일어" }, { code: "french", label: "프랑스어" }, { code: "italian", label: "이탈리아어" }, { code: "portuguese", label: "포르투갈어" }, { code: "spanish", label: "스페인어" }] },
  { title: "Asia", deck: "아시아 주요 이슈와 생활권을 이해하는 언어", items: [{ code: "japanese", label: "일본어" }, { code: "chinese", label: "중국어" }, { code: "vietnamese", label: "베트남어" }, { code: "indonesian", label: "인도네시아어" }, { code: "arabic", label: "아랍어" }] },
  { title: "Global", deck: "국제 뉴스의 공용어와 확장 언어", items: [{ code: "english", label: "영어" }, { code: "russian", label: "러시아어" }] },
];
const allLanguages: Language[] = sections.flatMap((section) => section.items);
const features = [
  ["뉴스를 읽는다", "세계의 주요 이슈를 쉬운 외국어 기사로 먼저 읽습니다. 문장은 짧게, 맥락은 깊게 다룹니다."],
  ["표현을 배운다", "단어 암기가 아니라 기사에서 반복되는 핵심 표현과 문장 구조를 익힙니다."],
  ["세상을 이해한다", "배경 설명과 시사 상식으로 언어 너머의 맥락까지 함께 쌓습니다."],
];
const plans = [["주 2회", "화 · 목", "예상 가격 12,900원", "처음 시작하는 독자를 위한 부담 없는 국제 뉴스 루틴"], ["주 3회", "월 · 수 · 금", "예상 가격 15,900원", "주요 이슈의 흐름을 놓치지 않는 정기 에디션"]];

export default function Home() {
  const [selected, setSelected] = useState("");
  const selectedLabel = useMemo(() => allLanguages.find((language) => language.code === selected)?.label, [selected]);
  return <main className="page-shell">
    <header className="masthead">
      <div><div className="logo">Mini News Times</div><div className="sublogo">미니 뉴스 학습지</div></div>
      <p className="mast-note">A forthcoming premium language newspaper for readers who want to learn from the news.</p>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <p className="kicker">Founding Preview Edition</p>
        <h1 className="hero-title">읽고 끝나는 뉴스가 아닌,<br/><em>배우는 뉴스</em></h1>
        <p className="hero-desc">세계의 주요 이슈를 내 수준에 맞는 외국어 학습지로 받아보세요.</p>
        <div className="actions">
          {selected ? <Link className="btn primary" href={`/sample?lang=${selected}`}>{selectedLabel} 샘플 보기</Link> : <button className="btn disabled" disabled>샘플 보기</button>}
          <a className="btn" href="#">사전 신청하기</a>
        </div>
      </div>
      <PreviewMockup />
    </section>

    <section className="section" id="languages">
      <div className="section-grid">
        <div><p className="kicker">Choose Your Edition</p><h2 className="section-title">내 언어가 있는<br/>신문 섹션</h2><p className="section-desc">관심 언어를 선택하면 해당 언어의 A1 샘플 에디션으로 이동할 수 있습니다. 섹션을 고르듯 정돈된 언어 목록에서 첫 에디션을 선택하세요.</p></div>
        <div className="language-board">{sections.map((section) => <section className="lang-section" key={section.title}><div className="lang-head"><h3>{section.title}</h3><p>{section.deck}</p></div><div className="lang-list">{section.items.map((language) => <button className={`lang-chip ${selected === language.code ? "selected" : ""}`} key={language.code} onClick={() => setSelected(language.code)}><span><span className="lang-name">{language.label}</span><span className="lang-key"> {language.code}</span></span><span className="dot" /></button>)}</div></section>)}</div>
      </div>
    </section>

    <section className="section"><p className="kicker">The Method</p><div className="feature-grid">{features.map(([title, body], index) => <article className="feature" key={title}><span className="feature-num">{index + 1}</span><h3>{title}</h3><p>{body}</p>{index < 2 && <div className="arrow">↓</div>}</article>)}</div></section>

    <section className="section"><div className="price-wrap"><div><p className="kicker">Subscription Draft</p><h2 className="section-title">신문 구독처럼<br/>명확한 발행 리듬</h2><p className="section-desc">가격은 수요조사 단계의 예상 가격입니다. 실제 결제 기능은 포함하지 않았습니다.</p></div><div className="price-grid">{plans.map(([freq, days, price, note]) => <article className="plan" key={freq}><h3>{freq}</h3><p className="days">{days}</p><p className="price">{price}</p><p>{note}</p></article>)}</div></div><div className="actions bottom-cta">{selected ? <Link className="btn accent" href={`/sample?lang=${selected}`}>관심 언어 선택하고 샘플 보기</Link> : <a className="btn accent" href="#languages">관심 언어 선택하고 샘플 보기</a>}<a className="btn" href="#">사전 신청하기</a></div></section>
  </main>;
}

function PreviewMockup() {
  return <aside className="preview" aria-label="Mini News Times sample preview"><div className="preview-paper"><div className="preview-top"><div><p className="kicker">German A1</p><h2 className="preview-title">Tesla startet neuen Robotaxi-Service</h2></div><div className="level-mark">A1</div></div><div className="preview-meta"><span>3 min read</span><span>Vocabulary 5</span><span>Expression 1</span><span>Quiz 3</span></div><div className="preview-body"><div className="german-lines"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p></div><dl className="context-box"><p className="kicker">Words in Context</p><dt>der Dienst</dt><dd>서비스</dd><dt>sicher</dt><dd>안전한</dd></dl></div><div className="quiz-strip"><p className="kicker">Quiz</p><strong>Tesla startet was?</strong><span>① Robotaxi-Service ② Schule ③ Zug</span></div></div></aside>;
}

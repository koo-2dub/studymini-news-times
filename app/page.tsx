"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

const sections = [
  { title: "Europe", deck: "유럽 정치·산업·문화의 언어", items: [["german", "독일어"], ["french", "프랑스어"], ["italian", "이탈리아어"], ["portuguese", "포르투갈어"], ["spanish", "스페인어"]] },
  { title: "Asia", deck: "아시아 주요 이슈를 읽는 관점", items: [["japanese", "일본어"], ["chinese", "중국어"], ["vietnamese", "베트남어"], ["indonesian", "인도네시아어"], ["arabic", "아랍어"]] },
  { title: "Global", deck: "국제 뉴스의 공용어와 확장 언어", items: [["english", "영어"], ["russian", "러시아어"]] },
] as const;
const allLanguages = sections.flatMap((section) => section.items);
const flow = [
  ["뉴스를 읽는다", "세계의 주요 이슈를 쉬운 외국어 기사로 먼저 읽습니다. 문장은 짧게, 맥락은 깊게 다룹니다."],
  ["표현을 배운다", "단어 암기가 아니라 기사에서 반복되는 핵심 표현과 문장 구조를 익힙니다."],
  ["세상을 이해한다", "배경 설명과 시사 상식으로 언어 너머의 맥락까지 함께 쌓습니다."],
];

export default function Home() {
  const [selected, setSelected] = useState("");
  const selectedLabel = useMemo(() => allLanguages.find(([key]) => key === selected)?.[1], [selected]);
  return <main className="min-h-screen px-4 py-5 md:px-8 lg:px-12">
    <header className="mx-auto max-w-7xl border-b-4 border-double border-[var(--ink)] pb-5">
      <div className="flex items-end justify-between gap-4">
        <div><p className="serif text-4xl font-black leading-none tracking-[-.04em] md:text-6xl">Mini News Times</p><p className="mt-2 text-xs font-bold tracking-[.38em] text-[var(--muted)]">미니 뉴스 학습지</p></div>
        <p className="hidden max-w-xs text-right text-sm leading-6 text-[var(--muted)] md:block">A forthcoming language newspaper for readers who want to learn from the news.</p>
      </div>
    </header>

    <section className="mx-auto grid max-w-7xl gap-8 border-b border-[var(--ink)] py-8 lg:grid-cols-[1.05fr_.95fr] lg:py-12">
      <div className="flex flex-col justify-between border-b border-[var(--hairline)] pb-8 lg:border-b-0 lg:border-r lg:pr-10">
        <div>
          <p className="kicker">Founding Preview Edition</p>
          <h1 className="serif mt-5 max-w-4xl text-[4.1rem] font-black leading-[.88] tracking-[-.07em] md:text-[7.5rem] lg:text-[8.4rem]">읽고 끝나는 뉴스가 아닌,<br/><span className="italic decoration-[var(--orange)] decoration-4 underline-offset-8">배우는 뉴스</span></h1>
          <p className="mt-7 max-w-xl text-xl leading-9 text-[var(--muted)] md:text-2xl">세계의 주요 이슈를<br className="hidden sm:block"/>내 수준에 맞는 외국어 학습지로 받아보세요.</p>
        </div>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {selected ? <Link href={`/sample?lang=${selected}`} className="btn btn-dark">{selectedLabel} 샘플 보기</Link> : <button className="btn btn-disabled" disabled>샘플 보기</button>}
          <a href="#" className="btn">사전 신청하기</a>
        </div>
      </div>

      <aside className="relative mx-auto w-full max-w-xl rotate-0 lg:rotate-1">
        <div className="border border-[var(--ink)] bg-[var(--cream)] p-5 shadow-[14px_14px_0_rgba(18,16,13,.16)] md:p-7">
          <div className="flex items-start justify-between border-b-4 border-double border-[var(--ink)] pb-4"><div><p className="kicker">German A1</p><h2 className="serif mt-2 text-4xl font-black leading-none">Tesla startet neuen Robotaxi-Service</h2></div><span className="serif text-5xl font-black text-[var(--orange)]">A1</span></div>
          <div className="grid grid-cols-4 border-b border-[var(--hairline)] py-3 text-center text-xs font-bold uppercase tracking-wider text-[var(--muted)]"><span>3 min read</span><span>Vocabulary 5</span><span>Expression 1</span><span>Quiz 3</span></div>
          <div className="grid gap-5 pt-5 md:grid-cols-[1.2fr_.8fr]">
            <div className="space-y-3 text-lg leading-8"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p></div>
            <div className="border-l border-[var(--hairline)] pl-4"><p className="kicker">Words in Context</p><dl className="mt-3 space-y-3 text-sm"><div><dt className="serif text-xl font-bold">der Dienst</dt><dd className="text-[var(--muted)]">서비스 · Der Dienst ist neu.</dd></div><div><dt className="serif text-xl font-bold">sicher</dt><dd className="text-[var(--muted)]">안전한 · Der Test soll sicher sein.</dd></div></dl></div>
          </div>
          <div className="mt-5 border-t border-[var(--hairline)] pt-4"><p className="kicker">Quiz</p><p className="mt-2 font-bold">Tesla는 무엇을 새로 시작하나요?</p><p className="mt-1 text-sm text-[var(--muted)]">① Robotaxi-Service ② 새로운 학교 ③ 기차 노선</p></div>
        </div>
      </aside>
    </section>

    <section id="languages" className="mx-auto max-w-7xl border-b border-[var(--ink)] py-10">
      <div className="grid gap-5 md:grid-cols-[.6fr_1.4fr]"><div><p className="kicker">Choose Your Edition</p><h2 className="serif mt-2 text-4xl font-black md:text-5xl">내 언어가 있는<br/>신문 섹션</h2><p className="mt-4 leading-7 text-[var(--muted)]">관심 언어를 선택하면 해당 언어의 A1 샘플 에디션으로 이동할 수 있습니다.</p></div>
        <div className="grid gap-4 lg:grid-cols-3">{sections.map((section) => <section key={section.title} className="border-y border-[var(--ink)] bg-[rgba(255,255,255,.18)] py-4"><div className="px-4"><h3 className="serif text-3xl font-black">{section.title}</h3><p className="mt-1 min-h-10 text-sm leading-5 text-[var(--muted)]">{section.deck}</p></div><div className="mt-4 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)]">{section.items.map(([key, label]) => <button key={key} onClick={() => setSelected(key)} className={`group flex w-full items-center justify-between px-4 py-4 text-left transition ${selected === key ? "bg-[var(--ink)] text-white" : "hover:bg-[var(--cream)]"}`}><span><span className="serif text-2xl font-bold">{label}</span><span className="ml-3 text-xs uppercase tracking-[.18em] opacity-55">{key}</span></span><span className={`h-3 w-3 rounded-full border ${selected === key ? "border-[var(--orange)] bg-[var(--orange)]" : "border-[var(--muted)] group-hover:bg-[var(--orange)]"}`}/></button>)}</div></section>)}</div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl border-b border-[var(--ink)] py-12"><p className="kicker">The Method</p><div className="mt-5 grid gap-6 md:grid-cols-3">{flow.map(([title, body], index) => <article key={title} className="relative border-t-4 border-double border-[var(--ink)] pt-5"><span className="serif absolute right-0 top-3 text-7xl font-black text-[rgba(18,16,13,.08)]">{index + 1}</span><h3 className="serif text-4xl font-black">{title}</h3><p className="mt-5 text-lg leading-8 text-[var(--muted)]">{body}</p>{index < 2 && <p className="mt-6 text-3xl text-[var(--orange)]">↓</p>}</article>)}</div></section>

    <section className="mx-auto max-w-7xl py-12"><div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><div><p className="kicker">Subscription Draft</p><h2 className="serif mt-2 text-5xl font-black">신문 구독처럼<br/>명확한 발행 리듬</h2></div><div className="grid gap-5 md:grid-cols-2">{[["주 2회", "화 · 목", "예상 가격 12,900원", "가볍게 시작하는 국제 뉴스 루틴"], ["주 3회", "월 · 수 · 금", "예상 가격 15,900원", "뉴스 흐름을 놓치지 않는 정기 에디션"]].map(([freq, days, price, note]) => <article key={freq} className="border border-[var(--ink)] bg-[var(--cream)] p-6 shadow-[8px_8px_0_rgba(18,16,13,.12)]"><p className="serif text-5xl font-black">{freq}</p><p className="mt-4 border-y border-[var(--hairline)] py-3 text-xl font-bold">{days}</p><p className="mt-5 text-2xl font-black text-[var(--orange)]">{price}</p><p className="mt-3 leading-7 text-[var(--muted)]">{note}</p></article>)}</div></div><div className="mt-10 flex flex-col gap-3 sm:flex-row">{selected ? <Link href={`/sample?lang=${selected}`} className="btn btn-orange">관심 언어 선택하고 샘플 보기</Link> : <a href="#languages" className="btn btn-orange">관심 언어 선택하고 샘플 보기</a>}<a href="#" className="btn">사전 신청하기</a></div></section>
  </main>;
}

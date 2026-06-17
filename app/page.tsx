"use client";
import Link from "next/link";
import { useState } from "react";

const languages = [
  ["english", "영어"], ["japanese", "일본어"], ["chinese", "중국어"], ["spanish", "스페인어"],
  ["french", "프랑스어"], ["german", "독일어"], ["italian", "이탈리아어"], ["portuguese", "포르투갈어"],
  ["russian", "러시아어"], ["vietnamese", "베트남어"], ["indonesian", "인도네시아어"], ["arabic", "아랍어"],
] as const;

const features = ["뉴스로 배우는 외국어", "뉴스 배경까지 함께 이해", "단어보다 표현 중심 학습", "초급부터 고급까지 선택 가능", "읽기, 어휘, 표현, 시사 상식을 함께 학습"];

export default function Home() {
  const [selected, setSelected] = useState<string>("");
  const selectedLabel = languages.find(([key]) => key === selected)?.[1];
  return <main className="paper min-h-screen px-5 py-6 md:px-10 lg:px-16">
    <header className="mx-auto flex max-w-6xl items-start justify-between border-b border-[var(--ink)] pb-5">
      <div><p className="serif text-3xl font-bold tracking-tight">Mini News Times</p><p className="mt-1 text-sm tracking-[.28em] text-[var(--muted)]">미니 뉴스 학습지</p></div>
      <a href="#" className="hidden border border-[var(--ink)] px-4 py-2 text-sm font-semibold md:block">사전 신청하기</a>
    </header>

    <section className="mx-auto grid max-w-6xl gap-10 border-b border-[var(--line)] py-12 lg:grid-cols-[1.15fr_.85fr] lg:py-16">
      <div>
        <p className="mb-4 text-sm font-bold uppercase tracking-[.35em] text-[var(--orange)]">Coming Editorial Learning Service</p>
        <h1 className="serif text-5xl font-bold leading-[1.05] md:text-7xl">읽고 끝나는 뉴스가 아닌,<br/>배우는 뉴스</h1>
        <p className="mt-6 max-w-2xl text-xl leading-8 text-[var(--muted)]">세계의 주요 이슈를 내 수준에 맞는 외국어 학습지로 받아보세요.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {selected ? <Link href={`/sample?lang=${selected}`} className="bg-[var(--ink)] px-6 py-4 text-center font-bold text-white">{selectedLabel} 샘플 보기</Link> : <button disabled className="cursor-not-allowed border border-[var(--line)] px-6 py-4 font-bold text-[var(--muted)]">샘플 보기</button>}
          <a href="#" className="border border-[var(--ink)] px-6 py-4 text-center font-bold">사전 신청하기</a>
        </div>
      </div>
      <aside className="border-y border-[var(--ink)] py-5">
        <h2 className="serif text-2xl font-bold">언어 선택</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">신문 섹션을 고르듯, 첫 샘플 언어를 선택하세요.</p>
        <div className="mt-5 grid grid-cols-2 border-t border-[var(--line)] sm:grid-cols-3 lg:grid-cols-2">
          {languages.map(([key, label]) => <button key={key} onClick={() => setSelected(key)} className={`border-b border-[var(--line)] px-3 py-4 text-left font-semibold ${selected===key ? "bg-[var(--ink)] text-white" : "hover:bg-white/45"}`}><span className="serif text-lg">{label}</span><span className="block text-xs uppercase tracking-widest opacity-70">{key}</span></button>)}
        </div>
      </aside>
    </section>

    <section className="mx-auto max-w-6xl border-b border-[var(--ink)] py-10">
      <h2 className="serif mb-6 text-3xl font-bold">Service Notes</h2>
      <div className="grid gap-0 border-t border-[var(--line)] md:grid-cols-5">{features.map((f,i)=><article className="border-b border-[var(--line)] py-5 md:border-r md:px-4" key={f}><p className="text-xs text-[var(--orange)]">0{i+1}</p><h3 className="serif mt-2 text-xl font-bold">{f}</h3></article>)}</div>
    </section>

    <section className="mx-auto grid max-w-6xl gap-8 border-b border-[var(--line)] py-10 md:grid-cols-2">
      {[['주 2회','화 · 목','예상 가격 12,900원'],['주 3회','월 · 수 · 금','예상 가격 15,900원']].map(([a,b,c])=><div key={a} className="border-l-4 border-[var(--ink)] pl-5"><p className="serif text-4xl font-bold">{a}</p><p className="mt-3 text-lg text-[var(--muted)]">{b}</p><p className="mt-5 inline-block border-t border-[var(--line)] pt-3 font-bold">{c}</p></div>)}
    </section>

    <footer className="mx-auto flex max-w-6xl flex-col gap-3 py-10 sm:flex-row">
      {selected ? <Link href={`/sample?lang=${selected}`} className="bg-[var(--orange)] px-6 py-4 text-center font-bold text-white">관심 언어 선택하고 샘플 보기</Link> : <button disabled className="border border-[var(--line)] px-6 py-4 font-bold text-[var(--muted)]">관심 언어 선택하고 샘플 보기</button>}
      <a href="#" className="border border-[var(--ink)] px-6 py-4 text-center font-bold">사전 신청하기</a>
    </footer>
  </main>;
}

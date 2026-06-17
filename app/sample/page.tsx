import Link from "next/link";
import type { ReactNode } from "react";

const languageNames: Record<string, string> = { english:"영어", japanese:"일본어", chinese:"중국어", spanish:"스페인어", french:"프랑스어", german:"독일어", italian:"이탈리아어", portuguese:"포르투갈어", russian:"러시아어", vietnamese:"베트남어", indonesian:"인도네시아어", arabic:"아랍어" };
const vocab = [["startet", "시작한다", "Tesla startet einen neuen Service."], ["der Dienst", "서비스", "Der Dienst ist neu."], ["die Stadt", "도시", "Die Stadt ist groß."], ["fahren", "가다, 운전하다", "Die Autos fahren ohne Fahrer."], ["der Fahrgast", "승객", "Der Fahrgast sitzt im Auto."], ["sicher", "안전한", "Der Test soll sicher sein."]];
const quiz = [["Tesla는 무엇을 새로 시작하나요?", ["Robotaxi-Service", "새로운 학교", "독일 기차 노선"], 0], ["der Dienst의 뜻은 무엇인가요?", ["서비스", "도시", "가격"], 0], ["‘wichtig für die Zukunft’의 자연스러운 뜻은?", ["미래에 중요한", "오늘만 빠른", "가격이 높은"], 0]] as const;

export default async function Sample({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const key = lang && languageNames[lang] ? lang : "german";
  const name = languageNames[key];
  return <main className="min-h-screen px-4 py-5 md:px-8 lg:px-12">
    <header className="mx-auto max-w-6xl border-b-4 border-double border-[var(--ink)] pb-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><Link href="/" className="serif text-4xl font-black tracking-[-.04em] md:text-6xl">Mini News Times</Link><p className="mt-2 text-xs font-bold tracking-[.38em] text-[var(--muted)]">미니 뉴스 학습지</p></div><div className="grid grid-cols-2 gap-x-6 gap-y-2 border-y border-[var(--hairline)] py-3 text-sm md:grid-cols-4"><b>{name} A1</b><span>2026.06.17</span><span>7~10분</span><span>A1 초급</span></div></div>
    </header>

    <article className="mx-auto max-w-6xl py-8">
      <section className="grid gap-8 border-b border-[var(--ink)] pb-8 lg:grid-cols-[1.2fr_.8fr]"><div><p className="kicker">오늘의 뉴스</p><h1 className="serif mt-3 text-5xl font-black leading-[.95] tracking-[-.05em] md:text-7xl">Tesla startet neuen Robotaxi-Service</h1><div className="mt-7 columns-1 gap-8 space-y-4 text-2xl leading-10 lg:columns-2"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p><p>Viele Menschen testen den Dienst.</p><p>Tesla sagt: Das ist wichtig für die Zukunft.</p></div>{key !== "german" && <p className="mt-6 border-l-4 border-[var(--orange)] bg-[rgba(255,255,255,.25)] p-4 text-sm leading-6 text-[var(--muted)]">현재 {name} 샘플은 준비 중입니다. 전체 학습지 경험을 확인할 수 있도록 독일어 A1 완성 샘플을 임시 표시합니다.</p>}</div><aside className="border-y border-[var(--ink)] py-5"><p className="kicker">Edition Index</p><div className="mt-4 grid grid-cols-3 gap-3 text-center"><Stat n="5" label="Words"/><Stat n="1" label="Expression"/><Stat n="3" label="Quiz"/></div><p className="mt-6 text-lg leading-8 text-[var(--muted)]">신문 기사처럼 읽고, 학습지처럼 남도록 구성한 프리뷰 에디션입니다.</p></aside></section>

      <div className="grid gap-0 lg:grid-cols-[.72fr_1.28fr]"><nav className="hidden border-r border-[var(--hairline)] pr-8 pt-8 lg:block"><p className="kicker">In This Issue</p><ol className="serif mt-4 space-y-3 text-xl font-bold"><li>한 줄 요약</li><li>뉴스 배경</li><li>왜 중요한가</li><li>핵심 단어</li><li>오늘의 표현</li><li>문장 해석</li><li>퀴즈와 상식</li></ol></nav><div className="lg:pl-8">
        <Block title="한 줄 요약"><p>Tesla가 운전자 없이 승객을 태우는 Robotaxi 서비스를 새로 시작하며 자율주행 경쟁이 다시 주목받고 있습니다.</p></Block>
        <Block title="뉴스 배경"><p>Robotaxi는 사람이 직접 운전하지 않아도 승객을 목적지까지 데려다주는 택시형 자율주행 서비스입니다. Tesla는 전기차와 배터리, 자율주행 기술로 알려진 미국 자동차 회사입니다. 이 서비스는 자동차가 ‘소유하는 물건’에서 ‘이동을 제공하는 서비스’로 바뀔 수 있다는 점을 보여줍니다.</p></Block>
        <Block title="왜 중요한가"><p>자율주행 택시는 교통비, 운전 일자리, 도시 이동 방식에 영향을 줄 수 있습니다. 동시에 안전성, 규제, 사고 책임 같은 현실적인 문제가 남아 있어 각국 정부와 자동차 업계가 주의 깊게 보고 있습니다.</p></Block>
        <Block title="핵심 단어"><div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">{vocab.map(([word, meaning, example]) => <div className="grid gap-2 py-4 md:grid-cols-[.8fr_.7fr_1.5fr]" key={word}><b className="serif text-2xl">{word}</b><span className="font-bold">{meaning}</span><span className="text-[var(--muted)]">{example}</span></div>)}</div></Block>
        <Block title="오늘의 표현"><div className="border-l-4 border-[var(--ink)] pl-5"><p className="serif text-3xl font-black">wichtig für die Zukunft</p><p className="mt-3">뜻: 미래에 중요한</p><p className="mt-3 text-[var(--muted)]">예문: Robotaxis sind wichtig für die Zukunft.</p><p>해석: 로보택시는 미래에 중요합니다.</p></div></Block>
        <Block title="원문 문장 해석"><ul className="space-y-4"><li><b>Die Autos fahren in einer Stadt.</b><br/>그 자동차들은 한 도시에서 운행합니다.</li><li><b>Ein Fahrer sitzt nicht im Auto.</b><br/>운전자는 자동차 안에 앉아 있지 않습니다.</li><li><b>Viele Menschen testen den Dienst.</b><br/>많은 사람들이 그 서비스를 시험해 봅니다.</li></ul></Block>
        <Block title="실제 기사 표현"><ul className="list-disc space-y-2 pl-5"><li><b>einen Dienst starten</b>: 서비스를 시작하다</li><li><b>in einer Testphase sein</b>: 시험 단계에 있다</li><li><b>Fragen zur Sicherheit aufwerfen</b>: 안전성에 대한 의문을 제기하다</li></ul></Block>
        <Block title="퀴즈"><div className="space-y-6">{quiz.map(([question, options, answer], index) => <div className="border-t border-[var(--hairline)] pt-4" key={question}><p className="font-black">{index + 1}. {question}</p><ol className="mt-2 grid gap-2 md:grid-cols-3">{options.map((option, optionIndex) => <li className={`border px-3 py-2 ${optionIndex === answer ? "border-[var(--orange)] text-[var(--orange)]" : "border-[var(--hairline)] text-[var(--muted)]"}`} key={option}>{option}</li>)}</ol></div>)}</div></Block>
        <Block title="문화/시사 상식"><ul className="list-disc space-y-2 pl-5"><li>유럽 도시는 보행자, 자전거, 대중교통 비중이 높아 자율주행차 도입 기준이 까다로운 편입니다.</li><li>자동차 산업은 전기차 경쟁을 넘어 소프트웨어와 이동 서비스 경쟁으로 확장되고 있습니다.</li><li>독일은 전통적인 자동차 강국이어서 자율주행 기술 변화가 산업 전체의 중요한 관심사입니다.</li></ul></Block>
      </div></div>
    </article>
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 border-t border-[var(--ink)] py-8 sm:flex-row"><a href="#" className="btn btn-dark">나도 받아보고 싶어요</a><Link href="/" className="btn">다른 언어 샘플 보기</Link></footer>
  </main>;
}
function Stat({ n, label }: { n: string; label: string }) { return <div className="border border-[var(--hairline)] bg-[var(--cream)] p-3"><p className="serif text-4xl font-black">{n}</p><p className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">{label}</p></div>; }
function Block({ title, children }: { title: string; children: ReactNode }) { return <section className="border-b border-[var(--hairline)] py-8"><h2 className="serif mb-5 text-4xl font-black tracking-[-.03em]">{title}</h2><div className="text-lg leading-8 text-[var(--ink)]">{children}</div></section>; }

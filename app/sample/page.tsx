import Link from "next/link";

const languageNames: Record<string, string> = { english:"영어", japanese:"일본어", chinese:"중국어", spanish:"스페인어", french:"프랑스어", german:"독일어", italian:"이탈리아어", portuguese:"포르투갈어", russian:"러시아어", vietnamese:"베트남어", indonesian:"인도네시아어", arabic:"아랍어" };
const vocab = [
  ["startet", "시작한다", "Tesla startet einen neuen Service."], ["der Dienst", "서비스", "Der Dienst ist neu."], ["die Stadt", "도시", "Die Stadt ist groß."], ["fahren", "가다, 운전하다", "Die Autos fahren ohne Fahrer."], ["der Fahrgast", "승객", "Der Fahrgast sitzt im Auto."], ["sicher", "안전한", "Der Test soll sicher sein."]
];
const quiz = [
  ["Tesla는 무엇을 새로 시작하나요?", ["Robotaxi-Service", "새로운 학교", "독일 기차 노선"], 0],
  ["der Dienst의 뜻은 무엇인가요?", ["서비스", "도시", "가격"], 0],
  ["문장 ‘Das ist wichtig für die Zukunft.’에서 für die Zukunft는?", ["과거를 위해", "미래를 위해", "오늘만"], 1],
] as const;

export default async function Sample({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const key = lang && languageNames[lang] ? lang : "german";
  const name = languageNames[key];
  return <main className="paper min-h-screen px-5 py-6 md:px-10 lg:px-16">
    <header className="mx-auto max-w-4xl border-b border-[var(--ink)] pb-5">
      <Link href="/" className="serif text-3xl font-bold">Mini News Times</Link>
      <p className="mt-1 text-sm tracking-[.28em] text-[var(--muted)]">미니 뉴스 학습지</p>
      <div className="mt-6 grid gap-3 border-y border-[var(--line)] py-4 text-sm sm:grid-cols-4"><b>{name} A1</b><span>2026.06.17</span><span>예상 학습 시간: 7~10분</span><span>난이도: A1 초급</span></div>
    </header>
    <article className="mx-auto max-w-4xl py-8">
      <section className="border-b border-[var(--ink)] pb-8"><p className="font-bold text-[var(--orange)]">오늘의 뉴스</p><h1 className="serif mt-2 text-4xl font-bold md:text-6xl">Tesla startet neuen Robotaxi-Service</h1><div className="mt-6 space-y-3 text-xl leading-9"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p><p>Viele Menschen testen den Dienst.</p><p>Tesla sagt: Das ist wichtig für die Zukunft.</p></div>{key!=="german" && <p className="mt-5 border-l-4 border-[var(--orange)] pl-4 text-sm text-[var(--muted)]">현재 {name} 샘플은 준비 중입니다. 학습지 구성 확인을 위해 독일어 A1 샘플 콘텐츠를 임시로 표시합니다.</p>}</section>
      <Block title="한 줄 요약"><p>Tesla가 운전자 없이 승객을 태우는 Robotaxi 서비스를 새로 시작하며 자율주행 경쟁이 다시 주목받고 있습니다.</p></Block>
      <Block title="뉴스 배경"><p>Robotaxi는 사람이 직접 운전하지 않아도 승객을 목적지까지 데려다주는 택시형 자율주행 서비스입니다. Tesla는 전기차와 배터리, 자율주행 기술로 알려진 미국 자동차 회사입니다. 이 서비스는 자동차가 ‘소유하는 물건’에서 ‘이동을 제공하는 서비스’로 바뀔 수 있다는 점을 보여줍니다.</p></Block>
      <Block title="왜 중요한가"><p>자율주행 택시는 교통비, 운전 일자리, 도시 이동 방식에 영향을 줄 수 있습니다. 동시에 안전성, 규제, 사고 책임 같은 현실적인 문제가 남아 있어 각국 정부와 자동차 업계가 주의 깊게 보고 있습니다.</p></Block>
      <Block title="핵심 단어"><div className="divide-y divide-[var(--line)]">{vocab.map(([w,m,e])=><div className="grid gap-1 py-4 md:grid-cols-[1fr_1fr_2fr]" key={w}><b className="serif text-xl">{w}</b><span>{m}</span><span className="text-[var(--muted)]">{e}</span></div>)}</div></Block>
      <Block title="오늘의 표현"><p className="serif text-2xl font-bold">wichtig für die Zukunft</p><p className="mt-2">뜻: 미래에 중요한</p><p className="mt-2 text-[var(--muted)]">예문: Robotaxis sind wichtig für die Zukunft.</p><p>해석: 로보택시는 미래에 중요합니다.</p></Block>
      <Block title="원문 문장 해석"><ul className="space-y-3"><li><b>Die Autos fahren in einer Stadt.</b><br/>그 자동차들은 한 도시에서 운행합니다.</li><li><b>Ein Fahrer sitzt nicht im Auto.</b><br/>운전자는 자동차 안에 앉아 있지 않습니다.</li><li><b>Viele Menschen testen den Dienst.</b><br/>많은 사람들이 그 서비스를 시험해 봅니다.</li></ul></Block>
      <Block title="실제 기사 표현"><ul className="list-disc space-y-2 pl-5"><li>einen Dienst starten: 서비스를 시작하다</li><li>in einer Testphase sein: 시험 단계에 있다</li><li>Fragen zur Sicherheit aufwerfen: 안전성에 대한 의문을 제기하다</li></ul></Block>
      <Block title="퀴즈"><div className="space-y-5">{quiz.map(([q,opts,answer],i)=><div key={q}><p className="font-bold">{i+1}. {q}</p><ol className="mt-2 list-decimal pl-6 text-[var(--muted)]">{opts.map((o,idx)=><li key={o}>{o}{idx===answer && <span className="ml-2 text-[var(--orange)]">정답</span>}</li>)}</ol></div>)}</div></Block>
      <Block title="문화/시사 상식"><ul className="list-disc space-y-2 pl-5"><li>유럽 도시는 보행자, 자전거, 대중교통 비중이 높아 자율주행차 도입 기준이 까다로운 편입니다.</li><li>자동차 산업은 전기차 경쟁을 넘어 소프트웨어와 이동 서비스 경쟁으로 확장되고 있습니다.</li><li>독일은 전통적인 자동차 강국이어서 자율주행 기술 변화가 산업 전체의 중요한 관심사입니다.</li></ul></Block>
    </article>
    <footer className="mx-auto flex max-w-4xl flex-col gap-3 border-t border-[var(--ink)] py-8 sm:flex-row"><a href="#" className="bg-[var(--ink)] px-6 py-4 text-center font-bold text-white">나도 받아보고 싶어요</a><Link href="/" className="border border-[var(--ink)] px-6 py-4 text-center font-bold">다른 언어 샘플 보기</Link></footer>
  </main>;
}
function Block({ title, children }: { title: string; children: React.ReactNode }) { return <section className="border-b border-[var(--line)] py-7"><h2 className="serif mb-4 text-3xl font-bold">{title}</h2><div className="text-lg leading-8 text-[var(--ink)]">{children}</div></section>; }

import Link from "next/link";
import type { ReactNode } from "react";

const languageNames: Record<string, string> = { english:"영어", japanese:"일본어", chinese:"중국어", spanish:"스페인어", french:"프랑스어", german:"독일어", italian:"이탈리아어", portuguese:"포르투갈어", russian:"러시아어", vietnamese:"베트남어", indonesian:"인도네시아어", arabic:"아랍어" };
const vocab = [["startet", "시작한다", "Tesla startet einen neuen Service."], ["der Dienst", "서비스", "Der Dienst ist neu."], ["die Stadt", "도시", "Die Stadt ist groß."], ["fahren", "가다, 운전하다", "Die Autos fahren ohne Fahrer."], ["der Fahrgast", "승객", "Der Fahrgast sitzt im Auto."], ["sicher", "안전한", "Der Test soll sicher sein."]];
const quiz = [["Tesla는 무엇을 새로 시작하나요?", ["Robotaxi-Service", "새로운 학교", "독일 기차 노선"], 0], ["der Dienst의 뜻은 무엇인가요?", ["서비스", "도시", "가격"], 0], ["‘wichtig für die Zukunft’의 자연스러운 뜻은?", ["미래에 중요한", "오늘만 빠른", "가격이 높은"], 0]] as const;

export default async function Sample({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  const key = lang && languageNames[lang] ? lang : "german";
  const name = languageNames[key];
  return <main className="sample-shell">
    <header className="masthead">
      <div><Link className="logo" href="/">Mini News Times</Link><div className="sublogo">미니 뉴스 학습지</div></div>
      <div className="mast-note"><b>{name} A1</b><br/>2026.06.17 · 7~10분 · A1 초급</div>
    </header>

    <article>
      <section className="sample-hero"><div><p className="kicker">오늘의 뉴스</p><h1 className="sample-title">Tesla startet neuen Robotaxi-Service</h1><div className="article-lines"><p>Tesla startet einen neuen Robotaxi-Service.</p><p>Die Autos fahren in einer Stadt.</p><p>Ein Fahrer sitzt nicht im Auto.</p><p>Viele Menschen testen den Dienst.</p><p>Tesla sagt: Das ist wichtig für die Zukunft.</p></div>{key !== "german" && <p className="section-desc">현재 {name} 샘플은 준비 중입니다. 전체 학습지 경험을 확인할 수 있도록 독일어 A1 완성 샘플을 임시 표시합니다.</p>}</div><aside className="issue-card"><p className="kicker">Edition Index</p><div className="stat-grid"><Stat n="5" label="Words"/><Stat n="1" label="Expression"/><Stat n="3" label="Quiz"/></div><p className="section-desc">신문 기사처럼 읽고, 학습지처럼 남도록 구성한 프리뷰 에디션입니다.</p></aside></section>

      <div className="reader-grid"><nav className="toc"><p className="kicker">In This Issue</p><ol><li>한 줄 요약</li><li>뉴스 배경</li><li>왜 중요한가</li><li>핵심 단어</li><li>오늘의 표현</li><li>문장 해석</li><li>퀴즈와 상식</li></ol></nav><div>
        <Block title="한 줄 요약"><p>Tesla가 운전자 없이 승객을 태우는 Robotaxi 서비스를 새로 시작하며 자율주행 경쟁이 다시 주목받고 있습니다.</p></Block>
        <Block title="뉴스 배경"><p>Robotaxi는 사람이 직접 운전하지 않아도 승객을 목적지까지 데려다주는 택시형 자율주행 서비스입니다. Tesla는 전기차와 배터리, 자율주행 기술로 알려진 미국 자동차 회사입니다. 이 서비스는 자동차가 ‘소유하는 물건’에서 ‘이동을 제공하는 서비스’로 바뀔 수 있다는 점을 보여줍니다.</p></Block>
        <Block title="왜 중요한가"><p>자율주행 택시는 교통비, 운전 일자리, 도시 이동 방식에 영향을 줄 수 있습니다. 동시에 안전성, 규제, 사고 책임 같은 현실적인 문제가 남아 있어 각국 정부와 자동차 업계가 주의 깊게 보고 있습니다.</p></Block>
        <Block title="핵심 단어"><div>{vocab.map(([word, meaning, example]) => <div className="vocab-row" key={word}><span className="vocab-word">{word}</span><b>{meaning}</b><span>{example}</span></div>)}</div></Block>
        <Block title="오늘의 표현"><div className="expression"><strong>wichtig für die Zukunft</strong><p>뜻: 미래에 중요한</p><p>예문: Robotaxis sind wichtig für die Zukunft.</p><p>해석: 로보택시는 미래에 중요합니다.</p></div></Block>
        <Block title="원문 문장 해석"><ul><li><b>Die Autos fahren in einer Stadt.</b><br/>그 자동차들은 한 도시에서 운행합니다.</li><li><b>Ein Fahrer sitzt nicht im Auto.</b><br/>운전자는 자동차 안에 앉아 있지 않습니다.</li><li><b>Viele Menschen testen den Dienst.</b><br/>많은 사람들이 그 서비스를 시험해 봅니다.</li></ul></Block>
        <Block title="실제 기사 표현"><ul><li><b>einen Dienst starten</b>: 서비스를 시작하다</li><li><b>in einer Testphase sein</b>: 시험 단계에 있다</li><li><b>Fragen zur Sicherheit aufwerfen</b>: 안전성에 대한 의문을 제기하다</li></ul></Block>
        <Block title="퀴즈"><div>{quiz.map(([question, options, answer], index) => <div key={question}><p><b>{index + 1}. {question}</b></p><ol className="quiz-options">{options.map((option, optionIndex) => <li className={optionIndex === answer ? "answer" : ""} key={option}>{option}</li>)}</ol></div>)}</div></Block>
        <Block title="문화/시사 상식"><ul><li>유럽 도시는 보행자, 자전거, 대중교통 비중이 높아 자율주행차 도입 기준이 까다로운 편입니다.</li><li>자동차 산업은 전기차 경쟁을 넘어 소프트웨어와 이동 서비스 경쟁으로 확장되고 있습니다.</li><li>독일은 전통적인 자동차 강국이어서 자율주행 기술 변화가 산업 전체의 중요한 관심사입니다.</li></ul></Block>
      </div></div>
    </article>
    <footer className="actions"><a className="btn primary" href="#">나도 받아보고 싶어요</a><Link className="btn" href="/">다른 언어 샘플 보기</Link></footer>
  </main>;
}
function Stat({ n, label }: { n: string; label: string }) { return <div className="stat"><b>{n}</b><p className="kicker">{label}</p></div>; }
function Block({ title, children }: { title: string; children: ReactNode }) { return <section className="block"><h2>{title}</h2><div className="block-content">{children}</div></section>; }

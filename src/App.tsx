import { useMemo, useState } from "react";
import { QUESTIONS } from "./data/questions";
import { TALENTS, type Talent, type TalentId } from "./data/talents";
import { calculateScores, type Answers, type AnswerValue } from "./scoring";

type AppMode = "quiz" | "result";

const ANSWER_OPTIONS: Array<{ value: AnswerValue; label: string; note: string }> = [
  { value: 2, label: "非常符合", note: "这基本就是我的稳定表现" },
  { value: 1, label: "有点符合", note: "有时会这样，但不总是" },
  { value: 0, label: "不太符合", note: "这不是我的常见方式" },
];

function getTalentById(id: TalentId) {
  return TALENTS.find((talent) => talent.id === id)!;
}

function getRankedTalents(scores: Record<TalentId, number>) {
  return [...TALENTS].sort((a, b) => scores[b.id] - scores[a.id]);
}

function getPoint(center: number, radius: number, index: number, total: number, value = 1) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: center + Math.cos(angle) * radius * value,
    y: center + Math.sin(angle) * radius * value,
  };
}

function pointsToString(points: Array<{ x: number; y: number }>) {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function RadarChart({
  scores,
  selectedTalent,
  onSelectTalent,
}: {
  scores: Record<TalentId, number>;
  selectedTalent: TalentId;
  onSelectTalent: (id: TalentId) => void;
}) {
  const center = 240;
  const radius = 138;
  const axisCount = TALENTS.length;
  const polygonPoints = TALENTS.map((talent, index) =>
    getPoint(center, radius, index, axisCount, scores[talent.id] / 100),
  );

  return (
    <svg className="radar-chart" viewBox="0 0 480 480" role="img" aria-label="八维天赋雷达图">
      {[0.2, 0.4, 0.6, 0.8, 1].map((level) => (
        <polygon
          key={level}
          points={pointsToString(TALENTS.map((_, index) => getPoint(center, radius, index, axisCount, level)))}
          className="radar-grid"
        />
      ))}

      {TALENTS.map((talent, index) => {
        const end = getPoint(center, radius, index, axisCount);
        const isSelected = talent.id === selectedTalent;
        return (
          <line
            key={talent.id}
            x1={center}
            y1={center}
            x2={end.x}
            y2={end.y}
            className={isSelected ? "radar-axis is-selected" : "radar-axis"}
          />
        );
      })}

      <polygon points={pointsToString(polygonPoints)} className="radar-area" />
      <polyline points={`${pointsToString(polygonPoints)} ${polygonPoints[0].x},${polygonPoints[0].y}`} className="radar-line" />

      {TALENTS.map((talent, index) => {
        const valuePoint = getPoint(center, radius, index, axisCount, scores[talent.id] / 100);
        const labelPoint = getPoint(center, radius + 48, index, axisCount);
        const isSelected = talent.id === selectedTalent;
        const anchor = labelPoint.x < center - 12 ? "end" : labelPoint.x > center + 12 ? "start" : "middle";

        return (
          <g key={talent.id} className="radar-label-group" onClick={() => onSelectTalent(talent.id)}>
            <circle
              cx={valuePoint.x}
              cy={valuePoint.y}
              r={isSelected ? 6 : 4}
              className={isSelected ? "radar-dot is-selected" : "radar-dot"}
            />
            <text
              x={labelPoint.x}
              y={labelPoint.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              className={isSelected ? "radar-label is-selected" : "radar-label"}
            >
              {talent.name}
            </text>
            <text
              x={labelPoint.x}
              y={labelPoint.y + 18}
              textAnchor={anchor}
              dominantBaseline="middle"
              className="radar-score"
            >
              {scores[talent.id]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ScoreBar({ talent, score, active, onClick }: { talent: Talent; score: number; active: boolean; onClick: () => void }) {
  return (
    <button className={active ? "score-row is-active" : "score-row"} onClick={onClick} type="button">
      <span className="score-name">
        <span className="score-swatch" style={{ background: talent.color }} />
        {talent.name}
      </span>
      <span className="score-track" aria-hidden="true">
        <span className="score-fill" style={{ width: `${score}%`, background: talent.color }} />
      </span>
      <strong>{score}</strong>
    </button>
  );
}

function TalentDetail({ talent, score }: { talent: Talent; score: number }) {
  return (
    <section className="detail-panel" aria-live="polite">
      <div className="detail-heading">
        <div>
          <p className="eyebrow">当前查看</p>
          <h2>
            {talent.name}：{talent.subtitle}
          </h2>
        </div>
        <strong className="detail-score">{score}</strong>
      </div>
      <p className="detail-description">{talent.description}</p>
      <div className="detail-columns">
        <div>
          <h3>典型表现</h3>
          <ul>
            {talent.signals.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>发展建议</h3>
          <ul>
            {talent.advice.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function App() {
  const [answers, setAnswers] = useState<Answers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState<AppMode>("quiz");
  const [selectedTalent, setSelectedTalent] = useState<TalentId>("logic");

  const currentQuestion = QUESTIONS[currentIndex];
  const scores = useMemo(() => calculateScores(answers), [answers]);
  const rankedTalents = useMemo(() => getRankedTalents(scores), [scores]);
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100);
  const selectedTalentData = getTalentById(selectedTalent);
  const isComplete = answeredCount === QUESTIONS.length;

  const handleAnswer = (value: AnswerValue) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(nextAnswers);

    if (currentIndex === QUESTIONS.length - 1) {
      const nextScores = calculateScores(nextAnswers);
      setSelectedTalent(getRankedTalents(nextScores)[0].id);
      setMode("result");
      return;
    }

    setCurrentIndex((index) => Math.min(index + 1, QUESTIONS.length - 1));
  };

  const handleNext = () => {
    if (answers[currentQuestion.id] === undefined) {
      return;
    }

    if (currentIndex === QUESTIONS.length - 1) {
      setSelectedTalent(rankedTalents[0].id);
      setMode("result");
      return;
    }

    setCurrentIndex((index) => Math.min(index + 1, QUESTIONS.length - 1));
  };

  const handlePrevious = () => {
    if (mode === "result") {
      setMode("quiz");
      setCurrentIndex(QUESTIONS.length - 1);
      return;
    }

    setCurrentIndex((index) => Math.max(index - 1, 0));
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setMode("quiz");
    setSelectedTalent("logic");
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <div className="brand-lockup">
          <div className="brand-mark">天</div>
          <div>
            <h1>天赋雷达测评</h1>
            <p>流传八维版 · 成人自测 · 本地计算</p>
          </div>
        </div>
        <div className="header-actions" aria-label="测评状态">
          <span>{QUESTIONS.length} 题</span>
          <span>{TALENTS.length} 维</span>
          <strong>{mode === "result" ? "已生成画像" : `${progress}%`}</strong>
        </div>
      </header>

      <section className={mode === "result" ? "workspace is-result" : "workspace"}>
        <section className="question-panel">
          {mode === "quiz" ? (
            <>
              <div className="panel-topline">
                <span>第 {currentIndex + 1} / {QUESTIONS.length} 题</span>
                <span>{getTalentById(currentQuestion.talent).name}</span>
              </div>

              <div className="progress-track" aria-label={`答题进度 ${progress}%`}>
                <span style={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }} />
              </div>

              <div className="question-copy">
                <p>请选择最贴近你稳定表现的一项</p>
                <h2>{currentQuestion.text}</h2>
              </div>

              <div className="answer-list">
                {ANSWER_OPTIONS.map((option) => (
                  <button
                    className={answers[currentQuestion.id] === option.value ? "answer-option is-selected" : "answer-option"}
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    type="button"
                  >
                    <span>{option.label}</span>
                    <small>{option.note}</small>
                  </button>
                ))}
              </div>

              <div className="question-actions">
                <button className="button secondary" onClick={handlePrevious} disabled={currentIndex === 0} type="button">
                  上一题
                </button>
                <button
                  className="button primary"
                  onClick={handleNext}
                  disabled={answers[currentQuestion.id] === undefined}
                  type="button"
                >
                  {currentIndex === QUESTIONS.length - 1 ? "查看结果" : "下一题"}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="result-title-block">
                <p className="eyebrow">八维天赋画像</p>
                <h2>你的主导天赋是 {rankedTalents[0].name}</h2>
                <p>
                  雷达图展示的是相对倾向，不是能力上限。分数越高，说明你越常用这种方式理解问题、学习和行动。
                </p>
              </div>

              <div className="top-talents">
                {rankedTalents.slice(0, 3).map((talent, index) => (
                  <button
                    className={selectedTalent === talent.id ? "top-talent is-active" : "top-talent"}
                    key={talent.id}
                    onClick={() => setSelectedTalent(talent.id)}
                    type="button"
                  >
                    <span>TOP {index + 1}</span>
                    <strong>{talent.name}</strong>
                    <em>{scores[talent.id]}</em>
                  </button>
                ))}
              </div>

              <div className="question-actions">
                <button className="button secondary" onClick={handlePrevious} type="button">
                  回到答题
                </button>
                <button className="button primary" onClick={handleRestart} type="button">
                  重新测试
                </button>
              </div>
            </>
          )}
        </section>

        <section className="result-panel">
          <div className="result-header">
            <div>
              <p className="eyebrow">{mode === "result" ? "最终结果" : "实时预览"}</p>
              <h2>八维天赋画像</h2>
            </div>
            <span className={isComplete ? "completion-pill is-complete" : "completion-pill"}>
              {answeredCount} / {QUESTIONS.length}
            </span>
          </div>

          <div className="radar-wrap">
            <RadarChart scores={scores} selectedTalent={selectedTalent} onSelectTalent={setSelectedTalent} />
          </div>

          <div className="score-list" aria-label="八种天赋分数">
            {TALENTS.map((talent) => (
              <ScoreBar
                key={talent.id}
                talent={talent}
                score={scores[talent.id]}
                active={selectedTalent === talent.id}
                onClick={() => setSelectedTalent(talent.id)}
              />
            ))}
          </div>
        </section>
      </section>

      <TalentDetail talent={selectedTalentData} score={scores[selectedTalent]} />

      <footer className="app-footer">
        <span>结果仅供自我探索参考，非医学或心理学诊断。</span>
        <span>本项目不代表耶鲁大学官方测评或授权。</span>
        <a href="https://your.yale.edu/working-at-yale/learn-and-grow/career-development/career-assessment-tools" target="_blank" rel="noreferrer">
          Yale Career Assessment Tools
        </a>
        <a href="https://ocs.yale.edu/channels/psychometric-testing-assessments-next-steps/" target="_blank" rel="noreferrer">
          Yale OCS Psychometric Testing
        </a>
      </footer>
    </main>
  );
}

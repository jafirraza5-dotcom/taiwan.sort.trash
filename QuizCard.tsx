import { useState } from 'react';
import { Brain, Check, X, Share2 } from 'lucide-react';
import { items } from '@/data/items';
import { dustbinSign } from '@/lib/dustbin';
import { shareQuizResult } from '@/lib/share';

type Q = { item: string; options: string[]; answer: number };

function pickQuiz(): Q[] {
  const recyclable = items.filter((i) => !i.bin.startsWith('General Trash'));
  const trash = items.filter((i) => i.bin.startsWith('General Trash'));
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  const picked = [
    ...recyclable.sort(() => Math.random() - 0.5).slice(0, 2),
    ...trash.sort(() => Math.random() - 0.5).slice(0, 2),
    shuffled[0],
  ]
    .filter(Boolean)
    .slice(0, 5)
    .map((it) => {
      const correct = dustbinSign(it.bin).zh;
      const wrongs = ['一般垃圾', '容器類', '廢紙容器', '一般紙類', '廚餘', '廢乾電池/3C'].filter((z) => z !== correct);
      const options = [correct, ...wrongs.sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
      return { item: it.name, options, answer: options.indexOf(correct) };
    });
  return picked;
}

const labels = ['一般垃圾 General Trash', '容器類 Containers', '廢紙容器 Paper Containers', '一般紙類 Waste Paper', '廚餘 Food Waste', '廢乾電池/3C Battery'];

export function QuizCard() {
  const [stage, setStage] = useState<'intro' | 'play' | 'done'>('intro');
  const [questions, setQuestions] = useState<Q[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const start = () => {
    setQuestions(pickQuiz());
    setIdx(0);
    setScore(0);
    setPicked(null);
    setStage('play');
  };

  const answer = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === questions[idx].answer) setScore((s) => s + 1);
    setTimeout(() => {
      if (idx < questions.length - 1) {
        setIdx(idx + 1);
        setPicked(null);
      } else {
        setStage('done');
      }
    }, 900);
  };

  const current = questions[idx];

  return (
    <div className="rounded-xl bg-white p-5 shadow-card ring-1 ring-line">
      <h3 className="flex items-center gap-2 text-sm font-bold tracking-tight text-ink">
        <Brain className="h-4 w-4 text-jade-700" /> Test Your Taiwan Sorting IQ
      </h3>

      {stage === 'intro' && (
        <>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            Five real items. Can you place them all correctly? Beat the average and flex your badge on LINE.
          </p>
          <button
            onClick={start}
            className="mt-3 w-full rounded-lg bg-jade-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-jade-800 active:scale-[0.98] transition"
          >
            Start the 5-question quiz
          </button>
        </>
      )}

      {stage === 'play' && current && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-ink-faint">
            <span>Question {idx + 1} / {questions.length}</span>
            <span>Score {score}</span>
          </div>
          <p className="mt-2 text-sm font-semibold leading-snug text-ink">{current.item}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {current.options.map((opt, i) => {
              const isCorrect = i === current.answer;
              const state = picked === null ? 'idle' : isCorrect ? 'correct' : picked === i ? 'wrong' : 'idle';
              return (
                <button
                  key={opt}
                  onClick={() => answer(i)}
                  disabled={picked !== null}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold ring-1 transition ${
                    state === 'correct'
                      ? 'bg-jade-100 text-jade-900 ring-jade-400'
                      : state === 'wrong'
                        ? 'bg-red-100 text-red-900 ring-red-300'
                        : 'bg-paper text-ink-soft ring-line hover:ring-jade-300'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {stage === 'done' && (
        <div className="mt-3 text-center">
          <p className="font-mono-code text-3xl font-semibold text-jade-700">{score} / 5</p>
          <p className="mt-1 text-sm font-semibold text-ink">
            {score === 5 ? 'Sorting Master!' : score >= 3 ? 'Solid sorter!' : 'Keep practicing!'}
          </p>
          <p className="mt-1 text-xs text-ink-faint">{labels.length} categories covered — try again for a perfect run.</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={start}
              className="flex-1 rounded-lg bg-paper px-4 py-2.5 text-sm font-semibold text-ink-soft ring-1 ring-line hover:ring-jade-300 transition"
            >
              Play again
            </button>
            <button
              onClick={shareQuizResult}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink-soft active:scale-[0.98] transition"
            >
              <Share2 className="h-4 w-4" /> Share
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

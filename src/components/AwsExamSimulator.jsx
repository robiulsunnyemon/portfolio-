import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Shuffle,
  Award,
  Grid,
  HelpCircle,
  BarChart3,
  Check,
  Sparkles,
} from 'lucide-react';

function formatInlineMarkdown(text) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-[#094340]">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function isAnswerCorrect(selected = [], correct = []) {
  if (selected.length !== correct.length) return false;
  const sortedSel = [...selected].sort();
  const sortedCor = [...correct].sort();
  return sortedSel.every((val, i) => val === sortedCor[i]);
}

export default function AwsExamSimulator({ questions = [] }) {
  const [orderedQuestions, setOrderedQuestions] = useState(questions);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Map of questionId -> { selected: string[], submitted: boolean }
  const [responses, setResponses] = useState({});
  const [showNavigator, setShowNavigator] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = orderedQuestions[currentIndex];
  const currentResp = currentQuestion ? responses[currentQuestion.id] || { selected: [], submitted: false } : null;

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const byModule = {};

    orderedQuestions.forEach((q) => {
      const mod = q.module || 'General';
      if (!byModule[mod]) byModule[mod] = { total: 0, answered: 0, correct: 0 };
      byModule[mod].total += 1;

      const resp = responses[q.id];
      if (resp?.submitted) {
        answered += 1;
        byModule[mod].answered += 1;
        if (isAnswerCorrect(resp.selected, q.correctAnswers)) {
          correct += 1;
          byModule[mod].correct += 1;
        }
      }
    });

    const total = orderedQuestions.length;
    const percentage = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const overallPercentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    const scaledScore = total > 0 ? Math.round(100 + (correct / total) * 900) : 100;

    return { total, answered, correct, percentage, overallPercentage, scaledScore, byModule };
  }, [orderedQuestions, responses]);

  if (!currentQuestion) return null;

  const handleOptionClick = (optionKey) => {
    if (currentResp.submitted) return;

    if (!currentQuestion.isMulti) {
      // Single choice: immediate submit & feedback
      setResponses((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          selected: [optionKey],
          submitted: true,
        },
      }));
    } else {
      // Multiple response: toggle selection up to selectCount
      const prevSelected = currentResp.selected || [];
      let nextSelected;
      if (prevSelected.includes(optionKey)) {
        nextSelected = prevSelected.filter((k) => k !== optionKey);
      } else {
        if (prevSelected.length >= currentQuestion.selectCount) {
          // Replace oldest if already at max count
          nextSelected = [...prevSelected.slice(1), optionKey];
        } else {
          nextSelected = [...prevSelected, optionKey];
        }
      }
      setResponses((prev) => ({
        ...prev,
        [currentQuestion.id]: {
          selected: nextSelected,
          submitted: false,
        },
      }));
    }
  };

  const handleSubmitMulti = () => {
    if (!currentResp.selected || currentResp.selected.length === 0) return;
    setResponses((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        selected: currentResp.selected,
        submitted: true,
      },
    }));
  };

  const handleNext = () => {
    if (currentIndex < orderedQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setResponses({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const handleShuffle = () => {
    const copy = [...questions];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderedQuestions(copy);
    setResponses({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const isCurrentCorrect =
    currentResp.submitted && isAnswerCorrect(currentResp.selected, currentQuestion.correctAnswers);

  const passed = stats.overallPercentage >= 70;

  return (
    <section
      id="aws-practice-exam"
      className="mt-12 rounded-2xl border border-[#094340]/18 bg-white shadow-lg overflow-hidden text-left scroll-mt-24"
    >
      {/* Top AWS Exam Header */}
      <div className="teal-grid-surface px-6 py-5 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-teal-100 mb-2">
              <Sparkles className="w-3 h-3" />
              <span>AWS CLF-C02 Exam Simulator</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight font-bn">
              ইন্টারেক্টিভ মক এক্সাম (১০০টি প্রশ্ন)
            </h2>
            <p className="text-xs sm:text-sm text-teal-100/90 font-bn mt-0.5">
              অপশন সিলেক্ট করলেই সাথে সাথে সঠিক উত্তর ও বিস্তারিত বাংলা ব্যাখ্যা দেখতে পাবেন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowNavigator((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold transition-colors"
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{showNavigator ? 'Hide Grid' : 'All 100'}</span>
            </button>
            <button
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold transition-colors"
              title="Randomize question order"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold transition-colors"
              title="Restart exam"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Live Progress & Score Strip */}
        <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="bg-white/10 rounded-xl px-3 py-2 border border-white/10">
            <div className="text-teal-200/80 font-mono text-[10px] uppercase">Progress</div>
            <div className="text-sm sm:text-base font-bold">
              {stats.answered} / {stats.total} <span className="text-xs font-normal text-teal-100">Answered</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl px-3 py-2 border border-white/10">
            <div className="text-teal-200/80 font-mono text-[10px] uppercase">Correct</div>
            <div className="text-sm sm:text-base font-bold text-emerald-300">
              {stats.correct} <span className="text-xs font-normal text-teal-100">({stats.percentage}% accuracy)</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl px-3 py-2 border border-white/10">
            <div className="text-teal-200/80 font-mono text-[10px] uppercase">AWS Scaled Score</div>
            <div className="text-sm sm:text-base font-bold">
              {stats.scaledScore} <span className="text-xs font-normal text-teal-100">/ 1000</span>
            </div>
          </div>
          <div className="bg-white/10 rounded-xl px-3 py-2 border border-white/10 flex items-center justify-between">
            <div>
              <div className="text-teal-200/80 font-mono text-[10px] uppercase">Pass Target</div>
              <div className="text-sm font-bold">70% (700)</div>
            </div>
            <button
              onClick={() => setShowSummary((p) => !p)}
              className="px-2.5 py-1 rounded-lg bg-white text-[#094340] font-bold text-[11px] hover:bg-teal-50 transition-colors"
            >
              {showSummary ? 'Back to Qs' : 'Result'}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible 100-Question Navigator Palette */}
      {showNavigator && (
        <div className="p-5 bg-[#f6faf9] border-b border-[#094340]/12">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#094340] uppercase tracking-wider">
              Question Navigator (Click to jump)
            </span>
            <div className="flex items-center gap-3 text-[11px] text-slate-600">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block"></span> Correct
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-rose-500 inline-block"></span> Wrong
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#094340] inline-block"></span> Current
              </span>
            </div>
          </div>
          <div className="grid grid-cols-10 sm:grid-cols-20 gap-1.5">
            {orderedQuestions.map((q, idx) => {
              const r = responses[q.id];
              const isCur = idx === currentIndex && !showSummary;
              let btnClass = 'bg-white text-slate-700 border-slate-200 hover:border-[#0e534f]';
              if (r?.submitted) {
                btnClass = isAnswerCorrect(r.selected, q.correctAnswers)
                  ? 'bg-emerald-500 text-white border-emerald-600'
                  : 'bg-rose-500 text-white border-rose-600';
              }
              if (isCur) {
                btnClass += ' ring-2 ring-[#094340] ring-offset-1 font-extrabold';
              }
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowSummary(false);
                  }}
                  className={`h-7 rounded text-[11px] font-mono border transition-all ${btnClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Summary / Final Score Screen */}
      {showSummary ? (
        <div className="p-6 sm:p-10 space-y-8">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div
              className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
                passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              <Award className="w-9 h-9" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-bn">
              {passed ? 'অভিনন্দন! আপনি পাস করেছেন 🎉' : 'আরও একটু অনুশীলন প্রয়োজন 💪'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 font-bn">
              মোট {stats.total}টি প্রশ্নের মধ্যে আপনি {stats.answered}টি উত্তর দিয়েছেন এবং{' '}
              <strong className="text-[#094340]">{stats.correct}টি</strong> সঠিক হয়েছে ({stats.overallPercentage}% | Scaled Score:{' '}
              {stats.scaledScore}/1000)।
            </p>
          </div>

          {/* Module Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#094340]">
              <BarChart3 className="w-4 h-4" />
              <span>Module-by-Module Performance</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(stats.byModule).map(([modName, m]) => {
                const pct = m.total > 0 ? Math.round((m.correct / m.total) * 100) : 0;
                return (
                  <div key={modName} className="p-4 rounded-xl bg-[#f6faf9] border border-[#094340]/12 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800">{modName}</span>
                      <span className="text-xs font-mono font-bold text-[#094340]">
                        {m.correct}/{m.total} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full primary-gradient-bg transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setShowSummary(false)}
              className="px-5 py-2.5 rounded-xl bg-[#f4f9f8] hover:bg-[#e8f3f1] text-[#094340] border border-[#094340]/15 text-sm font-semibold transition-colors"
            >
              প্রশ্নগুলোতে ফিরে যান
            </button>
            <button
              onClick={handleReset}
              className="btn-sunset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
            >
              <RotateCcw className="w-4 h-4" />
              <span>আবার শুরু থেকে পরীক্ষা দিন</span>
            </button>
          </div>
        </div>
      ) : (
        /* Active Question View */
        <div className="p-6 sm:p-8 space-y-6">
          {/* Question Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-[#094340] text-white font-mono text-xs font-bold">
                Question {currentIndex + 1} of {orderedQuestions.length}
              </span>
              {currentQuestion.isMulti ? (
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
                  Multiple Response — Choose {currentQuestion.selectCount}
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-lg bg-[#f4f9f8] text-[#094340] border border-[#094340]/12 text-xs font-medium">
                  Single Choice
                </span>
              )}
            </div>

            {currentResp.submitted && (
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-slate-100 text-slate-600">
                {currentQuestion.module}
              </span>
            )}
          </div>

          {/* Progress Line */}
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full primary-gradient-bg transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / orderedQuestions.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
            {formatInlineMarkdown(currentQuestion.question)}
          </div>

          {/* Options List */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = currentResp.selected?.includes(opt.key);
              const isCorrectOpt = currentQuestion.correctAnswers.includes(opt.key);
              const submitted = currentResp.submitted;

              let cardStyle =
                'bg-white border-slate-200 hover:border-[#0e534f] hover:bg-[#f6faf9] text-slate-800 cursor-pointer';
              let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

              if (!submitted && isSelected) {
                cardStyle = 'bg-[#f0f9f7] border-[#0e534f] ring-1 ring-[#0e534f] text-slate-900 cursor-pointer';
                badgeStyle = 'bg-[#0e534f] text-white border-[#0e534f]';
              } else if (submitted) {
                if (isCorrectOpt) {
                  cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isSelected && !isCorrectOpt) {
                  cardStyle = 'bg-rose-50 border-rose-400 text-rose-950';
                  badgeStyle = 'bg-rose-600 text-white border-rose-600';
                } else {
                  cardStyle = 'bg-slate-50/70 border-slate-200 text-slate-500 opacity-75';
                  badgeStyle = 'bg-slate-100 text-slate-400 border-slate-200';
                }
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleOptionClick(opt.key)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${cardStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
                  >
                    {submitted && isCorrectOpt ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      opt.key
                    )}
                  </span>
                  <span className="text-sm sm:text-[15px] leading-relaxed flex-1">{opt.text}</span>
                  {submitted && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {submitted && isSelected && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Submit button for Multiple Response questions */}
          {currentQuestion.isMulti && !currentResp.submitted && (
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-slate-500 font-bn">
                {currentResp.selected?.length || 0} / {currentQuestion.selectCount}টি অপশন সিলেক্ট করা হয়েছে
              </span>
              <button
                type="button"
                disabled={!currentResp.selected || currentResp.selected.length !== currentQuestion.selectCount}
                onClick={handleSubmitMulti}
                className="btn-sunset px-5 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed"
              >
                Check Answer
              </button>
            </div>
          )}

          {/* Immediate Feedback & Detailed Explanation Box */}
          {currentResp.submitted && (
            <div
              className={`rounded-xl p-5 border space-y-2.5 animate-in fade-in duration-200 ${
                isCurrentCorrect
                  ? 'bg-emerald-50/80 border-emerald-200'
                  : 'bg-rose-50/80 border-rose-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm sm:text-base font-bn">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="text-emerald-800">সঠিক উত্তর! (Correct)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600" />
                      <span className="text-rose-800">
                        ভুল উত্তর! সঠিক উত্তর: ({currentQuestion.correctAnswers.join(', ')})
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="text-sm sm:text-[15px] text-slate-800 font-bn leading-relaxed pt-1 border-t border-black/5 flex items-start gap-2">
                <HelpCircle className="w-4 h-4 text-[#0e534f] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#094340]">ব্যাখ্যা: </span>
                  {formatInlineMarkdown(currentQuestion.explanation)}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Navigation Bar */}
          <div className="pt-4 border-t border-[#094340]/10 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f4f9f8] hover:bg-[#e8f3f1] text-[#094340] border border-[#094340]/15 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="btn-sunset inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <span>
                {currentIndex === orderedQuestions.length - 1 ? 'Finish & View Result' : 'Next Question'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

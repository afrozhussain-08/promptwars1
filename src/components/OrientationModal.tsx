import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Compass, X } from 'lucide-react';
import {
  CareerTrackId,
  PACE_OPTIONS,
  STAGE_OPTIONS,
  StudentProfile,
  StudentStageId,
  TRACK_BLUEPRINTS,
  WeeklyPaceId,
} from '../data/guidanceData';

interface OrientationModalProps {
  isOpen: boolean;
  profile: StudentProfile;
  initialQuizMode?: boolean;
  onSave: (nextProfile: StudentProfile) => void;
  onClose: () => void;
}

interface QuizQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    hint: string;
    weights: Partial<Record<CareerTrackId, number>>;
  }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'When you look at a product or app you use daily, what catches your attention first?',
    options: [
      {
        label: 'How it works behind the scenes and how fast it runs',
        hint: 'Building logic, features, and reliable software',
        weights: { swe: 3, hardware: 1 },
      },
      {
        label: 'Why buttons feel confusing or how the layout could be cleaner',
        hint: 'User experience, visual polish, and clarity',
        weights: { design: 3, media: 1 },
      },
      {
        label: 'How the company makes money or why users stick around',
        hint: 'Strategy, growth, and business trade-offs',
        weights: { finance: 3, data: 1 },
      },
      {
        label: 'The recommendations, stats, or predictions it calculates',
        hint: 'Data patterns, metrics, and models',
        weights: { data: 3, swe: 1 },
      },
    ],
  },
  {
    id: 'q2',
    prompt: 'Which weekend activity sounds most energizing (or least boring) to you?',
    options: [
      {
        label: 'Wiring a sensor or fixing how a physical gadget behaves',
        hint: 'Hands-on circuits, robotics, and firmware',
        weights: { hardware: 3, swe: 1 },
      },
      {
        label: 'Writing a crisp guide or making a short video explaining a tricky topic',
        hint: 'Storytelling, documentation, and teaching',
        weights: { media: 3, design: 1 },
      },
      {
        label: 'Turning an idea into a working webpage or mini-tool from scratch',
        hint: 'Interactive coding and shipping apps',
        weights: { swe: 3, design: 1 },
      },
      {
        label: 'Analyzing sports, finance, or survey numbers to spot trends',
        hint: 'Spreadsheets, SQL, and clear charts',
        weights: { data: 2, finance: 2 },
      },
    ],
  },
  {
    id: 'q3',
    prompt: 'In a team project, which role do you naturally step into?',
    options: [
      {
        label: 'The builder who turns specs into working code or prototypes',
        hint: 'Execution and technical problem solving',
        weights: { swe: 2, hardware: 2 },
      },
      {
        label: 'The organizer who clarifies goals, scope, and the final pitch',
        hint: 'Product direction and business case',
        weights: { finance: 3, media: 1 },
      },
      {
        label: 'The designer who sketches screens and tests usability',
        hint: 'Wireframes, flow, and craft',
        weights: { design: 3 },
      },
      {
        label: 'The researcher who gathers evidence, data, and clear explanations',
        hint: 'Insights, analysis, and writing',
        weights: { data: 2, media: 2 },
      },
    ],
  },
];

export default function OrientationModal({
  isOpen,
  profile,
  initialQuizMode = false,
  onSave,
  onClose,
}: OrientationModalProps) {
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);
  const [stage, setStage] = useState<StudentStageId>(profile.stage);
  const [track, setTrack] = useState<CareerTrackId>(profile.track);
  const [pace, setPace] = useState<WeeklyPaceId>(profile.pace);
  const [quizMode, setQuizMode] = useState<boolean>(initialQuizMode || profile.undecidedMode);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (isOpen) {
      setWizardStep(initialQuizMode ? 2 : 1);
      setStage(profile.stage);
      setTrack(profile.track);
      setPace(profile.pace);
      setQuizMode(initialQuizMode || profile.undecidedMode);
    }
  }, [isOpen, initialQuizMode, profile]);

  if (!isOpen) return null;

  // Compute recommended tracks from quiz answers
  const scores: Record<CareerTrackId, number> = {
    swe: 0,
    data: 0,
    design: 0,
    finance: 0,
    hardware: 0,
    media: 0,
  };

  QUIZ_QUESTIONS.forEach((q) => {
    const selectedIdx = quizAnswers[q.id];
    if (typeof selectedIdx === 'number' && q.options[selectedIdx]) {
      const weights = q.options[selectedIdx].weights;
      (Object.keys(weights) as CareerTrackId[]).forEach((k) => {
        scores[k] += weights[k] ?? 0;
      });
    }
  });

  const sortedRecommendations = (Object.keys(scores) as CareerTrackId[]).sort(
    (a, b) => scores[b] - scores[a]
  );
  const answeredCount = Object.keys(quizAnswers).length;
  const topMatch = sortedRecommendations[0];

  const handleSelectQuizOption = (questionId: string, optionIdx: number) => {
    const nextAnswers = { ...quizAnswers, [questionId]: optionIdx };
    setQuizAnswers(nextAnswers);

    const nextScores: Record<CareerTrackId, number> = {
      swe: 0,
      data: 0,
      design: 0,
      finance: 0,
      hardware: 0,
      media: 0,
    };
    QUIZ_QUESTIONS.forEach((q) => {
      const idx = nextAnswers[q.id];
      if (typeof idx === 'number' && q.options[idx]) {
        (Object.keys(q.options[idx].weights) as CareerTrackId[]).forEach((k) => {
          nextScores[k] += q.options[idx].weights[k] ?? 0;
        });
      }
    });
    const best = (Object.keys(nextScores) as CareerTrackId[]).sort(
      (a, b) => nextScores[b] - nextScores[a]
    )[0];
    setTrack(best);
  };

  const handleSave = () => {
    onSave({
      stage,
      track,
      pace,
      undecidedMode: quizMode,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="orientation-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 shrink-0">
          <div>
            <p className="text-xs font-mono tabular-nums text-blue-700 font-medium">
              Step 0{wizardStep} of 03
            </p>
            <h2 id="orientation-title" className="font-display text-xl font-semibold text-slate-900 mt-0.5">
              Personalize Your Wayfinder Path
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg border border-slate-200 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close personalization dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress Strip */}
        <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-xs font-medium shrink-0">
          {[
            { num: 1 as const, label: '1. Current Stage' },
            { num: 2 as const, label: '2. Career Match' },
            { num: 3 as const, label: '3. Weekly Pace' },
          ].map((tab) => {
            const active = wizardStep === tab.num;
            const past = wizardStep > tab.num;
            return (
              <button
                key={tab.num}
                type="button"
                onClick={() => setWizardStep(tab.num)}
                className={`py-3 px-4 text-center border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-blue-700 text-blue-800 bg-white font-semibold'
                    : past
                      ? 'border-transparent text-slate-800 hover:bg-white/60'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {wizardStep === 1 && (
            <section className="space-y-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Where are you in school or college right now?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  We will jump your roadmap straight to the decisions that matter most at your stage.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STAGE_OPTIONS.map((item) => {
                  const selected = stage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStage(item.id)}
                      className={`text-left p-4 rounded-xl border transition-colors min-h-[44px] ${
                        selected
                          ? 'border-blue-700 bg-blue-50/70 text-slate-900 ring-1 ring-blue-700'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{item.label}</span>
                        {selected && <Check className="w-4 h-4 text-blue-700 shrink-0" />}
                      </div>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.question}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {wizardStep === 2 && (
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    Choose a direction—or let a 3-question quiz match you
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5">
                    You can switch tracks anytime without losing checklist progress.
                  </p>
                </div>

                <div className="inline-flex p-1 bg-slate-100 rounded-lg shrink-0 self-start">
                  <button
                    type="button"
                    onClick={() => setQuizMode(true)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      quizMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Help Me Pick (Quiz)
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizMode(false)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      !quizMode ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Pick Manually
                  </button>
                </div>
              </div>

              {quizMode ? (
                <div className="space-y-5">
                  {QUIZ_QUESTIONS.map((q, qIdx) => (
                    <div key={q.id} className="space-y-2.5">
                      <p className="text-sm font-semibold text-slate-900">
                        {qIdx + 1}. {q.prompt}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isChosen = quizAnswers[q.id] === optIdx;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => handleSelectQuizOption(q.id, optIdx)}
                              className={`text-left p-3 rounded-xl border transition-colors ${
                                isChosen
                                  ? 'border-blue-700 bg-blue-50/70 ring-1 ring-blue-700'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <p className="text-xs font-semibold text-slate-900 leading-snug">
                                {opt.label}
                              </p>
                              <p className="text-xs text-slate-500 mt-1">{opt.hint}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {answeredCount > 0 && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <Compass className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-medium text-slate-500">
                            Top Match ({answeredCount}/3 answered)
                          </p>
                          <p className="text-sm font-semibold text-slate-900">
                            {TRACK_BLUEPRINTS[topMatch].title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            Runner-up: {TRACK_BLUEPRINTS[sortedRecommendations[1]].shortTitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-emerald-700 whitespace-nowrap">
                        Selected for Roadmap
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(TRACK_BLUEPRINTS) as CareerTrackId[]).map((trackKey) => {
                    const item = TRACK_BLUEPRINTS[trackKey];
                    const selected = track === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTrack(item.id)}
                        className={`text-left p-4 rounded-xl border transition-colors min-h-[44px] ${
                          selected
                            ? 'border-blue-700 bg-blue-50/70 text-slate-900 ring-1 ring-blue-700'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{item.shortTitle}</span>
                          {selected && <Check className="w-4 h-4 text-blue-700 shrink-0" />}
                        </div>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {item.tagline}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {wizardStep === 3 && (
            <section className="space-y-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  How many hours per week can you comfortably spend?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  We adjust your estimated course timeline so the roadmap stays realistic around exams or classes.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PACE_OPTIONS.map((item) => {
                  const selected = pace === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPace(item.id)}
                      className={`text-left p-4 rounded-xl border transition-colors min-h-[44px] ${
                        selected
                          ? 'border-blue-700 bg-blue-50/70 text-slate-900 ring-1 ring-blue-700'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold">{item.label}</p>
                        {selected && <Check className="w-4 h-4 text-blue-700 shrink-0" />}
                      </div>
                      <p className="text-xs font-mono tabular-nums text-slate-600 mt-2">
                        {item.hoursLabel}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-medium text-slate-500">Your Path Summary</p>
                <p className="text-sm font-semibold text-slate-900">
                  {STAGE_OPTIONS.find((s) => s.id === stage)?.label} · {TRACK_BLUEPRINTS[track].title}
                </p>
                <p className="text-xs text-slate-600">
                  Pace: {PACE_OPTIONS.find((p) => p.id === pace)?.hoursLabel}
                </p>
              </div>
            </section>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4 shrink-0">
          {wizardStep > 1 ? (
            <button
              type="button"
              onClick={() => setWizardStep((prev) => (prev === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 min-h-[40px]"
            >
              Cancel
            </button>
          )}

          {wizardStep < 3 ? (
            <button
              type="button"
              onClick={() => setWizardStep((prev) => (prev === 1 ? 2 : 3))}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors min-h-[40px] whitespace-nowrap"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[40px] whitespace-nowrap"
            >
              Open My Personalized Roadmap
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

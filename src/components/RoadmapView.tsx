import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  Compass,
  ExternalLink,
  FolderGit2,
  SlidersHorizontal,
  Trophy,
  Wrench,
} from 'lucide-react';
import {
  CareerTrackId,
  PACE_OPTIONS,
  STAGE_OPTIONS,
  StudentProfile,
  StudentStageId,
  TRACK_BLUEPRINTS,
} from '../data/guidanceData';
import { NavTabId } from './TopBar';

interface RoadmapViewProps {
  profile: StudentProfile;
  activeStep: number;
  completedIds: string[];
  onChangeStep: (stepIndex: number) => void;
  onUpdateProfile: (next: Partial<StudentProfile>) => void;
  onToggleCompleted: (id: string) => void;
  onOpenOrientation: (quizFirst?: boolean) => void;
  onNavigateTab: (tab: NavTabId) => void;
}

const STEP_DEFINITIONS = [
  {
    index: 0,
    short: 'Direction',
    title: 'Choose a realistic direction first',
    nextAction:
      'Read what a real week looks like below, then try the 48-hour weekend test before committing months.',
  },
  {
    index: 1,
    short: 'Study Plan',
    title: 'Follow one ordered free syllabus',
    nextAction:
      'Start with Course 01 only. Check it off when finished before opening the next course.',
  },
  {
    index: 2,
    short: 'Skills',
    title: 'Check off essential skills in order',
    nextAction:
      'Focus on Foundation skills first. You do not need every tool before starting your Starter build.',
  },
  {
    index: 3,
    short: 'Projects',
    title: 'Build 3 proof-of-work projects',
    nextAction:
      'Pick the Starter Build and finish it in one weekend with a live link you can actually click.',
  },
  {
    index: 4,
    short: 'Hackathons',
    title: 'Ship fast in beginner hackathons',
    nextAction:
      'Pick one beginner-friendly weekend challenge to practice shipping a working demo under a deadline.',
  },
  {
    index: 5,
    short: 'Internships & Job',
    title: 'Turn proof into interviews & offers',
    nextAction:
      'Verify your portfolio against the target milestone below, then open the First Job Playbook.',
  },
];

export default function RoadmapView({
  profile,
  activeStep,
  completedIds,
  onChangeStep,
  onUpdateProfile,
  onToggleCompleted,
  onOpenOrientation,
  onNavigateTab,
}: RoadmapViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const stageInfo = STAGE_OPTIONS.find((s) => s.id === profile.stage) || STAGE_OPTIONS[2];
  const track = TRACK_BLUEPRINTS[profile.track];
  const paceInfo = PACE_OPTIONS.find((p) => p.id === profile.pace) || PACE_OPTIONS[1];

  const coursesDone = track.courses.filter((c) => completedIds.includes(c.id)).length;
  const skillsDone = track.skills.filter((s) => completedIds.includes(s.id)).length;
  const projectsDone = track.projects.filter((p) => completedIds.includes(p.id)).length;

  const totalTrackChecklistItems =
    track.courses.length + track.skills.length + track.projects.length;
  const completedTrackItems = coursesDone + skillsDone + projectsDone;
  const progressPct =
    totalTrackChecklistItems > 0
      ? Math.round((completedTrackItems / totalTrackChecklistItems) * 100)
      : 0;

  const totalCourseWeeks = Math.max(
    1,
    Math.round(
      track.courses.reduce((acc, item) => acc + item.durationWeeks, 0) * paceInfo.multiplier
    )
  );

  const getStepStatusText = (idx: number): string => {
    if (idx === 1) return `${coursesDone}/${track.courses.length} courses`;
    if (idx === 2) return `${skillsDone}/${track.skills.length} skills`;
    if (idx === 3) return `${projectsDone}/${track.projects.length} built`;
    if (idx === stageInfo.recommendedStepIndex) return 'Recommended start';
    return 'Guide step';
  };

  const currentStepDef = STEP_DEFINITIONS[activeStep];

  return (
    <div className="space-y-8">
      {/* Compact Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-2">
              <span>Step-by-Step Student Roadmap</span>
              <span aria-hidden="true">·</span>
              <span>{stageInfo.label}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-700 font-semibold">{track.shortTitle}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15]">
              One clear path from &ldquo;Where do I start?&rdquo; to your first job.
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {stageInfo.priorityFocus}
            </p>
          </div>

          <div className="space-y-4 pt-5 border-t border-slate-200">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenOrientation(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
              >
                Personalize My Path
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenOrientation(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors min-h-[44px] whitespace-nowrap"
              >
                Not Sure What to Pick? Take 3-Question Quiz
              </button>
            </div>

            {/* Instant Stage Switcher directly accessible */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1" role="group" aria-label="Quick stage switch">
              <span className="text-xs text-slate-500 mr-1.5">I am in:</span>
              {STAGE_OPTIONS.map((item) => {
                const active = profile.stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onUpdateProfile({ stage: item.id as StudentStageId });
                      onChangeStep(item.recommendedStepIndex);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          {!heroImgFailed ? (
            <img
              src="/src/assets/images/hero_study_desk_1796378458575.jpg"
              alt="Sunlit student study desk with notebook and clean roadmap plan"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-56 lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-56 lg:h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-6 text-center">
              <Compass className="w-9 h-9 text-blue-700 mb-2.5" />
              <p className="font-display text-base font-semibold text-slate-900">
                Structured Career Compass
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Stream, courses, skills, projects, hackathons, and internships in one flow.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Single Cohesive Active Path & Progress Bar */}
      <section className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label htmlFor="roadmap-track-select" className="block text-xs font-medium text-slate-500">
              Active Career Track
            </label>
            <select
              id="roadmap-track-select"
              value={profile.track}
              onChange={(e) => onUpdateProfile({ track: e.target.value as CareerTrackId })}
              className="mt-1 text-sm font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 min-h-[40px] focus:outline-none focus:border-blue-700"
            >
              {(Object.keys(TRACK_BLUEPRINTS) as CareerTrackId[]).map((key) => (
                <option key={key} value={key}>
                  {TRACK_BLUEPRINTS[key].title}
                </option>
              ))}
            </select>
          </div>

          <div className="h-9 w-px bg-slate-200 hidden sm:block" aria-hidden="true" />

          <div>
            <p className="text-xs font-medium text-slate-500">Estimated Syllabus</p>
            <p className="text-sm font-semibold text-slate-900 font-mono tabular-nums mt-1.5">
              ~{totalCourseWeeks} weeks ({paceInfo.hoursLabel})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 lg:min-w-[280px]">
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600">Track Checklist</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {completedTrackItems}/{totalTrackChecklistItems} ({progressPct}%)
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 rounded-full transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenOrientation(false)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg min-h-[40px] whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Customize
          </button>
        </div>
      </section>

      {/* Connected 6-Step Guided Rail */}
      <section className="space-y-4" aria-label="6-step guided roadmap">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {STEP_DEFINITIONS.map((step) => {
            const isCurrent = activeStep === step.index;
            const isRecommended = stageInfo.recommendedStepIndex === step.index;
            return (
              <button
                key={step.index}
                type="button"
                onClick={() => onChangeStep(step.index)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`text-left p-3.5 rounded-xl border transition-all duration-150 min-h-[44px] flex flex-col justify-between ${
                  isCurrent
                    ? 'border-blue-700 bg-white ring-1 ring-blue-700 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-mono tabular-nums font-semibold ${
                      isCurrent ? 'text-blue-700' : 'text-slate-500'
                    }`}
                  >
                    0{step.index + 1}
                  </span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isRecommended && !isCurrent ? 'text-blue-700 font-medium' : 'text-slate-500'
                    }`}
                  >
                    {getStepStatusText(step.index)}
                  </span>
                </div>
                <p
                  className={`text-sm font-semibold mt-1.5 truncate ${
                    isCurrent ? 'text-slate-900' : 'text-slate-700'
                  }`}
                >
                  {step.short}
                </p>
              </button>
            );
          })}
        </div>

        {/* Focused Active Step Workspace */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <p className="text-xs font-mono tabular-nums text-blue-700 font-medium">
                Step 0{activeStep + 1} of 06 · {currentStepDef.short}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
                {currentStepDef.title}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => onChangeStep(Math.max(0, activeStep - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none min-h-[40px] whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                disabled={activeStep === 5}
                onClick={() => onChangeStep(Math.min(5, activeStep + 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none min-h-[40px] whitespace-nowrap"
              >
                Next Step
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Calm Single-Action Focus Row */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs sm:text-sm text-slate-700">
              <span className="font-semibold text-slate-900">Your single focus here: </span>
              {currentStepDef.nextAction}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${profile.track}-${activeStep}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Step 1: Direction */}
              {activeStep === 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                        <Compass className="w-4 h-4 text-blue-700" />
                        What a real week looks like in {track.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-2">
                        {track.dayInLife}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200">
                      <h3 className="text-sm font-semibold text-slate-900">
                        48-Hour Weekend Test (Try before committing months)
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed mt-2">
                        {track.fortyEightHourTest}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200">
                      <h3 className="text-sm font-semibold text-slate-900">
                        Entry-level roles this leads to
                      </h3>
                      <p className="text-sm text-slate-600 mt-2">
                        {track.entryRoles.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {profile.stage === 'after_10' || profile.stage === 'class_11_12'
                          ? 'Recommended Class 11–12 Streams'
                          : 'Common Academic Entry Paths'}
                      </h3>
                      <ul className="space-y-2 text-sm text-slate-700">
                        {track.recommendedStreamsAfter10.map((stream) => (
                          <li key={stream} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{stream}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-slate-500 leading-relaxed pt-2">
                        Compare Science (PCM), Science (PCB), Commerce + Math, and Humanities side-by-side to see what degrees each opens.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigateTab('streams')}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-colors min-h-[44px]"
                    >
                      Open Stream & Career Comparator
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Study Plan */}
              {activeStep === 1 && (
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {track.courses.map((course) => {
                    const done = completedIds.includes(course.id);
                    const adjustedWeeks = Math.max(
                      1,
                      Math.round(course.durationWeeks * paceInfo.multiplier)
                    );
                    return (
                      <div
                        key={course.id}
                        className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                          done ? 'bg-emerald-50/35' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <button
                            type="button"
                            onClick={() => onToggleCompleted(course.id)}
                            aria-label={
                              done
                                ? `Mark ${course.title} incomplete`
                                : `Mark ${course.title} complete`
                            }
                            className="mt-0.5 text-slate-400 hover:text-blue-700 shrink-0 min-h-[24px] min-w-[24px]"
                          >
                            {done ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Circle className="w-5 h-5" />
                            )}
                          </button>
                          <div>
                            <div className="text-xs text-slate-500 font-mono tabular-nums flex flex-wrap items-center gap-2">
                              <span>Course 0{course.order}</span>
                              <span aria-hidden="true">·</span>
                              <span>{course.provider}</span>
                              <span aria-hidden="true">·</span>
                              <span>~{adjustedWeeks} wks</span>
                              <span aria-hidden="true">·</span>
                              <span>{course.cost}</span>
                              {done && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-emerald-700 font-sans font-medium">
                                    Completed
                                  </span>
                                </>
                              )}
                            </div>
                            <h3
                              className={`text-base font-semibold mt-1 ${
                                done ? 'text-slate-500 line-through' : 'text-slate-900'
                              }`}
                            >
                              {course.title}
                            </h3>
                            <p className="text-sm text-slate-600 mt-1">{course.outcome}</p>
                          </div>
                        </div>

                        <a
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-800 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]"
                        >
                          Open Free Course
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Step 3: Core Skills */}
              {activeStep === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {track.skills.map((skill) => {
                      const done = completedIds.includes(skill.id);
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => onToggleCompleted(skill.id)}
                          className={`text-left p-4 rounded-xl border transition-colors flex items-start gap-3 ${
                            done
                              ? 'border-emerald-200 bg-emerald-50/40'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1">
                            <div className="text-xs text-slate-500 font-mono tabular-nums flex items-center gap-2">
                              <span>{skill.tier}</span>
                              <span aria-hidden="true">·</span>
                              <span>~{skill.estimatedWeeks} wk</span>
                              {done && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-emerald-700 font-sans font-medium">
                                    Completed
                                  </span>
                                </>
                              )}
                            </div>
                            <p className="text-sm font-semibold text-slate-900">{skill.name}</p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {skill.whyItMatters}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigateTab('projects')}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      Open Full Skills & Project Lab
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Projects */}
              {activeStep === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {track.projects.map((proj) => {
                      const done = completedIds.includes(proj.id);
                      return (
                        <div
                          key={proj.id}
                          className={`p-5 rounded-xl border flex flex-col justify-between space-y-4 ${
                            done
                              ? 'border-emerald-200 bg-emerald-50/30'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="text-xs text-slate-500 font-mono tabular-nums flex items-center gap-2">
                              <span>{proj.tier}</span>
                              <span aria-hidden="true">·</span>
                              <span>{proj.buildTime}</span>
                            </div>
                            <h3 className="font-display text-lg font-semibold text-slate-900">
                              {proj.title}
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
                            <p className="text-xs text-slate-500">
                              Tools: {proj.tools.join(', ')}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-slate-200 space-y-3">
                            <p className="text-xs text-slate-600 leading-relaxed">
                              <span className="font-semibold text-slate-800">Why it stands out: </span>
                              {proj.recruiterSignal}
                            </p>
                            <button
                              type="button"
                              onClick={() => onToggleCompleted(proj.id)}
                              className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[40px] ${
                                done
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              {done ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                  Project Shipped
                                </>
                              ) : (
                                <>
                                  <Wrench className="w-4 h-4 text-slate-500" />
                                  Mark as Shipped
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigateTab('projects')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" />
                      Check Off Step-by-Step Project Deliverables
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Hackathons */}
              {activeStep === 4 && (
                <div className="space-y-4">
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {track.hackathons.map((hack) => (
                      <div
                        key={hack.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                      >
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                            <span>{hack.organizer}</span>
                            <span aria-hidden="true">·</span>
                            <span>{hack.cadence}</span>
                            <span aria-hidden="true">·</span>
                            <span>{hack.format}</span>
                            {hack.beginnerFriendly && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-emerald-700 font-medium">
                                  Beginner Friendly
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base font-semibold text-slate-900">{hack.name}</h3>
                          <p className="text-sm text-slate-600">{hack.whyJoin}</p>
                        </div>
                        <a
                          href={hack.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-800 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center min-h-[40px]"
                        >
                          Visit Platform
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => onNavigateTab('opportunities')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
                    >
                      <Trophy className="w-3.5 h-3.5" />
                      Browse All Hackathons & Internships in One Hub
                    </button>
                  </div>
                </div>
              )}

              {/* Step 6: Internships & First Job */}
              {activeStep === 5 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-blue-700" />
                      Verified Internship & Entry-Level Portals
                    </h3>
                    <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                      {track.internshipPortals.map((portal) => (
                        <div
                          key={portal.name}
                          className="p-4 flex items-center justify-between gap-4 bg-white"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{portal.name}</p>
                            <p className="text-xs text-slate-600 mt-0.5">{portal.focus}</p>
                          </div>
                          <a
                            href={portal.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                          >
                            Open
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-blue-700" />
                        First-Job Readiness Target
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {track.firstJobMilestone}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Use our First Job Playbook to audit your 1-page resume, customize cold outreach emails, and map your 4-week interview sprint.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNavigateTab('playbook')}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors min-h-[44px]"
                    >
                      Open First Job Playbook
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Step-by-Step Guide Footer */}
          <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => onChangeStep(Math.max(0, activeStep - 1))}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              {activeStep > 0
                ? `Back to 0${activeStep}. ${STEP_DEFINITIONS[activeStep - 1].short}`
                : 'Start of Roadmap'}
            </button>

            {activeStep < 5 ? (
              <button
                type="button"
                onClick={() => onChangeStep(activeStep + 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors min-h-[44px]"
              >
                Continue to 0{activeStep + 2}. {STEP_DEFINITIONS[activeStep + 1].short}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigateTab('playbook')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors min-h-[44px]"
              >
                Go to First Job Playbook
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

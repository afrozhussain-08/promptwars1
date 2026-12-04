import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import {
  CareerTrackId,
  STREAMS_DATA,
  TRACK_BLUEPRINTS,
} from '../data/guidanceData';

interface StreamsViewProps {
  activeTrack: CareerTrackId;
  onSelectTrack: (track: CareerTrackId) => void;
}

type MathFilter = 'all' | 'High' | 'Moderate' | 'Low / Optional';
type GoalFilter = 'all' | 'tech' | 'bio' | 'business' | 'creative';

const STREAM_GOAL_MAP: Record<string, GoalFilter[]> = {
  pcm: ['tech', 'business', 'creative'],
  pcb: ['bio', 'creative'],
  commerce_math: ['business', 'tech'],
  humanities: ['creative', 'business'],
};

export default function StreamsView({ activeTrack, onSelectTrack }: StreamsViewProps) {
  const [mathFilter, setMathFilter] = useState<MathFilter>('all');
  const [goalFilter, setGoalFilter] = useState<GoalFilter>('all');

  const filteredStreams = STREAMS_DATA.filter((stream) => {
    if (mathFilter !== 'all' && stream.mathIntensity !== mathFilter) return false;
    if (goalFilter !== 'all' && !(STREAM_GOAL_MAP[stream.id] ?? []).includes(goalFilter)) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-12">
      {/* Section 1: After Class 10 Stream Selector */}
      <section className="space-y-6">
        <div className="flex flex-col gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              After Class 10 Decision Guide
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Choose a stream by the doors it opens, not guesswork
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Filter by what you want to explore and your comfort with Mathematics to compare eligible degrees and realistic career paths honestly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              role="group"
              aria-label="Filter streams by interest area"
            >
              {(
                [
                  { id: 'all', label: 'All Interests' },
                  { id: 'tech', label: 'Tech & Engineering' },
                  { id: 'bio', label: 'Medicine & Bio' },
                  { id: 'business', label: 'Business & Finance' },
                  { id: 'creative', label: 'Design, Law & Media' },
                ] as { id: GoalFilter; label: string }[]
              ).map((opt) => {
                const isSelected = goalFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGoalFilter(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto"
              role="group"
              aria-label="Filter streams by math intensity"
            >
              {(['all', 'High', 'Moderate', 'Low / Optional'] as MathFilter[]).map((opt) => {
                const isSelected = mathFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMathFilter(opt)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      isSelected
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt === 'all' ? 'Any Math' : `Math: ${opt}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredStreams.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
            <p className="font-display text-lg font-semibold text-slate-900">
              No stream matches that exact combination
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Reset the filters below to compare all four Class 11–12 streams side-by-side.
            </p>
            <button
              type="button"
              onClick={() => {
                setGoalFilter('all');
                setMathFilter('all');
              }}
              className="inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg min-h-[40px]"
            >
              Show All Streams
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredStreams.map((stream) => (
              <article
                key={stream.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-slate-500 font-mono tabular-nums flex items-center gap-2">
                      <span>Class 11–12 Stream</span>
                      <span aria-hidden="true">·</span>
                      <span>Math Load: {stream.mathIntensity}</span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-slate-900 mt-1">
                      {stream.name}
                    </h2>
                    <p className="text-xs text-slate-600 mt-1.5">
                      Subjects: {stream.subjects.join(', ')}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                    <div>
                      <p className="text-xs font-semibold text-slate-900 mb-1.5">Degrees Unlocked</p>
                      <ul className="space-y-1 text-xs text-slate-600 leading-relaxed">
                        {stream.degreesUnlocked.map((deg) => (
                          <li key={deg}>• {deg}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 mb-1.5">Careers Unlocked</p>
                      <ul className="space-y-1 text-xs text-slate-600 leading-relaxed">
                        {stream.careersUnlocked.map((car) => (
                          <li key={car}>• {car}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 space-y-2 text-xs leading-relaxed">
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">Good fit if: </span>
                      {stream.bestIf}
                    </p>
                    <p className="text-slate-600">
                      <span className="font-semibold text-slate-800">Watch out for: </span>
                      {stream.watchOut}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Explore a matching roadmap:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stream.recommendedTracks.slice(0, 3).map((trackId) => (
                      <button
                        key={trackId}
                        type="button"
                        onClick={() => onSelectTrack(trackId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap"
                      >
                        {TRACK_BLUEPRINTS[trackId].shortTitle}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Career Track Explorer */}
      <section className="space-y-6 pt-6 border-t border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-blue-700" />
            College & Career Explorer
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Compare what you actually do every week in each career
          </h2>
          <p className="text-sm text-slate-600">
            Don&apos;t pick a career by title alone—try a 48-hour weekend test first, then load its full roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(Object.keys(TRACK_BLUEPRINTS) as CareerTrackId[]).map((key) => {
            const track = TRACK_BLUEPRINTS[key];
            const isCurrent = activeTrack === track.id;
            return (
              <article
                key={track.id}
                className={`bg-white rounded-xl border p-6 flex flex-col justify-between space-y-5 ${
                  isCurrent ? 'border-blue-700 ring-1 ring-blue-700' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 flex items-center justify-between gap-2">
                    <span>{track.courses.length} Free Courses · {track.projects.length} Projects</span>
                    {isCurrent && (
                      <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {track.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{track.dayInLife}</p>

                  <div className="pt-3 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-900">48-Hour Interest Test</p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {track.fortyEightHourTest}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors min-h-[44px] whitespace-nowrap ${
                    isCurrent
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  {isCurrent ? 'Open This Roadmap' : 'Choose & Open Roadmap'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

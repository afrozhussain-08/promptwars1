import { useState } from 'react';
import { CheckCircle2, Circle, FolderGit2, Layers } from 'lucide-react';
import { CareerTrackId, TRACK_BLUEPRINTS } from '../data/guidanceData';

interface ProjectsViewProps {
  activeTrack: CareerTrackId;
  completedIds: string[];
  onChangeTrack: (track: CareerTrackId) => void;
  onToggleCompleted: (id: string) => void;
}

export default function ProjectsView({
  activeTrack,
  completedIds,
  onChangeTrack,
  onToggleCompleted,
}: ProjectsViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const track = TRACK_BLUEPRINTS[activeTrack];

  const completedSkillsCount = track.skills.filter((s) => completedIds.includes(s.id)).length;
  const completedProjectsCount = track.projects.filter((p) => completedIds.includes(p.id)).length;

  return (
    <div className="space-y-12">
      {/* Header + Photo Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500">
              Skills & Project Lab · {track.shortTitle}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Learn the right skills in order, then prove them with 3 builds
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Employers and internship leads care far less about how many videos you watched than whether you can ship a clean, working project from scratch.
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-200">
            <p className="text-xs font-medium text-slate-500">Select Track</p>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(TRACK_BLUEPRINTS) as CareerTrackId[]).map((key) => {
                const item = TRACK_BLUEPRINTS[key];
                const isSelected = activeTrack === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeTrack(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      isSelected
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    {item.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          {!imgFailed ? (
            <img
              src="/src/assets/images/students_hackathon_collab_1796378458937.jpg"
              alt="Students collaborating on laptops and project sketches at a campus table"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-60 lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-60 lg:h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-8 text-center">
              <Layers className="w-10 h-10 text-blue-700 mb-3" />
              <p className="font-display text-lg font-semibold text-slate-900">
                Proof Over Certificates
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Three structured projects beat twenty passive tutorials.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Skills Matrix */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              01. Core Skill Sequence
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Click any skill as you build comfort with it. Start with Foundation, then Core Tools.
            </p>
          </div>
          <div className="sm:w-56 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-700">
              <span>Skills mastered</span>
              <span className="font-semibold text-slate-900">
                {completedSkillsCount} / {track.skills.length}
              </span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-full transition-all duration-200"
                style={{
                  width: `${track.skills.length ? Math.round((completedSkillsCount / track.skills.length) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {track.skills.map((skill) => {
            const done = completedIds.includes(skill.id);
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => onToggleCompleted(skill.id)}
                className={`w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 transition-colors ${
                  done ? 'bg-emerald-50/35 hover:bg-emerald-50/60' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="text-xs text-slate-500 font-mono tabular-nums flex flex-wrap items-center gap-2">
                      <span>{skill.tier}</span>
                      <span aria-hidden="true">·</span>
                      <span>~{skill.estimatedWeeks} wk</span>
                      {done && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 font-sans font-medium">Completed</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 mt-0.5">
                      {skill.name}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{skill.whyItMatters}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progressive Project Blueprints */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              02. Three-Tier Project Blueprints
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Build these three scopes sequentially. Check off individual deliverables as you finish them.
            </p>
          </div>
          <div className="sm:w-56 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-700">
              <span>Projects shipped</span>
              <span className="font-semibold text-slate-900">
                {completedProjectsCount} / {track.projects.length}
              </span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 rounded-full transition-all duration-200"
                style={{
                  width: `${track.projects.length ? Math.round((completedProjectsCount / track.projects.length) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {track.projects.map((project) => {
            const shipped = completedIds.includes(project.id);
            return (
              <article
                key={project.id}
                className={`bg-white border rounded-xl p-6 flex flex-col justify-between space-y-5 ${
                  shipped ? 'border-emerald-300' : 'border-slate-200'
                }`}
              >
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-slate-500 font-mono tabular-nums flex items-center gap-2">
                      <span>{project.tier} Build</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.buildTime}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-slate-900 mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 space-y-2">
                    <p className="text-xs font-semibold text-slate-900">Must-Have Deliverables</p>
                    <div className="space-y-1.5">
                      {project.deliverables.map((deliv, idx) => {
                        const delivId = `${project.id}-d-${idx}`;
                        const delivDone = completedIds.includes(delivId);
                        return (
                          <button
                            key={delivId}
                            type="button"
                            onClick={() => onToggleCompleted(delivId)}
                            className="w-full text-left flex items-start gap-2 text-xs text-slate-700 hover:text-slate-900 py-1"
                          >
                            {delivDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            )}
                            <span className={delivDone ? 'line-through text-slate-500' : ''}>
                              {deliv}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs">
                    <p className="text-slate-500">
                      <span className="font-semibold text-slate-800">Stack: </span>
                      {project.tools.join(' · ')}
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Recruiter Signal: </span>
                      {project.recruiterSignal}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCompleted(project.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border transition-colors min-h-[44px] whitespace-nowrap ${
                    shipped
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <FolderGit2 className="w-4 h-4" />
                  {shipped ? 'Shipped to Portfolio' : 'Mark Project Shipped'}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

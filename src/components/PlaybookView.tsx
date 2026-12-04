import { useState } from 'react';
import { Briefcase, Check, CheckCircle2, Circle, Copy } from 'lucide-react';
import {
  CareerTrackId,
  INTERVIEW_TIMELINE,
  OUTREACH_TEMPLATES,
  RESUME_AUDIT_ITEMS,
  TRACK_BLUEPRINTS,
} from '../data/guidanceData';

interface PlaybookViewProps {
  activeTrack: CareerTrackId;
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
}

export default function PlaybookView({
  activeTrack,
  completedIds,
  onToggleCompleted,
}: PlaybookViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [studentName, setStudentName] = useState('Aarav');
  const [customRole, setCustomRole] = useState<string | null>(null);
  const [customProject, setCustomProject] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const track = TRACK_BLUEPRINTS[activeTrack];
  const targetRole = customRole ?? (track.entryRoles[0] || 'Intern');
  const bestProject = customProject ?? (track.projects[1]?.title || 'my latest project');

  const checkedAuditCount = RESUME_AUDIT_ITEMS.filter((item) =>
    completedIds.includes(item.id)
  ).length;
  const auditPct = Math.round((checkedAuditCount / RESUME_AUDIT_ITEMS.length) * 100);

  const readinessLabel =
    checkedAuditCount >= 7
      ? 'Ready to Apply'
      : checkedAuditCount >= 4
        ? 'Almost Ready — Fix Remaining Proof'
        : 'Foundation Needed Before Applying';

  const formatTemplate = (raw: string) =>
    raw
      .replaceAll('{name}', studentName.trim() || '[Your Name]')
      .replaceAll('{role}', targetRole.trim() || '[Target Role]')
      .replaceAll('{project}', bestProject.trim() || '[Best Project]');

  const handleCopy = async (id: string, subject: string, body: string) => {
    const fullText = `Subject: ${formatTemplate(subject)}\n\n${formatTemplate(body)}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-12">
      {/* Header Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500">
              Internships & First Job Playbook · {track.shortTitle}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              How students actually land their first internship or entry-level offer
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sending 200 generic resumes rarely works. A tight 1-page resume backed by 2 live project links, early portal applications, and short honest cold emails gets interviews.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500">Target Milestone for {track.shortTitle}</p>
              <p className="text-sm font-medium text-slate-900 mt-0.5">{track.firstJobMilestone}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          {!imgFailed ? (
            <img
              src="/src/assets/images/first_job_workspace_1796378460450.jpg"
              alt="Clean modern engineering and design desk by a bright studio window"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-60 lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-60 lg:h-full bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-8 text-center">
              <Briefcase className="w-10 h-10 text-blue-700 mb-3" />
              <p className="font-display text-lg font-semibold text-slate-900">
                First Job Readiness
              </p>
              <p className="text-sm text-slate-600 mt-1">
                1-page proof, targeted outreach, and weekly interview practice.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Resume Audit + 4-Week Timeline */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                01. Eight-Point Resume & Portfolio Audit
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Verify every item before submitting applications.
              </p>
            </div>
            <div className="sm:w-56 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span
                  className={`font-medium ${
                    checkedAuditCount >= 7 ? 'text-emerald-700' : 'text-blue-700'
                  }`}
                >
                  {readinessLabel}
                </span>
                <span className="font-mono tabular-nums text-slate-700">
                  {checkedAuditCount}/{RESUME_AUDIT_ITEMS.length}
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    checkedAuditCount >= 7 ? 'bg-emerald-600' : 'bg-blue-700'
                  }`}
                  style={{ width: `${auditPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
            {RESUME_AUDIT_ITEMS.map((item) => {
              const done = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleCompleted(item.id)}
                  className={`w-full text-left p-4 flex items-start gap-3 transition-colors ${
                    done ? 'bg-emerald-50/35' : 'hover:bg-slate-50'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-sm leading-relaxed ${
                      done ? 'text-slate-500 line-through' : 'text-slate-800'
                    }`}
                  >
                    {item.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              02. Four-Week Interview Sprint
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              A calm weekly rhythm when you are ready to apply.
            </p>
          </div>

          <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
            {INTERVIEW_TIMELINE.map((step) => (
              <div key={step.week} className="p-4 sm:p-5 space-y-1">
                <p className="text-xs font-mono tabular-nums text-blue-700 font-medium">
                  {step.week}
                </p>
                <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cold Outreach Customizer */}
      <section className="space-y-6 pt-6 border-t border-slate-200">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            03. Ready-to-Send Outreach Templates
          </h2>
          <p className="text-sm text-slate-600">
            Fill in your details once below, then copy clean messages for founders, alumni, or hackathon teammates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-slate-200 rounded-xl p-5">
          <div>
            <label htmlFor="tpl-name" className="block text-xs font-medium text-slate-700 mb-1.5">
              Your First Name
            </label>
            <input
              id="tpl-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700 focus:bg-white min-h-[40px]"
            />
          </div>
          <div>
            <label htmlFor="tpl-role" className="block text-xs font-medium text-slate-700 mb-1.5">
              Target Role
            </label>
            <input
              id="tpl-role"
              type="text"
              value={targetRole}
              onChange={(e) => setCustomRole(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700 focus:bg-white min-h-[40px]"
            />
          </div>
          <div>
            <label htmlFor="tpl-project" className="block text-xs font-medium text-slate-700 mb-1.5">
              Your Strongest Project
            </label>
            <input
              id="tpl-project"
              type="text"
              value={bestProject}
              onChange={(e) => setCustomProject(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700 focus:bg-white min-h-[40px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {OUTREACH_TEMPLATES.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <article
                key={tpl.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-500">{tpl.audience}</p>
                    <h3 className="font-display text-lg font-semibold text-slate-900 mt-0.5">
                      {tpl.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-700 font-medium">
                    Subject: {formatTemplate(tpl.subject)}
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                    {formatTemplate(tpl.body)}
                  </pre>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(tpl.id, tpl.subject, tpl.body)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[40px] whitespace-nowrap ${
                    isCopied
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Message
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

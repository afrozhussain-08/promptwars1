import { useState } from 'react';
import { Bookmark, ExternalLink, Search } from 'lucide-react';
import {
  CareerTrackId,
  OPPORTUNITIES_DATA,
  OpportunityCategory,
  TRACK_BLUEPRINTS,
} from '../data/guidanceData';

interface OpportunitiesViewProps {
  activeTrack: CareerTrackId;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const CATEGORIES: ('All' | OpportunityCategory)[] = [
  'All',
  'Hackathons',
  'Internships',
  'Courses & Fellowships',
  'First Job Portals',
];

export default function OpportunitiesView({
  activeTrack,
  savedIds,
  onToggleSave,
}: OpportunitiesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | OpportunityCategory>('All');
  const [selectedTrack, setSelectedTrack] = useState<'all' | CareerTrackId>(activeTrack);
  const [beginnerOnly, setBeginnerOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const filtered = OPPORTUNITIES_DATA.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (selectedTrack !== 'all' && !item.tracks.includes(selectedTrack)) return false;
    if (beginnerOnly && !item.beginnerFriendly) return false;
    if (savedOnly && !savedIds.includes(item.id)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-medium text-slate-500">
          Unified Student Opportunity Hub
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Courses, hackathons, internships, and entry-level job boards in one place
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Stop juggling twenty open tabs. Filter verified student platforms by your track, bookmark the ones you want to apply to this month, and open them directly.
        </p>
      </div>

      {/* Filter Toolbar */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category segmented control */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="group"
            aria-label="Filter by opportunity category"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search platforms, e.g. Kaggle..."
              aria-label="Search opportunities"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:bg-white min-h-[40px]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="track-filter" className="text-xs font-medium text-slate-600">
              Track:
            </label>
            <select
              id="track-filter"
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value as 'all' | CareerTrackId)}
              className="text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 min-h-[36px] focus:outline-none focus:border-blue-700"
            >
              <option value="all">All Career Tracks</option>
              {(Object.keys(TRACK_BLUEPRINTS) as CareerTrackId[]).map((key) => (
                <option key={key} value={key}>
                  {TRACK_BLUEPRINTS[key].shortTitle}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setBeginnerOnly((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap min-h-[36px] ${
                beginnerOnly
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {beginnerOnly ? 'Showing Beginner Friendly' : 'Beginner Friendly Only'}
            </button>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap min-h-[36px] font-mono tabular-nums ${
                savedOnly
                  ? 'border-blue-700 bg-blue-50 text-blue-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Saved ({savedIds.length})
            </button>
          </div>

          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Showing {filtered.length} of {OPPORTUNITIES_DATA.length} platforms
          </p>
        </div>
      </section>

      {/* Opportunity List / Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-slate-900">
            No opportunities match these filters
          </p>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try switching the track back to &ldquo;All Career Tracks&rdquo; or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedTrack('all');
              setBeginnerOnly(false);
              setSavedOnly(false);
              setSearchQuery('');
            }}
            className="inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg min-h-[40px]"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                    <span className="font-medium text-slate-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.format}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.cost}</span>
                    {item.beginnerFriendly && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 font-medium">Beginner Friendly</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors min-h-[40px] whitespace-nowrap ${
                      isSaved
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-blue-700' : ''}`} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    {item.actionLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

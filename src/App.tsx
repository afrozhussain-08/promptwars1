/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TopBar, { NavTabId } from './components/TopBar';
import OrientationModal from './components/OrientationModal';
import RoadmapView from './components/RoadmapView';
import StreamsView from './components/StreamsView';
import ProjectsView from './components/ProjectsView';
import OpportunitiesView from './components/OpportunitiesView';
import PlaybookView from './components/PlaybookView';
import {
  CareerTrackId,
  STAGE_OPTIONS,
  StudentProfile,
} from './data/guidanceData';

const STORAGE_KEY = 'wayfinder_student_state_v1';

interface PersistedState {
  profile: StudentProfile;
  activeStep: number;
  completedIds: string[];
  savedOpportunityIds: string[];
}

const DEFAULT_STATE: PersistedState = {
  profile: {
    stage: 'college_early',
    track: 'swe',
    pace: 'steady',
    undecidedMode: false,
  },
  activeStep: 2,
  completedIds: [],
  savedOpportunityIds: ['opp-1', 'opp-8'],
};

function loadSavedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      profile: parsed.profile ?? DEFAULT_STATE.profile,
      activeStep:
        typeof parsed.activeStep === 'number' ? parsed.activeStep : DEFAULT_STATE.activeStep,
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds
        : DEFAULT_STATE.completedIds,
      savedOpportunityIds: Array.isArray(parsed.savedOpportunityIds)
        ? parsed.savedOpportunityIds
        : DEFAULT_STATE.savedOpportunityIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadSavedState());
  const [activeTab, setActiveTab] = useState<NavTabId>('roadmap');
  const [orientationOpen, setOrientationOpen] = useState(false);
  const [quizFirst, setQuizFirst] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted environments
    }
  }, [state]);

  const handleOpenOrientation = (startInQuiz = false) => {
    setQuizFirst(startInQuiz);
    setOrientationOpen(true);
  };

  const handleSaveProfile = (nextProfile: StudentProfile) => {
    const stageConfig = STAGE_OPTIONS.find((s) => s.id === nextProfile.stage);
    setState((prev) => ({
      ...prev,
      profile: nextProfile,
      activeStep: stageConfig ? stageConfig.recommendedStepIndex : prev.activeStep,
    }));
    setActiveTab('roadmap');
  };

  const handleUpdateProfilePartial = (patch: Partial<StudentProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const handleToggleCompleted = (id: string) => {
    setState((prev) => {
      const exists = prev.completedIds.includes(id);
      return {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((item) => item !== id)
          : [...prev.completedIds, id],
      };
    });
  };

  const handleToggleSaveOpportunity = (id: string) => {
    setState((prev) => {
      const exists = prev.savedOpportunityIds.includes(id);
      return {
        ...prev,
        savedOpportunityIds: exists
          ? prev.savedOpportunityIds.filter((item) => item !== id)
          : [...prev.savedOpportunityIds, id],
      };
    });
  };

  const handleSelectTrackFromExplorer = (track: CareerTrackId) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, track },
    }));
    setActiveTab('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    setState(DEFAULT_STATE);
    setActiveTab('roadmap');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenOrientation={() => handleOpenOrientation(false)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'roadmap' && (
              <RoadmapView
                profile={state.profile}
                activeStep={state.activeStep}
                completedIds={state.completedIds}
                onChangeStep={(idx) => setState((prev) => ({ ...prev, activeStep: idx }))}
                onUpdateProfile={handleUpdateProfilePartial}
                onToggleCompleted={handleToggleCompleted}
                onOpenOrientation={handleOpenOrientation}
                onNavigateTab={(tab) => {
                  setActiveTab(tab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'streams' && (
              <StreamsView
                activeTrack={state.profile.track}
                onSelectTrack={handleSelectTrackFromExplorer}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsView
                activeTrack={state.profile.track}
                completedIds={state.completedIds}
                onChangeTrack={(track) => handleUpdateProfilePartial({ track })}
                onToggleCompleted={handleToggleCompleted}
              />
            )}

            {activeTab === 'opportunities' && (
              <OpportunitiesView
                activeTrack={state.profile.track}
                savedIds={state.savedOpportunityIds}
                onToggleSave={handleToggleSaveOpportunity}
              />
            )}

            {activeTab === 'playbook' && (
              <PlaybookView
                activeTrack={state.profile.track}
                completedIds={state.completedIds}
                onToggleCompleted={handleToggleCompleted}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Wayfinder · Step-by-step career, skill, project, and opportunity guide for students.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleOpenOrientation(false)}
              className="hover:text-slate-900 transition-colors"
            >
              Change Stage
            </button>
            <button
              type="button"
              onClick={handleResetProgress}
              className="hover:text-slate-900 transition-colors"
            >
              Reset Saved Progress
            </button>
          </div>
        </div>
      </footer>

      <OrientationModal
        isOpen={orientationOpen}
        profile={state.profile}
        initialQuizMode={quizFirst}
        onSave={handleSaveProfile}
        onClose={() => setOrientationOpen(false)}
      />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SafetyBanner } from './components/layout/SafetyBanner';
import { DeletionBanner } from './components/layout/DeletionBanner';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav } from './components/layout/BottomNav';
import { LandingHero } from './components/landing/LandingHero';
import { LanguageSelectionModal } from './components/onboarding/LanguageSelectionModal';
import { InitialAssessmentModal } from './components/onboarding/InitialAssessmentModal';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { CheckInFlow } from './components/checkin/CheckInFlow';
import { CheckInResult } from './components/checkin/CheckInResult';
import { CheckInHistory } from './components/checkin/CheckInHistory';
import { ChatView } from './components/chat/ChatView';
import { ResourcesDirectory } from './components/resources/ResourcesDirectory';
import { CopingToolsView } from './components/tools/CopingToolsView';
import { SettingsView } from './components/settings/SettingsView';
import { Tower3DLoader } from './components/common/Tower3DLoader';
import { MockBackendEngine } from './lib/storage/mockBackend';
import type { AppScreen, CheckIn } from './types';

// Map URL hashes to AppScreen states
const screenToHash: Record<AppScreen, string> = {
  landing: '#landing',
  home: '#home',
  checkins: '#checkins',
  checkin_flow: '#checkin_flow',
  checkin_result: '#checkin_result',
  chat: '#chat',
  resources: '#helplines',
  tools: '#tools',
  settings: '#settings',
  onboarding_language: '#onboarding',
  onboarding_assessment: '#assessment',
  onboarding_snapshot: '#snapshot',
  tool_detail: '#tools',
};

const hashToScreen = (hash: string): AppScreen => {
  const cleanHash = hash.toLowerCase().replace(/^#\/?/, '');
  if (cleanHash.includes('access_token=') || cleanHash.includes('refresh_token=')) {
    return 'home';
  }
  switch (cleanHash) {
    case 'home':
      return 'home';
    case 'checkins':
    case 'checkin-history':
    case 'history':
      return 'checkins';
    case 'checkin':
    case 'checkin_flow':
    case 'start-checkin':
      return 'checkin_flow';
    case 'checkin_result':
    case 'result':
      return 'checkin_result';
    case 'chat':
    case 'companion':
    case 'ai':
      return 'chat';
    case 'helplines':
    case 'helpline':
    case 'resources':
      return 'resources';
    case 'tools':
    case 'coping':
    case 'coping-tools':
      return 'tools';
    case 'settings':
    case 'profile':
      return 'settings';
    case 'landing':
    case '':
    default:
      return 'landing';
  }
};

const screenTransitionMessages: Record<string, { label: string; sublabel: string }> = {
  home: {
    label: 'Opening Dashboard',
    sublabel: 'Aligning your emotional baseline and latest index...',
  },
  checkins: {
    label: 'Loading Check-In History',
    sublabel: 'Retrieving your longitudinal well-being archives...',
  },
  checkin_flow: {
    label: 'Preparing Questionnaire',
    sublabel: 'Loading guided 10-item check-in reflection...',
  },
  chat: {
    label: 'Connecting to AI Companion',
    sublabel: 'Starting private, safe 24×7 conversation studio...',
  },
  resources: {
    label: 'Opening Helplines Directory',
    sublabel: 'Fetching verified 24×7 toll-free crisis bridges across India...',
  },
  tools: {
    label: 'Entering Coping Studio',
    sublabel: 'Preparing guided breathing rhythms & grounding tools...',
  },
  settings: {
    label: 'Loading Preferences',
    sublabel: 'Accessing profile & data sovereignty controls...',
  },
};

const MainApplication: React.FC = () => {
  const { user, isAuthenticated, loginWithGoogle } = useAuth();

  // Initialize screen directly from current URL hash
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(() => {
    return hashToScreen(window.location.hash);
  });

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionInfo, setTransitionInfo] = useState({
    label: 'Loading...',
    sublabel: 'Please wait a moment...',
  });

  const [checkins, setCheckins] = useState<CheckIn[]>([]);
  const [activeCheckInResult, setActiveCheckInResult] = useState<CheckIn | null>(null);

  // Modals
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);

  // Synchronize with URL hash changes (browser Back/Forward and direct URL access)
  useEffect(() => {
    const handleHashChange = () => {
      const targetScreen = hashToScreen(window.location.hash);
      if (targetScreen !== currentScreen) {
        if (targetScreen !== 'landing') {
          const info = screenTransitionMessages[targetScreen] || {
            label: 'Loading Section',
            sublabel: 'Updating view...',
          };
          setTransitionInfo(info);
          setIsTransitioning(true);
          setTimeout(() => {
            setCurrentScreen(targetScreen);
            setIsTransitioning(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 450);
        } else {
          setCurrentScreen('landing');
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentScreen]);

  useEffect(() => {
    setCheckins(MockBackendEngine.getCheckIns());
  }, []);

  const refreshCheckins = () => {
    setCheckins(MockBackendEngine.getCheckIns());
  };

  // Navigate helper that triggers the 3D tower loader animation on tab switch
  const navigateTo = (screen: AppScreen) => {
    const targetHash = screenToHash[screen] || '#landing';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }

    if (screen === currentScreen) return;

    if (screen !== 'landing') {
      const info = screenTransitionMessages[screen] || {
        label: 'Loading Section',
        sublabel: 'Updating view...',
      };
      setTransitionInfo(info);
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentScreen(screen);
        setIsTransitioning(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 450);
    } else {
      setCurrentScreen('landing');
    }
  };

  const handleStartCheckIn = () => {
    if (!isAuthenticated) {
      loginWithGoogle();
    }
    navigateTo('checkin_flow');
  };

  const handleCheckInCompleted = (result: CheckIn) => {
    refreshCheckins();
    setActiveCheckInResult(result);
    navigateTo('checkin_result');
  };

  const handleLanguageModalProceed = () => {
    setIsLangModalOpen(false);
    if (!user?.onboarding_completed) {
      setIsAssessmentModalOpen(true);
    }
  };

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
    navigateTo('home');
  };

  const isLandingPage = currentScreen === 'landing';

  return (
    <div
      className={`min-h-screen w-full font-sans selection:bg-stone-900 selection:text-white ${
        isLandingPage
          ? 'relative overflow-hidden bg-white'
          : 'flex flex-col bg-[#FAFAFA] text-stone-900'
      }`}
    >
      {/* 1. Global Persistent Safety & Deletion Banners (Only on Internal Pages) */}
      {!isLandingPage && (
        <>
          <SafetyBanner />
          <DeletionBanner />
        </>
      )}

      {/* 2. Responsive App Header floating above content */}
      <AppHeader
        currentScreen={currentScreen}
        onNavigate={navigateTo}
        onStartCheckIn={handleStartCheckIn}
        onOpenLanguageModal={() => setIsLangModalOpen(true)}
      />

      {/* 3. Main Screen View with 3D Tower Tab Transition */}
      {isLandingPage ? (
        /* FULLSCREEN VIDEO LANDING HERO (S1) -> #landing */
        <LandingHero
          onStartCheckIn={handleStartCheckIn}
          onLoginWithGoogle={handleGoogleLogin}
        />
      ) : isTransitioning ? (
        /* 3D TOWER LOADER ON TAB SWITCH */
        <div className="flex-1 flex items-center justify-center py-24 min-h-[65vh]">
          <Tower3DLoader
            label={transitionInfo.label}
            sublabel={transitionInfo.sublabel}
            variant="emerald"
          />
        </div>
      ) : (
        <main className="flex-1 pb-20 lg:pb-10 animate-fade-rise">
          {/* HOME DASHBOARD (S5) -> #home */}
          {currentScreen === 'home' && (
            <HomeDashboard
              checkins={checkins}
              onStartCheckIn={handleStartCheckIn}
              onOpenChat={() => navigateTo('chat')}
              onNavigate={navigateTo}
            />
          )}

          {/* PERIODIC CHECK-IN FLOW (S6) -> #checkin_flow */}
          {currentScreen === 'checkin_flow' && (
            <CheckInFlow
              onCancel={() => navigateTo(isAuthenticated ? 'home' : 'landing')}
              onCompleted={handleCheckInCompleted}
            />
          )}

          {/* CHECK-IN RESULT (S7) -> #checkin_result */}
          {currentScreen === 'checkin_result' && activeCheckInResult && (
            <CheckInResult
              checkin={activeCheckInResult}
              onGoHome={() => navigateTo('home')}
              onOpenChat={() => navigateTo('chat')}
              onOpenTools={() => navigateTo('tools')}
            />
          )}

          {/* CHECK-IN HISTORY (S8) -> #checkins */}
          {currentScreen === 'checkins' && (
            <CheckInHistory
              checkins={checkins}
              onStartNewCheckIn={handleStartCheckIn}
              onSelectCheckIn={(item) => {
                setActiveCheckInResult(item);
                navigateTo('checkin_result');
              }}
            />
          )}

          {/* 24×7 AI COMPANION CHAT (S9, S10) -> #chat */}
          {currentScreen === 'chat' && (
            <ChatView
              onOpenHelplines={() => navigateTo('resources')}
              onOpenTools={() => navigateTo('tools')}
            />
          )}

          {/* RESOURCES & HELPLINES DIRECTORY (S11) -> #helplines */}
          {currentScreen === 'resources' && <ResourcesDirectory />}

          {/* COPING TOOLS LIBRARY (S12) -> #tools */}
          {currentScreen === 'tools' && <CopingToolsView />}

          {/* SETTINGS & DATA SOVEREIGNTY (S13, S14, S15) -> #settings */}
          {currentScreen === 'settings' && (
            <SettingsView onOpenLanguageModal={() => setIsLangModalOpen(true)} />
          )}
        </main>
      )}

      {/* 4. Mobile Bottom Navigation */}
      {!isLandingPage && (
        <BottomNav
          currentScreen={currentScreen}
          onNavigate={navigateTo}
        />
      )}

      {/* 5. Language Selection Modal (S2) */}
      <LanguageSelectionModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
        onProceed={handleLanguageModalProceed}
      />

      {/* 6. Onboarding Welcome & Baseline Assessment Modal (S3, S4) */}
      <InitialAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
        onFinish={() => {
          refreshCheckins();
          navigateTo('home');
        }}
        onOpenChat={() => {
          refreshCheckins();
          navigateTo('chat');
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainApplication />
      </AuthProvider>
    </LanguageProvider>
  );
}

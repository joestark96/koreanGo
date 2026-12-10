import React, { useState, useEffect } from 'react';
import { setupIonicReact, IonApp, IonContent } from '@ionic/react';
import { Capacitor } from '@capacitor/core';
import { UserProfile, Unit, Flashcard, LessonNode } from './types';
import { sejongCurriculum } from './data/sejongCurriculum';
import { initialFlashcards } from './data/flashcardsData';
import { dbService } from './services/db';
import { sound } from './services/sound';
import { recordDailyLessonActivity, isStreakBroken } from './utils/dateUtils';
import { TopBar } from './components/TopBar';
import { BottomNav, NavTab } from './components/BottomNav';
import { QuizModal } from './components/Quiz/QuizModal';
import { RoadmapPage } from './pages/RoadmapPage';
import { HangulPage } from './pages/HangulPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { TheoryPage } from './pages/TheoryPage';
import { TopikTowerPage } from './pages/TopikTowerPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { WritingPage } from './pages/WritingPage';
import { SpeakingPage } from './pages/SpeakingPage';
import { ReadingsPage } from './pages/ReadingsPage';
import { MasteryPage } from './pages/MasteryPage';
import { ProfilePage } from './pages/ProfilePage';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

setupIonicReact({ mode: 'ios' });

export const App: React.FC = () => {
  const _isNative = Capacitor.isNativePlatform();
  void _isNative;

  const [activeTab, setActiveTab] = useState<NavTab>('roadmap');
  const [profile, setProfile] = useState<UserProfile>({
    id: 'local_user',
    username: 'Estudiante Sejong',
    xp: 0,
    streakDays: 0,
    lastActiveDate: '',
    hearts: 5,
    maxHearts: 5,
    gems: 50,
    soundEnabled: true,
    showRomanization: true,
    darkMode: false
  });
  const [units, setUnits] = useState<Unit[]>(sejongCurriculum);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialFlashcards);
  const [activeNode, setActiveNode] = useState<LessonNode | null>(null);

  useEffect(() => {
    const load = async () => {
      await dbService.init();
      const loadedProfile = await dbService.getProfile();
      if (isStreakBroken(loadedProfile.lastActiveDate)) {
        loadedProfile.streakDays = 0;
        await dbService.saveProfile(loadedProfile);
      }
      sound.enabled = loadedProfile.soundEnabled;
      setProfile(loadedProfile);
      setUnits(await dbService.getUnitsWithProgress());
      setFlashcards(await dbService.getFlashcards());
    };
    load();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', profile.darkMode);
  }, [profile.darkMode]);

  const updateProfile = async (patch: Partial<UserProfile>) => {
    const next = { ...profile, ...patch };
    if (patch.soundEnabled !== undefined) sound.enabled = patch.soundEnabled;
    setProfile(next);
    await dbService.saveProfile(next);
  };

  const handleLessonComplete = async (
    nodeId: string,
    stars: number,
    xpEarned: number,
    score: number,
    total: number
  ) => {
    const flatNodes = units.flatMap((u) => u.nodes);
    const idx = flatNodes.findIndex((n) => n.id === nodeId);
    const nextNodeId = idx >= 0 && idx + 1 < flatNodes.length ? flatNodes[idx + 1].id : null;

    const updatedUnits = units.map((u) => ({
      ...u,
      nodes: u.nodes.map((n) => {
        if (n.id === nodeId) {
          const updated = {
            ...n,
            unlocked: true,
            completedSteps: n.totalSteps,
            stars: Math.max(n.stars, stars)
          };
          dbService.saveLessonProgress({
            nodeId: n.id,
            unlocked: true,
            completedSteps: updated.completedSteps,
            stars: updated.stars
          });
          return updated;
        }
        if (nextNodeId && n.id === nextNodeId && !n.unlocked) {
          dbService.saveLessonProgress({
            nodeId: n.id,
            unlocked: true,
            completedSteps: n.completedSteps,
            stars: n.stars
          });
          return { ...n, unlocked: true };
        }
        return n;
      })
    }));

    setUnits(updatedUnits);

    const streakUpdate = recordDailyLessonActivity(profile.lastActiveDate, profile.streakDays);
    await updateProfile({
      xp: profile.xp + xpEarned,
      gems: profile.gems + 10,
      streakDays: streakUpdate.streakDays,
      lastActiveDate: streakUpdate.lastActiveDate
    });

    await dbService.addQuizHistory({
      id: `${Date.now()}`,
      nodeId,
      score,
      total,
      xpEarned,
      timestamp: new Date().toISOString()
    });

    setActiveNode(null);
  };

  const handleRateFlashcard = async (cardId: string, days: 1 | 2 | 4 | 7) => {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + days);

    const updated = flashcards.map((c) => {
      if (c.id !== cardId) return c;
      const isGood = days >= 4;
      return {
        ...c,
        srsLevel: isGood ? Math.min(3, c.srsLevel + 1) : Math.max(0, c.srsLevel),
        intervalDays: days,
        nextReviewDate: nextDate.toISOString(),
        timesReviewed: c.timesReviewed + 1,
        timesCorrect: c.timesCorrect + (isGood ? 1 : 0)
      };
    });

    setFlashcards(updated);
    await dbService.saveFlashcards(updated);
  };

  const handleResetProgress = async () => {
    await dbService.resetAllProgress();
    setProfile({
      id: 'local_user',
      username: 'Estudiante Sejong',
      xp: 0,
      streakDays: 0,
      lastActiveDate: '',
      hearts: 5,
      maxHearts: 5,
      gems: 50,
      soundEnabled: true,
      showRomanization: true,
      darkMode: profile.darkMode
    });
    setUnits(sejongCurriculum);
    setFlashcards(initialFlashcards);
  };

  return (
    <IonApp>
      <TopBar
        profile={profile}
        onToggleSound={() => updateProfile({ soundEnabled: !profile.soundEnabled })}
        onToggleDarkMode={() => updateProfile({ darkMode: !profile.darkMode })}
        onOpenProfile={() => setActiveTab('profile')}
      />

      <IonContent>
        {activeTab === 'roadmap' && (
          <RoadmapPage
            units={units}
            onStartLesson={(node) => setActiveNode(node)}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === 'hangul' && <HangulPage />}
        {activeTab === 'flashcards' && (
          <FlashcardsPage
            flashcards={flashcards}
            showRomanization={profile.showRomanization}
            onRateCard={handleRateFlashcard}
          />
        )}
        {activeTab === 'theory' && <TheoryPage showRomanization={profile.showRomanization} />}
        {activeTab === 'topik' && (
          <TopikTowerPage onEarnXp={(xp) => updateProfile({ xp: profile.xp + xp })} />
        )}
        {activeTab === 'vocabulary' && (
          <VocabularyPage showRomanization={profile.showRomanization} />
        )}
        {activeTab === 'writing' && <WritingPage />}
        {activeTab === 'speaking' && <SpeakingPage />}
        {activeTab === 'readings' && <ReadingsPage showRomanization={profile.showRomanization} />}
        {activeTab === 'mastery' && (
          <MasteryPage profile={profile} units={units} flashcards={flashcards} />
        )}
        {activeTab === 'profile' && (
          <ProfilePage
            profile={profile}
            onUpdateProfile={updateProfile}
            onRefillHearts={() => {
              if (profile.gems >= 20) {
                updateProfile({ hearts: profile.maxHearts, gems: profile.gems - 20 });
              }
            }}
            onResetProgress={handleResetProgress}
          />
        )}
      </IonContent>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {activeNode && (
        <QuizModal
          node={activeNode}
          hearts={profile.hearts}
          showRomanization={profile.showRomanization}
          onLoseHeart={() => updateProfile({ hearts: Math.max(0, profile.hearts - 1) })}
          onComplete={handleLessonComplete}
          onClose={() => setActiveNode(null)}
        />
      )}
    </IonApp>
  );
};

export default App;

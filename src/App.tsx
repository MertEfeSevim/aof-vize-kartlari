import React, { useState } from 'react';
import { courses } from './data/courses';
import { Course, Question } from './types';
import { CourseSelector } from './components/CourseSelector';
import { SwipeDeck } from './components/SwipeDeck';
import {
  VoiceId,
  getSelectedVoice,
  setSelectedVoice,
  unlockSpeech,
  stopSpeaking,
} from './utils/speech';
import { prepareDeckQuestions, shuffleArray } from './utils/deck';

export const App: React.FC = () => {
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [voice, setVoice] = useState<VoiceId>(() => getSelectedVoice());

  const handleChangeVoice = (newVoice: VoiceId) => {
    setSelectedVoice(newVoice);
    setVoice(newVoice);
  };

  const handleSelectCourse = (course: Course) => {
    unlockSpeech();
    setActiveCourse({
      ...course,
      questions: prepareDeckQuestions(course.questions),
    });
  };

  const handleSelectMixed = () => {
    unlockSpeech();
    const mixedQuestions: Question[] = [];
    courses.forEach((c) => {
      const picked = shuffleArray(c.questions)
        .slice(0, 8)
        .map((q) => ({
          ...q,
          unit: `${c.code} • ${q.unit}`,
        }));
      mixedQuestions.push(...picked);
    });

    setActiveCourse({
      id: 'mixed',
      code: 'KARIŞIK',
      name: '6 Ders Karışık Vize Denemesi',
      shortDesc: 'Tüm derslerden seçilmiş 48 vize sorusu',
      unitScope: 'Tüm Dersler',
      emoji: '🔀',
      gradient: 'from-indigo-600 via-purple-600 to-pink-600',
      lightBg: 'bg-indigo-50',
      borderColor: 'border-indigo-300',
      badgeBg: 'bg-indigo-100',
      badgeText: 'text-indigo-800',
      accentHex: '#4f46e5',
      questions: prepareDeckQuestions(mixedQuestions),
    });
  };

  const handleBack = () => {
    stopSpeaking();
    setActiveCourse(null);
  };

  if (!activeCourse) {
    return (
      <CourseSelector
        courses={courses}
        selectedVoice={voice}
        onChangeVoice={handleChangeVoice}
        onSelectCourse={handleSelectCourse}
        onSelectMixed={handleSelectMixed}
      />
    );
  }

  return (
    <SwipeDeck
      key={activeCourse.id}
      course={activeCourse}
      selectedVoice={voice}
      onChangeVoice={handleChangeVoice}
      onBack={handleBack}
    />
  );
};

export default App;

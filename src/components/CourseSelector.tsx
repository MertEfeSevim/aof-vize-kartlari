import React, { useEffect, useState } from 'react';
import { Volume2, Sparkles, Shuffle, ArrowRight, Square } from 'lucide-react';
import { Course } from '../types';
import {
  VOICE_OPTIONS,
  VoiceId,
  speakTurkish,
  stopSpeaking,
  subscribeSpeech,
  unlockSpeech,
} from '../utils/speech';

interface CourseSelectorProps {
  courses: Course[];
  selectedVoice: VoiceId;
  onChangeVoice: (voice: VoiceId) => void;
  onSelectCourse: (course: Course) => void;
  onSelectMixed: () => void;
}

export const CourseSelector: React.FC<CourseSelectorProps> = ({
  courses,
  selectedVoice,
  onChangeVoice,
  onSelectCourse,
  onSelectMixed,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [previewingVoice, setPreviewingVoice] = useState<VoiceId | null>(null);

  useEffect(() => {
    const unsub = subscribeSpeech((speaking) => {
      setIsSpeaking(speaking);
      if (!speaking) {
        setPreviewingVoice(null);
      }
    });
    return () => {
      unsub();
    };
  }, []);

  const handleVoiceChipClick = (voiceId: VoiceId, voiceName: string) => {
    unlockSpeech();
    if (isSpeaking && previewingVoice === voiceId) {
      stopSpeaking();
      return;
    }
    onChangeVoice(voiceId);
    setPreviewingVoice(voiceId);
    speakTurkish(
      `Merhaba! Ben ${voiceName}. Anadolu Üniversitesi vize sınavında sana başarılar dilerim!`,
      voiceId
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-rose-50 px-4 py-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <header className="mb-6 text-center sm:mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm sm:text-sm">
            <Sparkles className="h-4 w-4" />
            <span>ANADOLU ÜNİVERSİTESİ • GÜZ DÖNEMİ VİZE HAZIRLIK</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dersini Seç, Kaydırarak Çalış!
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-600 sm:text-base">
            Çıkmış vize soruları ve çıkabilecek ünite soruları doğal insan sesiyle ve renkli kartlarla.
          </p>

          {/* Natural Neural Voice Selector */}
          <div className="mx-auto mt-4 max-w-xl rounded-2xl border-2 border-indigo-100 bg-white/90 p-3 shadow-sm">
            <div className="mb-2 flex items-center justify-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-indigo-700">
              <Volume2 className="h-3.5 w-3.5" />
              <span>Doğal Ses Seçimi (Dinlemek için dokun, durdurmak için tekrar dokun)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {VOICE_OPTIONS.map((v) => {
                const isSelected = selectedVoice === v.id;
                const isPlayingThis = isSpeaking && previewingVoice === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleVoiceChipClick(v.id, v.name)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border-2 px-2.5 py-2 text-xs font-extrabold transition active:scale-95 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50'
                    }`}
                  >
                    <span>{v.emoji}</span>
                    <div className="text-left leading-tight">
                      <div>{v.name}</div>
                      <div
                        className={`text-[10px] font-semibold ${
                          isSelected ? 'text-indigo-100' : 'text-slate-400'
                        }`}
                      >
                        {isPlayingThis ? 'Durdur ⏹' : v.badge}
                      </div>
                    </div>
                    {isPlayingThis && (
                      <Square className="ml-0.5 h-3 w-3 shrink-0 fill-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mini usage pills */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-emerald-800">
              ✓ Doğruda yeşil • ✗ Yanlışta kırmızı
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-rose-800">
              ⏹ Dokununca konuşma durur
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-amber-900">
              ↔️ Sağa & sola çekerek geç
            </span>
          </div>
        </header>

        {/* 6 Courses Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => {
                stopSpeaking();
                onSelectCourse(course);
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-white bg-white p-5 text-left shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
            >
              {/* Colorful top gradient bar */}
              <div
                className={`absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r ${course.gradient}`}
              />

              <div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-xl px-3 py-1 text-xs font-extrabold ${course.badgeBg} ${course.badgeText}`}
                  >
                    {course.code}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                    {course.unitScope} • {course.questions.length} Soru
                  </span>
                </div>

                <div className="mt-3.5 flex items-start gap-3">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${course.gradient} text-2xl text-white shadow-sm`}
                  >
                    {course.emoji}
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold leading-snug text-slate-900 group-hover:text-indigo-700">
                      {course.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">
                      {course.shortDesc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs font-bold text-slate-500">
                  Sesli Tinder Kartları
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-xl bg-gradient-to-r ${course.gradient} px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition-transform group-hover:translate-x-0.5`}
                >
                  Çalışmaya Başla
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Mixed Exam Mode Button */}
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onSelectMixed();
          }}
          className="mt-5 flex w-full items-center justify-between rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-5 text-left text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.99]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <Shuffle className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-100">
                6 Ders Bir Arada
              </div>
              <div className="text-lg font-extrabold">
                Karışık Genel Vize Denemesi (48 Soru)
              </div>
            </div>
          </div>
          <span className="hidden rounded-2xl bg-white px-4 py-2 text-sm font-extrabold text-indigo-700 shadow-sm sm:inline-flex sm:items-center sm:gap-1.5">
            Karışık Başla
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </div>
    </div>
  );
};

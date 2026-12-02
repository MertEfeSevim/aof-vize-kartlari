import React, { useEffect, useRef, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  Square,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RefreshCw,
  BookOpen,
} from 'lucide-react';
import { Course, Question } from '../types';
import {
  VOICE_OPTIONS,
  VoiceId,
  speakTurkish,
  prefetchTurkishSpeech,
  stopSpeaking,
  subscribeSpeech,
  cleanTextForTurkishSpeech,
} from '../utils/speech';
import { prepareDeckQuestions } from '../utils/deck';

interface SwipeDeckProps {
  course: Course;
  selectedVoice: VoiceId;
  onChangeVoice: (voice: VoiceId) => void;
  onBack: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const SwipeDeck: React.FC<SwipeDeckProps> = ({
  course,
  selectedVoice,
  onChangeVoice,
  onBack,
}) => {
  const [deck, setDeck] = useState<Question[]>(() => course.questions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [reviewPile, setReviewPile] = useState<Question[]>([]);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);

  // Drag / Tinder swipe state
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [flyOutDir, setFlyOutDir] = useState<'left' | 'right' | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const pointerStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    captured: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    captured: false,
  });
  const justDraggedRef = useRef(false);

  const currentQuestion: Question | undefined = deck[currentIndex];
  const nextQuestion: Question | undefined = deck[currentIndex + 1];
  const isFinished = currentIndex >= deck.length;

  const activeVoiceInfo =
    VOICE_OPTIONS.find((v) => v.id === selectedVoice) || VOICE_OPTIONS[0];

  // Subscribe to speech status
  useEffect(() => {
    const unsub = subscribeSpeech((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => {
      unsub();
      stopSpeaking();
    };
  }, []);

  // Build spoken text for the current question
  const getQuestionSpeechText = useCallback((q: Question): string => {
    return q.ttsQuestion || q.question;
  }, []);

  // Build spoken text for the answer
  const getAnswerSpeechText = useCallback(
    (q: Question, isCorrect: boolean): string => {
      const prefix = isCorrect ? 'Doğru! ' : 'Yanlış! Doğru ';
      if (q.ttsAnswer) {
        const normalized = isCorrect
          ? q.ttsAnswer
          : q.ttsAnswer.replace(/^Cevap/i, 'cevap');
        return prefix + normalized;
      }
      const letter = OPTION_LETTERS[q.correctIndex];
      const optionSpoken = cleanTextForTurkishSpeech(q.options[q.correctIndex]);
      return `${prefix}${
        isCorrect ? 'Cevap' : 'cevap'
      } ${letter} şıkkı: ${optionSpoken}. ${q.explanation}`;
    },
    []
  );

  const autoSpeakRef = useRef(autoSpeak);
  autoSpeakRef.current = autoSpeak;

  const selectedVoiceRef = useRef(selectedVoice);
  selectedVoiceRef.current = selectedVoice;

  // Automatically read question when a new card arrives, and prefetch next card + answers!
  useEffect(() => {
    if (!currentQuestion || isFinished) {
      stopSpeaking();
      return;
    }

    const v = selectedVoiceRef.current;
    if (autoSpeakRef.current) {
      speakTurkish(getQuestionSpeechText(currentQuestion), v);
    } else {
      stopSpeaking();
    }

    // Background prefetch of current card's right/wrong answers and next card's question
    const prefetchTimer = window.setTimeout(() => {
      prefetchTurkishSpeech(getAnswerSpeechText(currentQuestion, true), v);
      prefetchTurkishSpeech(getAnswerSpeechText(currentQuestion, false), v);
      if (nextQuestion) {
        prefetchTurkishSpeech(getQuestionSpeechText(nextQuestion), v);
      }
    }, 220);

    return () => {
      window.clearTimeout(prefetchTimer);
    };
  }, [
    currentQuestion?.id,
    isFinished,
    nextQuestion,
    getQuestionSpeechText,
    getAnswerSpeechText,
  ]);

  // Cycle voice directly inside the deck screen
  const handleCycleVoice = () => {
    const idx = VOICE_OPTIONS.findIndex((v) => v.id === selectedVoice);
    const nextVoice = VOICE_OPTIONS[(idx + 1) % VOICE_OPTIONS.length];
    onChangeVoice(nextVoice.id);

    if (currentQuestion && !isFinished && autoSpeak) {
      if (selectedOption !== null) {
        speakTurkish(
          getAnswerSpeechText(
            currentQuestion,
            selectedOption === currentQuestion.correctIndex
          ),
          nextVoice.id
        );
      } else {
        speakTurkish(getQuestionSpeechText(currentQuestion), nextVoice.id);
      }
    }
  };

  // Trigger animated swipe left or right
  const triggerSwipe = useCallback(
    (direction: 'left' | 'right') => {
      if (flyOutDir || !currentQuestion) return;
      stopSpeaking();
      setFlyOutDir(direction);

      if (direction === 'left') {
        setReviewPile((prev) =>
          prev.some((item) => item.id === currentQuestion.id)
            ? prev
            : [...prev, currentQuestion]
        );
      }

      window.setTimeout(() => {
        setFlyOutDir(null);
        setDragX(0);
        setSelectedOption(null);
        setShakeCard(false);
        setCurrentIndex((idx) => idx + 1);
      }, 230);
    },
    [flyOutDir, currentQuestion]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isFinished) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerSwipe('right');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerSwipe('left');
      } else if (e.key === ' ') {
        e.preventDefault();
        if (isSpeaking) {
          stopSpeaking();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFinished, triggerSwipe, isSpeaking]);

  // Option selection handler
  const handleSelectOption = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (justDraggedRef.current || !currentQuestion) return;

    // Already answered: clicking stops speech if speaking, or replays answer if silent
    if (selectedOption !== null) {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        speakTurkish(
          getAnswerSpeechText(
            currentQuestion,
            selectedOption === currentQuestion.correctIndex
          ),
          selectedVoice
        );
      }
      return;
    }

    // First-time answer
    stopSpeaking();
    setSelectedOption(idx);

    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      try {
        confetti({
          particleCount: 45,
          spread: 65,
          origin: { y: 0.7 },
          colors: ['#10b981', '#34d399', '#fbbf24', '#38bdf8'],
        });
      } catch {
        // ignore confetti error
      }
    } else {
      setWrongCount((c) => c + 1);
      setShakeCard(true);
      window.setTimeout(() => setShakeCard(false), 400);
      setReviewPile((prev) =>
        prev.some((item) => item.id === currentQuestion.id)
          ? prev
          : [...prev, currentQuestion]
      );
    }

    speakTurkish(getAnswerSpeechText(currentQuestion, isCorrect), selectedVoice);
  };

  // Clicking on the card body / question / explanation stops speech immediately when speaking
  const handleCardSurfaceClick = () => {
    if (justDraggedRef.current || !currentQuestion) return;
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    if (selectedOption !== null) {
      speakTurkish(
        getAnswerSpeechText(
          currentQuestion,
          selectedOption === currentQuestion.correctIndex
        ),
        selectedVoice
      );
    } else {
      speakTurkish(getQuestionSpeechText(currentQuestion), selectedVoice);
    }
  };

  // Pointer drag handlers for Tinder swiping
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (flyOutDir) return;
    justDraggedRef.current = false;
    pointerStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      captured: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (st.pointerId !== e.pointerId || flyOutDir) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (!st.captured) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        st.captured = true;
        justDraggedRef.current = true;
        setIsDragging(true);
        try {
          cardRef.current?.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      } else {
        return;
      }
    }

    setDragX(dx);
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (st.pointerId !== e.pointerId) return;

    const wasCaptured = st.captured;
    const finalDx = dragX;

    pointerStateRef.current = {
      pointerId: null,
      startX: 0,
      startY: 0,
      captured: false,
    };
    setIsDragging(false);

    if (wasCaptured) {
      try {
        cardRef.current?.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
      if (finalDx > 85) {
        triggerSwipe('right');
      } else if (finalDx < -85) {
        triggerSwipe('left');
      } else {
        setDragX(0);
      }
      window.setTimeout(() => {
        justDraggedRef.current = false;
      }, 60);
    }
  };

  const handleRestartAll = () => {
    stopSpeaking();
    const shuffled = prepareDeckQuestions(course.questions);
    setDeck(shuffled);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setWrongCount(0);
    setReviewPile([]);
    setDragX(0);
  };

  const handleStartReviewPile = () => {
    if (reviewPile.length === 0) return;
    stopSpeaking();
    setDeck([...reviewPile]);
    setReviewPile([]);
    setCurrentIndex(0);
    setSelectedOption(null);
    setDragX(0);
  };

  const effectiveX =
    flyOutDir === 'right' ? 580 : flyOutDir === 'left' ? -580 : dragX;
  const rotation = effectiveX * 0.042;
  const rightStampOpacity = Math.min(1, Math.max(0, (effectiveX - 20) / 85));
  const leftStampOpacity = Math.min(1, Math.max(0, (-effectiveX - 20) / 85));

  const isAnswered = selectedOption !== null;
  const isAnswerCorrect =
    currentQuestion && selectedOption === currentQuestion.correctIndex;

  let cardSurfaceClasses = 'border-slate-200 bg-white';
  if (isAnswered) {
    cardSurfaceClasses = isAnswerCorrect
      ? 'border-emerald-500 bg-emerald-50/75 shadow-emerald-200/70'
      : 'border-rose-500 bg-rose-50/75 shadow-rose-200/70';
  } else if (effectiveX > 35) {
    cardSurfaceClasses = 'border-emerald-400 bg-emerald-50/40';
  } else if (effectiveX < -35) {
    cardSurfaceClasses = 'border-amber-400 bg-amber-50/40';
  }

  const progressPercent =
    deck.length > 0 ? Math.min(100, ((currentIndex + 1) / deck.length) * 100) : 100;

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-100 via-indigo-50/40 to-rose-50/40">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 px-3 py-2.5 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            className="inline-flex items-center gap-1 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-800 transition hover:bg-slate-200 active:scale-95 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Dersler</span>
          </button>

          <div className="flex min-w-0 flex-col items-center text-center">
            <div className="flex items-center gap-1.5 truncate text-xs font-extrabold text-slate-900 sm:text-sm">
              <span>{course.emoji}</span>
              <span className="truncate">{course.name}</span>
            </div>
            {!isFinished && (
              <span className="text-[11px] font-bold text-slate-500">
                Kart {currentIndex + 1} / {deck.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCycleVoice}
              title="Sesi değiştir"
              className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-100 active:scale-95"
            >
              <span>{activeVoiceInfo.emoji}</span>
              <span>{activeVoiceInfo.name}</span>
            </button>
            <span className="hidden items-center gap-1 rounded-xl bg-emerald-100 px-2 py-1 text-xs font-extrabold text-emerald-800 sm:inline-flex">
              ✓ {correctCount}
            </span>
            <span className="hidden items-center gap-1 rounded-xl bg-rose-100 px-2 py-1 text-xs font-extrabold text-rose-800 sm:inline-flex">
              ✗ {wrongCount}
            </span>
            <button
              type="button"
              title={autoSpeak ? 'Otomatik ses açık' : 'Otomatik ses kapalı'}
              onClick={() => {
                if (autoSpeak) {
                  stopSpeaking();
                  setAutoSpeak(false);
                } else {
                  setAutoSpeak(true);
                  if (currentQuestion) {
                    if (selectedOption !== null) {
                      speakTurkish(
                        getAnswerSpeechText(
                          currentQuestion,
                          selectedOption === currentQuestion.correctIndex
                        ),
                        selectedVoice
                      );
                    } else {
                      speakTurkish(
                        getQuestionSpeechText(currentQuestion),
                        selectedVoice
                      );
                    }
                  }
                }
              }}
              className={`rounded-xl p-2 transition active:scale-95 ${
                autoSpeak
                  ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
              }`}
            >
              {autoSpeak ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Colorful Progress Bar */}
        {!isFinished && (
          <div className="mx-auto mt-2 h-2 max-w-xl overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${course.gradient} transition-all duration-300`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-between px-3 py-3 sm:px-4 sm:py-5">
        {isFinished ? (
          <div className="my-auto rounded-3xl border-2 border-indigo-200 bg-white p-6 text-center shadow-xl sm:p-8">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl text-white shadow-md">
              🎯
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Deste Tamamlandı!
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-600">
              {course.code} — {course.name}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3">
                <div className="text-2xl font-extrabold text-emerald-700">
                  {correctCount}
                </div>
                <div className="text-xs font-bold text-emerald-800">Doğru</div>
              </div>
              <div className="rounded-2xl border-2 border-rose-200 bg-rose-50 p-3">
                <div className="text-2xl font-extrabold text-rose-700">
                  {wrongCount}
                </div>
                <div className="text-xs font-bold text-rose-800">Yanlış</div>
              </div>
              <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-3">
                <div className="text-2xl font-extrabold text-amber-700">
                  {reviewPile.length}
                </div>
                <div className="text-xs font-bold text-amber-800">Tekrar</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              {reviewPile.length > 0 && (
                <button
                  type="button"
                  onClick={handleStartReviewPile}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-[0.98]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Yanlışları ve Sola Çekilenleri Çöz ({reviewPile.length} Soru)
                </button>
              )}

              <button
                type="button"
                onClick={handleRestartAll}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:brightness-105 active:scale-[0.98]"
              >
                <RefreshCw className="h-4 w-4" />
                Tüm Kartları Karıştır ve Baştan Çöz
              </button>

              <button
                type="button"
                onClick={onBack}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-slate-100 px-5 py-3.5 text-sm font-extrabold text-slate-800 transition hover:bg-slate-200 active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4" />
                Başka Ders Seç
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Prominent Click-to-Stop / Replay Voice Pill */}
            <div className="mb-2.5 flex justify-center">
              {isSpeaking ? (
                <button
                  type="button"
                  onClick={() => stopSpeaking()}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg ring-4 ring-rose-200/70 transition active:scale-[0.98] sm:text-sm"
                >
                  <span className="flex h-4 items-end gap-0.5">
                    <span className="eq-bar-1 h-3.5 w-1 rounded-full bg-white" />
                    <span className="eq-bar-2 h-4 w-1 rounded-full bg-white" />
                    <span className="eq-bar-3 h-3 w-1 rounded-full bg-white" />
                  </span>
                  <span>
                    {activeVoiceInfo.name} Okuyor — Durdurmak İçin Dokun
                  </span>
                  <Square className="h-3.5 w-3.5 fill-white" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (!currentQuestion) return;
                    if (selectedOption !== null) {
                      speakTurkish(
                        getAnswerSpeechText(
                          currentQuestion,
                          selectedOption === currentQuestion.correctIndex
                        ),
                        selectedVoice
                      );
                    } else {
                      speakTurkish(
                        getQuestionSpeechText(currentQuestion),
                        selectedVoice
                      );
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-indigo-200 bg-white px-4 py-2 text-xs font-extrabold text-indigo-700 shadow-sm transition hover:bg-indigo-50 active:scale-[0.98] sm:text-sm"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>
                    {selectedOption !== null
                      ? `Cevabı Tekrar Dinle (${activeVoiceInfo.name})`
                      : `Soruyu Tekrar Dinle (${activeVoiceInfo.name})`}
                  </span>
                </button>
              )}
            </div>

            {/* Tinder Card Stack Area */}
            <div className="relative my-auto flex w-full items-center justify-center py-1">
              {nextQuestion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 top-3 bottom-0 rounded-[28px] border-2 border-slate-200 bg-white/80 shadow-md transition-transform duration-200"
                  style={{
                    transform: `scale(${Math.min(
                      1,
                      0.95 + Math.min(Math.abs(effectiveX), 140) * 0.00035
                    )}) translateY(${Math.max(
                      0,
                      10 - Math.min(Math.abs(effectiveX), 140) * 0.07
                    )}px)`,
                  }}
                />
              )}

              {currentQuestion && (
                <div
                  key={currentQuestion.id}
                  ref={cardRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finishPointerDrag}
                  onPointerCancel={finishPointerDrag}
                  onClick={handleCardSurfaceClick}
                  style={{
                    transform: `translate3d(${effectiveX}px, 0, 0) rotate(${rotation}deg)`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
                    touchAction: 'pan-y',
                  }}
                  className={`relative z-10 w-full cursor-grab select-none overflow-hidden rounded-[28px] border-[3px] shadow-xl active:cursor-grabbing ${cardSurfaceClasses} ${
                    shakeCard ? 'animate-shake' : ''
                  }`}
                >
                  <div
                    className={`h-2.5 w-full bg-gradient-to-r ${
                      isAnswered
                        ? isAnswerCorrect
                          ? 'from-emerald-500 to-green-500'
                          : 'from-rose-500 to-red-600'
                        : course.gradient
                    }`}
                  />

                  {rightStampOpacity > 0.05 && (
                    <div
                      style={{ opacity: rightStampOpacity }}
                      className="pointer-events-none absolute left-5 top-6 z-20 -rotate-12 rounded-xl border-4 border-emerald-500 bg-emerald-50/95 px-3.5 py-1 text-base font-black tracking-wider text-emerald-600 shadow-sm"
                    >
                      ÖĞRENDİM ✓
                    </div>
                  )}
                  {leftStampOpacity > 0.05 && (
                    <div
                      style={{ opacity: leftStampOpacity }}
                      className="pointer-events-none absolute right-5 top-6 z-20 rotate-12 rounded-xl border-4 border-amber-500 bg-amber-50/95 px-3.5 py-1 text-base font-black tracking-wider text-amber-600 shadow-sm"
                    >
                      TEKRAR ET ↺
                    </div>
                  )}

                  <div className="p-4 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-xl px-3 py-1 text-xs font-extrabold ${course.badgeBg} ${course.badgeText}`}
                      >
                        {currentQuestion.unit}
                      </span>

                      {isAnswered ? (
                        isAnswerCorrect ? (
                          <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            DOĞRU CEVAP!
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-xl bg-rose-600 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                            <XCircle className="h-3.5 w-3.5" />
                            YANLIŞ SEÇİM
                          </span>
                        )
                      ) : (
                        <span className="text-[11px] font-bold text-slate-400">
                          ↔ Sağa / sola kaydır
                        </span>
                      )}
                    </div>

                    <h2 className="arabic-aware mb-4 text-base font-extrabold leading-relaxed text-slate-900 sm:text-lg">
                      {currentQuestion.question}
                    </h2>

                    <div className="space-y-2.5">
                      {currentQuestion.options.map((opt, idx) => {
                        const isThisSelected = selectedOption === idx;
                        const isThisCorrect = idx === currentQuestion.correctIndex;

                        let optionClasses =
                          'border-slate-200 bg-slate-50/90 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/70';
                        let letterBadgeClasses =
                          'bg-white text-slate-700 border border-slate-200';

                        if (isAnswered) {
                          if (isThisCorrect) {
                            optionClasses =
                              'border-emerald-600 bg-emerald-600 text-white shadow-md shadow-emerald-200 ring-2 ring-emerald-300';
                            letterBadgeClasses =
                              'bg-white text-emerald-700 font-black';
                          } else if (isThisSelected && !isThisCorrect) {
                            optionClasses =
                              'border-rose-600 bg-rose-600 text-white shadow-md shadow-rose-200 ring-2 ring-rose-300';
                            letterBadgeClasses =
                              'bg-white text-rose-700 font-black';
                          } else {
                            optionClasses =
                              'border-slate-200 bg-white/60 text-slate-400 opacity-75';
                            letterBadgeClasses = 'bg-slate-100 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => handleSelectOption(idx, e)}
                            className={`arabic-aware flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-left text-sm font-bold transition-all duration-150 active:scale-[0.99] sm:py-3 sm:text-[15px] ${optionClasses}`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${letterBadgeClasses}`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span className="leading-snug">{opt}</span>
                            </div>

                            {isAnswered && isThisCorrect && (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-white" />
                            )}
                            {isAnswered && isThisSelected && !isThisCorrect && (
                              <XCircle className="h-5 w-5 shrink-0 text-white" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`mt-3.5 rounded-2xl border-2 p-3.5 text-xs font-semibold leading-relaxed sm:text-sm ${
                          isAnswerCorrect
                            ? 'border-emerald-300 bg-emerald-100/90 text-emerald-950'
                            : 'border-rose-300 bg-rose-100/90 text-rose-950'
                        }`}
                      >
                        <div className="mb-0.5 font-extrabold">
                          {isAnswerCorrect
                            ? '✅ Tebrikler! Kısa Açıklama:'
                            : `💡 Doğru Cevap ${
                                OPTION_LETTERS[currentQuestion.correctIndex]
                              } Şıkkı — Açıklama:`}
                        </div>
                        <p className="arabic-aware">{currentQuestion.explanation}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Tinder Action Buttons */}
            <div className="mt-3 grid grid-cols-3 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => triggerSwipe('left')}
                className="flex items-center justify-center gap-1.5 rounded-2xl border-2 border-amber-300 bg-amber-100 px-3 py-3.5 text-xs font-extrabold text-amber-900 shadow-sm transition hover:bg-amber-200 active:scale-95 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4 shrink-0" />
                <span>Tekrar Et</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) {
                    stopSpeaking();
                  } else if (currentQuestion) {
                    if (selectedOption !== null) {
                      speakTurkish(
                        getAnswerSpeechText(
                          currentQuestion,
                          selectedOption === currentQuestion.correctIndex
                        ),
                        selectedVoice
                      );
                    } else {
                      speakTurkish(
                        getQuestionSpeechText(currentQuestion),
                        selectedVoice
                      );
                    }
                  }
                }}
                className={`flex items-center justify-center gap-1.5 rounded-2xl px-3 py-3.5 text-xs font-extrabold text-white shadow-md transition active:scale-95 sm:text-sm ${
                  isSpeaking
                    ? 'bg-rose-600 hover:bg-rose-700 ring-2 ring-rose-300'
                    : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="h-4 w-4 shrink-0 fill-white" />
                    <span>Durdur</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 shrink-0" />
                    <span>Sesli Oku</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => triggerSwipe('right')}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 px-3 py-3.5 text-xs font-extrabold text-white shadow-md transition hover:bg-emerald-700 active:scale-95 sm:text-sm"
              >
                <span>Sonraki</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

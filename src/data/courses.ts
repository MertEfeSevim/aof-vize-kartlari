import { Course } from '../types';
import { ara101uQuestions } from './ara101u';
import { ilh201uQuestions } from './ilh201u';
import { ilh205uQuestions } from './ilh205u';
import { ilh207uQuestions } from './ilh207u';
import { tar201uQuestions } from './tar201u';
import { tur201uQuestions } from './tur201u';

export const courses: Course[] = [
  {
    id: 'ara101u',
    code: 'ARA101U',
    name: 'Arapça I',
    shortDesc: 'Zamirler, İsim ve Fiil Cümlesi, İkil-Çoğul, Mâzi-Muzâri ve Harf-i Cerler',
    unitScope: '1–5. Üniteler',
    emoji: '🕌',
    gradient: 'from-emerald-500 to-teal-600',
    lightBg: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
    accentHex: '#059669',
    questions: ara101uQuestions
  },
  {
    id: 'ilh201u',
    code: 'İLH201U',
    name: 'Tefsir',
    shortDesc: 'Fâtiha, Lokman, Nûh, Mülk ve Haşr Surelerinin Tefsiri ve Kavramları',
    unitScope: '1–5. Üniteler',
    emoji: '📖',
    gradient: 'from-blue-500 to-indigo-600',
    lightBg: 'bg-blue-50',
    borderColor: 'border-blue-300',
    badgeBg: 'bg-blue-100',
    badgeText: 'text-blue-800',
    accentHex: '#2563eb',
    questions: ilh201uQuestions
  },
  {
    id: 'ilh205u',
    code: 'İLH205U',
    name: 'Din Psikolojisi',
    shortDesc: 'Din Psikolojisi Bilimi, Dindarlık Boyutları, Kaynakları ve Ruh Sağlığına Etkileri',
    unitScope: '1–5. Üniteler',
    emoji: '🧠',
    gradient: 'from-purple-500 to-violet-600',
    lightBg: 'bg-purple-50',
    borderColor: 'border-purple-300',
    badgeBg: 'bg-purple-100',
    badgeText: 'text-purple-800',
    accentHex: '#7c3aed',
    questions: ilh205uQuestions
  },
  {
    id: 'ilh207u',
    code: 'İLH207U',
    name: 'İslâm Mezhepleri Tarihi',
    shortDesc: 'Mezheplerin Doğuşu, Hâricîlik, Mürcie, Mu‘tezile ve Ehl-i Sünnet Ekolleri',
    unitScope: '1–4. Üniteler',
    emoji: '🏛️',
    gradient: 'from-amber-500 to-orange-600',
    lightBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
    accentHex: '#d97706',
    questions: ilh207uQuestions
  },
  {
    id: 'tar201u',
    code: 'TAR201U',
    name: 'Atatürk İlkeleri ve İnkılap Tarihi I',
    shortDesc: 'Osmanlı Yenileşmesi, Tanzimat, Meşrutiyet, Trablusgarp, Balkan ve I. Dünya Savaşı',
    unitScope: '1–4. Üniteler',
    emoji: '🇹🇷',
    gradient: 'from-rose-500 to-red-600',
    lightBg: 'bg-rose-50',
    borderColor: 'border-rose-300',
    badgeBg: 'bg-rose-100',
    badgeText: 'text-rose-800',
    accentHex: '#e11d48',
    questions: tar201uQuestions
  },
  {
    id: 'tur201u',
    code: 'TÜR201U',
    name: 'Türk Dili I',
    shortDesc: 'Dil Aileleri, Dil-Kültür İlişkisi, Orhon ve Karahanlı Türkçesi, Ses Bilgisi',
    unitScope: '1–4. Üniteler',
    emoji: '✍️',
    gradient: 'from-sky-500 to-cyan-600',
    lightBg: 'bg-sky-50',
    borderColor: 'border-sky-300',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
    accentHex: '#0284c7',
    questions: tur201uQuestions
  }
];

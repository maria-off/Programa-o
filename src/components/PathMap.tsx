/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  Check, 
  Crown, 
  Container, 
  Type, 
  Binary, 
  GitFork, 
  RefreshCw, 
  Percent, 
  Layers, 
  Code2, 
  Bug,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Lesson, UserState } from '../types';

interface PathMapProps {
  lessons: Lesson[];
  userState: UserState;
  onSelectLesson: (lessonId: string) => void;
  onRequestChangeDifficulty: (dif: 'facil' | 'medio' | 'dificil') => void;
}

// Map key string names to Lucide icon components dynamically
const IconMap: Record<string, React.ComponentType<any>> = {
  Container,
  Type,
  Binary,
  GitFork,
  RefreshCw,
  Percent,
  Layers,
  Code2,
  Bug
};

export default function PathMap({ 
  lessons, 
  userState, 
  onSelectLesson,
  onRequestChangeDifficulty
}: PathMapProps) {
  const [selectedLessonPreview, setSelectedLessonPreview] = useState<Lesson | null>(null);

  // Group lessons by difficulties
  const facilLessons = lessons.filter(l => l.difficulty === 'facil');
  const medioLessons = lessons.filter(l => l.difficulty === 'medio');
  const dificilLessons = lessons.filter(l => l.difficulty === 'dificil');

  // Verify if a lesson is locked
  const isLessonLocked = (lesson: Lesson) => {
    if (lesson.difficulty === 'facil') {
      const idx = facilLessons.findIndex(l => l.id === lesson.id);
      if (idx === 0) return false;
      return !userState.completedLessons.includes(facilLessons[idx - 1].id);
    }
    
    if (lesson.difficulty === 'medio') {
      // Check if fácil was completed
      const allFacilDone = facilLessons.every(l => userState.completedLessons.includes(l.id));
      if (!allFacilDone) return true;
      
      const idx = medioLessons.findIndex(l => l.id === lesson.id);
      if (idx === 0) return false;
      return !userState.completedLessons.includes(medioLessons[idx - 1].id);
    }

    if (lesson.difficulty === 'dificil') {
      // Check if médio was completed
      const allMedioDone = medioLessons.every(l => userState.completedLessons.includes(l.id));
      if (!allMedioDone) return true;

      const idx = dificilLessons.findIndex(l => l.id === lesson.id);
      if (idx === 0) return false;
      return !userState.completedLessons.includes(dificilLessons[idx - 1].id);
    }

    return true;
  };

  const getDifficultyTitle = (diff: string) => {
    switch (diff) {
      case 'facil': return '🚀 Nível Fácil: Fundamentos';
      case 'medio': return '⚙️ Nível Médio: Estruturas de Fluxo';
      case 'dificil': return '🧠 Nível Difícil: Estruturação & Funções';
      default: return '';
    }
  };

  const getDifficultyBg = (diff: string) => {
    switch (diff) {
      case 'facil': return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'medio': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'dificil': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default: return 'bg-slate-50';
    }
  };

  const categories = [
    { key: 'facil', name: 'Nível Fácil', lessons: facilLessons, color: 'sky' },
    { key: 'medio', name: 'Nível Médio', lessons: medioLessons, color: 'emerald' },
    { key: 'dificil', name: 'Nível Difícil', lessons: dificilLessons, color: 'indigo' }
  ] as const;

  return (
    <div className="flex flex-col items-center py-6 relative" id="path-map">
      {/* Target Selector Navigation tabs */}
      <div className="flex bg-transparent p-1 gap-3 mb-8" id="difficulty-selector-tabs">
        {(['facil', 'medio', 'dificil'] as const).map((diff) => {
          const isActive = userState.currentDifficulty === diff;
          const displayLabel = diff === 'facil' ? 'Fácil' : diff === 'medio' ? 'Médio' : 'Difícil';
          
          return (
            <button
              key={diff}
              onClick={() => onRequestChangeDifficulty(diff)}
              className={`px-6 py-2 rounded-2xl font-bold text-xs transition-all cursor-pointer ${
                isActive
                  ? 'border-b-4 border-brand-blue-dark bg-brand-blue-light text-brand-blue-dark'
                  : 'border-2 border-brand-border bg-brand-light-gray text-[#777777] hover:bg-slate-100 hover:border-slate-350'
              }`}
            >
              {displayLabel.toUpperCase()}
            </button>
          );
        })}
      </div>

      {/* Path title card */}
      <div className={`w-full max-w-md p-5 rounded-2xl border-2 mb-8 text-center text-brand-gray font-bold border-brand-border bg-brand-light-gray`}>
        <h4 className="text-sm tracking-wide uppercase font-black text-brand-gray">{getDifficultyTitle(userState.currentDifficulty)}</h4>
        <p className="text-xs font-semibold mt-1 text-[#777777]">
          {userState.currentDifficulty === 'facil' && "Perfeito para iniciantes sem nenhuma experiência anterior!"}
          {userState.currentDifficulty === 'medio' && "Hora de aprender controle dinâmico e operadores condicionais."}
          {userState.currentDifficulty === 'dificil' && "Torne-se um programador avançado decifrando algoritmos complexos!"}
        </p>
      </div>

      {/* Render the alternating Duolingo Path Map lines */}
      <div className="flex flex-col items-center gap-10 relative w-full max-w-xs" id="map-roads-container">
        {/* Draw subtle connection line in background */}
        <div className="absolute top-10 bottom-10 w-2 bg-brand-border rounded-full left-1/2 transform -translate-x-1/2 -z-10" />

        {lessons
          .filter(l => l.difficulty === userState.currentDifficulty)
          .map((lesson, index) => {
            const isCompleted = userState.completedLessons.includes(lesson.id);
            const isLocked = isLessonLocked(lesson);
            const LucideIcon = IconMap[lesson.icon] || Code2;

            // Zig-zag offset class using index
            // Alternates center, slightly left (-translate-x-12), slightly right (translate-x-12)
            const alignmentClass = 
              index % 3 === 0 
                ? 'translate-x-0' 
                : index % 3 === 1 
                  ? '-translate-x-10' 
                  : 'translate-x-10';

            const isActive = !isLocked && !isCompleted;

            return (
              <div 
                key={lesson.id} 
                className={`flex flex-col items-center relative ${alignmentClass}`}
                id={`lesson-node-${lesson.id}`}
              >
                {/* Visual ring/pulse for active lessons inside Sleek theme */}
                {isActive && (
                  <span className="absolute -inset-2.5 rounded-full bg-brand-green/15 animate-ping -z-10 cursor-pointer" />
                )}

                <button
                  disabled={isLocked}
                  onClick={() => setSelectedLessonPreview(lesson)}
                  className={`w-20 h-20 rounded-full flex items-center justify-center transition-all relative cursor-pointer ${
                    isCompleted
                      ? 'bg-brand-orange text-white shadow-[0_6px_0_0_#CC7800] hover:bg-orange-400 border-none'
                      : isLocked
                        ? 'bg-brand-border text-brand-inactive-text shadow-[0_6px_0_0_#CECECE] cursor-not-allowed border-none'
                        : 'bg-brand-green text-white shadow-[0_6px_0_0_#46A302] hover:bg-[#62e002] border-none'
                  }`}
                >
                  {isCompleted ? (
                    <Crown className="w-8 h-8 fill-brand-blue-light text-white animate-pulse" />
                  ) : isLocked ? (
                    <Lock className="w-5 h-5 text-brand-inactive-text" />
                  ) : (
                    <LucideIcon className="w-7 h-7" />
                  )}

                  {/* Level status overlay badge */}
                  {isCompleted && (
                    <div className="absolute -bottom-1 -right-1 bg-brand-green text-white rounded-full p-1 border-2 border-white shadow-sm flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>

                {/* Short helper label under node */}
                <span className={`text-[11px] font-black mt-2.5 tracking-wide px-3 py-1 rounded-full border-2 select-none ${
                    isLocked 
                      ? 'text-brand-inactive-text bg-brand-light-gray border-brand-border' 
                      : 'text-brand-gray bg-white border-brand-border shadow-sm'
                  }`}
                >
                  {lesson.title.toUpperCase()}
                </span>
              </div>
            );
          })}
      </div>

      {/* Lesson detailed card preview panel */}
      <AnimatePresence>
        {selectedLessonPreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50"
            id="lesson-modal"
          >
            <motion.div className="bg-white rounded-2xl p-6 max-w-sm w-full border-2 border-brand-border shadow-xl relative overflow-hidden">
              {/* Colored top decoration */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-brand-blue" />

              <h4 className="text-lg font-black text-slate-800 mt-2">{selectedLessonPreview.title.toUpperCase()}</h4>
              <span className="inline-block bg-brand-blue-light text-brand-blue-dark text-[10px] font-black px-2.5 py-1 rounded-xl border border-[#84D8FF] my-2 uppercase">
                Recompensa (+{selectedLessonPreview.xpReward} XP / +{selectedLessonPreview.coinReward} Gemas)
              </span>

              <p className="text-xs text-slate-500 leading-relaxed font-bold mt-1">
                {selectedLessonPreview.description}
              </p>

              <div className="mt-5 space-y-2">
                <button
                  onClick={() => {
                    onSelectLesson(selectedLessonPreview.id);
                    setSelectedLessonPreview(null);
                  }}
                  className="w-full bg-brand-green border-b-4 border-brand-green-dark hover:bg-[#62e002] text-white font-extrabold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs transition-all active:translate-y-0.5 cursor-pointer shadow-sm uppercase tracking-wide"
                >
                  Começar Lição
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>

                <button
                  onClick={() => setSelectedLessonPreview(null)}
                  className="w-full bg-brand-light-gray hover:bg-slate-100 border-2 border-brand-border text-slate-600 font-extrabold py-3 px-4 rounded-2xl text-xs transition-all cursor-pointer uppercase tracking-wide"
                >
                  Voltar ao Mapa
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

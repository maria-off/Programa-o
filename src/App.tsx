/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Coins, 
  Award, 
  Brain, 
  Sparkles, 
  RotateCcw, 
  Crown, 
  MessageCircle, 
  HelpCircle,
  Volume2,
  VolumeX,
  Compass,
  Trophy,
  Zap,
  BookOpen
} from 'lucide-react';

import { MascotId, UserState, Lesson, Challenge } from './types';
import { MASCOTS, LESSONS, CHALLENGES } from './data/challenges';
import MascotVisual from './components/MascotVisual';
import Leaderboard from './components/Leaderboard';
import MascotChat from './components/MascotChat';
import PathMap from './components/PathMap';
import LessonView from './components/LessonView';

export default function App() {
  // 1. Core State Initialization with localStorage persistence
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('bitlingo_user_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // use default if parse failed
      }
    }
    return {
      xp: 0,
      coins: 20,
      lives: 5,
      selectedMascot: null, // Forces mascot selection on first join!
      currentDifficulty: 'facil',
      completedLessons: [],
      activeLessonId: null,
      streak: 5,
      lastActive: new Date().toISOString().split('T')[0],
      hasCompletedTutorial: false
    };
  });

  // Sound toggling state
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Dynamic navigation page: 'lessons' | 'chat' | 'leaderboard'
  const [activeTab, setActiveTab] = useState<'lessons' | 'chat'>('lessons');

  // Active lesson overlay state
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);

  // Backing up states to localstorage whenever changes occur
  useEffect(() => {
    localStorage.setItem('bitlingo_user_progress', JSON.stringify(userState));
  }, [userState]);

  // Handle Mascot Chosen triggered on entry
  const handleSelectMascot = (mascotId: MascotId) => {
    setUserState(prev => ({
      ...prev,
      selectedMascot: mascotId
    }));
  };

  // Launch a selected lesson
  const handleStartLesson = (lessonId: string) => {
    const lessonObj = LESSONS.find(l => l.id === lessonId);
    if (!lessonObj) return;

    // Retrieve corresponding challenges for this lesson ID
    // E.g., challenge IDs containing lesson ID (ex: c_facil_1)
    const shortLessonCode = lessonId.replace("_", "_"); // facil_1
    const matchingChallenges = CHALLENGES.filter(c => c.id.includes(`_${shortLessonCode}_`));

    // Fallback if not specifically partitioned
    const fallbackChallenges = matchingChallenges.length > 0 
      ? matchingChallenges 
      : CHALLENGES.filter(c => c.difficulty === lessonObj.difficulty).slice(0, 4);

    setActiveChallenges(fallbackChallenges);
    setActiveLesson(lessonObj);
  };

  // Lesson successful completion callback
  const handleFinishLesson = (earnedXp: number, earnedCoins: number, heartsLeft: number) => {
    if (!activeLesson) return;

    const isNewlyCompleted = !userState.completedLessons.includes(activeLesson.id);
    const updatedCompletedList = isNewlyCompleted 
      ? [...userState.completedLessons, activeLesson.id]
      : userState.completedLessons;

    setUserState(prev => ({
      ...prev,
      xp: prev.xp + (isNewlyCompleted ? earnedXp : Math.round(earnedXp / 4)), // Less XP on repeat
      coins: prev.coins + (isNewlyCompleted ? earnedCoins : 2),
      completedLessons: updatedCompletedList,
      streak: prev.streak + 1
    }));

    // Reset view immediately - details & audios are beautifully shown inside integrated LessonView success screen!
    setActiveLesson(null);
    setActiveChallenges([]);
  };

  const playCelebrationSound = () => {
    // Elegant fallback tone using simple browser Web Audio API oscillator
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      
      // Duolingo arpeggio sound melody! (C4 -> E4 -> G4 -> C5)
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(261.63, now); // C4
      osc.frequency.setValueAtTime(329.63, now + 0.12); // E4
      osc.frequency.setValueAtTime(392.00, now + 0.24); // G4
      osc.frequency.setValueAtTime(523.25, now + 0.36); // C5
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);
      osc.start(now);
      osc.stop(now + 0.8);
    } catch (e) {
      // AudioContext blocked or not supported
    }
  };

  // Reset progress logic in Settings
  const handleResetProgress = () => {
    if (window.confirm("Atenção, programador! Deseja mesmo restaurar toda a sua pontuação, moedas e lições de volta a zero?")) {
      setUserState({
        xp: 0,
        coins: 20,
        lives: 5,
        selectedMascot: null,
        currentDifficulty: 'facil',
        completedLessons: [],
        activeLessonId: null,
        streak: 5,
        lastActive: new Date().toISOString().split('T')[0],
        hasCompletedTutorial: false
      });
      // Clear chats as well
      MASCOTS.forEach(m => localStorage.removeItem(`bitlingo_chat_${m.id}`));
      setActiveTab('lessons');
      alert("Seu compilador foi limpo! Progresso reinicializado.");
    }
  };

  const getMascotById = (id: MascotId) => {
    return MASCOTS.find(m => m.id === id) || MASCOTS[0];
  };

  // Retrieve active companion
  const selectedMascotObj = userState.selectedMascot ? getMascotById(userState.selectedMascot) : null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-700 flex flex-col selection:bg-indigo-100 antialiased" id="bitlingo-root">
      
      {/* ----------------- MASCOT SELECTION ON ENTRY ----------------- */}
      <AnimatePresence>
        {!userState.selectedMascot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-to-tr from-slate-900 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-4 z-50 overflow-y-auto"
            id="mascot-selector-screen"
          >
            <div className="max-w-4xl w-full text-center space-y-6 py-6 px-4">
              <motion.div 
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                className="space-y-2"
              >
                <div className="inline-flex bg-indigo-500/10 border border-indigo-400/20 px-3.5 py-1.5 rounded-full text-indigo-300 font-bold tracking-wider text-[11px] uppercase items-center gap-1.5 justify-center">
                  <Zap className="w-3.5 h-3.5 fill-indigo-300" />
                  Boas-vindas ao BitLingo
                </div>
                <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                  Escolha Seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-300">Mascote Guia</span>
                </h1>
                <p className="text-sm text-slate-300 max-w-xl mx-auto font-medium">
                  Seu mascote acompanhará cada linha de código, vibrará com seus acertos e usará inteligência artificial para te explicar dúvidas!
                </p>
              </motion.div>

              {/* Grid with 3 beautiful cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 max-w-3xl mx-auto">
                {MASCOTS.map((m) => {
                  return (
                    <motion.div
                      key={m.id}
                      whileHover={{ scale: 1.03 }}
                      onClick={() => handleSelectMascot(m.id)}
                      id={`choose-mascot-${m.id}`}
                      className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-white/10 hover:border-indigo-400/80 cursor-pointer transition-all flex flex-col items-center text-center space-y-4 shadow-xl select-none"
                    >
                      <div className="w-24 h-24 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10 p-1">
                        <MascotVisual id={m.id} size={88} animated={true} />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white">{m.name}</h3>
                        <span className="text-[10px] text-indigo-300 font-extrabold uppercase tracking-widest">{m.species}</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                        {m.description}
                      </p>
                      <div className="bg-white/5 px-3.5 py-1.5 rounded-xl border border-white/5 w-full">
                        <em className="text-[10.5px] text-amber-200 italic font-medium block">"{m.personality}"</em>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="text-[11px] text-slate-400 font-semibold pt-4">
                Você poderá alterar seu mascote a qualquer momento nas configurações do painel.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------- ACTIVE LESSON OVERLAY VIEW ----------------- */}
      <AnimatePresence>
        {activeLesson && selectedMascotObj && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="fixed inset-0 bg-slate-50 z-40 overflow-y-auto flex items-center justify-center p-4 md:p-6"
            id="active-lesson-overlay"
          >
            <div className="max-w-4xl w-full">
              <LessonView
                lesson={activeLesson}
                challenges={activeChallenges}
                activeMascot={selectedMascotObj}
                onFinishLesson={handleFinishLesson}
                onExitLesson={() => {
                  setActiveLesson(null);
                  setActiveChallenges([]);
                }}
                userCoins={userState.coins}
                soundEnabled={soundEnabled}
                onDeductCoins={(amount) => {
                  setUserState(prev => ({ ...prev, coins: Math.max(0, prev.coins - amount) }));
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------- MAIN DASHBOARD HEADER PANEL ----------------- */}
      <header className="bg-white border-b-2 border-brand-border sticky top-0 z-30 shrink-0" id="bitlingo-header">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('lessons')} id="brand-logo">
            <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-[0_4px_0_0_#46A302]">
              <span className="text-white font-black text-2xl">B</span>
            </div>
            <div>
              <span className="text-xl font-black text-brand-green tracking-tight block">BitLingo</span>
              <span className="text-[9px] font-black tracking-widest text-[#1899D6] uppercase block">Gamified Code</span>
            </div>
          </div>

          {/* Player stats indicators */}
          <div className="flex items-center gap-5 select-none font-bold text-sm" id="headers-player-scoreboard">
            {/* Streak count */}
            <div className="flex items-center gap-1.5 text-brand-orange" title="Sua Ofensiva">
              <span className="text-base">🔥</span>
              <span className="text-xs font-extrabold">{userState.streak} <span className="hidden sm:inline text-slate-400">dias</span></span>
            </div>

            {/* CodeCoins */}
            <div className="flex items-center gap-1.5 text-brand-blue" title="Suas CodeCoins Gemas">
              <span className="text-lg">💎</span>
              <span className="text-xs font-extrabold">{userState.coins} <span className="hidden sm:inline text-slate-400">gemas</span></span>
            </div>

            {/* Total XP accumulated */}
            <div className="flex items-center gap-1.5 bg-brand-blue-light border-2 border-[#84D8FF] px-3.5 py-1 rounded-full text-brand-blue-dark" title="Experiência Total">
              <Award className="w-3.5 h-3.5 text-brand-blue-dark" />
              <span className="text-xs font-extrabold">{userState.xp} <span className="text-[9px] font-bold uppercase">XP</span></span>
            </div>

            {/* Sound toggle button */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-1.5 text-slate-400 border-2 border-brand-border hover:bg-slate-50 rounded-xl transition-all cursor-pointer"
              title={soundEnabled ? "Mudar para Modo Silencioso" : "Ativar Efeitos Sonoros"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-brand-green" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
          </div>
        </div>
      </header>

      {/* ----------------- CORE APPLICATION SCREEN ----------------- */}
      <main className="flex-1 max-w-6xl mx-auto px-5 py-6 md:py-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar & Active Mascot status (Left column - span 3) */}
        <section className="lg:col-span-3 space-y-6">
          
          {/* Main Navigation tabs card */}
          <div className="bg-white rounded-2xl border-2 border-brand-border p-4 shadow-sm space-y-2 shrink-0" id="dashboard-vertical-nav">
            <button
              onClick={() => setActiveTab('lessons')}
              className={`w-full flex items-center gap-4 p-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'lessons'
                  ? 'bg-brand-blue-light border-2 border-[#84D8FF] text-brand-blue-dark'
                  : 'text-slate-500 hover:bg-brand-light-gray border-2 border-transparent'
              }`}
            >
              <span className="text-lg">🏠</span> COMPILADOR (MAPA)
            </button>

            <button
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-4 p-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-brand-blue-light border-2 border-[#84D8FF] text-brand-blue-dark'
                  : 'text-slate-500 hover:bg-brand-light-gray border-2 border-transparent'
              }`}
            >
              <span className="text-lg">💬</span> CHAT COM CO-PILOTO
            </button>
          </div>

          {/* Selected Coach companion visual card */}
          {selectedMascotObj && (
            <div className="bg-white rounded-2xl border-2 border-brand-border p-6 shadow-sm text-center relative" id="active-mascot-widget">
              <div className="absolute top-3.5 right-3.5">
                <button
                  onClick={() => handleSelectMascot(null as any)}
                  className="bg-brand-light-gray text-slate-400 hover:text-brand-blue-dark hover:bg-brand-blue-light border-2 border-brand-border px-2.5 py-1 rounded-xl text-[9px] font-bold uppercase transition-all cursor-pointer"
                  title="Alterar Mascote"
                >
                  Trocar 🔄
                </button>
              </div>

              <div className="w-28 h-28 mx-auto bg-brand-blue-light rounded-full mb-4 flex items-center justify-center p-1 border-2 border-brand-border">
                <MascotVisual id={selectedMascotObj.id} size={88} animated={true} />
              </div>

              <h4 className="text-base font-black text-slate-800 uppercase tracking-tight">OLÁ, SOU {selectedMascotObj.name}!</h4>
              <p className="text-[10px] uppercase font-black tracking-widest text-[#1899D6] mt-0.5">{selectedMascotObj.species}</p>
              
              <div className="mt-4 bg-brand-light-gray border-2 border-brand-border rounded-xl p-3 text-left">
                <span className="text-[9px] uppercase font-bold text-slate-400 block">MINHA DIRECTIVA:</span>
                <p className="text-[11.5px] text-slate-600 font-bold leading-relaxed mt-0.5 italic">
                  "{selectedMascotObj.personality}"
                </p>
                <button
                  onClick={() => setActiveTab('chat')}
                  className="mt-3 w-full bg-brand-blue border-b-4 border-brand-blue-dark hover:bg-[#34bbf3] text-white font-extrabold text-[10px] uppercase tracking-wider py-2 px-3 rounded-lg transition-all active:translate-y-0.5 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  💬 Perguntar Lógica por IA
                </button>
              </div>
            </div>
          )}

          {/* Quick Settings widget */}
          <div className="bg-white rounded-2xl border-2 border-brand-border p-4 shadow-sm shrink-0">
            <span className="text-[9px] uppercase font-black text-slate-400 block mb-2 px-1">Manutenção do Circuito</span>
            <button
              onClick={handleResetProgress}
              className="w-full text-[#AFAFAF] hover:text-brand-red hover:bg-[#FFF5F5] border-2 border-dashed border-brand-border hover:border-brand-red py-2.5 rounded-xl text-[10px] font-extrabold uppercase transition-all cursor-pointer"
            >
              Resetar meu progresso ⚠️
            </button>
          </div>
        </section>

        {/* Dynamic Display workspace tab (Center column - span 6) */}
        <section className="lg:col-span-6 min-h-[480px]">
          {activeTab === 'lessons' ? (
            <div className="bg-white rounded-2xl border-2 border-brand-border p-6 shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-xl">🗺️</span>
                <h2 className="text-lg font-black text-slate-800">Caminho de Aprendizagem</h2>
              </div>
              <p className="text-xs text-slate-400 font-bold mb-6 uppercase tracking-wider">
                Complete lições em sequência para liberar módulos, ganhar XP e CodeCoins!
              </p>

              <PathMap
                lessons={LESSONS}
                userState={userState}
                onSelectLesson={handleStartLesson}
                onRequestChangeDifficulty={(newDifficulty) => {
                  setUserState(prev => ({
                    ...prev,
                    currentDifficulty: newDifficulty
                  }));
                }}
              />
            </div>
          ) : (
            selectedMascotObj && (
              <MascotChat activeMascot={selectedMascotObj} />
            )
          )}
        </section>

        {/* Scoreboards Rank & Progression details (Right column - span 3) */}
        <section className="lg:col-span-3 space-y-6">
          <Leaderboard userXp={userState.xp} />

          {/* Dynamic Achievement badges widget */}
          <div className="bg-white rounded-2xl border-2 border-brand-border p-5 shadow-sm space-y-3 shrink-0" id="achievements-widget">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-brand-orange fill-brand-orange/10" />
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-tighter">Conquistas</h4>
            </div>

            <div className="space-y-3">
              {/* Achievement 1 */}
              <div className="flex items-center gap-3 p-3 bg-brand-[#DDF4FF]/30 border-2 border-brand-border rounded-xl">
                <span className="text-2xl">🌱</span>
                <div>
                  <span className="text-xs font-black text-slate-800 block">Primeiros Passos</span>
                  <span className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wide">Iniciou sua jornada de código</span>
                </div>
              </div>

              {/* Achievement 2 */}
              <div className={`flex items-center gap-3 p-3 rounded-xl transition-all border-2 ${
                userState.xp >= 100 ? 'bg-brand-blue-light/50 border-[#84D8FF]' : 'bg-slate-50/20 border-brand-border opacity-60'
              }`}>
                <span className="text-2xl">{userState.xp >= 100 ? '🔥' : '🔒'}</span>
                <div>
                  <span className="text-xs font-black text-slate-800 block">Mente Brilhante</span>
                  <span className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wide">Acumule 100 XP nas trilhas</span>
                </div>
              </div>

              {/* Achievement 3 */}
              <div className={`flex items-center gap-3 p-3 rounded-xl transition-all border-2 ${
                userState.completedLessons.length >= 3 ? 'bg-emerald-50 border-brand-green/35' : 'bg-slate-50/20 border-brand-border opacity-60'
              }`}>
                <span className="text-2xl">{userState.completedLessons.length >= 3 ? '🎓' : '🔒'}</span>
                <div>
                  <span className="text-xs font-black text-slate-800 block">Mestre das Lições</span>
                  <span className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wide">Conclua 3 lições completas</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-slate-100 text-slate-400 py-6 text-center text-xs font-semibold shrink-0 border-t border-slate-200 mt-10">
        <div className="max-w-6xl mx-auto px-5 space-y-1">
          <p>Feito para desmistificar a programação com muita alegria e didática! 🇧🇷</p>
          <p>© 2026 BitLingo • Compilando novos conhecimentos passo a passo.</p>
        </div>
      </footer>
    </div>
  );
}
